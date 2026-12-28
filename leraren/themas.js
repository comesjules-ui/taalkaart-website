// De 14 thema's van A1 (nummer op het scherm), met het lesmateriaal dat er al is (Jules, 26/12/2026).
// lesfiche / bord: bestandsnamen in de opslag "lesmateriaal" van Supabase (alleen voor goedgekeurde leraren).
// video: de video van het thema op de verborgen pagina met video's per thema.
window.TAALKAART_THEMAS = [
  { nr: 1, titel: "Hallo!", lesfiche: "a1/thema-01-lesfiche.pdf", bord: "a1/thema-01-bordpresentatie.pptx", cursist: "a1/thema-01-cursist.pdf" },
  { nr: 2, titel: "Wie is dat?", lesfiche: "a1/thema-02-lesfiche.pdf", bord: "a1/thema-02-bordpresentatie.pptx", cursist: "a1/thema-02-cursist.pdf" },
  { nr: 3, titel: "Mijn verjaardag", lesfiche: "a1/thema-03-lesfiche.pdf", bord: "a1/thema-03-bordpresentatie.pptx", cursist: "a1/thema-03-cursist.pdf" },
  { nr: 4, titel: "Ik leer Nederlands", lesfiche: "a1/thema-04-lesfiche.pdf", bord: "a1/thema-04-bordpresentatie.pptx", cursist: "a1/thema-04-cursist.pdf" },
  { nr: 5, titel: "Mijn vrije tijd", lesfiche: "a1/thema-05-lesfiche.pdf", bord: "a1/thema-05-bordpresentatie.pptx", cursist: "a1/thema-05-cursist.pdf" },
  { nr: 6, titel: "Mijn dag", lesfiche: "a1/thema-06-lesfiche.pdf", bord: "a1/thema-06-bordpresentatie.pptx", cursist: "a1/thema-06-cursist.pdf" },
  { nr: 7, titel: "Naar de dokter", lesfiche: "a1/thema-07-lesfiche.pdf", bord: "a1/thema-07-bordpresentatie.pptx", cursist: "a1/thema-07-cursist.pdf" },
  { nr: 8, titel: "Feest!", lesfiche: "a1/thema-08-lesfiche.pdf", bord: "a1/thema-08-bordpresentatie.pptx", cursist: "a1/thema-08-cursist.pdf" },
  { nr: 9, titel: "Naar de bibliotheek", lesfiche: "a1/thema-09-lesfiche.pdf", bord: "a1/thema-09-bordpresentatie.pptx", cursist: "a1/thema-09-cursist.pdf" },
  { nr: 10, titel: "Mijn land en België", lesfiche: "a1/thema-10-lesfiche.pdf", bord: "a1/thema-10-bordpresentatie.pptx", cursist: "a1/thema-10-cursist.pdf" },
  { nr: 11, titel: "Mijn job", lesfiche: "a1/thema-11-lesfiche.pdf", bord: "a1/thema-11-bordpresentatie.pptx", cursist: "a1/thema-11-cursist.pdf" },
  { nr: 12, titel: "Ik kan niet op tijd komen", lesfiche: "a1/thema-12-lesfiche.pdf", bord: "a1/thema-12-bordpresentatie.pptx", cursist: "a1/thema-12-cursist.pdf" },
  { nr: 13, titel: "Het weer", lesfiche: "a1/thema-13-lesfiche.pdf", bord: "a1/thema-13-bordpresentatie.pptx", cursist: "a1/thema-13-cursist.pdf" },
  { nr: 14, titel: "Mijn huis", lesfiche: "a1/thema-14-lesfiche.pdf", bord: "a1/thema-14-bordpresentatie.pptx", cursist: "a1/thema-14-cursist.pdf" },
];
window.TAALKAART_VIDEO = (nr) => `https://taalkaart.be/v-vmuapl36/#thema-${nr}`;

// A2 (27/12/2026): het lesmateriaal staat klaar, maar blijft verborgen zolang A2 dicht is in de app.
// Zet TAALKAART_A2_OPEN pas op true als Jules A2 opent. de bordpresentaties staan sinds 28/12/2026 als PowerPoint in de opslag.
window.TAALKAART_A2_OPEN = false;
window.TAALKAART_THEMAS_A2 = [
  { nr: 1, titel: "De grootste", lesfiche: "a2/thema-01-lesfiche.pdf", bord: "a2/thema-01-bordpresentatie.pptx", cursist: "a2/thema-01-cursist.pdf" },
  { nr: 2, titel: "Familie", lesfiche: "a2/thema-02-lesfiche.pdf", bord: "a2/thema-02-bordpresentatie.pptx", cursist: "a2/thema-02-cursist.pdf" },
  { nr: 3, titel: "In de winkel", lesfiche: "a2/thema-03-lesfiche.pdf", bord: "a2/thema-03-bordpresentatie.pptx", cursist: "a2/thema-03-cursist.pdf" },
  { nr: 4, titel: "De woning", lesfiche: "a2/thema-04-lesfiche.pdf", bord: "a2/thema-04-bordpresentatie.pptx", cursist: "a2/thema-04-cursist.pdf" },
  { nr: 5, titel: "De kleding", lesfiche: "a2/thema-05-lesfiche.pdf", bord: "a2/thema-05-bordpresentatie.pptx", cursist: "a2/thema-05-cursist.pdf" },
  { nr: 6, titel: "Mag dat?", lesfiche: "a2/thema-06-lesfiche.pdf", bord: "a2/thema-06-bordpresentatie.pptx", cursist: "a2/thema-06-cursist.pdf" },
  { nr: 7, titel: "Op vakantie", lesfiche: "a2/thema-07-lesfiche.pdf", bord: "a2/thema-07-bordpresentatie.pptx", cursist: "a2/thema-07-cursist.pdf" },
  { nr: 8, titel: "Openbaar vervoer", lesfiche: "a2/thema-08-lesfiche.pdf", bord: "a2/thema-08-bordpresentatie.pptx", cursist: "a2/thema-08-cursist.pdf" },
  { nr: 9, titel: "Een afspraak verzetten", lesfiche: "a2/thema-09-lesfiche.pdf", bord: "a2/thema-09-bordpresentatie.pptx", cursist: "a2/thema-09-cursist.pdf" },
  { nr: 10, titel: "Wat moet ik doen?", lesfiche: "a2/thema-10-lesfiche.pdf", bord: "a2/thema-10-bordpresentatie.pptx", cursist: "a2/thema-10-cursist.pdf" },
  { nr: 11, titel: "Op restaurant", lesfiche: "a2/thema-11-lesfiche.pdf", bord: "a2/thema-11-bordpresentatie.pptx", cursist: "a2/thema-11-cursist.pdf" },
  { nr: 12, titel: "Wat is er gebeurd?", lesfiche: "a2/thema-12-lesfiche.pdf", bord: "a2/thema-12-bordpresentatie.pptx", cursist: "a2/thema-12-cursist.pdf" },
  { nr: 13, titel: "Ik vind …", lesfiche: "a2/thema-13-lesfiche.pdf", bord: "a2/thema-13-bordpresentatie.pptx", cursist: "a2/thema-13-cursist.pdf" },
  { nr: 14, titel: "Op het gemeentehuis en bij de bank", lesfiche: "a2/thema-14-lesfiche.pdf", bord: "a2/thema-14-bordpresentatie.pptx", cursist: "a2/thema-14-cursist.pdf" },
];
