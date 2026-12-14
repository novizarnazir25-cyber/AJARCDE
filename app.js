/**
 * AJARCDE 2027 Homepage — Interactive Layer
 * Handles ScienceDirect-style article tabs, live journal search,
 * inline abstract previews, citation copy, and editorial modals.
 */

const ARTICLES_DATA = {
  latest: [
    {
      id: "v10i3-1308",
      type: "Research article",
      openAccess: true,
      title: "Proximate Characteristics and Digestibility of Protein in Mushroom Rendang Produced by Sterilization Using a Modified Pressure-Cooking Method",
      authors: "Rendri Yaswan, Novizar Nazir, Daimon Syukri",
      issue: "Volume 10, Issue 3, 2026",
      doi: "10.29165/ajarcde.v10i3.1308",
      url: "https://doi.org/10.29165/ajarcde.v10i3.1308",
      abstract: "Evaluates the proximate composition and protein digestibility of plant-based mushroom rendang processed via modified pressure-cooking sterilization to extend shelf life while preserving traditional culinary and nutritional quality for local food SMEs."
    },
    {
      id: "v10i3-1264",
      type: "Research article",
      openAccess: true,
      title: "Digital Readiness and Extension Support in Chili Farmers' Plantix Adoption for Pest Control in Indonesia",
      authors: "Putri Aulia Wardani, Gunawan Gunawan, Arum Pratiwi",
      issue: "Volume 10, Issue 3, 2026",
      doi: "10.29165/ajarcde.v10i3.1264",
      url: "https://doi.org/10.29165/ajarcde.v10i3.1264",
      abstract: "Investigates smallholder chili farmers' digital readiness and agricultural extension support mechanisms driving adoption of the Plantix diagnostic application for integrated pest management and yield protection."
    },
    {
      id: "v10i3-1318",
      type: "Research article",
      openAccess: true,
      title: "Community Partnership Program (PM-UPUD): Sanitation Management and Eco-Enzyme Production for Bali Cattle Fattening at Balangan, Kuwum Village, Mengwi, Badung",
      authors: "Ni Made Ayu Gemuh Rasa Astiti, Putu Diah Asrida, Ida Ayu Surasmi, Yesaya Wadu, I Putu Wisnu Wibawa Putra",
      issue: "Volume 10, Issue 3, 2026",
      doi: "10.29165/ajarcde.v10i3.1318",
      url: "https://doi.org/10.29165/ajarcde.v10i3.1318",
      abstract: "Demonstrates participatory livestock sanitation improvements and eco-enzyme production implemented with Bali cattle farmers to cut odor emissions, improve animal health, and strengthen circular rural economies."
    },
    {
      id: "v10i3-1111",
      type: "Research article",
      openAccess: true,
      title: "Synthesis of Calcium Carbonate from Carbide Lime Waste (Ca(OH)2) Using a Bubble Column Reactor with the Carbonation Method",
      authors: "Imanda Rahmawaty, Rafi Rajendra, Ketut Sumada, Ni Ketut Sari, Nurul Widji Triana",
      issue: "Volume 10, Issue 3, 2026",
      doi: "10.29165/ajarcde.v10i3.1111",
      url: "https://doi.org/10.29165/ajarcde.v10i3.1111",
      abstract: "Presents a carbonation-based valorization route converting industrial carbide lime waste into precipitated calcium carbonate inside a bubble column reactor, contributing to industrial symbiosis and CO2 utilization."
    },
    {
      id: "v10i1-874",
      type: "Research article",
      openAccess: true,
      title: "Synthesis and Characterization of Silica-Potassium-Phosphate Solid Fertilizer Derived from Sugarcane Bagasse Ash",
      authors: "Naufal Ramadhan Ahmad, Febryan Rama Syahputra, Ika Nawang Puspitawati, Sani Sani",
      issue: "Volume 10, Issue 1, 2026",
      doi: "10.29165/ajarcde.v10i1.874",
      url: "https://doi.org/10.29165/ajarcde.v10i1.874",
      abstract: "Sugarcane bagasse ash represents an abundant agro-industrial residue across tropical sugar mills. This study investigates the synthesis and physicochemical characterization of a silica-potassium-phosphate solid fertilizer formulated from valorized bagasse ash, demonstrating improved nutrient retention and circular agro-waste utilization for smallholder farming communities."
    },
    {
      id: "v10i1-857",
      type: "Research article",
      openAccess: true,
      title: "Optimization of Anthocyanin Analysis Method Using LC-MS/MS to Enhance Research Service Performance at the Central Laboratory of Andalas University",
      authors: "Naura Nadhifah, Alya Maghfira, Fatiyah Aghni Yati Nurmi, Daimon Syukri",
      issue: "Volume 10, Issue 1, 2026",
      doi: "10.29165/ajarcde.v10i1.857",
      url: "https://doi.org/10.29165/ajarcde.v10i1.857",
      abstract: "Accurate quantification of bioactive anthocyanins is essential for developing functional local food products. This paper optimizes an LC-MS/MS analytical protocol to deliver faster turnaround, higher sensitivity, and validated reproducibility for academic and community agro-industry testing services."
    }
  ],
  inpress: [
    {
      id: "v11i1-1427",
      type: "Research article • Vol. 11 (2027)",
      openAccess: true,
      title: "Utilization of Mature Coconut Water and Tempeh Flour as Raw Materials for Sweet Soy Sauce: Physicochemical and Sensory Characteristics",
      authors: "Eka Nurriza Khairunnisa, Hilwatullisan, Desti Lidya, Dara Tria, Zahra Zahra",
      issue: "Volume 11, Issue 1, 2027",
      doi: "10.29165/ajarcde.v11i1.1427",
      url: "https://doi.org/10.29165/ajarcde.v11i1.1427",
      abstract: "Investigates the valorization of mature coconut water combined with tempeh flour to formulate sweet soy sauce, evaluating viscosity, total soluble solids, protein content, and consumer sensory acceptance for community food enterprises."
    },
    {
      id: "v11i1-1342",
      type: "Research article • Vol. 11 (2027)",
      openAccess: true,
      title: "Optimization of Ultrasonic Extraction of Kaempferia galanga L. Rhizomes Using OFAT for Antioxidant and Phenolic-Flavonoid Responses",
      authors: "Nurjannah El Firsti, Yefrida Yefrida, Refilda Refilda",
      issue: "Volume 11, Issue 1, 2027",
      doi: "10.29165/ajarcde.v11i1.1342",
      url: "https://doi.org/10.29165/ajarcde.v11i1.1342",
      abstract: "Applies ultrasound-assisted extraction optimized via One-Factor-at-a-Time (OFAT) design to maximize antioxidant capacity, total phenolics, and flavonoid yields from Kaempferia galanga L. rhizomes for functional food and nutraceutical applications."
    },
    {
      id: "v11i1-1353",
      type: "Research article • Vol. 11 (2027)",
      openAccess: true,
      title: "Potential of Halotolerant Bacillus spp and Red Spinach for Soil Salinity Bioremediation in Lapindo Mud, Sidoarjo",
      authors: "Nasywa Merry Teja Kamini, Endang Triwahyu Prasetyawati, Arika Purnawati",
      issue: "Volume 11, Issue 1, 2027",
      doi: "10.29165/ajarcde.v11i1.1353",
      url: "https://doi.org/10.29165/ajarcde.v11i1.1353",
      abstract: "Evaluates a phytoremediation-microbial consortium pairing halotolerant Bacillus spp. with red spinach to mitigate salinity stress and restore soil productivity in Lapindo mud-affected agro-ecosystems."
    },
    {
      id: "v11i1-1405",
      type: "Research article • Vol. 11 (2027)",
      openAccess: true,
      title: "Geragogy-Based Life Skills Education for Empowering Older Adults: An Applied Community Action Research Approach",
      authors: "Shobri Firman Susanto, I Ketut Atmaja Johny Artha, Wiwin Yulianingsih, Rofik Jalal Rosyanafi, M. Fahmi Zakariyah",
      issue: "Volume 11, Issue 1, 2027",
      doi: "10.29165/ajarcde.v11i1.1405",
      url: "https://doi.org/10.29165/ajarcde.v11i1.1405",
      abstract: "Implements a participatory geragogy-based life skills program demonstrating measurable gains in autonomy, social participation, and active aging empowerment among older community members."
    }
  ],
  downloaded: [
    {
      id: "dl-1",
      type: "Research article • Most downloaded",
      openAccess: true,
      title: "Optimization of Cassava Flour Cookies Characteristics Using Response Surface Methodology",
      authors: "Patricia Febriani Rompis, Ulya Sarofa, Hadi Munarko",
      issue: "Volume 9, Issue 1, 2025",
      doi: "10.29165/ajarcde.v9i1.577",
      url: "https://doi.org/10.29165/ajarcde.v9i1.577",
      abstract: "High-demand applied food technology study providing practical RSM optimization frameworks for gluten-free local flour product development among community SMEs."
    },
    {
      id: "dl-2",
      type: "Research article • Most downloaded",
      openAccess: true,
      title: "Synthesis and Characterization of Silica-Potassium-Phosphate Solid Fertilizer Derived from Sugarcane Bagasse Ash",
      authors: "Naufal Ramadhan Ahmad, Febryan Rama Syahputra, Ika Nawang Puspitawati, Sani Sani",
      issue: "Volume 10, Issue 1, 2026",
      doi: "10.29165/ajarcde.v10i1.874",
      url: "https://doi.org/10.29165/ajarcde.v10i1.874",
      abstract: "Demonstrates scalable chemical valorization of sugarcane bagasse ash into multi-nutrient solid fertilizer supporting sustainable tropical agriculture."
    },
    {
      id: "dl-3",
      type: "Research article • Most downloaded",
      openAccess: true,
      title: "Web-Based Hospital Human Resource Management and Activity Information System (SIM-KARS): A Case Study at RSKM Regina Eye Center",
      authors: "Arsyad Hamidi, Ilham Tri Maulana, Nency Extise Putri, Yessy Prima Putri",
      issue: "Volume 10, Issue 1, 2026",
      doi: "10.29165/ajarcde.v10i1.871",
      url: "https://doi.org/10.29165/ajarcde.v10i1.871",
      abstract: "Applied information systems research delivering open, adaptable workflows for regional healthcare administration and community service accountability."
    },
    {
      id: "dl-4",
      type: "Research article • Most downloaded",
      openAccess: true,
      title: "Utilization of Wastewater from Air Conditioner Circulation Systems for Clean Water Energy Efficiency and Industrial Equipment Maintenance",
      authors: "Subandi, Ailsa Azalia, Mutia Rizkia Shaffira, Nurma Pratiwi",
      issue: "Volume 9, Issue 1, 2025",
      doi: "10.29165/ajarcde.v9i1.563",
      url: "https://doi.org/10.29165/ajarcde.v9i1.563",
      abstract: "Practical water-energy nexus solution repurposing HVAC condensate for industrial and community facility conservation."
    }
  ],
  cited: [
    {
      id: "cit-1",
      type: "Research article • High impact",
      openAccess: true,
      title: "Optimization of Anthocyanin Analysis Method Using LC-MS/MS to Enhance Research Service Performance at the Central Laboratory of Andalas University",
      authors: "Naura Nadhifah, Alya Maghfira, Fatiyah Aghni Yati Nurmi, Daimon Syukri",
      issue: "Volume 10, Issue 1, 2026",
      doi: "10.29165/ajarcde.v10i1.857",
      url: "https://doi.org/10.29165/ajarcde.v10i1.857",
      abstract: "Widely referenced analytical validation study supporting bioactive compound profiling in tropical functional food laboratories across Southeast Asia."
    },
    {
      id: "cit-2",
      type: "Research article • High impact",
      openAccess: true,
      title: "Performance of Balinese Pigs Fed with Banana Stem and Lamtoro (Leucaena leucocephala) Leaf-Based Diets Fermented for Different Durations in the Sukanadi Women Farmer Group",
      authors: "Yon Tonga, I Gede Sutapa, Ni Made Yudiastari, Desandro T. Ama, Ignasius Ghari Jati",
      issue: "Volume 9, Issue 1, 2025",
      doi: "10.29165/ajarcde.v9i1.524",
      url: "https://doi.org/10.29165/ajarcde.v9i1.524",
      abstract: "Cited model for women-led community livestock empowerment utilizing fermented agricultural by-products for sustainable local protein production."
    },
    {
      id: "cit-3",
      type: "Research article • High impact",
      openAccess: true,
      title: "Synthesis and Characterization of Silica-Potassium-Phosphate Solid Fertilizer Derived from Sugarcane Bagasse Ash",
      authors: "Naufal Ramadhan Ahmad, Febryan Rama Syahputra, Ika Nawang Puspitawati, Sani Sani",
      issue: "Volume 10, Issue 1, 2026",
      doi: "10.29165/ajarcde.v10i1.874",
      url: "https://doi.org/10.29165/ajarcde.v10i1.874",
      abstract: "Contributing to AJARCDE's 100+ Scopus citations milestone through actionable agro-industrial circular economy engineering."
    },
    {
      id: "cit-4",
      type: "Research article • High impact",
      openAccess: true,
      title: "Optimization of Cassava Flour Cookies Characteristics Using Response Surface Methodology",
      authors: "Patricia Febriani Rompis, Ulya Sarofa, Hadi Munarko",
      issue: "Volume 9, Issue 1, 2025",
      doi: "10.29165/ajarcde.v9i1.577",
      url: "https://doi.org/10.29165/ajarcde.v9i1.577",
      abstract: "Frequently cited applied food formulation benchmark for regional tuber diversification and local SME product competitiveness."
    }
  ]
};

