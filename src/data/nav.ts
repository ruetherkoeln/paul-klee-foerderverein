// Top-Navigation des Fördervereins (gewünschte Struktur 2026-06)
// Labels gewünscht: Der Verein · Mitgliedschaft · Spenden · Kontakt (2026-10: „Mitglied werden“ → „Mitgliedschaft“)
// URLs: vorerst auf bestehende /foerderverein/-Routen verlinkt
//       (Umzug auf /verein/ in Folge-PR, sobald Inhalte stabil)
export const MAIN_NAV = [
  { label: 'Der Verein', href: '/foerderverein/' },
  // Der Namenspatron der Schule. Steht bewusst weit vorn: Er erklaert,
  // woher der Name und die drei Boegen im Logo kommen.
  { label: 'Paul Klee', href: '/paul-klee/' },
  // Die Schule, die wir unterstützen — mit interaktivem 3D-Modell
  { label: 'Schule', href: '/schule/' },
  { label: 'Mitgliedschaft', href: '/foerderverein/mitglied-werden/' },
  { label: 'Shop', href: '/shop/' },
  { label: 'Spenden', href: '/foerderverein/#spenden' },
  { label: 'Kontakt', href: '/kontakt/' },
  // Einstieg in die passwortgeschützten Bereiche (Mitglieder, Vorstand)
  { label: 'Intern', href: '/intern/' }
];

// Backwards-compat: bestehende Komponenten importieren noch SCHOOL_NAV
export const SCHOOL_NAV = MAIN_NAV;

// In-Page-Navigation innerhalb der Vereinsseite (Anker)
export const VEREIN_NAV = [
  { label: 'Über uns', href: '/foerderverein/#ueber-uns' },
  { label: 'Projekte', href: '/foerderverein/#projekte' },
  { label: 'Brennpunkt', href: '/foerderverein/#brennpunkt' },
  { label: 'Zukunft', href: '/foerderverein/#zukunft' }
];
