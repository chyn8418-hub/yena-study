(function () {
  const SUPABASE_URL = "https://ebqswjlcurcyabggnheo.supabase.co";
  const SUPABASE_KEY = "sb_publishable_OeEXCyFsaFjaR9pPhR7nUA_AhSqx98L";
  const TABLE = "yena_app_state";

  function collectSnapshot(prefix) {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(prefix)) {
        data[k] = localStorage.getItem(k);
      }
    }
    return data;
  }

  function applySnapshot(prefix, data) {
    if (!data || typeof data !== "object") return false;
    let changed = false;
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(prefix) && !(k in data)) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => {
      localStorage.removeItem(k);
      changed = true;
    });
    Object.keys(data).forEach((k) => {
      if (k.startsWith(prefix) && localStorage.getItem(k) !== data[k]) {
        localStorage.setItem(k, data[k]);
        changed = true;
      }
    });
    return changed;
  }

  window.initYenaSync = function (appId, prefix, onSynced) {
    let pushTimer = null;
    let isApplying = false;

    async function pullFromCloud() {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/${TABLE}?app_id=eq.${encodeURIComponent(appId)}&select=state`,
          {
            headers: {
              apikey: SUPABASE_KEY,
            },
          }
        );
        if (!res.ok) return;
        const rows = await res.json();
        if (rows && rows.length > 0 && rows[0].state && Object.keys(rows[0].state).length > 0) {
          isApplying = true;
          const changed = applySnapshot(prefix, rows[0].state);
          isApplying = false;
          if (changed && typeof onSynced === "function") onSynced();
        } else {
          const local = collectSnapshot(prefix);
          if (Object.keys(local).length > 0) {
            pushToCloud();
          }
        }
      } catch (_) {}
    }

    async function pushToCloud() {
      if (isApplying) return;
      try {
        const state = collectSnapshot(prefix);
        await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_KEY,
            Prefer: "resolution=merge-duplicates",
          },
          body: JSON.stringify({
            app_id: appId,
            state,
            updated_at: new Date().toISOString(),
          }),
        });
      } catch (_) {}
    }

    function schedulePush() {
      if (isApplying) return;
      clearTimeout(pushTimer);
      pushTimer = setTimeout(pushToCloud, 300);
    }

    // Wrap localStorage.setItem / removeItem for this prefix
    const origSet = localStorage.setItem.bind(localStorage);
    const origRemove = localStorage.removeItem.bind(localStorage);
    localStorage.setItem = function (k, v) {
      origSet(k, v);
      if (!isApplying && k && k.startsWith(prefix)) schedulePush();
    };
    localStorage.removeItem = function (k) {
      origRemove(k);
      if (!isApplying && k && k.startsWith(prefix)) schedulePush();
    };

    pullFromCloud();
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") pullFromCloud();
    });
  };
})();
