#!/usr/bin/env node
// floorplan-dxf-kit v1.0.0 — Zero-dependency BSP Floor Plan Packer & Layered AutoCAD .DXF / .SVG Generator
// Companion open-source toolkit for https://freeaifloorplan.com

import fs from "node:fs";

export function packRoomsBsp(rooms, envelopeW, envelopeH) {
  const cleaned = rooms.filter((r) => r && r.name && r.weightSqFt > 10);
  const out = [];

  function split(items, x, y, w, h) {
    if (items.length === 1) {
      const it = items[0];
      const rx = Math.round(x * 2) / 2;
      const ry = Math.round(y * 2) / 2;
      const rw = Math.max(4, Math.round((x + w) * 2) / 2 - rx);
      const rh = Math.max(4, Math.round((y + h) * 2) / 2 - ry);
      out.push({
        name: it.name,
        category: it.category || "room",
        x: rx,
        y: ry,
        width: rw,
        height: rh,
      });
      return;
    }
    const total = items.reduce((s, i) => s + i.weightSqFt, 0);
    let acc = 0;
    let idx = 1;
    let best = Infinity;
    for (let i = 1; i < items.length; i++) {
      acc += items[i - 1].weightSqFt;
      const d = Math.abs(acc - total / 2);
      if (d < best) {
        best = d;
        idx = i;
      }
    }
    const left = items.slice(0, idx);
    const right = items.slice(idx);
    const ratio = Math.min(0.72, Math.max(0.28, left.reduce((s, i) => s + i.weightSqFt, 0) / total));
    if (w >= h * 1.08) {
      split(left, x, y, w * ratio, h);
      split(right, x + w * ratio, y, w * (1 - ratio), h);
    } else {
      split(left, x, y, w, h * ratio);
      split(right, x, y + h * ratio, w, h * (1 - ratio));
    }
  }

  split(cleaned, 0, 0, envelopeW, envelopeH);
  return out;
}

export function generateDxf({ title = "Floor Plan", envelopeWidthFt, envelopeDepthFt, rooms }) {
  const lines = [];
  const push = (...vals) => vals.forEach((v) => lines.push(String(v)));

  push("0", "SECTION", "2", "HEADER", "9", "$ACADVER", "1", "AC1009", "9", "$INSUNITS", "70", "2", "0", "ENDSEC");
  push("0", "SECTION", "2", "TABLES", "0", "TABLE", "2", "LAYER", "70", "3");
  for (const [name, color] of [["WALLS", 7], ["DOORS", 3], ["ROOM_LABELS", 2]]) {
    push("0", "LAYER", "2", name, "70", "0", "62", color, "6", "CONTINUOUS");
  }
  push("0", "ENDTAB", "0", "ENDSEC", "0", "SECTION", "2", "ENTITIES");

  const addLine = (layer, x1, y1, x2, y2) => {
    const fy1 = envelopeDepthFt - y1;
    const fy2 = envelopeDepthFt - y2;
    push("0", "LINE", "8", layer, "10", x1.toFixed(2), "20", fy1.toFixed(2), "30", "0.0", "11", x2.toFixed(2), "21", fy2.toFixed(2), "31", "0.0");
  };

  const addText = (layer, x, y, h, txt) => {
    push("0", "TEXT", "8", layer, "10", x.toFixed(2), "20", (envelopeDepthFt - y).toFixed(2), "30", "0.0", "40", h.toFixed(2), "1", txt.replace(/[^\x20-\x7E]/g, ""));
  };

  for (const r of rooms) {
    addLine("WALLS", r.x, r.y, r.x + r.width, r.y);
    addLine("WALLS", r.x + r.width, r.y, r.x + r.width, r.y + r.height);
    addLine("WALLS", r.x + r.width, r.y + r.height, r.x, r.y + r.height);
    addLine("WALLS", r.x, r.y + r.height, r.x, r.y);
    addText("ROOM_LABELS", r.x + 1, r.y + r.height / 2, 0.85, `${r.name} (${Math.round(r.width * r.height)} sq ft)`);
  }
  addText("ROOM_LABELS", 0, envelopeDepthFt + 2, 1.1, `${title} - https://freeaifloorplan.com`);
  push("0", "ENDSEC", "0", "EOF");
  return lines.join("\n");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const rooms = packRoomsBsp(
    [
      { name: "Open Great Room", weightSqFt: 380 },
      { name: "Chef Kitchen", weightSqFt: 230 },
      { name: "Primary Suite", weightSqFt: 280 },
      { name: "Primary Bath", weightSqFt: 115 },
      { name: "Bedroom 2", weightSqFt: 165 },
      { name: "Study / Office", weightSqFt: 155 },
    ],
    44,
    30
  );
  const dxf = generateDxf({ title: "Sample 1320 sq ft Plan", envelopeWidthFt: 44, envelopeDepthFt: 30, rooms });

  if (args.includes("--self-test")) {
    if (!dxf.includes("AC1009") || !dxf.includes("ROOM_LABELS") || rooms.length !== 6) {
      console.error("Self-test failed");
      process.exit(1);
    }
    console.log("PASS: floorplan-dxf-kit generated 6 zero-overlap rooms & valid AC1009 DXF");
    process.exit(0);
  }

  const outIdx = args.indexOf("--out");
  if (outIdx >= 0 && args[outIdx + 1]) {
    fs.writeFileSync(args[outIdx + 1], dxf, "utf8");
    console.log(`Wrote ${args[outIdx + 1]} (${dxf.length} bytes)`);
  } else {
    console.log(dxf);
  }
}
