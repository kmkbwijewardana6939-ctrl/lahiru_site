(function () {
  function replayWelcomeAnimation() {
    var containerTargets = document.querySelectorAll(
      ".hero-slideshow .hero-inner, .page-hero-banner .page-hero-inner, .hero-inner, .page-hero-inner"
    );
    containerTargets.forEach(function (el) {
      el.style.opacity = "1";
      el.style.overflow = "visible";
      el.style.animation = "none";
      void el.offsetHeight;
      el.style.animation = "kbwWelcomeFull 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.04s both";
    });

    var itemTargets = document.querySelectorAll(
      ".hero-slideshow .hero-script, .hero-slideshow .eyebrow, .page-hero-banner .eyebrow, .hero-slideshow h1, .page-hero-banner h1, .hero-slideshow .hero-sub, .page-hero-banner .hero-sub, .hero-slideshow .hero-cta, .hero-slideshow .hero-checks"
    );
    itemTargets.forEach(function (el, idx) {
      el.style.opacity = "1";
      el.style.animation = "none";
      void el.offsetHeight;
      el.style.animation = "kbwWelcomeItem " + (0.65 + idx * 0.04).toFixed(2) + "s cubic-bezier(0.22, 1, 0.36, 1) " + (0.08 + idx * 0.06).toFixed(2) + "s both";
    });
  }

  function ensureFloatingAssistantDom() {
    var wrap = document.getElementById("tourAssistantWrap") || document.querySelector(".tour-assistant-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "tourAssistantWrap";
      wrap.className = "tour-assistant-wrap";
      document.body.appendChild(wrap);
    }

    // Ensure wrap is directly under body so parent transforms/overflows never trap it on mobile
    if (wrap.parentElement !== document.body) {
      document.body.appendChild(wrap);
    }

    var panel = document.getElementById("assistantPanel") || wrap.querySelector(".assistant-panel");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "assistantPanel";
      panel.className = "assistant-panel hidden";
      panel.innerHTML =
        '<div class="assistant-head">' +
          '<div class="assistant-head-left">' +
            '<div>' +
              '<strong>Tour Assistant</strong>' +
              '<span class="assistant-sub">Sri Lanka Trips & Quotes</span>' +
            '</div>' +
          '</div>' +
          '<button type="button" id="assistantCloseBtn" class="assistant-close" aria-label="Close">&times;</button>' +
        '</div>' +
        '<div id="assistantMessages" class="assistant-messages">' +
          '<div class="msg-bot">Ayubowan! How can I help with your Sri Lanka trip, vehicle, or quote?</div>' +
        '</div>' +
        '<div class="assistant-chips">' +
          '<button type="button" class="chip-btn" data-q="Prices & LKR/USD">Prices</button>' +
          '<button type="button" class="chip-btn" data-q="Plan my trip">Plan Trip</button>' +
          '<button type="button" class="chip-btn" data-q="WhatsApp & Email">Contact</button>' +
        '</div>' +
        '<form id="assistantForm" class="assistant-form">' +
          '<input id="assistantInput" type="text" placeholder="Ask about trips or rates..." autocomplete="off" />' +
          '<button type="submit" class="btn btn-amber btn-sm-send">Send</button>' +
        '</form>';
      wrap.appendChild(panel);
    }

    var stack = wrap.querySelector(".floating-stack-buttons");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "floating-stack-buttons";
      wrap.appendChild(stack);
    }

    var toggleBtn = document.getElementById("assistantToggleBtn") || stack.querySelector(".assistant-fab");
    if (!toggleBtn) {
      toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.id = "assistantToggleBtn";
      toggleBtn.className = "assistant-fab";
      toggleBtn.innerHTML = '<span>Assistant</span>';
      stack.appendChild(toggleBtn);
    }

    var waBtn = stack.querySelector(".floating-wa-btn");
    if (!waBtn) {
      waBtn = document.createElement("a");
      waBtn.href = "https://wa.me/94776739471";
      waBtn.target = "_blank";
      waBtn.rel = "noopener noreferrer";
      waBtn.className = "floating-channel-btn floating-wa-btn";
      waBtn.textContent = "WhatsApp";
      stack.appendChild(waBtn);
    }

    var emailBtn = stack.querySelector(".floating-email-btn");
    if (!emailBtn) {
      emailBtn = document.createElement("a");
      emailBtn.href = "mailto:kmkbwijewardana6939@gmail.com";
      emailBtn.className = "floating-channel-btn floating-email-btn";
      emailBtn.textContent = "Email";
      stack.appendChild(emailBtn);
    }

    return {
      wrap: wrap,
      toggleBtn: toggleBtn,
      panel: panel,
      closeBtn: document.getElementById("assistantCloseBtn") || panel.querySelector(".assistant-close"),
      form: document.getElementById("assistantForm") || panel.querySelector(".assistant-form"),
      input: document.getElementById("assistantInput") || panel.querySelector("input"),
      messages: document.getElementById("assistantMessages") || panel.querySelector(".assistant-messages")
    };
  }

  function pinAssistantToScreen() {
    var wrap = document.getElementById("tourAssistantWrap") || document.querySelector(".tour-assistant-wrap");
    if (!wrap) return;
    wrap.style.setProperty("position", "fixed", "important");
    wrap.style.setProperty("top", "auto", "important");
    wrap.style.setProperty("left", "auto", "important");
    wrap.style.setProperty("right", "12px", "important");
    wrap.style.setProperty("bottom", "14px", "important");
    wrap.style.setProperty("z-index", "2147483647", "important");
    wrap.style.setProperty("display", "flex", "important");
    wrap.style.setProperty("opacity", "1", "important");
    wrap.style.setProperty("visibility", "visible", "important");
    wrap.style.setProperty("pointer-events", "auto", "important");
  }

  function initAssistantWidget() {
    replayWelcomeAnimation();
    var refs = ensureFloatingAssistantDom();
    pinAssistantToScreen();

    window.addEventListener("scroll", pinAssistantToScreen, { passive: true });
    window.addEventListener("resize", pinAssistantToScreen, { passive: true });
    window.addEventListener("pageshow", function () {
      replayWelcomeAnimation();
      pinAssistantToScreen();
    });

    function addMsg(text, sender) {
      if (!refs.messages) return;
      var div = document.createElement("div");
      div.className = sender === "user" ? "msg-user" : "msg-bot";
      div.textContent = text;
      refs.messages.appendChild(div);
      refs.messages.scrollTop = refs.messages.scrollHeight;
    }

    function replyFor(q) {
      var text = (q || "").toLowerCase();
      if (text.indexOf("price") !== -1 || text.indexOf("rate") !== -1 || text.indexOf("cost") !== -1 || text.indexOf("lkr") !== -1 || text.indexOf("usd") !== -1) {
        return "Private tours & vehicle transfers are available with transparent LKR & USD rates. Open Plan Your Trip or tap WhatsApp for a live quote.";
      }
      if (text.indexOf("plan") !== -1 || text.indexOf("trip") !== -1 || text.indexOf("route") !== -1) {
        return "Choose your pickup, stops, dates, passengers, and vehicle on Plan Your Trip or message us on WhatsApp.";
      }
      if (text.indexOf("contact") !== -1 || text.indexOf("whatsapp") !== -1 || text.indexOf("email") !== -1 || text.indexOf("call") !== -1) {
        return "Tap WhatsApp or Email anytime for fast trip planning and booking help.";
      }
      return "Ayubowan! Ask me about Sri Lanka destinations, trip planning, vehicles, or booking via WhatsApp/Email.";
    }

    if (refs.toggleBtn && refs.panel && !refs.toggleBtn.dataset.bound) {
      refs.toggleBtn.dataset.bound = "1";
      refs.toggleBtn.addEventListener("click", function (e) {
        e.preventDefault();
        refs.panel.classList.toggle("hidden");
        pinAssistantToScreen();
        if (!refs.panel.classList.contains("hidden") && refs.input) {
          refs.input.focus();
        }
      });
    }

    if (refs.closeBtn && refs.panel && !refs.closeBtn.dataset.bound) {
      refs.closeBtn.dataset.bound = "1";
      refs.closeBtn.addEventListener("click", function (e) {
        e.preventDefault();
        refs.panel.classList.add("hidden");
      });
    }

    var chips = document.querySelectorAll(".chip-btn");
    chips.forEach(function (chip) {
      if (chip.dataset.bound) return;
      chip.dataset.bound = "1";
      chip.addEventListener("click", function () {
        var q = chip.getAttribute("data-q") || chip.textContent || "";
        if (refs.panel && refs.panel.classList.contains("hidden")) {
          refs.panel.classList.remove("hidden");
        }
        if (q.trim()) {
          addMsg(q.trim(), "user");
          setTimeout(function () {
            addMsg(replyFor(q.trim()), "bot");
          }, 120);
        }
      });
    });

    if (refs.form && refs.input && !refs.form.dataset.bound) {
      refs.form.dataset.bound = "1";
      refs.form.addEventListener("submit", function (e) {
        e.preventDefault();
        var q = refs.input.value.trim();
        if (!q) return;
        addMsg(q, "user");
        refs.input.value = "";
        setTimeout(function () {
          addMsg(replyFor(q), "bot");
        }, 120);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAssistantWidget);
  } else {
    initAssistantWidget();
  }
})();
