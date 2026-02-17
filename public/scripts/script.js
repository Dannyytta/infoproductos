document.addEventListener('DOMContentLoaded', function() {
    // Configuración del contador regresivo (24 horas)
    function updateCountdown() {
        // Obtener la hora actual
        const now = new Date();
        
        // Calcular el final del día (24 horas)
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);
        
        // Calcular la diferencia
        const diff = endOfDay - now;
        
        // Calcular horas, minutos y segundos
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Actualizar el DOM
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    // Actualizar el contador cada segundo
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Simular stock aleatorio entre 5 y 20
    const stockCount = Math.floor(Math.random() * 16) + 5;
    document.getElementById('stock-count').textContent = stockCount;
    
    // Botón de WhatsApp
    const whatsappBtn = document.getElementById('purchase-btn');
    whatsappBtn.addEventListener('click', function() {
        // Reemplaza con tu número de WhatsApp y mensaje de afiliado
        const phoneNumber = '1234567890';
        const message = encodeURIComponent('¡Hola! Estoy interesado en comprar BioVital. ¿Podrías darme más información?');
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    });
    
    // Efecto de escritura para el título (opcional)
    const heroTitle = document.querySelector('.hero h2');
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typingEffect = setInterval(() => {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
        } else {
            clearInterval(typingEffect);
        }
    }, 50);
    
    // Animación de aparición suave para los elementos
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.hero-text, .hero-image, .testimonial-card, .cta-section');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Establecer propiedades iniciales para la animación
    const animatedElements = document.querySelectorAll('.hero-text, .hero-image, .testimonial-card, .cta-section');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Ejecutar al cargar y al hacer scroll
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();
});