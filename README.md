# The Samaritan (DnD)

Public-interest grievance navigation for India — RTI, CPGRAMS, e-Jagriti, NHRC, and more.

**WhatsApp:** [+91 70066 80923](https://wa.me/917006680923)

## GitHub Pages (free hosting)

Repository: **[github.com/deepufinix/DNDAAMJUNTA](https://github.com/deepufinix/DNDAAMJUNTA)**

GitHub owner: **deepufinix**

1. Create the repo (if missing): [github.com/new](https://github.com/new) → name **DNDAAMJUNTA** → Public → Create (no README).

2. Push:
   ```bash
   cd "/Users/soumyadeepdas/Documents/DND SAMARITAN "
   git push -u origin main
   ```
   - **Username:** `deepufinix`
   - **Password:** Personal Access Token (`ghp_...`) — not your GitHub password

3. **Settings → Pages** → Branch **main** → folder **/** (root)

4. Live site: **https://deepufinix.github.io/DNDAAMJUNTA/**

### Custom domain (after you register)

1. Buy a domain (see availability below).
2. Add a `CNAME` file in this repo with one line: `thesamaritan.in` (your domain).
3. At your registrar, add DNS records GitHub shows under Pages → Custom domain.
4. In `index.html`, uncomment and set the canonical link to your live URL.

## Domain availability (checked via WHOIS)

| Domain | Status |
|--------|--------|
| **thesamaritan.in** | Available |
| **thesamaritan.org.in** | Available |
| **dndsamaritan.in** | Available |
| **dndaamjunta.in** | Available |
| **nyaymarg.in** | Available |
| **shikayatsahar.in** | Available |
| **grievancecompass.in** | Available |
| **aadnd.in** | Available |
| **thesamaritan.help** | Available |
| **indiasamaritan.org** | Available |

**Recommended:** register `thesamaritan.in` and `dndsamaritan.in`, point both to GitHub Pages.

## Policy Voice form (database)

Citizens submit **proposed policy changes** at **`policy-voice.html`**. Data is stored in **Supabase** (free, minimal setup — no backend server).

**Selected proposals** can be marked `highlighted = true` in Supabase; they appear on the Policy Voice page under **Highlighted for Government Attention** for ministries and agencies.

Full steps: **`POLICY-VOICE-SETUP.md`** (~5 minutes).

### One-time Supabase setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** → run the full script in `supabase-schema.sql`.
3. Go to **Project Settings → API** and copy:
   - Project URL  
   - `anon` `public` key (safe for the website with Row Level Security enabled)
4. Edit `samaritan-db.js` in this folder (see `POLICY-VOICE-SETUP.md`):

```javascript
window.SAMARITAN_DB = {
  supabaseUrl: 'https://xxxxx.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
};
```

5. Push to GitHub. View submissions in Supabase **Table Editor → policy_proposals**.

Until `samaritan-db.js` is filled, the form shows a banner and suggests WhatsApp (+91 70066 80923).

**Security:** Visitors can **insert** proposals and **read highlighted rows only**. All other rows are admin-only in the Supabase dashboard.

**To highlight for govt:** Table Editor → set `highlighted` to `true` on a row.

## Local preview

```bash
cd "/Users/soumyadeepdas/Documents/DND SAMARITAN "
python3 -m http.server 8080
# open http://localhost:8080/policy-voice.html
```

Or use Node: `npx serve .`

Files: `index.html`, `policy-voice.html`, `policy-form.js`, `samaritan-db.js`, `supabase-schema.sql`

## License

Content © The Samaritan. Government portal links belong to respective authorities.
