# Fix 404 — 3 steps (your repo is empty on GitHub)

**Problem:** `DNDAAMJUNTA` is not on GitHub yet. Wrong username was used (`soumyadeepdas`). Correct: **SoumyadeepDas**.

---

## Step 1 — Create repo (1 minute)

1. Open: https://github.com/new  
2. Owner: **SoumyadeepDas**  
3. Repository name: **DNDAAMJUNTA**  
4. **Public**  
5. Do NOT add README  
6. **Create repository**

---

## Step 2 — Upload files (no Terminal)

1. On the new empty repo page, click **uploading an existing file**  
2. Open Finder → `Documents` → `DND SAMARITAN `  
3. Drag these into GitHub:

   - `index.html` ← required  
   - `.nojekyll` ← required for Pages  
   - `policy-form.js`  
   - `config.js`  
   - `README.md`  

4. Click **Commit changes**

---

## Step 3 — Turn on Pages

1. **Settings** → **Pages**  
2. Source: **Deploy from a branch**  
3. Branch: **main**, Folder: **/ (root)**  
4. **Save**  
5. Wait 2–5 minutes  

**Your live URL:**

https://soumyadeepdas.github.io/DNDAAMJUNTA/

(Open exactly this — not the github.com code tab.)

---

## Optional — push with Terminal later

```bash
cd "/Users/soumyadeepdas/Documents/DND SAMARITAN "
git push -u origin main
```

Username: `SoumyadeepDas`  
Password: token (`ghp_...`) only at password prompt.
