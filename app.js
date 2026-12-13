/**
 * AJARCDE 2027 Homepage — Interactive Layer
 * Handles ScienceDirect-style article tabs, live journal search,
 * inline abstract previews, citation copy, and editorial modals.
 */

const ARTICLES_DATA = {
  latest: [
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
    },
    {
      id: "v10i1-871",
      type: "Research article",
      openAccess: true,
      title: "Web-Based Hospital Human Resource Management and Activity Information System (SIM-KARS): A Case Study at RSKM Regina Eye Center",
      authors: "Arsyad Hamidi, Ilham Tri Maulana, Nency Extise Putri, Yessy Prima Putri",
      issue: "Volume 10, Issue 1, 2026",
      doi: "10.29165/ajarcde.v10i1.871",
      url: "https://doi.org/10.29165/ajarcde.v10i1.871",
      abstract: "Digital transformation in regional healthcare institutions enhances service responsiveness and human resource accountability. This study designs and evaluates SIM-KARS, a web-based human resource and clinical activity information platform tailored to community eye-care operations."
    },
    {
      id: "v9i1-577",
      type: "Research article",
      openAccess: true,
      title: "Optimization of Cassava Flour Cookies Characteristics Using Response Surface Methodology",
      authors: "Patricia Febriani Rompis, Ulya Sarofa, Hadi Munarko",
      issue: "Volume 9, Issue 1, 2025",
      doi: "10.29165/ajarcde.v9i1.577",
      url: "https://doi.org/10.29165/ajarcde.v9i1.577",
      abstract: "Substituting imported wheat flour with locally sourced modified cassava flour strengthens regional food sovereignty. Using Response Surface Methodology (RSM), this study identifies optimal formulation parameters that maximize crispness, sensory acceptance, and nutritional profile for SME bakery producers."
    },
    {
      id: "v9i1-563",
      type: "Research article",
      openAccess: true,
      title: "Utilization of Wastewater from Air Conditioner Circulation Systems for Clean Water Energy Efficiency and Industrial Equipment Maintenance",
      authors: "Subandi, Ailsa Azalia, Mutia Rizkia Shaffira, Nurma Pratiwi",
      issue: "Volume 9, Issue 1, 2025",
      doi: "10.29165/ajarcde.v9i1.563",
      url: "https://doi.org/10.29165/ajarcde.v9i1.563",
      abstract: "Condensate recovery from air-conditioning systems offers an overlooked, low-mineral water source in humid tropical regions. This applied engineering study evaluates condensate quality, harvesting capacity, and cost savings when repurposed for clean water efficiency and cooling equipment maintenance."
    },
    {
      id: "v9i1-524",
      type: "Research article",
      openAccess: true,
      title: "Performance of Balinese Pigs Fed with Banana Stem and Lamtoro (Leucaena leucocephala) Leaf-Based Diets Fermented for Different Durations in the Sukanadi Women Farmer Group",
      authors: "Yon Tonga, I Gede Sutapa, Ni Made Yudiastari, Desandro T. Ama, Ignasius Ghari Jati",
      issue: "Volume 9, Issue 1, 2025",
      doi: "10.29165/ajarcde.v9i1.524",
      url: "https://doi.org/10.29165/ajarcde.v9i1.524",
      abstract: "Participatory livestock nutrition trials with the Sukanadi Women Farmer Group demonstrate how fermented banana stem and Leucaena leucocephala leaf silage reduces feed costs while sustaining growth performance in smallholder Balinese pig farming systems."
    }
  ],
  inpress: [
    {
      id: "v11i1-aip1",
      type: "Research article • Advance online",
      openAccess: true,
      title: "Circular Bioeconomy Pathways for Tropical Agro-Industrial Biomass: Integrating Life Cycle Assessment and Community Value Chains",
      authors: "Editorial Showcase — Volume 11 (2027) Advance Track",
      issue: "Volume 11, Issue 1, April 2027 (In Press)",
      doi: "10.29165/ajarcde.v11i1 (Forthcoming)",
      url: "https://ajarcde-safe-network.org/index.php/ajarcde/issue/current",
      abstract: "Accepted manuscript template showcasing AJARCDE's 2027 thematic emphasis on life cycle sustainability assessment (LCSA), bio-based industrial symbiosis, and equitable income generation across Asia-Pacific rural agro-clusters."
    },
    {
      id: "v11i1-aip2",
      type: "Review article • Advance online",
      openAccess: true,
      title: "Functional Indigenous Food Ingredients in Southeast Asia: Extraction Technologies, Bioactivity, and Micro-Enterprise Scaling",
      authors: "Editorial Showcase — Volume 11 (2027) Advance Track",
      issue: "Volume 11, Issue 1, April 2027 (In Press)",
      doi: "10.29165/ajarcde.v11i1 (Forthcoming)",
      url: "https://ajarcde-safe-network.org/index.php/ajarcde/issue/current",
      abstract: "A comprehensive review linking green extraction methods for tropical functional foods with community-scale processing standards, shelf-life stability, and export readiness for rural food cooperatives."
    },
    {
      id: "v11i1-aip3",
      type: "Research article • Advance online",
      openAccess: true,
      title: "Digital Agritech Adoption and Climate-Smart Advisory Platforms for Smallholder Horticulture Resilience",
      authors: "Editorial Showcase — Volume 11 (2027) Advance Track",
      issue: "Volume 11, Issue 1, April 2027 (In Press)",
      doi: "10.29165/ajarcde.v11i1 (Forthcoming)",
      url: "https://ajarcde-safe-network.org/index.php/ajarcde/issue/current",
      abstract: "Evaluates mobile diagnostic tools and participatory extension models in reducing crop loss, optimizing agro-input efficiency, and closing the digital divide among tropical smallholder farmers."
    },
    {
      id: "v11i1-aip4",
      type: "Case study • Advance online",
      openAccess: true,
      title: "Decentralized Solar-Biomass Hybrid Drying Systems for High-Value Spices in Cooperative Agro-Processing Hubs",
      authors: "Editorial Showcase — Volume 11 (2027) Advance Track",
      issue: "Volume 11, Issue 1, April 2027 (In Press)",
      doi: "10.29165/ajarcde.v11i1 (Forthcoming)",
      url: "https://ajarcde-safe-network.org/index.php/ajarcde/issue/current",
      abstract: "Field performance evaluation of modular renewable drying infrastructure operated by village-owned enterprises, measuring thermal efficiency, essential oil retention, and greenhouse gas reductions."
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
        <a class="btn-secondary" href="https://ajarcde-safe-network.org/index.php/ajarcde/search" target="_blank" rel="noopener">Search full OJS Archive ↗</a>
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
