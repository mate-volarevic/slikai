// Records 360° turntable videos of the Photo Booth from viewer.html, using Edge only (no ffmpeg).
// Usage: node turntable.mjs <outDir> <job> [<job> ...]
//   job = "c=white&f=gloss&o=landscape|1080x1080|zoom|name"   (zoom > 1 moves the camera back)
//   add "--check" before the jobs to save 3 still frames per job instead of a video.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync, rmSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import os from "node:os";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const check = args.includes("--check");
const [outDir, ...jobs] = args.filter(a => a !== "--check");
const SECONDS = 12, FPS = 30, PORT = 9333;
mkdirSync(path.resolve(here, outDir), { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Runs inside the page. Orbits the camera once around the booth and records the canvas.
const PAGE_FN = `async (seconds, fps, zoom, check) => {
  while (!window.__ready) await new Promise(r => setTimeout(r, 100));
  resize(); applyView(); await new Promise(r => setTimeout(r, 800));
  controls.enableDamping = false; controls.update();
  const tgt = controls.target.clone();
  const off = camera.position.clone().sub(tgt).multiplyScalar(zoom);
  const rad = Math.hypot(off.x, off.z), a0 = Math.atan2(off.x, off.z), dy = off.y;
  const place = a => { camera.position.set(tgt.x + rad * Math.sin(a), tgt.y + dy, tgt.z + rad * Math.cos(a)); camera.lookAt(tgt); renderer.render(scene, camera); };
  if (check) {
    const t = performance.now(); for (let i = 0; i < 10; i++) place(a0 + i * 0.1); const msPerFrame = (performance.now() - t) / 10;
    const shots = [0, 0.25, 0.5].map(k => { place(a0 + k * 2 * Math.PI); return renderer.domElement.toDataURL("image/png"); });
    return { msPerFrame, shots };
  }
  const mime = ["video/mp4;codecs=avc1.640028", "video/mp4;codecs=avc1.4d0028", "video/mp4;codecs=avc1", "video/mp4"].find(m => MediaRecorder.isTypeSupported(m));
  if (!mime) return { error: "This Edge cannot record MP4" };
  const track = renderer.domElement.captureStream(0).getVideoTracks()[0];
  // Warm-up: one fast orbit so every shader is compiled, and a throwaway 1.5 s recording so the encoder is running
  for (let i = 0; i < 60; i++) { place(a0 + 2 * Math.PI * i / 60); await new Promise(r => requestAnimationFrame(r)); }
  { const w = new MediaRecorder(new MediaStream([track]), { mimeType: mime }); w.start();
    for (let i = 0; i < 45; i++) { place(a0); track.requestFrame(); await new Promise(r => setTimeout(r, 33)); }
    const s = new Promise(r => w.onstop = r); w.stop(); await s; }
  place(a0);
  const rec = new MediaRecorder(new MediaStream([track]), { mimeType: mime, videoBitsPerSecond: 10e6 });
  const chunks = []; rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  rec.start();
  const N = seconds * fps, t0 = performance.now(); let late = 0;
  for (let i = 0; i < N; i++) {   // N frames: the last one isn't a copy of the first, so the video loops cleanly
    place(a0 + 2 * Math.PI * i / N); track.requestFrame();
    const due = t0 + (i + 1) * 1000 / fps, now = performance.now();
    if (now > due + 5) late++; else await new Promise(r => setTimeout(r, Math.max(0, due - now)));
  }
  await new Promise(r => setTimeout(r, 300));
  const stopped = new Promise(r => rec.onstop = r); rec.stop(); await stopped;
  const buf = new Uint8Array(await new Blob(chunks).arrayBuffer());
  let s = ""; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return { mime, late, frames: N + 1, b64: btoa(s) };
}`;

async function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0; const wait = new Map();
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
  return { send: (method, params = {}) => new Promise(r => { const n = ++id; wait.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); }), close: () => ws.close() };
}

for (const job of jobs) {
  const [query, size, zoomS, name] = job.split("|");
  const [w, h] = size.split("x").map(Number);
  const profile = path.join(os.tmpdir(), "slikai-turntable-" + process.pid);
  const url = pathToFileURL(path.join(here, "viewer.html")).href + "?ui=0&v=hero&" + query;
  const edge = spawn(EDGE, ["--headless=new", "--hide-scrollbars", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
    `--window-size=${w},${h}`, "--force-device-scale-factor=1", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist",
    "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows",
    "--autoplay-policy=no-user-gesture-required", url], { stdio: "ignore" });
  try {
    let page;
    for (let i = 0; i < 50 && !page; i++) { await sleep(300); try { page = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find(p => p.type === "page"); } catch {} }
    const c = await cdp(page.webSocketDebuggerUrl);
    await c.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false });
    const r = await c.send("Runtime.evaluate", { expression: `(${PAGE_FN})(${SECONDS}, ${FPS}, ${Number(zoomS)}, ${check})`, awaitPromise: true, returnByValue: true, timeout: 600000 });
    const v = r.result?.result?.value;
    if (!v) { console.log(name, "FAILED", JSON.stringify(r.result?.exceptionDetails || r).slice(0, 400)); }
    else if (v.error) console.log(name, "FAILED", v.error);
    else if (check) { v.shots.forEach((d, i) => writeFileSync(path.resolve(here, outDir, `${name}-check${i}.png`), Buffer.from(d.split(",")[1], "base64"))); console.log(name, "ms/frame", v.msPerFrame.toFixed(1)); }
    else { writeFileSync(path.resolve(here, outDir, name + ".mp4"), Buffer.from(v.b64, "base64")); console.log(name, v.mime, `late frames ${v.late}/${v.frames}`); }
    c.close();
  } finally { edge.kill(); await sleep(800); try { rmSync(profile, { recursive: true, force: true }); } catch {} }
}
