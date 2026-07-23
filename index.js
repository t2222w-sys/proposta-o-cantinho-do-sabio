/* ==========================================================================
   O CANTINHO DO SÁBIO - JS COMPORTAMENTO E INTERATIVIDADE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // 2. Active Link on Scroll (Scroll Spy)
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;
    const headerHeight = 90; // Approx height of header + offset
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - headerHeight;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });

  // 3. Accordion (Quem Somos / Sobre Nós)
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', function() {
      const item = this.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all accordion items
      document.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('active');
        el.querySelector('.accordion-body').style.maxHeight = null;
      });
      
      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        const body = item.querySelector('.accordion-body');
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });
  
  // Open the first accordion item by default
  const firstAccordion = document.querySelector('.accordion-item');
  if (firstAccordion) {
    firstAccordion.classList.add('active');
    const firstBody = firstAccordion.querySelector('.accordion-body');
    firstBody.style.maxHeight = firstBody.scrollHeight + "px";
  }

  // 4. Services Modals Data & Logic
  const servicesData = {
    'sala-de-estudo': {
      title: 'Sala de Estudo (1º, 2º e 3º Ciclos)',
      icon: `<svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M12 3L1 9l11 6l9-4.91V17h2V9L12 3m0 2.68L18.62 9L12 12.62L5.38 9L12 5.68M12 15a9.9 9.9 0 0 0-6 2.06V21h12v-3.94A9.9 9.9 0 0 0 12 15m-4 4v-1.12c1.15-.55 2.5-.88 4-.88s2.85.33 4 .88V19H8z" /></svg>`,
      content: `
        <p>A Sala de Estudo do <strong>O Cantinho do Sábio</strong> é desenhada para apoiar o aluno de forma diária e consistente, ajudando-o nas suas obrigações escolares e a criar hábitos saudáveis de aprendizagem.</p>
        <p><strong>A quem se destina:</strong></p>
        <ul>
          <li><strong>1.º Ciclo</strong> (do 1.º ao 4.º ano): Foco na consolidação da leitura, escrita, cálculo básico e autonomia escolar inicial.</li>
          <li><strong>2.º e 3.º Ciclos</strong> (do 5.º ao 9.º ano): Organização do estudo por disciplinas, acompanhamento nos trabalhos de casa (TPC) e preparação contínua de testes.</li>
        </ul>
        <p>Após um diagnóstico pedagógico inicial, organizamos uma estratégia individual com recurso a métodos e técnicas com sucesso garantido para aumentar o aproveitamento escolar de forma constante.</p>
      `,
      whatsappMsg: 'Olá! Gostaria de obter mais informações sobre as vagas para a Sala de Estudo.'
    },
    'explicacoes': {
      title: 'Explicações Individuais e em Grupo',
      icon: `<svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.07 19.58 10.48 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm-1-9h2v2h-2zm0 4h2v2h-2z" /></svg>`,
      content: `
        <p>Disponibilizamos explicações direcionadas para ultrapassar dificuldades específicas de aprendizagem ou para aprofundar conhecimentos e elevar a média escolar.</p>
        <p><strong>Destaques do serviço:</strong></p>
        <ul>
          <li><strong>Formato Flexível:</strong> Explicações individuais (para máxima atenção personalizada) ou em pequenos grupos homogéneos.</li>
          <li><strong>Preparação para Exames:</strong> Foco em exames nacionais, testes intermédios e provas de aferição.</li>
          <li><strong>Todas as Disciplinas:</strong> Acompanhamento por docentes experientes habilitados de acordo com o programa escolar.</li>
          <li><strong>Serviços Complementares:</strong> Apoio específico em áreas críticas diagnosticadas.</li>
        </ul>
      `,
      whatsappMsg: 'Olá! Gostaria de agendar uma explicação ou saber a disponibilidade de horários/disciplinas.'
    },
    'ielts': {
      title: 'Curso de Preparação para IELTS',
      icon: `<svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M12.87 15.07l-2.54-2.51l.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35C8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5l3.11 3.11l.76-2.04M18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12m-2.62 7l1.62-4.33L19.12 17h-3.24z" /></svg>`,
      content: `
        <p>O <strong>IELTS (International English Language Testing System)</strong> é o teste de inglês mais popular do mundo, obrigatório se deseja emigrar, trabalhar ou prosseguir estudos no estrangeiro.</p>
        <p><strong>O nosso curso de preparação oferece:</strong></p>
        <ul>
          <li><strong>Cursos de duração variável:</strong> Programas adaptáveis às suas necessidades, com carga horária de até 30 horas de treino.</li>
          <li><strong>Familiarização com o Exame:</strong> Simulação real de todas as partes do teste (Listening, Reading, Writing e Speaking).</li>
          <li><strong>Prática Avançada:</strong> Táticas, técnicas de exame específicas, dicas e conselhos cruciais para subir a pontuação.</li>
          <li><strong>Feedback Personalizado:</strong> Orientação detalhada em áreas específicas/pessoais para progressos rápidos e treino intensivo de Expressão Oral.</li>
        </ul>
      `,
      whatsappMsg: 'Olá! Quero obter informações sobre o Curso de Preparação para o exame IELTS.'
    },
    'orientacao': {
      title: 'Orientação Vocacional',
      icon: `<svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" /></svg>`,
      content: `
        <p>A escolha de um curso ou profissão é uma das decisões mais marcantes na nossa vida, intimamente ligada à satisfação pessoal e realização no futuro.</p>
        <p>O nosso exame e acompanhamento de Orientação Vocacional visa proporcionar uma ajuda altamente especializada para jovens e estudantes.</p>
        <p><strong>O processo inclui:</strong></p>
        <ul>
          <li><strong>Avaliação Psicológica:</strong> Testes focados em competências, traços de personalidade e interesses pessoais.</li>
          <li><strong>Aconselhamento Vocacional:</strong> Sessões de esclarecimento individuais ou em grupo.</li>
          <li><strong>Informação Escolar e Profissional:</strong> Exploração aprofundada de percursos universitários, saídas profissionais e tendências de mercado.</li>
        </ul>
      `,
      whatsappMsg: 'Olá! Gostaria de agendar uma consulta de Orientação Vocacional.'
    },
    'ateliers': {
      title: 'Ateliers de Férias Escolares',
      icon: `<svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M12 3a9 9 0 0 0-9 9c0 1.42.33 2.76.92 3.96L3 21l5.04-1.08C9.24 20.5 10.58 20.9 12 20.9a9 9 0 0 0 9-9 9 9 0 0 0-9-9zm3.5 11c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm-7 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm3.5-3c-.83 0-1.5-.67-1.5-1.5S11.17 8 12 8s1.5.67 1.5 1.5S12.83 11 12 11z" /></svg>`,
      content: `
        <p>Garantimos um local seguro e estimulante para os pais confiarem os seus filhos durante os períodos de interrupção letiva (Férias de Verão, Páscoa, Natal).</p>
        <p><strong>As nossas atividades programadas incluem:</strong></p>
        <ul>
          <li><strong>Ateliers Temáticos:</strong> Artes plásticas, culinária, ateliers do conto, expressão dramática/teatro e introdução ao desporto.</li>
          <li><strong>Atividades ao Ar Livre:</strong> Idas supervisionadas à praia e piscina, piqueniques em parques e visitas de estudo educativas.</li>
          <li><strong>Desenvolvimento Social:</strong> Interação saudável, espírito de equipa e criação de memórias de infância inesquecíveis.</li>
        </ul>
      `,
      whatsappMsg: 'Olá! Gostaria de saber mais sobre as atividades e datas dos Ateliers de Férias.'
    },
    'eventos': {
      title: 'Eventos, Workshops e Festas de Aniversário',
      icon: `<svg viewBox="0 0 24 24" class="svg-icon"><path fill="currentColor" d="M12 2a10 10 0 0 0-10 10c0 5.52 4.48 10 10 10s10-4.48 10-10S17.52 2 12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z" /></svg>`,
      content: `
        <p>O Cantinho do Sábio estende a sua atividade pedagógica a momentos de lazer e formação complementar com dois eixos fundamentais:</p>
        <p><strong>1. Organização de Festas de Aniversário:</strong></p>
        <ul>
          <li>Supervisão completa das crianças por profissionais dedicados.</li>
          <li>Atividades de animação e jogos no nosso espaço seguro.</li>
        </ul>
        <p><strong>2. Workshops Formativos e Palestras:</strong></p>
        <ul>
          <li>Workshops para crianças: Nutrição infantil, decoração de bolos, escrita criativa, etc.</li>
          <li>Palestras de desenvolvimento parental e psicológico: Como lidar com birras na infância, gestão de conflitos no adolescente, lidar com ausência de entes queridos, divórcio parental, entre outros.</li>
        </ul>
      `,
      whatsappMsg: 'Olá! Quero obter informações sobre a organização de festas de aniversário ou workshops.'
    }
  };

  const serviceCards = document.querySelectorAll('.service-card');
  const serviceModal = document.getElementById('serviceModal');
  const modalClose = document.getElementById('modalClose');
  const modalIcon = document.getElementById('modalIcon');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalCTA = document.getElementById('modalCTA');

  if (serviceModal && modalClose) {
    
    // Open Modal
    serviceCards.forEach(card => {
      card.addEventListener('click', () => {
        const serviceKey = card.getAttribute('data-service');
        const data = servicesData[serviceKey];
        
        if (data) {
          modalIcon.innerHTML = data.icon;
          modalTitle.textContent = data.title;
          modalBody.innerHTML = data.content;
          
          // Custom whatsapp link for this service
          const phone = '351967829327';
          const encodedText = encodeURIComponent(data.whatsappMsg);
          modalCTA.setAttribute('href', `https://wa.me/${phone}?text=${encodedText}`);
          
          serviceModal.classList.add('active');
          document.body.style.overflow = 'hidden'; // block background scrolling
        }
      });
    });

    // Close Modal
    modalClose.addEventListener('click', () => {
      serviceModal.classList.remove('active');
      document.body.style.overflow = '';
    });

    // Close modal clicking outside content
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) {
        serviceModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // 5. WhatsApp Custom Message Form Submission
  const whatsappForm = document.getElementById('whatsappForm');
  if (whatsappForm) {
    whatsappForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const studentName = document.getElementById('studentName').value.trim();
      const schoolYear = document.getElementById('schoolYear').value;
      const chosenService = document.getElementById('chosenService').value;
      const extraNotes = document.getElementById('extraNotes').value.trim();
      
      const phone = '351967829327';
      
      // Building a structured and premium WhatsApp message
      let message = `Olá! Gostaria de pedir informações pedagógicas:\n\n`;
      message += `• *Nome do Aluno:* ${studentName}\n`;
      message += `• *Ano Escolar:* ${schoolYear}\n`;
      message += `• *Serviço de Interesse:* ${chosenService}\n`;
      
      if (extraNotes) {
        message += `• *Notas Adicionais:* ${extraNotes}\n`;
      }
      
      const encodedMsg = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${phone}?text=${encodedMsg}`;
      
      // Open link in new tab
      window.open(whatsappUrl, '_blank');
    });
  }

  // 6. Pricing Section Tabs
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Remove active class from all buttons and contents
      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      // Add active class to clicked button and target content
      btn.classList.add('active');
      const activeContent = document.getElementById(targetTab);
      if (activeContent) {
        activeContent.classList.add('active');
      }
    });
  });

  // 7. Interactive Price Calculator (Opção 1)
  const calcCycle = document.getElementById('calcCycle');
  const calcHours = document.getElementById('calcHours');
  const calcPriceResult = document.getElementById('calcPriceResult');
  const calcIncludeInfo = document.getElementById('calcIncludeInfo');
  const btnCalcWhatsapp = document.getElementById('btnCalcWhatsapp');
  const btnCalcText = document.getElementById('btnCalcText');

  // Pricing rules from user's image
  const hourlyPrices = {
    // hours: { cycle_1: price, cycle_2: price, cycle_3: price }
    '2': { '1': 55, '2': 60, '3': 70 },
    '3': { '1': 65, '2': 70, '3': 80 },
    '4': { '1': 75, '2': 80, '3': 90 },
    '5': { '1': 85, '2': 90, '3': 100 },
    '6': { '1': 95, '2': 100, '3': 115 },
    '7': { '1': 105, '2': 115, '3': 125 }
  };
  
  const freeMonthlyPrices = {
    '1': 105, '2': 115, '3': 125
  };

  function updateCalculation() {
    if (!calcCycle || !calcHours || !calcPriceResult) return;
    
    const cycle = calcCycle.value;
    const hours = calcHours.value;
    let price = 0;
    let desc = '';
    let whatsappText = '';
    
    const cycleNames = {
      '1': '1º Ciclo (1º ao 4º ano)',
      '2': '2º Ciclo (5º e 6º ano)',
      '3': '3º Ciclo (7º ao 9º ano)'
    };
    
    if (hours === 'livre') {
      price = freeMonthlyPrices[cycle];
      desc = 'Mensal Livre: Sem limite de horas (inclui apoio escolar diário e uma hora de inglês semanal).';
      whatsappText = `Olá! Gostaria de reservar uma vaga no plano *Mensal Livre* para o *${cycleNames[cycle]}* (Valor: ${price}€/mês).`;
    } else {
      price = hourlyPrices[hours][cycle];
      desc = `Plano Fixo: Inclui ${hours} horas semanais de apoio escolar e acompanhamento personalizado.`;
      whatsappText = `Olá! Gostaria de reservar uma vaga para a Sala de Estudo com *${hours} horas semanais* para o *${cycleNames[cycle]}* (Valor: ${price}€/mês).`;
    }
    
    // Update UI
    calcPriceResult.textContent = `${price} €`;
    if (calcIncludeInfo) calcIncludeInfo.textContent = desc;
    if (btnCalcText) btnCalcText.textContent = `Reservar Vaga por ${price} € / mês`;
    
    const phone = '351967829327';
    const encodedText = encodeURIComponent(whatsappText);
    if (btnCalcWhatsapp) {
      btnCalcWhatsapp.setAttribute('href', `https://wa.me/${phone}?text=${encodedText}`);
    }
  }

  if (calcCycle && calcHours) {
    calcCycle.addEventListener('change', updateCalculation);
    calcHours.addEventListener('change', updateCalculation);
    // Initial run
    updateCalculation();
  }

  // 8. Space Photos Carousel Slider (Interativo com Autoplay)
  const spaceSlides = document.querySelectorAll('.space-slide');
  const spaceDots = document.querySelectorAll('.space-carousel-dots .dot');
  const spacePrevBtn = document.getElementById('spacePrevBtn');
  const spaceNextBtn = document.getElementById('spaceNextBtn');
  const spaceCarouselContainer = document.querySelector('.space-carousel-container');
  
  let currentSpaceSlide = 0;
  let spaceAutoplayInterval = null;

  function showSpaceSlide(index) {
    if (spaceSlides.length === 0) return;
    
    // Boundary checks
    if (index >= spaceSlides.length) {
      currentSpaceSlide = 0;
    } else if (index < 0) {
      currentSpaceSlide = spaceSlides.length - 1;
    } else {
      currentSpaceSlide = index;
    }

    // Update active slide
    spaceSlides.forEach(slide => slide.classList.remove('active'));
    spaceSlides[currentSpaceSlide].classList.add('active');

    // Update active dot
    spaceDots.forEach(dot => dot.classList.remove('active'));
    if (spaceDots[currentSpaceSlide]) {
      spaceDots[currentSpaceSlide].classList.add('active');
    }
  }

  function nextSpaceSlide() {
    showSpaceSlide(currentSpaceSlide + 1);
  }

  function prevSpaceSlide() {
    showSpaceSlide(currentSpaceSlide - 1);
  }

  function startSpaceAutoplay() {
    stopSpaceAutoplay();
    spaceAutoplayInterval = setInterval(nextSpaceSlide, 4500);
  }

  function stopSpaceAutoplay() {
    if (spaceAutoplayInterval) {
      clearInterval(spaceAutoplayInterval);
    }
  }

  if (spaceSlides.length > 0) {
    // Navigation arrows
    if (spacePrevBtn) {
      spacePrevBtn.addEventListener('click', () => {
        prevSpaceSlide();
        startSpaceAutoplay(); // Reset timer
      });
    }

    if (spaceNextBtn) {
      spaceNextBtn.addEventListener('click', () => {
        nextSpaceSlide();
        startSpaceAutoplay(); // Reset timer
      });
    }

    // Dots navigation
    spaceDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        showSpaceSlide(idx);
        startSpaceAutoplay(); // Reset timer
      });
    });

    // Pause autoplay on mouse hover
    if (spaceCarouselContainer) {
      spaceCarouselContainer.addEventListener('mouseenter', stopSpaceAutoplay);
      spaceCarouselContainer.addEventListener('mouseleave', startSpaceAutoplay);
    }

    // Start autoplay initially
    startSpaceAutoplay();
  }
});
