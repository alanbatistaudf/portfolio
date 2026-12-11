// Espera o HTML carregar antes de rodar
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s) => document.querySelector(s);

  // 1) Menu hambúrguer e navbar com blur ao rolar
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu'), totop = $('#totop');
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  // Fecha o menu ao clicar em um link
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  }));
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);   // efeito blur
    totop.classList.toggle('show', window.scrollY > 500);    // botão voltar ao topo
  }, { passive: true });
  totop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // 2) Efeito de digitação (Typewriter)
  const roles = ['Consultor de Vendas Samsung', 'Estudante de ADS', 'Entusiasta de Tecnologia'];
  const typed = $('#typed');
  let r = 0, c = 0, deleting = false;
  function type() {
    const word = roles[r];
    c += deleting ? -1 : 1;
    typed.textContent = word.slice(0, c);
    let delay = deleting ? 40 : 90;
    if (!deleting && c === word.length) { deleting = true; delay = 1400; }      // pausa ao terminar
    else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 400; }
    setTimeout(type, delay);
  }
  type();

  // 3) Animação de revelação ao rolar (IntersectionObserver)
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // 4) Filtro de projetos/hobbies via manipulação do DOM
  const chips = document.querySelectorAll('.chip');
  const cards = document.querySelectorAll('.card');
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const f = chip.dataset.filter;
    cards.forEach(card => {
      card.classList.toggle('hide', f !== 'all' && card.dataset.cat !== f);
      card.classList.add('visible'); // garante que apareçam após o filtro
    });
  }));

  // 5) Toast de feedback
  const toast = $('#toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
  }

  // 6) Validação do formulário sem recarregar a página
  const form = $('#form');
  function setError(id, msg) {
    $('#err-' + id).textContent = msg;
    $('#' + id).classList.toggle('invalid', !!msg);
    return !msg;
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = $('#nome').value.trim();
    const email = $('#email').value.trim();
    const msg = $('#msg').value.trim();
    const okNome = setError('nome', nome.length < 3 ? 'Digite seu nome com pelo menos 3 letras.' : '');
    const okEmail = setError('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Digite um e-mail válido, como nome@email.com.');
    const okMsg = setError('msg', msg.length < 10 ? 'Escreva uma mensagem com pelo menos 10 caracteres.' : '');
    if (okNome && okEmail && okMsg) {
      showToast('Mensagem enviada! Obrigado pelo contato, ' + nome.split(' ')[0] + '.');
      form.reset();
    } else {
      showToast('Revise os campos destacados.');
    }
  });

  $('#year').textContent = new Date().getFullYear();
});
