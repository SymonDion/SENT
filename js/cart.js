let cart=JSON.parse(localStorage.getItem("cart"))||[]
function addToCart(index){
cart.push(products[index])
localStorage.setItem("cart",JSON.stringify(cart))
updateCartCount()
alert("Added to cart")
}
function updateCartCount(){
const count=document.getElementById("cartCount")
if(count) count.innerText=cart.length
}
updateCartCount()
// Display cart items in cart.html
const cartItems=document.getElementById("cartItems")
if(cartItems){
cartItems.innerHTML=""
let total=0
cart.forEach((item,i)=>{
const div=document.createElement("div")
div.innerHTML=`${item.name} - MK ${item.price} <button onclick="removeItem(${i})">❌Remove🚯</button>`
cartItems.appendChild(div)
total+=item.price
})
document.getElementById("totalPrice").innerText="Total: MK "+total
}
function removeItem(i){
cart.splice(i,1)
localStorage.setItem("cart",JSON.stringify(cart))
location.reload()
}