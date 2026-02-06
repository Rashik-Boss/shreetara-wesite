// Product Data
const products = [
    {
        name: "Premium Cornflour",
        description: "Finely milled cornflour for perfect textures in baking and cooking.",
        image: "cornflour.png"
    },
    {
        name: "High-Grade Flour",
        description: "Superior quality wheat flour, ideal for soft breads and pastries.",
        image: "flour.png"
    },
    {
        name: "Authentic Spices",
        description: "Hand-picked, pure spices to add rich flavor to every dish.",
        image: "cheese_powder.png" // Using cheese_powder image for variety as spice blend
    },
    {
        name: "Cheese Powder",
        description: "Rich and creamy cheese powder for snacks and gourmet sauces.",
        image: "cheese_powder.png"
    },
    {
        name: "Golden Cookies",
        description: "Crunchy, delicious cookies baked with our finest ingredients.",
        image: "cornflour.png" // Placeholder since cookies generation failed
    },
    {
        name: "Baking Soda",
        description: "Essential leavening agent for light and fluffy baked goods.",
        image: "flour.png" // Placeholder since baking soda generation failed
    }
];

// Document Ready
document.addEventListener('DOMContentLoaded', () => {
    initProducts();
    initStickyHeader();
    initMobileMenu();
    initScrollAnimations();
    initContactForm();
});

// Render Products
function initProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Sticky Header Logic
function initStickyHeader() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Mobile Menu Logic
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });
}

// Scroll Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-scroll]').forEach(el => {
        observer.observe(el);
    });
}

// Contact Form Handler
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const name = formData.get('name');
        
        // Simple UI feedback
        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            alert(`Thank you, ${name}! Your message has been sent successfully.`);
            btn.textContent = originalText;
            btn.disabled = false;
            form.reset();
        }, 1500);
    });
}
