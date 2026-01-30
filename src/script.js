// Scroll suave al hacer clic en los enlaces del menú
document.querySelectorAll('.nav-links a').forEach(enlace => {
  enlace.addEventListener('click', function(e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute('href'));
    destino.scrollIntoView({ behavior: 'smooth' });
  });
});

// Animación de aparición al hacer scroll (testimonios y menú)
const elementosAnimados = document.querySelectorAll('.menu-item, .testimonio');

const mostrarElementos = () => {
  const alturaPantalla = window.innerHeight;
  elementosAnimados.forEach(el => {
    const distancia = el.getBoundingClientRect().top;
    if (distancia < alturaPantalla - 100) {
      el.classList.add('visible');
    }
  });
};

window.addEventListener('scroll', mostrarElementos);

// Validación básica del formulario de contacto
const formulario = document.querySelector('.contacto form');
if (formulario) {
  formulario.addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = this.querySelector('input[type="text"]').value.trim();
    const correo = this.querySelector('input[type="email"]').value.trim();
    const mensaje = this.querySelector('textarea').value.trim();

    if (nombre === "" || correo === "" || mensaje === "") {
      alert("Por favor, completa todos los campos.");
    } else {
      alert("¡Gracias por tu mensaje! Nos pondremos en contacto pronto.");
      this.reset();
    }
  });
}

// Botón flotante de WhatsApp
const botonWhatsApp = document.createElement('a');
botonWhatsApp.href = "https://wa.me/593999999999";
botonWhatsApp.target = "_blank";
botonWhatsApp.innerHTML = '<i class="fab fa-whatsapp"></i>';
botonWhatsApp.classList.add('whatsapp-float');
document.body.appendChild(botonWhatsApp);
