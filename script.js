
const categories = ["전체", "밥류", "찌개류", "고기류", "면류", "돈까스류"];

const menus = [
  { name: "제육덮밥", category: "밥류", price: 9000 },
  { name: "비빔밥", category: "밥류", price: 8500 },
  { name: "참치마요덮밥", category: "밥류", price: 7500 },

  { name: "김치찌개", category: "찌개류", price: 9000 },
  { name: "된장찌개", category: "찌개류", price: 8500 },
  { name: "순두부찌개", category: "찌개류", price: 9000 },

  { name: "불고기", category: "고기류", price: 12000 },
  { name: "갈비찜", category: "고기류", price: 15000 },
  { name: "제육볶음", category: "고기류", price: 10000 },

  { name: "냉면", category: "면류", price: 8500 },
  { name: "잔치국수", category: "면류", price: 7000 },
  { name: "비빔국수", category: "면류", price: 7500 },

  { name: "등심돈까스", category: "돈까스류", price: 10000 },
  { name: "치즈돈까스", category: "돈까스류", price: 11000 },
  { name: "고구마돈까스", category: "돈까스류", price: 11000 }
];

let selectedCategory = "전체";
let cart = [];

function showCategories() {
  const area = document.getElementById("category-buttons");
  if (!area) return;

  area.innerHTML = categories.map(category => `
    <button
      class="category-button"
      onclick="selectCategory('${category}')">
      ${category}
    </button>
  `).join("");
}

function selectCategory(category) {
  selectedCategory = category;
  showMenus();
}

function showMenus() {
  const area = document.getElementById("menu-list");
  if (!area) return;

  const filteredMenus = selectedCategory === "전체"
    ? menus
    : menus.filter(menu => menu.category === selectedCategory);

  area.innerHTML = filteredMenus.map(menu => `
    <div class="menu-card">
      <div class="menu-info">
        <h3>${menu.name}</h3>
        <p>${menu.category}</p>
        <strong>${menu.price.toLocaleString()}원</strong>
        <button onclick="addToCart('${menu.name}')">
          장바구니 담기
        </button>
      </div>
    </div>
  `).join("");
}

function addToCart(name) {
  const menu = menus.find(item => item.name === name);
  if (!menu) return;

  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      name: menu.name,
      price: menu.price,
      quantity: 1
    });
  }

  showCart();
}

function changeQuantity(name, amount) {
  const item = cart.find(item => item.name === name);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.name !== name);
  }

  showCart();
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  showCart();
}

function showCart() {
  const area = document.getElementById("cart-list");
  const totalArea = document.getElementById("total");

  if (!area || !totalArea) return;

  if (cart.length === 0) {
    area.innerHTML = "<p>장바구니가 비어 있습니다.</p>";
  } else {
    area.innerHTML = cart.map(item => `
      <div class="cart-item">
        <span>${item.name}</span>
        <span>
          <button onclick="changeQuantity('${item.name}', -1)">-</button>
          ${item.quantity}개
          <button onclick="changeQuantity('${item.name}', 1)">+</button>
        </span>
        <span>${(item.price * item.quantity).toLocaleString()}원</span>
        <button onclick="removeFromCart('${item.name}')">삭제</button>
      </div>
    `).join("");
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  totalArea.textContent = total.toLocaleString() + "원";
}

function orderNow() {
  if (cart.length === 0) {
    alert("장바구니에 메뉴를 담아주세요.");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  alert("주문이 완료되었습니다!\n총 결제 금액: " +
    total.toLocaleString() + "원");

  cart = [];
  showCart();
}

showCategories();
showMenus();
showCart();
