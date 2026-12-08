# FocusPulse

FocusPulse is a lightweight daily screen-time and focus tracker built with plain HTML, CSS, and JavaScript.

## Live Demo

View and test the application directly in your browser without downloading any files:  
👉 **[Launch FocusPulse Live](https://princeadhikari-pixel.github.io/FSE_Task/)**

## Features

- Log the date, screen time, focus rating, and an optional note
- View 7-day average screen time and focus
- Identify the day with the best focus rating
- Review, delete, or clear saved entries
- Store entries in browser local storage
- Use the interface on desktop or mobile layouts

## Run locally

Open `index.html` directly in a browser, or serve the folder with a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

- `index.html` - page structure and input form
- `style.css` - layout, styling, and responsive behavior
- `script.js` - entry management, summaries, and local storage

## Storage

Entries are saved in the browser under the `focuspulse_logs_v1` local-storage key. Data remains in the browser and is not sent to a server.
