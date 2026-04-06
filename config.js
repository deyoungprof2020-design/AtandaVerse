// ── ATANDA VERSE — SHARED CONFIG ─────────────────────────────────────────
// Single source of truth for Supabase credentials.
// All pages load this before their own scripts.

(function () {
  var URL_KEY = 'iv_sb_url';
  var KEY_KEY = 'iv_sb_key';
  var SKIP_KEY = 'iv_setup_skip';

  function cleanUrl(url) {
    return String(url || '').trim().replace(/\/+$/, '');
  }

  var savedUrl = cleanUrl(localStorage.getItem(URL_KEY));
  var savedKey = String(localStorage.getItem(KEY_KEY) || '').trim();

  if (savedUrl) localStorage.setItem(URL_KEY, savedUrl);
  else localStorage.removeItem(URL_KEY);

  if (savedKey) localStorage.setItem(KEY_KEY, savedKey);
  else localStorage.removeItem(KEY_KEY);

  if (savedUrl && savedKey && !localStorage.getItem(SKIP_KEY)) {
    localStorage.setItem(SKIP_KEY, '1');
  }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function hashString(value) {
    var str = String(value || '');
    var hash = 0;
    for (var i = 0; i < str.length; i += 1) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return 'h' + Math.abs(hash).toString(36);
  }

  function getCreds() {
    var url = cleanUrl(localStorage.getItem(URL_KEY));
    var key = String(localStorage.getItem(KEY_KEY) || '').trim();
    if (!url || !key) return null;
    return { url: url, key: key };
  }

  function mergeTags(tags) {
    if (!tags) return '';
    var list = Array.isArray(tags) ? tags : String(tags).split(',');
    var deduped = [];
    list.forEach(function (tag) {
      var clean = String(tag || '').trim().toLowerCase();
      if (clean && deduped.indexOf(clean) === -1) deduped.push(clean);
    });
    return deduped.join(', ');
  }

  async function sbFetch(path, options) {
    var creds = getCreds();
    if (!creds) throw new Error('Supabase credentials missing');
    var opts = options || {};
    var headers = Object.assign({
      apikey: creds.key,
      Authorization: 'Bearer ' + creds.key,
      'Content-Type': 'application/json'
    }, opts.headers || {});
    var response = await fetch(creds.url + '/rest/v1/' + path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body || null
    });
    if (!response.ok) throw new Error(await response.text());
    if (response.status === 204) return null;
    return response.json();
  }

  async function captureSubscriber(payload) {
    var email = normalizeEmail(payload && payload.email);
    if (!email) return { ok: false, reason: 'missing-email' };
    var now = new Date().toISOString();
    var source = String((payload && payload.source) || 'site').trim().toLowerCase();
    var name = String((payload && payload.name) || '').trim();
    var tags = mergeTags((payload && payload.tags) || []);
    var subscriberId = 'sub-' + hashString(email);
    var eventId = 'subevt-' + Date.now() + '-' + hashString(email + '-' + source + '-' + now);
    var subscriber = {
      id: subscriberId,
      email: email,
      name: name,
      source: source,
      tags: tags,
      subscribed_at: now
    };

    try {
      await sbFetch('subscribers?on_conflict=email', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(subscriber)
      });
    } catch (err) {
      console.warn('Subscriber capture failed', err);
      return { ok: false, reason: err && err.message ? err.message : 'capture-failed' };
    }

    try {
      await sbFetch('subscriber_events', {
        method: 'POST',
        headers: { Prefer: 'return=minimal' },
        body: JSON.stringify({
          id: eventId,
          subscriber_email: email,
          source: source,
          tag_snapshot: tags,
          name_snapshot: name,
          meta: JSON.stringify((payload && payload.meta) || {}),
          created_at: now
        })
      });
    } catch (err) {
      console.warn('Subscriber event capture skipped', err);
    }

    return { ok: true, email: email };
  }

  window.ivGetSupabaseCreds = getCreds;
  window.ivCaptureSubscriber = captureSubscriber;
})();
