/* =========================================================
   JAKOB GASTELL — INTERAKTION & PROJEKTDATEN
   ========================================================= */

const WORK_GROUPS = [
  {
    id: 'poster',
    title: 'POSTER',
    subtitle: 'PRINT & TYPOGRAFIE',
    items: [
      {
        slug: 'poster-01',
        title: 'Ausstellungsplakat I',
        year: '2026',
        category: 'Poster',
        client: 'Kunstverein München',
        role: 'Konzept, Typografie, Druckvorstufe',
        format: 'DIN A1, Offsetdruck',
        image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85',
        filter: 'bw',
        description:
          'Reduziertes Ausstellungsplakat mit klarem typografischem Raster und starkem Kontrast zwischen Display-Schrift und Weißraum.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=85',
            caption: 'Hauptplakat DIN A1',
            filter: 'bw'
          }
        ]
      },
      {
        slug: 'poster-02',
        title: 'Konzertreihe Signal',
        year: '2025',
        category: 'Poster',
        client: 'Subkultur Süd',
        role: 'Gestaltung, Reinzeichnung',
        format: 'DIN A2, Siebdruck',
        image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1000&q=85',
        filter: 'orange',
        description:
          'Plakatserie für eine elektronische Konzertreihe mit Signal-Orange als Leitfarbe und reduzierter Informationshierarchie.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1400&q=85',
            caption: 'Entwurf Serie Signal',
            filter: 'orange'
          }
        ]
      },
      {
        slug: 'poster-03',
        title: 'Typografie-Symposium',
        year: '2025',
        category: 'Poster',
        client: 'Freies Projekt',
        role: 'Konzept & Umsetzung',
        format: 'DIN A1, Digitaldruck',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=85',
        filter: 'bw',
        description:
          'Experimentelles Veranstaltungsplakat mit Fokus auf extreme Schriftgrößenkontraste und modularen Rasteraufbau.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=85',
            caption: 'Plakatansicht & Detail',
            filter: 'bw'
          }
        ]
      }
    ]
  },
  {
    id: 'flyer',
    title: 'FLYER',
    subtitle: 'WERBEMITTEL & EDITORIAL',
    items: [
      {
        slug: 'flyer-01',
        title: 'Programmheft Herbst',
        year: '2026',
        category: 'Flyer',
        client: 'Galerie Nord',
        role: 'Editorial Design, Satz',
        format: 'Wickelfalz, 6-seitig',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=85',
        filter: 'bw',
        description:
          'Übersichtlicher Programmflyer im Wickelfalz mit klarer Gliederung der Termine und angenehmer Lesetypografie.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1400&q=85',
            caption: 'Innen- und Außenseiten',
            filter: 'bw'
          }
        ]
      },
      {
        slug: 'flyer-02',
        title: 'Event-Flyer Nachtwerk',
        year: '2025',
        category: 'Flyer',
        client: 'Kulturzentrum',
        role: 'Layout & Druckdaten',
        format: 'DIN A6, beidseitig',
        image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1000&q=85',
        filter: 'bw',
        description:
          'Kompakter Event-Flyer mit prägnanter Vorderseite und schnell erfassbaren Eckdaten auf der Rückseite.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1400&q=85',
            caption: 'Vorder- und Rückseite',
            filter: 'bw'
          }
        ]
      },
      {
        slug: 'flyer-03',
        title: 'Informationsblatt Studio',
        year: '2025',
        category: 'Flyer',
        client: 'Studio West',
        role: 'Gestaltung & Reinzeichnung',
        format: 'DIN lang',
        image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=85',
        filter: 'orange',
        description:
          'Minimalistisches Informationsblatt auf ungestrichenem Naturpapier mit zurückhaltender Akzentfarbe.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85',
            caption: 'Druckmuster',
            filter: 'orange'
          }
        ]
      }
    ]
  },
  {
    id: 'logos',
    title: 'LOGOS',
    subtitle: 'WORT- & BILDMARKEN',
    items: [
      {
        slug: 'logo-01',
        title: 'Monogramm JG',
        year: '2026',
        category: 'Logo',
        client: 'Eigenprojekt',
        role: 'Konzept & Vektorisierung',
        format: 'SVG, EPS, Print/Digital',
        image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=85',
        filter: 'bw',
        description:
          'Geometrisches Monogramm mit hoher Skalierbarkeit für digitale Avatare, Drucksachen und Stempel.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1400&q=85',
            caption: 'Markenkonstruktion',
            filter: 'bw'
          }
        ]
      },
      {
        slug: 'logo-02',
        title: 'Wortmarke Kante',
        year: '2025',
        category: 'Logo',
        client: 'Kante Möbelbau',
        role: 'Logo-Design',
        format: 'Markenmanual',
        image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1000&q=85',
        filter: 'orange',
        description:
          'Klare, kantige Wortmarke, die den Charakter einer modernen Manufaktur visuell übersetzt.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1400&q=85',
            caption: 'Wortmarke & Varianten',
            filter: 'orange'
          }
        ]
      },
      {
        slug: 'logo-03',
        title: 'Signet Tonwerk',
        year: '2025',
        category: 'Logo',
        client: 'Tonwerk Audio',
        role: 'Signet & Anwendung',
        format: 'Vektorgrafik',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=85',
        filter: 'bw',
        description:
          'Kompaktes Signet mit hohem Wiedererkennungswert für kleine Größen, Icons und Verpackungsdruck.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1400&q=85',
            caption: 'Anwendungsbeispiele',
            filter: 'bw'
          }
        ]
      }
    ]
  },
  {
    id: 'konzepte',
    title: 'KONZEPTE',
    subtitle: 'VISUELLE SYSTEME',
    items: [
      {
        slug: 'konzept-01',
        title: 'Erscheinungsbild Archiv',
        year: '2026',
        category: 'Konzept',
        client: 'Konzeptstudie',
        role: 'Art Direction, Systemdesign',
        format: 'Digital & Print',
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=85',
        filter: 'bw',
        description:
          'Ganzheitliches visuelles System aus Raster, Typografie, Farbwelt und Bildsprache für ein digitales Archiv.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=85',
            caption: 'Web- & Rasterkonzept',
            filter: 'bw'
          }
        ]
      },
      {
        slug: 'konzept-02',
        title: 'Kampagne Stadtlicht',
        year: '2025',
        category: 'Konzept',
        client: 'Konzeptstudie',
        role: 'Idee, Key-Visuals',
        format: 'OOH & Social',
        image: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=1000&q=85',
        filter: 'orange',
        description:
          'Crossmediales Kampagnenkonzept, das sich flexibel von City-Light-Postern auf Social-Media-Formate überträgt.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=1400&q=85',
            caption: 'Key-Visual & Adaption',
            filter: 'orange'
          }
        ]
      },
      {
        slug: 'konzept-03',
        title: 'Editorial-System 04',
        year: '2025',
        category: 'Konzept',
        client: 'Freies Projekt',
        role: 'Konzept, Layout',
        format: 'Magazin & Web',
        image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=85',
        filter: 'bw',
        description:
          'Modulares Editorial-System für wiederkehrende Publikationen mit klarem Fokus auf Lesbarkeit und Struktur.',
        gallery: [
          {
            src: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=85',
            caption: 'Seitenaufbau & Grid',
            filter: 'bw'
          }
        ]
      }
    ]
  }
];

