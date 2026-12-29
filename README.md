# Aurelia — 3D Animated Restaurant Web Application

A modern multi-page restaurant web application featuring dedicated pages for every menu category, smooth 3D claymorphic animations, local food photography, interactive dish cards, and a synced order tray.

## Pages
- `index.html` — Home with 3D parallax hero, orbiting ring, interactive 3D cylindrical menu carousel, category cards, chef signatures, and guest reviews
- `starters.html` — Starters & Small Plates
- `mains.html` — Wood-Fired Mains
- `pizza.html` — Sourdough Pizzas
- `desserts.html` — Artisanal Desserts
- `drinks.html` — Craft Drinks & Cellar
- `reservations.html` — Table booking form with time-slot & seating picker
- `about.html` — Our Story & Kitchen

## Features
- Separate HTML page for each category with smooth cross-page transitions
- Interactive **3D Cylindrical Carousel** (auto-spin, drag-to-spin, arrow controls)
- **3D Flip Dish Cards** revealing chef notes, pairings, allergens, and quick-add
- Sculpted **3D Animated Buttons** with glossy shine sweep, jelly bounce, click ripples, and magnetic hover pull
- Confetti burst & flying star orb animation into the persistent `localStorage` **Order Tray**
- Dietary filter pills, live search, sorting, and quick-view dish modal
- Fully offline-ready with local assets in `images/`

## Run Locally
Open `index.html` directly in your browser, or run:
```bash
python -m http.server 8000
```
Then visit `http://127.0.0.1:8000`.
