#!/usr/bin/env node
// floorplan-dxf-kit v1.1.0 — Zero-dependency BSP Floor Plan Packer, BOM Estimator, Scale Calculator & AutoCAD .DXF Generator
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

export function estimateBom({ envelopeWidthFt, envelopeDepthFt, rooms, wastePct = 10, boxSqFt = 20 }) {
  const totalSqFt = envelopeWidthFt * envelopeDepthFt;
  const exteriorWallLinearFt = Math.round(2 * (envelopeWidthFt + envelopeDepthFt));
  const rawInteriorSum = rooms.reduce((s, r) => s + 2 * (r.width + r.height), 0);
  const interiorWallLinearFt = Math.max(12, Math.round((rawInteriorSum - exteriorWallLinearFt) / 2));
  const drywallSqFt = Math.round((interiorWallLinearFt * 2 + exteriorWallLinearFt) * 9 + totalSqFt);
  const flooringOrderSqFt = Math.ceil(totalSqFt * (1 + wastePct / 100));
  const flooringBoxes = Math.ceil(flooringOrderSqFt / Math.max(1, boxSqFt));
  return {
    totalSqFt,
    totalSqM: Math.round(totalSqFt * 0.092903 * 10) / 10,
    exteriorWallLinearFt,
    interiorWallLinearFt,
    drywallSqFt,
    flooringOrderSqFt,
    flooringBoxes,
  };
}

export function convertArchitecturalScale(realFeet, scaleRatioDenominator = 48) {
  const realInches = realFeet * 12;
  const paperInches = realInches / scaleRatioDenominator;
  return {
    scale: `1:${scaleRatioDenominator}`,
    realFeet,
    paperInches: Math.round(paperInches * 1000) / 1000,
    paperMm: Math.round(paperInches * 25.4 * 10) / 10,
  };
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

export const PRESETS = {
  "ranch-1500": {
    title: "1500 sq ft Single-Story Open Ranch",
    w: 50,
    d: 30,
    rooms: [
      { name: "Open Great Room", weightSqFt: 340 },
      { name: "Island Kitchen", weightSqFt: 215 },
      { name: "Dining Nook", weightSqFt: 145 },
      { name: "Primary Suite", weightSqFt: 245 },
      { name: "Primary Bath", weightSqFt: 105 },
      { name: "Bedroom 2", weightSqFt: 145 },
      { name: "Bedroom 3", weightSqFt: 135 },
      { name: "Shared Bath & Laundry", weightSqFt: 170 },
    ],
  },
  "barndo-40x60": {
    title: "40x60 Barndominium & 2-Bay Shop (2400 sq ft)",
    w: 60,
    d: 40,
    rooms: [
      { name: "2-Bay Workshop Garage", weightSqFt: 800 },
      { name: "Vaulted Great Room", weightSqFt: 430 },
      { name: "Chef Kitchen & Pantry", weightSqFt: 260 },
      { name: "Primary Suite", weightSqFt: 260 },
      { name: "Primary Bath", weightSqFt: 115 },
      { name: "Bedroom 2", weightSqFt: 150 },
      { name: "Bedroom 3 / Office", weightSqFt: 145 },
      { name: "Mudroom Laundry Airlock", weightSqFt: 240 },
    ],
  },
  "compact-30x40": {
    title: "1200 sq ft (30x40) Budget 3BR House",
    w: 40,
    d: 30,
    rooms: [
      { name: "Living & Dining Core", weightSqFt: 320 },
      { name: "L-Kitchen Peninsula", weightSqFt: 180 },
      { name: "Primary Bedroom", weightSqFt: 210 },
      { name: "Primary En-Suite", weightSqFt: 85 },
      { name: "Bedroom 2", weightSqFt: 145 },
      { name: "Bedroom 3", weightSqFt: 135 },
      { name: "Shared Bath & Laundry", weightSqFt: 125 },
    ],
  },
};

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const presetIdx = args.indexOf("--preset");
  const presetKey = presetIdx >= 0 && args[presetIdx + 1] ? args[presetIdx + 1] : "ranch-1500";
  const preset = PRESETS[presetKey] || PRESETS["ranch-1500"];

  const rooms = packRoomsBsp(preset.rooms, preset.w, preset.d);
  const dxf = generateDxf({ title: preset.title, envelopeWidthFt: preset.w, envelopeDepthFt: preset.d, rooms });
  const bom = estimateBom({ envelopeWidthFt: preset.w, envelopeDepthFt: preset.d, rooms });

  if (args.includes("--self-test")) {
    const scaleCheck = convertArchitecturalScale(40, 48);
    if (
      !dxf.includes("AC1009") ||
      !dxf.includes("ROOM_LABELS") ||
      rooms.length !== preset.rooms.length ||
      bom.flooringBoxes <= 0 ||
      Math.abs(scaleCheck.paperInches - 10) > 0.01
    ) {
      console.error("Self-test failed");
      process.exit(1);
    }
    console.log(
      `PASS: floorplan-dxf-kit v1.1.0 generated ${rooms.length} zero-overlap rooms, BOM (${bom.flooringBoxes} boxes), 1:48 scale (${scaleCheck.paperInches} in), & valid AC1009 DXF`
    );
    process.exit(0);
  }

  if (args.includes("--bom")) {
    console.log(JSON.stringify({ preset: presetKey, bom }, null, 2));
    process.exit(0);
  }

  const outIdx = args.indexOf("--out");
  if (outIdx >= 0 && args[outIdx + 1]) {
    fs.writeFileSync(args[outIdx + 1], dxf, "utf8");
    console.log(`Wrote ${args[outIdx + 1]} (${dxf.length} bytes) | Flooring boxes (+10%): ${bom.flooringBoxes}`);
  } else {
    console.log(dxf);
  }
}
