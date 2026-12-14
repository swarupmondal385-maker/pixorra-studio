// Copies the free Mixkit cloud time-lapse (clip 7016, Mixkit Stock Video Free License) into public/sky
// at build time, so the site serves it from its own domain. A failed download never breaks the build:
// the page then falls back to Mixkit's own file.
import { mkdir, stat, writeFile } from "node:fs/promises";

const dir = new URL("../public/sky/", import.meta.url);
await mkdir(dir, { recursive: true });
for (const q of ["360", "720"]) {
  const out = new URL(`clouds-${q}.mp4`, dir);
  try {
    await stat(out);
    continue;
  } catch {}
  try {
    const res = await fetch(`https://assets.mixkit.co/videos/7016/7016-${q}.mp4`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    console.log(`sky: saved clouds-${q}.mp4`);
  } catch (e) {
    console.warn(`sky: could not fetch clouds-${q}.mp4 (${e.message}); the page will use Mixkit's copy`);
  }
}
