(() => {
  /* =========================================
     1. Preloader & Entrance Trigger
     ========================================= */
  const preloader = document.getElementById('preloader');
  const MIN_DISPLAY_MS = 1650;
  const startTime = performance.now();

  const triggerHeroEntrance = () => {
    document.body.classList.add('is-revealed');
  };

  if (preloader) {
    const revealSite = () => {
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);

      window.setTimeout(() => {
        preloader.classList.add('is-done');
        triggerHeroEntrance();

        let cleanedUp = false;
        const finishPreloader = () => {
          if (cleanedUp) return;
          cleanedUp = true;
          document.body.classList.remove('is-loading');
          preloader.remove();
        };

        const onTransitionEnd = (event) => {
          if (event.target === preloader && event.propertyName === 'transform') {
            preloader.removeEventListener('transitionend', onTransitionEnd);
            finishPreloader();
          }
        };

        preloader.addEventListener('transitionend', onTransitionEnd);
        window.setTimeout(finishPreloader, 1000);
      }, remaining);
    };

    if (document.readyState === 'complete') {
      revealSite();
    } else {
      window.addEventListener('load', revealSite, { once: true });
    }
  } else {
    document.body.classList.remove('is-loading');
    triggerHeroEntrance();
  }

  /* =========================================
     2. Custom Desktop Cursor
     ========================================= */
  const cursor = document.getElementById('customCursor');
  const cursorLabel = document.getElementById('cursorLabel');

  if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const dot = cursor.querySelector('.cursor-dot');
    const ring = cursor.querySelector('.cursor-ring');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (dot) dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      },
      { passive: true }
    );

    const renderCursor = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ring) ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    document.querySelectorAll('[data-cursor]').forEach((target) => {
      target.addEventListener('mouseenter', () => {
        const label = target.getAttribute('data-cursor') || '';
        if (!label) return;
        cursor.classList.add('is-hovering');
        if (cursorLabel) cursorLabel.textContent = label;
      });

      target.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-hovering');
        if (cursorLabel) cursorLabel.textContent = '';
      });
    });
  }

  /* =========================================
     3. Sticky Header & Mobile Drawer
     ========================================= */
  const siteHeader = document.getElementById('siteHeader');
  const handleScroll = () => {
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const setDrawerState = (isOpen) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileDrawer.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      setDrawerState(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerState(false);
      }
    });
  }

  /* =========================================
     4. Bilingual Dictionary (EN / ES)
     ========================================= */
  const translations = {
    en: {
      'nav.shop': 'The Shop',
      'nav.inside': 'Inside',
      'nav.services': 'Services',
      'nav.work': 'Our Work',
      'nav.faq': 'FAQ',
      'nav.book': 'BOOK CHAIR',
      'hero.eyebrow': 'FORT MYERS, FL &nbsp;&bull;&nbsp; EST. 2010',
      'hero.title': 'Sharp fades &amp; classic cuts, crafted in Fort Myers.',
      'hero.sub':
        'Over 16 years on Cleveland Avenue. Precision fades, beard work, and kid-friendly cutsâ€”open seven days a week.',
      'hero.book': 'BOOK YOUR CHAIR',
      'hero.services': 'Explore Services &rarr;',
      'meta.hours': 'MONâ€“SAT 9AMâ€“7PM &nbsp;&bull;&nbsp; SUN 9AMâ€“3PM',
      'meta.status': 'SE HABLA ESPAÃ‘OL &nbsp;&bull;&nbsp; WALK-INS WELCOME',

      'shop.secEyebrow': 'FORT MYERS &bull; EST. 2010',
      'shop.secTitle': 'The Shop',
      'shop.coverLabel': 'THE SHOP',
      'shop.eyebrow': 'FORT MYERS &bull; EST. 2010',
      'shop.title': 'Sixteen years on Cleveland Ave.',
      'shop.copy':
        'Serving Fort Myers and Lee County across from Edison Mall since 2010. Newly renovated in matte black and redâ€”open 7 days a week for SQUIRE appointments and walk-ins.',
      'shop.cta': 'BOOK YOUR CHAIR',

      'reel.eyebrow': 'GALLERY',
      'reel.title': 'Inside the shop.',
      'reel.hint': 'SCROLL, SWIPE OR DRAG',
      'reel.prev': 'PREV',
      'reel.next': 'NEXT',

      'srv.eyebrow': 'SERVICES',
      'srv.title': 'Cuts &amp; grooming.',
      'srv.tabAll': 'ALL',
      'srv.tabFades': 'FADES &amp; CUTS',
      'srv.tabDesign': 'BEARD &amp; DESIGN',
      'srv.tabKids': 'KIDS',
      'srv.min30': '30 MIN',
      'srv.min45': '45 MIN',
      'srv.s1Name': 'Kids Cut (Ages 2â€“12)',
      'srv.s1Desc': 'Clean clipper or scissor cut tailored for kids ages 2 to 12 in a patient, family-friendly chair.',
      'srv.s2Name': 'Blowout / Taper',
      'srv.s2Desc': 'Crisp temple and neckline taper blended into a clean, natural blowout finish.',
      'srv.s3Name': 'Blowout with Eyebrows',
      'srv.s3Desc': 'Full blowout taper paired with clean, natural-looking razor eyebrow shaping.',
      'srv.s4Name': 'Skin Fade with Eyebrows',
      'srv.s4Desc': 'Zero-gap skin fade with smooth gradient transitions, finished with razor eyebrow detailing.',
      'srv.s5Name': 'Skin Fade with Scissors Cut',
      'srv.s5Desc': 'Tight skin fade on the sides balanced with textured scissor work and styling on top.',
      'srv.s6Name': 'Adult Cut with Design',
      'srv.s6Desc': 'Precision fade or cut customized with sharp razor line art, swirls, or freestyle designs.',
      'srv.s7Name': 'Skin Fade, Beard &amp; Eyebrows',
      'srv.s7Desc': 'Complete grooming session combining a zero-gap skin fade, beard sculpt and lineup, and eyebrows.',
      'srv.footnote': 'ALSO AVAILABLE IN-CHAIR: BEARD LINEUPS &bull; SENIOR CUTS &bull; CUSTOM COLOR &mdash; WALK-INS WELCOME',

      'work.eyebrow': 'OUR WORK',
      'work.title': 'Fresh cuts, off the chair.',
      'work.hint': 'TAP OR SWIPE HORIZONTALLY',
      'work.tabAll': 'ALL',
      'work.tabFades': 'FADES',
      'work.tabBeards': 'BEARDS',
      'work.tabDesigns': 'DESIGNS',
      'work.tabKids': 'KIDS',

      'faq.eyebrow': 'FAQ',
      'faq.q1': 'Do I need an appointment, or do you take walk-ins?',
      'faq.a1':
        'Both. Walk-ins are welcome seven days a week, though booking ahead on SQUIRE locks in your preferred barber and time slotâ€”especially on Fridays and Saturdays.',
      'faq.cta1': 'Book on SQUIRE &nearr;',
      'faq.q2': 'Where are you located and what are your hours?',
      'faq.a2':
        'Weâ€™re at 4020 Cleveland Ave in Fort Myers, directly across from Edison Mall with parking right out front. Open Mondayâ€“Saturday 9 AM to 7 PM, and Sunday 9 AM to 3 PM.',
      'faq.cta2': 'Open in Google Maps &nearr;',
      'faq.q3': 'Do you cut kidsâ€™ hair, and what ages do you take?',
      'faq.a3':
        'Yesâ€”kids cuts ($25, 30 min) are for ages 2 to 12. Our barbers are patient with first-time cuts, clean tapers, and custom designs in a relaxed, family-friendly chair.',
      'faq.cta3': 'View Service Menu &uarr;',
      'faq.q4': 'Should I bring a reference photo for razor designs?',
      'faq.a4':
        'Photos are always welcome, or your barber can freehand swirls, lightning lines, or geometric patterns. Adult cuts with custom designs take 45 minutes ($40â€“$50) depending on detail.',
      'faq.cta4': 'Browse Cut Deck &uarr;',
      'faq.q5': 'What payment methods do you accept?',
      'faq.a5':
        'We accept cash and major cards in-shop, and you can also pay or add gratuity seamlessly through your SQUIRE reservation.',
      'faq.cta5': 'Reserve a Chair &nearr;',
      'faq.q6': 'Â¿Se habla espaÃ±ol en la barberÃ­a?',
      'faq.a6':
        'SÃ­, claro. Our team is bilingual in English and Spanishâ€”whether you call ahead, book on SQUIRE, or walk right in.',
      'faq.cta6': 'Call (239) 274-0362 &rarr;',

      'ftr.eyebrow': 'VISIT US',
      'ftr.title': 'Visit our Fort Myers barbershop.',
      'ftr.lead':
        'Open 7 days a week at 4020 Cleveland Ave, Fort Myers. Se habla espaÃ±ol. Appointments recommended, walk-ins welcome.',
      'ftr.areas':
        'PROUDLY SERVING FORT MYERS &bull; CAPE CORAL &bull; LEHIGH ACRES &bull; NORTH FORT MYERS &bull; LEE COUNTY',
      'ftr.mon': 'Monday',
      'ftr.tue': 'Tuesday',
      'ftr.wed': 'Wednesday',
      'ftr.thu': 'Thursday',
      'ftr.fri': 'Friday',
      'ftr.sat': 'Saturday',
      'ftr.sun': 'Sunday',
      'ftr.today': 'TODAY',
      'ftr.landmark': 'ACROSS FROM EDISON MALL',
      'ftr.directions': 'Get Directions &nearr;',
      'ftr.colContact': 'CONTACT &amp; SOCIAL',
      'ftr.colExplore': 'EXPLORE',
      'ftr.colChair': 'CHAIR &amp; CAREERS',
      'ftr.langSwitch': 'En espaÃ±ol',
      'ftr.review': 'Leave a Google Review &nearr;',
      'ftr.hiringText': 'Now hiring â€” barbers welcome to inquire.',
      'ftr.joinTeam': 'Join Our Team &rarr;',
      'ftr.copyright': '&copy; 2026 Boomz Barbershop. Fort Myers, Florida.'
    },
    es: {
      'nav.shop': 'La BarberÃ­a',
      'nav.inside': 'Por Dentro',
      'nav.services': 'Servicios',
      'nav.work': 'Nuestro Trabajo',
      'nav.faq': 'Preguntas',
      'nav.book': 'RESERVAR',
      'hero.eyebrow': 'FORT MYERS, FL &nbsp;&bull;&nbsp; DESDE 2010',
      'hero.title': 'Degradados limpios y cortes clÃ¡sicos, en Fort Myers.',
      'hero.sub':
        'MÃ¡s de 16 aÃ±os en Cleveland Avenue. Degradados, arreglo de barba y cortes para niÃ±osâ€”abierto los siete dÃ­as.',
      'hero.book': 'RESERVA TU SILLA',
      'hero.services': 'Ver Servicios &rarr;',
      'meta.hours': 'LUNâ€“SÃB 9AMâ€“7PM &nbsp;&bull;&nbsp; DOM 9AMâ€“3PM',
      'meta.status': 'SE HABLA ESPAÃ‘OL &nbsp;&bull;&nbsp; SIN CITA BIENVENIDOS',

      'shop.secEyebrow': 'FORT MYERS &bull; DESDE 2010',
      'shop.secTitle': 'La BarberÃ­a',
      'shop.coverLabel': 'LA BARBERÃA',
      'shop.eyebrow': 'FORT MYERS &bull; DESDE 2010',
      'shop.title': 'DiecisÃ©is aÃ±os en Cleveland Ave.',
      'shop.copy':
        'Sirviendo a Fort Myers y el condado de Lee frente a Edison Mall desde 2010. ReciÃ©n renovada en negro y rojoâ€”abierta los 7 dÃ­as con cita en SQUIRE o sin cita.',
      'shop.cta': 'RESERVA TU SILLA',

      'reel.eyebrow': 'GALERÃA',
      'reel.title': 'Dentro de la barberÃ­a.',
      'reel.hint': 'DESPLAZA, DESLIZA O ARRASTRA',
      'reel.prev': 'ANTERIOR',
      'reel.next': 'SIGUIENTE',

      'srv.eyebrow': 'SERVICIOS',
      'srv.title': 'Cortes y estilo.',
      'srv.tabAll': 'TODOS',
      'srv.tabFades': 'DEGRADADOS Y CORTES',
      'srv.tabDesign': 'BARBA Y DISEÃ‘O',
      'srv.tabKids': 'NIÃ‘OS',
      'srv.min30': '30 MIN',
      'srv.min45': '45 MIN',
      'srv.s1Name': 'Corte de NiÃ±o (2â€“12 AÃ±os)',
      'srv.s1Desc': 'Corte limpio a mÃ¡quina o tijera para niÃ±os de 2 a 12 aÃ±os en un ambiente familiar.',
      'srv.s2Name': 'Blowout / Taper',
      'srv.s2Desc': 'Desvanecido limpio en patillas y nuca con acabado natural.',
      'srv.s3Name': 'Blowout con Cejas',
      'srv.s3Desc': 'Blowout completo combinado con perfilado natural de cejas a navaja.',
      'srv.s4Name': 'Skin Fade con Cejas',
      'srv.s4Desc': 'Degradado a piel con transiciÃ³n suave, terminado con arreglo de cejas.',
      'srv.s5Name': 'Skin Fade con Corte a Tijera',
      'srv.s5Desc': 'Degradado a piel en los lados equilibrado con corte y textura a tijera arriba.',
      'srv.s6Name': 'Corte de Adulto con DiseÃ±o',
      'srv.s6Desc': 'Degradado o corte personalizado con lÃ­neas, remolinos o diseÃ±os a navaja.',
      'srv.s7Name': 'Skin Fade, Barba y Cejas',
      'srv.s7Desc': 'SesiÃ³n completa con degradado a piel, perfilado de barba y arreglo de cejas.',
      'srv.footnote': 'TAMBIÃ‰N EN SILLA: ARREGLO DE BARBA &bull; CORTE PARA MAYORES &bull; TINTE &mdash; SIN CITA BIENVENIDOS',

      'work.eyebrow': 'NUESTRO TRABAJO',
      'work.title': 'Cortes frescos, reciÃ©n hechos.',
      'work.hint': 'TOCA O DESLIZA HORIZONTALMENTE',
      'work.tabAll': 'TODOS',
      'work.tabFades': 'DEGRADADOS',
      'work.tabBeards': 'BARBAS',
      'work.tabDesigns': 'DISEÃ‘OS',
      'work.tabKids': 'NIÃ‘OS',

      'faq.eyebrow': 'PREGUNTAS',
      'faq.q1': 'Â¿Necesito cita o aceptan clientes sin cita?',
      'faq.a1':
        'Ambos. Atendemos sin cita los siete dÃ­as de la semana, aunque reservar en SQUIRE asegura tu barbero y horarioâ€”especialmente viernes y sÃ¡bados.',
      'faq.cta1': 'Reservar en SQUIRE &nearr;',
      'faq.q2': 'Â¿DÃ³nde estÃ¡n ubicados y cuÃ¡l es su horario?',
      'faq.a2':
        'Estamos en 4020 Cleveland Ave en Fort Myers, frente a Edison Mall con estacionamiento enfrente. Lunes a sÃ¡bado de 9 AM a 7 PM, y domingo de 9 AM a 3 PM.',
      'faq.cta2': 'Abrir en Google Maps &nearr;',
      'faq.q3': 'Â¿Cortan cabello a niÃ±os y desde quÃ© edad?',
      'faq.a3':
        'SÃ­â€”el corte de niÃ±o ($25, 30 min) es de 2 a 12 aÃ±os. Nuestros barberos tienen paciencia para primeros cortes, tapers y diseÃ±os en un ambiente familiar.',
      'faq.cta3': 'Ver MenÃº de Servicios &uarr;',
      'faq.q4': 'Â¿Debo llevar una foto de referencia para diseÃ±os a navaja?',
      'faq.a4':
        'Las fotos ayudan, o tu barbero puede crear remolinos, rayos o lÃ­neas a mano alzada. Los cortes con diseÃ±o toman 45 minutos ($40â€“$50) segÃºn el detalle.',
      'faq.cta4': 'Ver Cortes Recientes &uarr;',
      'faq.q5': 'Â¿QuÃ© mÃ©todos de pago aceptan?',
      'faq.a5':
        'Aceptamos efectivo y tarjetas principales en la barberÃ­a, y tambiÃ©n puedes pagar o dejar propina directamente desde tu reserva en SQUIRE.',
      'faq.cta5': 'Reservar Silla &nearr;',
      'faq.q6': 'Â¿Se habla espaÃ±ol en la barberÃ­a?',
      'faq.a6':
        'SÃ­, claro. Nuestro equipo es bilingÃ¼e en inglÃ©s y espaÃ±olâ€”ya sea que llames, reserves en SQUIRE o llegues sin cita.',
      'faq.cta6': 'Llamar (239) 274-0362 &rarr;',

      'ftr.eyebrow': 'VISÃTANOS',
      'ftr.title': 'Visita nuestra barberÃ­a en Fort Myers.',
      'ftr.lead':
        'Abierto los 7 dÃ­as de la semana en 4020 Cleveland Ave, Fort Myers. Se habla espaÃ±ol. Se recomiendan citas, sin cita bienvenidos.',
      'ftr.areas':
        'SIRVIENDO CON ORGULLO A FORT MYERS &bull; CAPE CORAL &bull; LEHIGH ACRES &bull; NORTH FORT MYERS &bull; CONDADO DE LEE',
      'ftr.mon': 'Lunes',
      'ftr.tue': 'Martes',
      'ftr.wed': 'MiÃ©rcoles',
      'ftr.thu': 'Jueves',
      'ftr.fri': 'Viernes',
      'ftr.sat': 'SÃ¡bado',
      'ftr.sun': 'Domingo',
      'ftr.today': 'HOY',
      'ftr.landmark': 'FRENTE A EDISON MALL',
      'ftr.directions': 'CÃ³mo Llegar &nearr;',
      'ftr.colContact': 'CONTACTO Y REDES',
      'ftr.colExplore': 'EXPLORAR',
      'ftr.colChair': 'CITAS Y EMPLEO',
      'ftr.langSwitch': 'In English',
      'ftr.review': 'Dejar ReseÃ±a en Google &nearr;',
      'ftr.hiringText': 'Estamos contratando â€” barberos bienvenidos a preguntar.',
      'ftr.joinTeam': 'Ãšnete al Equipo &rarr;',
      'ftr.copyright': '&copy; 2026 Boomz Barbershop. Fort Myers, Florida.'
    }
  };

  const langButtons = document.querySelectorAll('.lang-btn');
  const i18nElements = document.querySelectorAll('[data-i18n]');

  const setLanguage = (lang) => {
    const dictionary = translations[lang];
    if (!dictionary) return;

    document.documentElement.lang = lang;
    i18nElements.forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dictionary[key]) el.innerHTML = dictionary[key];
    });

    langButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    window.dispatchEvent(new CustomEvent('boomz:langchange', { detail: lang }));
  };

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
  });

  /* =========================================
     5. Scroll Reveal Observer
     ========================================= */
  const revealTargets = document.querySelectorAll('.scroll-reveal');
  if ('IntersectionObserver' in window && revealTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-inview'));
  }

  /* =========================================
     6. Expandable Shop Card (#the-shop)
     ========================================= */
  const shopCard = document.getElementById('shopExpandCard');
  const shopCardClose = document.getElementById('shopCardClose');

  if (shopCard) {
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const setCardExpanded = (expanded) => {
      shopCard.classList.toggle('is-expanded', expanded);
      shopCard.setAttribute('aria-expanded', String(expanded));
      shopCard.setAttribute('data-cursor', expanded ? '' : 'EXPLORE');
    };

    shopCard.addEventListener('mouseenter', () => setCardExpanded(true));
    shopCard.addEventListener('mouseleave', () => setCardExpanded(false));

    shopCard.addEventListener('click', (event) => {
      if (event.target.closest('a') || event.target.closest('#shopCardClose')) return;
      if (isTouch || window.innerWidth <= 900) {
        setCardExpanded(!shopCard.classList.contains('is-expanded'));
      }
    });

    if (shopCardClose) {
      shopCardClose.addEventListener('click', (event) => {
        event.stopPropagation();
        setCardExpanded(false);
      });
    }
  }

  /* =========================================
     7. Circular Photo Reel with Drag + Horizontal Scroll (#look-inside)
     ========================================= */
  const reelViewport = document.getElementById('shopReelViewport');
  const reelSlides = Array.from(document.querySelectorAll('.reel-slide'));
  const reelPrevBtn = document.getElementById('reelPrevBtn');
  const reelNextBtn = document.getElementById('reelNextBtn');
  const reelCurrentNum = document.getElementById('reelCurrentNum');
  const reelTotalNum = document.getElementById('reelTotalNum');
  const reelSlideTitle = document.getElementById('reelSlideTitle');
  const reelSlideMeta = document.getElementById('reelSlideMeta');

  if (reelViewport && reelSlides.length) {
    const slideData = [
      { en: { title: 'The Renovated Floor', meta: '4020 Cleveland Ave â€¢ 2024 Remodel' }, es: { title: 'El SalÃ³n Renovado', meta: '4020 Cleveland Ave â€¢ RemodelaciÃ³n 2024' } },
      { en: { title: 'Coffered Ceiling & LED Stations', meta: 'Matte-black architecture & mirror lighting' }, es: { title: 'Techo Artesonado y Estaciones LED', meta: 'Arquitectura en negro mate e iluminaciÃ³n LED' } },
      { en: { title: 'Main Cutting Aisle', meta: 'Ribbed black leather chairs & polished floor' }, es: { title: 'Pasillo Principal de Corte', meta: 'Sillas de cuero negro y piso pulido' } },
      { en: { title: 'Boomz After Dark', meta: 'Illuminated sign on Cleveland Avenue' }, es: { title: 'Boomz de Noche', meta: 'Letrero iluminado en Cleveland Avenue' } },
      { en: { title: 'Cleveland Avenue Marquee', meta: 'Across from Edison Mall in Fort Myers, FL' }, es: { title: 'Fachada en Cleveland Avenue', meta: 'Frente a Edison Mall en Fort Myers, FL' } },
      { en: { title: 'Open Seven Days a Week', meta: 'Walk-ins welcome â€¢ Se habla espaÃ±ol' }, es: { title: 'Abierto los Siete DÃ­as', meta: 'Sin cita bienvenidos â€¢ Se habla espaÃ±ol' } },
      { en: { title: 'Full Chair Lineup', meta: 'Serving Fort Myers, Cape Coral & Lee County' }, es: { title: 'Todas las Sillas Activas', meta: 'Atendiendo Fort Myers, Cape Coral y Lee County' } },
      { en: { title: 'Classic Shop Floor', meta: 'Original interior layout' }, es: { title: 'SalÃ³n ClÃ¡sico', meta: 'DiseÃ±o interior original' } },
      { en: { title: 'Where It Started â€” Est. 2010', meta: 'Over 16 years in Southwest Florida' }, es: { title: 'Donde Todo ComenzÃ³ â€” Desde 2010', meta: 'MÃ¡s de 16 aÃ±os en el suroeste de Florida' } }
    ];

    const total = reelSlides.length;
    if (reelTotalNum) reelTotalNum.textContent = String(total).padStart(2, '0');

    let currentPos = 0;
    let targetPos = 0;
    let lastActiveIdx = -1;
    let isDragging = false;
    let dragMoved = false;
    let startX = 0;
    let dragStartPos = 0;
    let wheelLock = 0;

    const wrapOffset = (offset, len) => {
      let wrapped = ((offset % len) + len) % len;
      if (wrapped > len / 2) wrapped -= len;
      return wrapped;
    };

    const updateCaption = (activeIdx) => {
      const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
      const entry = slideData[activeIdx]?.[lang];
      if (!entry) return;
      if (reelCurrentNum) reelCurrentNum.textContent = String(activeIdx + 1).padStart(2, '0');
      if (reelSlideTitle) reelSlideTitle.textContent = entry.title;
      if (reelSlideMeta) reelSlideMeta.textContent = entry.meta;
    };

    const stepTo = (delta) => {
      targetPos = Math.round(targetPos) + delta;
    };

    const renderReel = () => {
      currentPos += (targetPos - currentPos) * 0.13;
      const isMobile = window.innerWidth <= 760;
      const cardSpacing = isMobile ? 255 : 375;
      const arcRadius = isMobile ? 640 : 1020;

      const activeIdx = (((Math.round(targetPos) % total) + total) % total);
      if (activeIdx !== lastActiveIdx) {
        lastActiveIdx = activeIdx;
        updateCaption(activeIdx);
      }

      reelSlides.forEach((slide, index) => {
        const d = wrapOffset(index - currentPos, total);
        const absD = Math.abs(d);

        if (absD > 2.6) {
          slide.style.opacity = '0';
          slide.style.pointerEvents = 'none';
          slide.classList.remove('is-center');
          return;
        }

        const theta = (d * cardSpacing) / arcRadius;
        const x = Math.sin(theta) * arcRadius;
        const y = (1 - Math.cos(theta)) * arcRadius * 0.92;
        const rotateDeg = ((theta * 180) / Math.PI) * 0.65;
        const scale = Math.max(0.75, 1 - absD * 0.11);
        const opacity = Math.max(0, 1 - Math.pow(absD / 2.25, 1.55));
        const zIndex = Math.round(50 - absD * 10);

        slide.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) rotate(${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        slide.style.opacity = opacity.toFixed(3);
        slide.style.zIndex = String(zIndex);
        slide.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none';
        slide.classList.toggle('is-center', absD < 0.35);
      });

      requestAnimationFrame(renderReel);
    };
    requestAnimationFrame(renderReel);

    // Horizontal Trackpad / Wheel Scroll Support
    reelViewport.addEventListener(
      'wheel',
      (e) => {
        const absX = Math.abs(e.deltaX);
        const absY = Math.abs(e.deltaY);
        if (absX > 8 || (e.shiftKey && absY > 8)) {
          e.preventDefault();
          const now = performance.now();
          if (now - wheelLock < 260) return;
          wheelLock = now;
          const delta = absX >= absY ? e.deltaX : e.deltaY;
          stepTo(delta > 0 ? 1 : -1);
        }
      },
      { passive: false }
    );

    // Pointer / Touch Drag Support
    reelViewport.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isDragging = true;
      dragMoved = false;
      startX = e.clientX;
      dragStartPos = currentPos;
      reelViewport.classList.add('is-dragging');
      reelViewport.setPointerCapture(e.pointerId);
    });

    reelViewport.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) dragMoved = true;
      const stepPx = window.innerWidth <= 760 ? 240 : 340;
      targetPos = dragStartPos - dx / stepPx;
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      reelViewport.classList.remove('is-dragging');
      if (e && reelViewport.hasPointerCapture?.(e.pointerId)) {
        reelViewport.releasePointerCapture(e.pointerId);
      }
      const dx = e ? e.clientX - startX : 0;
      if (Math.abs(dx) > 36) {
        targetPos = Math.round(dragStartPos) + (dx < 0 ? 1 : -1);
      } else {
        targetPos = Math.round(targetPos);
      }
    };

    reelViewport.addEventListener('pointerup', endDrag);
    reelViewport.addEventListener('pointercancel', endDrag);

    reelSlides.forEach((slide, index) => {
      slide.addEventListener('click', () => {
        if (dragMoved) return;
        const d = wrapOffset(index - Math.round(targetPos), total);
        if (d !== 0) targetPos = Math.round(targetPos) + d;
      });
    });

    if (reelPrevBtn) reelPrevBtn.addEventListener('click', () => stepTo(-1));
    if (reelNextBtn) reelNextBtn.addEventListener('click', () => stepTo(1));

    reelViewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepTo(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepTo(1); }
    });

    window.addEventListener('boomz:langchange', () => {
      if (lastActiveIdx >= 0) updateCaption(lastActiveIdx);
    });
  }

  /* =========================================
     8. Service Menu (#services â€” No Individual Book Button)
     ========================================= */
  const srvTabs = Array.from(document.querySelectorAll('.srv-tab'));
  const srvIndicator = document.getElementById('srvTabIndicator');
  const srvRows = Array.from(document.querySelectorAll('.srv-row'));

  if (srvTabs.length && srvRows.length) {
    const moveTabIndicator = (activeTab) => {
      if (!srvIndicator || !activeTab) return;
      srvIndicator.style.width = `${activeTab.offsetWidth}px`;
      srvIndicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
    };

    srvTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const category = tab.dataset.filter || 'all';
        srvTabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        moveTabIndicator(tab);

        let visibleCount = 0;
        srvRows.forEach((row) => {
          const matches = category === 'all' || row.dataset.category === category;
          row.classList.toggle('is-hidden', !matches);
          row.classList.remove('is-open');
          row.setAttribute('aria-expanded', 'false');
          if (matches) {
            visibleCount += 1;
            const numEl = row.querySelector('.srv-num');
            if (numEl) numEl.textContent = String(visibleCount).padStart(2, '0');
          }
        });
      });
    });

    srvRows.forEach((row) => {
      const trigger = row.querySelector('.srv-main');
      if (!trigger) return;
      const toggleRow = () => {
        const willOpen = !row.classList.contains('is-open');
        srvRows.forEach((r) => {
          r.classList.remove('is-open');
          r.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          row.classList.add('is-open');
          row.setAttribute('aria-expanded', 'true');
        }
      };
      trigger.addEventListener('click', toggleRow);
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleRow(); }
      });
    });

    const syncSrvTab = () => {
      const current = srvTabs.find((t) => t.classList.contains('is-active'));
      if (current) moveTabIndicator(current);
    };
    window.addEventListener('resize', syncSrvTab);
    window.addEventListener('boomz:langchange', () => requestAnimationFrame(syncSrvTab));
    document.fonts?.ready?.then(syncSrvTab);
    requestAnimationFrame(syncSrvTab);
  }

  /* =========================================
     9. Brooklyn-Style Stacked Card Deck (#our-work)
     ========================================= */
  const cutDeckEl = document.getElementById('cutDeck');
  const workTabs = Array.from(document.querySelectorAll('.work-tab'));
  const workTabIndicator = document.getElementById('workTabIndicator');
  const deckPrevBtn = document.getElementById('deckPrevBtn');
  const deckNextBtn = document.getElementById('deckNextBtn');
  const deckCurrentNum = document.getElementById('deckCurrentNum');
  const deckTotalNum = document.getElementById('deckTotalNum');
  const deckIndexStrip = document.getElementById('deckIndexStrip');

  if (cutDeckEl) {
    const allCuts = [
      { id: 1, src: 'assets/cuts/cut-01.jpg', en: 'High-Top Fade', es: 'High-Top Fade', tagEn: 'FADE', tagEs: 'DEGRADADO', tags: ['fades'] },
      { id: 2, src: 'assets/cuts/cut-02.jpg', en: 'Swirl Design', es: 'DiseÃ±o Remolino', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs', 'kids'] },
      { id: 3, src: 'assets/cuts/cut-03.jpg', en: 'Skin Fade + Beard', es: 'Skin Fade + Barba', tagEn: 'BEARD', tagEs: 'BARBA', tags: ['beards', 'fades'] },
      { id: 4, src: 'assets/cuts/cut-04.jpg', en: 'Swirl Design', es: 'DiseÃ±o Remolino', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs', 'kids'] },
      { id: 5, src: 'assets/cuts/cut-05.jpg', en: 'Classic Taper + Full Beard', es: 'Taper ClÃ¡sico + Barba', tagEn: 'BEARD', tagEs: 'BARBA', tags: ['beards'] },
      { id: 6, src: 'assets/cuts/cut-06.jpg', en: 'Freestyle Design', es: 'DiseÃ±o Freestyle', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs', 'kids'] },
      { id: 7, src: 'assets/cuts/cut-07.jpg', en: 'Kids Cut', es: 'Corte de NiÃ±o', tagEn: 'KIDS', tagEs: 'NIÃ‘OS', tags: ['kids'] },
      { id: 8, src: 'assets/cuts/cut-08.jpg', en: 'Spiral Design', es: 'DiseÃ±o Espiral', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs'] },
      { id: 9, src: 'assets/cuts/cut-09.jpg', en: 'Textured Quiff', es: 'Quiff Texturizado', tagEn: 'FADE', tagEs: 'DEGRADADO', tags: ['fades'] },
      { id: 10, src: 'assets/cuts/cut-10.jpg', en: 'Lightning Design', es: 'DiseÃ±o Rayo', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs'] },
      { id: 11, src: 'assets/cuts/cut-11.jpg', en: 'Waves', es: 'Waves', tagEn: 'FADE', tagEs: 'DEGRADADO', tags: ['fades'] },
      { id: 12, src: 'assets/cuts/cut-12.jpg', en: 'Sunflower Design', es: 'DiseÃ±o Girasol', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs'] },
      { id: 13, src: 'assets/cuts/cut-13.jpg', en: 'Retro Kids Cut', es: 'Corte Retro NiÃ±o', tagEn: 'KIDS', tagEs: 'NIÃ‘OS', tags: ['kids'] },
      { id: 14, src: 'assets/cuts/cut-14.jpg', en: 'Slick Back + Beard', es: 'Slick Back + Barba', tagEn: 'BEARD', tagEs: 'BARBA', tags: ['beards'] },
      { id: 15, src: 'assets/cuts/cut-15.jpg', en: 'Freestyle Design', es: 'DiseÃ±o Freestyle', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs'] },
      { id: 16, src: 'assets/cuts/cut-16.jpg', en: 'Arcs & Dots', es: 'Arcos y Puntos', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs'] },
      { id: 17, src: 'assets/cuts/cut-17.jpg', en: 'Braids + Taper', es: 'Trenzas + Taper', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs'] },
      { id: 18, src: 'assets/cuts/cut-18.jpg', en: 'Beard + Lineup', es: 'Barba + Contorno', tagEn: 'BEARD', tagEs: 'BARBA', tags: ['beards'] },
      { id: 19, src: 'assets/cuts/cut-19.jpg', en: 'Kids Design', es: 'DiseÃ±o para NiÃ±o', tagEn: 'KIDS', tagEs: 'NIÃ‘OS', tags: ['kids', 'designs'] },
      { id: 20, src: 'assets/cuts/cut-20.jpg', en: 'Lightning Design', es: 'DiseÃ±o Rayo', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs', 'kids'] },
      { id: 21, src: 'assets/cuts/cut-21.jpg', en: 'Curly Crop + Fade', es: 'Crop Rizado + Fade', tagEn: 'FADE', tagEs: 'DEGRADADO', tags: ['fades'] },
      { id: 22, src: 'assets/cuts/cut-22.jpg', en: 'Monster Design', es: 'DiseÃ±o Monster', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs'] },
      { id: 23, src: 'assets/cuts/cut-23.jpg', en: 'Leaf Design', es: 'DiseÃ±o Hoja', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs'] },
      { id: 24, src: 'assets/cuts/cut-24.jpg', en: 'Beard Sculpt', es: 'Perfilado de Barba', tagEn: 'BEARD', tagEs: 'BARBA', tags: ['beards'] },
      { id: 25, src: 'assets/cuts/cut-25.jpg', en: 'Wavy Fade + Beard', es: 'Fade Ondulado + Barba', tagEn: 'BEARD', tagEs: 'BARBA', tags: ['beards', 'fades'] },
      { id: 26, src: 'assets/cuts/cut-26.jpg', en: 'Script Design', es: 'DiseÃ±o Letras', tagEn: 'DESIGN', tagEs: 'DISEÃ‘O', tags: ['designs'] },
      { id: 27, src: 'assets/cuts/cut-27.jpg', en: 'Curly Top Fade', es: 'Fade Parte Alta Rizada', tagEn: 'FADE', tagEs: 'DEGRADADO', tags: ['fades'] }
    ];

    // Left-fanned stack poses matching the reference video
    const stackPoses = [
      { x: 0, y: 0, rot: 0, scale: 1, opacity: 1, z: 10 },
      { x: -14, y: -4, rot: -3.2, scale: 0.975, opacity: 0.92, z: 9 },
      { x: -26, y: -7, rot: -6, scale: 0.95, opacity: 0.72, z: 8 },
      { x: -34, y: -9, rot: -8, scale: 0.925, opacity: 0.4, z: 7 }
    ];

    let activeDeck = [];
    let isAnimating = false;
    let deckWheelLock = 0;

    const renderIndexStrip = () => {
      if (!deckIndexStrip || !activeDeck.length) return;
      const activeOrder = activeDeck[0].deckOrder;
      deckIndexStrip.innerHTML = '';

      for (let i = 1; i <= activeDeck.length; i += 1) {
        const tick = document.createElement('button');
        tick.type = 'button';
        tick.className = `deck-tick${i === activeOrder ? ' is-active' : ''}`;
        tick.textContent = String(i).padStart(2, '0');
        tick.addEventListener('click', () => jumpToOrder(i));
        deckIndexStrip.appendChild(tick);
      }
    };

    const updateDeckCounter = () => {
      if (!activeDeck.length) return;
      if (deckCurrentNum) deckCurrentNum.textContent = String(activeDeck[0].deckOrder).padStart(2, '0');
      if (deckTotalNum) deckTotalNum.textContent = String(activeDeck.length).padStart(2, '0');
      renderIndexStrip();
    };

    const applyPose = (card, stackIdx) => {
      card.dataset.stack = String(stackIdx);
      if (stackIdx < stackPoses.length) {
        const p = stackPoses[stackIdx];
        card.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.rot}deg) scale(${p.scale})`;
        card.style.opacity = String(p.opacity);
        card.style.zIndex = String(p.z);
        card.style.pointerEvents = stackIdx === 0 ? 'auto' : 'none';
      } else {
        card.style.transform = 'translate3d(-36px, -10px, 0) rotate(-8deg) scale(0.9)';
        card.style.opacity = '0';
        card.style.zIndex = '1';
        card.style.pointerEvents = 'none';
      }
    };

    const bindTopCardDrag = (card) => {
      let dragging = false;
      let startX = 0;
      let dx = 0;

      card.addEventListener('pointerdown', (e) => {
        if (isAnimating || (e.button !== 0 && e.pointerType === 'mouse')) return;
        dragging = true;
        startX = e.clientX;
        dx = 0;
        card.classList.add('is-dragging');
        card.setPointerCapture(e.pointerId);
      });

      card.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        dx = e.clientX - startX;
        const rot = dx * 0.035;
        card.style.transform = `translate3d(${dx}px, 0, 0) rotate(${rot.toFixed(2)}deg)`;
      });

      const finishDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        card.classList.remove('is-dragging');
        if (card.hasPointerCapture?.(e.pointerId)) card.releasePointerCapture(e.pointerId);

        if (Math.abs(dx) > 65) {
          cycleForward(dx > 0 ? 1 : -1);
        } else if (Math.abs(dx) < 6) {
          // Tapping the front card advances cleanly like in the video
          cycleForward(-1);
        } else {
          applyPose(card, 0);
        }
      };

      card.addEventListener('pointerup', finishDrag);
      card.addEventListener('pointercancel', finishDrag);
    };

    const renderDeck = () => {
      const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
      cutDeckEl.innerHTML = '';

      activeDeck.forEach((item, idx) => {
        const card = document.createElement('article');
        card.className = 'deck-card';
        card.innerHTML = `
          <div class="deck-card-media">
            <img src="${item.src}" alt="${lang === 'es' ? item.es : item.en}" class="deck-card-img" draggable="false" loading="lazy" />
          </div>
          <div class="deck-card-bar">
            <span class="deck-card-title">${lang === 'es' ? item.es : item.en}</span>
            <span class="deck-card-tag">${lang === 'es' ? item.tagEs : item.tagEn}</span>
          </div>
        `;
        applyPose(card, idx);
        if (idx === 0) bindTopCardDrag(card);
        cutDeckEl.appendChild(card);
      });

      updateDeckCounter();
    };

    const cycleForward = (direction = -1) => {
      if (isAnimating || activeDeck.length < 2) return;
      isAnimating = true;

      const topCard = cutDeckEl.querySelector('.deck-card[data-stack="0"]');
      if (topCard) {
        topCard.style.transform = `translate3d(${direction * 390}px, 12px, 0) rotate(${direction * 14}deg) scale(0.96)`;
        topCard.style.opacity = '0';
      }

      window.setTimeout(() => {
        const first = activeDeck.shift();
        if (first) activeDeck.push(first);
        renderDeck();
        isAnimating = false;
      }, 260);
    };

    const cycleBackward = () => {
      if (isAnimating || activeDeck.length < 2) return;
      isAnimating = true;

      const last = activeDeck.pop();
      if (last) activeDeck.unshift(last);
      renderDeck();

      const newTop = cutDeckEl.querySelector('.deck-card[data-stack="0"]');
      if (newTop) {
        newTop.style.transition = 'none';
        newTop.style.transform = 'translate3d(360px, 12px, 0) rotate(12deg) scale(0.96)';
        newTop.style.opacity = '0';
        requestAnimationFrame(() => {
          newTop.style.transition = '';
          applyPose(newTop, 0);
        });
      }

      window.setTimeout(() => {
        isAnimating = false;
      }, 300);
    };

    const jumpToOrder = (targetOrder) => {
      if (isAnimating || !activeDeck.length) return;
      const idx = activeDeck.findIndex((item) => item.deckOrder === targetOrder);
      if (idx <= 0) return;
      const head = activeDeck.splice(0, idx);
      activeDeck.push(...head);
      renderDeck();
    };

    // Horizontal trackpad scroll on the deck
    cutDeckEl.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) > 10) {
          e.preventDefault();
          const now = performance.now();
          if (now - deckWheelLock < 300) return;
          deckWheelLock = now;
          if (e.deltaX > 0) cycleForward(-1);
          else cycleBackward();
        }
      },
      { passive: false }
    );

    const setDeckFilter = (filter) => {
      const filtered = filter === 'all' ? allCuts : allCuts.filter((cut) => cut.tags.includes(filter));
      activeDeck = filtered.map((item, i) => ({ ...item, deckOrder: i + 1 }));
      renderDeck();
    };

    const moveWorkIndicator = (activeTab) => {
      if (!workTabIndicator || !activeTab) return;
      workTabIndicator.style.width = `${activeTab.offsetWidth}px`;
      workTabIndicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
    };

    workTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        workTabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        moveWorkIndicator(tab);
        setDeckFilter(tab.dataset.filter || 'all');
      });
    });

    if (deckPrevBtn) deckPrevBtn.addEventListener('click', cycleBackward);
    if (deckNextBtn) deckNextBtn.addEventListener('click', () => cycleForward(-1));

    const syncWorkTab = () => {
      const current = workTabs.find((t) => t.classList.contains('is-active'));
      if (current) moveWorkIndicator(current);
    };
    window.addEventListener('resize', syncWorkTab);
    window.addEventListener('boomz:langchange', () => {
      renderDeck();
      requestAnimationFrame(syncWorkTab);
    });
    document.fonts?.ready?.then(syncWorkTab);

    setDeckFilter('all');
    requestAnimationFrame(syncWorkTab);
  }

  /* =========================================
     10. Centered FAQ Accordion & Magnetic Red Rail
     ========================================= */
  const faqLedger = document.getElementById('faqLedger');
  const faqRail = document.getElementById('faqMagneticRail');
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));

  if (faqLedger && faqItems.length) {
    const moveRailToItem = (item) => {
      if (!faqRail || !item) {
        if (faqRail) faqRail.classList.remove('is-visible');
        return;
      }
      faqRail.classList.add('is-visible');
      faqRail.style.height = `${item.offsetHeight}px`;
      faqRail.style.transform = `translateY(${item.offsetTop}px)`;
    };

    const syncRailToOpenItem = () => {
      const openItem = faqItems.find((el) => el.classList.contains('is-open'));
      moveRailToItem(openItem || null);
    };

    faqItems.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      item.addEventListener('mouseenter', () => moveRailToItem(item));

      trigger.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        faqItems.forEach((other) => {
          other.classList.remove('is-open');
          const btn = other.querySelector('.faq-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });

        if (willOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }

        requestAnimationFrame(() => moveRailToItem(willOpen ? item : null));
        window.setTimeout(syncRailToOpenItem, 320);
        window.setTimeout(syncRailToOpenItem, 480);
      });
    });

    faqLedger.addEventListener('mouseleave', syncRailToOpenItem);
    window.addEventListener('resize', syncRailToOpenItem);
    requestAnimationFrame(syncRailToOpenItem);
  }

  /* =========================================
     11. Footer Today Highlight & Language Trigger
     ========================================= */
  const hoursRows = Array.from(document.querySelectorAll('#footerHoursLedger .hours-row'));
  const footerLangBtn = document.getElementById('footerLangBtn');

  if (hoursRows.length) {
    try {
      const weekdayShort = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        weekday: 'short'
      }).format(new Date());
      const dayMap = { Sun: '0', Mon: '1', Tue: '2', Wed: '3', Thu: '4', Fri: '5', Sat: '6' };
      const todayIdx = dayMap[weekdayShort];
      hoursRows.forEach((row) => row.classList.toggle('is-today', row.dataset.day === todayIdx));
    } catch {
      // Leaves 7-day table clean if timezone API unavailable
    }
  }

  if (footerLangBtn) {
    footerLangBtn.addEventListener('click', () => {
      setLanguage(document.documentElement.lang === 'es' ? 'en' : 'es');
    });
  }
})();

