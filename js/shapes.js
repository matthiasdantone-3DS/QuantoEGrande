/* Sagome SVG disegnate a mano. Ogni sagoma vive in un riquadro 0..100 x 0..100.
   aspect = larghezza / altezza reale (per le cose in piedi) oppure lunghezza / spessore (per le cose distese).
   L'app adatta il riquadro al disegno (getBBox), quindi la sagoma usa tutta la larghezza del riquadro.
   Il colore arriva da currentColor; i dettagli chiari usano il bianco con opacità. */
window.SHAPES = {
  person: { aspect: 0.42, body:
    '<circle cx="50" cy="12" r="10"/><path d="M36 26 Q50 20 64 26 L70 48 L62 50 L58 38 V62 L62 100 H54 L50 72 L46 100 H38 L42 62 V38 L38 50 L30 48 Z"/>' },

  /* ----- Grattacieli ----- */
  burj: { aspect: 0.11, body:
    '<path d="M50 0 L51.5 18 L54 22 V38 L57 42 V62 L61 66 V84 L66 88 V100 H34 V88 L39 84 V66 L43 62 V42 L46 38 V22 L48.5 18 Z"/><path d="M46 100 V54 H54 V100 Z" fill="#fff" fill-opacity=".14"/>' },
  merdeka: { aspect: 0.12, body:
    '<path d="M50 0 L51 12 L53 16 V30 L56 34 V52 L59 56 V76 L63 80 V92 L68 96 V100 H32 V96 L37 92 V80 L41 76 V56 L44 52 V34 L47 30 V16 L49 12 Z"/><path d="M40 100 V70 H60 V100 Z" fill="#fff" fill-opacity=".13"/>' },
  shanghai: { aspect: 0.15, body:
    '<path d="M48 0 H52 V10 C58 18 60 30 58 42 C64 52 64 66 60 78 C66 86 66 94 64 100 H36 C34 94 34 86 40 78 C36 66 36 52 42 42 C40 30 42 18 48 10 Z"/><path d="M52 16 C56 26 56 36 54 42 C58 52 58 64 56 74 C60 84 60 92 59 100 H66 C66 88 62 80 62 68 C64 56 62 42 58 34 C58 26 56 20 52 16 Z" fill="#fff" fill-opacity=".12"/>' },
  taipei: { aspect: 0.13, body:
    '<path d="M50 0 L51 6 V20 L56 26 V36 H54 V40 L60 44 V54 H58 V58 L64 63 V73 H62 V77 L68 82 V92 L70 100 H30 L32 92 V82 L38 77 H36 V73 L42 63 V58 H40 V54 L46 44 V40 H44 V36 L49 26 V20 L49 6 Z"/><path d="M33 84 H67 V88 H33 Z M35 66 H65 V69 H35 Z M38 47 H62 V50 H38 Z" fill="#fff" fill-opacity=".2"/>' },
  empire: { aspect: 0.26, body:
    '<path d="M50 0 L51.5 22 L52 30 L54 32 V44 L57 48 V58 H56 V64 L60 68 V78 H58 V82 L64 86 V94 L66 100 H34 L36 94 V86 L42 82 H40 V78 L44 68 V64 H43 V48 L46 44 V32 L48 30 L48.5 22 Z"/><path d="M44 96 H56 V100 H44 Z" fill="#fff" fill-opacity=".15"/>' },
  chrysler: { aspect: 0.2, body:
    '<path d="M50 0 L51 20 L52 32 L56 36 V60 H54 V66 L59 70 V84 H58 V88 L64 92 V100 H36 V92 L42 88 V84 H41 V70 L46 66 V60 H44 V36 L48 32 L49 20 Z"/><path d="M42 36 L46 30 L50 34 L54 30 L58 36 Z" fill="#fff" fill-opacity=".35"/><path d="M46 92 H54 V100 H46 Z" fill="#fff" fill-opacity=".15"/>' },

  /* ----- Monumenti ----- */
  buddha: { aspect: 0.55, body:
    '<circle cx="50" cy="20" r="15" fill="#fff" fill-opacity=".13"/><path d="M50 6 C58 6 62 12 62 20 C62 28 58 32 56 34 C64 40 68 52 68 66 H78 L74 78 L80 86 H20 L26 78 L22 66 H32 C32 52 36 40 44 34 C42 32 38 28 38 20 C38 12 42 6 50 6 Z"/><path d="M14 86 H86 L94 100 H6 Z" fill="#fff" fill-opacity=".18"/>' },
  mole: { aspect: 0.32, body:
    '<path d="M50 0 L51 8 L53 30 L55 34 V44 L58 48 V60 H62 V66 L68 70 V84 H64 V88 L72 92 V100 H28 V92 L36 88 V84 H32 V70 L38 66 V60 H42 V48 L45 44 V34 L47 30 L49 8 Z"/><path d="M38 68 Q50 54 62 68 Z" fill="#fff" fill-opacity=".15"/><path d="M44 100 V84 H56 V100 Z" fill="#fff" fill-opacity=".12"/>' },
  piramide: { aspect: 1.57, body:
    '<path d="M50 4 L98 100 H2 Z"/><path d="M50 4 L98 100 H58 Z" fill="#fff" fill-opacity=".16"/><path d="M30 66 H70 M22 82 H80" stroke="#fff" stroke-opacity=".14" stroke-width="1.5" fill="none"/>' },
  duomo: { aspect: 0.56, body:
    '<path d="M50 0 L51 8 L52 24 L53 28 V40 H56 L57 52 L60 56 V70 H63 L65 86 V100 H35 V86 L37 70 H40 V56 L43 52 L44 40 H47 V28 L48 24 L49 8 Z"/><path d="M28 48 L31 62 V100 H25 V62 Z M72 48 L75 62 V100 H69 V62 Z" fill="#fff" fill-opacity=".18"/><path d="M44 100 V78 H56 V100 Z" fill="#fff" fill-opacity=".12"/>' },
  liberta: { aspect: 0.36, body:
    '<path d="M50 4 L53 4 L53 12 L56 14 V22 L54 24 V40 L60 30 L64 26 L67 28 L62 34 L58 46 V70 L62 78 H38 L42 70 V46 L30 40 L25 34 L24 30 L27 26 L32 28 L44 40 V24 L44 14 L47 12 Z"/><path d="M46 46 V78 H54 V46 Z" fill="#fff" fill-opacity=".12"/><path d="M34 78 H66 L68 100 H32 Z" fill="#fff" fill-opacity=".18"/><path d="M38 86 H62 M40 93 H60" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/>' },
  arco: { aspect: 0.9, body:
    '<path d="M18 100 V38 H82 V100 H68 V66 Q68 52 50 52 Q32 52 32 66 V100 Z"/><rect x="12" y="32" width="76" height="8" rx="1"/><rect x="16" y="40" width="8" height="60" fill="#fff" fill-opacity=".14"/><rect x="76" y="40" width="8" height="60" fill="#fff" fill-opacity=".14"/>' },
  colosseo: { aspect: 2.1, body:
    '<path d="M8 100 V58 Q30 42 52 40 Q74 42 94 54 V78 L78 84 V62 Q50 46 22 64 V100 Z"/><path d="M22 100 V70 Q50 50 80 66 V100 Z" fill="#fff" fill-opacity=".2"/><path d="M34 84 Q50 72 66 80 V100 H34 Z" fill="#fff" fill-opacity=".12"/>' },
  cristo: { aspect: 0.74, body:
    '<path d="M50 6 L53 10 V16 L55 18 V22 L82 22 V28 L55 30 L53 34 V58 L58 70 H42 L47 58 V34 L45 30 L18 28 V22 L45 22 V18 L47 16 V10 Z"/><path d="M36 70 H64 V100 H36 Z" fill="#fff" fill-opacity=".18"/><path d="M40 80 H60 M40 90 H60" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/>' },

  /* ----- Montagne ----- */
  everest: { aspect: 1.6, body:
    '<path d="M50 6 L62 30 L70 48 L82 70 L100 100 H0 L20 72 L32 56 L40 36 Z"/><path d="M50 6 L62 30 L56 36 L52 26 L48 38 L40 36 Z" fill="#fff" fill-opacity=".85"/><path d="M40 36 L48 38 L42 52 L34 58 L32 56 Z" fill="#fff" fill-opacity=".35"/>' },
  k2: { aspect: 1.35, body:
    '<path d="M50 4 L58 24 L66 34 L74 54 L86 72 L100 100 H0 L16 78 L28 60 L38 42 L44 22 Z"/><path d="M50 4 L58 24 L53 30 L49 22 L44 22 Z" fill="#fff" fill-opacity=".85"/><path d="M44 22 L49 22 L45 40 L38 42 Z" fill="#fff" fill-opacity=".3"/>' },
  kilimangiaro: { aspect: 1.9, body:
    '<path d="M0 100 L28 72 L42 56 L44 40 H56 L58 56 L72 72 L100 100 Z"/><path d="M44 40 H56 L58 52 L52 48 L48 54 L42 50 Z" fill="#fff" fill-opacity=".85"/>' },
  bianco: { aspect: 1.6, body:
    '<path d="M50 10 L60 28 L66 38 L78 62 L100 100 H0 L22 66 L34 48 L42 30 Z"/><path d="M50 10 L60 28 L54 34 L50 26 L46 36 L42 30 Z" fill="#fff" fill-opacity=".85"/>' },
  cervino: { aspect: 1.15, body:
    '<path d="M50 2 L56 18 L60 34 L66 46 L74 66 L100 100 H0 L26 70 L36 52 L44 34 Z"/><path d="M50 2 L56 18 L50 24 L46 16 L44 34 L36 52 L30 56 L40 38 Z" fill="#fff" fill-opacity=".7"/>' },
  fuji: { aspect: 2.1, body:
    '<path d="M0 100 L36 62 Q50 54 64 62 L100 100 Z"/><path d="M36 62 Q50 54 64 62 L58 72 L52 66 L46 74 L40 68 Z" fill="#fff" fill-opacity=".85"/>' },

  /* ----- Navi (prua a destra) ----- */
  knocknevis: { aspect: 9, body:
    '<path d="M1 76 H99 L95 92 H5 Z"/><rect x="82" y="50" width="14" height="26"/><rect x="86" y="40" width="4" height="10"/><rect x="20" y="70" width="34" height="6" fill="#fff" fill-opacity=".25"/><rect x="60" y="70" width="16" height="6" fill="#fff" fill-opacity=".25"/>' },
  icontheseas: { aspect: 6, body:
    '<path d="M2 82 H98 L93 94 H8 Z"/><rect x="12" y="58" width="76" height="24"/><rect x="22" y="46" width="58" height="12"/><rect x="30" y="38" width="38" height="8"/><rect x="70" y="28" width="8" height="10" fill="#fff" fill-opacity=".55"/><rect x="18" y="64" width="52" height="4" fill="#fff" fill-opacity=".3"/><rect x="26" y="50" width="44" height="3" fill="#fff" fill-opacity=".3"/>' },
  qm2: { aspect: 6, body:
    '<path d="M2 80 H98 L92 94 H10 Z"/><rect x="22" y="62" width="58" height="18"/><rect x="32" y="50" width="32" height="12"/><path d="M56 50 L59 30 H70 L71 50 Z"/><rect x="18" y="40" width="3" height="22"/><rect x="26" y="68" width="44" height="3" fill="#fff" fill-opacity=".3"/><rect x="36" y="54" width="22" height="3" fill="#fff" fill-opacity=".3"/>' },
  ford: { aspect: 4.6, body:
    '<path d="M1 70 H99 L97 84 L90 94 H10 L3 84 Z"/><rect x="66" y="52" width="16" height="18"/><rect x="71" y="40" width="3" height="12"/><rect x="62" y="46" width="2" height="6" fill="#fff" fill-opacity=".5"/><path d="M8 74 H60 V77 H8 Z" fill="#fff" fill-opacity=".3"/>' },
  titanic: { aspect: 7, body:
    '<path d="M1 78 H99 L91 94 H10 Z"/><rect x="26" y="68" width="54" height="10"/><path d="M28 68 L31 52 H38 V68 Z"/><path d="M42 68 L44 52 H51 V68 Z"/><path d="M55 68 L56 52 H63 V68 Z"/><path d="M67 68 L67 52 H74 L75 68 Z"/><rect x="30" y="72" width="46" height="2.5" fill="#fff" fill-opacity=".35"/><rect x="82" y="60" width="2" height="18" fill="#fff" fill-opacity=".4"/>' },
  vespucci: { aspect: 2.2, body:
    '<path d="M6 86 H94 L86 96 H14 Z"/><rect x="30" y="16" width="2.5" height="70"/><rect x="52" y="8" width="2.5" height="78"/><rect x="72" y="20" width="2.5" height="66"/><path d="M32.5 20 L32.5 56 L21 56 Z M32.5 20 L32.5 56 L43 56 Z" fill="#fff" fill-opacity=".55"/><path d="M54.5 12 L54.5 56 L41 56 Z M54.5 12 L54.5 56 L67 56 Z" fill="#fff" fill-opacity=".55"/><path d="M74.5 24 L74.5 56 L65 56 Z M74.5 24 L74.5 56 L84 56 Z" fill="#fff" fill-opacity=".55"/>' },

  /* ----- Aerei (muso a destra) ----- */
  stratolaunch: { aspect: 7, body:
    '<rect x="4" y="44" width="92" height="6" rx="3"/><path d="M0 58 H24 L30 64 L24 70 H0 Z"/><path d="M0 58 L3 34 H9 L8 58 Z"/><path d="M70 64 L76 58 H100 V70 H76 Z"/><path d="M91 58 L93 30 H99 L100 58 Z"/><ellipse cx="30" cy="52" rx="5" ry="2.8"/><ellipse cx="44" cy="52" rx="5" ry="2.8"/><ellipse cx="58" cy="52" rx="5" ry="2.8"/><ellipse cx="70" cy="52" rx="5" ry="2.8"/><rect x="40" y="47" width="4" height="6" fill="#fff" fill-opacity=".4"/><rect x="62" y="47" width="4" height="6" fill="#fff" fill-opacity=".4"/>' },
  an225: { aspect: 4.6, body:
    '<path d="M0 52 H84 Q94 48 99 52 Q94 58 84 60 H0 Z"/><path d="M0 52 L4 32 H11 L10 52 Z"/><path d="M6 40 H16 L12 34 Z" fill="#fff" fill-opacity=".3"/><path d="M44 56 L36 78 H43 L60 56 Z" fill="#fff" fill-opacity=".25"/><ellipse cx="50" cy="63" rx="6.5" ry="3.2"/><ellipse cx="41" cy="70" rx="6" ry="3"/><ellipse cx="33" cy="77" rx="5" ry="2.6"/><ellipse cx="28" cy="58" rx="5" ry="2.6" fill="#fff" fill-opacity=".88"/>' },
  b747: { aspect: 4, body:
    '<path d="M0 52 H68 Q82 46 90 46 L98 50 Q97 58 86 60 H0 Z"/><path d="M0 52 L4 30 H11 L10 52 Z"/><path d="M44 56 L35 77 H42 L58 56 Z" fill="#fff" fill-opacity=".25"/><ellipse cx="47" cy="63" rx="6.5" ry="3.2"/><ellipse cx="37" cy="71" rx="6" ry="3"/><circle cx="84" cy="48" r="1.6" fill="#fff" fill-opacity=".5"/>' },
  b777: { aspect: 4, body:
    '<path d="M0 52 H84 Q94 49 99 52 Q94 58 84 60 H0 Z"/><path d="M0 52 L4 32 H10 L9 52 Z"/><path d="M46 56 L36 78 H43 L60 56 Z" fill="#fff" fill-opacity=".25"/><ellipse cx="50" cy="63" rx="7" ry="3.5"/><ellipse cx="39" cy="72" rx="6.5" ry="3.2"/>' },
  a380: { aspect: 3, body:
    '<path d="M0 50 H84 Q94 45 99 51 Q96 59 84 61 H0 Z"/><path d="M0 50 L5 28 H12 L10 50 Z"/><path d="M45 57 L35 80 H43 L60 57 Z" fill="#fff" fill-opacity=".25"/><ellipse cx="50" cy="65" rx="7.5" ry="3.6"/><ellipse cx="37" cy="74" rx="6.8" ry="3.3"/><path d="M70 51 H92" stroke="#fff" stroke-opacity=".45" stroke-width="1.6"/>' },
  a350: { aspect: 4, body:
    '<path d="M0 52 H84 Q94 48 99 52 Q93 58 84 60 H0 Z"/><path d="M0 52 L4 32 H10 L9 52 Z"/><path d="M46 56 L33 80 H41 L60 56 Z" fill="#fff" fill-opacity=".25"/><ellipse cx="50" cy="64" rx="7" ry="3.4"/><ellipse cx="38" cy="73" rx="6.2" ry="3"/>' },
  b737: { aspect: 3.2, body:
    '<path d="M1 52 H84 Q94 49 99 53 Q94 58 84 59 H1 Z"/><path d="M1 52 L5 32 H11 L10 52 Z"/><path d="M46 56 L35 78 H42 L58 56 Z" fill="#fff" fill-opacity=".25"/><ellipse cx="46" cy="64" rx="6" ry="3"/><ellipse cx="36" cy="72" rx="5.5" ry="2.8"/>' },
  cessna: { aspect: 3, body:
    '<path d="M6 56 H78 Q88 50 94 52 Q90 60 80 62 H8 L4 64 Z"/><rect x="28" y="42" width="52" height="4.5" rx="2"/><rect x="38" y="46" width="2.5" height="8"/><rect x="62" y="46" width="2.5" height="8"/><path d="M8 54 L4 34 H10 L15 54 Z"/><rect x="14" y="60" width="2.5" height="9"/><rect x="26" y="60" width="2.5" height="9"/><rect x="18" y="48" width="8" height="6" fill="#fff" fill-opacity=".4"/>' },

  /* ----- Razzi ----- */
  starship: { aspect: 0.12, body:
    '<path d="M50 0 Q58 8 58 20 V62 H42 V20 Q42 8 50 0 Z"/><path d="M42 14 L34 24 V34 H42 Z M58 14 L66 24 V34 H58 Z" fill="#fff" fill-opacity=".3"/><rect x="39" y="62" width="22" height="34" rx="1"/><path d="M39 96 L35 100 H65 L61 96 Z"/><rect x="42" y="64" width="16" height="2.5" fill="#fff" fill-opacity=".45"/><rect x="42" y="78" width="16" height="2.5" fill="#fff" fill-opacity=".25"/>' },
  saturnv: { aspect: 0.11, body:
    '<path d="M50 0 L52 6 V12 H48 V6 Z"/><path d="M50 10 L54 22 V38 H46 V22 Z"/><rect x="44" y="38" width="12" height="24"/><rect x="46" y="62" width="8" height="8" fill="#fff" fill-opacity=".3"/><rect x="43" y="70" width="14" height="22"/><path d="M43 88 L37 100 H40 L44 94 Z M57 88 L63 100 H60 L56 94 Z"/><rect x="47" y="40" width="6" height="20" fill="#fff" fill-opacity=".16"/>' },
  falcon9: { aspect: 0.09, body:
    '<path d="M50 0 Q55 10 55 22 V96 H45 V22 Q45 10 50 0 Z"/><path d="M45 88 L38 100 H42 L45 94 Z M55 88 L62 100 H58 L55 94 Z"/><rect x="45" y="62" width="10" height="2.5" fill="#fff" fill-opacity=".45"/><rect x="45" y="24" width="3" height="34" fill="#fff" fill-opacity=".2"/>' },
  shuttle: { aspect: 0.3, body:
    '<path d="M50 4 Q56 12 56 24 V84 H44 V24 Q44 12 50 4 Z"/><path d="M20 24 Q24 14 28 24 V96 H20 Z M72 24 Q76 14 80 24 V96 H72 Z" fill="#fff" fill-opacity=".3"/><path d="M54 44 L63 54 V76 L54 84 Z" fill="#fff" fill-opacity=".22"/><path d="M54 76 L67 88 H54 Z" fill="#fff" fill-opacity=".22"/>' },
  ariane5: { aspect: 0.2, body:
    '<path d="M50 2 Q55 12 55 26 V92 H45 V26 Q45 12 50 2 Z"/><rect x="37" y="40" width="5" height="56" rx="2.5" fill="#fff" fill-opacity=".3"/><rect x="58" y="40" width="5" height="56" rx="2.5" fill="#fff" fill-opacity=".3"/><rect x="45" y="60" width="10" height="2.5" fill="#fff" fill-opacity=".45"/>' },
  soyuz: { aspect: 0.2, body:
    '<path d="M50 0 L52 8 V94 H48 V8 Z"/><path d="M50 8 Q54 16 54 26 V94 H46 V26 Q46 16 50 8 Z"/><path d="M46 58 L39 70 V96 H46 Z M54 58 L61 70 V96 H54 Z" fill="#fff" fill-opacity=".3"/><rect x="46" y="66" width="8" height="2.5" fill="#fff" fill-opacity=".45"/>' },

  /* ----- Animali ----- */
  balenottera: { aspect: 5.5, body:
    '<path d="M4 68 C4 48 28 38 56 42 C74 44 86 52 92 62 L99 48 L97 72 L100 90 L92 78 C84 88 66 94 44 94 C24 94 8 86 4 68 Z"/><path d="M46 86 L36 98 L52 92 Z" fill="#fff" fill-opacity=".25"/><path d="M12 74 C28 84 52 86 74 80" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/><circle cx="22" cy="60" r="2" fill="#fff" fill-opacity=".6"/>' },
  capodoglio: { aspect: 5, body:
    '<path d="M3 66 C3 52 14 44 30 44 H56 C72 44 84 52 92 62 L99 50 L97 70 L100 88 L92 76 C84 86 68 92 48 92 H24 C12 90 3 82 3 66 Z"/><path d="M3 72 H28 V84 H6 Z" fill="#fff" fill-opacity=".25"/><path d="M50 86 L42 98 L56 92 Z" fill="#fff" fill-opacity=".25"/><circle cx="20" cy="58" r="2" fill="#fff" fill-opacity=".6"/><rect x="40" y="46" width="10" height="2" fill="#fff" fill-opacity=".3"/>' },
  squalo: { aspect: 5.5, body:
    '<path d="M3 68 C16 50 40 46 62 52 L92 40 L86 60 L98 52 L92 72 C80 84 56 90 36 88 L12 80 Z"/><path d="M48 52 L58 24 L65 55 Z"/><path d="M58 82 L68 96 L72 80 Z" fill="#fff" fill-opacity=".3"/><g fill="#fff" fill-opacity=".4"><circle cx="30" cy="64" r="2"/><circle cx="40" cy="58" r="1.6"/><circle cx="44" cy="70" r="1.8"/><circle cx="52" cy="64" r="1.6"/><circle cx="24" cy="72" r="1.5"/><circle cx="58" cy="74" r="1.4"/></g><circle cx="14" cy="66" r="1.8" fill="#fff" fill-opacity=".7"/>' },
  calamaro: { aspect: 5, body:
    '<path d="M2 60 C2 44 18 36 40 38 L52 34 L48 44 L54 50 L48 54 L52 64 L46 62 C40 72 24 76 8 74 C4 70 2 66 2 60 Z"/><path d="M10 40 L4 26 L18 34 Z M10 74 L4 88 L18 78 Z"/><path d="M52 46 C64 40 78 38 90 44 L98 40 L94 48 L100 54 L92 54 C82 60 68 64 54 58 Z" fill="#fff" fill-opacity=".4"/><path d="M52 50 C66 54 76 64 84 76 L92 74 L86 80 L94 84 L84 84 C74 76 64 68 52 60 Z" fill="#fff" fill-opacity=".4"/><circle cx="18" cy="56" r="2.4" fill="#fff" fill-opacity=".6"/>' },
  tirannosauro: { aspect: 2.6, body:
    '<path d="M2 58 C14 54 26 54 36 50 C40 32 50 24 62 26 C70 26 78 28 84 24 L98 28 L96 36 L88 38 L88 44 C86 48 80 48 76 46 C78 56 76 64 70 70 L74 84 L70 96 H62 L64 80 L56 74 L58 88 L54 96 H46 L48 80 C44 72 42 62 42 54 C32 60 18 64 6 64 Z"/><path d="M72 46 L82 52 L80 56 L68 52 Z" fill="#fff" fill-opacity=".28"/><circle cx="86" cy="30" r="1.6" fill="#fff" fill-opacity=".75"/>' },
  elefante: { aspect: 2.2, body:
    '<path d="M6 44 C8 36 20 34 30 38 L60 38 C70 34 82 36 88 44 L92 56 L96 74 L90 78 L86 62 L84 84 H76 L74 94 H68 L70 80 L40 80 L42 94 H34 L32 80 L14 78 L8 92 L2 90 L8 74 L4 58 Z"/><path d="M62 42 C74 42 80 54 76 66 C68 62 62 54 62 42 Z" fill="#fff" fill-opacity=".22"/><circle cx="80" cy="44" r="1.8" fill="#fff" fill-opacity=".7"/>' },
  giraffa: { aspect: 0.45, body:
    '<path d="M58 60 L74 16 L72 8 L78 4 L86 8 L84 14 L80 16 L66 62 L76 100 H70 L62 70 L54 100 H48 L52 68 L38 66 L34 100 H28 L32 64 C36 56 46 54 58 60 Z"/><circle cx="80" cy="11" r="1.6" fill="#fff" fill-opacity=".6"/>' },

  /* ----- Film e videogiochi ----- */
  godzilla: { aspect: 0.6, body:
    '<path d="M36 76 C22 84 12 96 4 98 C16 88 24 76 36 66 Z" fill="#fff" fill-opacity=".25"/><path d="M40 32 L26 24 L34 42 L22 44 L32 52 L22 60 L34 62 Z" fill="#fff" fill-opacity=".3"/><path d="M34 100 L38 70 C30 64 28 52 34 42 C36 30 44 22 54 20 L64 16 L74 20 L76 26 L86 30 L80 34 L86 38 L76 42 L74 48 C78 60 76 72 72 80 L76 100 H64 L62 86 L50 86 L46 100 Z"/><path d="M72 46 L84 52 L82 58 L70 54 Z" fill="#fff" fill-opacity=".25"/><circle cx="78" cy="28" r="1.8" fill="#fff" fill-opacity=".8"/>' },
  kingkong: { aspect: 0.65, body:
    '<path d="M32 100 L34 78 C24 72 22 56 30 46 L26 34 L34 24 L30 10 L40 24 C48 20 56 20 64 22 L72 12 L68 26 L76 34 L70 44 C76 56 74 68 66 74 L70 100 H60 L56 78 L46 78 L42 100 Z"/><circle cx="50" cy="34" r="12" fill="#fff" fill-opacity=".18"/><circle cx="45" cy="33" r="1.8" fill="#fff" fill-opacity=".8"/><circle cx="55" cy="33" r="1.8" fill="#fff" fill-opacity=".8"/>' },
  titano: { aspect: 0.55, body:
    '<path d="M50 6 C56 6 60 10 60 16 C60 22 56 26 54 28 L72 34 L84 52 L76 58 L70 48 L68 62 L72 84 L68 100 H56 L54 82 L46 82 L44 100 H32 L28 84 L32 62 L30 48 L24 58 L16 52 L28 34 L46 28 C44 26 40 22 40 16 C40 10 44 6 50 6 Z"/><path d="M50 36 V76 M42 44 H58 M42 54 H58 M42 64 H58" stroke="#fff" stroke-opacity=".28" stroke-width="2" fill="none"/><circle cx="50" cy="17" r="2" fill="#fff" fill-opacity=".55"/>' },
  ultraman: { aspect: 0.55, body:
    '<path d="M50 6 C55 6 58 10 58 16 L62 18 L58 22 C60 26 60 28 58 30 L72 36 L86 22 L90 26 L78 44 L70 46 L66 62 L70 88 L74 100 H60 L58 84 L54 84 L52 100 H38 L40 88 L44 62 L38 46 L24 34 L18 20 L22 16 L34 34 L44 30 C44 26 46 22 42 18 L46 16 C44 14 46 6 50 6 Z"/><path d="M39 50 H55 V64 H39 Z" fill="#fff" fill-opacity=".3"/><circle cx="50" cy="55" r="3.5" fill="#fff" fill-opacity=".75"/><circle cx="50" cy="15" r="2" fill="#fff" fill-opacity=".7"/>' },
  gundam: { aspect: 0.7, body:
    '<path d="M50 2 L43 14 L46 20 L54 20 L57 14 Z M42 20 H58 L62 28 H38 Z M30 30 L42 34 H58 L70 30 L74 44 L66 46 L64 60 L70 74 L74 100 H60 L58 80 L54 100 H46 L42 80 L40 100 H26 L30 74 L36 60 L34 46 L26 44 Z"/><path d="M55 24 H70 V72 H62 L58 60 Z" fill="#fff" fill-opacity=".2"/><circle cx="45" cy="25" r="1.8" fill="#fff" fill-opacity=".8"/><circle cx="55" cy="25" r="1.8" fill="#fff" fill-opacity=".8"/>' },

  /* ----- Strutture ----- */
  skytree: { aspect: 0.2, body:
    '<path d="M50 0 L51.5 8 V56 H58 L56 64 H52 V72 H62 L60 82 H54 L58 100 H42 L46 82 H40 L38 72 H48 V64 H44 L42 56 H48.5 V8 Z"/><path d="M42 100 L50 62 L58 100 M42 80 L58 80 M44 66 L56 66" stroke="#fff" stroke-opacity=".25" stroke-width="1.6" fill="none"/>' },
  cnt: { aspect: 0.24, body:
    '<path d="M50 0 L52 10 V30 H53 V50 H66 L64 58 H54 V100 H46 V58 H36 L34 50 H47 V30 H48 V10 Z"/><ellipse cx="50" cy="54" rx="15" ry="7" fill="#fff" fill-opacity=".28"/><rect x="46" y="8" width="8" height="4" fill="#fff" fill-opacity=".4"/>' },
  eiffel: { aspect: 0.34, body:
    '<path d="M50 0 L51.5 6 V18 H53 V26 H54 V34 H58 V40 H54 C54 50 56 58 60 66 L74 100 H62 L56 84 H44 L38 100 H26 L40 66 C44 58 46 50 46 40 H42 V34 H46 V26 H47 V18 H48.5 V6 Z"/><path d="M46 42 Q50 36 54 42 M44 60 Q50 52 56 60" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/>' },
  unita: { aspect: 0.32, body:
    '<path d="M50 2 L54 6 V12 L58 16 V22 L56 26 L66 32 L76 46 L80 66 L74 68 L70 48 L64 44 V74 L68 94 H32 L36 74 V44 L30 48 L26 68 L20 66 L24 46 L34 32 L44 26 V22 L42 16 V12 L46 6 Z"/><path d="M50 30 V86 M42 44 L44 90 M58 44 L56 90" stroke="#fff" stroke-opacity=".25" stroke-width="2" fill="none"/><rect x="26" y="94" width="48" height="6" fill="#fff" fill-opacity=".3"/>' },
  golden: { aspect: 0.3, body:
    '<path d="M4 56 Q50 14 96 56" stroke="currentColor" stroke-width="3" fill="none"/><path d="M12 60 V100 M24 52 V100 M76 52 V100 M88 60 V100" stroke="currentColor" stroke-opacity=".45" stroke-width="2"/><path d="M28 6 H38 L48 100 H36 Z M62 6 H72 L64 100 H52 Z"/><rect x="31" y="30" width="38" height="6"/><rect x="34" y="60" width="32" height="6"/><rect x="26" y="96" width="48" height="4" fill="#fff" fill-opacity=".3"/>' },
  tregoe: { aspect: 1.25, body:
    '<path d="M6 100 L22 22 H78 L94 100 Z"/><path d="M26 100 L36 40 H64 L74 100 Z" fill="#fff" fill-opacity=".2"/><rect x="44" y="46" width="12" height="4" fill="#fff" fill-opacity=".4"/><rect x="42" y="58" width="16" height="4" fill="#fff" fill-opacity=".4"/><path d="M0 100 H100 V96 H0 Z" fill="#fff" fill-opacity=".3"/>' },
  bigben: { aspect: 0.22, body:
    '<path d="M50 0 L51 10 V20 L53 24 V40 H68 V42 H72 V74 H68 V78 H74 V100 H26 V78 H32 V74 H28 V42 H32 V40 H47 V24 L49 20 V10 Z"/><circle cx="50" cy="58" r="9" fill="#fff" fill-opacity=".8"/><path d="M50 52 V58 H55" stroke="#0b1020" stroke-width="2" fill="none"/><path d="M40 44 V72 M60 44 V72" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/>' },
  taj: { aspect: 0.95, body:
    '<rect x="49" y="2" width="2" height="8"/><path d="M50 8 C56 16 58 26 56 34 H64 V40 H72 V46 H76 V60 H80 V100 H20 V60 H24 V46 H28 V40 H36 V34 C34 26 36 16 42 8 Z"/><path d="M14 100 V58 H20 V100 Z M80 58 H86 V100 H80 Z" fill="#fff" fill-opacity=".25"/><path d="M42 100 V66 Q50 56 58 66 V100 Z" fill="#fff" fill-opacity=".2"/>' },
  opera: { aspect: 1.6, body:
    '<path d="M6 96 Q10 70 40 64 Q34 78 32 96 Z M30 96 Q36 52 68 44 Q60 66 58 96 Z M56 96 Q64 62 94 58 Q84 76 82 96 Z"/><rect x="2" y="94" width="96" height="6"/><path d="M36 96 Q42 66 62 58" stroke="#fff" stroke-opacity=".25" stroke-width="2" fill="none"/>' },
  pisa: { aspect: 0.3, body:
    '<g transform="rotate(-6 50 100)"><rect x="34" y="10" width="32" height="90" rx="2"/><rect x="38" y="4" width="24" height="8" rx="2"/><path d="M34 26 H66 M34 42 H66 M34 58 H66 M34 74 H66 M34 90 H66" stroke="#fff" stroke-opacity=".28" stroke-width="2"/></g>' }
};