function getAllWorks() {
  return WORK_GROUPS.flatMap((group) => group.items);
}

/* =========================================================
   ARBEITEN.HTML — NUR BILDER PRO KACHEL, KEINE TEXTE
   ========================================================= */
function renderWorkGroups() {
  const container = document.getElementById('workGroupsContainer');
  if (!container) return;

  container.innerHTML = WORK_GROUPS.map((group) => {
    const tilesHtml = group.items
      .map(
        (item) => `
        <a href="arbeit.html?slug=${encodeURIComponent(item.slug)}" class="work-tile" aria-label="${item.title}">
          <div class="work-tile-media ${item.filter || ''}">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
          </div>
        </a>`
      )
      .join('');

    return `
      <section class="work-group" id="${group.id}">
        <div class="work-group-header">
          <h2>${group.title}</h2>
          <span class="work-group-sub">${group.subtitle}</span>
        </div>
        <div class="work-row-3">
          ${tilesHtml}
        </div>
      </section>
    `;
  }).join('');
}

/* =========================================================
   ARBEIT.HTML — DETAILSEITE RENDERN
   ========================================================= */
function renderWorkDetail() {
  const hero = document.getElementById('detailHero');
  if (!hero) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const allWorks = getAllWorks();
  const currentIndex = Math.max(
    0,
    allWorks.findIndex((item) => item.slug === slug)
  );
  const item = allWorks[currentIndex];
  const nextItem = allWorks[(currentIndex + 1) % allWorks.length];

  document.title = `${item.title} — Jakob Gastell`;

  hero.innerHTML = `
    <a href="arbeiten.html" class="detail-back">← ZURÜCK ZU DEN ARBEITEN</a>
    <span class="detail-category">${item.category.toUpperCase()} — ${item.year}</span>
    <h1>${item.title}</h1>
    <div class="detail-intro-grid">
      <p class="detail-description">${item.description}</p>
      <dl class="detail-facts">
        <div><dt>Auftraggeber</dt><dd>${item.client}</dd></div>
        <div><dt>Jahr</dt><dd>${item.year}</dd></div>
        <div><dt>Aufgabe</dt><dd>${item.role}</dd></div>
        <div><dt>Format</dt><dd>${item.format}</dd></div>
      </dl>
    </div>
  `;

  const gallery = document.getElementById('detailGallery');
  if (gallery) {
    gallery.innerHTML = item.gallery
      .map(
        (img) => `
        <figure class="detail-image-block">
          <div class="detail-image-frame ${img.filter || ''}">
            <img src="${img.src}" alt="${img.caption}" />
          </div>
          <figcaption class="detail-caption">
            <span>${img.caption}</span>
            <span>${item.title}</span>
          </figcaption>
        </figure>
      `
      )
      .join('');
  }

  const nextSection = document.getElementById('detailNext');
  if (nextSection) {
    nextSection.innerHTML = `
      <div>
        <span>NÄCHSTES PROJEKT</span>
        <h2>${nextItem.title}</h2>
      </div>
      <a href="arbeit.html?slug=${encodeURIComponent(nextItem.slug)}" class="btn-orange">PROJEKT ANSEHEN ↗</a>
    `;
  }
}

