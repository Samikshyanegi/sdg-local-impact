# AI_LOG.md

AI tool used: Claude (Anthropic), in the chat app. I used it to plan the project, generate a first version of the site code, and fix Git and setup problems. I reviewed the code and am responsible for being able to explain it.

## The 5 most important prompts

| # | What I asked | What the AI gave me | What I did with it |
|---|--------------|---------------------|--------------------|
| 1 | I uploaded the assignment PDF and asked the AI to read the rules and requirements before we built anything. | A summary of Parts A to D, the files I need, the marking scheme and the viva rules. | I used it as my checklist. I checked it against the PDF. |
| 2 | "Let's make this happen fast." | A first version of `index.html`, `style.css`, `script.js`, `data.json` and `sources.md`, with 15 records from public listings. | I tested the site with Live Server and on the live GitHub Pages link, and checked that the cards load, search, filter, favourites and the form work. |
| 3 | I asked whether to reuse my old project, Pani-tracker, or build BloodConnect Nepal. | A comparison. Pani-tracker used fictional demo data and had several pages and one commit, so the AI advised staying with BloodConnect. | I decided to stay with BloodConnect Nepal. |
| 4 | I pasted my Git errors (author identity unknown, nothing to commit, connection reset). | Step-by-step fixes: set `user.name` and `user.email`, rerun the commit, retry the push. | I ran the commands and my commits reached GitHub. |
| 5 | I sent DevTools and `nslookup` screenshots and asked for help writing `NETWORK.md`. | A draft of `NETWORK.md`, a draft `README.md`, and this log. | I checked every status code and header against my screenshots, and edited the `data.json` row myself. |

## Where the AI was wrong or unhelpful

- **Wrong email.** I dictated my email and the AI typed `samiksenegi225@gmail.com`. My Google profile screenshot showed `samikshyanegi225@gmail.com`. I found out by comparing the two, then reset `git config` with the correct one.
- **F12 did not work.** The AI told me to press F12 for DevTools, but on my ASUS laptop it opened the MyASUS app. I used Ctrl + Shift + I instead.
- **Distances are empty.** The AI could not measure real distances for me, so `distanceKm` started as `null` for every record. Sorting and the average distance do not work until I measure them myself.

## One feature I wrote or rewrote myself

WRITE THIS YOURSELF. Pick one real feature and describe what you did in your own words. Examples: change the sort so it also works on another field, add a new validation rule to the report form, make the search also match the phone number, or rewrite one function in `script.js` from scratch.

- Feature:
- What I changed or wrote:
- How I tested it:
- Commit message for it:
