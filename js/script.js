const products = [
    { id: 1, name: "Minyak Goreng 1 Liter", price: 15000, img: "https://via.placeholder.com/300x200?text=Minyak+Goreng" },
    { id: 2, name: "Gula ku", price: 13000, img: "https://via.placeholder.com/300x200?text=Gula+Ku" },
    { id: 3, name: "Beras Premium 5kg", price: 65000, img: "https://via.placeholder.com/300x200?text=Beras+Premium"},
];

const productList = document.getElementById("product-list");
if (productList) {
  products.forEach(p => {
    productList.innerHTML += `
     <div class="col-md-4 mb-4">
      <div class="card shadow-sm">
       <img-src="${p.img}" class="card-img-top" alt="${p.name}">
       <div class="card-body">
        <h5>${p.name}</h5>
        <p>Rp ${p.price.toLocaleString()}</p>
        <div class="d-flex">
         <input type="number" id="qty-${p.id}" class="form-control me-2" value="1">
         <button class="btn btn-success" onclick="addToCart(${p.id})">tambah</button>
        </div>
      </div>
    </div>
  </div>
  `;

  });
}

function addToCart(id){
    const qty = parseInt(document.getElementById(`qty-${id}`).value);
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

  if (existing) {
        existing.qty += qty;
  } else {
        cart.push({ ...product, qty });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} berhasil di tambahkan ke keranjang!`);
}
const cartItems = document.getElementById("cart-items");

  function renderCart(){
}

if (cartItems) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        cartItems.innerHTML = `<p>keranjang masih kosong belum di pesan.</p>`;
    } else {
        let total = 0;
        cartItems.innerHTML = `
         <table class="table table-bordered">
         <thead><tr><th>produk</th><th>Qty</th><th>Harga</th><th>Subtotal</th></tr></thead>
         <tbody>
          ${cart.map(item => {
            const subtotal = item.price * item.qty;
            total += subtotal;
            return `<tr><td>${item.name}</td><td>${item.qty}</td><td>Rp ${item.price.toLocaleString()}</td><td>Rp ${subtotal.toLocaleString()}</td></tr>`;
          }).join("")}
          <tr><td colspan="3" class="text-end fw-bold">Total</td><td>Rp ${total.toLocaleString()}</td></tr>
        </tbody>
       </table>
     `;
    }
}


5