// Keep the typography on the print so it follows the glass through every turn.
export function composePrint(id: string | number, image: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = 450;
  canvas.height = 800;
  const ctx = canvas.getContext("2d");
  if (!ctx) return image;

  const color = (ink: string) => { ctx.fillStyle = ink; };
  const text = (label: string, x: number, y: number, font: string) => {
    ctx.font = font;
    ctx.fillText(label, x, y);
  };
  const print = (top: number, height: number) => {
    const scale = Math.max(450 / image.width, height / image.height);
    const w = 450 / scale;
    const h = height / scale;
    ctx.drawImage(image, (image.width - w) / 2, (image.height - h) / 2, w, h, 0, top, 450, height);
  };
  const ink = "#101013";
  const paper = "#f5f2ea";
  print(0, 800);

  if (typeof id === "string") {
    const category = id.slice("concept-".length).toUpperCase();
    color(ink);
    ctx.fillRect(0, 0, 450, 68);
    color(paper);
    text("CONCEPT", 20, 45, "bold 26px sans-serif");
    ctx.textAlign = "right";
    text(category, 430, 45, "20px sans-serif");
  } else if (id === 7) {
    color("#040907");
    ctx.fillRect(0, 0, 450, 800);
    print(226, 574);
    color("#d3ff36");
    text("CONCEPT", 22, 760, "bold 22px sans-serif");
  } else if ([14, 5, 15, 16].includes(id)) {
    const label = { 14: "Atelier", 5: "Objects", 15: "Alpine", 16: "Cityscape" }[id];
    color(id === 15 ? "#cfdee0" : paper);
    ctx.fillRect(0, 0, 450, 800);
    color(ink);
    ctx.fillRect(22, 25, 20, 20);
    text("CONCEPT", 54, 43, "bold 22px sans-serif");
    print(76, 560);
    text(label ?? "", 23, 726, id === 15 ? "54px serif" : "bold 44px sans-serif");
    text("DESIGN CONCEPT", 24, 761, "18px sans-serif");
  } else if (id === 10) {
    color("#214204");
    ctx.beginPath();
    ctx.arc(45, 50, 29, 0, 2 * Math.PI);
    ctx.fill();
    text("Sol", 87, 64, "bold 46px serif");
    text("CONCEPT", 23, 120, "bold 22px sans-serif");
  } else if ([6, 8, 9, 11, 12].includes(id)) {
    color(paper);
    const label = { 6: "Oasis", 8: "Line", 9: "Iris", 11: "Tide", 12: "Dar" }[id];
    if (id === 6 || id === 12) {
      text(label ?? "", 20, 57, "bold 42px serif");
      text("CONCEPT", 21, 89, "18px sans-serif");
    } else {
      text(label ?? "", 20, 728, "bold 56px serif");
      text("CONCEPT", 21, 763, "20px sans-serif");
    }
  }
  return canvas;
}
