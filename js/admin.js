function addProduct(){
const name=document.getElementById("prodName").value
const price=document.getElementById("prodPrice").value
const category=document.getElementById("prodCategory").value
const img=document.getElementById("prodImg").value
products.push({name,price,category,img})
localStorage.setItem("products",JSON.stringify(products))
alert("Product added")
displayProducts(products)
const adminDiv=document.getElementById("adminProducts")
if(adminDiv){
adminDiv.innerHTML=""
products.forEach((p,i)=>{
const div=document.createElement("div")
div.innerHTML=`${p.name} - MK ${p.price} <button onclick="removeAdminProduct(${i})">Remove</button>`
adminDiv.appendChild(div)
})
}
}
function removeAdminProduct(i){
products.splice(i,1)
localStorage.setItem("products",JSON.stringify(products))
location.reload()
}