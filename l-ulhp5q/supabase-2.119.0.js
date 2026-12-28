// Demo van de lerarenpagina's (27/12/2026, Jules: "online, maar alleen voor mij te bekijken").
// Vervangt supabase-2.119.0.js: er gaat niets naar de server, niets wordt bewaard buiten dit tabblad.
// Gemaakt door scripts/maak-leraren-demo.sh. Elk e-mailadres en wachtwoord werkt; de leraar is de verzonnen Sofie.
(function () {
  const K = "taalkaart-leraren-demo";
  const begin = () => ({
    ingelogd: false,
    rij: { naam: "Sofie Peeters", school: "Centrum Voorbeeld", niveau: "A1", plan: "gratis", status: "goedgekeurd" },
    klassen: [
      { klas: "Sofie dinsdag", code: "KLAS42", toestellen: 7, actief: true },
      { klas: "Sofie avond", code: "AVND77", toestellen: 2, actief: true },
    ],
  });
  const lees = () => { try { return JSON.parse(sessionStorage.getItem(K)) || begin(); } catch { return begin(); } };
  const zet = (s) => { try { sessionStorage.setItem(K, JSON.stringify(s)); } catch {} };
  const gebruiker = () => ({ id: "demo", email: "sofie@voorbeeld.be", user_metadata: {} });
  const sessie = () => (lees().ingelogd ? { access_token: "demo", user: gebruiker() } : null);
  const ok = (data) => Promise.resolve({ data, error: null });
  const wacht = (ms) => new Promise((r) => setTimeout(r, ms));

  function tabel(naam) {
    const q = {
      select() { return q; },
      eq() { return q; },
      async maybeSingle() { await wacht(150); return { data: naam === "leraren" ? lees().rij : null, error: null }; },
      async insert(rij) { const s = lees(); s.rij = { plan: "gratis", ...rij, status: "wacht" }; delete s.meta; zet(s); return { error: null }; },
      update(rij) { const s = lees(); s.rij = { ...s.rij, ...rij }; zet(s); return { eq: () => ok(null) }; },
    };
    return q;
  }

  const client = {
    auth: {
      async signUp({ options }) {
        // zoals echt: eerst de mail om het e-mailadres te bevestigen (geen sessie); daarna aanmelden = de aanvraag
        await wacht(300);
        const s = lees(); s.ingelogd = false; s.rij = null; s.meta = (options && options.data) || {}; zet(s);
        return { data: { user: { ...gebruiker(), user_metadata: s.meta }, session: null }, error: null };
      },
      async signInWithPassword() {
        await wacht(300);
        const s = lees(); s.ingelogd = true; if (!s.rij && !s.meta) s.rij = begin().rij; zet(s);
        return { data: { session: sessie() }, error: null };
      },
      async getSession() {
        const se = sessie();
        const s = lees();
        if (se && s.meta) se.user.user_metadata = s.meta;
        return { data: { session: se }, error: null };
      },
      resetPasswordForEmail: () => ok({}),
      updateUser: () => ok({}),
      async signOut() { const s = lees(); s.ingelogd = false; zet(s); return { error: null }; },
      onAuthStateChange() { return { data: { subscription: { unsubscribe() {} } } }; },
    },
    from: tabel,
    async rpc(f, a) {
      await wacht(150);
      const s = lees();
      if (f === "mag_leraar_worden") return { data: true, error: null };
      if (f === "mijn_klassen") return { data: s.klassen, error: null };
      if (f === "mijn_leraarscode") return { data: "LRR123", error: null };
      if (f === "maak_klas") {
        const code = "DEMO" + (s.klassen.length + 1);
        s.klassen.push({ klas: a.p_klas, code, toestellen: 0, actief: true }); zet(s);
        return { data: code, error: null };
      }
      if (f === "stop_klas") { s.klassen = s.klassen.filter((k) => k.code !== a.p_code); zet(s); return { data: true, error: null }; }
      if (f === "wis_mijn_account") { zet(begin()); return { data: true, error: null }; }
      return { data: null, error: { message: "demo" } };
    },
    storage: { from: () => ({ createSignedUrl: () => ok({ signedUrl: "demo-download.html" }) }) },
  };
  window.supabase = { createClient: () => client };

  // het klasoverzicht komt in de echte versie van een serverfunctie
  const echteFetch = window.fetch.bind(window);
  window.fetch = async (url, o) => {
    if (String(url).includes("/functions/v1/klasoverzicht")) {
      await wacht(200);
      const d = (i, v) => ({ dag: `2026-12-${String(13 + i).padStart(2, "0")}`, vragen: v });
      const body = { klassen: [
        { klas: "Sofie dinsdag", toestellen: 7, vragen: 1240, goed: 87, week: 312, te_weinig: false,
          dagen: [0, 40, 80, 20, 0, 0, 120, 60, 90, 0, 30, 150, 70, 45].map((v, i) => d(i, v)),
          themas: [{ nr: 1, vragen: 500 }, { nr: 2, vragen: 400 }, { nr: 3, vragen: 340 }] },
        { klas: "Sofie avond", toestellen: 2, te_weinig: true, vragen: 0, goed: 0, week: 0, dagen: [], themas: [] },
      ] };
      return new Response(JSON.stringify(body), { status: 200, headers: { "Content-Type": "application/json" } });
    }
    return echteFetch(url, o);
  };

  // een balk bovenaan: dit is een demo, en knoppen om de toestanden te bekijken
  function balk() {
    const b = document.createElement("div");
    b.style.cssText = "position:sticky;top:0;z-index:99;background:#1F4B43;color:#fff;font:14px/1.4 system-ui,sans-serif;padding:8px 12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center";
    b.innerHTML = '<b>Demo</b><span style="opacity:.85">Verzonnen leraar en klassen. Niets wordt bewaard.</span>';
    const knop = (t, fn) => { const k = document.createElement("button"); k.textContent = t; k.type = "button";
      k.style.cssText = "background:#fff;color:#1F4B43;border:0;border-radius:6px;padding:4px 10px;font:600 13px system-ui;cursor:pointer";
      k.onclick = () => { fn(); location.reload(); }; b.append(k); };
    knop("Nieuwe aanvraag (wacht)", () => { const s = begin(); s.ingelogd = true; s.rij.status = "wacht"; zet(s); });
    knop("Goedgekeurd", () => { const s = begin(); s.ingelogd = true; zet(s); });
    knop("Geweigerd", () => { const s = begin(); s.ingelogd = true; s.rij.status = "geweigerd"; zet(s); });
    knop("Opnieuw (uitgelogd)", () => zet(begin()));
    document.body.prepend(b);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", balk); else balk();
})();
