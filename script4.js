const products = [

{
id:1,
name:"Laptop",
category:"Electronics",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
},

{
id:2,
name:"Smartphone",
category:"Electronics",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
},

{
id:3,
name:"T-Shirt",
category:"Fashion",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
},

{
id:4,
name:"Headphones",
category:"Electronics",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
},

{
id:5,
name:"Watch",
category:"Fashion",
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
},

{
id:6,
name:"Shoes",
category:"Fashion",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
},

{
id:7,
name:"Camera",
category:"Electronics",
image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
},

{
id:8,
name:"Backpack",
category:"Fashion",
image:"https://images.unsplash.com/photo-1542291026-1534a3c9f0b6?w=500"
}

];

let cart=[];

const productsDiv=document.getElementById("products");

function display(data){

productsDiv.innerHTML="";

data.forEach(product=>{

productsDiv.innerHTML+=`

<div class="card">

<img src="${product.image}" alt="${product.name}">

<h3>${product.name}</h3>

<p>${product.category}</p>

<button onclick="addToCart('${product.name}')">
Add To Cart
</button>

</div>

`;

});

}

display(products);

function addToCart(name){

cart.push(name);

updateCart();

}

function updateCart(){

const list=document.getElementById("cartItems");

list.innerHTML="";

cart.forEach(item=>{

list.innerHTML+=<li>${item}</li>;

});

document.getElementById("count").innerText=cart.length;

}

document.getElementById("search").addEventListener("keyup",function(){

let text=this.value.toLowerCase();

let filtered=products.filter(product=>
product.name.toLowerCase().includes(text)
);

display(filtered);

});

document.getElementById("category").addEventListener("change",function(){

let value=this.value;

if(value==="All"){

display(products);
return;

}

let filtered=products.filter(product=>
product.category===value
);

display(filtered);

});