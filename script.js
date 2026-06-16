document.addEventListener('DOMContentLoaded', () => {
    // Utility function to format prices in rupees
    function formatPrice(price) {
        return `₹${price.toFixed(2)}`;
    }

    

    // --- Mobile Menu Toggle ---
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }

    // --- Dropdown Functionality ---
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    if (dropdownToggle) {
        dropdownToggle.addEventListener('click', (event) => {
            event.preventDefault();
            const dropdownMenu = dropdownToggle.nextElementSibling;
            if (dropdownMenu && dropdownMenu.classList.contains('dropdown-menu')) {
                dropdownMenu.classList.toggle('show');
            }
        });

        // Close dropdown if clicked outside
        window.addEventListener('click', (event) => {
            if (!event.target.matches('.dropdown-toggle') && !event.target.closest('.dropdown')) {
                const dropdowns = document.querySelectorAll('.dropdown-menu');
                dropdowns.forEach(dropdown => {
                    if (dropdown.classList.contains('show')) {
                        dropdown.classList.remove('show');
                    }
                });
            }
        });
    }

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            const isPageSection = targetElement && targetElement.classList.contains('page-section');

            if (targetElement) {
                if (isPageSection) {
                    hideAllPageSections();
                    targetElement.classList.add('active');
                    document.body.classList.add('no-scroll');
                } else {
                    hideAllPageSections();
                    document.body.classList.remove('no-scroll');
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }

                // Close mobile menu after clicking a link
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                }
            }
        });
    });

    // --- Animate on Scroll ---
    const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                if (entry.target.classList.contains('animate-stagger')) {
                    const parent = entry.target.closest('.category-grid, .product-grid');
                    if (parent) {
                        Array.from(parent.children).forEach((child, index) => {
                            setTimeout(() => {
                                child.classList.add('fade-in-up');
                            }, index * 100);
                        });
                    }
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateOnScrollElements.forEach(element => {
        observer.observe(element);
    });



document.getElementById('loginForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  const response = await fetch('http://localhost:5000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  const data = await response.json();
  document.getElementById('loginMessage').innerText = data.message;
});

