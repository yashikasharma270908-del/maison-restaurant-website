
// ======================================
// MAISON — RESTAURANT WEBSITE
// ======================================

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// ======================================
// MENU DATA
// ======================================

const menuItems = {
  starters: [
    {
      name: "Burrata & Tomatoes",
      description: "Fresh burrata, heirloom tomatoes and basil oil.",
      price: "₹450",
      image: "photo-1608039829572-78524f79c4c7"
    },
    {
      name: "Truffle Mushroom Toast",
      description: "Wild mushrooms, toasted sourdough and truffle.",
      price: "₹390",
      image: "photo-1525351484163-7529414344d8"
    },
    {
      name: "Garden Fresh Salad",
      description: "Seasonal greens, citrus dressing and toasted nuts.",
      price: "₹350",
      image: "photo-1512621776951-a57141f2eefd"
    }
  ],

  mains: [
    {
      name: "Creamy Truffle Pasta",
      description: "Handmade pasta in a rich, creamy truffle sauce.",
      price: "₹590",
      image: "photo-1473093295043-cdd812d0e601"
    },
    {
      name: "Herb Roasted Vegetables",
      description: "Seasonal vegetables with aromatic herbs.",
      price: "₹480",
      image: "photo-1547592180-85f173990554"
    },
    {
      name: "Classic Risotto",
      description: "Slow-cooked creamy risotto with parmesan.",
      price: "₹550",
      image: "photo-1476124369491-e7addf5db371"
    }
  ],

  desserts: [
    {
      name: "Chocolate Fondant",
      description: "Warm chocolate cake with a soft centre.",
      price: "₹320",
      image: "photo-1606313564200-e75d5e30476c"
    },
    {
      name: "Classic Tiramisu",
      description: "Coffee-soaked layers with mascarpone cream.",
      price: "₹350",
      image: "photo-1571877227200-a0d98ea607e9"
    },
    {
      name: "Berry Cheesecake",
      description: "Creamy cheesecake with fresh berry compote.",
      price: "₹330",
      image: "photo-1533134242443-d4fd215305ad"
    }
  ],

  drinks: [
    {
      name: "Iced Vanilla Latte",
      description: "Espresso, milk and house-made vanilla.",
      price: "₹260",
      image: "photo-1461023058943-07fcbe16d735"
    },
    {
      name: "Fresh Citrus Cooler",
      description: "A refreshing blend of citrus and mint.",
      price: "₹220",
      image: "photo-1513558161293-cdaf765edfd4"
    },
    {
      name: "Classic Cappuccino",
      description: "Rich espresso with silky steamed milk.",
      price: "₹240",
      image: "photo-1570968915860-54d5c301fa9f"
    }
  ]
};


// ======================================
// RENDER MENU
// ======================================

const menuGrid = document.getElementById("menuGrid");

function renderMenu(category) {
  const items = menuItems[category];

  menuGrid.innerHTML = items.map(item => `
    <article class="menu-card">
      <div class="menu-image-wrap">
        <img
          src="https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=800&q=85"
          alt="${item.name}"
          loading="lazy"
        >
      </div>

      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <span class="menu-price">${item.price}</span>
    </article>
  `).join("");
}


// ======================================
// MENU CATEGORY BUTTONS
// ======================================

const menuTabs = document.querySelectorAll(".menu-tab");

menuTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    menuTabs.forEach(button => {
      button.classList.remove("active");
      button.setAttribute("aria-selected", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    renderMenu(tab.dataset.category);
  });
});

// Show starters when website opens
renderMenu("starters");


// ======================================
// RESERVATION FORM
// ======================================

const reservationForm = document.getElementById("reservationForm");
const reservationMessage = document.getElementById("reservationMessage");
const guestDate = document.getElementById("guestDate");

// Use the visitor's local date
function getLocalDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

guestDate.min = getLocalDate();

reservationForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const email = document.getElementById("guestEmail").value.trim();
  const date = guestDate.value;
  const time = document.getElementById("guestTime").value;
  const guests = document.getElementById("guestCount").value;

  if (!reservationForm.checkValidity()) {
    reservationForm.reportValidity();
    return;
  }

  if (date < getLocalDate()) {
    reservationMessage.textContent = "Please select a future date.";
    return;
  }

  reservationMessage.textContent =
    `Thank you, ${name}! Your demo request for ${guests} guest(s) on ${date} at ${time} has been recorded on this page.`;

  reservationForm.reset();
  guestDate.min = getLocalDate();
});


// ======================================
// FOOTER YEAR
// ======================================

document.getElementById("year").textContent =
  new Date().getFullYear();


// ======================================
// IMAGE FALLBACK
// ======================================

document.addEventListener("error", event => {
  if (event.target.tagName === "IMG") {
    event.target.style.backgroundColor = "#ded0bd";
    event.target.style.objectFit = "contain";
    event.target.alt = "MAISON restaurant image";
  }
}, true);
