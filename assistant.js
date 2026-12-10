(function initLahiruAssistant() {
  document.addEventListener("DOMContentLoaded", () => {
    const brandName = (SITE_DATA && SITE_DATA.brand && SITE_DATA.brand.name) || "LAHIRU TOURS AND TRAVELS";
    const phone = (SITE_DATA && SITE_DATA.brand && SITE_DATA.brand.phoneDisplay) || "071 559 0699";
    const logoUrl = (SITE_DATA && SITE_DATA.assets && SITE_DATA.assets.logoImage) || "logo.jpg";

    const widget = document.createElement("div");
    widget.className = "tour-assistant-wrap";
    widget.innerHTML = `
      <button type="button" id="assistantToggleBtn" class="assistant-fab" aria-label="Open Travel Assistant">
        <img src="${logoUrl}" alt="Assistant" class="assistant-fab-logo" />
        <span>Assistant</span>
      </button>

      <div id="assistantPanel" class="assistant-panel hidden" role="dialog" aria-label="Travel Assistant">
        <div class="assistant-head">
          <div class="assistant-head-left">
            <img src="${logoUrl}" alt="${brandName}" class="assistant-head-logo" />
            <div>
              <strong>${brandName}</strong>
              <span class="assistant-sub">Instant Trip &amp; Rate Helper</span>
            </div>
          </div>
          <button type="button" id="assistantCloseBtn" class="assistant-close" aria-label="Close">✕</button>
        </div>

        <div id="assistantMessages" class="assistant-messages">
          <div class="msg-bot">
            Ayubowan! Ask me about per-km (&lt; 3 days) or per-day (3+ days) pricing, -$7 driver stay discount, one-way drops with live location, or best months to visit Sri Lanka.
          </div>
        </div>

        <div class="assistant-chips">
          <button type="button" class="chip-btn" data-q="pricing">Pricing &lt;3d vs 3+d</button>
          <button type="button" class="chip-btn" data-q="discount">-$7 Driver Stay</button>
          <button type="button" class="chip-btn" data-q="drop">One-Way Drop &amp; Live</button>
          <button type="button" class="chip-btn" data-q="whatsapp">WhatsApp (${phone})</button>
        </div>

        <form id="assistantForm" class="assistant-form">
          <input type="text" id="assistantInput" placeholder="Ask a question..." autocomplete="off" />
          <button type="submit" class="btn btn-primary btn-sm-send">Send</button>
        </form>
      </div>
    `;

    document.body.appendChild(widget);

    const toggleBtn = document.getElementById("assistantToggleBtn");
    const closeBtn = document.getElementById("assistantCloseBtn");
    const panel = document.getElementById("assistantPanel");
    const messagesEl = document.getElementById("assistantMessages");
    const form = document.getElementById("assistantForm");
    const input = document.getElementById("assistantInput");

    function appendMsg(text, who = "bot") {
      const div = document.createElement("div");
      div.className = who === "user" ? "msg-user" : "msg-bot";
      div.textContent = text;
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function replyFor(q) {
      const text = q.toLowerCase();
      if (text.includes("price") || text.includes("pricing") || text.includes("km") || text.includes("day") || text.includes("rate")) {
        return "Trips under 3 days are billed per km in LKR (shown in your selected currency), and trips of 3+ days are billed at a daily rate in USD.";
      }
      if (text.includes("discount") || text.includes("stay") || text.includes("driver") || text.includes("7")) {
        return "When you provide free driver accommodation on a 3+ day tour, you receive $7 off per day on the vehicle's daily rate.";
      }
      if (text.includes("drop") || text.includes("live") || text.includes("location") || text.includes("pick")) {
        return "You can choose any Pick-up, Drop-off, or Drop location manually or tap Live Pick-up / Live Drop to match your current GPS location.";
      }
      if (text.includes("month") || text.includes("weather") || text.includes("season")) {
        return "West & South coasts are great around Nov–Apr, while East coast & Trincomalee/Arugam Bay shine around May–Sep. Open Destinations for month-by-month picks!";
      }
      if (text.includes("whatsapp") || text.includes("call") || text.includes("contact") || text.includes("book")) {
        return `Message or call ${brandName} on WhatsApp at ${phone} — we will confirm your vehicle, route, and final price.`;
      }
      return `${brandName} offers private vehicles from Alto up to KDH High Roof. Tap a topic below or ask about routes, vehicles, or seasons!`;
    }

    toggleBtn.addEventListener("click", () => {
      panel.classList.toggle("hidden");
      if (!panel.classList.contains("hidden")) {
        input.focus();
      }
    });

    closeBtn.addEventListener("click", () => {
      panel.classList.add("hidden");
    });

    panel.querySelectorAll(".chip-btn").forEach(chip => {
      chip.addEventListener("click", () => {
        const q = chip.textContent;
        appendMsg(q, "user");
        setTimeout(() => appendMsg(replyFor(chip.dataset.q || q), "bot"), 180);
      });
    });

    form.addEventListener("submit", e => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      appendMsg(val, "user");
      input.value = "";
      setTimeout(() => appendMsg(replyFor(val), "bot"), 200);
    });
  });
})();