# floorplan-dxf-kit

Zero-dependency Binary-Space Partitioning (BSP) architectural floor-plate packer and multi-layer AutoCAD `AC1009` (`.dxf`) generator for JavaScript, TypeScript, Node.js, Bun, and Cloudflare Workers.

Built as the open-source geometry core behind **[FreeAIFloorPlan.com](https://freeaifloorplan.com)** — the free online AI 2D CAD Blueprint, 3D Isometric Cutaway & AutoCAD `.DXF` Floor Plan Generator.

## Why BSP Spatial Packing for AI Floor Plans?
Pure text-to-image diffusion models rasterize unreadable room labels and impossible wall dimensions. By asking an LLM for weighted room programs (`[{ name, category, weightSqFt }]`) and solving exact wall coordinates deterministically via Binary-Space Partitioning, every generated layout guarantees:
- **Zero overlapping rooms & zero void gaps** inside the building envelope
- **Shared interior partition walls** ready for CAD drafting
- **Direct AutoCAD `.DXF` export** (`WALLS`, `DOORS`, `ROOM_LABELS` layers) compatible with AutoCAD, LibreCAD, SketchUp, Rhino, and Revit

## Quick Start

```bash
bun floorplan-dxf.mjs --self-test
bun floorplan-dxf.mjs --out sample-house.dxf
```

## Live Web Studio (2D CAD + 3D Isometric + Flux Render)
Try the full interactive studio in your browser (no login required):
- **[Free AI 2D & 3D Floor Plan Generator](https://freeaifloorplan.com/)**
- **[AI Restaurant & Cafe Floor Plan Generator](https://freeaifloorplan.com/restaurant-floor-plan-generator)**
- **[2D to 3D Floor Plan Isometric Converter](https://freeaifloorplan.com/2d-to-3d-floor-plan-converter)**
- **[Feng Shui Bagua Room Layout Generator](https://freeaifloorplan.com/feng-shui-room-layout-generator)**
- **[Sq Ft to Sq M Architectural Converter](https://freeaifloorplan.com/converter/sq-ft-to-sq-m)**

## License
MIT
