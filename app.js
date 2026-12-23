/* ==========================================================================
   RESTRO GROWTH LANDING PAGE — INTERACTIVE CONVERSION ENGINE
   ========================================================================== */
(function () {
  const cfg = window.getRestroConfig();
  const tray = new Map(); // id -> { item, qty }
  let activeCategory = "All";

  function buildWhatsAppUrl(message) {
    const cleanNum = String(cfg.whatsappNumber || "").replace(/\D/g, "");
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`;
  }

  function formatPrice(amount) {
    return `${cfg.currency}${amount}`;
  }

  function applyConfigToDOM() {
    document.title = `${cfg.restaurantName} — ${cfg.tagline}`;
    document.getElementById("brand-mark").textContent = (cfg.restaurantName || "S").trim().charAt(0).toUpperCase();
    document.getElementById("brand-name").textContent = cfg.restaurantName;
    document.getElementById("brand-sub").textContent = cfg.shortBadge;

    document.getElementById("offer-badge").textContent = cfg.walkInOffer.badge;
    document.getElementById("offer-title").textContent = cfg.walkInOffer.title;
    document.getElementById("card-offer-badge").textContent = cfg.walkInOffer.badge;
    document.getElementById("card-offer-title").textContent = cfg.walkInOffer.title;
    document.getElementById("card-offer-sub").textContent = cfg.walkInOffer.subtitle;
    document.getElementById("offer-code").textContent = cfg.walkInOffer.code;

    document.getElementById("hero-rating").textContent = cfg.googleRating;
    document.getElementById("hero-review-count").textContent = cfg.googleReviewCount;
    document.getElementById("hero-city").textContent = cfg.city;
    document.getElementById("hero-tagline").textContent = cfg.tagline;
    document.getElementById("hero-subtext").textContent = cfg.heroSubtext;
    document.getElementById("hero-landmark").textContent = cfg.landmarkHint;
    document.getElementById("hero-maps-btn").href = cfg.googleMapsUrl;

    document.getElementById("reviews-rating-num").textContent = cfg.googleRating;
    document.getElementById("google-review-direct-btn").href = cfg.googleReviewUrl;

    document.getElementById("loc-name").textContent = cfg.restaurantName;
    document.getElementById("loc-address").textContent = cfg.address;
    document.getElementById("loc-landmark").textContent = cfg.landmarkHint;
    document.getElementById("loc-hours").textContent = cfg.hoursDisplay;
    document.getElementById("loc-phone").textContent = cfg.phoneDisplay;
    document.getElementById("loc-maps-btn").href = cfg.googleMapsUrl;

    document.getElementById("footer-brand").textContent = cfg.restaurantName;
    document.getElementById("footer-address").textContent = `${cfg.address} • ${cfg.hoursDisplay}`;

    // Live Open / Closed Status
    const hour = new Date().getHours();
    const isOpen = hour >= cfg.openHour && hour < cfg.closeHour;
    const pill = document.getElementById("live-status-pill");
    const statusText = document.getElementById("live-status-text");
    if (isOpen) {
      pill.classList.remove("closed");
      statusText.textContent = "Open Now • Walk-Ins Welcome";
    } else {
      pill.classList.add("closed");
      statusText.textContent = `Pre-Book • Opens ${cfg.openHour}:00`;
    }
  }

  function renderMenu() {
    const grid = document.getElementById("menu-grid");
    const items =
      activeCategory === "All"
        ? cfg.menuItems
        : cfg.menuItems.filter((item) => item.category === activeCategory);

    grid.innerHTML = items
      .map((item) => {
        const entry = tray.get(item.id);
        const qty = entry ? entry.qty : 0;
        return `
          <article class="dish-card">
            <div class="dish-media">
              <img src="${item.image}" alt="${item.name}" loading="lazy" />
              <span class="dish-tag">${item.tag}</span>
            </div>
            <div class="dish-body">
              <div class="dish-top">
                <h3>${item.name}</h3>
                <span class="dish-price">${formatPrice(item.price)}</span>
              </div>
              <p class="dish-desc">${item.description}</p>
              <div class="dish-actions">
                <button
                  type="button"
                  class="add-tray-btn ${qty > 0 ? "added" : ""}"
                  data-add-id="${item.id}"
                >
                  ${qty > 0 ? `Added (${qty}) • +1 More` : "+ Add to WhatsApp Inquiry"}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderReviews() {
    const stack = document.getElementById("review-cards-stack");
    stack.innerHTML = cfg.reviews
      .map(
        (rev) => `
      <article class="review-card">
        <div class="review-stars">${"★".repeat(rev.stars)}</div>
        <p>"${rev.text}"</p>
        <div class="review-author">${rev.name} • ${rev.source}</div>
      </article>
    `
      )
      .join("");
  }

  function updateFloatingBar() {
    let totalQty = 0;
    let totalPrice = 0;
    tray.forEach(({ item, qty }) => {
      totalQty += qty;
      totalPrice += item.price * qty;
    });

    const countEl = document.getElementById("tray-count");
    const totalEl = document.getElementById("tray-total");

    if (totalQty === 0) {
      countEl.textContent = "Quick Inquiry";
      totalEl.textContent = "Hold a table or ask on WhatsApp";
    } else {
      countEl.textContent = `${totalQty} dish${totalQty > 1 ? "es" : ""}`;
      totalEl.textContent = `Est. ${formatPrice(totalPrice)} (Direct Price)`;
    }
  }

  function renderTrayModal() {
    const container = document.getElementById("tray-items-container");
    if (tray.size === 0) {
      container.innerHTML = `
        <div class="tray-row" style="justify-content:center; color:var(--text-muted-dark);">
          No dishes added yet — you can still hold a table or ask a question below!
        </div>
      `;
      return;
    }

    let html = "";
    tray.forEach(({ item, qty }) => {
      html += `
        <div class="tray-row">
          <div>
            <strong>${item.name}</strong><br />
            <small>${formatPrice(item.price)} each</small>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-delta="-1" data-item-id="${item.id}">-</button>
            <strong>${qty}</strong>
            <button type="button" class="qty-btn" data-qty-delta="1" data-item-id="${item.id}">+</button>
          </div>
        </div>
      `;
    });
    container.innerHTML = html;
  }

  function bindEvents() {
    // Menu category filtering
    document.getElementById("menu-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderMenu();
    });

    // Add to WhatsApp inquiry tray
    document.getElementById("menu-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-id]");
      if (!btn) return;
      const id = btn.dataset.addId;
      const item = cfg.menuItems.find((m) => m.id === id);
      if (!item) return;

      const existing = tray.get(id);
      tray.set(id, { item, qty: existing ? existing.qty + 1 : 1 });
      renderMenu();
      updateFloatingBar();
    });

    // Tray modal controls
    const modal = document.getElementById("tray-modal");
    document.getElementById("open-tray-btn").addEventListener("click", () => {
      renderTrayModal();
      modal.classList.add("open");
    });
    document.getElementById("close-tray-btn").addEventListener("click", () => {
      modal.classList.remove("open");
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });

    document.getElementById("tray-items-container").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qty-delta]");
      if (!btn) return;
      const id = btn.dataset.itemId;
      const delta = Number(btn.dataset.qtyDelta);
      const entry = tray.get(id);
      if (!entry) return;
      const next = entry.qty + delta;
      if (next <= 0) tray.delete(id);
      else tray.set(id, { item: entry.item, qty: next });
      renderTrayModal();
      renderMenu();
      updateFloatingBar();
    });

    // Send tray inquiry via WhatsApp
    document.getElementById("tray-send-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("tray-customer-name").value.trim();
      const visitType = document.getElementById("tray-visit-type").value;
      const time = document.getElementById("tray-arrival-time").value.trim() || "Today";

      let lines = [
        `Hi ${cfg.restaurantName}!`,
        `Name: ${name}`,
        `Type: ${visitType}`,
        `Arrival / Details: ${time}`,
        `Offer Code: ${cfg.walkInOffer.code}`
      ];

      if (tray.size > 0) {
        lines.push("", "Selected Dishes:");
        let est = 0;
        tray.forEach(({ item, qty }) => {
          lines.push(`• ${qty}x ${item.name} (${formatPrice(item.price * qty)})`);
          est += item.price * qty;
        });
        lines.push(`Estimated Direct Total: ${formatPrice(est)}`);
      }

      window.open(buildWhatsAppUrl(lines.join("\n")), "_blank");
    });

    // Quick Hero Walk-In Pass Hold Form
    document.getElementById("quick-hold-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("hold-name").value.trim();
      const guests = document.getElementById("hold-guests").value;
      const time = document.getElementById("hold-time").value;

      const msg = [
        `Hi ${cfg.restaurantName}! I'd like to claim the Walk-In Welcome Offer (${cfg.walkInOffer.code}).`,
        `Name: ${name}`,
        `Party: ${guests}`,
        `When: ${time}`,
        `Please confirm if a table/order is ready!`
      ].join("\n");

      window.open(buildWhatsAppUrl(msg), "_blank");
    });

    // Copy offer code
    document.getElementById("copy-code-btn").addEventListener("click", (e) => {
      const btn = e.currentTarget;
      navigator.clipboard?.writeText(cfg.walkInOffer.code);
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = "Copy"), 1600);
    });

    // Direct Hero & Location WhatsApp buttons
    const generalWaMsg = `Hi ${cfg.restaurantName}! I found your page and want to ask about walk-in tables / today's specials.`;
    document.getElementById("hero-wa-btn").addEventListener("click", () => {
      window.open(buildWhatsAppUrl(generalWaMsg), "_blank");
    });
    document.getElementById("loc-wa-btn").addEventListener("click", () => {
      window.open(buildWhatsAppUrl(generalWaMsg), "_blank");
    });

    // Group & Party chips
    document.querySelectorAll(".event-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const occasion = chip.dataset.occasion;
        const msg = `Hi ${cfg.restaurantName}! I'm inquiring about a ${occasion}. Could you share available slots and group combo options?`;
        window.open(buildWhatsAppUrl(msg), "_blank");
      });
    });

    // Smart Reputation Shield (Google Review Booster)
    const starBtns = document.querySelectorAll(".star-btn");
    const happyBox = document.getElementById("outcome-happy");
    const recoverBox = document.getElementById("outcome-recover");

    starBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const stars = Number(btn.dataset.stars);
        starBtns.forEach((b) => b.classList.toggle("lit", Number(b.dataset.stars) <= stars));

        if (stars >= 4) {
          happyBox.classList.add("visible");
          recoverBox.classList.remove("visible");
        } else {
          recoverBox.classList.add("visible");
          happyBox.classList.remove("visible");
        }
      });
    });

    document.getElementById("send-private-feedback-btn").addEventListener("click", () => {
      const note = document.getElementById("private-feedback-text").value.trim() || "I had an issue during my recent visit and would love a quick call.";
      const msg = `Private Guest Feedback for ${cfg.restaurantName} Owner:\n"${note}"`;
      window.open(buildWhatsAppUrl(msg), "_blank");
    });
  }

  applyConfigToDOM();
  renderMenu();
  renderReviews();
  updateFloatingBar();
  bindEvents();
})();