document.getElementById('registerForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  const name = document.getElementById('registerName').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;

  const response = await fetch('http://localhost:5000/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });

  const data = await response.json();
  document.getElementById('registerMessage').innerText = data.message;
});


    // --- Process Section Popup ---
    const stepCards = document.querySelectorAll('.process-steps .step-card');
    const processDetailPopup = document.getElementById('processDetailPopup');
    const closePopupBtn = processDetailPopup ? processDetailPopup.querySelector('.close-popup-btn') : null;
    const popupTitle = processDetailPopup ? document.getElementById('popupTitle') : null;
    const popupDescription = processDetailPopup ? document.getElementById('popupDescription') : null;
    const popupImage = processDetailPopup ? document.getElementById('popupImage') : null;

    const processDetails = {
        '1': {
            title: 'Stage 1: The Spark of Inspiration',
            description: 'Our artists draw inspiration from nature, culture, and emotion. Every piece begins as a concept, meticulously sketched and refined on paper.',
            image: 'images/process-sketch.jpg'
        },
        '2': {
            title: 'Stage 2: Mindful Material Sourcing',
            description: 'We prioritize ethical and sustainable sourcing. From recycled metals to responsibly harvested wood, our materials are chosen for their quality and minimal environmental impact.',
            image: 'images/process-sourcing.jpg'
        },
        '3': {
            title: 'Stage 3: Hands-On Artisan Crafting',
            description: 'Here, the magic happens. Our skilled artisans employ traditional techniques passed down through generations, combined with innovative methods, to bring designs to life. Each knot, stroke, and carve is done with precision and passion.',
            image: 'images/process-crafting.jpg'
        },
        '4': {
            title: 'Stage 4: Meticulous Refinement & Quality Check',
            description: 'Before any piece leaves our studio, it undergoes rigorous quality checks. We ensure every detail is perfect, from smooth finishes to secure settings, guaranteeing lasting beauty and durability.',
            image: 'images/process-refinement.jpg'
        },
        '5': {
            title: 'Stage 5: Thoughtful Presentation & Delivery',
            description: 'Your handcrafted treasure is carefully packaged, ready to be unwrapped and cherished. We ensure it reaches you safely, reflecting the care put into its creation.',
            image: 'images/process-delivery.jpg'
        }
    };

    stepCards.forEach(card => {
        card.addEventListener('click', () => {
            const step = card.dataset.step;
            const detail = processDetails[step];

            if (detail && processDetailPopup) {
                popupTitle.textContent = detail.title;
                popupDescription.textContent = detail.description;
                popupImage.src = detail.image;
                popupImage.alt = detail.title;
                processDetailPopup.classList.add('show');
                document.body.classList.add('no-scroll');
            }
        });
    });

    if (closePopupBtn) {
        closePopupBtn.addEventListener('click', () => {
            if (processDetailPopup) {
                processDetailPopup.classList.remove('show');
                document.body.classList.remove('no-scroll');
            }
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target === processDetailPopup) {
            processDetailPopup.classList.remove('show');
            document.body.classList.remove('no-scroll');
        }
    });

   const products = [
  {
    name: "Hand-Made Jhumar",
    image: "Hand-Made Jhumar.png",
    price: 699,
    link: "Hand-Made Jhumar.png"
  },
  {
    name: "Jhumar with unique Design",
    image: "Jhumar with unique Design.png",
    price: 699,
    link: "Jhumar with unique Design.png"
  },
  {
    name: "Customized-Jhumar",
    image: "Customized-Jhumar.png",
    price: 399,
    link: "Customized-Jhumar.png"
  },
  {
    name: "Jhumar-with green multi-color",
    image: "Jhumar with multi-color.png",
    price: 499,
    link: "Jhumar with multi-color.png"
  },
  {
    name: "Hand-Made Multi-Colored Hand-Bag",
    image: "Hand-Made Multi-Colored Hand-Bag.png",
    price: 1599,
    link: "Hand-Made Multi-Colored Hand-Bag.png"
  },
  {
    name: "Hand-Made Hand-Bag",
    image: "Hand-Made Hand-Bag.png",
    price: 699,
    link: "Hand-Made Hand-Bag.png"
  },
  {
    name: "Hand-Made with Unique flower Design",
    image: "Hand-Made with Unique flower Design.png",
    price: 599,
    link: "Hand-Made with Unique flower Design.png"
  },
  {
    name: "Hand-Made Wool Key-chain",
    image: "Hand-Made Wool Key-chain.png",
    price: 199,
    link: "Hand-Made Wool Key-chain.png"
  },
  {
    name: "Hand-Made Doremon Key-Chain",
    image: "Hand-Made Doremon Key-Chain.jpg",
    price: 199,
    link: "Hand-Made Doremon Key-Chain .jpg"
  },
  {
    name: "Hand-Made Cozy Jhumar",
    image: "Hand-Made Cozy Jhumar.jpg",
    price: 799,
    link: "Hand-Made Cozy Jhumar.jpg"
  }
];

    const searchIcon = document.querySelector('.search-icon');
    const searchOverlay = document.getElementById('searchOverlay');
    const closeSearchBtn = document.getElementById('closeSearchBtn');
    const searchInput = document.getElementById('searchInput');
    const executeSearchBtn = document.getElementById('executeSearchBtn');
    const searchResultsDiv = document.getElementById('searchResults');

    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        searchResultsDiv.innerHTML = '';

        if (query.length < 2) {
            searchResultsDiv.innerHTML = '<p class="no-results-message">Keep typing for more results!</p>';
            return;
        }

        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(query)
        );

        if (filteredProducts.length > 0) {
            filteredProducts.forEach(product => {
                const resultItem = document.createElement('a');
                resultItem.href = product.link;
                resultItem.classList.add('search-result-item');
                resultItem.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <div class="search-product-info">
                        <h4>${product.name}</h4>
                        <p>${formatPrice(product.price)}</p>
                    </div>
                `;
                searchResultsDiv.appendChild(resultItem);
            });
        } else {
            searchResultsDiv.innerHTML = `<p class="no-results-message">No results found for "${query}".</p>`;
        }
    }

    if (searchIcon && searchOverlay) {
        searchIcon.addEventListener('click', (e) => {
            e.preventDefault();
            hideAllPageSections();
            searchOverlay.classList.add('active');
            document.body.classList.add('no-scroll');
            searchInput.focus();
        });
    }

    if (closeSearchBtn) {
        closeSearchBtn.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
            document.body.classList.remove('no-scroll');
            searchInput.value = '';
            searchResultsDiv.innerHTML = '<p class="no-results-message">Type to search for amazing crafts!</p>';
        });
    }

    if (searchOverlay) {
        searchOverlay.addEventListener('click', (event) => {
            if (event.target === searchOverlay) {
                searchOverlay.classList.remove('active');
                document.body.classList.remove('no-scroll');
                searchInput.value = '';
                searchResultsDiv.innerHTML = '<p class="no-results-message">Type to search for amazing crafts!</p>';
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    if (executeSearchBtn) {
        executeSearchBtn.addEventListener('click', performSearch);
    }



let filteredProducts = [...products];
let currentPage = 1;
const productsPerPage = 6;

const categoryFilter = document.getElementById("categoryFilter");
const priceSort = document.getElementById("priceSort");
const productContainer = document.getElementById("productContainer");
const prevPageBtn = document.getElementById("prevPage");
const nextPageBtn = document.getElementById("nextPage");
const pageIndicator = document.getElementById("pageIndicator");

// Extract category from product name for filtering
function getCategory(name) {
  if (name.toLowerCase().includes("jhumar")) return "Jhumar";
  if (name.toLowerCase().includes("bag")) return "Bag";
  if (name.toLowerCase().includes("key")) return "Key-chain";
  return "Other";
}

// Render Products
function renderProducts() {
  productContainer.innerHTML = "";

  const startIndex = (currentPage - 1) * productsPerPage;
  const paginated = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  if (paginated.length === 0) {
    productContainer.innerHTML = "<p>No products found.</p>";
    return;
  }

  paginated.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <a href="${p.link}" target="_blank">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
      </a>
      <button class="btn btn-add-to-cart">Add to Cart</button>
    `;
    productContainer.appendChild(card);
  });

  pageIndicator.textContent = currentPage;
}

