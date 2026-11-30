// Menu mobile
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fecha menu ao clicar em um link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Interação nos cards de tipos
document.querySelectorAll('.tipo-item').forEach(item => {
    item.addEventListener('click', () => {
        const cor = item.getAttribute('data-cor');
        item.style.borderTopColor = cor;
        item.style.transform = 'scale(1.05)';
        setTimeout(() => {
            item.style.transform = '';
        }, 300);
    });
});

// Formulário de contato
const form = document.getElementById('form-contato');
const msgSucesso = document.getElementById('msg-sucesso');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    msgSucesso.textContent = '✅ Mensagem enviada com sucesso! Obrigado por apoiar a reciclagem!';
    form.reset();

    setTimeout(() => {
        msgSucesso.textContent = '';
    }, 5000);
});

// Animação ao rolar (efeito fade-in)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .tipo-item, .lista-dicas li').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});