// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

function openModal(id) {
    const modal = document.getElementById(id);
    modal.style.display = 'flex';
    currentModal = id;
    currentSlide = 0;
    showSlide(0);
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    const modal = document.getElementById(id);
    modal.style.display = 'none';
    currentModal = null;
    document.body.style.overflow = 'auto';
}

// Fecha o modal ao clicar fora dele
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
};

let currentSlide = 0;
let currentModal = null;

function showSlide(index) {
    const modal = document.querySelector('.modal[style*="flex"]');
    if (!modal) return;
    
    const slides = modal.querySelectorAll('.carousel-img');
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    const modal = document.querySelector('.modal[style*="flex"]');
    if (!modal) return;
    
    const slides = modal.querySelectorAll('.carousel-img');
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    const modal = document.querySelector('.modal[style*="flex"]');
    if (!modal) return;
    
    const slides = modal.querySelectorAll('.carousel-img');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}


// Scroll to contact section
function scrollToContact() {
    const contactSection = document.getElementById('contato');
    const headerHeight = document.querySelector('.header').offsetHeight;
    const targetPosition = contactSection.offsetTop - headerHeight;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// Open WhatsApp
function openWhatsApp() {
    const phoneNumber = '5511999999999'; // Substitua pelo número real
    const message = 'Olá! Gostaria de agendar um horário para manicure.';
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Services Carousel
let currentServiceIndex = 0;
const totalServices = 6;
const servicesPerView = 3;

function updateServicesCarousel() {
    const carousel = document.querySelector('.services-carousel');
    const dots = document.querySelectorAll('.dot');
    
    if (carousel) {
        // Detectar largura da tela para calcular movimento correto
        const screenWidth = window.innerWidth;
        let cardWidth;
        
        if (screenWidth <= 480) {
            cardWidth = 250 + 32; // Mobile: 250px + 32px gap
        } else if (screenWidth <= 1024) {
            cardWidth = 280 + 32; // Tablet: 280px + 32px gap
        } else {
            cardWidth = 350 + 32; // Desktop: 350px + 32px gap
        }
        
        const translateX = -(currentServiceIndex * cardWidth);
        carousel.style.transform = `translateX(${translateX}px)`;
    }
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === Math.floor(currentServiceIndex / servicesPerView));
    });
}

function nextService() {
    const maxIndex = totalServices - servicesPerView;
    currentServiceIndex = Math.min(currentServiceIndex + 1, maxIndex);
    updateServicesCarousel();
}

function prevService() {
    currentServiceIndex = Math.max(currentServiceIndex - 1, 0);
    updateServicesCarousel();
}

// Testimonials Carousel
let currentTestimonialIndex = 0;
const totalTestimonials = 6;
const testimonialsPerView = 2;

function updateTestimonialsCarousel() {
    const carousel = document.querySelector('.testimonials-carousel');
    const dots = document.querySelectorAll('.carousel-dots-testimonials .dot');
    
    if (carousel) {
        // Detectar largura da tela para calcular movimento correto
        const screenWidth = window.innerWidth;
        let cardWidth;
        
        if (screenWidth <= 480) {
            cardWidth = 280 + 32; // Mobile: 280px + 32px gap
        } else if (screenWidth <= 1024) {
            cardWidth = 300 + 32; // Tablet: 300px + 32px gap
        } else {
            cardWidth = 350 + 32; // Desktop: 350px + 32px gap
        }
        
        const translateX = -(currentTestimonialIndex * cardWidth);
        carousel.style.transform = `translateX(${translateX}px)`;
    }
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === Math.floor(currentTestimonialIndex / testimonialsPerView));
    });
}

function nextTestimonial() {
    const maxIndex = totalTestimonials - testimonialsPerView;
    currentTestimonialIndex = Math.min(currentTestimonialIndex + 1, maxIndex);
    updateTestimonialsCarousel();
}

function prevTestimonial() {
    currentTestimonialIndex = Math.max(currentTestimonialIndex - 1, 0);
    updateTestimonialsCarousel();
}

function currentTestimonial(slide) {
    currentTestimonialIndex = (slide - 1) * testimonialsPerView;
    updateTestimonialsCarousel();
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    // Garantir que todos os modais estejam fechados ao carregar a página
    const allModals = document.querySelectorAll('.modal');
    allModals.forEach(modal => {
        modal.style.display = 'none';
    });
    
    // Restaurar scroll do body
    document.body.style.overflow = 'auto';
    
    // Inicializar carrossel de serviços
    updateServicesCarousel();
    
    // Inicializar carrossel de depoimentos
    updateTestimonialsCarousel();
    
    // Atualizar carrosséis quando a janela for redimensionada
    window.addEventListener('resize', () => {
        updateServicesCarousel();
        updateTestimonialsCarousel();
    });
    
    const animatedElements = document.querySelectorAll('.service-card, .testimonial, .about-text, .hero-text');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
});

// Add click effect to buttons
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect CSS
const style = document.createElement('style');
style.textContent = `
    .cta-button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Gallery functionality
let currentGalleryIndex = 0;
const galleryImages = [
    { src: './image/image0 (1).jpeg', title: 'Manicure com Decoração', desc: 'Manicure clássica com decoração especial em tons de rosa e dourado.' },
    { src: './image/image0.jpeg', title: 'Esmaltação em Gel', desc: 'Esmaltação em gel com acabamento perfeito e duração prolongada.' },
    { src: './image/image2.jpeg', title: 'Blindagem', desc: 'Técnica de blindagem para fortalecimento e alinhamento das unhas.' },
    { src: './image/image2 (1).jpeg', title: 'Nail Art', desc: 'Arte nas unhas com desenhos únicos e criativos.' },
    { src: './image/image3 (1).jpeg', title: 'Pedicure', desc: 'Pedicure completa com hidratação e cuidado especial para os pés.' },
    { src: './image/image7.jpeg', title: 'Manicure Clássica', desc: 'Manicure tradicional com acabamento impecável e cores elegantes.' },
    { src: './image/image8.jpeg', title: 'Decorações Especiais', desc: 'Decorações exclusivas feitas à mão com técnica refinada.' },
    { src: './image/image9.jpeg', title: 'Esmaltação Francesinha', desc: 'Esmaltação francesinha clássica com toque moderno.' }
];

function openGalleryModal(index) {
    currentGalleryIndex = index;
    const modal = document.getElementById('gallery-modal');
    const img = document.getElementById('gallery-modal-img');
    const title = document.getElementById('gallery-modal-title');
    const desc = document.getElementById('gallery-modal-desc');
    const counter = document.getElementById('gallery-counter');
    
    img.src = galleryImages[index].src;
    img.alt = galleryImages[index].title;
    title.textContent = galleryImages[index].title;
    desc.textContent = galleryImages[index].desc;
    counter.textContent = `${index + 1} / ${galleryImages.length}`;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeGalleryModal() {
    const modal = document.getElementById('gallery-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function nextGalleryImage() {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
    openGalleryModal(currentGalleryIndex);
}

function prevGalleryImage() {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
    openGalleryModal(currentGalleryIndex);
}

// Fecha modal com tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal[style*="flex"]');
        const galleryModal = document.getElementById('gallery-modal');
        
        if (openModal) {
            openModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        
        if (galleryModal && galleryModal.style.display === 'flex') {
            closeGalleryModal();
        }
        
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Fecha galeria ao clicar fora
window.onclick = function(event) {
    const galleryModal = document.getElementById('gallery-modal');
    if (event.target === galleryModal) {
        closeGalleryModal();
    }
    
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
};

