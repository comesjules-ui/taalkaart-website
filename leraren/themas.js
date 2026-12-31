// De 14 thema's van A1 (nummer op het scherm), met het lesmateriaal dat er al is (Jules, 26/12/2026).
// lesfiche / bord: bestandsnamen in de opslag "lesmateriaal" van Supabase (alleen voor goedgekeurde leraren).
// deel: het kenmerk van de video op de kijkpagina voor cursisten (taalkaart.be/kijk/?v=...): alleen wie de link of de
// QR-code van de leraar krijgt, vindt die video (31/12/2026). mp4: het bestand zelf, om te downloaden.
window.TAALKAART_THEMAS = [
  { nr: 1, titel: "Hallo!", lesfiche: "a1/thema-01-lesfiche.pdf", bord: "a1/thema-01-bordpresentatie.pptx", cursist: "a1/thema-01-cursist.pdf", deel: "ty56jmw63", mp4: "../v-vmuapl36/thema-1.mp4" },
  { nr: 2, titel: "Wie is dat?", lesfiche: "a1/thema-02-lesfiche.pdf", bord: "a1/thema-02-bordpresentatie.pptx", cursist: "a1/thema-02-cursist.pdf", deel: "xhbjr2kkv", mp4: "../v-vmuapl36/thema-2.mp4" },
  { nr: 3, titel: "Mijn verjaardag", lesfiche: "a1/thema-03-lesfiche.pdf", bord: "a1/thema-03-bordpresentatie.pptx", cursist: "a1/thema-03-cursist.pdf", deel: "3d4az4hw4", mp4: "../v-vmuapl36/thema-3.mp4" },
  { nr: 4, titel: "Ik leer Nederlands", lesfiche: "a1/thema-04-lesfiche.pdf", bord: "a1/thema-04-bordpresentatie.pptx", cursist: "a1/thema-04-cursist.pdf", deel: "asedk7cka", mp4: "../v-vmuapl36/thema-4.mp4" },
  { nr: 5, titel: "Mijn vrije tijd", lesfiche: "a1/thema-05-lesfiche.pdf", bord: "a1/thema-05-bordpresentatie.pptx", cursist: "a1/thema-05-cursist.pdf", deel: "erbevburb", mp4: "../v-vmuapl36/thema-5.mp4" },
  { nr: 6, titel: "Mijn dag", lesfiche: "a1/thema-06-lesfiche.pdf", bord: "a1/thema-06-bordpresentatie.pptx", cursist: "a1/thema-06-cursist.pdf", deel: "fkf77jg4b", mp4: "../v-vmuapl36/thema-6.mp4" },
  { nr: 7, titel: "Naar de dokter", lesfiche: "a1/thema-07-lesfiche.pdf", bord: "a1/thema-07-bordpresentatie.pptx", cursist: "a1/thema-07-cursist.pdf", deel: "bvfg6nuek", mp4: "../v-vmuapl36/thema-7.mp4" },
  { nr: 8, titel: "Feest!", lesfiche: "a1/thema-08-lesfiche.pdf", bord: "a1/thema-08-bordpresentatie.pptx", cursist: "a1/thema-08-cursist.pdf", deel: "fv5syuae7", mp4: "../v-vmuapl36/thema-8.mp4" },
  { nr: 9, titel: "Naar de bibliotheek", lesfiche: "a1/thema-09-lesfiche.pdf", bord: "a1/thema-09-bordpresentatie.pptx", cursist: "a1/thema-09-cursist.pdf", deel: "brmd5r2hx", mp4: "../v-vmuapl36/thema-9.mp4" },
  { nr: 10, titel: "Mijn land en België", lesfiche: "a1/thema-10-lesfiche.pdf", bord: "a1/thema-10-bordpresentatie.pptx", cursist: "a1/thema-10-cursist.pdf", deel: "s6knenrkd", mp4: "../v-vmuapl36/thema-10.mp4" },
  { nr: 11, titel: "Mijn job", lesfiche: "a1/thema-11-lesfiche.pdf", bord: "a1/thema-11-bordpresentatie.pptx", cursist: "a1/thema-11-cursist.pdf", deel: "5tjuxznv7", mp4: "../v-vmuapl36/thema-11.mp4" },
  { nr: 12, titel: "Ik kan niet op tijd komen", lesfiche: "a1/thema-12-lesfiche.pdf", bord: "a1/thema-12-bordpresentatie.pptx", cursist: "a1/thema-12-cursist.pdf", deel: "uq2er2rux", mp4: "../v-vmuapl36/thema-12.mp4" },
  { nr: 13, titel: "Het weer", lesfiche: "a1/thema-13-lesfiche.pdf", bord: "a1/thema-13-bordpresentatie.pptx", cursist: "a1/thema-13-cursist.pdf", deel: "4cjamuyam", mp4: "../v-vmuapl36/thema-13.mp4" },
  { nr: 14, titel: "Mijn huis", lesfiche: "a1/thema-14-lesfiche.pdf", bord: "a1/thema-14-bordpresentatie.pptx", cursist: "a1/thema-14-cursist.pdf", deel: "2k9wwfph6", mp4: "../v-vmuapl36/thema-14.mp4" },
];
window.TAALKAART_DEEL = (t) => `https://taalkaart.be/kijk/?v=${t.deel}`;

