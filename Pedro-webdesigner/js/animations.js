// ================= Animações ao Rolar =================
document.addEventListener('DOMContentLoaded', () => {
  // Detectar se é mobile
  const isMobile = () => window.innerWidth <= 768;

  // Elementos para animar
  const observerElements = document.querySelectorAll(
    '.obras-section h2, .obra-card, .carousel-section h2, .carousel-card, ' +
    '.gradient-section, .contato-section h2, .sobre-coluna, .contato-coluna'
  );

  // Configuração do Intersection Observer
  const observerOptions = {
    threshold: isMobile() ? 0.05 : 0.1,
    rootMargin: isMobile() ? '0px 0px -20px 0px' : '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Animação com delay reduzido em mobile
        const delay = isMobile() ? index * 50 : index * 100;
        setTimeout(() => {
          entry.target.classList.add('fade-in');
        }, delay);

        // Parar de observar após animar
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observar todos os elementos
  observerElements.forEach(element => {
    observer.observe(element);
  });

  // ================= Smooth Scroll =================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ================= Menu Mobile =================
  const header = document.querySelector('header');
  const nav = document.querySelector('header nav');

  // Criar botão hamburger se não existir
  if (!document.querySelector('.menu-toggle') && window.innerWidth <= 768) {
    createMobileMenu();
  }

  function createMobileMenu() {
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    header.appendChild(menuToggle);

    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('show');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('header nav a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('show');
      });
    });
  }

  // Responsivo ao redimensionar janela
  window.addEventListener('resize', () => {
    if (window.innerWidth <= 768 && !document.querySelector('.menu-toggle')) {
      createMobileMenu();
    }
  });

  // ================= Scroll to Top Button =================
  const scrollButton = document.createElement('button');
  scrollButton.className = 'scroll-to-top';
  scrollButton.innerHTML = '↑';
  document.body.appendChild(scrollButton);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollButton.classList.add('visible');
    } else {
      scrollButton.classList.remove('visible');
    }
  });

  scrollButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

// ================= Validação de Formulário =================
const formulario = document.querySelector('.formulario-contato');
if (formulario) {
  formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = formulario.querySelector('input[type="text"]');
    const email = formulario.querySelector('input[type="email"]');
    const mensagem = formulario.querySelector('textarea');

    // Validações simples
    if (!nome.value.trim()) {
      alert('Por favor, preencha seu nome');
      return;
    }

    if (!email.value.trim() || !email.value.includes('@')) {
      alert('Por favor, preencha um email válido');
      return;
    }

    if (!mensagem.value.trim()) {
      alert('Por favor, escreva uma mensagem');
      return;
    }

    // Aqui você pode enviar os dados para um servidor
    alert('Obrigado! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve!');
    formulario.reset();
  });
}