/* =========================================================
   MOBILE NAVIGATION (BURGER-MENÜ)
   ========================================================= */
function setupMobileNav() {
  const burgerBtn = document.getElementById('burgerToggle');
  const overlay = document.getElementById('mobileNavOverlay');
  if (!burgerBtn || !overlay) return;

  const setOpen = (isOpen) => {
    burgerBtn.classList.toggle('open', isOpen);
    overlay.classList.toggle('open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
    overlay.setAttribute('aria-hidden', String(!isOpen));
  };

  burgerBtn.addEventListener('click', () => {
    const willOpen = !overlay.classList.contains('open');
    setOpen(willOpen);
  });

  overlay.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  const mobileContactBtn = document.getElementById('openContactMobile');
  if (mobileContactBtn) {
    mobileContactBtn.addEventListener('click', () => {
      setOpen(false);
      openModal('contactModal');
    });
  }
}

/* =========================================================
   MODALS (KONTAKT & IMPRESSUM)
   ========================================================= */
const LEGAL_CONTENT = {
  IMPRESSUM: `
    <p><strong>Angaben gemäß § 5 TMG</strong></p>
    <p>Jakob Gastell<br>Mediengestalter Digital &amp; Print<br>München, Deutschland</p>
    <p><strong>Kontakt</strong><br>Nutze für Anfragen bitte das Kontaktformular dieser Website oder LinkedIn.</p>
    <p><strong>Urheberrecht</strong><br>Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht.</p>
  `
};

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function setupModals() {
  const contactTriggers = ['openContactTop', 'openContactFooter'];
  contactTriggers.forEach((btnId) => {
    const btn = document.getElementById(btnId);
    if (btn) btn.addEventListener('click', () => openModal('contactModal'));
  });

  const closeContact = document.getElementById('closeContactModal');
  if (closeContact) closeContact.addEventListener('click', () => closeModal('contactModal'));

  const closeLegal = document.getElementById('closeLegalModal');
  if (closeLegal) closeLegal.addEventListener('click', () => closeModal('legalModal'));

  document.querySelectorAll('.legal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-legal') || 'IMPRESSUM';
      const titleEl = document.getElementById('legalModalTitle');
      const bodyEl = document.getElementById('legalModalContent');
      if (titleEl) titleEl.textContent = key;
      if (bodyEl) bodyEl.innerHTML = LEGAL_CONTENT[key] || '';
      openModal('legalModal');
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        backdrop.classList.remove('open');
        backdrop.setAttribute('aria-hidden', 'true');
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal('contactModal');
      closeModal('legalModal');
    }
  });

  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.textContent = 'Vielen Dank für deine Nachricht! Ich melde mich zeitnah zurück.';
      form.reset();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderWorkGroups();
  renderWorkDetail();
  setupMobileNav();
  setupModals();
});
