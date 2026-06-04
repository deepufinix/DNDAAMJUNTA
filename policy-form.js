/**
 * Policy Voice — saves proposals to Supabase table `policy_proposals`.
 */
(function () {
  const form = document.getElementById('policy-form');
  const banner = document.getElementById('policy-db-banner');
  const statusEl = document.getElementById('policy-status');
  const submitBtn = document.getElementById('policy-submit');

  if (!form) return;

  const cfg = window.SAMARITAN_DB || {};
  const url = (cfg.supabaseUrl || '').replace(/\/$/, '');
  const key = cfg.supabaseAnonKey || '';
  const dbReady = Boolean(url && key);

  if (!dbReady && banner) banner.classList.add('show');

  function showStatus(msg, type) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = 'policy-status show ' + type;
  }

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
      user_agent: navigator.userAgent.slice(0, 500)
    };

    if (!dbReady) {
      showStatus(
        'Database is not connected. Please WhatsApp your proposal to +91 70066 80923, or ask the site admin to configure config.js.',
        'warn'
      );
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving…';
    showStatus('Submitting your proposal…', 'warn');

    try {
      const res = await fetch(url + '/rest/v1/policy_proposals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: key,
          Authorization: 'Bearer ' + key,
          Prefer: 'return=minimal'
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || 'Server returned ' + res.status);
      }

      form.reset();
      showStatus(
        'Thank you. Your policy proposal is saved in our database. The Samaritan may contact you if you left contact details.',
        'ok'
      );
    } catch (err) {
      console.error('Policy submit error:', err);
      showStatus(
        'Could not save right now. Please try again or WhatsApp +91 70066 80923 with your proposal.',
        'err'
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit to Policy Database';
    }
  });
})();
