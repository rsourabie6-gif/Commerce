// script.js

// Données des produits (simulation)
const products = [
    {
        id: 1,
        name: "Pendule Louis XVI",
        price: "4 800 €",
        category: "Horloges & Pendules",
        period: "XVIIIe siècle",
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Commode en marqueterie",
        price: "12 500 €",
        category: "Mobilier",
        period: "XVIIe siècle",
        image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Vase en porcelaine de Sèvres",
        price: "7 200 €",
        category: "Porcelaine & Céramique",
        period: "XIXe siècle",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Tableau pastoral",
        price: "9 500 €",
        category: "Tableaux & Arts",
        period: "XIXe siècle",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Secrétaire à abattant",
        price: "18 000 €",
        category: "Mobilier",
        period: "XVIIIe siècle",
        image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Horloge comtoise",
        price: "3 900 €",
        category: "Horloges & Pendules",
        period: "XIXe siècle",
        image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Service à thé en porcelaine",
        price: "5 600 €",
        category: "Porcelaine & Céramique",
        period: "XVIIIe siècle",
        image: "https://images.unsplash.com/photo-1515965888647-edb87e21c6e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Nature morte aux fruits",
        price: "8 300 €",
        category: "Tableaux & Arts",
        period: "XVIIIe siècle",
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

// Panier
let cart = [];

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navList = document.querySelector('.nav-list');
const cartCount = document.querySelector('.cart-count');
const arrivalsGrid = document.querySelector('.arrivals-grid');
const btnSearch = document.querySelector('.btn-search');
const searchModal = document.getElementById('searchModal');
const closeModal = document.querySelector('.close-modal');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Afficher les produits
    displayProducts();
    
    // Gestion du menu mobile
    hamburger.addEventListener('click', toggleMenu);
    
    // Gestion de la navigation active
    updateActiveNav();
    
    // Gestion de la recherche
    btnSearch.addEventListener('click', openSearchModal);
    closeModal.addEventListener('click', closeSearchModal);
    window.addEventListener('click', outsideClick);
    
    // Gestion des formulaires
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Gestion des suggestions de recherche
    const searchSuggestions = document.querySelectorAll('.search-suggestions span');
    searchSuggestions.forEach(suggestion => {
        suggestion.addEventListener('click', function() {
            document.querySelector('.search-form input').value = this.textContent;
        });
    });
    
    // Gestion du défilement fluide
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', smoothScroll);
    });
});

// Afficher les produits
function displayProducts() {
    arrivalsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-content">
                <h3>${product.name}</h3>
                <div class="product-price">${product.price}</div>
                <div class="product-meta">
                    <span><i class="fas fa-tag"></i> ${product.category}</span>
                    <span><i class="fas fa-history"></i> ${product.period}</span>
                </div>
                <button class="btn-product" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Ajouter au panier
                </button>
            </div>
        `;
        
        arrivalsGrid.appendChild(productCard);
    });
    
    // Ajouter les événements aux boutons
    const addToCartButtons = document.querySelectorAll('.btn-product');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', addToCart);
    });
}

// Ajouter au panier
function addToCart(e) {
    const productId = parseInt(e.target.closest('.btn-product').getAttribute('data-id'));
    const product = products.find(p => p.id === productId);
    
    // Vérifier si le produit est déjà dans le panier
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Mettre à jour le compteur du panier
    updateCartCount();
    
    // Animation de confirmation
    const button = e.target.closest('.btn-product');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Ajouté !';
    button.style.backgroundColor = '#4CAF50';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.backgroundColor = '';
    }, 1500);
}

// Mettre à jour le compteur du panier
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Basculer le menu mobile
function toggleMenu() {
    hamburger.classList.toggle('active');
    navList.classList.toggle('active');
}

// Mettre à jour la navigation active
function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 300)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Défilement fluide
function smoothScroll(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        // Fermer le menu mobile si ouvert
        if (navList.classList.contains('active')) {
            hamburger.classList.remove('active');
            navList.classList.remove('active');
        }
        
        window.scrollTo({
            top: targetSection.offsetTop - 100,
            behavior: 'smooth'
        });
    }
}

// Ouvrir la modale de recherche
function openSearchModal() {
    searchModal.style.display = 'flex';
}

// Fermer la modale de recherche
function closeSearchModal() {
    searchModal.style.display = 'none';
}

// Clic extérieur pour fermer la modale
function outsideClick(e) {
    if (e.target === searchModal) {
        searchModal.style.display = 'none';
    }
}

// Gestion du formulaire de contact
function handleContactSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Simulation d'envoi
    console.log('Message envoyé:', { name, email, subject, message });
    
    // Afficher un message de confirmation
    alert('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
    
    // Réinitialiser le formulaire
    e.target.reset();
}

// Gestion du formulaire de newsletter
function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input').value;
    
    // Simulation d'inscription
    console.log('Inscription newsletter:', email);
    
    // Afficher un message de confirmation
    alert('Merci pour votre inscription à notre newsletter !');
    
    // Réinitialiser le formulaire
    e.target.reset();
}