import { paintPet, type Character } from "./avatar";
import type { Region } from "./content";

/** Island score card as a 720×1120 PNG (360×560 at 2×). Port of downloadCard() in design/prototype.html. */
export function downloadCard(pet: Character, region: Region, stars: number[]) {
  const W = 360;
  const H = 560;
  const s = 2;
  const c = document.createElement("canvas");
  c.width = W * s;
  c.height = H * s;
  const x = c.getContext("2d");
  if (!x) return;
  x.scale(s, s);
  x.imageSmoothingEnabled = false;
  const total = stars.reduce((a, b) => a + b, 0);
  x.fillStyle = "#FFC9E3";
  x.fillRect(0, 0, W, H);
  x.fillStyle = "#D41775";
  x.fillRect(20, 20, W - 32, H - 32);
  x.fillStyle = "#6B1D4F";
  x.fillRect(12, 12, W - 32, H - 32);
  x.fillStyle = "#FFFFFF";
  x.fillRect(16, 16, W - 40, H - 40);
  x.fillStyle = "#FFF4FA";
  x.fillRect(16, 16, W - 40, 170);
  const pc = document.createElement("canvas");
  paintPet(pc, pet);
  x.drawImage(pc, 32, 34, 96, 156);
  x.fillStyle = "#6B1D4F";
  x.font = "700 13px Silkscreen, monospace";
  x.fillText("GUEST SESSIONS QUEST", 140, 60);
  x.font = "700 30px 'Pixelify Sans', monospace";
  x.fillText(pet.name, 140, 96);
  x.font = "700 15px 'Pixelify Sans', monospace";
  x.fillText(`${region.title} · ${region.when}`, 140, 118);
  x.fillText(region.who, 140, 136, 200);
  if (region.role) {
    // up to two lines of 200px under the speaker's name
    x.font = "600 11px 'Pixelify Sans', monospace";
    const lines: string[] = [];
    let line = "";
    for (const word of region.role.split(" ")) {
      const next = line ? `${line} ${word}` : word;
      if (x.measureText(next).width > 200 && line) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
    lines.slice(0, 2).forEach((text, i) => x.fillText(text, 140, 150 + i * 12, 200));
  }
  x.fillStyle = "#FF2E93";
  x.font = "700 16px 'Pixelify Sans', monospace";
  x.fillText("ISLAND CLEARED!", 140, 182);
  region.levels.forEach((lv, i) => {
    const y = 222 + i * 42;
    x.fillStyle = "#6B1D4F";
    x.font = "600 16px 'Pixelify Sans', monospace";
    x.fillText(`${i + 1}. ${lv.title}`, 32, y, 210);
    for (let k = 0; k < 3; k++) {
      x.fillStyle = k < (stars[i] ?? 0) ? "#FFD24A" : "#FFE3F0";
      x.fillRect(250 + k * 22, y - 14, 16, 16);
      x.strokeStyle = "#6B1D4F";
      x.lineWidth = 2;
      x.strokeRect(250 + k * 22, y - 14, 16, 16);
    }
    x.fillStyle = "#FFB3D7";
    for (let d = 32; d < 320; d += 8) x.fillRect(d, y + 12, 4, 2);
  });
  x.fillStyle = "#FFF3C2";
  x.fillRect(16, H - 84, W - 40, 60);
  x.fillStyle = "#6B1D4F";
  x.fillRect(16, H - 88, W - 40, 4);
  x.font = "700 13px Silkscreen, monospace";
  x.fillText(todayLabel(), 32, H - 48);
  x.font = "700 26px 'Pixelify Sans', monospace";
  x.fillText(`★ ${total} / ${region.levels.length * 3}`, 210, H - 44);
  const a = document.createElement("a");
  a.download = `${pet.name}-${region.title.replace(/\s+/g, "-")}-card.png`;
  a.href = c.toDataURL("image/png");
  a.click();
}

export function todayLabel() {
  return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }).toUpperCase();
}
