let currUser = JSON.parse(localStorage.getItem('currUser'));

if (!currUser) {
    window.location.href = '../login/login.html';
} else {

    const cartGrid = document.getElementById('cart-grid');
    const checkoutList = document.getElementById('checkout-list');
    const totalPriceEl = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function renderCart() {
        cartGrid.innerHTML = '';
        checkoutList.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartGrid.innerHTML = '<div class="empty-cart-msg">Your cart is empty. Go add some products!</div>';
            totalPriceEl.textContent = '$0.00';
            return;
        }

        cart.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'cart-item';
            
            const shortTitle = item.title.length > 20 ? item.title.substring(0, 20) + '...' : item.title;

            card.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-info">
                    <p>Title : ${shortTitle}</p>
                    <p>Price : $${item.price}</p>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove From Cart</button>
            `;
            cartGrid.appendChild(card);

            const row = document.createElement('div');
            row.className = 'checkout-row';
            
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            let listTitle = `${index + 1}. ${shortTitle}`;
            if (item.quantity > 1) {
                listTitle += ` (x${item.quantity})`;
            }

            row.innerHTML = `
                <span>${listTitle}</span>
                <span>$${itemTotal.toFixed(2)}</span>
            `;
            checkoutList.appendChild(row);
        });

      
        totalPriceEl.textContent = `$${total.toFixed(2)}`;
    }

    window.removeFromCart = function(id) {
        
        cart = cart.filter(item => item.id !== id);
       
        localStorage.setItem('cart', JSON.stringify(cart));
        
      
        renderCart();
    }

    
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Your cart is already empty!");
            return;
        }
        
        let finalTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        localStorage.setItem('checkoutTotal', finalTotal);
        window.location.href = '../razorpay/razorpay.html';
        
       
    });

   
    renderCart();
}