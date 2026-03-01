// 1) Fechar menu mobile ao clicar em um link
    (function () {
      const menu = document.getElementById('menu');
      const getCollapse = () => bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });

      document.querySelectorAll('#menu .nav-link').forEach(link => {
        link.addEventListener('click', () => {
          const toggler = document.querySelector('.navbar-toggler');
          const isMobile = window.getComputedStyle(toggler).display !== 'none';
          if (isMobile) getCollapse().hide();
        });
      });
    })();

    // 2) Botão "voltar ao topo" aparece após rolar
    (function () {
      const btnTopo = document.getElementById('btnTopo');
      const toggle = () => {
        if (window.scrollY > 500) btnTopo.classList.add('show');
        else btnTopo.classList.remove('show');
      };
      window.addEventListener('scroll', toggle, { passive: true });
      toggle();
    })();

    // 3) Pré-selecionar serviço no modal ao clicar em "Agendar" nos cards
    (function () {
      const modal = document.getElementById('modalAgendar');
      const selectServico = document.getElementById('agServico');

      modal.addEventListener('show.bs.modal', (event) => {
        const trigger = event.relatedTarget;
        const servico = trigger?.getAttribute?.('data-servico');
        if (servico) {
          [...selectServico.options].forEach(opt => {
            opt.selected = (opt.text === servico);
          });
        }
      });
    })();

    // 4) Validação Bootstrap + feedback visual (Contato)
    (function () {
      const formContato = document.getElementById('formContato');
      const alertContato = document.getElementById('alertContato');

      formContato.addEventListener('submit', (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!formContato.checkValidity()) {
          formContato.classList.add('was-validated');
          return;
        }

        // Demo: exibe alerta e limpa campos
        formContato.classList.add('was-validated');
        alertContato.classList.remove('d-none');
        formContato.reset();
        formContato.classList.remove('was-validated');

        setTimeout(() => alertContato.classList.add('d-none'), 3500);
      });
    })();

    // 5) Validação Bootstrap + feedback (Agendamento com Toast)
    (function () {
      const formAg = document.getElementById('formAgendamento');
      const modalEl = document.getElementById('modalAgendar');
      const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
      const toastEl = document.getElementById('toastAgendamento');
      const toastBody = document.getElementById('toastAgendamentoBody');
      const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3500 });

      // Define data mínima como hoje
      const inputData = document.getElementById('agData');
      const today = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const min = `${today.getFullYear()}-${pad(today.getMonth()+1)}-${pad(today.getDate())}`;
      inputData.min = min;

      formAg.addEventListener('submit', (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!formAg.checkValidity()) {
          formAg.classList.add('was-validated');
          return;
        }

        const nome = document.getElementById('agNome').value.trim();
        const servico = document.getElementById('agServico').value;
        const data = document.getElementById('agData').value;
        const hora = document.getElementById('agHora').value;

        toastBody.textContent = `Perfeito, ${nome}! (demo) ${servico} em ${data} às ${hora}.`;
        toast.show();

        modal.hide();
        formAg.reset();
        formAg.classList.remove('was-validated');
      });
    })();


// v3 melhorias: inicialização explícita do ScrollSpy + ano automático + UX extra
(function () {
  // ScrollSpy (garante funcionamento mesmo se a página carregar no meio)
  const body = document.body;
  const nav = document.querySelector('.navbar');
  if (nav) {
    bootstrap.ScrollSpy.getOrCreateInstance(body, {
      target: nav,
      offset: 100
    });
  }

  // Ano automático no rodapé
  const footer = document.querySelector('footer .text-light-emphasis');
  if (footer) {
    const year = new Date().getFullYear();
    footer.textContent = footer.textContent.replace(/\b20\d{2}\b/, String(year));
  }

  // Melhor UX: ao abrir modal, foco vai para o primeiro campo
  const modalEl = document.getElementById('modalAgendar');
  if (modalEl) {
    modalEl.addEventListener('shown.bs.modal', () => {
      const first = modalEl.querySelector('input, select, textarea, button');
      first?.focus?.();
    });
  }
})();

// v4: animação leve de entrada (sem libs), respeita prefers-reduced-motion
(function () {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const els = document.querySelectorAll('section .container, .card, .p-4.rounded-5, .p-3.rounded-4');
  els.forEach(el => el.classList.add('reveal-on-scroll'));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => obs.observe(el));
})();