// Apply Filter and Sort
function applyFiltersAndSort() {
  const selectedCategory = categoryFilter.value;
  const selectedSort = priceSort.value;

  filteredProducts = products.filter(p => {
    const cat = getCategory(p.name);
    return selectedCategory === "" || cat === selectedCategory;
  });

  if (selectedSort === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (selectedSort === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  currentPage = 1;
  renderProducts();
}

// Pagination Controls
prevPageBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderProducts();
  }
});
nextPageBtn.addEventListener("click", () => {
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    renderProducts();
  }
});

// Filters and Sort Events
categoryFilter.addEventListener("change", applyFiltersAndSort);
priceSort.addEventListener("change", applyFiltersAndSort);

// Initial Load
applyFiltersAndSort();


    // --- Cart Functionality ---
    const cartIcon = document.querySelector('.cart-icon');
    const cartCountSpan = document.querySelector('.cart-count');
    const cartPage = document.getElementById('cart-page');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartSummary = document.getElementById('cartSummary');
    const cartSubtotalSpan = document.getElementById('cartSubtotal');
    const cartTotalSpan = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');

    let cart = JSON.parse(localStorage.getItem('sabCraftCart')) || [];

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountSpan.textContent = totalItems;
        cartCountSpan.style.display = totalItems > 0 ? 'block' : 'none';
    }

    function saveCart() {
        localStorage.setItem('sabCraftCart', JSON.stringify(cart));
        updateCartCount();
        renderCartItems();
    }

    function renderCartItems() {
        if (!cartItemsContainer) return;

        cartItemsContainer.innerHTML = '';

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart-message">
                    <i class="fas fa-shopping-basket"></i>
                    <p>Your cart is currently empty. <br> Time to discover some art!</p>
                    <a href="#products" class="btn btn-primary mt-3">Start Shopping</a>
                </div>
            `;
            cartSummary.style.display = 'none';
        } else {
            cartSummary.style.display = 'block';
            let subtotal = 0;

            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;

                const cartItemDiv = document.createElement('div');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.innerHTML = `
                    <div class="cart-item-details">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="item-info">
                            <h4>${item.name}</h4>
                            <p>Price: ${formatPrice(item.price)}</p>
                        </div>
                    </div>
                    <div class="cart-item-controls">
                        <div class="quantity-control">
                            <button class="decrease-qty" data-id="${item.id}">-</button>
                            <input type="number" value="${item.quantity}" min="1" class="item-qty-input" data-id="${item.id}">
                            <button class="increase-qty" data-id="${item.id}">+</button>
                        </div>
                        <span class="cart-item-price">${formatPrice(itemTotal)}</span>
                        <button class="remove-item-btn" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItemDiv);
            });

            cartSubtotalSpan.textContent = formatPrice(subtotal);
            const shippingCost = 0; // Free shipping
            cartTotalSpan.textContent = formatPrice(subtotal + shippingCost);
            checkoutBtn.disabled = false;
        }

        addCartItemEventListeners();
    }

    function addCartItemEventListeners() {
        document.querySelectorAll('.decrease-qty').forEach(button => {
            button.onclick = (e) => {
                const id = e.target.dataset.id;
                const item = cart.find(i => i.id === id);
                if (item && item.quantity > 1) {
                    item.quantity--;
                    saveCart();
                }
            };
        });

        document.querySelectorAll('.increase-qty').forEach(button => {
            button.onclick = (e) => {
                const id = e.target.dataset.id;
                const item = cart.find(i => i.id === id);
                if (item) {
                    item.quantity++;
                    saveCart();
                }
            };
        });

        document.querySelectorAll('.item-qty-input').forEach(input => {
            input.onchange = (e) => {
                const id = e.target.dataset.id;
                let newQty = parseInt(e.target.value);
                const item = cart.find(i => i.id === id);
                if (item && !isNaN(newQty) && newQty >= 1) {
                    item.quantity = newQty;
                } else if (item) {
                    item.quantity = 1;
                    e.target.value = 1;
                }
                saveCart();
            };
        });

        document.querySelectorAll('.remove-item-btn').forEach(button => {
            button.onclick = (e) => {
                const id = e.target.dataset.id || e.target.closest('button').dataset.id;
                cart = cart.filter(item => item.id !== id);
                saveCart();
            };
        });
    }

    // Add to cart button listener on product cards
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            if (productCard) {
                const id = productCard.dataset.id;
                const name = productCard.dataset.name;
                const price = parseFloat(productCard.dataset.price);
                const image = productCard.dataset.image;

                const existingItem = cart.find(item => item.id === id);

                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    cart.push({ id, name, price, image, quantity: 1 });
                }

                saveCart();
                

            }
        });
    });

    // Helper functions
    function hideAllPageSections() {
        document.querySelectorAll('.page-section').forEach(section => {
            section.classList.remove('active');
        });
        document.body.classList.remove('no-scroll');
    }

    // Initial cart load and render
    updateCartCount();

    // Handle initial hash to show correct page on load if directly linked
    const initialHash = window.location.hash;
    if (initialHash) {
        const targetElement = document.querySelector(initialHash);
        if (targetElement && targetElement.classList.contains('page-section')) {
            hideAllPageSections();
            targetElement.classList.add('active');
            if (initialHash === '#cart-page') {
                renderCartItems();
            }
        }
    }

    
});