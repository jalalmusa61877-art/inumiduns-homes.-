
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // INUMIDUN'S HOMES - WEBSITE SETTINGS
  // =====================================

  // Add the client's confirmed WhatsApp number later.
  // Use country code without + or spaces, e.g. 2348012345678.
  const WHATSAPP_NUMBER = "2349054182576";

  const properties = [
    {
      name: "Modern Luxury Apartment",
      location: "Lekki, Lagos",
      bedrooms: 2,
      bathrooms: 2,
      guests: 4,
      price: 120000,
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=90",
      description: "Enjoy a beautiful modern apartment with stylish interiors, a relaxing living area and comfortable accommodation for your Lagos getaway.",
      amenities: ["Free Wi-Fi", "Air Conditioning", "Fully Equipped Kitchen", "Smart TV", "24/7 Security"]
    },
    {
      name: "Signature Executive Suite",
      location: "Victoria Island, Lagos",
      bedrooms: 3,
      bathrooms: 3,
      guests: 6,
      price: 180000,
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=90",
      description: "Experience executive comfort in this elegant apartment, designed for guests who appreciate beautiful spaces and a premium atmosphere.",
      amenities: ["Free Wi-Fi", "Air Conditioning", "Swimming Pool", "Smart TV", "24/7 Security"]
    },
    {
      name: "Contemporary Comfort Suite",
      location: "Ikoyi, Lagos",
      bedrooms: 1,
      bathrooms: 1,
      guests: 2,
      price: 95000,
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=90",
      description: "A beautiful and comfortable private retreat with contemporary interiors, perfect for couples and individual travellers.",
      amenities: ["Free Wi-Fi", "Air Conditioning", "Kitchen", "Smart TV", "Secure Parking"]
    }
  ];

  const apartmentGrid = document.getElementById("apartmentGrid");
  const modal = document.getElementById("propertyModal");
  const modalDetails = document.getElementById("modalDetails");
  const modalClose = document.getElementById("modalClose");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const backToTop = document.getElementById("backToTop");
  const toast = document.getElementById("toast");

  let toastTimer;

  // =====================================
  // NOTIFICATION MESSAGE
  // =====================================

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  // =====================================
  // MOBILE NAVIGATION
  // =====================================

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");

      menuToggle.textContent = isOpen ? "✕" : "☰";
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
        nav.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // =====================================
  // APARTMENT SEARCH AND FILTER
  // =====================================

  const searchForm = document.getElementById("searchForm");
  const locationFilter = document.getElementById("locationFilter");
  const guestFilter = document.getElementById("guestFilter");
  const priceFilter = document.getElementById("priceFilter");
  const noResults = document.getElementById("noResults");

  function filterApartments(event) {
    if (event) event.preventDefault();

    const location = locationFilter.value;
    const guests = Number(guestFilter.value || 0);
    const budget = Number(priceFilter.value || 0);

    let visibleCount = 0;

    document.querySelectorAll(".apartment-card").forEach(card => {
      const cardLocation = card.dataset.location;
      const cardGuests = Number(card.dataset.guests);
      const cardPrice = Number(card.dataset.price);

      const matchesLocation = !location || cardLocation === location;
      const matchesGuests = !guests || cardGuests >= guests;
      const matchesBudget = !budget || cardPrice <= budget;

      const matches = matchesLocation && matchesGuests && matchesBudget;

      card.style.display = matches ? "" : "none";

      if (matches) visibleCount++;
    });

    noResults.hidden = visibleCount !== 0;

    if (visibleCount === 0) {
      showToast("No matching apartments found.");
    } else {
      showToast(`${visibleCount} apartment${visibleCount > 1 ? "s" : ""} found.`);
    }
  }

  if (searchForm) {
    searchForm.addEventListener("submit", filterApartments);
  }

  // =====================================
  // FAVOURITE APARTMENTS
  // =====================================

  document.querySelectorAll(".favorite-btn").forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");

      const active = button.classList.contains("active");

      button.textContent = active ? "♥" : "♡";
      button.setAttribute(
        "aria-label",
        active ? "Remove from favourites" : "Add to favourites"
      );

      showToast(
        active
          ? "Added to your favourites!"
          : "Removed from your favourites."
      );
    });
  });

  // =====================================
  // APARTMENT DETAILS MODAL
  // =====================================

  function openProperty(index) {
    const property = properties[index];

    if (!property || !modal || !modalDetails) return;

    modalDetails.innerHTML = `
      <img
        class="modal-image"
        src="${property.image}"
        alt="${property.name}"
      >

      <div class="modal-info">

        <span class="eyebrow">INUMIDUN'S HOMES COLLECTION</span>

        <h2>${property.name}</h2>

        <div class="property-location">
          📍 ${property.location}
        </div>

        <div class="property-features">
          <span>🛏 ${property.bedrooms} Bedrooms</span>
          <span>🚿 ${property.bathrooms} Bathrooms</span>
          <span>👥 ${property.guests} Guests</span>
        </div>

        <h3 style="margin-top:25px;">About This Apartment</h3>

        <p>${property.description}</p>

        <h3 style="margin-top:20px;">Apartment Amenities</h3>

        <div class="property-features" style="margin-top:15px;">
          ${property.amenities.map(item =>
            `<span>✓ ${item}</span>`
          ).join("")}
        </div>

        <div style="margin-top:25px;">
          <div class="property-price">
            ₦${property.price.toLocaleString("en-NG")}
            <small>/ night</small>
          </div>
        </div>

        <div style="margin-top:25px; display:grid; gap:12px;">

          <label style="font-size:12px;font-weight:700;">
            Check-in Date
            <input
              type="date"
              id="bookingCheckin"
              style="display:block;width:100%;padding:13px;margin-top:8px;border:1px solid #e9e7e0;"
            >
          </label>

          <label style="font-size:12px;font-weight:700;">
            Check-out Date
            <input
              type="date"
              id="bookingCheckout"
              style="display:block;width:100%;padding:13px;margin-top:8px;border:1px solid #e9e7e0;"
            >
          </label>

          <label style="font-size:12px;font-weight:700;">
            Number of Guests
            <select
              id="bookingGuests"
              style="display:block;width:100%;padding:13px;margin-top:8px;border:1px solid #e9e7e0;"
            >
              ${Array.from(
                { length: property.guests },
                (_, i) => `<option value="${i + 1}">${i + 1} Guest${i ? "s" : ""}</option>`
              ).join("")}
            </select>
          </label>

        </div>

        <button class="modal-book" id="modalBook" style="width:100%;justify-content:center;border:0;cursor:pointer;">
          Enquire About This Apartment ↗
        </button>

        <p style="font-size:10px;margin-top:12px;">
          Availability and final booking prices are confirmed by our team.
        </p>

      </div>
    `;

    modal.classList.add("show");
    document.body.classList.add("no-scroll");

    const today = new Date();
    const minimumDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0")
    ].join("-");

    const checkin = document.getElementById("bookingCheckin");
    const checkout = document.getElementById("bookingCheckout");

    checkin.min = minimumDate;
    checkout.min = minimumDate;

    checkin.addEventListener("change", () => {
      checkout.min = checkin.value || minimumDate;

      if (checkout.value && checkout.value <= checkin.value) {
        checkout.value = "";
      }
    });

    document.getElementById("modalBook").addEventListener("click", () => {
      const checkInDate = checkin.value;
      const checkOutDate = checkout.value;
      const numberOfGuests = document.getElementById("bookingGuests").value;

      if (!checkInDate || !checkOutDate) {
        showToast("Please select your check-in and check-out dates.");
        return;
      }

      if (checkOutDate <= checkInDate) {
        showToast("Check-out must be after check-in.");
        return;
      }

      const start = new Date(checkInDate + "T00:00:00");
      const end = new Date(checkOutDate + "T00:00:00");

      const nights = Math.round((end - start) / 86400000);
      const estimatedTotal = nights * property.price;

      const message =
        `Hello Inumidun's Homes! I am interested in booking:\n\n` +
        `Apartment: ${property.name}\n` +
        `Location: ${property.location}\n` +
        `Check-in: ${checkInDate}\n` +
        `Check-out: ${checkOutDate}\n` +
        `Nights: ${nights}\n` +
        `Guests: ${numberOfGuests}\n` +
        `Nightly Rate: ₦${property.price.toLocaleString("en-NG")}\n` +
        `Estimated Total: ₦${estimatedTotal.toLocaleString("en-NG")}\n\n` +
        `Please confirm availability and booking details.`;

      sendWhatsApp(message);
    });

  }

  document.querySelectorAll(".view-btn").forEach(button => {
    button.addEventListener("click", () => {
      openProperty(Number(button.dataset.property));
    });
  });

  // =====================================
  // CLOSE APARTMENT MODAL
  // =====================================

  function closeModal() {
    modal.classList.remove("show");
    document.body.classList.remove("no-scroll");
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", event => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("show")) {
      closeModal();
    }
  });

  // =====================================
  // WHATSAPP BOOKING SYSTEM
  // =====================================

  function sendWhatsApp(message) {
    if (!WHATSAPP_NUMBER) {
      showToast("WhatsApp booking number will be connected after confirmation.");
      return;
    }

    const url =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    window.open(url, "_blank", "noopener,noreferrer");
  }

  document.querySelectorAll(".whatsapp-main").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();

      sendWhatsApp(
        "Hello Inumidun's Homes! I would love to make an enquiry about your shortlet apartments. Please assist me."
      );
    });
  });

  // =====================================
  // BACK TO TOP
  // =====================================

  window.addEventListener("scroll", () => {
    if (window.scrollY > 450) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // =====================================
  // SCROLL REVEAL ANIMATIONS
  // =====================================

  const revealElements = document.querySelectorAll(
    ".section-heading, .apartment-card, .experience-image, .experience-content, .benefit-card, .step-card, .faq-list, .contact-content"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // =====================================
  // IMAGE LOADING FALLBACK
  // =====================================

  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      img.style.background = "#e9e7e0";
      img.style.objectFit = "contain";
    });
  });

  console.log("Inumidun's Homes website loaded successfully.");

});
