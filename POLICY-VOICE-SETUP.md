# Policy Voice — Database setup (5 minutes, free)

Uses **[Supabase](https://supabase.com)** only — no server code, works with GitHub Pages.

## 1. Create Supabase project

1. Sign up at [supabase.com](https://supabase.com) (free).
2. **New project** → name e.g. `samaritan-policy` → set a database password → Create.

## 2. Create the table

1. **SQL Editor** → **New query**.
2. Paste entire contents of `supabase-schema.sql` → **Run**.

## 3. Connect the website

1. **Project Settings** → **API**.
2. Copy **Project URL** and **anon public** key.
3. Edit `samaritan-db.js` on your Mac (the site loads this file; `config.js` is blocked by some ad blockers):

```javascript
window.SAMARITAN_DB = {
  supabaseUrl: 'https://xxxxx.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
};
```

4. Upload `samaritan-db.js` to GitHub (repo `deepufinix/DNDAAMJUNTA`) or `git push`.

## 4. Test

1. Open [Policy Voice](https://deepufinix.github.io/DNDAAMJUNTA/policy-voice.html).
2. Submit a test proposal.
3. In Supabase → **Table Editor** → `policy_proposals` → see the new row.

## 5. Highlight a proposal for government (admin)

In Supabase **Table Editor** → `policy_proposals`:

| Column | Set to |
|--------|--------|
| `highlighted` | `true` |
| `highlighted_at` | now (optional) |

Save. It appears on the website under **Highlighted for Government Attention**.

To remove from public view: set `highlighted` to `false`.

## Security

- Visitors can **submit** and **read highlighted rows only**.
- All other submissions are visible only in your Supabase dashboard (login required).

## No Supabase?

Form shows WhatsApp fallback (+91 70066 80923).