let currentTab = "latest";
let currentSearch = "";

const articlesContainer = document.getElementById("articles-grid");
const tabButtons = document.querySelectorAll(".tab-btn");
const searchForm = document.getElementById("journal-search-form");
const searchInput = document.getElementById("journal-search-input");
const filterBanner = document.getElementById("search-filter-banner");
const filterText = document.getElementById("search-filter-text");
const clearFilterBtn = document.getElementById("clear-filter-btn");
const toastEl = document.getElementById("toast");

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2800);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderArticles() {
  if (!articlesContainer) return;

  let items = [];
  if (currentSearch.trim() !== "") {
    const q = currentSearch.trim().toLowerCase();
    // Deduplicate across all tabs by DOI/title when searching
    const seen = new Set();
    Object.values(ARTICLES_DATA).flat().forEach((item) => {
      const key = item.title.toLowerCase();
      if (seen.has(key)) return;
      const haystack = `${item.title} ${item.authors} ${item.abstract} ${item.doi} ${item.issue}`.toLowerCase();
      if (haystack.includes(q)) {
        seen.add(key);
        items.push(item);
      }
    });
    filterBanner.classList.add("visible");
    filterText.textContent = `Showing ${items.length} result${items.length === 1 ? "" : "s"} in AJARCDE for "${currentSearch.trim()}"`;
  } else {
    items = ARTICLES_DATA[currentTab] || [];
    filterBanner.classList.remove("visible");
  }

  if (items.length === 0) {
    articlesContainer.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 32px; background: #fafafa; border: 1px solid #e0e0e0; text-align: center;">
        <p style="margin: 0 0 8px; font-weight: 600; color: #1f1f1f;">No matching articles found in this preview set.</p>
        <p style="margin: 0 0 14px; font-size: 0.88rem; color: #6e6e6e;">Try searching the complete AJARCDE OJS archive for all volumes (Vol. 1–11).</p>
        <a class="btn-secondary" href="https://ajarcde-safe-network.org/index.php/index.php/ajarcde/search" target="_blank" rel="noopener">Search full OJS Archive ↗</a>
      </div>
    `;
    return;
  }

  articlesContainer.innerHTML = items.map((art) => `
    <article class="article-card" data-article-id="${escapeHtml(art.id)}">
      <div>
        <div class="article-meta-top">
          <span class="article-type">${escapeHtml(art.type)}</span>
          ${art.openAccess ? `<span class="article-oa-pill"><span class="oa-dot" aria-hidden="true"></span>Open access</span>` : ""}
        </div>
        <h3 class="article-title">
          <a href="${escapeHtml(art.url)}" target="_blank" rel="noopener">${escapeHtml(art.title)}</a>
        </h3>
        <p class="article-authors">${escapeHtml(art.authors)}</p>
        <p class="article-issue-line">${escapeHtml(art.issue)} &nbsp;•&nbsp; DOI: <span>${escapeHtml(art.doi)}</span></p>
      </div>
      <div>
        <div class="article-actions">
          <a class="article-action-btn" href="${escapeHtml(art.url)}" target="_blank" rel="noopener">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            View PDF / Article
          </a>
          <button type="button" class="article-action-btn toggle-abstract-btn" aria-expanded="false" data-target="abs-${escapeHtml(art.id)}">
            Abstract preview ▾
          </button>
          <button type="button" class="article-action-btn copy-cite-btn" data-cite="${escapeHtml(`${art.authors} (${art.issue}). ${art.title}. Asian Journal of Applied Research for Community Development and Empowerment (AJARCDE). https://doi.org/${art.doi}`)}">
            Cite
          </button>
        </div>
        <div class="article-abstract-drawer" id="abs-${escapeHtml(art.id)}">
          <strong>Abstract</strong>
          ${escapeHtml(art.abstract)}
        </div>
      </div>
    </article>
  `).join("");
}

// Tab switching
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentTab = btn.dataset.tab;
    currentSearch = "";
    if (searchInput) searchInput.value = "";
    tabButtons.forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", b === btn ? "true" : "false");
    });
    renderArticles();
  });
});

// Inline abstract & cite delegation
if (articlesContainer) {
  articlesContainer.addEventListener("click", (e) => {
    const absBtn = e.target.closest(".toggle-abstract-btn");
    if (absBtn) {
      const targetId = absBtn.dataset.target;
      const drawer = document.getElementById(targetId);
      if (drawer) {
        const isOpen = drawer.classList.toggle("open");
        absBtn.setAttribute("aria-expanded", String(isOpen));
        absBtn.textContent = isOpen ? "Hide abstract ▴" : "Abstract preview ▾";
      }
      return;
    }

    const citeBtn = e.target.closest(".copy-cite-btn");
    if (citeBtn) {
      const citation = citeBtn.dataset.cite;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(citation).then(() => {
          showToast("Citation copied to clipboard (APA format).");
        }).catch(() => {
          showToast("Citation ready: " + citation.slice(0, 60) + "...");
        });
      } else {
        showToast("Citation copied.");
      }
    }
  });
}

// Search in this journal
if (searchForm && searchInput) {
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    currentSearch = searchInput.value;
    renderArticles();
    const articlesSec = document.getElementById("articles-section");
    if (articlesSec) {
      articlesSec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  searchInput.addEventListener("input", () => {
    currentSearch = searchInput.value;
    renderArticles();
  });
}

if (clearFilterBtn) {
  clearFilterBtn.addEventListener("click", () => {
    currentSearch = "";
    if (searchInput) searchInput.value = "";
    renderArticles();
  });
}

// Modal handling (Aims & Scope, Editorial Board)
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function closeAllModals() {
  document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    openModal(trigger.dataset.openModal);
  });
});

document.querySelectorAll(".modal-close").forEach((btn) => {
  btn.addEventListener("click", closeAllModals);
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeAllModals();
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllModals();
});

// Mobile menu toggle
const mobileToggle = document.getElementById("mobile-menu-toggle");
const subnavMenu = document.getElementById("subnav-menu");
if (mobileToggle && subnavMenu) {
  mobileToggle.addEventListener("click", () => {
    const expanded = subnavMenu.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(expanded));
  });
}

// Initial render
renderArticles();
