# NETWORK.md: Network analysis of BloodConnect Nepal

Live site: https://samikshyanegi.github.io/sdg-local-impact/
Tools: Chrome DevTools (Network tab) and `nslookup` in the VS Code terminal. Date checked: 18 December 2026.

## 1. URL anatomy

`https://samikshyanegi.github.io/sdg-local-impact/`

| Part | Value | Meaning |
|------|-------|---------|
| Scheme | `https` | Protocol used. HTTPS means the connection is encrypted (TLS). |
| Host | `samikshyanegi.github.io` | The server name. `samikshyanegi` is my GitHub username and `github.io` is GitHub Pages. |
| Port | 443 (hidden) | The default HTTPS port. DevTools shows the remote address as `185.199.110.153:443`. |
| Path | `/sdg-local-impact/` | The repository name. The server returns `index.html` from this folder. |

## 2. Requests on the first load

Screenshots: `images/network-page-request.png` and `images/network-data-json.png`.

| Request | Method | Status | What it is |
|---------|--------|--------|------------|
| Page (`/sdg-local-impact/`) | GET | 200 OK | The HTML document (`index.html`). |
| `data.json` | GET |200 OK | My 15 records, requested by `fetch()` in `script.js`. |

The page request also loads `style.css` and `script.js`, and `script.js` then calls `fetch("data.json")`.

## 3. Three response headers (page request)

| Header | Value | What it means |
|--------|-------|---------------|
| `Cache-Control` | `max-age=600` | The browser may reuse this response for 600 seconds (10 minutes) before asking the server again. |
| `Content-Encoding` | `gzip` | The server compressed the file before sending it, so it downloads faster. The browser decompresses it. |
| `Access-Control-Allow-Origin` | `*` | Other websites are allowed to read this response from a browser (a CORS setting). |

## 4. What happens on the second load

Screenshot: `images/network-second-load.png`.

| Request | Status | Size column | Explanation |
|---------|--------|-------------|-------------|
| Page (`/sdg-local-impact/`) | **304 Not Modified** | 0.1 kB | The browser asked the server if the page had changed. The server said no, so only a tiny reply was sent and the saved copy was used. |
| `style.css` | 200 | (memory cache) | Served from the browser's memory with no network request. |
| `script.js` | 200 | (memory cache) | Served from the browser's memory with no network request. |
| `data.json` | 200 | (disk cache) | Served from the copy saved on my disk. |

So the second load is faster because the browser reuses saved files instead of downloading everything again.

## 5. DNS result

Command: `nslookup samikshyanegi.github.io`

```
Server:  UnKnown
Address:  172.24.143.159

Non-authoritative answer:
Name:    samikshyanegi.github.io
Addresses:  2606:50c0:8002::153
          2606:50c0:8000::153
          2606:50c0:8001::153
          2606:50c0:8003::153
          185.199.109.153
          185.199.111.153
          185.199.108.153
          185.199.110.153
```

The host name resolves to four IPv4 addresses (`185.199.108.153` to `185.199.111.153`) and four IPv6 addresses (starting `2606:50c0:`). Several addresses are listed because GitHub Pages runs on many servers. "Non-authoritative answer" means the answer came from my DNS server's cache, not directly from GitHub's own name server. The browser connected to `185.199.110.153` on port 443.

## 6. Static or dynamic?

This is a **static website**. GitHub Pages only sends my files (`index.html`, `style.css`, `script.js`, `data.json`) exactly as they are stored. There is no server-side code and no database. The page changes in the browser through JavaScript: it reads `data.json` with `fetch()`, and saves favourites and new reports in `localStorage` on my own device. Records I add through the form are not stored on the server, so other visitors do not see them.

## 7. From typing the URL to seeing the page

1. The browser reads the URL: scheme `https`, host `samikshyanegi.github.io`, path `/sdg-local-impact/`.
2. DNS: the browser asks a DNS server for the host's IP address and gets, for example, `185.199.110.153`.
3. TCP connection to that IP on port 443.
4. TLS handshake: the browser and server agree on encryption and the server proves its identity with a certificate (the padlock).
5. The browser sends `GET /sdg-local-impact/` over HTTPS.
6. The server replies `200 OK` with the HTML, compressed with gzip.
7. The browser reads the HTML, then requests `style.css` and `script.js`.
8. `script.js` runs and requests `data.json` with `fetch()`.
9. JavaScript builds the cards from the JSON and the page is shown.
