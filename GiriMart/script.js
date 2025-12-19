/***********************
 CART (localStorage)
***********************/
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/***********************
 50 MATERIALS DATA
***********************/
let materials = [
  { name: "Cotton ", image: "product1.jpg" },
  { name: "Polyester", image: "product2.jpg" },
  { name: "Rayon", image: "product3.jpg" },
  { name: "Shoes", image: "product4.jpg" },
  { name: "Derma Facewash", image: "product5.jpg" },
  { name: "Goggles", image: "product6.jpg" },
  { name: "T-shirt", image: "product7.jpg" },
  { name: "Pant", image: "product8.jpg" },
  { name: "Watch", image: "product9.jpg" },
  { name: "Ring", image: "product10.jpg" },
  { name: "Belts", image: "product11.jpg" },
  { name: "Wallet", image: "product12.jpg" },
  { name: "Parfum", image: "product13.jpg" },
  { name: "Bedsheet", image: "product14.jpg" },
  { name: "Hang Bag", image: "product15.jpg" },
  { name: "Cap", image: "product16.jpg" },
  { name: "Almond", image: "product17.jpg" },
  { name: "Underwear", image: "product18.jpg" },
  { name: "Cycle Helmate", image: "product19.jpg" },
  { name: "Makeup Kit", image: "product20.jpg" },
  { name: "Sneakare Quick Kit +Towel", image: "product21.jpg" },
  { name: "Bluetooth", image: "product22.jpg" },
  { name: "Analog Kitchenware", image: "product23.jpg" },
  { name: "Bag", image: "product24.jpg" },
  { name: "Figs", image: "product25.jpg" },
  { name: "Raisins", image: "product26.jpg" },
  { name: "Dates", image: "product27.jpg" },
  { name: "Notebook", image: "product28.jpg" },
  { name: "Book UPSC", image: "product29.jpg" },
  { name: "sumsung Back Cover", image: "product30.jpg" },
];




/***********************
 PRODUCTS GENERATE
***********************/
let products = materials.map((item, index) => ({
  id: index,
  name: item.name,
  image: item.image,
  price: Math.floor(Math.random() * 699) + 500
}));

/***********************
 LOAD PRODUCTS
***********************/
function loadProducts() {
  let div = document.getElementById("productList");
  if (!div) return;

  div.innerHTML = "";

  products.forEach(product => {
    
    let imgSrc = `./images/${product.image}`;
    

    div.innerHTML += `
      <div class="card">
        <img src="${imgSrc}" alt="${product.name}">
        <h4>${product.name}</h4>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
  
}


/***********************
 ADD TO CART
***********************/
function addToCart(id) {
  let product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart`);
}

/***********************
 SHOW CART
***********************/
function showCart() {
  let cartDiv = document.getElementById("cart");
  if (!cartDiv) return;

  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    cartDiv.innerHTML += `
      <p>
        ${item.name} - ₹${item.price}
        <button onclick="removeItem(${index})">Remove</button>
      </p>
    `;
    total += item.price;
  });

  cartDiv.innerHTML += `<hr><h3>Total: ₹${total}</h3>`;
}

/***********************
 REMOVE ITEM
***********************/
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
}

/***********************
 DUMMY LOGIN
***********************/
function login() {
  alert("Login successful (demo)");
}

/***********************
 AUTO LOAD
***********************/
loadProducts();