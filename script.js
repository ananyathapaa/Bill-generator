const items = [
  {
    id: 1,
    name: "Coffee",
    price: 120,
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200",
  },
  {
    id: 2,
    name: "Cold Coffee",
    price: 180,
    img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=200",
  },
  {
    id: 3,
    name: "Sandwich",
    price: 150,
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=200",
  },
  {
    id: 4,
    name: "Burger",
    price: 200,
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200",
  },
  {
    id: 5,
    name: "Pasta",
    price: 220,
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200",
  },
];

const cart = new Map();
const menuContainer = document.getElementById("menu");
const billContainer = document.getElementById("bill");
const totalEl = document.getElementById("total");
const payBtn = document.getElementById("payBtn");
const modalOverlay = document.getElementById("modalOverlay");
const modalMessage = document.getElementById("modalMessage");
const modalTitle = document.getElementById("modalTitle");

function showModal(title, message) {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modalOverlay.style.display = "flex";
}

function closeModal() {
  modalOverlay.style.display = "none";
}

function renderMenu() {
  menuContainer.innerHTML = "";
  items.forEach((item) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
            <img src="${item.img}" class="item-img" alt="${item.name}">
            <div class="item-info">
              <span class="name">${item.name}</span>
              <span class="price">₹${item.price}</span>
            </div>
          `;
    const btn = document.createElement("button");
    btn.className = "add-btn";
    btn.textContent = "Add";
    btn.onclick = () => addItem(item.id);
    div.append(btn);
    menuContainer.appendChild(div);
  });
}

function addItem(id) {
  if (cart.has(id)) {
    cart.get(id).qty++;
  } else {
    const item = items.find((i) => i.id === id);
    cart.set(id, { ...item, qty: 1 });
  }
  renderBill();
}

function increaseQty(id) {
  cart.get(id).qty++;
  renderBill();
}

function decreaseQty(id) {
  const item = cart.get(id);
  item.qty--;
  if (item.qty === 0) cart.delete(id);
  renderBill();
}

function renderBill() {
  billContainer.innerHTML = "";
  let total = 0;
  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "bill-item";
    row.innerHTML = `
            <span style="font-weight: 500">${item.name}</span>
            <div class="qty-controls">
              <button class="qty-btn" onclick="decreaseQty(${item.id})">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" onclick="increaseQty(${item.id})">+</button>
            </div>
          `;
    billContainer.appendChild(row);
    total += item.price * item.qty;
  });
  totalEl.textContent = total;
}

payBtn.onclick = () => {
  if (cart.size === 0) {
    showModal("Empty Cart", "Please select some items first!");
    return;
  }
  showModal(
    "Success!",
    "Your bill has been generated and sent to the kitchen.",
  );
  cart.clear();
  renderBill();
};

renderMenu();
