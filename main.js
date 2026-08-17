// ==========================================
// STATE MANAGEMENT
// ==========================================
let cart = [];

// ==========================================
// DOM ELEMENTS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  const cartCountEl = document.getElementById('cart-count');
  const addToCartButtons = document.querySelectorAll('.btn-add-cart');

  // ------------------------------------------
  // 1. MOBILE MENU TOGGLE
  // ------------------------------------------
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // ------------------------------------------
  // 2. CART MANAGEMENT
  // ------------------------------------------
  addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const id = btn.getAttribute('data-id');
      const name = btn.getAttribute('data-name');
      const price = parseFloat(btn.getAttribute('data-price'));

      addToCart({ id, name, price });

      // Visual feedback on button
      const originalText = btn.textContent;
      btn.textContent = 'Added! ✓';
      btn.style.backgroundColor = '#d4a359';
      btn.style.color = '#0d0905';

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
        btn.style.color = '';
      }, 1500);
    });
  });

  function addToCart(item) {
    const existingIndex = cart.findIndex(cartItem => cartItem.id === item.id);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }
    updateCartUI();
  }

  function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountEl) {
      cartCountEl.textContent = totalItems;
    }
  }

  // ------------------------------------------
  // 3. SMOOTH SCROLL CLOSE FOR ALL NAV ANCHORS
  // ------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
});