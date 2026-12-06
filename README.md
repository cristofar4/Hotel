# Lumora Los Cabos

A hotel website with a frosted glass look, built with plain HTML, CSS and JavaScript. Nothing to install or build.

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000

## What is inside

* **Hero camera tour**: seven real photos play as one camera move. It circles the compound, approaches the entrance, pushes through the door, then moves through the lounge and suite to the ocean view. Play, pause, previous, next and chapter bars sit in the glass scene card, and the card text changes with each scene. The arrow keys also step through the tour.
* **Look**: every section is a frosted glass slab floating over a quiet mountain photograph. The hero is a glass frame whose photo has liquid cutouts for the search bar, the side rail and the welcome card; the cutouts flow open when the page loads.
* **Navbar**: fixed and always visible, built like the reference: an Explore pill on the left (opens a glass menu with a photo preview of each section), a search bar in the middle (Check in, Room Type and Max Price, each with its own dropdown that filters the rooms live) and a Book pill on the right.
* **Hero cards**: a frosted scene card with a cutout that holds the brand badge. The badge shows the tour progress and plays or pauses the tour.
* **Side rail**: home, date search, rooms, concierge chat, membership, today's events, settings (tour autoplay, film grain, mouse parallax) and day or night theme.
* **Sections**: welcome text that lights up word by word, a photo mosaic with a glass stat bar, a slow glass ticker, rooms with filters, tilt and a detail popup, an experiences grid, a clickable map of the grounds, dining tabs, a gallery that scrolls sideways (with a lightbox), offers, a booking desk with its own calendar and a live price total, directions, a newsletter and the footer.
* **Concierge chat**: a scripted assistant that answers common questions.

## Editing

* Text for the tour scenes, rooms, restaurants, map points and chat replies is in the data arrays at the top of `js/main.js`.
* Colors and fonts are the variables at the top of `css/style.css`.
* Photos are in `assets/img` and come from Unsplash. `backdrop.jpg` is the toned mountain photo behind the glass.
* The booking and newsletter forms only show a confirmation on the page. Connect them to your booking engine or email service where `js/main.js` says so.
* The brand name, address, phone number and email are placeholders.
