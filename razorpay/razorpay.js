
let checkoutTotal = parseFloat(localStorage.getItem('checkoutTotal'));


if (!checkoutTotal) {
    window.location.href = '../cart/cart.html';
}

document.getElementById('display-total').textContent = '$' + checkoutTotal.toFixed(2);


document.getElementById("rzp-button1").onclick = function (e) {
  var options = {
    key: "rzp_test_PV1oQ0oMtgXOsq",
    amount: Math.round(checkoutTotal * 100), 
    currency: "INR",
    name: "MyShop",
    description: "Cart Checkout",
    theme: {
      color: "#000000",
    },
    image: "https://www.mintformations.co.uk/blog/wp-content/uploads/2020/05/shutterstock_583717939.jpg",
    
    handler: function (response) {
        alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
        
        localStorage.setItem('cart', JSON.stringify([]));
        
       
        localStorage.removeItem('checkoutTotal');
        
        window.location.href = '../shop/shop.html';
    }
  };

  var rzpy1 = new Razorpay(options);
  rzpy1.open();
  e.preventDefault();
};