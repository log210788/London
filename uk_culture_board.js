/**
 * UK Culture Board - Interactive Logic
 * Features: Filtering, Live Search, Detail Spotlight Modal, British Audio TTS, Randomizer
 */

(function () {
  let currentCategory = "all";
  let searchQuery = "";
  let activeItems = [];
  let currentSpotlightIndex = -1;
  let synth = window.speechSynthesis;
  let currentUtterance = null;

  // DOM Elements
  const cardsGrid = document.getElementById("cardsGrid");
  const searchInput = document.getElementById("searchInput");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const surpriseBtn = document.getElementById("surpriseBtn");
  const modalOverlay = document.getElementById("spotlightModalOverlay");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");
  const playTtsBtn = document.getElementById("playTtsBtn");

  // Counter Badges
  const countAll = document.getElementById("countAll");
  const countMovies = document.getElementById("countMovies");
  const countBooks = document.getElementById("countBooks");
  const countCulture = document.getElementById("countCulture");
  const heroStatTotal = document.getElementById("heroStatTotal");

  // Initialize
  function init() {
    updateCategoryCounts();
    applyFilter();
    setupEventListeners();
  }

  // Update counts on filter buttons
  function updateCategoryCounts() {
    const total = UK_CULTURE_DATA.length;
    const moviesCount = UK_CULTURE_DATA.filter(i => i.category === "movies").length;
    const booksCount = UK_CULTURE_DATA.filter(i => i.category === "books").length;
    const cultureCount = UK_CULTURE_DATA.filter(i => i.category === "culture").length;

    if (countAll) countAll.textContent = total;
    if (countMovies) countMovies.textContent = moviesCount;
    if (countBooks) countBooks.textContent = booksCount;
    if (countCulture) countCulture.textContent = cultureCount;
    if (heroStatTotal) heroStatTotal.textContent = total;
  }

  // Apply Category & Search Filter
  function applyFilter() {
    const query = searchQuery.trim().toLowerCase();

    activeItems = UK_CULTURE_DATA.filter(item => {
      const matchesCategory = currentCategory === "all" || item.category === currentCategory;
      if (!matchesCategory) return false;

      if (!query) return true;

      const titleMatch = item.title.toLowerCase().includes(query);
      const descMatch = item.shortDescription.toLowerCase().includes(query);
      const whatMatch = item.whatIsIt.toLowerCase().includes(query);
      const creatorMatch = item.creator.toLowerCase().includes(query);
      const phraseMatch = item.britishPhrases && item.britishPhrases.some(p => 
        p.term.toLowerCase().includes(query) || p.definition.toLowerCase().includes(query)
      );

      return titleMatch || descMatch || whatMatch || creatorMatch || phraseMatch;
    });

    renderCards();
  }

  // Render Card Grid
  function renderCards() {
    if (!cardsGrid) return;

    if (activeItems.length === 0) {
      cardsGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3>No British treasures found</h3>
          <p>We couldn't find anything matching "${escapeHtml(searchQuery)}". Try searching for "tea", "detective", "Austin", or "London".</p>
          <button class="filter-btn" id="resetSearchBtn" style="margin: 0 auto;">Clear Search</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetSearchBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          searchInput.value = "";
          searchQuery = "";
          applyFilter();
        });
      }
      return;
    }

    cardsGrid.innerHTML = activeItems
      .map((item, index) => {
        return `
        <article class="culture-card" data-id="${item.id}" data-index="${index}" tabindex="0" role="button" aria-label="Explore ${escapeHtml(item.title)}">
          <div class="card-img-wrap">
            <img 
              src="${escapeHtml(item.image)}" 
              alt="${escapeHtml(item.title)}" 
              class="card-img" 
              loading="lazy" 
              onerror="this.onerror=null;this.src='images/curzon_cinema.jpg';"
            />
            <div class="card-img-overlay">
              <span class="category-tag ${item.category}">
                ${escapeHtml(item.categoryLabel)}
              </span>
              <span class="card-badge">${escapeHtml(item.badge)}</span>
            </div>
          </div>
          <div class="card-body">
            <div class="card-meta-line">
              <span class="card-creator" title="${escapeHtml(item.creator)}">${escapeHtml(item.creator)}</span>
              <span class="card-year">${escapeHtml(item.year)}</span>
            </div>
            <div class="card-title-row">
              <span class="card-icon">${item.icon}</span>
              <h3 class="card-title">${escapeHtml(item.title)}</h3>
            </div>
            <p class="card-desc">${escapeHtml(item.shortDescription)}</p>
            <div class="card-footer-cta">
              <span>What is it? Explore details</span>
              <span class="cta-arrow">➔</span>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    // Attach click listeners to cards
    document.querySelectorAll(".culture-card").forEach(card => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-id");
        openSpotlightById(id);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const id = card.getAttribute("data-id");
          openSpotlightById(id);
        }
      });
    });
  }

  // Open Spotlight Modal by ID
  function openSpotlightById(id) {
    const idx = activeItems.findIndex(i => i.id === id);
    if (idx !== -1) {
      openSpotlightByIndex(idx);
    }
  }

  // Open Spotlight Modal by Index
  function openSpotlightByIndex(index) {
    if (index < 0 || index >= activeItems.length) return;

    currentSpotlightIndex = index;
    const item = activeItems[index];

    // Populate Modal Elements
    const heroImg = document.getElementById("modalHeroImg");
    if (heroImg) {
      heroImg.src = item.image;
      heroImg.onerror = function () {
        this.onerror = null;
        this.src = "images/curzon_cinema.jpg";
      };
    }

    const modalCategory = document.getElementById("modalCategory");
    if (modalCategory) {
      modalCategory.className = `category-tag ${item.category}`;
      modalCategory.textContent = item.categoryLabel;
    }

    const modalBadge = document.getElementById("modalBadge");
    if (modalBadge) modalBadge.textContent = item.badge;

    const modalIcon = document.getElementById("modalIcon");
    if (modalIcon) modalIcon.textContent = item.icon;

    const modalTitle = document.getElementById("modalTitle");
    if (modalTitle) modalTitle.textContent = item.title;

    const modalCreator = document.getElementById("modalCreator");
    if (modalCreator) modalCreator.textContent = item.creator;

    const modalYear = document.getElementById("modalYear");
    if (modalYear) modalYear.textContent = item.year;

    // Sections
    const modalWhatIsIt = document.getElementById("modalWhatIsIt");
    if (modalWhatIsIt) modalWhatIsIt.textContent = item.whatIsIt;

    const modalSignificance = document.getElementById("modalSignificance");
    if (modalSignificance) modalSignificance.textContent = item.culturalSignificance;

    const modalTrivia = document.getElementById("modalTrivia");
    if (modalTrivia) modalTrivia.textContent = item.didYouKnow;

    const modalQuote = document.getElementById("modalQuote");
    if (modalQuote) modalQuote.textContent = `"${item.iconicQuote}"`;

    // Phrases List
    const phrasesContainer = document.getElementById("modalPhrasesList");
    if (phrasesContainer) {
      if (item.britishPhrases && item.britishPhrases.length > 0) {
        phrasesContainer.innerHTML = item.britishPhrases
          .map(p => `
            <div class="phrase-card">
              <div class="phrase-term">${escapeHtml(p.term)}</div>
              <div class="phrase-def">${escapeHtml(p.definition)}</div>
            </div>
          `)
          .join("");
      } else {
        phrasesContainer.innerHTML = "";
      }
    }

    // Modal Counter / Tracker
    const modalCounter = document.getElementById("modalCounter");
    if (modalCounter) {
      modalCounter.textContent = `${index + 1} of ${activeItems.length}`;
    }

    // Reset TTS State
    stopSpeech();

    // Show Modal
    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";

    // Focus close button for accessibility
    setTimeout(() => {
      modalCloseBtn.focus();
    }, 100);
  }

  // Close Modal
  function closeSpotlight() {
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
    stopSpeech();
  }

  // Next / Previous in Modal
  function navigateSpotlight(direction) {
    if (activeItems.length === 0) return;
    let nextIndex = currentSpotlightIndex + direction;
    if (nextIndex < 0) nextIndex = activeItems.length - 1;
    if (nextIndex >= activeItems.length) nextIndex = 0;
    openSpotlightByIndex(nextIndex);
  }

  // TTS Speech Synthesis with British Accent
  function toggleSpeech() {
    if (!synth) {
      alert("Text-to-speech is not supported by your browser.");
      return;
    }

    if (synth.speaking) {
      stopSpeech();
      return;
    }

    if (currentSpotlightIndex === -1) return;
    const item = activeItems[currentSpotlightIndex];
    if (!item) return;

    const textToRead = `${item.title}. ${item.whatIsIt} Cultural significance: ${item.culturalSignificance}`;

    currentUtterance = new SpeechSynthesisUtterance(textToRead);
    currentUtterance.rate = 0.95;
    currentUtterance.pitch = 1.0;

    // Search for British English voice
    const voices = synth.getVoices();
    const britishVoice = voices.find(v => v.lang === "en-GB" || v.name.includes("UK") || v.name.includes("British"));
    if (britishVoice) {
      currentUtterance.voice = britishVoice;
    } else {
      currentUtterance.lang = "en-GB";
    }

    playTtsBtn.classList.add("speaking");
    playTtsBtn.innerHTML = `<span>⏹️</span> Stop Audio`;

    currentUtterance.onend = () => {
      resetTtsButton();
    };

    currentUtterance.onerror = () => {
      resetTtsButton();
    };

    synth.speak(currentUtterance);
  }

  function stopSpeech() {
    if (synth && synth.speaking) {
      synth.cancel();
    }
    resetTtsButton();
  }

  function resetTtsButton() {
    if (playTtsBtn) {
      playTtsBtn.classList.remove("speaking");
      playTtsBtn.innerHTML = `<span>🔊</span> Listen (British Accent)`;
    }
  }

  // Surprise Me / Random Pick
  function surpriseMe() {
    if (UK_CULTURE_DATA.length === 0) return;
    const randomIndex = Math.floor(Math.random() * UK_CULTURE_DATA.length);
    const randomItem = UK_CULTURE_DATA[randomIndex];

    // Reset filter to 'all' so activeItems contains all
    currentCategory = "all";
    filterButtons.forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-category") === "all");
    });
    searchInput.value = "";
    searchQuery = "";
    applyFilter();

    openSpotlightById(randomItem.id);
  }

  // Event Listeners
  function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.getAttribute("data-category");
        applyFilter();
      });
    });

    // Search input
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        applyFilter();
      });
    }

    // Surprise Me
    if (surpriseBtn) {
      surpriseBtn.addEventListener("click", surpriseMe);
    }

    // Modal controls
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closeSpotlight);
    }

    if (modalOverlay) {
      modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
          closeSpotlight();
        }
      });
    }

    if (modalPrevBtn) {
      modalPrevBtn.addEventListener("click", () => navigateSpotlight(-1));
    }

    if (modalNextBtn) {
      modalNextBtn.addEventListener("click", () => navigateSpotlight(1));
    }

    if (playTtsBtn) {
      playTtsBtn.addEventListener("click", toggleSpeech);
    }

    // Keyboard navigation
    window.addEventListener("keydown", (e) => {
      if (!modalOverlay.classList.contains("open")) return;

      if (e.key === "Escape") {
        closeSpotlight();
      } else if (e.key === "ArrowLeft") {
        navigateSpotlight(-1);
      } else if (e.key === "ArrowRight") {
        navigateSpotlight(1);
      }
    });

    // Pre-load voices for TTS
    if (window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = () => {
        // ready
      };
    }
  }

  // Escape HTML helper
  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Boot
  document.addEventListener("DOMContentLoaded", init);
})();
