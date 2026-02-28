const galleryData = [
    { type: 'birthday', img: 'assets/bakery_local_1.jpg', label: 'Bakery Display' },
    { type: 'wedding', img: 'assets/bakery_local_2.jpg', label: 'Store Interior' },
    { type: 'couples', img: 'assets/bakery_local_3.jpg', label: 'Cake Showcase' },
];

const galleryGrid = document.getElementById('gallery-grid');

function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';
    galleryData.forEach((item, index) => {
        if (filter === 'all' || item.type === filter) {
            const div = document.createElement('div');
            div.className = `gallery-item float-anim-${(index % 3) + 1}`;
            div.innerHTML = `<img src="${item.img}" alt="${item.label}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 15px;">`;
            galleryGrid.appendChild(div);
        }
    });
}

// Filter Logic
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        renderGallery(btn.dataset.filter);
    });
});

// Initial Render
renderGallery();

// --- NEW: Shopping Cart Logic ---
let cart = [];
const cartCount = document.querySelector('.cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItemsList = document.getElementById('cart-items-list');
const cartTotalPrice = document.getElementById('cart-total-price');

function updateCartUI() {
    cartCount.innerText = cart.length;
    cartItemsList.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p>Your cart is empty!</p>';
    } else {
        cart.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.style.display = 'flex';
            div.style.justifyContent = 'space-between';
            div.style.marginBottom = '10px';
            div.innerHTML = `
                <span>${item.name}</span>
                <span>₹${item.price} <button onclick="removeFromCart(${index})" style="background:none; border:none; cursor:pointer;">❌</button></span>
            `;
            cartItemsList.appendChild(div);
            total += item.price;
        });
    }
    cartTotalPrice.innerText = `₹${total}`;
}

window.addToCart = function (name, price) {
    cart.push({ name, price });
    updateCartUI();
    // Subtle animation
    document.getElementById('cart-toggle').style.transform = 'scale(1.2)';
    setTimeout(() => { document.getElementById('cart-toggle').style.transform = 'scale(1)'; }, 200);
}

window.removeFromCart = function (index) {
    cart.splice(index, 1);
    updateCartUI();
}

document.getElementById('cart-toggle').addEventListener('click', () => {
    cartModal.style.display = 'block';
});

document.querySelector('.close-modal').addEventListener('click', () => {
    cartModal.style.display = 'none';
});

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return alert("Your cart is empty!");
    let message = "Hello M.Bcraft! I'd like to order:\n";
    cart.forEach(item => {
        message += `- ${item.name} (₹${item.price})\n`;
    });
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    message += `\nTotal: ₹${total}`;
    window.open(`https://wa.me/919954883101?text=${encodeURIComponent(message)}`, '_blank');
});

// Add "Add to Cart" buttons to all product cards
document.querySelectorAll('.product-card').forEach(card => {
    const title = card.querySelector('h3').innerText;
    const pricingItems = card.querySelectorAll('.price');

    if (pricingItems.length > 0) {
        pricingItems.forEach(pItem => {
            const priceText = pItem.innerText;
            // Check if it's a specific price (e.g., "1 kg: ₹800" or "Price: ₹50")
            if (priceText.includes('₹')) {
                const priceMatch = priceText.match(/₹(\d+)/);
                if (priceMatch) {
                    const price = parseInt(priceMatch[1]);
                    const labelMatch = priceText.split(':');
                    const label = labelMatch.length > 1 ? labelMatch[0].trim() : "Price";

                    const btn = document.createElement('button');
                    btn.className = 'cta-button primary full-width';
                    btn.style.marginTop = '10px';
                    btn.innerText = `Add ${label}`;
                    btn.onclick = () => addToCart(`${title} (${label})`, price);
                    card.appendChild(btn);
                }
            } else {
                // If it's something like "Custom Pricing", just add a general order button
                const btn = document.createElement('button');
                btn.className = 'cta-button primary full-width';
                btn.style.marginTop = '15px';
                btn.innerText = 'Order Now';
                btn.onclick = () => window.open('https://wa.me/919954883101', '_blank');
                card.appendChild(btn);
            }
        });
    } else {
        // Fallback for cards without .price (like old party items or items without pricing-info yet)
        const btn = document.createElement('button');
        btn.className = 'cta-button primary full-width';
        btn.style.marginTop = '15px';
        btn.innerText = 'Enquire Now';
        btn.onclick = () => window.open('https://wa.me/919954883101', '_blank');
        card.appendChild(btn);
    }
});

// --- NEW: AI Assistant Logic ---
const chatHandler = document.getElementById('ai-chat-handler');
const chatToggle = document.querySelector('.toggle-chat');
const chatHeader = document.querySelector('.chat-header');
const chatConversation = document.getElementById('chat-conversation');
const chatInput = document.getElementById('chat-input');
const sendChat = document.getElementById('send-chat');

chatHeader.addEventListener('click', () => {
    chatHandler.classList.toggle('ai-chat-minimized');
    chatHandler.classList.toggle('ai-chat-expanded');
    chatToggle.innerText = chatHandler.classList.contains('ai-chat-expanded') ? '▼' : '▲';
});

function addMessage(text, role) {
    const msg = document.createElement('div');
    msg.className = `${role}-message`;
    msg.innerText = text;
    chatConversation.appendChild(msg);
    chatConversation.scrollTop = chatConversation.scrollHeight;
}

sendChat.addEventListener('click', handleUserChat);
chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleUserChat(); });

function handleUserChat() {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    chatInput.value = '';

    // Simple Bot Logic
    setTimeout(() => {
        let response = "I'm still learning, but I can help you find cakes! You can check our Gallery for designs or add items to your cart. Is there a specific cake type you like?";
        const lowText = text.toLowerCase();

        if (lowText.includes('price') || lowText.includes('cost')) {
            response = "Our cakes start at ₹300 per kg. Custom theme cakes range between ₹400-₹600 depending on the design. Which one would you like to know more about?";
        } else if (lowText.includes('birthday')) {
            response = "We make amazing birthday cakes! Check out our Gallery for ideas, or I can recommend a classic Chocolate or Red Velvet!";
        } else if (lowText.includes('order')) {
            response = "You can add items to your cart and click 'Checkout' or just click the WhatsApp button to chat with our team directly!";
        }

        addMessage(response, 'bot');
    }, 600);
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Initial Setup
console.log("M.Bcraft Bakery logic initialized!");
