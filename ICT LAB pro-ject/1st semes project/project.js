let cart = [];
function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}
// IZHAR KHAN REG NO FA:BS:SE:05
function updateCart() {
    let cartList = document.getElementById("cartList");
    let total = 0;
    cartList.innerHTML = "";
    cart.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item.name + " - $" + item.price;
        cartList.appendChild(li);
        total += item.price;
    });
    document.getElementById("total").innerText = total.toFixed(2);
}
function placeOrder() {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message");
    if (cart.length === 0) {
        message.innerText = "Cart is empty!";
        message.style.color = "red";
        return;
    }
    if (name === "" || phone === "") {
        message.innerText = "Please enter name and phone!";
        message.style.color = "red";
        return;
    }
    message.innerText = "Order placed successfully!";
    message.style.color = 'blue';
    cart = [];
    updateCart();
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
}