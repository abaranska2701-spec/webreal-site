// Smooth cycling editorial italic phrase in Hero
const morphWord = document.getElementById("morphWord");
if (morphWord) {
  const phrases = [
    "prawdziwym projekcie,",
    "własnej strategii,",
    "czystym designie,",
    "szybkim kodzie,"
  ];
  let idx = 0;
  setInterval(() => {
    morphWord.classList.add("fade-out");
    setTimeout(() => {
      idx = (idx + 1) % phrases.length;
      morphWord.textContent = phrases[idx];
      morphWord.classList.remove("fade-out");
    }, 360);
  }, 3200);
}

// Interactive Hero Quiz Card
const quizFeedback = document.getElementById("quizFeedback");
document.querySelectorAll(".q-opt").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".q-opt").forEach((b) => b.classList.remove("correct", "wrong"));
    const isOk = btn.dataset.ok === "yes";
    btn.classList.add(isOk ? "correct" : "wrong");
    if (quizFeedback) {
      quizFeedback.textContent = btn.dataset.msg;
      quizFeedback.className = "quiz-feedback" + (isOk ? " ok" : "");
    }
  });
});

// Live Interactive Website Quote Calculator
const crBtns = document.querySelectorAll(".cr-btn");
const calcAdds = document.querySelectorAll(".calc-add");
const pagesSlider = document.getElementById("pagesSlider");
if (crBtns.length && pagesSlider) {
  let baseCost = 1900;
  let baseName = "Strona Firmowa Biznes";
  let baseDays = "10–14 dni";

  function updateCalculator() {
    let addons = 0;
    calcAdds.forEach((c) => { if (c.checked) addons += Number(c.value); });
    const pages = Number(pagesSlider.value);
    const pagesCost = pages * 150;
    const total = baseCost + addons + pagesCost;

    document.getElementById("pagesVal").textContent = pages === 1 ? "1 podstrona" : (pages >= 2 && pages <= 4 ? `${pages} podstrony` : `${pages} podstron`);
    document.getElementById("csBadge").textContent = baseName.toUpperCase();
    document.getElementById("csBase").textContent = baseCost.toLocaleString("pl-PL") + " zł";
    document.getElementById("csAddons").textContent = addons.toLocaleString("pl-PL") + " zł";
    document.getElementById("csPages").textContent = pagesCost.toLocaleString("pl-PL") + " zł";
    document.getElementById("csDays").textContent = baseDays;
    document.getElementById("csTotal").textContent = total.toLocaleString("pl-PL") + " zł";
  }

  crBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      crBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      baseCost = Number(btn.dataset.base);
      baseName = btn.dataset.name;
      baseDays = btn.dataset.days;
      updateCalculator();
    });
  });
  calcAdds.forEach((c) => c.addEventListener("change", updateCalculator));
  pagesSlider.addEventListener("input", updateCalculator);
  updateCalculator();

  document.getElementById("calcOrderBtn").addEventListener("click", () => {
    const selectedAddons = [...calcAdds].filter((c) => c.checked).map((c) => c.dataset.label);
    const msgField = document.getElementById("fMsg");
    if (msgField) {
      msgField.value = `Konfiguracja z kalkulatora: ${baseName}, dodatkowe podstrony: ${pagesSlider.value}${selectedAddons.length ? ", dodatki: " + selectedAddons.join(", ") : ""} (szacunkowo: ${document.getElementById("csTotal").textContent}).`;
    }
    document.getElementById("wycena").scrollIntoView({ behavior: "smooth" });
  });
}

// One-click Copy Phone / Email in Footer
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    navigator.clipboard?.writeText(btn.dataset.copy);
    const old = btn.textContent;
    btn.textContent = "Skopiowano ✓";
    setTimeout(() => (btn.textContent = old), 1600);
  });
});

