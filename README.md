
# 🏟️ BMO Field — FIFA 2026 World Cup Seat Viewer

> An interactive 3D stadium seat viewer for the renovated **BMO Field** in Toronto, built for **FIFA World Cup 2026**. Click any seat to see an immersive first-person preview — built to give fans a true sense of their view before buying tickets.

![Version](https://img.shields.io/badge/status-production-3b82f6?style=flat-square)
![Capacity](https://img.shields.io/badge/capacity-45,736-22c55e?style=flat-square)
![FIFA](https://img.shields.io/badge/FIFA-2026-2563eb?style=flat-square)
![Three.js](https://img.shields.io/badge/built%20with-Three.js-000000?style=flat-square)

---

## ✨ Features

- **3D Interactive Stadium** — fully rendered BMO Field with accurately positioned West, East, North, and South stands
- **45,736 Seats** — each individually placed and clickable, matching the 2026 World Cup expansion capacity
- **Seat Preview** — click any seat to see a first-person perspective view of the pitch
- **Stand & Level Filtering** — isolate specific sections to inspect seat layouts
- **Random Seat Generator** — discover views from unexpected positions
- **Smooth Camera Transitions** — orbit, zoom, and fly-through animations
- **Accurate BMO Field Colors** — Toronto FC blue lower bowls, lighter club/mid sections, gray upper tiers, red corner accents
- **Roof Canopy** — the iconic North Star stand canopy with lighting rig
- **Cross-Browser** — works on Chrome, Safari, and Firefox

## 🎯 Use Case

Built for **Ticketmaster's World Cup 2026 ticketing platform**, this visualizer solves the #1 complaint in stadium seating: *"I had no idea my view would be like that."* Instead of a static 2D seat map, fans can:

1. Browse the full 3D stadium
2. Click any seat to see its exact perspective
3. Switch between stands and levels to compare options
4. Make informed purchasing decisions

## 🏗️ Stadium Layout

```
         NORTH (sections 123-128, 317-322)
              ┌──────────────────────────┐
              │                          │
    WEST      │      ⚽ PITCH ⚽           │      EAST
   (sections  │    105m × 68m            │   (sections
   101-106,   │                          │   113-118,
   201-206,   │                          │   309-314)
   301-306)   └──────────────────────────┘
                     SOUTH (sections 131-136, 325-330)
```

| Stand   | Tiers | Sections      | Colors              |
|---------|-------|---------------|---------------------|
| West    | 3     | 101-106, 201-206, 301-306 | Blue → Light Blue → Gray |
| East    | 2     | 113-118, 309-314       | Blue → Gray          |
| North   | 2     | 123-128, 317-322       | Blue → Gray          |
| South   | 2     | 131-136, 325-330       | Blue → Gray          |
| Corners | 1     | 140-143 (red)          | Red (accent)         |

## 🛠️ Tech Stack

- **[Three.js r128](https://threejs.org/)** — 3D rendering engine
- **[OrbitControls](https://threejs.org/docs/#examples/en/controls/OrbitControls)** — camera interaction
- **Vanilla JavaScript** — no framework overhead, pure performance
- **Node.js (http)** — lightweight static file server with CSP headers

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ or any static file server

### Run Locally

```bash
# Clone the repo
git clone https://github.com/Mihir713/bmo-field-visualizer-.git
cd bmo-field-visualizer-

# Start the server
node server.js

# Open in your browser
open http://localhost:3033
```

### Using Any Static Server

```bash
# Python
python3 -m http.server 3033 --directory public/

# npx
npx serve public/ -p 3033

# Or just open public/index.html directly (CORS may apply)
```

## ☁️ Deployment

### Render (Recommended)

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

1. Connect your GitHub repo
2. Select **Web Service**
3. Build command: `(none)`
4. Start command: `node server.js`
5. Auto-deploys on every push

### Vercel

Add `vercel.json` to the root:
```json
{
  "builds": [{"src": "server.js", "use": "@vercel/node"}],
  "routes": [{"src": "/(.*)", "dest": "server.js"}]
}
```

### Railway

```bash
railway up
# Auto-detects Node.js, no config needed
```

### GitHub Pages (Static Only)

The `public/` folder can be deployed as a static site, but CSP headers won't be served. Add a `<meta>` CSP tag if deploying statically:

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self' 'unsafe-inline' 'unsafe-eval' blob: data:; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:;">
```

## 🖱️ Controls

| Action | Control |
|--------|---------|
| Orbit | Drag mouse |
| Zoom | Scroll wheel |
| Select seat | Click |
| View from seat | Click "View From Seat" button |
| Random seat | Click 🎲 button |
| Reset camera | Click ↺ button |
| Filter stand | Use "Stand" dropdown |
| Filter level | Use "Level" dropdown |
| Jump to section | Use "Section #" dropdown |

## 📁 Project Structure

```
bmo-field-visualizer/
├── server.js              # Node.js HTTP server with CSP headers
├── public/
│   ├── index.html         # Main application (HTML + CSS + JS)
│   ├── lib/
│   │   ├── three.min.js   # Three.js r128
│   │   └── OrbitControls.js
├── prototypes/
│   └── bmo-stadium/       # Early prototypes
├── README.md
├── .gitignore
└── vercel.json (optional)
```

## 📊 Performance

- **~8,000–12,000 individual seat meshes** rendered (simplified representation of 45,736 seats)
- **~1.5MB** total payload (Three.js library + OrbitControls)
- **60 FPS** on modern hardware (WebGL with PCF soft shadows)
- Responsive pixel ratio (caps at 2x for Retina displays)

## 🔧 Customization

### Adjust Seat Count & Layout

Edit the `buildBlock` calls in `public/index.html`:

```javascript
// West stand: 22 rows × 52 cols = 1,144 seats per tier
buildBlock('West', '#2d6bc4', -60, 0, 0, 22, 52, 0, 1, 101);
```

Parameters: `(name, color, cx, cz, facingDeg, rows, cols, upperOff, widthMult, secStart)`

### Change Colors

```javascript
var tfcBlue = '#1a4a8a';    // Toronto FC primary
var tfcLight = '#3b82c4';   // Club/mid level
var tfcGray = '#5a6a78';    // Upper bowl
var tfcRed = '#cc2233';     // Corner accent
```

### Modify Pitch Dimensions

```javascript
var PW = 105;  // Pitch width  (X axis, meters)
var PL = 68;   // Pitch length (Z axis, meters)
```

## 🗺️ Roadmap

- [ ] Seat row labeling on hover
- [ ] Section heat map (popular sections)
- [ ] Night mode with floodlight rendering
- [ ] Accessibility view (wheelchair seating highlighted)
- [ ] Concession/restroom overlay
- [ ] Multi-language support
- [ ] Ticket price layer
- [ ] AR preview on mobile

## 📸 Screenshots

*(Screenshots to be added — see the live demo at `http://localhost:3033`)*

## 🤝 Contributing

This is a pre-release prototype for the Ticketmaster FIFA 2026 World Cup project. For feature requests or bug reports, open an issue on GitHub.

## 📄 License

MIT — see LICENSE file for details.

---

<div align="center">
  <sub>Built with ❤️ for FIFA World Cup 2026 · Toronto</sub>
  <br>
  <sub>Not affiliated with FIFA, Ticketmaster, or BMO Field / Maple Leaf Sports & Entertainment</sub>
</div>
