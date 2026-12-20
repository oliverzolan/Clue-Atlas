# Clue Atlas

[Open Clue Atlas](https://oliverzolan.github.io/Clue-Atlas/)

Clue Atlas is an independent geography study tool for GeoGuessr players.
Explore highway markers and phone area codes on the same map, or practice recalling them by country and continent.

## Try it

- Choose **Highways** and open **Sign guide** to compare marker designs.
- Search for **BR-101** or **Hamburg** to locate a route example.
- Switch to **Area codes** to keep the same country and study local prefixes.
- Choose **Practice** to test yourself and reveal the answer.

## Coverage

The highway collection covers 117 GeoGuessr Explorer locations.
Illustrations simplify the signs, and dashed frames indicate references or named streets.
Pins mark example locations and lines trace selected sections.
The map is for study and does not provide navigation.

Phone coverage varies by country.
Some maps show dialing boundaries, some show examples within administrative regions, and some provide only national clues.
Open **Sources & coverage** in the atlas for data credits, license information and limitations.

## Run locally

Open `index.html` with the other files in place, or run `python3 -m http.server 8000` from the repository root and visit [localhost](http://localhost:8000/).
The site uses plain HTML, CSS and JavaScript with no build step.
The initial download includes the world map and phone data.

## Repository layout

- `index.html` contains the controls, explanatory text and source credits.
- `atlas.css` styles the map and responsive layouts.
- `atlas.js` handles rendering, marker drawings, search and quizzes.
- `data/phone.js` contains map geometry, numbering examples and Explorer regions.
- `data/highways.js` contains the road examples and selected route sections.

GitHub Pages serves the repository root from the `main` branch.
