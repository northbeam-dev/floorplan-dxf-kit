# floorplan-dxf-kit (v1.1.0)

[![Live 2D/3D Web Studio](https://img.shields.io/badge/Live_Studio-freeaifloorplan.com-38bdf8?style=flat-square)](https://freeaifloorplan.com/?utm_source=github&utm_medium=readme_badge)
[![AutoCAD DXF](https://img.shields.io/badge/Output-AutoCAD_AC1009_.DXF-0f172a?style=flat-square)](https://freeaifloorplan.com/templates?utm_source=github&utm_medium=readme_badge)
[![Zero Dependencies](https://img.shields.io/badge/Zero_Dependencies-Node_%7C_Bun_%7C_Workers-10b981?style=flat-square)](./floorplan-dxf.mjs)
[![License: MIT](https://img.shields.io/badge/License-MIT-64748b?style=flat-square)](./LICENSE)

**Zero-dependency Binary-Space Partitioning (BSP) architectural floor-plate packer, construction BOM & flooring carton estimator, blueprint scale calculator (`1/4" = 1'-0"` / `1:50`), and 5-layer AutoCAD `AC1009` (`.dxf`) generator.**

Built as the deterministic geometry core behind **[FreeAIFloorPlan.com](https://freeaifloorplan.com/?utm_source=github&utm_medium=intro)** — so generated floor plans have real zero-overlap walls, legible dimensions, and editable CAD layers instead of hallucinated blueprint pixels.

```bash
# Self-test, export a layered 40x60 Barndominium AutoCAD .DXF, and estimate BOM in 1 second
node floorplan-dxf.mjs --self-test
node floorplan-dxf.mjs --preset barndo-40x60 --out barndo-40x60.dxf
node floorplan-dxf.mjs --preset barndo-40x60 --bom
```

### Geometry CLI (`floorplan-dxf-kit`) vs. Interactive Web Studio ([FreeAIFloorPlan.com](https://freeaifloorplan.com/?utm_source=github&utm_medium=compare))

| Capability | Open-Source Kit (`floorplan-dxf-kit`) | [Free Web Studio](https://freeaifloorplan.com/?utm_source=github&utm_medium=compare) (2/day, No Login) | [One-Time Packs ($9.90 / $39 DIY Kit) & Pro ($19/mo)](https://freeaifloorplan.com/pricing?utm_source=github&utm_medium=compare) |
|---|---|---|---|
| Deterministic BSP zero-overlap walls & 5-layer AC1009 `.DXF` (`WALLS`, `DOORS`, `WINDOWS`, `FURNITURE`, `ROOM_LABELS`) | ✅ Programmatic / Presets | ✅ [Inspect Free Sample .DXF](https://freeaifloorplan.com/sample-floorplan.dxf) | ✅ 1-click custom `.DXF` & `.SVG` |
| Plain-English prompt & **napkin sketch / 2D photo → CAD** AI parser | — | ✅ Live 2D CAD preview | ✅ 4K (3840px) watermark-free PNG |
| Interactive rotatable **3D Isometric Cutaway** & **Flux 3D renders** | — | ✅ 3D Isometric viewer | ✅ Priority Flux 3D photoreal renders |
| Imperial (`ft / sq ft`) ↔ Metric (`m / m²`) toggle + framing/drywall BOM | ✅ CLI (`--bom`) | ✅ Built-in calculators | ✅ Full CSI BOM `.CSV` export |

> **Verify CAD compatibility before paying or launch the browser workbench with zero signup:**
> 👉 **[Launch Live 2D/3D Floor Plan Studio →](https://freeaifloorplan.com/?utm_source=github&utm_medium=hero_cta)** · **[Sketch-to-CAD →](https://freeaifloorplan.com/ai-floor-plan-from-image?utm_source=github&utm_medium=hero_cta)** · **[Fire Evacuation Plans →](https://freeaifloorplan.com/fire-evacuation-plan-maker?utm_source=github&utm_medium=hero_cta)** · **[Sample R12 5-Layer .DXF →](https://freeaifloorplan.com/sample-floorplan.dxf)** · **[Pricing ($9.90 / $39 Kit · $19/mo) →](https://freeaifloorplan.com/pricing?utm_source=github&utm_medium=hero_cta)** · **[v2.0 Changelog →](https://freeaifloorplan.com/changelog)**

## What's New in v1.1.0
- **Built-in Architectural Presets (`--preset`)**: `ranch-1500` (50×30 open ranch), `barndo-40x60` (2,400 sq ft clear-span barndominium + 2-bay shop), and `compact-30x40` (1,200 sq ft 4-corner budget 3BR).
- **Bill of Materials & Flooring Box Estimator (`estimateBom` / `--bom`)**: Computes exterior & interior wall framing linear feet, 9ft drywall sq ft, and +10% waste flooring carton counts.
- **Architectural Blueprint Scale Helper (`convertArchitecturalScale`)**: Converts real-world building spans into printed drawing inches and millimeters across `1/4" = 1'-0"` (`1:48`), `1/8" = 1'-0"` (`1:96`), `1:50`, and `1:100`.

## Quick Start

```bash
bun floorplan-dxf.mjs --self-test
bun floorplan-dxf.mjs --preset barndo-40x60 --out barndo-40x60.dxf
bun floorplan-dxf.mjs --preset compact-30x40 --bom
```

## Live Web Studio & Specialized Architectural Calculators
Try the full interactive 2D CAD + 3D Isometric + Flux Render workbench in your browser (no login required):
- **[Free AI 2D & 3D Floor Plan Generator](https://freeaifloorplan.com/)**
- **[10 Editable 2D/3D Floor Plan Templates Gallery (.DXF)](https://freeaifloorplan.com/templates)**
- **[Barndominium & 40×60 Shop-House Floor Plan Generator](https://freeaifloorplan.com/barndominium-and-garage-floor-plan-generator)**
- **[Ranch & 1-Story Open-Concept House Plans Generator](https://freeaifloorplan.com/ranch-house-floor-plan-generator)**
- **[1,200 Sq Ft & 30×40 House Plans Designer](https://freeaifloorplan.com/1200-sq-ft-house-plans)**
- **[1,000 Sq Ft & Backyard ADU Floor Plan Maker](https://freeaifloorplan.com/1000-sq-ft-and-adu-floor-plans)**
- **[2,000 Sq Ft 4-Bedroom + Office House Plan Generator](https://freeaifloorplan.com/2000-sq-ft-house-plans)**
- **[AI Restaurant & Commercial Kitchen CAD Generator](https://freeaifloorplan.com/restaurant-floor-plan-generator)**
- **[Flooring Square Footage, Waste & Box Calculator](https://freeaifloorplan.com/calculator/flooring-calculator)**
- **[Architectural Blueprint Scale Calculator (1/4" = 1'-0" & 1:50)](https://freeaifloorplan.com/calculator/architectural-scale-calculator)**

## License
MIT