// A2 (27/12/2026): het lesmateriaal staat klaar, maar blijft verborgen zolang A2 dicht is in de app.
// Zet TAALKAART_A2_OPEN pas op true als Jules A2 opent. de bordpresentaties staan sinds 28/12/2026 als PowerPoint in de opslag.
window.TAALKAART_A2_OPEN = false;
// Wie A2 al ziet voor het opengaat (alleen Jules, 31/12/2026): SHA-256 van het e-mailadres in kleine letters.
window.TAALKAART_A2_VOORKIJKERS = ["0832c2ac12d4f97ac5886b2fe2103bc09e769599d219f3b0a9e8cb595886f9cf", "42a7122384ba78812b793b6ccb4d410a962aa7c47f59d536d74f92eb7662adcc"];
window.TAALKAART_THEMAS_A2 = [
  { nr: 1, titel: "De grootste", lesfiche: "a2/thema-01-lesfiche.pdf", bord: "a2/thema-01-bordpresentatie.pptx", cursist: "a2/thema-01-cursist.pdf", deel: "veeka3gyj", mp4: "../kijk/veeka3gyj.mp4" },
  { nr: 2, titel: "Familie", lesfiche: "a2/thema-02-lesfiche.pdf", bord: "a2/thema-02-bordpresentatie.pptx", cursist: "a2/thema-02-cursist.pdf", deel: "prfdj2v2j", mp4: "../kijk/prfdj2v2j.mp4" },
  { nr: 3, titel: "In de winkel", lesfiche: "a2/thema-03-lesfiche.pdf", bord: "a2/thema-03-bordpresentatie.pptx", cursist: "a2/thema-03-cursist.pdf", deel: "5x527gt68", mp4: "../kijk/5x527gt68.mp4" },
  { nr: 4, titel: "De woning", lesfiche: "a2/thema-04-lesfiche.pdf", bord: "a2/thema-04-bordpresentatie.pptx", cursist: "a2/thema-04-cursist.pdf", deel: "h77ghsnyk", mp4: "../kijk/h77ghsnyk.mp4" },
  { nr: 5, titel: "De kleding", lesfiche: "a2/thema-05-lesfiche.pdf", bord: "a2/thema-05-bordpresentatie.pptx", cursist: "a2/thema-05-cursist.pdf", deel: "jutzp6yzz", mp4: "../kijk/jutzp6yzz.mp4" },
  { nr: 6, titel: "Mag dat?", lesfiche: "a2/thema-06-lesfiche.pdf", bord: "a2/thema-06-bordpresentatie.pptx", cursist: "a2/thema-06-cursist.pdf", deel: "6mbwaeret", mp4: "../kijk/6mbwaeret.mp4" },
  { nr: 7, titel: "Op vakantie", lesfiche: "a2/thema-07-lesfiche.pdf", bord: "a2/thema-07-bordpresentatie.pptx", cursist: "a2/thema-07-cursist.pdf", deel: "5rzar5m2j", mp4: "../kijk/5rzar5m2j.mp4" },
  { nr: 8, titel: "Openbaar vervoer", lesfiche: "a2/thema-08-lesfiche.pdf", bord: "a2/thema-08-bordpresentatie.pptx", cursist: "a2/thema-08-cursist.pdf", deel: "c7265dxcd", mp4: "../kijk/c7265dxcd.mp4" },
  { nr: 9, titel: "Een afspraak verzetten", lesfiche: "a2/thema-09-lesfiche.pdf", bord: "a2/thema-09-bordpresentatie.pptx", cursist: "a2/thema-09-cursist.pdf", deel: "gpaqbhdec", mp4: "../kijk/gpaqbhdec.mp4" },
  { nr: 10, titel: "Wat moet ik doen?", lesfiche: "a2/thema-10-lesfiche.pdf", bord: "a2/thema-10-bordpresentatie.pptx", cursist: "a2/thema-10-cursist.pdf", deel: "rdz7w7bpv", mp4: "../kijk/rdz7w7bpv.mp4" },
  { nr: 11, titel: "Op restaurant", lesfiche: "a2/thema-11-lesfiche.pdf", bord: "a2/thema-11-bordpresentatie.pptx", cursist: "a2/thema-11-cursist.pdf", deel: "9wyvkuq8a", mp4: "../kijk/9wyvkuq8a.mp4" },
  { nr: 12, titel: "Wat is er gebeurd?", lesfiche: "a2/thema-12-lesfiche.pdf", bord: "a2/thema-12-bordpresentatie.pptx", cursist: "a2/thema-12-cursist.pdf", deel: "crnup3wnz", mp4: "../kijk/crnup3wnz.mp4" },
  { nr: 13, titel: "Ik vind …", lesfiche: "a2/thema-13-lesfiche.pdf", bord: "a2/thema-13-bordpresentatie.pptx", cursist: "a2/thema-13-cursist.pdf", deel: "b9pyp4hm6", mp4: "../kijk/b9pyp4hm6.mp4" },
  { nr: 14, titel: "Op het gemeentehuis en bij de bank", lesfiche: "a2/thema-14-lesfiche.pdf", bord: "a2/thema-14-bordpresentatie.pptx", cursist: "a2/thema-14-cursist.pdf", deel: "eefnyn89p", mp4: "../kijk/eefnyn89p.mp4" },
];
