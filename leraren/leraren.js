// Taalkaart voor leraren (Jules, 26/12/2026): een account maken (naam, e-mail, school, niveau, wachtwoord),
// aanmelden, wachtwoord vergeten, klassen maken met code en QR-code, de eigen code voor de gsm van de leraar,
// gegevens wijzigen en het account wissen. De database: server/supabase/migrations/20261226000000_leraren.sql.
(function () {
  const C = window.TAALKAART_LERAREN;
  const sb = window.supabase.createClient(C.url, C.sleutel);
  const $ = (id) => document.getElementById(id);
  const PAGINA = location.origin + location.pathname;
  let herstel = false;

  function melding(tekst, fout) {
    const m = $("melding");
    m.textContent = tekst || "";
    m.className = "melding" + (fout ? " fout" : "");
    m.hidden = !tekst;
    if (tekst) m.scrollIntoView({ block: "nearest" });
  }
  function toon(id) {
    for (const v of ["v-start", "v-wachtwoord", "v-wacht", "v-mijn"]) $(v).hidden = v !== id;
  }
  async function bezig(knop, fn) {
    if (knop) knop.disabled = true;
    try {
      return await fn();
    } finally {
      if (knop) knop.disabled = false;
    }
  }
  /** Foutmeldingen van Supabase in gewone taal. */
  function fout(e) {
    const t = (e && e.message) || "";
    if (/Invalid login/i.test(t)) return "Dit e-mailadres of wachtwoord klopt niet.";
    if (/not confirmed/i.test(t)) return "Bevestig eerst je e-mailadres met de link in de mail.";
    if (/already registered/i.test(t)) return "Er is al een account met dit e-mailadres. Meld je aan.";
    if (/rate limit|too many/i.test(t)) return "Even te veel pogingen. Probeer het over een paar minuten opnieuw.";
    if (/10 klassen/.test(t)) return "Je hebt al 10 klassen. Stop eerst een klas die gedaan is.";
    if (/Password should/i.test(t)) return "Kies een wachtwoord van minstens 8 tekens.";
    return "Dat lukte niet. Probeer het opnieuw of mail naar info@taalkaart.be.";
  }
  const klasLink = (code, naam) => `${C.klaspagina}?code=${encodeURIComponent(code)}` + (naam ? `&k=${encodeURIComponent(naam)}` : "");
  function qr(el, tekst) {
    const q = window.qrcode(0, "M");
    q.addData(tekst);
    q.make();
    const img = document.createElement("img");
    img.src = q.createDataURL(8, 2);
    img.alt = "QR-code";
    el.replaceChildren(img);
  }

  // ── Tabs: account maken of aanmelden ─────────────────────────────────────────────────────────────────────────
  function tab(nieuw) {
    $("tab-nieuw").setAttribute("aria-selected", String(nieuw));
    $("tab-in").setAttribute("aria-selected", String(!nieuw));
    $("f-nieuw").hidden = !nieuw;
    $("f-in").hidden = nieuw;
    melding("");
  }
  $("tab-nieuw").addEventListener("click", () => tab(true));
  $("tab-in").addEventListener("click", () => tab(false));

  $("f-nieuw").addEventListener("submit", (e) => {
    e.preventDefault();
    bezig(e.submitter, async () => {
      const gegevens = {
        naam: $("n-naam").value.trim(), school: $("n-school").value.trim(), niveau: $("n-niveau").value,
        bericht: $("n-bericht").value.trim(),
      };
      const { data, error } = await sb.auth.signUp({
        email: $("n-email").value.trim(),
        password: $("n-ww").value,
        options: { emailRedirectTo: PAGINA, data: gegevens },
      });
      if (error) return melding(fout(error), true);
      if (data.session) return laad();
      melding("Bijna klaar. Je krijgt een e-mail: klik op de link om je e-mailadres te bevestigen. Geen mail? Kijk ook bij de ongewenste berichten. Daarna kijken we je aanvraag na, en je krijgt zo snel mogelijk een antwoord.");
    });
  });

  $("f-in").addEventListener("submit", (e) => {
    e.preventDefault();
    bezig(e.submitter, async () => {
      const { error } = await sb.auth.signInWithPassword({ email: $("i-email").value.trim(), password: $("i-ww").value });
      if (error) return melding(fout(error), true);
      melding("");
      await laad();
    });
  });

  $("vergeten").addEventListener("click", async () => {
    const email = $("i-email").value.trim();
    if (!email) return melding("Vul eerst je e-mailadres in.", true);
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: PAGINA });
    if (error) return melding(fout(error), true);
    melding("Kijk in je mailbox: je krijgt een link om een nieuw wachtwoord te kiezen.");
  });

  $("v-wachtwoord").addEventListener("submit", (e) => {
    e.preventDefault();
    bezig(e.submitter, async () => {
      const { error } = await sb.auth.updateUser({ password: $("w-ww").value });
      if (error) return melding(fout(error), true);
      herstel = false;
      melding("Je nieuwe wachtwoord is bewaard.");
      await laad();
    });
  });

  for (const knop of ["uitloggen", "uitloggen2"])
    $(knop).addEventListener("click", async () => {
      await sb.auth.signOut();
      location.href = PAGINA;
    });

  // ── Aangemeld ────────────────────────────────────────────────────────────────────────────────────────────────
  async function leraar(gebruiker) {
    const { data } = await sb.from("leraren").select("naam, school, niveau, plan, status").maybeSingle();
    if (data) return data;
    // de eerste keer na de bevestiging: de gegevens uit het formulier
    const m = gebruiker.user_metadata || {};
    // het formulier vraagt naam, school en uitleg (Jules, 28/12/2026 avond); een oudere aanvraag zonder school blijft werken
    const rij = { naam: (m.naam || "").trim(), school: (m.school || "").trim(), niveau: m.niveau || "", bericht: (m.bericht || "").trim() };
    if (rij.naam.length < 2) return null;
    const { error } = await sb.from("leraren").insert(rij);
    if (error) {
      // afgesloten (26/12/2026): alleen de adressen die Jules toeliet
      const { data: mag } = await sb.rpc("mag_leraar_worden");
      return mag === false ? "dicht" : null;
    }
    return (await sb.from("leraren").select("naam, school, niveau, plan, status").maybeSingle()).data;
  }

  async function laad() {
    if (herstel) return toon("v-wachtwoord");
    const { data } = await sb.auth.getSession();
    const gebruiker = data.session && data.session.user;
    if (!gebruiker) return toon("v-start");
    const l = await leraar(gebruiker);
    if (l === "dicht") {
      await sb.auth.signOut();
      toon("v-start");
      return melding("Taalkaart voor leraren is nog niet open. Je hoort het van ons zodra je een account kan maken.", true);
    }
    if (l && l.status !== "goedgekeurd") {
      // Jules keurt elke leraar goed (26/12/2026)
      toon("v-wacht");
      if (l.status === "geweigerd") {
        $("wacht-kop").textContent = "Je aanvraag is niet goedgekeurd";
        $("wacht-tekst").textContent = "Taalkaart voor leraren is alleen voor leraren Nederlands. Is dit een vergissing? Mail naar info@taalkaart.be en vertel bij welke school je lesgeeft.";
      }
      return;
    }
    toon("v-mijn");
    $("g-email").textContent = gebruiker.email;
    if (!l) {
      // geen gegevens (bv. aangemeld op een ander toestel dan waar het formulier stond): eerst invullen
      $("welkom").textContent = "Welkom! Vul eerst je gegevens in.";
      document.querySelector("details.paneel").open = true;
      return;
    }
    $("welkom").textContent = `Welkom, ${l.naam.split(" ")[0]}.`;
    $("g-naam").value = l.naam;
    $("g-school").value = l.school;
    $("g-niveau").value = l.niveau;
    await Promise.all([klassen(), eigenCode(), lesmateriaal(), klasOverzicht()]);
  }

  async function klassen() {
    const { data, error } = await sb.rpc("mijn_klassen");
    if (error) return melding(fout(error), true);
    const rijen = (data || []).filter((k) => k.actief);
    const tb = $("klassen");
    tb.replaceChildren();
    for (const k of rijen) {
      const tr = document.createElement("tr");
      const td = (t, cls) => {
        const c = document.createElement("td");
        c.textContent = t;
        if (cls) c.className = cls;
        tr.append(c);
        return c;
      };
      td(k.klas);
      td(k.code, "code");
      td(String(k.toestellen));
      const acties = td("");
      const toonKnop = document.createElement("button");
      toonKnop.className = "link";
      toonKnop.type = "button";
      toonKnop.textContent = "QR-code";
      toonKnop.addEventListener("click", () => toonQr(k));
      const stop = document.createElement("button");
      stop.className = "link rood";
      stop.type = "button";
      stop.textContent = "Stop";
      stop.style.marginLeft = "12px";
      stop.addEventListener("click", async () => {
        if (!window.confirm(`De klas ${k.klas} stoppen? De code ${k.code} werkt dan niet meer.`)) return;
        const r = await sb.rpc("stop_klas", { p_code: k.code });
        if (r.error) return melding(fout(r.error), true);
        $("qr-paneel").hidden = true;
        await klassen();
      });
      acties.append(toonKnop, stop);
      tb.append(tr);
    }
    $("geen-klassen").hidden = rijen.length > 0;
    document.querySelector('[data-stap="klas"]').classList.toggle("af", rijen.length > 0);
    return rijen;
  }

  function toonQr(k) {
    const link = klasLink(k.code, k.klas);
    qr($("qr-beeld"), link);
    $("qr-klas").textContent = `Klas van ${k.klas}`;
    $("qr-code").textContent = k.code;
    $("qr-link").textContent = link;
    $("qr-a4").href = `a4.html?code=${encodeURIComponent(k.code)}&k=${encodeURIComponent(k.klas)}`;
    $("qr-kopie").onclick = async () => {
      try {
        await navigator.clipboard.writeText(link);
        melding("De link is gekopieerd. Je kan hem in de groep van je klas zetten.");
      } catch {
        melding("Kopiëren lukte niet. Selecteer de link onder de QR-code.", true);
      }
    };
    $("qr-paneel").hidden = false;
    $("qr-paneel").scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  $("f-klas").addEventListener("submit", (e) => {
    e.preventDefault();
    bezig(e.submitter, async () => {
      const naam = $("klasnaam").value.trim();
      const { data, error } = await sb.rpc("maak_klas", { p_klas: naam });
      if (error) return melding(fout(error), true);
      $("klasnaam").value = "";
      melding(`De klas is klaar. De code is ${data}.`);
      const rijen = await klassen();
      const k = rijen && rijen.find((r) => r.code === data);
      if (k) toonQr(k);
    });
  });

  async function eigenCode() {
    const { data, error } = await sb.rpc("mijn_leraarscode");
    if (error) return;
    const link = klasLink(data);
    $("eigen-code").textContent = data;
    qr($("eigen-beeld"), link);
    $("eigen-open").href = link;
    const af = () => document.querySelector('[data-stap="eigen"]').classList.add("af");
    try {
      if (localStorage.getItem("tk-leraar-eigen") === "ja") af();
    } catch {}
    $("eigen-open").addEventListener("click", () => {
      try {
        localStorage.setItem("tk-leraar-eigen", "ja");
      } catch {}
      af();
    });
  }

  // ── Lesmateriaal per thema (26/12/2026): alleen voor goedgekeurde leraren, via een tijdelijke link ───────────
  async function lesmateriaal() {
    vulTabel($("lesmateriaal"), window.TAALKAART_THEMAS || [], true);
    // A2 (27/12/2026): verborgen zolang A2 dicht is in de app
    const a2 = $("p-lesmateriaal-a2");
    const open = window.TAALKAART_A2_OPEN === true;
    if (open || (await isVoorkijker())) {
      a2.hidden = false;
      $("a2-alleen-jij").hidden = open;
      vulTabel($("lesmateriaal-a2"), window.TAALKAART_THEMAS_A2 || [], false);
    } else {
      a2.hidden = true;
      $("lesmateriaal-a2").replaceChildren();
    }
  }

  // Jules ziet A2 al voor het opengaat (31/12/2026): vergelijkt de SHA-256 van het e-mailadres met de lijst in themas.js
  async function isVoorkijker() {
    try {
      const { data } = await sb.auth.getSession();
      const email = data.session.user.email.trim().toLowerCase();
      const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email));
      const hex = [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
      return (window.TAALKAART_A2_VOORKIJKERS || []).includes(hex);
    } catch { return false; }
  }

  // Een video uit de afgesloten opslag: bekijken in een nieuw tabblad (de link werkt een uur) of downloaden
  function videoKnoppen(cel, pad) {
    const kijk = document.createElement("button");
    kijk.className = "link"; kijk.type = "button"; kijk.textContent = "Bekijk";
    kijk.addEventListener("click", async () => {
      const tab = window.open("", "_blank"); // meteen openen, anders houdt de browser het tegen
      const { data, error } = await sb.storage.from("lesmateriaal").createSignedUrl(pad, 3600);
      if (error || !data) { if (tab) tab.close(); return melding("Deze video staat er nog niet. Probeer het later opnieuw.", true); }
      if (tab) tab.location.href = data.signedUrl; else location.href = data.signedUrl;
    });
    const laadKnop = document.createElement("button");
    laadKnop.className = "link"; laadKnop.type = "button"; laadKnop.textContent = "Download"; laadKnop.style.marginLeft = "12px";
    laadKnop.addEventListener("click", async () => {
      const { data, error } = await sb.storage.from("lesmateriaal").createSignedUrl(pad, 600, { download: true });
      if (error || !data) return melding("Deze video staat er nog niet. Probeer het later opnieuw.", true);
      location.href = data.signedUrl;
    });
    cel.style.whiteSpace = "nowrap";
    cel.append(kijk, laadKnop);
  }

  function vulTabel(tb, themas, metVideo) {
    tb.replaceChildren();
    for (const t of themas) {
      const tr = document.createElement("tr");
      const td = () => { const c = document.createElement("td"); tr.append(c); return c; };
      td().textContent = `${t.nr} · ${t.titel}`;
      for (const pad of [t.lesfiche, t.bord, t.cursist]) {
        const c = td();
        if (!pad) { c.textContent = "volgt"; c.className = "klein"; continue; }
        const knop = document.createElement("button");
        knop.className = "link"; knop.type = "button";
        knop.textContent = pad.endsWith(".pptx") ? "PowerPoint" : pad.includes("cursist") ? "A4" : "PDF";
        knop.addEventListener("click", async () => {
          const { data, error } = await sb.storage.from("lesmateriaal").createSignedUrl(pad, 600, { download: true });
          if (error || !data) return melding("Dit bestand staat er nog niet. Probeer het later opnieuw.", true);
          location.href = data.signedUrl;
        });
        c.append(knop);
      }
      if (t.video) { videoKnoppen(td(), t.video); tb.append(tr); continue; }
      if (!metVideo) { tb.append(tr); continue; }
      const v = td();
      const kijk = document.createElement("a");
      kijk.href = window.TAALKAART_VIDEO(t.nr); kijk.target = "_blank"; kijk.rel = "noopener"; kijk.textContent = "Bekijk";
      const qrA4 = document.createElement("a");
      qrA4.href = `video-a4.html?t=${t.nr}`; qrA4.target = "_blank"; qrA4.rel = "noopener"; qrA4.textContent = "QR-code";
      qrA4.style.marginLeft = "12px";
      v.append(kijk, qrA4);
      tb.append(tr);
    }
  }

  // losse bestanden onder de tabel (handleiding, standaardtest)
  for (const knop of document.querySelectorAll("button[data-pad]"))
    knop.addEventListener("click", async () => {
      const { data, error } = await sb.storage.from("lesmateriaal").createSignedUrl(knop.dataset.pad, 600, { download: true });
      if (error || !data) return melding("Dit bestand staat er nog niet. Probeer het later opnieuw.", true);
      location.href = data.signedUrl;
    });

  // ── Hoe oefent je klas? (26/12/2026): zonder namen, per klas, vanaf 3 toestellen ────────────────────────────────
  async function klasOverzicht() {
    const doos = $("overzicht");
    const { data: s } = await sb.auth.getSession();
    let j = null;
    try {
      const r = await fetch(`${C.url}/functions/v1/klasoverzicht`, {
        headers: { Authorization: `Bearer ${s.session.access_token}`, apikey: C.sleutel },
      });
      j = r.ok ? await r.json() : null;
    } catch { j = null; }
    doos.replaceChildren();
    const p = (tekst, cls) => { const e = document.createElement("p"); e.textContent = tekst; if (cls) e.className = cls; return e; };
    if (!j) return doos.append(p("Het overzicht kon niet laden. Probeer het later opnieuw.", "klein"));
    if (!j.klassen.length) return doos.append(p("Maak eerst een klas. Zodra je cursisten oefenen, zie je het hier.", "klein"));
    const naamThema = (nr) => ((window.TAALKAART_THEMAS || []).find((t) => t.nr === nr) || { titel: "" }).titel;
    for (const k of j.klassen) {
      const blok = document.createElement("div");
      blok.className = "kl";
      const h = document.createElement("h3"); h.textContent = `Klas van ${k.klas}`; h.style.margin = "0";
      blok.append(h);
      if (k.te_weinig) {
        blok.append(p(`${k.toestellen} van de ${3} toestellen oefenden al. Vanaf 3 toestellen zie je hier het overzicht.`, "klein"));
        doos.append(blok);
        continue;
      }
      const cijfers = document.createElement("div"); cijfers.className = "cijfers";
      for (const [waarde, uitleg] of [[k.toestellen, "toestellen"], [k.vragen, "vragen"], [`${k.goed} %`, "goed"], [k.week, "vragen deze week"]]) {
        const d = document.createElement("div");
        const b = document.createElement("b"); b.textContent = String(waarde);
        const sp = document.createElement("span"); sp.textContent = uitleg;
        d.append(b, sp); cijfers.append(d);
      }
      blok.append(cijfers);
      const max = Math.max(1, ...k.dagen.map((d) => d.vragen));
      const staaf = document.createElement("div"); staaf.className = "staafjes";
      staaf.setAttribute("role", "img");
      staaf.setAttribute("aria-label", "Vragen per dag, de laatste 14 dagen: " + k.dagen.map((d) => d.vragen).join(", "));
      for (const d of k.dagen) {
        const bar = document.createElement("div");
        bar.style.height = `${Math.round((d.vragen / max) * 100)}%`;
        if (!d.vragen) bar.className = "leeg";
        bar.title = `${d.dag.split("-").reverse().slice(0, 2).join("/")}: ${d.vragen} vragen`;
        staaf.append(bar);
      }
      const dagen = document.createElement("div"); dagen.className = "dagen";
      dagen.append(p(k.dagen[0].dag.split("-").reverse().slice(0, 2).join("/")), p("vandaag"));
      blok.append(staaf, dagen);
      if (k.themas.length) blok.append(p("Thema's: " + k.themas.slice(0, 5).map((t) => `${t.nr} ${naamThema(t.nr)} (${t.vragen})`).join(" · "), "klein"));
      doos.append(blok);
    }
  }

  $("f-gegevens").addEventListener("submit", (e) => {
    e.preventDefault();
    bezig(e.submitter, async () => {
      const rij = { naam: $("g-naam").value.trim(), school: $("g-school").value.trim(), niveau: $("g-niveau").value };
      const { data: s } = await sb.auth.getSession();
      const bestaat = (await sb.from("leraren").select("naam").maybeSingle()).data;
      const { error } = bestaat
        ? await sb.from("leraren").update(rij).eq("id", s.session.user.id)
        : await sb.from("leraren").insert({ ...rij, bericht: (s.session.user.user_metadata || {}).bericht || "" });
      if (error) return melding(fout(error), true);
      melding("Bewaard.");
      await laad();
    });
  });

  $("wis").addEventListener("click", async () => {
    if (!window.confirm("Je account wissen? Je gegevens en je klassen zijn dan weg. Dat kan je niet ongedaan maken.")) return;
    const { error } = await sb.rpc("wis_mijn_account");
    if (error) return melding(fout(error), true);
    await sb.auth.signOut();
    toon("v-start");
    melding("Je account is gewist.");
  });

  sb.auth.onAuthStateChange((gebeurtenis) => {
    if (gebeurtenis === "PASSWORD_RECOVERY") {
      herstel = true;
      toon("v-wachtwoord");
    }
  });
  laad();
})();
