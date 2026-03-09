document.getElementById("checkoutForm").addEventListener("submit",function(e){
e.preventDefault()
localStorage.removeItem("cart")
document.getElementById("orderMessage").innerText="Order placed successfully! We will contact you."
})