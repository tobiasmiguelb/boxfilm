// animação simples ao rolar
const elements = document.querySelectorAll('.card');

window.addEventListener('scroll', () => {
  const trigger = window.innerHeight * 0.85;

  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < trigger) {
      el.style.opacity = 1;
      el.style.transform = "translateX(0)";
    }
  });
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));

    if (!target) return;

    const offset = 80; // altura do header

    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: 'smooth'
    });
  });
});


const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('click', function() {
    
    // remove de todos (opcional)
    cards.forEach(c => c.classList.remove('active'));
    
    // ativa o clicado
    this.classList.add('active');

    // volta ao normal depois
    setTimeout(() => {
      this.classList.remove('active');
    }, 600);

  });
});