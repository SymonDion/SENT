let products = [
{name:"Smartphone",price:250000,category:"Electronics",img:"img/ph1.jpeg"},
{name:"Laptop",price:850000,category:"Electronics",img:"img/lap2.jpeg"},
{name:"T-Shirt",price:2500,category:"Clothes",img:"img/ts5.jpeg"},
{name:"Phones",price:120000,category:"Accessories",img:"img/ph2.jpeg"},
{name:"Smart ",price:200000,category:"Electronics",img:"img/ph3.jpeg"},
{name:"Sunglasses",price:3500,category:"Accessories",img:"img/ts3.jpeg"},
]
const container=document.getElementById("productContainer")
function displayProducts(list){
container.innerHTML=""
list.forEach((product,index)=>{
const card=document.createElement("div")
card.className="product"
card.innerHTML=`
<img src="${product.img}" alt="${product.name}">
<h3>${product.name}</h3>
<p>MK ${product.price}</p>
<p>${product.category}</p>
<button onclick="addToCart(${index})">Add To Cart</button>
`
container.appendChild(card)
})
}
displayProducts(products)
function filterCategory(cat){
if(cat==="All") displayProducts(products)
else displayProducts(products.filter(p=>p.category===cat))
}
document.getElementById("searchInput").addEventListener("input",function(){
const term=this.value.toLowerCase()
displayProducts(products.filter(p=>p.name.toLowerCase().includes(term)))
})