document.addEventListener('DOMContentLoaded', () => {
  const WORK_GROUPS = [
    {
      category: 'POSTER',
      subtitle: '3 ARBEITEN',
      items: [
        {
          slug: 'poster-platzhalter-a',
          title: 'POSTER PLATZHALTER A',
          year: '2026',
          format: 'DIN A1 / Print',
          style: 'bw',
          cover: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Platzhalter-Fallstudie für eine großformatige Plakatserie. Fokus liegt auf klarer Typografie, Weißraum und einer sauberen Reinzeichnung für den Druck.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
              caption: 'Gesamtansicht im Raum',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
              caption: 'Typografie- und Rasterdetail',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=85',
              caption: 'Licht- und Papierstudie',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=85',
              caption: 'Archiv-Variante',
              filter: 'none',
            },
          ],
        },
        {
          slug: 'poster-platzhalter-b',
          title: 'POSTER PLATZHALTER B',
          year: '2026',
          format: 'DIN A0 / Siebdruck',
          style: 'orange',
          cover: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Zweiter Platzhalter im Bereich Poster mit starkem Kontrast zwischen dunklen Flächen, Signalorange und reduzierter Versalschrift.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
              caption: 'Duotone-Ansicht',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
              caption: 'Fassaden- und Flächenwirkung',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
              caption: 'Detailaufnahme Kanten & Struktur',
              filter: 'none',
            },
          ],
        },
        {
          slug: 'poster-platzhalter-c',
          title: 'POSTER PLATZHALTER C',
          year: '2025',
          format: 'Plakatwand / Digital',
          style: 'bw',
          cover: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Dritter Platzhalter für Kampagnen- und Kulturplakate mit modularem Aufbau und klaren Blickachsen.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=85',
              caption: 'Hauptmotiv',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1600&q=85',
              caption: 'Farbakzent-Entwurf',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
              caption: 'Kontext im Raum',
              filter: 'none',
            },
          ],
        },
      ],
    },
    {
      category: 'FLYER',
      subtitle: '3 ARBEITEN',
      items: [
        {
          slug: 'flyer-platzhalter-a',
          title: 'FLYER PLATZHALTER A',
          year: '2026',
          format: 'DIN Lang / Falz',
          style: 'orange',
          cover: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Platzhalter für einen mehrseitigen Flyer mit klarer Informationshierarchie, feinem Satzspiegel und abgestimmter Papierwahl.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=85',
              caption: 'Seitenaufbau & Satz',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=85',
              caption: 'Innenseite Detail',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
              caption: 'Titelblatt-Variante',
              filter: 'none',
            },
          ],
        },
        {
          slug: 'flyer-platzhalter-b',
          title: 'FLYER PLATZHALTER B',
          year: '2026',
          format: 'DIN A6 / Postkarte',
          style: 'bw',
          cover: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Kompaktes Handout-Format für Veranstaltungen und Ausstellungen mit schneller Orientierung auf Vorder- und Rückseite.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1600&q=85',
              caption: 'Vorderseite',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=85',
              caption: 'Rückseite & Typografie',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
              caption: 'Druckvorstufe',
              filter: 'none',
            },
          ],
        },
        {
          slug: 'flyer-platzhalter-c',
          title: 'FLYER PLATZHALTER C',
          year: '2025',
          format: 'Leporello / Editorial',
          style: 'orange',
          cover: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Leporello-Konzept, das Textblöcke und Bildflächen in einem durchgängigen Rhythmus verbindet.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
              caption: 'Gesamtbahn',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
              caption: 'Segment-Ansicht',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=85',
              caption: 'Abschlussseite',
              filter: 'none',
            },
          ],
        },
      ],
    },
    {
      category: 'LOGOS',
      subtitle: '3 ARBEITEN',
      items: [
        {
          slug: 'logo-platzhalter-a',
          title: 'LOGO PLATZHALTER A',
          year: '2026',
          format: 'Wort- & Bildmarke',
          style: 'bw',
          cover: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Platzhalter für eine geometrische Wort-Bild-Marke mit präzisen Proportionen und Einsatzvarianten für Hell und Dunkel.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
              caption: 'Markenkonstruktion',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
              caption: 'Anwendung im Raum',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=85',
              caption: 'Stationery-Kontext',
              filter: 'none',
            },
          ],
        },
        {
          slug: 'logo-platzhalter-b',
          title: 'LOGO PLATZHALTER B',
          year: '2025',
          format: 'Monogramm / Vektor',
          style: 'orange',
          cover: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Kompaktes Monogramm, das auch in kleinen Formaten, Stempeln und Icons gestochen scharf bleibt.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=85',
              caption: 'Monogramm-Studie',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
              caption: 'Monochrom-Einsatz',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1600&q=85',
              caption: 'Farbvariante',
              filter: 'none',
            },
          ],
        },
        {
          slug: 'logo-platzhalter-c',
          title: 'LOGO PLATZHALTER C',
          year: '2025',
          format: 'Identität / System',
          style: 'bw',
          cover: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Modulares Markenzeichen für ein Studio- oder Kulturprojekt mit klaren Abstandsregeln.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
              caption: 'Grundform',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
              caption: 'Detailansicht',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
              caption: 'Großformat-Anwendung',
              filter: 'none',
            },
          ],
        },
      ],
    },
    {
      category: 'KONZEPTE',
      subtitle: '3 ARBEITEN',
      items: [
        {
          slug: 'konzept-platzhalter-a',
          title: 'KONZEPT PLATZHALTER A',
          year: '2026',
          format: 'Visuelles System',
          style: 'orange',
          cover: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Übergreifendes Gestaltungskonzept, das Printmedien, Leitsystem und digitale Touchpoints miteinander verbindet.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1600&q=85',
              caption: 'Key-Visual & Richtung',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=85',
              caption: 'Editorial-Ableitung',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
              caption: 'Raum- und Medienmix',
              filter: 'none',
            },
          ],
        },
        {
          slug: 'konzept-platzhalter-b',
          title: 'KONZEPT PLATZHALTER B',
          year: '2025',
          format: 'Ausstellung / Katalog',
          style: 'bw',
          cover: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Konzeptentwurf für eine Ausstellungsreihe inklusive Begleitheft, Plakatserie und digitaler Übersicht.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
              caption: 'Architektur-Bezug',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=85',
              caption: 'Licht- & Raumkonzept',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
              caption: 'Struktur-Detail',
              filter: 'none',
            },
          ],
        },
        {
          slug: 'konzept-platzhalter-c',
          title: 'KONZEPT PLATZHALTER C',
          year: '2025',
          format: 'Kampagne / Editorial',
          style: 'orange',
          cover: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85',
          summary:
            'Redaktionelles Kampagnenkonzept mit Fokus auf klare Aussagen, reduzierte Bildsprache und hohe Wiedererkennbarkeit.',
          images: [
            {
              src: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=85',
              caption: 'Konzept-Übersicht',
              filter: 'orange',
            },
            {
              src: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1600&q=85',
              caption: 'Bewegungs- & Farbsystem',
              filter: 'bw',
            },
            {
              src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
              caption: 'Umsetzung im Format',
              filter: 'none',
            },
          ],
        },
      ],
    },
  ];

  const ALL_WORKS = WORK_GROUPS.flatMap((group) =>
    group.items.map((item) => ({ ...item, category: group.category }))
  );

  const workGroupsContainer = document.getElementById('workGroupsContainer');
  if (workGroupsContainer) {
    workGroupsContainer.innerHTML = WORK_GROUPS.map(
      (group) => `
        <section class="work-group" aria-label="${group.category}">
          <div class="work-group-header">
            <h2>${group.category}</h2>
            <span class="work-group-sub">${group.subtitle}</span>
          </div>

          <div class="work-row-3">
            ${group.items
              .map(
                (item) => `
                  <a href="arbeit.html?slug=${encodeURIComponent(item.slug)}" class="work-tile">
                    <div class="work-tile-media ${item.style || ''}">
                      <img src="${item.cover}" alt="${item.title}" />
                    </div>
                    <div class="work-tile-meta">
                      <span>${group.category}</span>
                      <span>${item.year}</span>
                    </div>
                    <div class="work-tile-footer">
                      <h3>${item.title}</h3>
                      <span class="work-tile-link">ANSEHEN ↗</span>
                    </div>
                  </a>
                `
              )
              .join('')}
          </div>
        </section>
      `
    ).join('');
  }

  const detailTitle = document.getElementById('detailTitle');
  const detailGallery = document.getElementById('detailGallery');
  if (detailTitle && detailGallery) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const currentIndex = Math.max(
      0,
      ALL_WORKS.findIndex((item) => item.slug === slug)
    );
    const work = ALL_WORKS[currentIndex];
    const nextWork = ALL_WORKS[(currentIndex + 1) % ALL_WORKS.length];

    if (work) {
      document.title = `${work.title} — Jakob Gastell`;
      document.getElementById('detailCategory').textContent = work.category;
      detailTitle.textContent = work.title;
      document.getElementById('detailDescription').textContent = work.summary;
      document.getElementById('detailCategoryFact').textContent = work.category;
      document.getElementById('detailYear').textContent = work.year;
      document.getElementById('detailFormat').textContent = work.format;

      detailGallery.innerHTML = work.images
        .map(
          (img, idx) => `
            <figure class="detail-image-block">
              <div class="detail-image-frame ${img.filter && img.filter !== 'none' ? img.filter : ''}">
                <img src="${img.src}" alt="${work.title} — ${img.caption}" />
              </div>
              <figcaption class="detail-caption">
                <span>${img.caption}</span>
                <span>ANSICHT ${idx + 1} VON ${work.images.length}</span>
              </figcaption>
            </figure>
          `
        )
        .join('');

      const nextTitleEl = document.getElementById('nextWorkTitle');
      const nextLinkEl = document.getElementById('nextWorkLink');
      if (nextTitleEl && nextLinkEl && nextWork) {
        nextTitleEl.textContent = nextWork.title;
        nextLinkEl.href = `arbeit.html?slug=${encodeURIComponent(nextWork.slug)}`;
      }
    }
  }

  /* MOBILE BURGER-MENÜ */
  const burgerToggle = document.getElementById('burgerToggle');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  const openContactMobile = document.getElementById('openContactMobile');

  function openMobileMenu() {
    if (!mobileNavOverlay || !burgerToggle) return;
    closeContactModal();
    closeLegalModal();
    mobileNavOverlay.classList.add('open');
    mobileNavOverlay.setAttribute('aria-hidden', 'false');
    burgerToggle.classList.add('open');
    burgerToggle.setAttribute('aria-expanded', 'true');
    burgerToggle.setAttribute('aria-label', 'Menü schließen');
    document.body.classList.add('menu-open');
  }

  function closeMobileMenu() {
    if (!mobileNavOverlay || !burgerToggle) return;
    mobileNavOverlay.classList.remove('open');
    mobileNavOverlay.setAttribute('aria-hidden', 'true');
    burgerToggle.classList.remove('open');
    burgerToggle.setAttribute('aria-expanded', 'false');
    burgerToggle.setAttribute('aria-label', 'Menü öffnen');
    document.body.classList.remove('menu-open');
  }

  if (burgerToggle) {
    burgerToggle.addEventListener('click', () => {
      const isOpen = mobileNavOverlay && mobileNavOverlay.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileNavOverlay) {
    mobileNavOverlay.addEventListener('click', (event) => {
      if (event.target === mobileNavOverlay || event.target.tagName === 'A') {
        closeMobileMenu();
      }
    });
  }

  if (openContactMobile) {
    openContactMobile.addEventListener('click', () => {
      closeMobileMenu();
      openContactModal();
    });
  }

  /* KONTAKT-MODAL */
  const contactModal = document.getElementById('contactModal');
  const closeContactModalBtn = document.getElementById('closeContactModal');
  const contactTriggers = [
    document.getElementById('openContactTop'),
    document.getElementById('openContactMid'),
    document.getElementById('openContactFooter'),
  ];
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  function openContactModal() {
    closeMobileMenu();
    closeLegalModal();
    if (!contactModal) return;
    if (formFeedback) formFeedback.textContent = '';
    contactModal.classList.add('open');
    contactModal.setAttribute('aria-hidden', 'false');
  }

  function closeContactModal() {
    if (!contactModal) return;
    contactModal.classList.remove('open');
    contactModal.setAttribute('aria-hidden', 'true');
  }

  contactTriggers.forEach((btn) => {
    if (btn) btn.addEventListener('click', openContactModal);
  });

  if (closeContactModalBtn) closeContactModalBtn.addEventListener('click', closeContactModal);
  if (contactModal) {
    contactModal.addEventListener('click', (event) => {
      if (event.target === contactModal) closeContactModal();
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const senderName = contactForm.elements.name.value.trim();
      if (formFeedback) {
        formFeedback.textContent = `DANKE, ${senderName.toUpperCase()}. DEINE NACHRICHT WURDE NOTIERT.`;
      }
      contactForm.reset();
      setTimeout(closeContactModal, 1800);
    });
  }

  /* IMPRESSUM-MODAL */
  const legalModal = document.getElementById('legalModal');
  const legalModalTitle = document.getElementById('legalModalTitle');
  const legalModalContent = document.getElementById('legalModalContent');
  const closeLegalModalBtn = document.getElementById('closeLegalModal');
  const legalButtons = document.querySelectorAll('.legal-btn');

  const legalTexts = {
    IMPRESSUM: `
      <p>Angaben gemäß § 5 DDG</p>
      <p>
        <strong>Jakob Gastell</strong><br />
        Mediengestalter Digital &amp; Print<br />
        Am Graben 12a<br />
        81735 München<br />
        Deutschland
      </p>
      <p>
        <strong>Kontakt</strong><br />
        E-Mail: <a href="mailto:jakobgastell@gmail.com">jakobgastell@gmail.com</a><br />
        Webseite: <a href="https://jakobgastell.github.io" target="_blank" rel="noopener noreferrer">jakobgastell.de</a>
      </p>
      <p>
        <strong>Inhaltlich verantwortlich gemäß § 18 Abs. 2 MStV:</strong><br />
        Jakob Gastell, Am Graben 12a, 81735 München
      </p>
    `,
  };

  legalButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobileMenu();
      if (!legalModal) return;
      const type = btn.dataset.legal || 'IMPRESSUM';
      if (legalModalTitle) legalModalTitle.textContent = type;
      if (legalModalContent) legalModalContent.innerHTML = legalTexts[type] || legalTexts.IMPRESSUM;
      legalModal.classList.add('open');
      legalModal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLegalModal() {
    if (!legalModal) return;
    legalModal.classList.remove('open');
    legalModal.setAttribute('aria-hidden', 'true');
  }

  if (closeLegalModalBtn) closeLegalModalBtn.addEventListener('click', closeLegalModal);
  if (legalModal) {
    legalModal.addEventListener('click', (event) => {
      if (event.target === legalModal) closeLegalModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMobileMenu();
      closeContactModal();
      closeLegalModal();
    }
  });
});
