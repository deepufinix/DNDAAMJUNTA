# The Samaritan (DnD)

Public-interest grievance navigation for India — RTI, CPGRAMS, e-Jagriti, NHRC, and more.

**WhatsApp:** [+91 70066 80923](https://wa.me/917006680923)

## GitHub Pages (free hosting)

1. Create a new repository on GitHub (e.g. `the-samaritan` or `dnd-samaritan`).
2. Push this folder:
   ```bash
   cd "/Users/soumyadeepdas/Documents/DND SAMARITAN "
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main** / folder **/** (root)
4. Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO/`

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

Citizens can submit **proposed policy changes** and **reasons** at `#policy-voice` on the site. Data is stored in **Supabase** (free PostgreSQL).

### One-time Supabase setup (~10 minutes)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** → run the full script in `supabase-schema.sql`.
3. Go to **Project Settings → API** and copy:
   - Project URL  
   - `anon` `public` key (safe for the website with Row Level Security enabled)
4. Edit `config.js` in this folder:

```javascript
window.SAMARITAN_DB = {
  supabaseUrl: 'https://xxxxx.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
};
```

5. Push to GitHub. View submissions in Supabase **Table Editor → policy_proposals**.

Until `config.js` is filled, the form shows a banner and suggests WhatsApp (+91 70066 80923).

**Security:** Anonymous users can only **insert** rows (with consent). They cannot read others’ submissions. You review data in the Supabase dashboard.

## Local preview

```bash
cd "/Users/soumyadeepdas/Documents/DND SAMARITAN "
python3 -m http.server 8080
# open http://localhost:8080#policy-voice
```

Or use Node: `npx serve .`

Files: `index.html`, `policy-form.js`, `config.js`, `supabase-schema.sql`

## License

Content © The Samaritan. Government portal links belong to respective authorities.
