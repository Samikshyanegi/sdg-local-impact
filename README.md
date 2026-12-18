# BloodConnect Nepal

**SDG 3: Good Health and Well-being**
Live site: https://samikshyanegi.github.io/sdg-local-impact/
Repository: https://github.com/Samikshyanegi/sdg-local-impact

## The problem

Hospitals in Nepal can run short of blood during festivals and emergencies. The Nepal Red Cross Society has reported empty stocks of whole blood at its Central Blood Transfusion Service and asked healthy adults aged 18 and above to donate (source: The Himalayan Times, "Nepal Red Cross appeals for blood donors as hospital stocks run dry"). People often do not know which center to call or where to go.

## Who it helps

- People who want to donate blood and need a nearby center.
- Families looking for a blood bank in an emergency.
- Anyone who wants a phone number to call before travelling.

## What the site does

- Loads 15 blood banks and donation centers in Kathmandu Valley from `data.json` using `fetch()` and shows them as cards.
- **Search** by name or area, as you type.
- **Filter** by category (Red Cross, Government hospital, Security-force hospital, Private hospital). Search and filter work together.
- **Sort** by distance, nearest first or farthest first.
- **Summary panel** (calculated with `reduce`) that updates with the search and filter.
- **Favourites** saved in `localStorage`, so they stay after a refresh.
- **Report a new center** form with validation and error messages next to each field. New records are saved in `localStorage`.
- Friendly messages when nothing matches or when `data.json` fails to load.

## Built with

HTML5, CSS3 (Flexbox, Grid, CSS variables, mobile-first with media queries) and plain JavaScript (ES6+). No frameworks or libraries.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure |
| `style.css` | Styles |
| `script.js` | Behaviour |
| `data.json` | The 15 records |
| `sources.md` | Where each record came from |
| `NETWORK.md` | Network analysis with DevTools screenshots |
| `AI_LOG.md` | How I used AI |
| `lighthouse.png` | Lighthouse report (Accessibility 100) |
| `images/` | Network screenshots |

## Run it locally

`fetch()` does not work when you double-click `index.html`. Open the folder in VS Code and use the Live Server extension, or use the live site above.

## About the data

The names, areas and phone numbers come from public listings (see `sources.md`). Distances are measured by me on a map from my own location. Please call a center to confirm its hours before travelling.