// Gantt 14-Day Stage Bars Grow Animation on Scroll
const ganttCard = document.getElementById("ganttCard");
if (ganttCard) {
  const ganttObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          ganttCard.classList.add("bars-in");
          ganttObs.unobserve(ganttCard);
        }
      });
    },
    { threshold: 0.2 }
  );
  ganttObs.observe(ganttCard);
}

// Sticky header shadow + GPU-composited top reading progress bar (passive + rAF)
const siteHeader = document.getElementById("siteHeader");
const scrollProgress = document.getElementById("scrollProgress");
let cachedDocHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
let scrollRaf = null;

function updateScrollMetrics() {
  cachedDocHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
}
window.addEventListener("resize", updateScrollMetrics, { passive: true });
window.addEventListener("load", updateScrollMetrics, { passive: true });

window.addEventListener("scroll", () => {
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => {
    const y = window.scrollY;
    if (siteHeader) siteHeader.classList.toggle("scrolled", y > 12);
    if (scrollProgress) {
      const ratio = Math.min(1, Math.max(0, y / cachedDocHeight));
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
    scrollRaf = null;
  });
}, { passive: true });

// Expandable Services Accordion (01–05 Bulbree Style)
document.querySelectorAll(".offer-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const row = btn.parentElement;
    const isOpen = row.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});

// Scroll Reveal Observer
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
);
revealEls.forEach((el) => revealObserver.observe(el));

// Animated Stat Counters
const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix || "";
      const duration = 1100;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.4 }
);
counters.forEach((c) => counterObserver.observe(c));

// Mobile menu toggle
const hamburger = document.getElementById("hamburger");
const navMobile = document.getElementById("navMobile");
hamburger.addEventListener("click", () => {
  const open = navMobile.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(open));
});
navMobile.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMobile.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// Scale live iframe previews + pause offscreen iframes so Safari scrolls at 60fps
function scalePortfolioIframes() {
  document.querySelectorAll(".iframe-viewport").forEach((vp) => {
    const iframe = vp.querySelector("iframe");
    if (!iframe) return;
    const scale = vp.clientWidth / 1280;
    iframe.style.transform = `scale(${scale})`;
  });
}
window.addEventListener("resize", scalePortfolioIframes, { passive: true });
window.addEventListener("DOMContentLoaded", scalePortfolioIframes);
scalePortfolioIframes();

// Keep offscreen portfolio iframes hidden from Safari compositor until near viewport
const iframeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const iframe = entry.target.querySelector("iframe");
      if (!iframe) return;
      iframe.style.visibility = entry.isIntersecting ? "visible" : "hidden";
    });
  },
  { rootMargin: "350px 0px" }
);
document.querySelectorAll(".iframe-viewport").forEach((vp) => iframeObserver.observe(vp));

// Portfolio category filtering
const filterChips = document.querySelectorAll(".filter-chip");
const portfolioCards = document.querySelectorAll(".portfolio-card");

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const cat = chip.dataset.filter;
    portfolioCards.forEach((card) => {
      card.classList.toggle("hidden", cat !== "all" && card.dataset.cat !== cat);
    });
    // Recalculate scales in case cards were previously hidden (width 0)
    requestAnimationFrame(scalePortfolioIframes);
  });
});

// Pricing CTA buttons pre-select package and scroll smoothly to quote form
const planSelect = document.getElementById("fPlan");
document.querySelectorAll(".select-plan").forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.dataset.plan;
    if (planSelect && plan) {
      planSelect.value = plan;
    }
    document.getElementById("wycena").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("fName").focus(), 450);
  });
});

// FAQ accordion
document.querySelectorAll(".faq-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.parentElement;
    const isOpen = item.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });
});

// Quote form validation & live FormSubmit submission (works on GitHub Pages)
const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/webreal.kontakt@gmail.com";
const quoteForm = document.getElementById("quoteForm");
const formFeedback = document.getElementById("formFeedback");

quoteForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = quoteForm.name.value.trim();
  const email = quoteForm.email.value.trim();
  const phone = quoteForm.phone ? quoteForm.phone.value.trim() : "";
  const plan = quoteForm.plan ? quoteForm.plan.value : "";
  const msg = quoteForm.message.value.trim();
  const honey = quoteForm._honey ? quoteForm._honey.value : "";

  if (!name || !email || !msg) {
    formFeedback.textContent = "Uzupełnij proszę wymagane pola oznaczone gwiazdką (*).";
    formFeedback.className = "form-feedback err";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formFeedback.textContent = "Podaj poprawny adres e-mail.";
    formFeedback.className = "form-feedback err";
    return;
  }

  const submitBtn = quoteForm.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;
  formFeedback.textContent = "Wysyłanie zapytania...";
  formFeedback.className = "form-feedback";

  try {
    const res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        "Imię i nazwisko": name,
        "E-mail": email,
        "Telefon": phone || "nie podano",
        "Pakiet": plan,
        "Opis firmy / strony": msg,
        _replyto: email,
        _subject: `Nowe zapytanie o wycenę — ${name} (webreal.pl)`,
        _template: "table",
        _captcha: "false",
        _honey: honey
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === "false" || data.success === false) {
      throw new Error("Błąd sieci");
    }
    formFeedback.textContent = `Dziękuję, ${name}! Twoje zapytanie zostało wysłane. Odpowiem w ciągu 24h.`;
    formFeedback.className = "form-feedback ok";
    quoteForm.reset();
  } catch (_) {
    formFeedback.textContent = "Nie udało się wysłać formularza — napisz proszę bezpośrednio na webreal.kontakt@gmail.com lub zadzwoń: +48 665 668 871.";
    formFeedback.className = "form-feedback err";
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

// Moderated Client Review Form (Star picker + FormSubmit submission)
const starBtns = document.querySelectorAll(".star-btn");
const rRatingInput = document.getElementById("rRating");
const starLabel = document.getElementById("starLabel");
if (starBtns.length && rRatingInput) {
  starBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = Number(btn.dataset.val);
      rRatingInput.value = val;
      if (starLabel) starLabel.textContent = `${val} / 5`;
      starBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.val) <= val));
    });
  });
}

const reviewForm = document.getElementById("reviewForm");
const reviewFeedback = document.getElementById("reviewFeedback");
if (reviewForm && reviewFeedback) {
  reviewForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = reviewForm.name.value.trim();
    const company = reviewForm.company ? reviewForm.company.value.trim() : "";
    const rating = rRatingInput ? rRatingInput.value : "5";
    const text = reviewForm.text.value.trim();
    const honey = reviewForm._honey ? reviewForm._honey.value : "";

    if (!name || !text) {
      reviewFeedback.textContent = "Uzupełnij proszę swoje imię oraz treść opinii (*).";
      reviewFeedback.className = "form-feedback err";
      return;
    }

    const submitBtn = reviewForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    reviewFeedback.textContent = "Wysyłanie opinii...";
    reviewFeedback.className = "form-feedback";

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          "Ocena": `${rating} / 5`,
          "Imię i nazwisko": name,
          "Firma / strona": company || "nie podano",
          "Treść opinii": text,
          _subject: `Nowa opinia klienta (${rating}/5) — ${name} (webreal.pl)`,
          _template: "table",
          _captcha: "false",
          _honey: honey
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false" || data.success === false) {
        throw new Error("Błąd sieci");
      }
      reviewFeedback.textContent = `Dziękuję, ${name}! Twoja opinia została przesłana i pojawi się na stronie po weryfikacji.`;
      reviewFeedback.className = "form-feedback ok";
      reviewForm.reset();
      if (rRatingInput) rRatingInput.value = 5;
      if (starLabel) starLabel.textContent = "5 / 5";
      starBtns.forEach((b) => b.classList.add("active"));
    } catch (_) {
      reviewFeedback.textContent = "Nie udało się wysłać opinii — możesz ją przesłać bezpośrednio na webreal.kontakt@gmail.com.";
      reviewFeedback.className = "form-feedback err";
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
