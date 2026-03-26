# OpsPulse

OpsPulse is a lightweight operations application for a growing company that needs one place to:

- Track team priorities.
- Log customer escalations.
- Keep an executive daily brief and real-time snapshot.

## Run locally

From this project directory, start a local static server:

```bash
python -m http.server 8000
```

Then open:

- `http://localhost:8000`
- `http://127.0.0.1:8000`

## Access from your local network (LAN)

Yes — the app can be accessible on your local network.

1. Find your machine IP on the LAN (for example `192.168.1.25`).
2. Start the server bound to all interfaces:

```bash
python -m http.server 8000 --bind 0.0.0.0
```

3. Open from another device on the same Wi-Fi/LAN:

- `http://192.168.1.25:8000`

### If another device cannot connect

- Ensure both devices are on the same local network.
- Allow inbound TCP port `8000` in your OS firewall.
- Make sure VPN or corporate endpoint security is not blocking local inbound traffic.

## Why this app is useful for most companies

Most teams eventually need a single lightweight command center to answer:

- What are the top priorities and who owns them?
- Which customer issues are currently at risk?
- What should leadership know today?

OpsPulse gives your company those answers in one fast, no-login page.
