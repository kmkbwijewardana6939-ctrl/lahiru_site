(function () {
  function initAssistantWidget() {
    var wrap = document.getElementById("tourAssistantWrap") || document.querySelector(".tour-assistant-wrap");
    var toggleBtn = document.getElementById("assistantToggleBtn") || document.querySelector(".assistant-fab");
    var panel = document.getElementById("assistantPanel") || document.querySelector(".assistant-panel");
    var closeBtn = document.getElementById("assistantCloseBtn") || document.querySelector(".assistant-close");
    var form = document.getElementById("assistantForm") || document.querySelector(".assistant-form");
    var input = document.getElementById("assistantInput");
    var messages = document.getElementById("assistantMessages");

    if (wrap) {
      wrap.style.position = "fixed";
      wrap.style.right = "16px";
      wrap.style.bottom = "16px";
      wrap.style.zIndex = "2147483647";
      wrap.style.display = "flex";
      wrap.style.opacity = "1";
      wrap.style.visibility = "visible";
      wrap.style.pointerEvents = "auto";
    }

    function addMsg(text, sender) {
      if (!messages) return;
      var div = document.createElement("div");
      div.className = sender === "user" ? "msg-user" : "msg-bot";
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function replyFor(q) {
      var text = (q || "").toLowerCase();
      if (text.indexOf("price") !== -1 || text.indexOf("rate") !== -1 || text.indexOf("cost") !== -1 || text.indexOf("lkr") !== -1 || text.indexOf("usd") !== -1) {
        return "Private tours & vehicle transfers are available with transparent LKR & USD rates. Open Plan Your Trip or click WhatsApp for a live quote.";
      }
      if (text.indexOf("plan") !== -1 || text.indexOf("trip") !== -1 || text.indexOf("route") !== -1) {
        return "You can choose your pickup, stops, dates, passengers, and vehicle on the Plan Your Trip page or chat directly on WhatsApp.";
      }
      if (text.indexOf("contact") !== -1 || text.indexOf("whatsapp") !== -1 || text.indexOf("email") !== -1 || text.indexOf("call") !== -1) {
        return "Use the WhatsApp or Email buttons right here anytime for fast booking & trip assistance.";
      }
      return "Ayubowan! Ask me about Sri Lanka destinations, trip planning, vehicles, or booking via WhatsApp/Email.";
    }

    if (toggleBtn && panel) {
      toggleBtn.addEventListener("click", function (e) {
        e.preventDefault();
        panel.classList.toggle("hidden");
        if (!panel.classList.contains("hidden") && input) {
          input.focus();
        }
      });
    }

    if (closeBtn && panel) {
      closeBtn.addEventListener("click", function (e) {
        e.preventDefault();
        panel.classList.add("hidden");
      });
    }

    var chips = document.querySelectorAll(".chip-btn");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var q = chip.getAttribute("data-q") || chip.textContent || "";
        if (panel && panel.classList.contains("hidden")) {
          panel.classList.remove("hidden");
        }
        if (q.trim()) {
          addMsg(q.trim(), "user");
          setTimeout(function () {
            addMsg(replyFor(q.trim()), "bot");
          }, 120);
        }
      });
    });

    if (form && input) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var q = input.value.trim();
        if (!q) return;
        addMsg(q, "user");
        input.value = "";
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
