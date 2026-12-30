/* ==========================================================================
   Shree Technologies (Baramati) — Upgraded Interactive Website Logic
   100% Free Static JS · Zero Paid Backends
   ========================================================================== */

(function () {
  "use strict";

  const WA_NUMBER = "917972600917";

  const PRODUCTS = {
    tray42: {
      eyebrow: "Seedling Trays · SKU ST-PT-42",
      title: "42-Cell Seedling Tray",
      image: "assets/tray-60-square.jpg",
      imageAlt: "Extra-large cavity seedling tray for vine crops",
      isContain: true,
      packing: "Tray Footprint: 540 × 280 mm · Bulk & Retail Supply",
      metrics: [
        { value: "42 Cells", label: "Extra-large cavities" },
        { value: "95 cc", label: "Volume · 55 mm depth" },
        { value: "1.40 kg", label: "Loose cocopeat / tray" }
      ],
      overview:
        "Extra-large root plug cavities engineered for vigorous vine crops requiring rapid root spread before transplanting — watermelon, muskmelon, bitter gourd, and ridge gourd.",
      specs: [
        ["Dimensions", "540 × 280 mm"],
        ["Cell Volume", "95 cc"],
        ["Cell Depth", "55 mm"],
        ["Nursery Cycle", "18–22 days"],
        ["Material", "UV-Stabilized HIPS / PP"]
      ],
      selectValue: "Seedling Trays - 42 Cells"
    },
    tray60: {
      eyebrow: "Seedling Trays · SKU ST-PT-60SQ",
      title: "60-Cell Square Agricultural Tray",
      image: "assets/tray-60-square.jpg",
      imageAlt: "60-cavity square agricultural seedling tray with multi-hole drainage base",
      isContain: true,
      packing: "Tray Footprint: 540 × 280 mm · Real Product Photo",
      metrics: [
        { value: "60 Cells", label: "Square (10 × 6) grid" },
        { value: "68 cc", label: "Volume · 50 mm depth" },
        { value: "1.25 kg", label: "Loose cocopeat / tray" }
      ],
      overview:
        "Deep, well-aerated square cavities with multi-point drainage bases preventing waterlogging — ideal for papaya, cucumber, drumstick, and grafted saplings.",
      specs: [
        ["Dimensions", "540 × 280 mm"],
        ["Base Design", "Centre + corner drainage holes"],
        ["Cell Depth", "50 mm"],
        ["Nursery Cycle", "22–28 days"],
        ["Material", "UV-Stabilized HIPS / PP"]
      ],
      selectValue: "Seedling Trays - 60 Cells"
    },
    tray70: {
      eyebrow: "Seedling Trays · SKU ST-PT-70",
      title: "70-Cell Agricultural Tray",
      image: "assets/tray-70.jpg",
      imageAlt: "70-cavity staggered round agricultural seedling tray",
      isContain: true,
      packing: "Tray Footprint: 540 × 280 mm · Real Product Photo",
      metrics: [
        { value: "70 Cells", label: "Staggered round layout" },
        { value: "56 cc", label: "Volume · 48 mm depth" },
        { value: "1.15 kg", label: "Loose cocopeat / tray" }
      ],
      overview:
        "Balanced root volume and bench density for polyhouse bell peppers, capsicum, tomato, brinjal, gourds, and sweet corn with airy leaf spacing.",
      specs: [
        ["Dimensions", "540 × 280 mm"],
        ["Cell Pattern", "Staggered Honeycomb Round"],
        ["Cell Depth", "48 mm"],
        ["Nursery Cycle", "24–30 days"],
        ["Material", "UV-Stabilized HIPS / PP"]
      ],
      selectValue: "Seedling Trays - 70 Cells"
    },
    tray70cane: {
      eyebrow: "Sugarcane Trays · SKU ST-PT-70SC",
      title: "70-Cell Sugarcane Seedling Tray",
      image: "assets/tray-70-sugarcane.jpg",
      imageAlt: "70-cavity sugarcane seedling tray with deep vertical round cells",
      isContain: true,
      packing: "Popular across Baramati & Pune Sugarcane Nurseries",
      metrics: [
        { value: "70 Cells", label: "Deep tapered cones" },
        { value: "Slotted", label: "Air-pruning drainage" },
        { value: "Single-Bud", label: "Sugarcane sett sizing" }
      ],
      overview:
        "Purpose-built deep-well sugarcane seedling tray widely used across Baramati and western Maharashtra cane belts. Holds generous loose Prakruthi Cocopeat around single-bud setts for strong tillering.",
      specs: [
        ["Application", "Single-Bud Sugarcane Setts"],
        ["Base Design", "Reinforced Slotted Drainage"],
        ["Recommended Media", "Prakruthi Loose Cocopeat"],
        ["Durability", "Reusable multi-cycle sheet"],
        ["Supply", "Baramati Wholesale Dispatch"]
      ],
      selectValue: "Seedling Trays - 70 Cells (Sugarcane)"
    },
    tray104: {
      eyebrow: "Seedling Trays · SKU ST-PT-102 / 104",
      title: "102 & 104-Cell Commercial Nursery Trays",
      image: "assets/tray-104.jpg",
      imageAlt: "104-cavity black seedling agricultural tray",
      isContain: true,
      packing: "Tray Footprint: 540 × 280 mm · Commercial Nursery Standard",
      metrics: [
        { value: "102 / 104", label: "High-demand cell counts" },
        { value: "34–36 cc", label: "Volume · 40–42 mm depth" },
        { value: "0.90–0.95 kg", label: "Loose cocopeat / tray" }
      ],
      overview:
        "Commercial nursery standards balancing high seedling count with sturdy stem girth for tomato, chilli, cabbage, cauliflower, brinjal, and broccoli.",
      specs: [
        ["Dimensions", "540 × 280 mm"],
        ["102-Cell Spec", "36 cc · 42 mm · 0.95 kg media"],
        ["104-Cell Spec", "34 cc · 40 mm · 0.90 kg media"],
        ["Nursery Cycle", "25–30 days"],
        ["Lifting", "Manual or automated plug release"]
      ],
      selectValue: "Seedling Trays - 104 Cells"
    },
    tray126: {
      eyebrow: "Seedling Trays · SKU ST-PT-126",
      title: "126-Cell High-Density Seedling Tray",
      image: "assets/tray-104.jpg",
      imageAlt: "High-density multi-cell seedling tray",
      isContain: true,
      packing: "Tray Footprint: 540 × 280 mm · Maximum Bench Density",
      metrics: [
        { value: "126 Cells", label: "Maximum bench yield" },
        { value: "24 cc", label: "Volume · 38 mm depth" },
        { value: "0.80 kg", label: "Loose cocopeat / tray" }
      ],
      overview:
        "High-density tray maximizing greenhouse bench capacity for small-seeded crops including marigold, onion, lettuce, and high-density chilli nurseries.",
      specs: [
        ["Dimensions", "540 × 280 mm"],
        ["Cell Volume", "24 cc"],
        ["Cell Depth", "38 mm"],
        ["Nursery Cycle", "20–25 days"],
        ["Material", "UV-Stabilized HIPS / PP"]
      ],
      selectValue: "Seedling Trays - 126 Cells"
    },
    loosebag: {
      eyebrow: "Prakruthi Cocopeat · SKU ST-PC-BAG",
      title: "Prakruthi Loose Cocopeat (25 kg / 50 kg Sacks)",
      image: "assets/product-loose-bag.jpg",
      imageAlt: "White woven wholesale sacks filled with loose Prakruthi cocopeat",
      isContain: false,
      packing: "25 kg / 50 kg Commercial Nursery Sacks · No Bricks",
      metrics: [
        { value: "Loose", label: "Zero bricks / no soaking" },
        { value: "pH 5.5–6.8", label: "Balanced root uptake" },
        { value: "< 0.5 mS/cm", label: "Low-EC washed grade" }
      ],
      overview:
        "Ready-to-use screened loose cocopeat packed in durable 25 kg and 50 kg woven PP sacks. Open and fill seedling trays directly — improving aeration and rapid root establishment.",
      specs: [
        ["Form Factor", "Ready-to-Use Loose Cocopeat"],
        ["pH Range", "5.5 – 6.8"],
        ["Electrical Conductivity", "< 0.5 mS/cm (Low-EC Washed)"],
        ["Water Retention", "Up to 8× Dry Weight"],
        ["Packaging", "25 kg / 50 kg Nursery Sacks"]
      ],
      selectValue: "Prakruthi Cocopeat (Loose Cocopeat)"
    },
    decomposed: {
      eyebrow: "Prakruthi Cocopeat · SKU ST-PC-DEC",
      title: "Decomposed Loose Cocopeat (Bulk Supply)",
      image: "assets/cocopeat-decomposed.jpg",
      imageAlt: "Hands lifting rich dark brown decomposed loose cocopeat",
      isContain: false,
      packing: "Retail Pickups & Full-Truck Bulk Loads from Baramati",
      metrics: [
        { value: "Up to 8×", label: "Moisture holding capacity" },
        { value: "Aged Media", label: "Naturally decomposed" },
        { value: "Bulk / Sack", label: "Flexible order volumes" }
      ],
      overview:
        "Clean, aged, low-dust loose coconut coir pith ideal for seed germination media, nursery & horticulture beds, soil conditioning, and polyhouse cultivation.",
      specs: [
        ["Brand", "Prakruthi Cocopeat"],
        ["Applications", "Germination, Nursery, Soil Mix"],
        ["Form", "Non-compressed Loose Media"],
        ["Service Area", "Baramati, Pune & Maharashtra"],
        ["Order Type", "Retail to Full-Truck Loads"]
      ],
      selectValue: "Both Seedling Trays & Prakruthi Cocopeat"
    }
  };

  const SPEC_SHEETS = {
    trays: {
      headers: ["Cell Count", "Volume / Depth", "Cocopeat / Tray", "Ideal Crops", "Cycle"],
      rows: [
        ["<strong>42 Cells</strong>", "95 cc · 55 mm", "1.40 kg", "Watermelon, muskmelon, gourds", "18–22 d"],
        ["<strong>60 Cells (Sq)</strong>", "68 cc · 50 mm", "1.25 kg", "Papaya, cucumber, drumstick", "22–28 d"],
        ["<strong>70 Cells</strong>", "56 cc · 48 mm", "1.15 kg", "Capsicum, tomato, brinjal, corn", "24–30 d"],
        ["<strong>70 Cells (Cane)</strong>", "Deep Cone", "1.15 kg", "Single-bud sugarcane setts", "25–30 d"],
        ["<strong>102 Cells</strong>", "36 cc · 42 mm", "0.95 kg", "Tomato, chilli, cabbage, cauliflower", "25–30 d"],
        ["<strong>104 Cells</strong>", "34 cc · 40 mm", "0.90 kg", "Chilli, brinjal, tomato, broccoli", "25–30 d"],
        ["<strong>126 Cells</strong>", "24 cc · 38 mm", "0.80 kg", "Marigold, onion, lettuce, chilli", "20–25 d"]
      ]
    },
    cocopeat: {
      headers: ["Parameter", "Specification", "Benefit for Nurseries", "Packaging"],
      rows: [
        ["<strong>Form Factor</strong>", "Loose Cocopeat", "Open bag & fill directly (zero soaking)", "25 kg / 50 kg"],
        ["<strong>pH Range</strong>", "5.5 – 6.8", "Balanced for smooth nutrient & root uptake", "All sacks"],
        ["<strong>EC Level</strong>", "&lt; 0.5 mS/cm", "Low-EC washed grade prevents salt burn", "Washed lots"],
        ["<strong>Water Retention</strong>", "Up to 8× dry wt.", "Uniform moisture across every cell", "All grades"],
        ["<strong>Supply Format</strong>", "Retail to FTL", "Mix trays & loose sacks on one truck", "Baramati"]
      ]
    }
  };

  const STEPS = [
    {
      num: "01",
      title: "Select the Appropriate Seedling Tray",
      desc: "Choose from 42, 60, 70 (or 70 Sugarcane), 102, 104, or 126 cell trays based on your crop root volume and nursery bench space.",
      image: "assets/tray-104.jpg",
      alt: "104-cavity black seedling tray"
    },
    {
      num: "02",
      title: "Fill the Cells with Loose Cocopeat",
      desc: "Open Prakruthi Loose Cocopeat sacks and fill each tray cell evenly without over-compacting so roots keep full oxygen flow.",
      image: "assets/cocopeat-burlap.jpg",
      alt: "Rich loose Prakruthi cocopeat beside metal scoop and sack"
    },
    {
      num: "03",
      title: "Sow the Seeds",
      desc: "Place one seed (or single-bud sugarcane sett) per cell at the recommended depth and cover lightly with screened loose cocopeat.",
      image: "assets/product-loose-scoop.jpg",
      alt: "Wooden scoop with fine screened loose cocopeat"
    },
    {
      num: "04",
      title: "Maintain Suitable Moisture",
      desc: "Water gently with a fine rose can or overhead misting system so the moisture-retentive cocopeat stays uniformly damp.",
      image: "assets/step-germination.jpg",
      alt: "Young seedlings emerging in damp loose cocopeat tray cells"
    },
    {
      num: "05",
      title: "Watch Healthy Seedlings Grow",
      desc: "Uniform cell aeration encourages strong white root plugs, sturdy stems, and even canopy height across greenhouse benches.",
      image: "assets/hero-nursery.jpg",
      alt: "Healthy nursery rows growing uniformly inside polyhouse"
    },
    {
      num: "06",
      title: "Transplant Seedlings When Ready",
      desc: "Lift intact cocopeat root plugs cleanly from the tray cells for low-shock field or polyhouse transplanting and faster establishment.",
      image: "assets/step-transplant.jpg",
      alt: "Farmer lifting intact white-root seedling plug in field"
    }
  ];

  const GALLERY = [
    { src: "assets/hero-nursery.jpg", title: "Polyhouse Nursery Rows", cat: "Protected Cultivation", detail: "Structured shade-net nursery rows optimized for Maharashtra commercial growers." },
    { src: "assets/cocopeat-burlap.jpg", title: "Prakruthi Loose Cocopeat", cat: "Growing Media", detail: "Pre-screened, low-EC loose cocopeat ready for direct tray filling — zero bricks." },
    { src: "assets/step-germination.jpg", title: "Uniform Seed Germination", cat: "Germination Stage", detail: "Balanced moisture holding across every cell drives even cotyledon emergence." },
    { src: "assets/step-transplant.jpg", title: "Intact White Root Plugs", cat: "Field Transplanting", detail: "Firm cocopeat plugs lift cleanly from trays, minimizing transplant shock." },
    { src: "assets/product-loose-bag.jpg", title: "25 / 50 kg Wholesale Sacks", cat: "Bulk Packaging", detail: "Durable woven PP bags filled with loose, soft, ready-to-sow Prakruthi Cocopeat." },
    { src: "assets/cocopeat-decomposed.jpg", title: "Decomposed Coir Texture", cat: "Nursery Grade", detail: "Naturally aged, low-dust decomposed loose cocopeat ideal for sugarcane & vegetables." }
  ];

  const CALC_KG = { 42: 1.4, 60: 1.25, 70: 1.15, 102: 0.95, 104: 0.9, 126: 0.8 };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ------------------------------------------------------------------------
     Sticky Header & Active Nav Link
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);
    const pos = window.scrollY + 140;
    let activeId = "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= pos) activeId = `#${sec.id}`;
    });
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === activeId));
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* Mobile Drawer */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerCloseBtn = document.getElementById("drawer-close-btn");
  const drawerBackdrop = document.getElementById("drawer-backdrop");

  function setDrawerOpen(open) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  }
  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", () => setDrawerOpen(true));
  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", () => setDrawerOpen(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
  document.querySelectorAll(".drawer-link").forEach((l) => l.addEventListener("click", () => setDrawerOpen(false)));

  /* ------------------------------------------------------------------------
     Product Filters & Spec Modal
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll("#products .filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      productCards.forEach((card) => card.classList.toggle("hidden-item", f !== "all" && card.dataset.category !== f));
    });
  });

  const modal = document.getElementById("product-modal");
  const modalHeroWrap = document.getElementById("modal-hero-wrap");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  let lastFocus = null;

  function openProductModal(id) {
    const data = PRODUCTS[id];
    if (!data || !modal) return;
    lastFocus = document.activeElement;
    const img = document.getElementById("modal-img");
    img.src = data.image;
    img.alt = data.imageAlt;
    if (modalHeroWrap) {
      modalHeroWrap.style.backgroundColor = data.isContain ? "#FFFFFF" : "var(--surface-low)";
      img.style.objectFit = data.isContain ? "contain" : "cover";
      img.style.padding = data.isContain ? "0.75rem" : "0";
    }
    document.getElementById("modal-eyebrow").textContent = data.eyebrow;
    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-overview").textContent = data.overview;
    document.getElementById("modal-packing").textContent = data.packing;
    document.getElementById("modal-metrics").innerHTML = data.metrics
      .map((m) => `<div><div class="modal-metric-val">${m.value}</div><div class="modal-metric-lbl">${m.label}</div></div>`)
      .join("");
    document.getElementById("modal-spec-list").innerHTML = data.specs
      .map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`)
      .join("");
    const waMsg = encodeURIComponent(`Hello Shree Technologies, please share wholesale rates for ${data.title}.`);
    document.getElementById("modal-wa-btn").href = `https://wa.me/${WA_NUMBER}?text=${waMsg}`;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProductModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  productCards.forEach((card) => {
    card.addEventListener("click", () => openProductModal(card.dataset.productId));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProductModal(card.dataset.productId); }
    });
  });
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProductModal);
  if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) closeProductModal(); });

  /* ------------------------------------------------------------------------
     Specification Matrix Switcher & Smart Calculator
     ------------------------------------------------------------------------ */
  const specThead = document.getElementById("spec-thead");
  const specTbody = document.getElementById("spec-tbody");

  function renderSpecSheet(key) {
    const sheet = SPEC_SHEETS[key];
    if (!sheet || !specThead || !specTbody) return;
    specThead.innerHTML = `<tr>${sheet.headers.map((h) => `<th>${h}</th>`).join("")}</tr>`;
    specTbody.innerHTML = sheet.rows
      .map((row) => `<tr>${row.map((c, i) => `<td${i === 1 || i === 2 ? ' class="mono"' : ""}>${c}</td>`).join("")}</tr>`)
      .join("");
  }
  renderSpecSheet("trays");

  document.querySelectorAll("[data-spec-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-spec-tab]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderSpecSheet(btn.dataset.specTab);
    });
  });

  const calcTrayEl = document.getElementById("calc-tray");
  const calcQtyEl = document.getElementById("calc-qty");
  const calcBtn = document.getElementById("calc-enquiry-btn");
  let latestCalc = null;

  function updateCalc() {
    if (!calcTrayEl || !calcQtyEl) return;
    const cells = Number(calcTrayEl.value);
    const qty = Number(calcQtyEl.value);
    const kgPerTray = CALC_KG[cells] || 0.9;
    const totalPlants = cells * qty;
    const totalKg = Math.round(qty * kgPerTray);
    const bags50 = Math.ceil(totalKg / 50);
    const bags25 = Math.ceil(totalKg / 25);
    latestCalc = { cells, qty, totalKg, bags50, bags25 };

    document.getElementById("calc-qty-out").textContent = `${qty.toLocaleString("en-IN")} trays`;
    document.getElementById("calc-plants").textContent = totalPlants.toLocaleString("en-IN");
    document.getElementById("calc-kg").textContent = `${totalKg.toLocaleString("en-IN")} kg`;
    document.getElementById("calc-bags").textContent = `${bags50} × 50 kg sacks`;
    document.getElementById("calc-bags-alt").textContent = `Or ${bags25} × 25 kg Prakruthi loose cocopeat bags`;
  }
  if (calcTrayEl && calcQtyEl) {
    calcTrayEl.addEventListener("change", updateCalc);
    calcQtyEl.addEventListener("input", updateCalc);
    updateCalc();
  }
  if (calcBtn) {
    calcBtn.addEventListener("click", () => {
      if (!latestCalc) return;
      document.getElementById("input-product").value = "Both Seedling Trays & Prakruthi Cocopeat";
      document.getElementById("input-message").value = `${latestCalc.qty.toLocaleString("en-IN")} × ${latestCalc.cells}-Cell Seedling Trays + ~${latestCalc.bags50} × 50 kg Prakruthi loose cocopeat sacks (~${latestCalc.totalKg.toLocaleString("en-IN")} kg). Please share rates.`;
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      showToast("Estimate added to enquiry form");
    });
  }

  /* ------------------------------------------------------------------------
     6-Step Interactive How It Works
     ------------------------------------------------------------------------ */
  const stepsListEl = document.getElementById("steps-list");
  if (stepsListEl) {
    stepsListEl.innerHTML = STEPS.map(
      (s, i) => `
      <div class="step-row${i === 0 ? " active" : ""}" data-step-idx="${i}">
        <button type="button" class="step-trigger" aria-expanded="${i === 0}">
          <span class="step-num">${s.num}</span>
          <span class="step-title">${s.title}</span>
          <span class="step-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>
          </span>
        </button>
        <div class="step-body">${s.desc}</div>
      </div>`
    ).join("");

    stepsListEl.querySelectorAll(".step-row").forEach((row) => {
      row.querySelector(".step-trigger").addEventListener("click", () => {
        const idx = Number(row.dataset.stepIdx);
        const s = STEPS[idx];
        stepsListEl.querySelectorAll(".step-row").forEach((r, j) => {
          const on = j === idx;
          r.classList.toggle("active", on);
          r.querySelector(".step-trigger").setAttribute("aria-expanded", String(on));
        });
        const img = document.getElementById("step-visual-img");
        img.src = s.image;
        img.alt = s.alt;
        document.getElementById("step-visual-kicker").textContent = `Step ${s.num} of 06`;
        document.getElementById("step-visual-title").textContent = s.title;
        document.getElementById("step-visual-desc").textContent = s.desc;
      });
    });
  }

  /* ------------------------------------------------------------------------
     Gallery Grid + Lightbox
     ------------------------------------------------------------------------ */
  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox-modal");
  const lbCloseBtn = document.getElementById("lb-close-btn");

  if (galleryGrid) {
    galleryGrid.innerHTML = GALLERY.map(
      (g, i) => `
      <button type="button" class="gallery-card" data-lb="${i}" aria-label="Enlarge photo: ${g.title}">
        <div class="gallery-img-wrap">
          <img src="${g.src}" alt="${g.title}" width="800" height="600" loading="lazy" />
        </div>
        <div class="gallery-caption">
          <strong>${g.title}</strong>
          <span>${g.cat}</span>
        </div>
      </button>`
    ).join("");

    galleryGrid.querySelectorAll("[data-lb]").forEach((card) => {
      card.addEventListener("click", () => {
        const g = GALLERY[Number(card.dataset.lb)];
        document.getElementById("lb-img").src = g.src;
        document.getElementById("lb-img").alt = g.title;
        document.getElementById("lb-title").textContent = g.title;
        document.getElementById("lb-detail").textContent = g.detail;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        if (lbCloseBtn) lbCloseBtn.focus();
      });
    });
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }
  if (lbCloseBtn) lbCloseBtn.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && modal.classList.contains("open")) closeProductModal();
      if (lightbox && lightbox.classList.contains("open")) closeLightbox();
      if (mobileDrawer && mobileDrawer.classList.contains("open")) setDrawerOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     Bulk Enquiry Form (Zero-Cost WhatsApp Builder)
     ------------------------------------------------------------------------ */
  const enquiryForm = document.getElementById("enquiry-form");
  const formSuccess = document.getElementById("form-success");
  const summaryBox = document.getElementById("quote-summary-box");
  const waEnquiryLink = document.getElementById("wa-enquiry-link");
  const copyEnquiryBtn = document.getElementById("copy-enquiry-btn");
  const resetEnquiryBtn = document.getElementById("reset-enquiry-btn");
  let lastSummary = "";

  function setErr(id, errId, msg) {
    const el = document.getElementById(id);
    const err = document.getElementById(errId);
    if (el) { el.classList.toggle("invalid", Boolean(msg)); el.setAttribute("aria-invalid", String(Boolean(msg))); }
    if (err) err.textContent = msg || "";
  }

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("input-name").value.trim();
      const phone = document.getElementById("input-phone").value.trim();
      const city = document.getElementById("input-city").value.trim();
      const prod = document.getElementById("input-product").value;
      const msg = document.getElementById("input-message").value.trim();

      let ok = true;
      if (name.length < 2) { setErr("input-name", "err-name", "Please enter your name."); ok = false; } else setErr("input-name", "err-name", "");
      if (phone.replace(/\D/g, "").length < 8) { setErr("input-phone", "err-phone", "Please enter a valid phone/WhatsApp number."); ok = false; } else setErr("input-phone", "err-phone", "");
      if (city.length < 2) { setErr("input-city", "err-city", "Please enter your village or city."); ok = false; } else setErr("input-city", "err-city", "");
      if (msg.length < 6) { setErr("input-message", "err-message", "Please share approximate quantity needed."); ok = false; } else setErr("input-message", "err-message", "");
      if (!ok) return;

      lastSummary = [
        "Bulk Order Enquiry — Shree Technologies (Baramati)",
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        `Location: ${city}`,
        `Product: ${prod}`,
        `Requirement: ${msg}`
      ].join("\n");

      summaryBox.textContent = lastSummary;
      waEnquiryLink.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lastSummary)}`;
      enquiryForm.style.display = "none";
      formSuccess.classList.add("visible");
      showToast("Enquiry summary ready");
    });
  }

  if (copyEnquiryBtn) {
    copyEnquiryBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(lastSummary);
      } catch (_e) {
        const t = document.createElement("textarea"); t.value = lastSummary; document.body.appendChild(t); t.select(); document.execCommand("copy"); document.body.removeChild(t);
      }
      showToast("Enquiry copied");
    });
  }

  if (resetEnquiryBtn) {
    resetEnquiryBtn.addEventListener("click", () => {
      enquiryForm.reset();
      formSuccess.classList.remove("visible");
      enquiryForm.style.display = "";
    });
  }

  /* Scroll Reveal */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } }),
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
