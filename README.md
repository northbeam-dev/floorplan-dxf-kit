# floorplan-dxf-kit (v1.1.0)

Zero-dependency Binary-Space Partitioning (BSP) architectural floor-plate packer, Bill-of-Materials (BOM) & flooring carton estimator, architectural blueprint scale calculator (`1/4" = 1'-0"` / `1:50`), and multi-layer AutoCAD `AC1009` (`.dxf`) generator for JavaScript, TypeScript, Node.js, Bun, and Cloudflare Workers.

Built as the open-source geometry core behind **[FreeAIFloorPlan.com](https://freeaifloorplan.com)** — the free online AI 2D CAD Blueprint, 3D Isometric Cutaway & AutoCAD `.DXF` Floor Plan Generator.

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
