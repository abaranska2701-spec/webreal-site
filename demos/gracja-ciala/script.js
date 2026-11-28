// Reading Progress Bar
const gcProgress = document.getElementById("gcProgress");
window.addEventListener("scroll", () => {
  if (!gcProgress) return;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  gcProgress.style.width = h > 0 ? `${(window.scrollY / h) * 100}%` : "0%";
});

// Subtle 3D Tilt on Hero Classes Card
const gcHeroCard = document.getElementById("gcHeroCard");
if (gcHeroCard && window.matchMedia("(pointer: fine)").matches) {
  gcHeroCard.addEventListener("mousemove", (e) => {
    const r = gcHeroCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gcHeroCard.style.animation = "none";
    gcHeroCard.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 7}deg)`;
  });
  gcHeroCard.addEventListener("mouseleave", () => {
    gcHeroCard.style.transform = "rotateY(0) rotateX(0)";
    gcHeroCard.style.animation = "gcCardFloat 5.5s ease-in-out infinite";
  });
}

// Auto-apply smooth staggered Scroll Reveal to all major cards & sections
document.querySelectorAll(".style-card, .price-card, .tip-card, .review-card, .social-banner, .rules-box, .map-card, .sec-head").forEach((el, i) => {
  el.classList.add("reveal");
  el.style.transitionDelay = `${(i % 4) * 0.07}s`;
});
const gcRevealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        gcRevealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => gcRevealObs.observe(el));

// Mobile nav
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");
menuBtn.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
mobileNav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// REAL weekly schedule from Gracja Ciała Fitssey
const scheduleData = {
  pon: [
    { time: "16:00 – 16:50", duration: "50 min", title: "Pole Junior (10–14 lat)", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "dzieci", levelLabel: "Kids · Wszystkie" },
    { time: "17:00 – 17:50", duration: "50 min", title: "Aerial Hoop (dzieci)", note: "Sala Dance", teacher: "Ania R.", level: "dzieci", levelLabel: "Kids · Wszystkie" },
    { time: "17:00 – 18:00", duration: "60 min", title: "Pole Dance P0 (nabór)", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "podstawy", levelLabel: "Intro-podstawy" },
    { time: "18:00 – 19:00", duration: "60 min", title: "Aerial Hoop (dorośli)", note: "Sala Dance", teacher: "Ania R.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "18:05 – 19:05", duration: "60 min", title: "Pole Dance P1", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "podstawy", levelLabel: "Początkujący" },
    { time: "19:10 – 20:10", duration: "60 min", title: "Stretching", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "20:15 – 21:15", duration: "60 min", title: "Pole Dance Mix", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "open", levelLabel: "Wszystkie poziomy" }
  ],
  wt: [
    { time: "09:00 – 10:00", duration: "60 min", title: "Pole Dance Mix", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "10:05 – 11:05", duration: "60 min", title: "Stretching", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "17:00 – 17:50", duration: "50 min", title: "Aerial Hoop (dzieci)", note: "Sala Dance", teacher: "Ania R.", level: "dzieci", levelLabel: "Kids · Wszystkie" },
    { time: "17:00 – 18:00", duration: "60 min", title: "Pole Dance P0", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "podstawy", levelLabel: "Intro-podstawy" },
    { time: "18:00 – 19:00", duration: "60 min", title: "Aerial Hoop (dorośli)", note: "Sala Dance", teacher: "Ania R.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "18:05 – 19:05", duration: "60 min", title: "Pole Dance P1", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "podstawy", levelLabel: "Początkujący" },
    { time: "19:10 – 20:10", duration: "60 min", title: "Pole Dance P1/P2", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "sredni", levelLabel: "Średniozaawansowany" },
    { time: "19:10 – 20:10", duration: "60 min", title: "Stretching", note: "Sala Dance", teacher: "Sylwia J.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "20:15 – 21:15", duration: "60 min", title: "Pole Dance P0 (nabór)", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "podstawy", levelLabel: "Intro-podstawy" }
  ],
  sr: [
    { time: "16:00 – 17:00", duration: "60 min", title: "Pole Dance Mix", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "17:00 – 18:00", duration: "60 min", title: "Pilates", note: "Sala Dance", teacher: "Yana L.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "17:00 – 18:00", duration: "60 min", title: "Pole Dance P0 (nabór)", note: "Sala Pole Dance", teacher: "Ania R.", level: "podstawy", levelLabel: "Intro-podstawy" },
    { time: "17:00 – 18:00", duration: "60 min", title: "Pole Dance P3", note: "Sala Pole Dance", teacher: "Sylwia J.", level: "sredni", levelLabel: "Zaawansowany" },
    { time: "18:05 – 19:00", duration: "55 min", title: "Akrobatyka na drążku (5–9 lat)", note: "Sala Pole Dance", teacher: "Weronika W.", level: "dzieci", levelLabel: "Kids · Wszystkie" },
    { time: "18:05 – 19:05", duration: "60 min", title: "Stretching", note: "Sala Dance", teacher: "Yana L.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "19:10 – 20:10", duration: "60 min", title: "Pole Choreo", note: "Sala Pole Dance", teacher: "Weronika W.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "20:15 – 21:15", duration: "60 min", title: "Pole Dance Mix", note: "Sala Pole Dance", teacher: "Weronika W.", level: "open", levelLabel: "Wszystkie poziomy" }
  ],
  czw: [
    { time: "09:00 – 10:00", duration: "60 min", title: "Pole Dance Mix", note: "Sala Pole Dance", teacher: "Ania R.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "10:05 – 11:05", duration: "60 min", title: "Stretching", note: "Sala Pole Dance", teacher: "Ania R.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "17:00 – 17:50", duration: "50 min", title: "Aerial Hoop (dzieci)", note: "Sala Dance", teacher: "Ania R.", level: "dzieci", levelLabel: "Kids · Wszystkie" },
    { time: "17:00 – 18:00", duration: "60 min", title: "Pole Dance P1", note: "Sala Pole Dance", teacher: "Daria G.", level: "podstawy", levelLabel: "Początkujący" },
    { time: "18:00 – 19:00", duration: "60 min", title: "Aerial Hoop (dorośli)", note: "Sala Dance", teacher: "Ania R.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "18:05 – 19:05", duration: "60 min", title: "Pole Dance Mix", note: "Sala Pole Dance", teacher: "Daria G.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "19:10 – 20:10", duration: "60 min", title: "Stretching", note: "Sala Pole Dance", teacher: "Yana L.", level: "open", levelLabel: "Wszystkie poziomy" }
  ],
  pt: [
    { time: "16:00 – 17:00", duration: "60 min", title: "Aerial (dzieci)", note: "Sala Dance", teacher: "Sofiia O.", level: "dzieci", levelLabel: "Kids · Wszystkie" },
    { time: "16:00 – 16:50", duration: "50 min", title: "Akrobatyka na drążku (5–9 lat)", note: "Sala Pole Dance", teacher: "Yana L.", level: "dzieci", levelLabel: "Kids · Wszystkie" },
    { time: "17:00 – 18:00", duration: "60 min", title: "Aerial (dorośli)", note: "Sala Dance", teacher: "Sofiia O.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "17:00 – 18:00", duration: "60 min", title: "Pilates", note: "Sala Dance", teacher: "Yana L.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "17:00 – 18:00", duration: "60 min", title: "Pole Dance P0 (nabór)", note: "Sala Pole Dance", teacher: "Ania R.", level: "podstawy", levelLabel: "Intro-podstawy" },
    { time: "18:00 – 19:00", duration: "60 min", title: "Aerial (mama + dziecko)", note: "Sala Dance", teacher: "Sofiia O.", level: "dzieci", levelLabel: "Mama + Dziecko" },
    { time: "18:05 – 19:05", duration: "60 min", title: "Pole Dance Mix", note: "Sala Pole Dance", teacher: "Ania R.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "18:05 – 19:05", duration: "60 min", title: "Stretching", note: "Sala Pole Dance", teacher: "Yana L.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "19:00 – 20:00", duration: "60 min", title: "Szpagaty (dorośli i dzieci)", note: "Sala Dance", teacher: "Sofiia O.", level: "open", levelLabel: "Wszystkie poziomy" }
  ],
  sob: [
    { time: "09:00 – 10:00", duration: "60 min", title: "Pole Dance Mix", note: "Sala Pole Dance", teacher: "Weronika W.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "10:05 – 11:05", duration: "60 min", title: "Exotic Basic 1", note: "Sala Pole Dance", teacher: "Weronika W.", level: "podstawy", levelLabel: "Podstawowy" },
    { time: "10:05 – 11:05", duration: "60 min", title: "Stretching", note: "Sala Dance", teacher: "Yana L.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "11:10 – 12:10", duration: "60 min", title: "Pilates", note: "Sala Dance", teacher: "Yana L.", level: "open", levelLabel: "Wszystkie poziomy" }
  ],
  nd: [
    { time: "11:00 – 12:00", duration: "60 min", title: "Aerial (dzieci)", note: "Sala Dance", teacher: "Sofiia O.", level: "dzieci", levelLabel: "Kids · Wszystkie" },
    { time: "12:00 – 13:00", duration: "60 min", title: "Aerial (dorośli)", note: "Sala Dance", teacher: "Sofiia O.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "13:00 – 14:00", duration: "60 min", title: "Szpagaty (dorośli i dzieci)", note: "Sala Dance", teacher: "Sofiia O.", level: "open", levelLabel: "Wszystkie poziomy" },
    { time: "14:00 – 15:00", duration: "60 min", title: "Aerial (mama + dziecko)", note: "Sala Dance", teacher: "Sofiia O.", level: "dzieci", levelLabel: "Mama + Dziecko" }
  ]
};

const dayNames = {
  pon: "Poniedziałek",
  wt: "Wtorek",
  sr: "Środa",
  czw: "Czwartek",
  pt: "Piątek",
  sob: "Sobota",
  nd: "Niedziela"
};

const levelClassMap = {
  podstawy: "lvl-beg",
  open: "lvl-open",
  sredni: "lvl-mid",
  dzieci: "lvl-kids"
};

let activeDay = "wt";

const scheduleList = document.getElementById("scheduleList");
const filterTrainer = document.getElementById("filterTrainer");
const filterRoom = document.getElementById("filterRoom");
const filterLevel = document.getElementById("filterLevel");
const resetFiltersBtn = document.getElementById("resetFilters");

function renderSchedule() {
  const trainerVal = filterTrainer.value;
  const roomVal = filterRoom.value;
  const levelVal = filterLevel.value;

  const items = (scheduleData[activeDay] || []).filter((item) => {
    const matchTrainer = trainerVal === "all" || item.teacher === trainerVal;
    const matchRoom = roomVal === "all" || item.note === roomVal;
    const matchLevel =
      levelVal === "all" ||
      (levelVal === "Kids" ? item.level === "dzieci" : item.levelLabel === levelVal);
    return matchTrainer && matchRoom && matchLevel;
  });

  if (items.length === 0) {
    scheduleList.innerHTML = `<div class="sch-empty">Brak zajęć pasujących do wybranych filtrów w dniu: <strong>${dayNames[activeDay]}</strong>. Zmień dzień lub wyczyść filtry.</div>`;
    return;
  }

  scheduleList.innerHTML = items
    .map(
      (item, idx) => `
      <div class="sch-row" style="animation-delay: ${idx * 0.055}s">
        <div class="sch-time">${item.time}<small>${item.duration}</small></div>
        <div class="sch-title">
          <strong>${item.title}</strong>
          <span>${item.note}</span>
        </div>
        <div class="sch-teacher">Trener: <strong>${item.teacher}</strong></div>
        <div><span class="lvl ${levelClassMap[item.level]}">${item.levelLabel}</span></div>
        <div>
          <button class="btn btn-primary btn-sm open-signup" data-class="${item.title} (${dayNames[activeDay]} ${item.time})">Zapisz się</button>
        </div>
      </div>`
    )
    .join("");

  bindSignupButtons();
}

document.querySelectorAll(".day-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".day-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeDay = tab.dataset.day;
    renderSchedule();
  });
});

[filterTrainer, filterRoom, filterLevel].forEach((sel) => {
  sel.addEventListener("change", renderSchedule);
});

resetFiltersBtn.addEventListener("click", () => {
  filterTrainer.value = "all";
  filterRoom.value = "all";
  filterLevel.value = "all";
  renderSchedule();
});

document.querySelectorAll(".p-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".p-tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".pricing-panel").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("ptab-" + tab.dataset.ptab).classList.add("active");
  });
});

const modal = document.getElementById("signupModal");
const modalSelectedClass = document.getElementById("modalSelectedClass");
const closeModal = document.getElementById("closeModal");

function bindSignupButtons() {
  document.querySelectorAll(".open-signup").forEach((btn) => {
    btn.onclick = () => {
      if (modalSelectedClass) modalSelectedClass.textContent = "Wybrano: " + btn.dataset.class;
      if (modal) modal.classList.add("open");
    };
  });
}

if (closeModal && modal) {
  closeModal.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

renderSchedule();
bindSignupButtons();

// Interactive Hero Class Matcher -> filters & scrolls straight to matching day in schedule!
const matcherChoices = document.querySelectorAll(".m-choice");
const mrTitle = document.getElementById("mrTitle");
const mrDesc = document.getElementById("mrDesc");
const mrJumpBtn = document.getElementById("mrJumpBtn");
let selectedRecDay = "wt";
let selectedRecLevel = "Intro-podstawy";

if (matcherChoices.length && mrTitle && mrDesc) {
  matcherChoices.forEach((btn) => {
    btn.addEventListener("click", () => {
      matcherChoices.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      mrTitle.textContent = btn.dataset.recTitle;
      mrDesc.textContent = btn.dataset.recDesc;
      selectedRecDay = btn.dataset.recDay || "wt";
      selectedRecLevel = btn.dataset.recLevel || "all";
    });
  });

  if (mrJumpBtn) {
    mrJumpBtn.addEventListener("click", () => {
      activeDay = selectedRecDay;
      document.querySelectorAll(".day-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.day === activeDay);
      });
      if (filterTrainer) filterTrainer.value = "all";
      if (filterRoom) filterRoom.value = "all";
      if (filterLevel) filterLevel.value = selectedRecLevel;
      renderSchedule();
      document.getElementById("grafik")?.scrollIntoView({ behavior: "smooth" });
    });
  }
}

// FAQ Accordion toggle
document.querySelectorAll(".gc-faq-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});
