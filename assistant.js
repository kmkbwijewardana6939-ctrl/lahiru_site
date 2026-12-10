(function () {
  const brand = (typeof SITE_DATA !== "undefined" && SITE_DATA.brand)
    ? SITE_DATA.brand
    : {
        name: "LAHIRU TOURS AND TRAVELS",
        phoneDigits: "94715590699",
        phoneDisplay: "071 559 0699",
        email: "lahirutoursandtravel@gmail.com",
        facebookUrl: "https://facebook.com",
        tiktokUrl: "https://tiktok.com"
      };

  const logoSrc = (typeof SITE_DATA !== "undefined" && SITE_DATA.assets && SITE_DATA.assets.logoImage)
    ? SITE_DATA.assets.logoImage
    : "";

  // =========================================================================
  // 1. PURE BLACK SRI LANKAN TRADITIONAL WELCOME SPLASH (AUTO-EXPAND TO HOME)
  // =========================================================================
  const forceWelcome = new URLSearchParams(window.location.search).get("welcome") === "1";
  const alreadyWelcomed = sessionStorage.getItem("lahiru_welcomed_v2") === "1";

  if (!alreadyWelcomed || forceWelcome) {
    sessionStorage.setItem("lahiru_welcomed_v2", "1");

    const welcomeStyle = document.createElement("style");
    welcomeStyle.id = "lahiruWelcomeStyles";
    welcomeStyle.textContent = `
      #lahiruWelcomeOverlay {
        position: fixed;
        inset: 0;
        z-index: 99999;
        background: #000000;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: #ffffff;
        padding: 24px;
        overflow: hidden;
        clip-path: circle(150% at 50% 50%);
        transition: clip-path 0.85s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.65s ease;
      }
      #lahiruWelcomeOverlay.lw-expand-out {
        clip-path: circle(0% at 50% 50%);
        opacity: 0;
        pointer-events: none;
      }
      .lw-black-aura {
        position: absolute;
        width: 340px;
        height: 340px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(245, 183, 0, 0.2) 0%, rgba(245, 183, 0, 0) 70%);
        pointer-events: none;
        animation: lwPulseAura 2.4s ease-in-out infinite;
      }
      .lw-corner-ornament {
        position: absolute;
        width: 135px;
        height: 135px;
        opacity: 0.35;
        pointer-events: none;
      }
      .lw-tl { top: 14px; left: 14px; }
      .lw-tr { top: 14px; right: 14px; transform: scaleX(-1); }
      .lw-bl { bottom: 14px; left: 14px; transform: scaleY(-1); }
      .lw-br { bottom: 14px; right: 14px; transform: scale(-1, -1); }

      .lw-mandala-stage {
        position: relative;
        width: 220px;
        height: 220px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 22px;
        animation: lwPopIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .lw-ring-outer {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        animation: lwSpinCW 14s linear infinite;
        filter: drop-shadow(0 0 22px rgba(245, 183, 0, 0.45));
      }
      .lw-ring-inner {
        position: absolute;
        inset: 24px;
        width: calc(100% - 48px);
        height: calc(100% - 48px);
        animation: lwSpinCCW 9s linear infinite;
      }
      .lw-center-medallion {
        position: relative;
        z-index: 2;
        width: 98px;
        height: 98px;
        border-radius: 50%;
        background: #070707;
        border: 2.5px solid #f5b700;
        box-shadow: 0 0 0 6px rgba(245, 183, 0, 0.16), 0 0 32px rgba(245, 183, 0, 0.35);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
      .lw-center-medallion img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .lw-lt-mono {
        font-size: 1.65rem;
        font-weight: 900;
        letter-spacing: 0.06em;
        color: #f6c445;
        line-height: 1;
      }
      .lw-lotus-mini {
        font-size: 0.82rem;
        color: #f5b700;
        margin-top: 4px;
      }
      .lw-ayubowan {
        font-size: clamp(1.15rem, 2.6vw, 1.55rem);
        font-weight: 700;
        letter-spacing: 0.16em;
        color: #f6c445;
        margin: 0 0 6px;
        opacity: 0;
        transform: translateY(14px);
        animation: lwFadeUp 0.6s ease-out 0.2s forwards;
      }
      .lw-brand-heading {
        font-size: clamp(1.5rem, 3.8vw, 2.45rem);
        font-weight: 900;
        letter-spacing: 0.07em;
        color: #ffffff;
        margin: 0 0 10px;
        text-shadow: 0 0 24px rgba(245, 183, 0, 0.28);
        opacity: 0;
        transform: translateY(14px);
        animation: lwFadeUp 0.6s ease-out 0.38s forwards;
      }
      .lw-divider {
        width: 200px;
        height: 2px;
        background: linear-gradient(90deg, transparent, #f5b700, transparent);
        margin: 0 auto 12px;
        opacity: 0;
        animation: lwFadeUp 0.55s ease-out 0.45s forwards;
      }
      .lw-tagline {
        font-size: 0.96rem;
        color: rgba(255, 255, 255, 0.82);
        letter-spacing: 0.1em;
        margin: 0;
        opacity: 0;
        transform: translateY(12px);
        animation: lwFadeUp 0.6s ease-out 0.55s forwards;
      }
      @keyframes lwSpinCW {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes lwSpinCCW {
        from { transform: rotate(360deg); }
        to { transform: rotate(0deg); }
      }
      @keyframes lwPopIn {
        0% { opacity: 0; transform: scale(0.55) rotate(-35deg); }
        100% { opacity: 1; transform: scale(1) rotate(0deg); }
      }
      @keyframes lwFadeUp {
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes lwPulseAura {
        0%, 100% { transform: scale(0.95); opacity: 0.7; }
        50% { transform: scale(1.1); opacity: 1; }
      }
    `;
    document.head.appendChild(welcomeStyle);

    const outerMandalaSvg = `
      <svg viewBox="0 0 220 220" aria-hidden="true">
        <defs>
          <linearGradient id="slGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffe082" />
            <stop offset="50%" stop-color="#f5b700" />
            <stop offset="100%" stop-color="#b87a00" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="110" r="104" fill="none" stroke="url(#slGoldGrad)" stroke-width="1.5" stroke-dasharray="4 4" />
        <circle cx="110" cy="110" r="96" fill="none" stroke="url(#slGoldGrad)" stroke-width="2" />
        ${Array.from({ length: 16 }).map((_, i) => {
          const angle = i * 22.5;
          return `
            <g transform="rotate(${angle} 110 110)">
              <path d="M110 8 C116 18, 118 26, 110 34 C102 26, 104 18, 110 8 Z" fill="url(#slGoldGrad)" opacity="0.95" />
              <circle cx="110" cy="21" r="2" fill="#000000" />
            </g>
          `;
        }).join("")}
      </svg>
    `;

    const innerLotusSvg = `
      <svg viewBox="0 0 170 170" aria-hidden="true">
        <circle cx="85" cy="85" r="78" fill="none" stroke="#f6c445" stroke-width="1.6" />
        ${Array.from({ length: 12 }).map((_, i) => {
          const angle = i * 30;
          return `
            <g transform="rotate(${angle} 85 85)">
              <path d="M85 10 Q94 24 85 36 Q76 24 85 10 Z" fill="none" stroke="#ffe082" stroke-width="1.7" />
              <circle cx="85" cy="42" r="2.2" fill="#f5b700" />
            </g>
          `;
        }).join("")}
      </svg>
    `;

    const cornerSvg = `
      <svg viewBox="0 0 120 120" fill="none" stroke="#f5b700" stroke-width="2">
        <path d="M6 114 C6 50, 50 6, 114 6" />
        <path d="M18 114 C18 58, 58 18, 114 18" stroke-dasharray="4 4" />
        <path d="M10 10 C32 10, 42 24, 30 36 C20 46, 10 32, 22 22" />
        <circle cx="14" cy="14" r="3" fill="#f5b700" />
      </svg>
    `;

    const medallionInner = logoSrc
      ? `<img src="${logoSrc}" alt="${brand.name}" />`
      : `<span class="lw-lt-mono">LT</span><span class="lw-lotus-mini">❖ ශ්‍රී ලංකා ❖</span>`;

    const overlay = document.createElement("div");
    overlay.id = "lahiruWelcomeOverlay";
    overlay.innerHTML = `
      <div class="lw-black-aura"></div>
      <div class="lw-corner-ornament lw-tl">${cornerSvg}</div>
      <div class="lw-corner-ornament lw-tr">${cornerSvg}</div>
      <div class="lw-corner-ornament lw-bl">${cornerSvg}</div>
      <div class="lw-corner-ornament lw-br">${cornerSvg}</div>

      <div class="lw-mandala-stage">
        <div class="lw-ring-outer">${outerMandalaSvg}</div>
        <div class="lw-ring-inner">${innerLotusSvg}</div>
        <div class="lw-center-medallion">${medallionInner}</div>
      </div>

      <p class="lw-ayubowan">ආයුබෝවන් · AYUBOWAN</p>
      <h2 class="lw-brand-heading">${brand.name}</h2>
      <div class="lw-divider"></div>
      <p class="lw-tagline">Your journey · Our priority</p>
    `;
    document.body.appendChild(overlay);

    setTimeout(() => {
      overlay.classList.add("lw-expand-out");
      setTimeout(() => {
        if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 880);
    }, 2400);
  }

  // =========================================================================
  // 2. FLOATING ASSISTANT & CONTACT STACK (Lahiru Assistant, WhatsApp, More)
  // =========================================================================
  if (document.getElementById("lahiruFloatingStack")) return;

  const phoneDigits = brand.phoneDigits || "94715590699";
  const phoneDisplay = brand.phoneDisplay || "071 559 0699";
  const emailAddr = brand.email || "lahirutoursandtravel@gmail.com";

  function makeWa(text) {
    if (typeof buildWhatsAppUrl === "function") return buildWhatsAppUrl(text);
    return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(text)}`;
  }

  const tgUrl = `https://t.me/${phoneDigits}`;
  const mailUrl = `mailto:${encodeURIComponent(emailAddr)}?subject=${encodeURIComponent("Tour Inquiry — " + brand.name)}`;

  const logoSvg = `
    <svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true" style="display:block;">
      <circle cx="20" cy="20" r="19" fill="#0b2239" stroke="#f5b700" stroke-width="2" />
      <text x="20" y="24.5" text-anchor="middle" fill="#f5b700" font-size="13" font-weight="800" font-family="Arial, sans-serif" letter-spacing="0.5">LT</text>
    </svg>
  `;

  const waSvg = `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.46 0 .1 5.36.1 11.94c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.75 1.46h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.46-8.39zm-8.48 18.3h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.88 9.88 0 0 1-1.52-5.23c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/>
    </svg>
  `;

  const tgSvg = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M9.78 15.65l-.4 5.63c.57 0 .82-.25 1.12-.55l2.69-2.57 5.57 4.08c1.02.56 1.75.27 2.02-.94l3.66-17.15h.01c.32-1.51-.55-2.1-1.54-1.73L1.4 9.76c-1.47.57-1.45 1.39-.25 1.76l5.5 1.72L19.42 5.2c.6-.4 1.15-.18.7.22z"/>
    </svg>
  `;

  const mailSvg = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2.5"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>
  `;

  const style = document.createElement("style");
  style.id = "lahiruAssistantStyles";
  style.textContent = `
    #lahiruFloatingStack {
      position: fixed;
      right: 18px;
      bottom: 18px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
      font-family: inherit;
    }
    .lf-row {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      cursor: pointer;
      border: none;
      background: transparent;
      padding: 0;
    }
    .lf-pill {
      background: #ffffff;
      color: #0b2239;
      font-size: 0.78rem;
      font-weight: 700;
      padding: 6px 13px;
      border-radius: 999px;
      box-shadow: 0 6px 18px rgba(11, 34, 57, 0.16);
      border: 1px solid rgba(11, 34, 57, 0.08);
      white-space: nowrap;
      transition: transform 0.16s ease, box-shadow 0.16s ease;
    }
    .lf-row:hover .lf-pill {
      transform: translateX(-2px);
      box-shadow: 0 8px 22px rgba(11, 34, 57, 0.22);
    }
    .lf-assistant-ring {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      padding: 3px;
      background: linear-gradient(135deg, #f7d060, #e09f1f);
      box-shadow: 0 8px 20px rgba(11, 34, 57, 0.24);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      animation: lfGoldPulse 2.8s ease-in-out infinite;
    }
    @keyframes lfGoldPulse {
      0%, 100% { box-shadow: 0 6px 18px rgba(245, 183, 0, 0.28); }
      50% { box-shadow: 0 8px 26px rgba(245, 183, 0, 0.62); }
    }
    .lf-assistant-avatar {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: #0b2239;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .lf-assistant-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
    }
    .lf-circle-btn {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      box-shadow: 0 6px 16px rgba(11, 34, 57, 0.2);
      flex-shrink: 0;
      transition: transform 0.16s ease;
    }
    .lf-row:hover .lf-circle-btn {
      transform: scale(1.06);
    }
    .lf-wa-circle {
      background: #16a34a;
    }
    .lf-more-cluster {
      display: inline-flex;
      align-items: center;
    }
    .lf-tg-circle {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: #229ed9;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      box-shadow: 0 6px 14px rgba(34, 158, 217, 0.35);
      border: 2px solid #ffffff;
      transition: transform 0.16s ease;
    }
    .lf-mail-circle {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: #162b4d;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      box-shadow: 0 6px 14px rgba(11, 34, 57, 0.3);
      border: 2px solid #ffffff;
      margin-left: -10px;
      transition: transform 0.16s ease;
    }
    .lf-tg-circle:hover,
    .lf-mail-circle:hover {
      transform: scale(1.08);
      z-index: 2;
    }
    #lfChatPanel {
      position: fixed;
      right: 18px;
      bottom: 192px;
      width: 355px;
      max-width: calc(100vw - 36px);
      background: #ffffff;
      border: 1px solid #d9e1ea;
      border-radius: 16px;
      box-shadow: 0 18px 42px rgba(11, 34, 57, 0.24);
      z-index: 10000;
      display: none;
      flex-direction: column;
      overflow: hidden;
    }
    #lfChatPanel.open {
      display: flex;
    }
    .lf-chat-head {
      background: #0b2239;
      color: #ffffff;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .lf-chat-head strong {
      display: block;
      font-size: 0.92rem;
    }
    .lf-chat-head span {
      display: block;
      font-size: 0.72rem;
      color: #f6c445;
    }
    .lf-chat-close {
      background: transparent;
      border: none;
      color: #ffffff;
      font-size: 1.25rem;
      cursor: pointer;
      line-height: 1;
    }
    .lf-chat-body {
      padding: 12px;
      max-height: 290px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: #f8fafc;
      font-size: 0.82rem;
    }
    .lf-msg-bot {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      color: #0f172a;
      padding: 9px 12px;
      border-radius: 12px 12px 12px 2px;
      line-height: 1.5;
      white-space: pre-line;
    }
    .lf-msg-user {
      background: #0b2239;
      color: #ffffff;
      padding: 8px 11px;
      border-radius: 12px 12px 2px 12px;
      align-self: flex-end;
      line-height: 1.45;
    }
    .lf-quick-asks {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 0 12px 10px;
      background: #f8fafc;
    }
    .lf-qask-btn {
      background: #eef2f6;
      color: #0b2239;
      border: none;
      border-radius: 999px;
      padding: 4px 10px;
      font-size: 0.72rem;
      font-weight: 600;
      cursor: pointer;
    }
    .lf-chat-form {
      display: flex;
      border-top: 1px solid #e2e8f0;
      background: #ffffff;
    }
    .lf-chat-input {
      flex: 1;
      border: none;
      padding: 10px 12px;
      font-size: 0.82rem;
      outline: none;
      font-family: inherit;
    }
    .lf-chat-send {
      background: #0b2239;
      color: #ffffff;
      border: none;
      padding: 0 14px;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  const panel = document.createElement("div");
  panel.id = "lfChatPanel";
  panel.innerHTML = `
    <div class="lf-chat-head">
      <div>
        <strong>Lahiru Assistant</strong>
        <span>Ask anything about ${brand.name}</span>
      </div>
      <button type="button" id="lfCloseChatBtn" class="lf-chat-close" aria-label="Close chat">×</button>
    </div>
    <div id="lfChatBody" class="lf-chat-body">
      <div class="lf-msg-bot">Ayubowan! Welcome to ${brand.name}. Ask me anything about our vehicles, prices, one-way drops, destinations, best months, experiences, or contact details.</div>
    </div>
    <div class="lf-quick-asks">
      <button type="button" class="lf-qask-btn" data-q="All vehicle prices & seats">Vehicles &amp; rates</button>
      <button type="button" class="lf-qask-btn" data-q="How does pricing work?">Pricing guide</button>
      <button type="button" class="lf-qask-btn" data-q="Contact phone, WhatsApp, email, social">Contact info</button>
      <button type="button" class="lf-qask-btn" data-q="Best destinations and months">Destinations</button>
    </div>
    <form id="lfChatForm" class="lf-chat-form">
      <input id="lfChatInput" type="text" class="lf-chat-input" placeholder="Ask any question about the site..." required />
      <button type="submit" class="lf-chat-send">Send</button>
    </form>
  `;
  document.body.appendChild(panel);

  const avatarContent = logoSrc
    ? `<img src="${logoSrc}" alt="${brand.name} logo" />`
    : logoSvg;

  const stack = document.createElement("div");
  stack.id = "lahiruFloatingStack";
  stack.innerHTML = `
    <button type="button" id="lfAssistantTrigger" class="lf-row" aria-label="Open Lahiru Assistant">
      <span class="lf-pill">Lahiru Assistant</span>
      <span class="lf-assistant-ring">
        <span class="lf-assistant-avatar">${avatarContent}</span>
      </span>
    </button>

    <a id="lfWaTrigger" href="${makeWa("Hello " + brand.name + ", I would like to inquire about a tour or transfer.")}" target="_blank" rel="noopener" class="lf-row" aria-label="WhatsApp">
      <span class="lf-pill">WhatsApp</span>
      <span class="lf-circle-btn lf-wa-circle">${waSvg}</span>
    </a>

    <div class="lf-row" aria-label="More contact options">
      <span class="lf-pill">More</span>
      <span class="lf-more-cluster">
        <a href="${tgUrl}" target="_blank" rel="noopener" class="lf-tg-circle" title="Telegram" aria-label="Telegram">${tgSvg}</a>
        <a href="${mailUrl}" class="lf-mail-circle" title="Email" aria-label="Email">${mailSvg}</a>
      </span>
    </div>
  `;
  document.body.appendChild(stack);

  function getVehicles() {
    return (typeof SITE_DATA !== "undefined" && Array.isArray(SITE_DATA.vehicles)) ? SITE_DATA.vehicles : [];
  }
  function getPlaces() {
    return (typeof SITE_DATA !== "undefined" && Array.isArray(SITE_DATA.mapPlaces)) ? SITE_DATA.mapPlaces : [];
  }
  function getExperiences() {
    return (typeof SITE_DATA !== "undefined" && Array.isArray(SITE_DATA.experiences)) ? SITE_DATA.experiences : [];
  }

  function formatAllVehicles() {
    const list = getVehicles();
    if (!list.length) return "7 vehicle tiers are available from Alto to KDH High Roof (under 3 days per km in LKR, 3+ days per day in USD).";
    return "Our Vehicles:\n" + list.map(v => {
      const models = Array.isArray(v.models) ? v.models.join(", ") : "";
      return `• ${v.category} (Up to ${v.maxPassengers} pax): $${v.dayRateUSD}/day (3+ days) | ${v.kmRateLKR} LKR/km (<3 days)${models ? " — " + models : ""}`;
    }).join("\n");
  }

  function formatSingleVehicle(v) {
    const models = Array.isArray(v.models) ? v.models.join(", ") : "";
    return `${v.category}\n• Max Passengers: ${v.maxPassengers}\n• Models: ${models || "Private vehicle with driver"}\n• 3+ Days Rate: $${v.dayRateUSD}/day\n• Under 3 Days Rate: ${v.kmRateLKR} LKR/km`;
  }

  function formatPlace(p) {
    const must = Array.isArray(p.mustDo) ? p.mustDo.join(", ") : "";
    return `${p.name} (${p.category})\n• Best Time: ${p.bestTime}\n• Speciality: ${p.speciality}${must ? "\n• Highlights: " + must : ""}`;
  }

  function formatContactInfo() {
    return `Contact ${brand.name}:\n• Phone / WhatsApp: ${phoneDisplay} (wa.me/${phoneDigits})\n• Email: ${emailAddr}\n• Facebook: ${brand.facebookUrl || "Lahiru Tours And Travel"}\n• TikTok: ${brand.tiktokUrl || "@lahiru.tours8"}\n• Pages: Home, Plan Your Tour, Experience, Destination, Gallery, Contacts.`;
  }

  function answerCustomerQuestion(rawQ) {
    const q = rawQ.trim();
    const low = q.toLowerCase();

    const vehicles = getVehicles();
    const matchedVehicle = vehicles.find(v => {
      const cat = (v.category || "").toLowerCase();
      const id = (v.id || "").toLowerCase();
      const mods = Array.isArray(v.models) ? v.models.join(" ").toLowerCase() : "";
      return (cat && low.includes(cat)) || (id && low.includes(id)) || (mods && mods.split(/[\s,]+/).some(w => w.length > 2 && low.includes(w)));
    });
    if (matchedVehicle && (low.includes("price") || low.includes("rate") || low.includes("cost") || low.includes("seat") || low.includes("pax") || low.includes("passenger") || low.includes("km") || low.includes("day") || low.includes("model") || low.split(/\s+/).length <= 4)) {
      return formatSingleVehicle(matchedVehicle);
    }

    if (low.includes("vehicle") || low.includes("fleet") || low.includes("car") || low.includes("van") || low.includes("kdh") || low.includes("wagon") || low.includes("alto") || low.includes("seat") || low.includes("passenger") || low.includes("pax") || low.includes("price") || low.includes("rate") || low.includes("cost")) {
      if (matchedVehicle) return formatSingleVehicle(matchedVehicle);
      return formatAllVehicles();
    }

    if (low.includes("under 3") || low.includes("<3") || low.includes("per km") || low.includes("lkr") || low.includes("3+") || low.includes("per day") || low.includes("usd") || low.includes("currency") || low.includes("eur") || low.includes("gbp") || low.includes("aud") || low.includes("inr")) {
      return `Pricing & Policies:\n• Under 3 Days: Billed per kilometer in LKR (varies by vehicle tier).\n• 3+ Days: Billed per day in USD (viewable in USD, LKR, EUR, GBP, AUD, or INR).\n• One-Way Drop: Calculate point-to-point distance & LKR rate right on the Home page.`;
    }

    if (low.includes("one-way") || low.includes("one way") || low.includes("drop") || low.includes("transfer") || low.includes("airport") || low.includes("map") || low.includes("location") || low.includes("distance") || low.includes("km")) {
      return `One-Way Drop & Transfers:\n• Use the One-Way Drop Calculator on the Home page to select Pick-up & Drop-off (or pin any spot on the map).\n• Distance is auto-estimated in km and billed at the vehicle's LKR/km rate, with Google Maps links sent via WhatsApp.`;
    }

    const places = getPlaces();
    const matchedPlace = places.find(p => p.name && low.includes(p.name.toLowerCase()));
    if (matchedPlace) {
      return formatPlace(matchedPlace);
    }

    if (low.includes("destination") || low.includes("place") || low.includes("where") || low.includes("month") || low.includes("season") || low.includes("weather") || low.includes("jan") || low.includes("feb") || low.includes("mar") || low.includes("apr") || low.includes("may") || low.includes("jun") || low.includes("jul") || low.includes("aug") || low.includes("sep") || low.includes("oct") || low.includes("nov") || low.includes("dec") || low.includes("beach") || low.includes("hill") || low.includes("wildlife") || low.includes("culture") || low.includes("heritage")) {
      const names = places.slice(0, 10).map(p => p.name).join(", ");
      return `Sri Lanka Destinations & Seasons:\n• Categories: Culture & Heritage, Hill Country, Beaches, Wildlife, Adventure.\n• Popular Places: ${names || "Sigiriya, Kandy, Nuwara Eliya, Ella, Yala, Mirissa, Galle, Trincomalee, Arugam Bay"}.\n• South/West coast & Hill Country are best Dec–Mar; East coast shines May–Sep. Check Destinations for the full month-by-month guide.`;
    }

    const exps = getExperiences();
    const matchedExp = exps.find(e =>
      (e.title && low.includes(e.title.toLowerCase())) ||
      (e.category && low.includes(e.category.toLowerCase())) ||
      (e.location && low.includes(e.location.toLowerCase()))
    );
    if (matchedExp) {
      return `${matchedExp.title} (${matchedExp.category})\n• Location: ${matchedExp.location}\n• Details: ${matchedExp.summary}`;
    }
    if (low.includes("experience") || low.includes("adventure") || low.includes("safari") || low.includes("surf") || low.includes("raft") || low.includes("hike") || low.includes("train") || low.includes("thing to do") || low.includes("activity")) {
      const titles = exps.slice(0, 6).map(e => `${e.title} (${e.location})`).join("; ");
      return `Experiences & Adventures:\n${titles || "Wildlife safaris, surfing, white-water rafting, scenic hill train rides, tea plantations, and cultural heritage landmarks."} Visit the Experience page for full details.`;
    }

    if (low.includes("contact") || low.includes("phone") || low.includes("call") || low.includes("whatsapp") || low.includes("email") || low.includes("mail") || low.includes("facebook") || low.includes("tiktok") || low.includes("book") || low.includes("plan") || low.includes("itinerary") || low.includes("gallery") || low.includes("photo")) {
      return formatContactInfo();
    }

    return `Here is what you can explore on ${brand.name}:\n• Vehicles (7 tiers): Under 3 days per km (LKR), 3+ days per day (USD).\n• One-Way Drop Calculator: Instant distance & rate estimate with WhatsApp booking.\n• Destinations & Experiences: Interactive map, month-by-month guide, safaris, beaches, and hill country.\n• Contact: ${phoneDisplay} | ${emailAddr}\n\nAsk about any specific vehicle, place, price, or tour plan!`;
  }

  function addMessage(text, who) {
    const div = document.createElement("div");
    div.className = who === "user" ? "lf-msg-user" : "lf-msg-bot";
    div.textContent = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  const triggerBtn = document.getElementById("lfAssistantTrigger");
  const closeChatBtn = document.getElementById("lfCloseChatBtn");
  const chatBody = document.getElementById("lfChatBody");
  const chatForm = document.getElementById("lfChatForm");
  const chatInput = document.getElementById("lfChatInput");

  triggerBtn.addEventListener("click", () => {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) chatInput.focus();
  });

  closeChatBtn.addEventListener("click", () => {
    panel.classList.remove("open");
  });

  chatForm.addEventListener("submit", e => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    addMessage(text, "user");
    chatInput.value = "";
    setTimeout(() => addMessage(answerCustomerQuestion(text), "bot"), 160);
  });

  panel.querySelectorAll(".lf-qask-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const q = btn.dataset.q;
      addMessage(q, "user");
      setTimeout(() => addMessage(answerCustomerQuestion(q), "bot"), 160);
    });
  });
})();