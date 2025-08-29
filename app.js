// The Superpower Shop - JavaScript Application (Fixed)
// Humanized code with natural variable names and patterns

class SuperpowerShop {
    constructor() {
        // Initialize app state
        this.currentUser = 'customer'; // customer or admin
        this.currentSection = 'home';
        this.cart = this.loadCartFromStorage();
        this.products = this.getInitialProducts();
        this.bundles = this.getInitialBundles();
        this.reviews = this.getInitialReviews();
        this.randomSideEffects = this.getRandomSideEffects();
        this.konamiSequence = [];
        this.konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
        
        // Initialize the application
        this.initializeApp();
    }

    initializeApp() {
        // Show loading screen first
        this.startLoadingSequence();
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Initialize random alerts
        this.scheduleRandomAlerts();
        
        // Set up Konami code listener
        this.setupKonamiCode();
    }

    startLoadingSequence() {
        const loadingScreen = document.getElementById('loadingScreen');
        const app = document.getElementById('app');
        
        // Simulate loading with progress
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                app.classList.remove('hidden');
                this.renderInitialContent();
            }, 500);
        }, 3000);
    }

    setupEventListeners() {
        // Navigation buttons
        document.querySelectorAll('.nav-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateToSection(e.target.dataset.section);
            });
        });

        // Admin toggle
        const adminToggle = document.getElementById('adminToggle');
        if (adminToggle) {
            adminToggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleAdminMode();
            });
        }

        // Cart toggle
        const cartToggle = document.getElementById('cartToggle');
        if (cartToggle) {
            cartToggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleCart();
            });
        }

        // Close cart
        const closeCart = document.getElementById('closeCart');
        if (closeCart) {
            closeCart.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeCart();
            });
        }

        // Cart overlay
        const cartOverlay = document.getElementById('cartOverlay');
        if (cartOverlay) {
            cartOverlay.addEventListener('click', () => {
                this.closeCart();
            });
        }

        // Cart functionality
        const revealEffects = document.getElementById('revealEffects');
        if (revealEffects) {
            revealEffects.addEventListener('click', (e) => {
                e.preventDefault();
                this.revealSideEffects();
            });
        }

        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.processCheckout();
            });
        }

        // Product filters
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                e.preventDefault();
                this.filterProducts(e.target.dataset.category);
                this.updateActiveFilter(e.target);
            }
        });

        // Add product form
        const addProductForm = document.getElementById('addProductForm');
        if (addProductForm) {
            addProductForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addNewProduct(e.target);
            });
        }

        // Modal close buttons
        document.querySelectorAll('.close-modal').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeAllModals();
            });
        });

        // Alert close buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('alert-close')) {
                e.preventDefault();
                e.target.closest('.alert-popup').classList.add('hidden');
            }
        });
    }

    setupKonamiCode() {
        document.addEventListener('keydown', (e) => {
            this.konamiSequence.push(e.code);
            
            if (this.konamiSequence.length > this.konamiCode.length) {
                this.konamiSequence.shift();
            }
            
            if (this.konamiSequence.join(',') === this.konamiCode.join(',')) {
                this.activateSecretAdminMode();
            }
        });
    }

    activateSecretAdminMode() {
        this.playSuccessSound();
        this.showModal('successModal', {
            title: '🎉 Konami Code Activated!',
            message: 'Secret admin powers unlocked! You now have ultimate control over the shop.'
        });
        
        // Add special effects
        document.body.style.animation = 'powerPulse 1s ease-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 1000);
        
        this.currentUser = 'admin';
        this.toggleAdminMode();
    }

    navigateToSection(sectionName) {
        // Update current section
        this.currentSection = sectionName;
        
        // Hide all sections first
        const allSections = document.querySelectorAll('.hero-section, .products-section, .bundles-section, .reviews-section');
        allSections.forEach(section => {
            section.classList.add('hidden');
        });

        // Show the appropriate section
        let targetSection;
        switch(sectionName) {
            case 'home':
                targetSection = document.getElementById('homeSection');
                break;
            case 'products':
                targetSection = document.getElementById('productsSection');
                break;
            case 'bundles':
                targetSection = document.getElementById('bundlesSection');
                break;
            case 'reviews':
                targetSection = document.getElementById('reviewsSection');
                break;
        }

        if (targetSection) {
            targetSection.classList.remove('hidden');
        }

        // Update navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const activeBtn = document.querySelector(`[data-section="${sectionName}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
        
        // Render content for specific sections
        switch(sectionName) {
            case 'products':
                this.renderProducts();
                break;
            case 'bundles':
                this.renderBundles();
                break;
            case 'reviews':
                this.renderReviews();
                break;
        }

        // Scroll to top
        window.scrollTo(0, 0);
    }

    toggleAdminMode() {
        const customerView = document.getElementById('customerView');
        const adminView = document.getElementById('adminView');
        const adminToggle = document.getElementById('adminToggle');
        
        if (this.currentUser === 'customer') {
            this.currentUser = 'admin';
            customerView.classList.add('hidden');
            adminView.classList.remove('hidden');
            this.renderAdminPanel();
            this.playNotificationSound();
            
            // Update admin toggle appearance
            if (adminToggle) {
                adminToggle.style.borderColor = 'var(--neon-purple)';
                adminToggle.style.boxShadow = 'var(--glow-purple)';
            }
        } else {
            this.currentUser = 'customer';
            customerView.classList.remove('hidden');
            adminView.classList.add('hidden');
            this.renderInitialContent();
            
            // Reset admin toggle appearance
            if (adminToggle) {
                adminToggle.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                adminToggle.style.boxShadow = 'none';
            }
        }
    }

    renderInitialContent() {
        this.renderProducts();
        this.renderBundles();
        this.renderReviews();
        this.updateCartUI();
    }

    renderProducts() {
        const productGrid = document.getElementById('productGrid');
        if (!productGrid) return;

        productGrid.innerHTML = this.products.map(product => `
            <div class="product-card" data-category="${product.category}">
                <div class="product-icon">${product.icon}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price}</div>
                <p class="product-description">${product.description}</p>
                <div class="product-category">${product.category}</div>
                <button class="add-to-cart" onclick="shop.addToCart(${product.id})">
                    Add to Cart ⚡
                </button>
            </div>
        `).join('');
    }

    renderBundles() {
        const bundleGrid = document.getElementById('bundleGrid');
        if (!bundleGrid) return;

        bundleGrid.innerHTML = this.bundles.map(bundle => `
            <div class="bundle-card">
                <div class="bundle-badge">SAVE ${bundle.discount}%</div>
                <h3 class="bundle-name">${bundle.name}</h3>
                <p class="bundle-description">${bundle.description}</p>
                <ul class="bundle-items">
                    ${bundle.items.map(item => `<li>✓ ${item}</li>`).join('')}
                    <li class="bundle-free">🎁 FREE: ${bundle.freeItem}</li>
                </ul>
                <button class="btn btn--primary" onclick="shop.addBundleToCart(${bundle.id})">
                    Get Bundle Deal
                </button>
            </div>
        `).join('');
    }

    renderReviews() {
        const reviewGrid = document.getElementById('reviewGrid');
        if (!reviewGrid) return;

        reviewGrid.innerHTML = this.reviews.map(review => `
            <div class="review-card">
                <div class="review-header">
                    <span class="review-customer">${review.customer}</span>
                    <div class="review-stars">${'⭐'.repeat(review.rating)}</div>
                </div>
                <p class="review-comment">"${review.comment}"</p>
                <div class="review-product">Power: ${review.product}</div>
            </div>
        `).join('');
    }

    filterProducts(category) {
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                card.style.animation = 'modalSlideIn 0.3s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    }

    updateActiveFilter(activeButton) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        activeButton.classList.add('active');
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.cart.push({
                id: productId,
                name: product.name,
                price: product.price,
                icon: product.icon,
                quantity: 1,
                sideEffectRevealed: false
            });
        }

        this.saveCartToStorage();
        this.updateCartUI();
        this.showAddToCartAnimation();
        this.playNotificationSound();
    }

    addBundleToCart(bundleId) {
        const bundle = this.bundles.find(b => b.id === bundleId);
        if (!bundle) return;

        // Add each item in the bundle
        bundle.items.forEach(itemName => {
            const product = this.products.find(p => p.name === itemName);
            if (product) {
                this.addToCart(product.id);
            }
        });

        // Add free item
        this.cart.push({
            id: Date.now(), // Unique ID for free item
            name: bundle.freeItem,
            price: 0,
            icon: '🎁',
            quantity: 1,
            sideEffectRevealed: false,
            isFreeItem: true
        });

        this.saveCartToStorage();
        this.updateCartUI();
        this.playSuccessSound();
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCartToStorage();
        this.updateCartUI();
    }

    updateQuantity(productId, change) {
        const item = this.cart.find(item => item.id === productId);
        if (!item) return;

        item.quantity += change;
        
        if (item.quantity <= 0) {
            this.removeFromCart(productId);
        } else {
            this.saveCartToStorage();
            this.updateCartUI();
        }
    }

    updateCartUI() {
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const emptyCart = document.getElementById('emptyCart');
        const cartTotal = document.getElementById('cartTotal');
        const revealBtn = document.getElementById('revealEffects');
        const checkoutBtn = document.getElementById('checkoutBtn');

        // Update cart count
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCount) {
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        }

        // Update cart items
        if (this.cart.length === 0) {
            if (cartItems) cartItems.classList.add('hidden');
            if (emptyCart) emptyCart.classList.remove('hidden');
            if (revealBtn) revealBtn.classList.add('hidden');
            if (checkoutBtn) checkoutBtn.classList.add('hidden');
        } else {
            if (cartItems) cartItems.classList.remove('hidden');
            if (emptyCart) emptyCart.classList.add('hidden');
            if (revealBtn) revealBtn.classList.remove('hidden');
            if (checkoutBtn) checkoutBtn.classList.remove('hidden');

            if (cartItems) {
                cartItems.innerHTML = this.cart.map(item => `
                    <div class="cart-item">
                        <div class="cart-item-header">
                            <span class="cart-item-name">${item.icon} ${item.name}</span>
                            <span class="cart-item-price">$${item.price}</span>
                        </div>
                        <div class="cart-item-controls">
                            <div class="quantity-control">
                                <button class="quantity-btn" onclick="shop.updateQuantity(${item.id}, -1)">-</button>
                                <span class="quantity-display">${item.quantity}</span>
                                <button class="quantity-btn" onclick="shop.updateQuantity(${item.id}, 1)">+</button>
                            </div>
                            <button class="remove-item" onclick="shop.removeFromCart(${item.id})">Remove</button>
                        </div>
                        ${item.sideEffectRevealed ? `<div class="side-effect" style="color: var(--neon-purple); font-size: 0.9em; margin-top: 0.5rem;">⚠️ ${this.getProductSideEffect(item.id)}</div>` : ''}
                    </div>
                `).join('');
            }
        }

        // Update total
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (cartTotal) {
            cartTotal.textContent = total.toFixed(0);
        }
    }

    toggleCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        const cartOverlay = document.getElementById('cartOverlay');
        
        if (cartSidebar && cartOverlay) {
            cartSidebar.classList.add('open');
            cartOverlay.classList.add('active');
            
            // Animate cart items
            setTimeout(() => {
                const cartItems = document.querySelectorAll('.cart-item');
                cartItems.forEach((item, index) => {
                    item.style.animation = `slideInRight 0.3s ease-out ${index * 0.1}s forwards`;
                });
            }, 100);
        }
    }

    closeCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        const cartOverlay = document.getElementById('cartOverlay');
        
        if (cartSidebar) cartSidebar.classList.remove('open');
        if (cartOverlay) cartOverlay.classList.remove('active');
    }

    revealSideEffects() {
        if (this.cart.length === 0) return;

        // Pick a random item that hasn't had its effect revealed
        const unrevealedItems = this.cart.filter(item => !item.sideEffectRevealed);
        if (unrevealedItems.length === 0) {
            this.showAlert('All side effects already revealed! 🎭');
            return;
        }

        const randomItem = unrevealedItems[Math.floor(Math.random() * unrevealedItems.length)];
        randomItem.sideEffectRevealed = true;

        const sideEffect = this.getProductSideEffect(randomItem.id);
        this.showSideEffectModal(sideEffect);
        
        this.saveCartToStorage();
        this.updateCartUI();
        this.playGlitchSound();
    }

    getProductSideEffect(productId) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            return product.sideEffect;
        }
        // Return random side effect for free items or unknown products
        return this.randomSideEffects[Math.floor(Math.random() * this.randomSideEffects.length)];
    }

    showSideEffectModal(sideEffect) {
        const modal = document.getElementById('sideEffectModal');
        const sideEffectText = document.getElementById('sideEffectText');
        
        if (modal && sideEffectText) {
            sideEffectText.textContent = sideEffect;
            modal.classList.remove('hidden');
            
            // Add glitch animation
            sideEffectText.style.animation = 'glitch 2s infinite';
        }
    }

    processCheckout() {
        if (this.cart.length === 0) return;

        // Clear cart
        this.cart = [];
        this.saveCartToStorage();
        this.updateCartUI();
        this.closeCart();
        
        // Show success modal
        this.showModal('successModal');
        this.playSuccessSound();
        
        // Add particle effects
        this.createParticleEffect();
    }

    // Admin Panel Functions
    renderAdminPanel() {
        this.renderAdminStats();
        this.renderProductTable();
    }

    renderAdminStats() {
        const totalProducts = document.getElementById('totalProducts');
        const totalRevenue = document.getElementById('totalRevenue');
        const totalCustomers = document.getElementById('totalCustomers');
        
        if (totalProducts) totalProducts.textContent = this.products.length;
        if (totalRevenue) totalRevenue.textContent = `$${this.products.reduce((sum, p) => sum + p.price, 0).toLocaleString()}`;
        if (totalCustomers) totalCustomers.textContent = Math.floor(Math.random() * 500 + 200);
    }

    renderProductTable() {
        const tableBody = document.getElementById('productTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = this.products.map(product => `
            <tr>
                <td>${product.icon}</td>
                <td>${product.name}</td>
                <td>$${product.price}</td>
                <td>${product.category}</td>
                <td>${product.sideEffect}</td>
                <td class="table-actions">
                    <button class="btn btn--danger" onclick="shop.deleteProduct(${product.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `).join('');
    }

    addNewProduct(form) {
        const formData = new FormData(form);
        const newProduct = {
            id: Date.now(),
            name: formData.get('name'),
            price: parseInt(formData.get('price')),
            description: formData.get('description'),
            sideEffect: formData.get('sideEffect'),
            icon: formData.get('icon'),
            category: formData.get('category')
        };

        this.products.push(newProduct);
        this.renderProductTable();
        this.renderProducts(); // Update customer view too
        
        // Reset form
        form.reset();
        
        this.playSuccessSound();
        this.showAlert(`✅ ${newProduct.name} added successfully!`);
    }

    deleteProduct(productId) {
        if (confirm('Are you sure you want to delete this product?')) {
            this.products = this.products.filter(p => p.id !== productId);
            this.renderProductTable();
            this.renderProducts();
            this.playNotificationSound();
            this.showAlert('🗑️ Product deleted successfully!');
        }
    }

    // Modal Functions
    showModal(modalId, customContent = null) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        if (customContent) {
            const title = modal.querySelector('h3');
            const message = modal.querySelector('p');
            if (title) title.textContent = customContent.title;
            if (message) message.textContent = customContent.message;
        }

        modal.classList.remove('hidden');
    }

    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.add('hidden');
        });
    }

    // Alert Functions
    showAlert(message, type = 'info') {
        const alertPopup = document.getElementById('alertPopup');
        if (!alertPopup) return;
        
        const alertText = alertPopup.querySelector('.alert-text');
        const alertIcon = alertPopup.querySelector('.alert-icon');
        
        const icons = {
            info: '💡',
            success: '✅',
            warning: '⚠️',
            error: '❌'
        };

        if (alertText) alertText.textContent = message;
        if (alertIcon) alertIcon.textContent = icons[type] || icons.info;
        
        alertPopup.classList.remove('hidden');
        
        setTimeout(() => {
            alertPopup.classList.add('hidden');
        }, 4000);
    }

    scheduleRandomAlerts() {
        const messages = [
            "Side effects may include awkward situations",
            "Powers are non-returnable once opened",
            "Please use superpowers responsibly",
            "Warning: May cause spontaneous heroic acts",
            "Side effects not covered by health insurance"
        ];

        setInterval(() => {
            if (Math.random() < 0.3) { // 30% chance every interval
                const randomMessage = messages[Math.floor(Math.random() * messages.length)];
                this.showAlert(randomMessage, 'warning');
            }
        }, 30000); // Every 30 seconds
    }

    // Animation Functions
    showAddToCartAnimation() {
        const cartToggle = document.getElementById('cartToggle');
        if (cartToggle) {
            cartToggle.style.animation = 'powerPulse 0.5s ease-out';
            
            setTimeout(() => {
                cartToggle.style.animation = '';
            }, 500);
        }
    }

    createParticleEffect() {
        // Create temporary particle container
        const particles = document.createElement('div');
        particles.style.position = 'fixed';
        particles.style.top = '0';
        particles.style.left = '0';
        particles.style.width = '100%';
        particles.style.height = '100%';
        particles.style.pointerEvents = 'none';
        particles.style.zIndex = '1500';
        
        document.body.appendChild(particles);
        
        // Create multiple particles
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.backgroundColor = 'var(--neon-green)';
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = Math.random() * window.innerHeight + 'px';
            particle.style.animation = `powerPulse 2s ease-out forwards`;
            
            particles.appendChild(particle);
        }
        
        setTimeout(() => {
            document.body.removeChild(particles);
        }, 2000);
    }

    // Sound Functions
    playNotificationSound() {
        this.playBeep(220, 0.1, 'sine');
    }

    playSuccessSound() {
        this.playBeep(440, 0.2, 'sine');
        setTimeout(() => this.playBeep(660, 0.2, 'sine'), 100);
    }

    playGlitchSound() {
        this.playBeep(100, 0.1, 'sawtooth');
        setTimeout(() => this.playBeep(150, 0.1, 'sawtooth'), 50);
        setTimeout(() => this.playBeep(200, 0.1, 'sawtooth'), 100);
    }

    playBeep(frequency, duration, waveType = 'sine') {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = frequency;
            oscillator.type = waveType;
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + duration);
        } catch (e) {
            // Fallback for environments where Web Audio API is not available
            console.log('Audio not available');
        }
    }

    // Storage Functions
    saveCartToStorage() {
        try {
            // Note: localStorage not used per requirements, using session-based storage
            window.tempCartStorage = JSON.stringify(this.cart);
        } catch (e) {
            console.log('Storage not available');
        }
    }

    loadCartFromStorage() {
        try {
            return window.tempCartStorage ? JSON.parse(window.tempCartStorage) : [];
        } catch (e) {
            return [];
        }
    }

    // Data Initialization Functions
    getInitialProducts() {
        return [
            {
                id: 1,
                name: "Flight Master",
                price: 999,
                description: "Soar through the skies with complete aerial mastery!",
                sideEffect: "Only works 2 feet above ground",
                icon: "✈️",
                category: "movement"
            },
            {
                id: 2,
                name: "Invisibility Cloak",
                price: 1299,
                description: "Become completely invisible at will!",
                sideEffect: "Only works when nobody is looking at you",
                icon: "👻",
                category: "stealth"
            },
            {
                id: 3,
                name: "Mind Reader Pro",
                price: 1599,
                description: "Read anyone's deepest thoughts and secrets!",
                sideEffect: "Only receive thoughts in Morse code",
                icon: "🧠",
                category: "psychic"
            },
            {
                id: 4,
                name: "Super Strength",
                price: 899,
                description: "Lift cars, punch through walls, be unstoppable!",
                sideEffect: "Can't control gentle touch - everything breaks",
                icon: "💪",
                category: "physical"
            },
            {
                id: 5,
                name: "Telekinesis Master",
                price: 1399,
                description: "Move objects with the power of your mind!",
                sideEffect: "Can only move hamburgers and burger-related items",
                icon: "🔮",
                category: "psychic"
            },
            {
                id: 6,
                name: "Time Travel Device",
                price: 2499,
                description: "Journey through time and change history!",
                sideEffect: "Only travels to embarrassing moments in your past",
                icon: "⏰",
                category: "temporal"
            },
            {
                id: 7,
                name: "Super Speed",
                price: 1199,
                description: "Run faster than lightning across any terrain!",
                sideEffect: "Go completely blind while running",
                icon: "💨",
                category: "movement"
            },
            {
                id: 8,
                name: "Telepathy Headset",
                price: 1099,
                description: "Communicate directly through thoughts!",
                sideEffect: "Can only hear what people think about lunch",
                icon: "📡",
                category: "psychic"
            },
            {
                id: 9,
                name: "Shape Shifter",
                price: 1799,
                description: "Transform into any form you desire!",
                sideEffect: "Can only turn into different types of furniture",
                icon: "🦎",
                category: "transformation"
            },
            {
                id: 10,
                name: "Energy Blast",
                price: 1399,
                description: "Shoot powerful energy beams from your hands!",
                sideEffect: "Only works when you're hiccupping",
                icon: "⚡",
                category: "energy"
            }
        ];
    }

    getInitialBundles() {
        return [
            {
                id: 1,
                name: "Classic Hero Bundle",
                items: ["Flight Master", "Super Strength"],
                freeItem: "Talks to Pigeons",
                discount: 15,
                description: "The essential superhero starter pack!"
            },
            {
                id: 2,
                name: "Mind Powers Bundle",
                items: ["Mind Reader Pro", "Telepathy Headset"],
                freeItem: "Always Knows What Day It Is",
                discount: 20,
                description: "Master the mysteries of the mind!"
            },
            {
                id: 3,
                name: "Stealth Bundle",
                items: ["Invisibility Cloak", "Shape Shifter"],
                freeItem: "Makes Weird Noises When Walking",
                discount: 18,
                description: "Perfect for those who prefer the shadows!"
            }
        ];
    }

    getInitialReviews() {
        return [
            {
                product: "Flight Master",
                customer: "SkyWalker99",
                rating: 4,
                comment: "Great for avoiding puddles! My ankles have never been drier."
            },
            {
                product: "Mind Reader Pro",
                customer: "ThoughtThief",
                rating: 3,
                comment: "Learned Morse code just for this. Worth it. Dot dot dash!"
            },
            {
                product: "Super Strength",
                customer: "GentleGiant",
                rating: 2,
                comment: "Broke 47 door handles this week. Send help."
            },
            {
                product: "Invisibility Cloak",
                customer: "NotThere",
                rating: 5,
                comment: "Finally got some alone time! Wait, can anyone see this review?"
            },
            {
                product: "Telekinesis Master",
                customer: "BurgerMover",
                rating: 4,
                comment: "Perfect for my job at McDonald's! Customers are amazed."
            },
            {
                product: "Time Travel Device",
                customer: "RegretfulUser",
                rating: 1,
                comment: "Keeps taking me back to when I bought this thing. Very meta."
            }
        ];
    }

    getRandomSideEffects() {
        return [
            "Only works during commercial breaks",
            "Causes uncontrollable yodeling",
            "Makes you irresistibly attractive to geese",
            "Only functions while wearing mismatched socks",
            "Activates randomly during important meetings",
            "Works perfectly but only in convenience stores",
            "Comes with an urge to narrate your own life",
            "Only effective against people named Steve",
            "Causes temporary memory loss of the alphabet",
            "Makes you speak only in rhymes for 24 hours",
            "Only works when you're extremely embarrassed",
            "Requires you to do a little dance first",
            "Makes everything taste like vanilla",
            "Only functions during leap years",
            "Causes you to see everything in comic book style"
        ];
    }
}

// Initialize the app when DOM is loaded
let shop;
document.addEventListener('DOMContentLoaded', () => {
    shop = new SuperpowerShop();
});

// Global error handler for graceful degradation
window.addEventListener('error', (event) => {
    console.log('An error occurred, but the shop continues running:', event.error);
});

// Prevent right-click context menu for a more app-like experience
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Add some fun easter eggs
document.addEventListener('click', (e) => {
    if (e.target.textContent && e.target.textContent.includes('⚡')) {
        if (Math.random() < 0.1) { // 10% chance
            e.target.style.animation = 'powerPulse 0.5s ease-out';
            setTimeout(() => {
                e.target.style.animation = '';
            }, 500);
        }
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to toggle cart
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (shop) shop.toggleCart();
    }
    
    // Escape to close modals/cart
    if (e.key === 'Escape') {
        if (shop) {
            shop.closeCart();
            shop.closeAllModals();
        }
    }
});

// Add smooth scrolling behavior
document.documentElement.style.scrollBehavior = 'smooth';