/**
 * Policy Voice — Supabase (free tier, minimal setup).
 * Saves proposals; loads highlighted entries for government display.
 */
(function () {
  const form = document.getElementById('policy-form');
  const banner = document.getElementById('policy-db-banner');
  const statusEl = document.getElementById('policy-status');
  const submitBtn = document.getElementById('policy-submit');
  const highlightsList = document.getElementById('policy-highlights-list');

  function readDb() {
    const cfg = window.SAMARITAN_DB || {};
    const url = (cfg.supabaseUrl || '').replace(/\/$/, '');
    const key = cfg.supabaseAnonKey || '';
    return { url: url, key: key, ready: Boolean(url && key) };
  }

  let db = readDb();
  if (banner && !db.ready) banner.classList.add('show');

  function apiHeaders(dbCfg) {
    return { apikey: dbCfg.key, Authorization: 'Bearer ' + dbCfg.key };
  }

  function showStatus(msg, type) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = 'policy-status show ' + type;
  }

  function escapeHtml(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return '';
    }
  }

  async function loadHighlights() {
    if (!highlightsList) return;

    db = readDb();
    if (banner) banner.classList.toggle('show', !db.ready);

    if (!db.ready) {
      highlightsList.className = 'highlights-empty';
      highlightsList.innerHTML =
        'Highlighted proposals will appear here once the database is connected. ' +
        'Citizens can still submit via the form (after setup) or <a href="https://wa.me/917006680923?text=Policy%20Voice%20proposal" target="_blank" rel="noopener noreferrer">WhatsApp</a>.';
      return;
    }

    try {
      const q =
        db.url +
        '/rest/v1/policy_proposals?highlighted=eq.true' +
        '&order=highlighted_at.desc.nullslast,created_at.desc' +
        '&limit=12' +
        '&select=policy_area,proposed_change,reason,state_ut,created_at,highlighted_at';

      const res = await fetch(q, { headers: apiHeaders(db) });
      if (!res.ok) throw new Error('Could not load highlights');

      const rows = await res.json();
      if (!rows.length) {
        highlightsList.className = 'highlights-empty';
        highlightsList.innerHTML =
          'No highlighted proposals yet. Submit yours below — selected entries will be published here for government agencies.';
        return;
      }

      highlightsList.className = 'highlights-grid';
      highlightsList.innerHTML = rows
        .map(function (r) {
          const meta = [r.state_ut, formatDate(r.highlighted_at || r.created_at)].filter(Boolean).join(' · ');
          return (
            '<article class="highlight-card">' +
            '<div class="hc-area">' + escapeHtml(r.policy_area) + '</div>' +
            '<div class="hc-change">' + escapeHtml(r.proposed_change) + '</div>' +
            '<div class="hc-reason">' + escapeHtml(r.reason) + '</div>' +
            (meta ? '<div class="hc-meta">' + escapeHtml(meta) + '</div>' : '') +
            '</article>'
          );
        })
        .join('');
    } catch (e) {
      console.error('Highlights load error:', e);
      highlightsList.className = 'highlights-empty';
      highlightsList.textContent = 'Could not load highlights. Proposals can still be submitted below.';
    }
  }

  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const payload = {
        policy_area: form.policy_area.value.trim(),
        proposed_change: form.proposed_change.value.trim(),
        reason: form.reason.value.trim(),
        submitter_name: form.submitter_name.value.trim() || null,
        email: form.email.value.trim() || null,
        phone: form.phone.value.trim() || null,
        state_ut: form.state_ut.value.trim() || null,
        consent: form.consent.checked,
        user_agent: navigator.userAgent.slice(0, 500),
        highlighted: false
      };

      db = readDb();
      if (!db.ready) {
        showStatus(
          'Database not connected. Hard-refresh this page (Cmd+Shift+R). If it persists, check samaritan-db.js or WhatsApp +91 70066 80923.',
          'warn'
        );
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Saving…';
      showStatus('Submitting your proposal…', 'warn');

      try {
        const res = await fetch(db.url + '/rest/v1/policy_proposals', {
          method: 'POST',
          headers: Object.assign(
            { 'Content-Type': 'application/json', Prefer: 'return=minimal' },
            apiHeaders(db)
          ),
          body: JSON.stringify(payload)
        });

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(errText || 'Server returned ' + res.status);
        }

        form.reset();
        showStatus(
          'Thank you. Your proposal is saved. If selected, it will be highlighted on this page for government agencies to review.',
          'ok'
        );
      } catch (err) {
        console.error('Policy submit error:', err);
        showStatus(
          'Could not save right now. Try again or WhatsApp +91 70066 80923 with your proposal.',
          'err'
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit to Policy Database';
      }
    });
  }

  loadHighlights();
})();
