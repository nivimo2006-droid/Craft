const products = [
  {name:"Gold Drop Earrings", price:250, img:"https://picsum.photos/300?random=1"},
  {name:"Beaded Earrings", price:180, img:"https://picsum.photos/300?random=2"},
  {name:"Pearl Hoops", price:300, img:"https://picsum.photos/300?random=3"},
  {name:"Silver Studs", price:150, img:"https://picsum.photos/300?random=4"},
  {name:"Designer Earrings", price:350, img:"https://picsum.photos/300?random=5"},
  {name:"Clay Earrings", price:270, img:"https://picsum.photos/300?random=6"},
  {name:"Thread Earrings", price:200, img:"https://picsum.photos/300?random=7"},
  {name:"Stone Earrings", price:260, img:"https://picsum.photos/300?random=8"},
  {name:"Traditional Jhumka", price:320, img:"https://picsum.photos/300?random=9"},
  {name:"Fashion Earrings", price:190, img:"https://picsum.photos/300?random=10"},

  {name:"Wall Hanging Craft", price:400, img:"https://picsum.photos/300?random=11"},
  {name:"Paper Flower Art", price:220, img:"https://picsum.photos/300?random=12"},
  {name:"Wooden Art Decor", price:600, img:"https://picsum.photos/300?random=13"},
  {name:"DIY Gift Craft", price:280, img:"https://picsum.photos/300?random=14"},
  {name:"Fabric Craft", price:420, img:"https://picsum.photos/300?random=15"},
  {name:"Thread Art", price:350, img:"https://picsum.photos/300?random=16"},
  {name:"Recycled Craft", price:240, img:"https://picsum.photos/300?random=17"},
  {name:"Decor Craft", price:380, img:"https://picsum.photos/300?random=18"},
  {name:"Handmade Art Piece", price:550, img:"https://picsum.photos/300?random=19"},
  {name:"Home Decor Craft", price:500, img:"https://picsum.photos/300?random=20"}
];

let total = 0;

const productList = document.getElementById("product-list");

products.forEach(p => {
  productList.innerHTML += `
    <div class="card">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart('${p.name}', ${p.price})">Order</button>
    </div>
  `;
});

function addToCart(name, price) {
  const li = document.createElement("li");
  li.textContent = `${name} - ₹${price}`;
  document.getElementById("cart-items").appendChild(li);
  total += price;
  document.getElementById("total").textContent = total;
  document.getElementById("msg").textContent = name + " added!";
}

function placeOrder() {
  if (total === 0) {
    document.getElementById("msg").textContent = "Cart is empty!";
    return;
  }
  document.getElementById("msg").textContent = "🎉 Order placed successfully!";
  document.getElementById("cart-items").innerHTML = "";
  document.getElementById("total").textContent = 0;
  total = 0;
}
