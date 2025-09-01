// CGS Clickstream Application JavaScript

class ClickstreamApp {
  constructor() {
    this.dashboardModalData = {};
    this.currentPage = "dashboard";
    this.userName = "Sai Kiran Napa";
    this.dateTimeInterval = null;
    
    // Dynamically detect file extension based on current environment
    this.fileExtension = this.detectFileExtension();
    this.pages = {
      dashboard: `dashboard.${this.fileExtension}`,
      home: `home.${this.fileExtension}`,
      programs: `programs.${this.fileExtension}`,
      "program-flow": `program-flow.${this.fileExtension}`,
      record: `record.${this.fileExtension}`,
      search: `search.${this.fileExtension}`,
      menu: `menu.${this.fileExtension}`,
    };
    
    // Detect whether we're running inside the SPA container (index.html)
    // SPA is present only when the "#pageContent" container exists.
    this.isSpa = !!document.getElementById("pageContent");
    
    // Program data with tabs and flows
    this.programData = {
      "emergency-care": {
        title: "Emergency Care Room Services",
        tabs: [
          {
            name: "Qucik Schedule",
            flows: [
              [
                "Qucik Schedule Form",
                "Submit",
                "Change Response",
                "Form",
                "Saved",
              ],
            ],
          },
        ],
      },
      "human-resources": {
        title: "Human Resources",
        tabs: [
          {
            name: "mySkills",
            flows: [
              ["Testimonials", "Posts", "Like", "Comment", "Report"],
            ],
          },
          {
            name: " Video Testimonials",
            flows: [["Posts", "Like", "Comment", "Report"]],
          },
          {
            name: "Learning Academy",
            flows: [
              ["Career Talks", "Posts", "Like", "Comment", "Report"],
              ["Project Gurukul", "CAISY", "Learning Resources"],
              ["Learning Quiz", "Leaderboard", "League Leaderboard"],
              ["Announcements", "Post", "Like", "Comment", "Report"],
              ["What's New", "Post", "Like", "Comment", "Report"],
              ["Thought for the week", "Post", "Like", "Comment", "Report"],
            ],
          },
        ],
      },
      "well-being": {
        title: "Well-Being",
        tabs: [
          {
            name: "Stepathon 2.0",
            flows: [
              ["Enroll", "Form", "Submit", "Change RSVP"],
              ["Record", "Record Activity"],
              [
                "Leaderboard",
                "Leaderboards",
                "Weekly Leaderboards ",
                "Monthly Leaderboards",
              ],
              ["Import Activities", "Import Activities Form"],
              ["Photos & Videos", "Upload", "View/Like"],
            ],
          },
        ],
      },
      "meet-ups": {
        title: "My Meet-Ups",
        tabs: [
          {
            name: "Scheduled My Meet-up",
            flows: [["Scheduled My Meet-up", "Create Meet-up"]],
          },
          {
            name: "Happening Around Me!",
            flows: [["Happening Around Me!"]],
          },
          {
            name: " Appoint a Delegate",
            flows: [["Appoint a Delegate", "Appoint"]],
          },
        ],
      },
      melange: {
        title: "Melange",
        tabs: [
          {
            name: "Creative Projects",
            flows: [
              ["Idea Generation", "Planning", "Creation", "Review", "Showcase"],
              ["Collaboration", "Feedback", "Iteration", "Finalization"],
            ],
          },
          {
            name: "Innovation Hub",
            flows: [
              [
                "Innovation Challenge",
                "Team Formation",
                "Development",
                "Testing",
                "Launch",
              ],
            ],
          },
        ],
      },
      "purple-studio": {
        title: "Purple Studio",
        tabs: [
          {
            name: "Purple Pixels",
            flows: [
              [
                "In conversation with",
                "Post",
                "Like",
                "Comment",
                "Report",
                "Activity Details",
              ],
            ],
          },
          {
            name: "Purple Beats",
            flows: [
              [
                "CGS India Voice",
                "Post",
                "Like",
                "Comment",
                "Report",
                "Activity Details",
              ],
            ],
          },
        ],
      },
      leadership: {
        title: "Leadership Programs",
      },
      "past-programs": {
        title: "Past Programs",
        tabs: [
          {
            name: "Program History",
            flows: [
              [
                "Program Review",
                "Outcomes",
                "Lessons Learned",
                "Documentation",
                "Archive",
              ],
              [
                "Success Metrics",
                "Participant Feedback",
                "Impact Assessment",
                "Future Planning",
              ],
            ],
          },
          {
            name: "Achievements",
            flows: [
              [
                "Milestone Tracking",
                "Recognition",
                "Celebration",
                "Documentation",
                "Inspiration"
              ]
            ],
          },
        ],
      },
    };

    this.init();
  }

  // Method to detect the appropriate file extension based on environment
  detectFileExtension() {
    // Check if we're in a PHP environment by looking at the current page URL
    const currentPath = window.location.pathname.toLowerCase();
    const hostname = window.location.hostname.toLowerCase();
    
    console.log('🔍 Environment Detection:');
    console.log('Current Path:', currentPath);
    console.log('Hostname:', hostname);
    
    // If current page has .php extension, use php for all pages
    if (currentPath.endsWith('.php')) {
      console.log('✅ Detected PHP environment from current path');
      return 'php';
    }
    
    // Check if we can detect PHP environment from hostname/domain
    const isPhpEnvironment = hostname.includes('zdotapps.com') || 
        hostname.includes('carelon') || 
        hostname.includes('prod') || 
        hostname.includes('dev') ||
        document.querySelector('script[src*=".php"]') ||
        document.querySelector('link[href*=".php"]');
    
    if (isPhpEnvironment) {
      console.log('✅ Detected PHP environment from hostname/scripts');
      return 'php';
    }
    
    // Default to html for local development
    console.log('📝 Defaulting to HTML environment');
    return 'html';
  }

  // ===== Melange helpers =====
  renderMelangeSubcards() {
    const container = document.getElementById("melange-subcards");
    if (!container) return;
    container.innerHTML = "";

    // Define 7 Melange subcards
    const subcards = [
      "Career Talks",
      "Project Gurukul",
      "CAISY",
      "Learning Quiz",
      "Leaderboard",
      "Announcements",
      "What's New",
    ];

    subcards.forEach((name) => {
      const card = document.createElement("div");
      card.className = "subcard";
      card.dataset.name = name;
      card.innerHTML = `<div class="subcard-title">${name}</div>`;
      card.addEventListener("click", () => this.renderMelangeFlow(name));
      container.appendChild(card);
    });
  }

  renderMelangeFlow(name) {
    const content = document.getElementById("tab-content");
    if (!content) return;

    // Update breadcrumb to include subcard
    this.updateBreadcrumb(["Programs", "Melange", name]);

    // Build a simple 5-step flow with arrows (reuse step-chip styles)
    const steps = ["Post", "Like", "Comment", "Report", "Activity Details"]; // generic flow

    const flowSection = document.createElement("div");
    flowSection.className = "flow-section";

    const flowTitle = document.createElement("h3");
    flowTitle.className = "flow-title";
    flowTitle.textContent = name;

    const grid = document.createElement("div");
    grid.className = "flow-grid";

    steps.forEach((step, idx) => {
      const stepDiv = document.createElement("div");
      stepDiv.className = "flow-step";

      const chip = document.createElement("span");
      chip.className = `step-chip step-${idx + 1}`;
      chip.textContent = step;
      chip.addEventListener("click", () => this.openProgramModal(step));

      stepDiv.appendChild(chip);
      if (idx < steps.length - 1) {
        const arrow = document.createElement("i");
        arrow.className = "fas fa-long-arrow-alt-right arrow-icon";
        stepDiv.appendChild(arrow);
      }
      grid.appendChild(stepDiv);
    });

    // Replace content and show
    content.innerHTML = "";
    flowSection.appendChild(flowTitle);
    flowSection.appendChild(grid);
    content.appendChild(flowSection);
  }

  updateBreadcrumb(parts) {
    const bc = document.getElementById("detail-breadcrumb");
    if (!bc) return;

    // Build breadcrumb with links for navigation
    // parts: ["Programs", programTitle, optional subcard]
    const html = parts
      .map((p, i) => {
        if (i === 0) return `<a href="#" data-bc="programs">${p}</a>`;
        if (i === 1) return `<a href="#" data-bc="program">${p}</a>`;
        return `<span>${p}</span>`;
      })
      .join(" <span style=\"color:#9ca3af\">&gt;</span> ");

    bc.innerHTML = html;

    // Wire up breadcrumb actions
    bc.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const type = e.currentTarget.dataset.bc;
        if (type === "programs") {
          // go back to programs grid
          const programsGrid = document.getElementById("programs-grid");
          const programDetail = document.getElementById("program-detail");
          if (programsGrid) programsGrid.style.display = "grid";
          if (programDetail) programDetail.style.display = "none";
          return;
        }
        if (type === "program" && this.currentProgramId === "melange") {
          // back to melange root (subcards)
          this.showProgramDetail("melange");
        }
      });
    });
  }

  init() {
    // This logic runs when the app first loads.

    // 1. Set up listeners for SPA navigation (if applicable)
    this.bindEvents();
    this.setupMobileSidebar();
    this.initializeModalEvents();

    // 2. Check if we are inside the main index.html (SPA) or on a standalone page.
    if (this.isSpa) {
        // Logic for Single Page Application
        const params = new URLSearchParams(window.location.search);
        const initialPage = params.get("page") || "dashboard";
        this.loadPage(initialPage, false);
    } else {
        // LOGIC FOR STANDALONE PAGES (record.html, search.html, etc.)
        const page = this.derivePageFromLocation();
        this.initializePage(page);
    }
}
  bindEvents() {
    // Desktop navigation
    document.querySelectorAll(".sidebar .nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        const navItem = e.currentTarget.closest(".nav-item");
        const page = navItem ? navItem.dataset.page : undefined;
        if (this.isSpa && page) {
          e.preventDefault();
          this.navigateToPage(page);
        }
      });
    });

    // Mobile navigation
    document.querySelectorAll("#mobileSidebar .nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        const navItem = e.currentTarget.closest(".nav-item");
        const page = navItem ? navItem.dataset.page : undefined;
        if (this.isSpa && page) {
          e.preventDefault();
          this.navigateToPage(page);
        }

        // Close mobile sidebar
        const offcanvas = bootstrap.Offcanvas.getInstance(
          document.getElementById("mobileSidebar")
        );
        if (offcanvas) {
          offcanvas.hide();
        }
      });
    });

    // Handle browser back/forward
    window.addEventListener("popstate", (e) => {
      if (e.state && e.state.page) {
        this.loadPage(e.state.page, false);
      }
    });
  }

  setupMobileSidebar() {
    // Close mobile sidebar when clicking outside
    document.addEventListener("click", (e) => {
      const sidebar = document.getElementById("mobileSidebar");
      const toggleBtn = document.querySelector(".mobile-toggle-btn");

      if (!sidebar) return;
      const clickedOutsideSidebar = !sidebar.contains(e.target);
      const clickedToggleBtn = toggleBtn ? toggleBtn.contains(e.target) : false;
      if (clickedOutsideSidebar && !clickedToggleBtn) {
        const offcanvas = bootstrap.Offcanvas.getInstance(sidebar);
        if (offcanvas) {
          offcanvas.hide();
        }
      }
    });
  }

  derivePageFromLocation() {
    const path = (window.location.pathname || "").toLowerCase();
    if (path.endsWith("programs.html")) return "programs";
    if (path.endsWith("program-flow.html")) return "program-flow";
    if (path.endsWith("record.html")) return "record";
    if (path.endsWith("search.html")) return "search";
    if (path.endsWith("menu.html")) return "menu";
    return "home";
  }

  navigateToPage(page) {
    if (this.currentPage === page) return;

    this.currentPage = page;
    this.updateActiveNav(page);
    this.loadPage(page);

    // Update browser history
    const url = new URL(window.location);
    url.searchParams.set("page", page);
    window.history.pushState({ page }, "", url);
  }

  updateActiveNav(page) {
    // Remove active class from all nav items
    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.remove("active");
    });

    // Add active class to current page
    document.querySelectorAll(`[data-page="${page}"]`).forEach((item) => {
      item.classList.add("active");
    });
  }

  async loadPage(page, updateHistory = true) {
    const pageContent = document.getElementById("pageContent");

    // Show loading state
    pageContent.innerHTML = `<div class="loading"><div class="loading-spinner"></div></div>`;

    try {
      const pageUrl = this.pages[page];
      console.log(`🔄 Loading page: ${page}`);
      console.log(`📄 Page URL: ${pageUrl}`);
      console.log(`🌐 Full URL: ${window.location.origin}${window.location.pathname.replace(/\/[^\/]*$/, '')}/${pageUrl}`);
      
      const response = await fetch(pageUrl);
      console.log(`📡 Response status: ${response.status} for ${pageUrl}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const html = await response.text();
      pageContent.innerHTML = html;

      // Initialize page-specific functionality
      this.initializePage(page);
      this.updateActiveNav(page);

      if (updateHistory) {
        const url = new URL(window.location);
        url.searchParams.set("page", page);
        window.history.pushState({ page }, "", url);
      }
    } catch (error) {
      console.error("Error loading page:", error);
      pageContent.innerHTML = `
                <div class="text-center py-5">
                    <i class="fas fa-exclamation-triangle text-warning" style="font-size: 3rem;"></i>
                    <h3 class="mt-3">Error Loading Page</h3>
                    <p class="text-muted">Unable to load ${page}. Please try again.</p>
                    <button class="btn btn-primary" onclick="app.loadPage('${page}')">
                        <i class="fas fa-redo"></i> Retry
                    </button>
                </div>
            `;
    }
  }

  initializePage(page) {
    switch (page) {
      case "dashboard":
        this.initializeDashboardPage();
        break;
      case "home":
        this.initializeHomePage();
        break;
      case "programs":
        this.initializeProgramsPage();
        break;
      case "record":
        this.initializeRecordPage();
        break;
      case "program-flow":
        this.initializeProgramFlowPage();
        break;
      case "search":
        this.initializeSearchPage();
        break;
      case "menu":
        this.initializeMenuPage();
        break;
    }
}


// ===================== Dashboard Page =====================
initializeDashboardPage() {
        console.log("Initializing JavaScript for Dashboard Page...");

        const roundSelect = document.getElementById('Round');
        const menuSelect = document.getElementById('MenuFilter');
        const downloadBtn = document.getElementById('downloadCsvBtn');
        if (!roundSelect) return;

        roundSelect.innerHTML = `<option value="" disabled selected>Loading rounds...</option>`;

        fetch('https://zdotapps.com/carelon_issueTracker/clickstream/backend/get_round_ids.php?page=dashboard')
            .then(response => response.json())
            .then(data => {
                if (data.success && Array.isArray(data.rounds) && data.rounds.length > 0) {
                    let rounds = data.rounds.map(r => parseInt(r)).sort((a, b) => b - a);
                    const latestRound = rounds[0]; // show latest first

                    roundSelect.innerHTML = `<option value="" disabled>Select Round</option>`;
                    rounds.forEach(round => {
                        roundSelect.innerHTML += `<option value="${round}">Round ${round}</option>`;
                    });

                    roundSelect.value = String(latestRound);
                    this.loadRoundData(String(latestRound));

                    roundSelect.addEventListener('change', () => {
                        this.loadRoundData(roundSelect.value);
                    });
                    if (menuSelect) {
                        menuSelect.addEventListener('change', () => {
                            this.loadRoundData(roundSelect.value);
                        });
                    }
                    if (downloadBtn) {
                        downloadBtn.addEventListener('click', () => this.downloadCurrentDashboardCsv());
                    }
                } else {
                    roundSelect.innerHTML = `<option value="" disabled selected>No rounds available</option>`;
                }
            })
            .catch(() => {
                roundSelect.innerHTML = `<option value="" disabled selected>Error loading rounds</option>`;
            });
    }

// ✅ Fallback if rounds API fails or for specific forced rounds
setDefaultRounds(roundSelect) {
    // This function will now always set to Round 1 and Round 2
    roundSelect.innerHTML = `
        <option value="" disabled>Select Round</option>
        <option value="1">Round 1</option>
        <option value="2">Round 2</option>
    `;
    roundSelect.value = "1";
    this.loadRoundData("1");
}

// Rest of your code remains the same...

// ✅ Load data for selected round (and optional menu filter)
loadRoundData(round) {
    console.log(`Loading dashboard data for Round ${round}`);
    this.currentDashboardRound = round;
    const menuSelect = document.getElementById('MenuFilter');
    this.currentDashboardMenuId = menuSelect && menuSelect.value ? menuSelect.value : '';
    if (round === "2" && !this.dynamicDataReady) {
        this.loadDashboardFromHardcoded();
    } else {
        this.loadDashboardFromAPI(round, this.currentDashboardMenuId);
    }
}

// ✅ Fetch dashboard data from API (supports optional menu filter)
loadDashboardFromAPI(round = "1", menuId = '') {
    const dashboardGrid = document.getElementById('dashboard-grid');
    if (!dashboardGrid) return;

    // ✅ Show loading text while fetching
    dashboardGrid.innerHTML = '<p class="text-center text-muted">Loading data...</p>';

    const base = 'https://zdotapps.com/carelon_issueTracker/clickstream/backend/get_statisticsNew.php';
    const params = new URLSearchParams();
    // Strictly send only expected keys
    params.set('round_id', round);
    if (menuId) {
        params.set('menu_id', menuId);
    }
    const apiUrl = `${base}?${params.toString()}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data) && data.length > 0) {
                this.currentDashboardData = data; // store for CSV
                this.renderDashboardCards(data); // ✅ Actual data
            } else {
                console.warn(`No data for Round ${round}`);
                this.currentDashboardData = this.getEmptyRoundData();
                this.renderDashboardCards(this.getEmptyRoundData()); // ✅ Render empty cards
            }
        })
        .catch(error => {
            console.error('Dashboard API Error:', error);
            this.currentDashboardData = this.getEmptyRoundData();
            this.renderDashboardCards(this.getEmptyRoundData()); // ✅ Render empty cards on error
        });
}

// ✅ Empty data for missing rounds
getEmptyRoundData() {
    return [
        { device: "iOS", total_tested: "0", total_passed: "0", total_failed: "0", yet_to_test: "0", pass_percent: 0 },
        { device: "Android", total_tested: "0", total_passed: "0", total_failed: "0", yet_to_test: "0", pass_percent: 0 },
        { device: "Web", total_tested: "0", total_passed: "0", total_failed: "0", yet_to_test: "0", pass_percent: 0 }
    ];
}

// ✅ Hardcoded fallback for Round 2 (temporary)
loadDashboardFromHardcoded() {
    const hardcodedData = [
        { device: "iOS", total_tested: "181", total_passed: "179", total_failed: "2", yet_to_test: "0", pass_percent: 92 },
        { device: "Android", total_tested: "300", total_passed: "293", total_failed: "7", yet_to_test: "0", pass_percent: 95 },
        { device: "Web", total_tested: "150", total_passed: "128", total_failed: "12", yet_to_test: "0", pass_percent: 86 }
    ];
    this.renderDashboardCards(hardcodedData);
}

// ✅ CSV download for currently displayed dashboard data
downloadCurrentDashboardCsv() {
    const data = this.currentDashboardData || [];
    const round = this.currentDashboardRound || '';
    const menuId = this.currentDashboardMenuId || '';
    const header = ['Device','Total Tested','Total Passed','Total Failed','Yet To Test','Pass Percent'];
    const rows = data.map(d => [
        d.device || '',
        d.total_tested || '0',
        d.total_passed || '0',
        d.total_failed || '0',
        d.yet_to_test || '0',
        (d.pass_percent ?? '')
    ]);

    const csv = [header, ...rows].map(r => r.map(v => {
        const s = String(v);
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g,'""') + '"' : s;
    }).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const parts = [];
    if (round) parts.push(`Round_${round}`);
    if (menuId) parts.push(`Menu_${menuId}`);
    const suffix = parts.length ? `_${parts.join('_')}` : '';
    a.href = url;
    a.download = `dashboard${suffix}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ✅ Render dashboard cards
renderDashboardCards(data) {
    const dashboardGrid = document.getElementById('dashboard-grid');
    if (!dashboardGrid) return;

    dashboardGrid.innerHTML = '';

    data.forEach(item => {
        let passPercent = item.pass_percent || 0;
        if (passPercent === 0 && parseInt(item.total_tested) > 0) {
            passPercent = Math.round((parseInt(item.total_passed) / parseInt(item.total_tested)) * 100);
        }

        let platformIcon = '';
        const device = item.device.toLowerCase();
        if (device.includes('ios')) {
            platformIcon = '<div class="platform-icon ios"><i class="fab fa-apple"></i></div>';
        } else if (device.includes('android')) {
            platformIcon = '<div class="platform-icon android"><i class="fab fa-android"></i></div>';
        } else if (device.includes('web')) {
            platformIcon = '<div class="platform-icon web" style="background: linear-gradient(135deg, #667eea, #764ba2);"><i class="fas fa-globe"></i></div>';
        }

        const card = `
            <div class="dashboard-card">
                <div class="card-header">
                    ${platformIcon}
                    <h3 class="platform-title">${item.device}</h3>
                </div>
                <div class="card-content">
                    <div class="stat-row">
                        <a href="#" class="stat-row-link" onclick="event.preventDefault(); app.openDashboardModal('${item.device}', 'All')">
                            <span class="stat-label">Total Tested:</span>
                            <span class="stat-value">${item.total_tested}</span>
                        </a>
                    </div>
                    <div class="stat-row">
                        <a href="#" class="stat-row-link" onclick="event.preventDefault(); app.openDashboardModal('${item.device}', 'Pass')">
                            <span class="stat-label">Total Passed:</span>
                            <span class="stat-value stat-passed">${item.total_passed}</span>
                        </a>
                    </div>
                    <div class="stat-row">
                        <a href="#" class="stat-row-link" onclick="event.preventDefault(); app.openDashboardModal('${item.device}', 'Fail')">
                            <span class="stat-label">Total Failed:</span>
                            <span class="stat-value stat-failed">${item.total_failed}</span>
                        </a>
                    </div>
                    <div class="stat-row">
                        <a href="#" class="stat-row-link" onclick="event.preventDefault(); app.openDashboardModal('${item.device}', 'To be Tested')">
                            <span class="stat-label">Yet to Test:</span>
                            <span class="stat-value stat-pending">${item.yet_to_test}</span>
                        </a>
                    </div>
                    <div class="stat-row highlight">
                        <span class="stat-label">Pass Percent:</span>
                        <span class="stat-value stat-percent">${passPercent}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${passPercent}%"></div>
                    </div>
                </div>
            </div>
        `;
        dashboardGrid.innerHTML += card;
    });
}
populateModalRounds() {
    console.log('🔄 populateModalRounds called');
    const modalRoundSelect = document.querySelector('#modalRound');
    console.log('📍 modalRound element:', modalRoundSelect);
    
    if (!modalRoundSelect) {
        console.error('❌ modalRound select element not found');
        console.log('🔍 Available elements with id containing "Round":', document.querySelectorAll('[id*="Round"]'));
        return;
    }

    console.log('✅ modalRound element found, populating...');
    // Show loading state
    modalRoundSelect.innerHTML = `<option value="" selected disabled>Loading rounds...</option>`;
    modalRoundSelect.disabled = true;
    console.log('⏳ Loading state set');

    console.log('🌐 Making API call to get_round_ids.php');
    fetch('https://zdotapps.com/carelon_issueTracker/clickstream/backend/get_round_ids.php')
        .then(response => {
            console.log('📡 API Response status:', response.status);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log('📊 API Data received:', data);
            
            // Clear existing options
            modalRoundSelect.innerHTML = '';
            console.log('🧹 Cleared existing options');
            
            if (data.success && Array.isArray(data.rounds) && data.rounds.length > 0) {
                console.log('✅ Valid rounds data found:', data.rounds);
                // Convert to numbers and sort in descending order (highest first)
                const rounds = data.rounds.map(r => parseInt(r)).sort((a, b) => b - a);
                const latestRound = rounds[0]; // First element is the max due to descending sort
                console.log('🔢 Processed rounds:', rounds, 'Latest round:', latestRound);

                // Add default option
                modalRoundSelect.innerHTML = `<option value="" disabled selected>Select Round</option>`;
                console.log('➕ Added default option');

                // Add all rounds in descending order
                rounds.forEach(round => {
                    const option = document.createElement('option');
                    option.value = round;
                    option.textContent = `Round ${round}`;
                    modalRoundSelect.appendChild(option);
                    console.log(`➕ Added Round ${round}`);
                });
                
                // Preselect latest round
                modalRoundSelect.value = latestRound;
                console.log('✅ Rounds populated successfully. Total options:', modalRoundSelect.options.length);
                console.log('📝 Final dropdown HTML:', modalRoundSelect.innerHTML);
            } else {
                console.warn('⚠️ No valid rounds data received, using fallback');
                modalRoundSelect.innerHTML = `
                    <option value="" disabled selected>No rounds available</option>
                    <option value="1">Round 1 (New)</option>
                `;
            }
        })
        .catch(error => {
            console.error('❌ API Error:', error);
            // Fallback in case of error
            modalRoundSelect.innerHTML = `
                <option value="" disabled selected>Error loading rounds</option>
                <option value="1">Round 1 (New)</option>
            `;
        })
        .finally(() => {
            modalRoundSelect.disabled = false;
            console.log('🔓 Dropdown enabled');
            console.log('🏁 populateModalRounds completed');
        });
}


initializeHomePage() {
  console.log("Initializing JavaScript for Home Page...");

  const categoryChips = document.querySelectorAll('.category-chip');
  categoryChips.forEach(chip => {
      chip.addEventListener('click', function() {
          const category = this.dataset.category;
          categoryChips.forEach(c => c.classList.remove('active'));
          this.classList.add('active');

          document.getElementById('following-flows').style.display = 'none';
          document.getElementById('my-activity-section').style.display = 'none';
          document.getElementById('featured-section').style.display = 'none';
          
          const userPostContainer = document.getElementById('user-post-container');
          if (userPostContainer) userPostContainer.style.display = 'none';

          if (category === 'following') {
              document.getElementById('following-flows').style.display = 'block';
              if (userPostContainer) userPostContainer.style.display = 'block';
          } else if (category === 'myactivity') {
              document.getElementById('my-activity-section').style.display = 'block';
          } else if (category === 'featured') {
              document.getElementById('featured-section').style.display = 'block';
          }
      });
  });

  const userToggles = document.querySelectorAll('[data-toggle="user-post"], [data-toggle="user-activity"]');
  userToggles.forEach(toggle => {
      toggle.addEventListener('click', function() {
          const toggleType = this.dataset.toggle;
          userToggles.forEach(t => t.classList.remove('active'));
          this.classList.add('active');
          
          if (toggleType === 'user-post') {
              document.getElementById('user-post-section').style.display = 'block';
              document.getElementById('user-activity-section').style.display = 'none';
          } else if (toggleType === 'user-activity') {
              document.getElementById('user-post-section').style.display = 'none';
              document.getElementById('user-activity-section').style.display = 'block';
          }
      });
  });

  document.querySelectorAll('.step-chip').forEach(chip => {
      const cleanChip = chip.cloneNode(true);
      chip.parentNode.replaceChild(cleanChip, chip);

      cleanChip.addEventListener('click', (e) => {
          const currentChip = e.currentTarget;
          const csValue = currentChip.getAttribute('data-cs');
          if (!csValue) return;

          document.getElementById('csValue').value = csValue;

          const breadcrumbContainer = document.getElementById('breadcrumb-container');
          const activeCategory = document.querySelector('.category-chip.active');
          const activeToggle = currentChip.closest('#user-post-container')?.querySelector('.toggle-chip.active');

          if (breadcrumbContainer && activeCategory) {
              let middleCrumb = activeCategory.textContent.trim();
              if (activeToggle) {
                  middleCrumb += ` > ${activeToggle.textContent.trim()}`;
              }
              breadcrumbContainer.innerHTML = `
                  <li class="breadcrumb-item"><a href="#">Home</a></li>
                  <li class="breadcrumb-item">${middleCrumb}</li>
                  <li class="breadcrumb-item active">${currentChip.textContent.trim()} (${csValue})</li>`;
          }

          document.getElementById('testingForm')?.reset();
          this.fetchTestingHistory(csValue, '#testingHistoryBody');
          this.populateModalHeaderInfo();
          
          const modal = new bootstrap.Modal(document.getElementById('testingModal'));
          modal.show();
          
          // Populate rounds after modal is shown
          setTimeout(() => {
              console.log('🏠 Home page: calling populateModalRounds');
              this.populateModalRounds();
          }, 300);
      });
  });

  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) {
      const cleanSubmitBtn = submitBtn.cloneNode(true);
      submitBtn.parentNode.replaceChild(cleanSubmitBtn, submitBtn);
      cleanSubmitBtn.addEventListener('click', () => {
          this.handleSubmission();
      });
  }
}
handleSubmission() {
console.log("Form submitted.");
}
  initializeProgramsPage() {
    console.log("Initializing programs page...");
    this.initializeProgramCards();
    this.initializeProgramSearch();
    this.initializeProgramModal();
    const params = new URLSearchParams(window.location.search);
    const programKeyToShow = params.get('program_key');
    if (programKeyToShow) {
        this.renderInlineSubCards(programKeyToShow);
    }
    console.log("Programs page initialized successfully");
}

initializeProgramCards() {
    const programCards = document.querySelectorAll(".program-card");
    programCards.forEach((card) => {
        const programId = card.dataset.program;
        const inlinePrograms = ["melange", "emergency-care", "human-resources", "well-being", "meet-ups", "purple-studio", "leadership"];
        if (inlinePrograms.includes(programId)) {
            card.addEventListener("click", (e) => {
                e.preventDefault();
                this.renderInlineSubCards(programId);
            });
        } else {
            card.addEventListener("click", (e) => {
                this.showProgramDetail(programId);
            });
        }
    });
}

renderInlineSubCards(programId) {
    const inlineView = document.getElementById("inline-subcard-view");
    const inlineGrid = document.getElementById("inline-subcards-grid");
    const inlineTitle = document.getElementById("inline-subcard-title");
    
    if (!inlineView || !inlineGrid || !inlineTitle) {
      console.error("Inline sub-card elements not found");
      return;
    }

    inlineGrid.innerHTML = "";
    const program = this.programData[programId];
    inlineTitle.textContent = program ? program.title : "Sub-items";

    let subcards = [];
      if (programId === "melange") {
        subcards = ["Sports", "Think Green", "Culture & Fun", "Carelon Library", "ArtiZen", "Swara"];
      } else if (programId === "emergency-care") {
        subcards = ["Quick Schedule"];
      } else if (programId === "human-resources") {
        subcards = ["mySkills", "Video Testimonials", "Learning Academy"];
      } else if (programId === "well-being") {
        subcards = ["Stepathon 2.0"];
      } else if (programId === "meet-ups") {
        subcards = ["Scheduled My Meet-up", "Happening Around Me!", "Appoint a Delegate"];
      } else if (programId === "purple-studio") {
        subcards = ["Purple Pixels", "Purple Beats"];
      } else if (programId === "leadership") {
        subcards = ["Adjudication Knowledge bytes"];
      }

      subcards.forEach((name) => {
        const cardLink = document.createElement("a");
        cardLink.className = "program-card";
        cardLink.href = `program-flow.html?program=${programId}&subcard=${encodeURIComponent(name)}`;
        cardLink.innerHTML = `
          <div class="card-content"><h3 class="card-title">${name}</h3></div>
          <div class="card-bottom-bar" style="background-color: #818cf8;"></div>
        `;
        inlineGrid.appendChild(cardLink);
      });

    inlineView.style.display = "block";
    inlineView.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  showProgramDetail(programId, subItemName = null) {
    const program = this.programData[programId];
    if (!program) return;

    console.log("Showing program detail for:", programId);

    const programsGrid = document.getElementById("programs-grid");
    const programDetail = document.getElementById("program-detail");

    if (programsGrid) programsGrid.style.display = "none";
    if (programDetail) programDetail.style.display = "block";

    const detailTitle = document.getElementById("detail-title");
    if (detailTitle) detailTitle.textContent = program.title;

    this.currentProgramId = programId;

    const breadcrumbParts = ["Programs", program.title];
    if (subItemName) {
      breadcrumbParts.push(subItemName);
    }
    this.updateBreadcrumb(breadcrumbParts);

    if (programId === "melange" && subItemName) {
      const tabsContainer = document.getElementById("program-tabs");
      const melangeSubcards = document.getElementById("melange-subcards");
      tabsContainer.style.display = "none";
      melangeSubcards.style.display = "none";
      this.renderMelangeFlow(subItemName);
      return;
    }

    const melangeSubcards = document.getElementById("melange-subcards");
    const tabsContainer = document.getElementById("program-tabs");
    if (melangeSubcards) melangeSubcards.style.display = "none";
    if (tabsContainer) tabsContainer.style.display = "flex";

    this.loadProgramTabs(program.tabs);

    if (program.tabs.length > 0) {
      this.showTabContent(program.tabs[0]);
    }
  }

  loadProgramTabs(tabs) {
    const tabsContainer = document.getElementById("program-tabs");
    if (!tabsContainer) return;

    tabsContainer.innerHTML = "";
    tabs.forEach((tab, index) => {
      const tabElement = document.createElement("div");
      tabElement.className = `program-tab ${index === 0 ? "active" : ""}`;
      tabElement.textContent = tab.name;
      tabElement.addEventListener("click", (e) => this.showTabContent(tab, e));
      tabsContainer.appendChild(tabElement);
    });
  }

  showTabContent(tab, event) {
    const tabs = document.querySelectorAll(".program-tab");
    tabs.forEach((t) => t.classList.remove("active"));
    if (event && event.target) {
      event.target.classList.add("active");
    }

    const contentContainer = document.getElementById("tab-content");
    if (!contentContainer) return;

    contentContainer.innerHTML = "";

    tab.flows.forEach((flow, flowIndex) => {
      const flowSection = document.createElement("div");
      flowSection.className = "flow-section";

      const flowTitle = document.createElement("h3");
      flowTitle.className = "flow-title";
      flowTitle.textContent = `Flow ${flowIndex + 1}`;

      const flowGrid = document.createElement("div");
      flowGrid.className = "flow-grid";

      flow.forEach((step, stepIndex) => {
        const flowStep = document.createElement("div");
        flowStep.className = "flow-step";
        const stepChip = document.createElement("span");
        stepChip.className = `step-chip step-${stepIndex + 1}`;
        stepChip.textContent = step;
        stepChip.addEventListener("click", () => this.openProgramModal(step));
        flowStep.appendChild(stepChip);

        if (stepIndex < flow.length - 1) {
          const arrow = document.createElement("i");
          arrow.className = "fas fa-long-arrow-alt-right arrow-icon";
          flowStep.appendChild(arrow);
        }
        flowGrid.appendChild(flowStep);
      });
      flowSection.appendChild(flowTitle);
      flowSection.appendChild(flowGrid);
      contentContainer.appendChild(flowSection);
    });
  }

  initializeProgramSearch() {
    const searchInput = document.querySelector(".search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const searchTerm = e.target.value.toLowerCase();
        this.filterPrograms(searchTerm);
      });
    }
  }

  filterPrograms(searchTerm) {
    const programCards = document.querySelectorAll(".program-card");
    programCards.forEach((card) => {
      const title = card.querySelector(".card-title")?.textContent.toLowerCase() || "";
      if (title.includes(searchTerm)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }

  initializeProgramModal() {
    const backBtn = document.getElementById("back-btn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        const programsGrid = document.getElementById("programs-grid");
        const programDetail = document.getElementById("program-detail");
        if (programsGrid) programsGrid.style.display = "grid";
        if (programDetail) programDetail.style.display = "none";
      });
    }
  }

  openProgramModal(testName) {
    console.log("Opening modal for:", testName);
    const modalTestName = document.getElementById("modalTestName");
    if (modalTestName) {
      modalTestName.textContent = testName.trim();
    }
    const modalElement = document.getElementById("testingModal");
    if (modalElement && typeof bootstrap !== "undefined") {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    } else {
      console.error("Modal element not found or Bootstrap not loaded");
    }
  }

  openModalFromChip(chipElement) {
    console.log('🚀 openModalFromChip called with element:', chipElement);
    console.log('🔍 Element classes:', chipElement.className);
    console.log('🔍 Element content:', chipElement.textContent);
    const csValue = chipElement.getAttribute('data-cs');
    console.log('🔍 CS Value found:', csValue);
    if (!csValue) {
        console.warn("❌ Clicked step-chip has no 'data-cs' value. Cannot open modal.", chipElement);
        return;
    }

    // Set the CS value in the hidden input
    const csInput = document.getElementById('csValue');
    if (csInput) {
        csInput.value = csValue;
    }

    // Set the tested by name
    const testedByName = document.getElementById('testedByName');
    if (testedByName) {
        testedByName.textContent = this.userName || 'Unknown User';
        console.log('Set tested by name to:', testedByName.textContent);
    }

    // Update breadcrumb
    const breadcrumbContainer = document.getElementById('breadcrumb-container');
    if (breadcrumbContainer) {
        const pageTitle = document.querySelector('.page-title')?.textContent.trim() || 'Page';
        const recordFlowTitle = chipElement.closest('.flow-section')?.querySelector('.title-chip');
        const programFlowSubCard = document.querySelector('#breadcrumb-nav span.fw-bold');
        const searchCategory = document.querySelector('.category-chip.active');

        let middleCrumb = 'Flow';
        if (recordFlowTitle) {
            middleCrumb = recordFlowTitle.textContent.trim();
        } else if (programFlowSubCard) {
            middleCrumb = programFlowSubCard.textContent.trim();
        } else if (searchCategory) {
            middleCrumb = searchCategory.textContent.trim();
        }
        
        breadcrumbContainer.innerHTML = `
            <li class="breadcrumb-item"><a href="#">${pageTitle}</a></li>
            <li class="breadcrumb-item">${middleCrumb}</li>
            <li class="breadcrumb-item active">${chipElement.textContent.trim()} (${csValue})</li>`;
    }
    
    // Initialize and show the modal
    const testingModal = document.getElementById('testingModal');
    if (testingModal) {
        // Initialize modal if not already done
        if (typeof bootstrap !== 'undefined' && !testingModal._modal) {
            testingModal._modal = new bootstrap.Modal(testingModal);
        }
        
        // Set current date and time
        const now = new Date();
        const dateTimeElement = document.getElementById('currentDateTime');
        if (dateTimeElement) {
            dateTimeElement.textContent = now.toLocaleString();
        }
        
        // Show the modal
        if (testingModal._modal) {
            testingModal._modal.show();
        } else if (typeof bootstrap !== 'undefined') {
            new bootstrap.Modal(testingModal).show();
        }
        
        // Populate rounds after a short delay to ensure modal is rendered
        console.log('⏰ Setting timeout to call populateModalRounds in 300ms');
        setTimeout(() => {
            console.log('⏰ Timeout triggered, calling populateModalRounds now');
            this.populateModalRounds();
        }, 300);
    } else {
        console.error('Modal element not found');
    }
    
    // Reset form and fetch history
    const form = document.getElementById('testingForm');
    if (form) {
        form.reset();
    }
    
    // Set the current user name
    const testedByNameEl = document.getElementById('testedByName');
    if (testedByNameEl) {
        testedByNameEl.textContent = this.userName || 'Unknown User';
    }
    
    // Update the current date and time
    this.updateLiveTime();
    
    // Fetch testing history
    this.fetchTestingHistory(csValue, '#testingHistoryBody');
}

populateModalHeaderInfo() {
  // Set the username
  const testedByNameEl = document.getElementById('testedByName');
  if (testedByNameEl) {
      testedByNameEl.textContent = this.userName || 'Unknown User';
  }
  
  
  // Set current date and time
  this.updateLiveTime();
}

updateLiveTime() {
  const currentDateTimeEl = document.getElementById('currentDateTime');
  if (currentDateTimeEl) {
      const now = new Date();
      const options = {
          year: 'numeric', month: 'short', day: 'numeric',
          hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true
      };
      currentDateTimeEl.textContent = now.toLocaleString('en-US', options);
  }
}

initializeModalEvents() {
  const modalElement = document.getElementById('testingModal');
  if (!modalElement) return;

  modalElement.addEventListener('shown.bs.modal', () => {
      this.updateLiveTime();
      this.dateTimeInterval = setInterval(() => this.updateLiveTime(), 1000);
  });

  modalElement.addEventListener('hidden.bs.modal', () => {
      if (this.dateTimeInterval) {
          clearInterval(this.dateTimeInterval);
          this.dateTimeInterval = null;
      }
  });
}

initializeRecordPage() {
    console.log("Initializing JavaScript for Record Page...");

    // ✅ Event listener for step chips to open TESTING modal (same behavior as Home)
    document.querySelectorAll('.step-chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            this.openModalFromChip(e.currentTarget);
        });
    });

    // ✅ Handle submission button click
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        const cleanSubmitBtn = submitBtn.cloneNode(true);
        submitBtn.parentNode.replaceChild(cleanSubmitBtn, submitBtn);
        cleanSubmitBtn.addEventListener('click', () => this.handleSubmission());
    }
}


initializeSearchPage() {
    console.log("Initializing JavaScript for Search Page...");

    document.querySelectorAll('.step-chip').forEach(chip => {
        const cleanChip = chip.cloneNode(true);
        chip.parentNode.replaceChild(cleanChip, chip);
        
        cleanChip.addEventListener('click', (e) => {
            const csValue = e.currentTarget.getAttribute('data-cs');
            if (!csValue) return;

            document.getElementById('csValue').value = csValue;
            const breadcrumbContainer = document.getElementById('breadcrumb-container');
            if (breadcrumbContainer) {
                breadcrumbContainer.innerHTML = `
                    <li class="breadcrumb-item"><a href="#">Search</a></li>
                    <li class="breadcrumb-item">${document.querySelector('.category-chip.active')?.textContent.trim()}</li>
                    <li class="breadcrumb-item active">${e.currentTarget.textContent.trim()} (${csValue})</li>`;
            }
            
            document.getElementById('testingForm')?.reset();
            this.fetchTestingHistory(csValue, '#testingHistoryBody');
            this.populateModalHeaderInfo();
            const modal = new bootstrap.Modal(document.getElementById('testingModal'));
            modal.show();
            
            // Populate rounds after modal is shown
            setTimeout(() => {
                console.log('🔍 Search page: calling populateModalRounds');
                this.populateModalRounds();
            }, 300);
        });
    });

    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        const cleanSubmitBtn = submitBtn.cloneNode(true);
        submitBtn.parentNode.replaceChild(cleanSubmitBtn, submitBtn);
        cleanSubmitBtn.addEventListener('click', () => this.handleSubmission());
    }
}

initializeProgramFlowPage() {
  console.log("Initializing JavaScript for Program Flow Page...");

  document.body.addEventListener('click', (e) => {
      const chip = e.target.closest('.step-chip');
      if (!chip) return;

      const csValue = chip.getAttribute('data-cs');
      if (!csValue) {
          console.warn("Clicked a step-chip, but it has no 'data-cs' value. Cannot open modal.", chip);
          return;
      }

      document.getElementById('csValue').value = csValue;
      const programTitle = document.getElementById('program-title')?.textContent.trim() || 'Program';
      const breadcrumbSpans = document.getElementById('breadcrumb-nav')?.querySelectorAll('span.fw-bold');
      const subCardName = breadcrumbSpans.length > 0 ? breadcrumbSpans[breadcrumbSpans.length - 1].textContent.trim() : 'Flow';
      const nodeName = chip.textContent.trim();
      
      const breadcrumbContainer = document.getElementById('breadcrumb-container');
      if (breadcrumbContainer) {
          breadcrumbContainer.innerHTML = `
              <li class="breadcrumb-item"><a href="#">${programTitle}</a></li>
              <li class="breadcrumb-item">${subCardName}</li>
              <li class="breadcrumb-item active">${nodeName} (${csValue})</li>`;
      }
      
      document.getElementById('testingForm')?.reset();
      this.fetchTestingHistory(csValue, '#testingHistoryBody');
      this.populateModalHeaderInfo();
      const modal = new bootstrap.Modal(document.getElementById('testingModal'));
      modal.show();
      
      // Populate rounds after modal is shown
      setTimeout(() => {
          console.log('📋 Program Flow page: calling populateModalRounds');
          this.populateModalRounds();
      }, 300);
  });

  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) {
      const cleanSubmitBtn = submitBtn.cloneNode(true);
      submitBtn.parentNode.replaceChild(cleanSubmitBtn, submitBtn);
      cleanSubmitBtn.addEventListener('click', () => this.handleSubmission());
  }
}

initializeMenuPage() {
  console.log("Initializing JavaScript for Menu Page...");

  document.querySelectorAll('.step-chip').forEach(chip => {
      chip.removeAttribute('data-bs-toggle');
      chip.removeAttribute('data-bs-target');
      
      const cleanChip = chip.cloneNode(true);
      chip.parentNode.replaceChild(cleanChip, chip);

      cleanChip.addEventListener('click', (e) => {
          const currentChip = e.currentTarget;
          const csValue = currentChip.getAttribute('data-cs');
          if (!csValue) return;

          document.getElementById('csValue').value = csValue;
          const breadcrumbContainer = document.getElementById('breadcrumb-container');
          const flowTitleChip = currentChip.closest('.flow-section')?.querySelector('.title-chip');
          if (breadcrumbContainer && flowTitleChip) {
              breadcrumbContainer.innerHTML = `
                  <li class="breadcrumb-item"><a href="#">Menu</a></li>
                  <li class="breadcrumb-item">${flowTitleChip.textContent.trim()}</li>
                  <li class="breadcrumb-item active">${currentChip.textContent.trim()} (${csValue})</li>`;
          }

          document.getElementById('testingForm')?.reset();
          this.fetchTestingHistory(csValue, '#testingHistoryBody');
          this.populateModalHeaderInfo();
          const modal = new bootstrap.Modal(document.getElementById('testingModal'));
          modal.show();
          
          // Populate rounds after modal is shown
          setTimeout(() => {
              console.log('📝 Menu page: calling populateModalRounds');
              this.populateModalRounds();
          }, 300);
      });
  });

  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) {
      const cleanSubmitBtn = submitBtn.cloneNode(true);
      submitBtn.parentNode.replaceChild(cleanSubmitBtn, submitBtn);
      cleanSubmitBtn.addEventListener('click', () => this.handleSubmission());
  }
}
  
  async handleSubmission() {
      const submitBtn = document.getElementById('submitBtn');
      const csValue = document.getElementById('csValue')?.value;
      const status = document.getElementById('testResult')?.value;
      const modalRoundEl = document.getElementById('modalRound');
      const Round = modalRoundEl?.value || (document.getElementById('Round')?.value || '');
      const device = document.getElementById('testedDevice')?.value;
      const testedByName = document.getElementById('testedByName')?.textContent || this.userName || 'Unknown User';
      const isRecordPage = window.location.pathname.includes('record.html') || this.currentPage === 'record';

      // Debug form values
      console.log('🔍 Form Submission Debug:');
      console.log('csValue:', csValue);
      console.log('status:', status);
      console.log('Round:', Round);
      console.log('device:', device);
      console.log('testedByName:', testedByName);
      console.log('isRecordPage:', isRecordPage);

      // Check required fields based on page
      if (isRecordPage) {
          if (!csValue || !device || !Round) {
              console.error('❌ Missing required fields for record page');
              alert("Please fill in all required fields (UI, Round).");
              return;
          }
      } else {
          if (!csValue || !status || !device || !Round) {
              console.error('❌ Missing required fields for modal submission');
              alert("Please select UI, Result, and Round.");
              return;
          }
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Saving...';

      const formData = new FormData();
      formData.append("user_id", 100);
      formData.append("menu_id", parseInt(csValue.substring(0, 1)));
      formData.append("clickstream_id", parseInt(csValue.substring(1, 3)));
      formData.append("node_id", parseInt(csValue));
      formData.append("cs_value", csValue); // Add full cs_value
      
      // Only append status if it exists (not required for record page)
      if (status) {
          formData.append("status", status);
      } else if (isRecordPage) {
          // Set default status for record page if not provided
          formData.append("status", "Pass");
      }
      
      formData.append("device", device);
      formData.append("round_id", Round || '1'); // Correct field name from Postman test
      formData.append("tested_by", testedByName);
      
      const commentsEl = document.getElementById("commentsText");
      formData.append("remarks", commentsEl ? commentsEl.value.trim() : '');
      
      // Debug FormData being sent
      console.log('📤 FormData being sent:');
      for (let [key, value] of formData.entries()) {
          console.log(`${key}:`, value);
      }

      try {
          const response = await fetch("https://zdotapps.com/carelon_issueTracker/clickstream/backend/insertTestingDetails.php", {
              method: "POST",
              body: formData
          });

          if (!response.ok) {
              const errorText = await response.text();
              throw new Error(`Network error: ${response.statusText}. Server says: ${errorText}`);
          }

          const data = await response.json();
          console.log('📨 Server Response:', data);
          console.log('📨 Server Response Success:', data.success);
          console.log('📨 Server Response Message:', data.message);
          console.log('📨 Server Response Details:', JSON.stringify(data, null, 2));
          
          if (data.success === false) {
              console.error('❌ Server Error Details:', data);
              console.error('❌ Specific Error Message:', data.message);
              console.error('❌ Full Error Response:', JSON.stringify(data, null, 2));
              throw new Error(data.message || "The API indicated a failure.");
          }
          
          // Only try to update UI elements that exist
          const testedDevice = document.getElementById('testedDevice');
          const testResult = document.getElementById('testResult');
          const modalRound = document.getElementById('modalRound');
          const commentsText = document.getElementById('commentsText');
          
          // Only fetch history if we're on a page that has the history table
          if (document.querySelector('#testingHistoryBody')) {
              this.fetchTestingHistory(csValue, '#testingHistoryBody');
          }
          
          // Reset form fields if they exist
          if (testedDevice) testedDevice.value = "";
          if (testResult) testResult.value = "";
          if (modalRound) {
              // Re-populate the dropdown after successful submission
              setTimeout(() => {
                  this.populateModalRounds();
              }, 100);
          }
          if (commentsText) commentsText.value = "";
          
          // Show success message
          if (isRecordPage) {
              alert("Record added successfully!");
          } else {
              alert("Record added successfully!");
          }
          
      } catch (error) {
          console.error("Submission Error:", error);
          alert(`An error occurred: ${error.message}`);
      } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Add New Record';
      }
  }

  fetchTestingHistory(csValue, tableSelector) {
      if (!csValue) return;
      const tbody = document.querySelector(tableSelector);
      if (!tbody) {
          console.error("Table body not found for selector:", tableSelector);
          return;
      }

      tbody.innerHTML = `<tr><td colspan="5" class="text-center p-3">Loading history...</td></tr>`;
      const formData = new FormData();
      formData.append('menu_id', parseInt(csValue.substring(0, 1)));
      formData.append('clickstream_id', parseInt(csValue.substring(1, 3)));
      formData.append('node_id', parseInt(csValue));

      fetch('https://zdotapps.com/carelon_issueTracker/clickstream/backend/getTestingDetails.php', {
        method: 'POST',
        body: formData
      })
      .then(response => response.json())
      .then(responseData => {
          this.populateHistoryTable(responseData.data || [], tableSelector);
      })
      .catch(error => {
          console.error('Error fetching testing history:', error);
          tbody.innerHTML = `<tr><td colspan="5" class="text-center text-danger p-3">Error loading data.</td></tr>`;
      });
  }
    
  populateHistoryTable(data, tableSelector) {
      const tbody = document.querySelector(tableSelector);
      if (!tbody) return;

      tbody.innerHTML = '';

      if (data && data.length > 0) {
          data.forEach(record => {
              const row = document.createElement('tr');
              const resultBadge = `<span class="badge ${this.getStatusBadgeClass(record.status)}">${record.status || 'N/A'}</span>`;
              row.innerHTML = `
                  <td>${record.device || 'N/A'}</td> 
                  <td>${record.createdDate || ''}</td>
                  <td>${record.user_id || ''}</td>
                  <td>${resultBadge}</td>
                  <td>${record.Round || record.round_id || ''}</td>
                  <td>${record.remarks || ''}</td>`;
              tbody.appendChild(row);
          });
      } else {
          tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted p-3">No testing history found.</td></tr>`;
      }
  }

  getStatusBadgeClass(status) {
      switch(status?.toLowerCase()) {
          case 'pass': return 'bg-success';
          case 'fail': return 'bg-danger';
          case 'to be tested': return 'bg-warning text-dark';
          default: return 'bg-secondary';
      }
  }

    // ===== START: MODIFIED DASHBOARD MODAL SECTION =====

  /**
   * Opens the dashboard details modal.
   * If status is 'All', it shows filter tabs. Otherwise, it hides them.
// Inside class ClickstreamApp { ... }

/**
 * Opens the dashboard details modal.
 * If status is 'All', it shows filter tabs. Otherwise, it hides them.
 * @param {string} device - The device name (e.g., 'iOS').
 * @param {string} status - The trigger status ('All', 'Pass', 'Fail', 'To be Tested').
 */
   openDashboardModal(device, status) {
        console.log(`Opening modal for device: ${device} with status: ${status}`);

        // Check if this is dashboard modal
        const isDashboardModal = document.getElementById('dashboardDetailsModal') !== null;

        if (!this.dashboardModalData) this.dashboardModalData = {}; // ✅ Ensure object exists
        this.dashboardModalData.currentDevice = device || 'Default Device';

        const modalTitle = document.getElementById('dashboardDetailsModalLabel');
        const tableBody = document.getElementById('detailsTableBody');
        const filterContainer = document.getElementById('modal-filter-container');

        if (modalTitle) {
            modalTitle.textContent = `${device || 'Device'} Test Results`;
        }

        if (tableBody) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center">
                        <div class="spinner-border" role="status">
                            <span class="visually-hidden">Loading...</span>
                        </div>
                    </td>
                </tr>
            `;
        }

        // ✅ Fixed round display for dashboard modal (non-editable)
        const modalRoundDisplay = document.getElementById('modalRound');
        if (modalRoundDisplay) {
            // Get the current dashboard round and display it as fixed text
            const fixedRound = this.currentDashboardRound || '1';
            // Convert dropdown to disabled select showing current round
            modalRoundDisplay.innerHTML = `<option value="${fixedRound}" selected>Round ${fixedRound}</option>`;
            modalRoundDisplay.disabled = true;
            modalRoundDisplay.style.pointerEvents = 'none';
            modalRoundDisplay.style.backgroundColor = '#f8f9fa';
            
            // Load data for the fixed round
            this.loadModalTableData(device, status, String(fixedRound));
        }

        if (filterContainer) {
            if (status === 'All') {
                filterContainer.style.display = 'block';
                document.querySelectorAll('#modal-filter-container a').forEach(btn => btn.classList.remove('active'));
                document.getElementById('filterPass')?.classList.add('active');
                this.fetchDashboardData(device, 'Pass');
                this.setupDashboardFilterButtons();
            } else {
                filterContainer.style.display = 'none';
                this.fetchDashboardData(device, status);
            }
        }

        // ✅ Find modal by ID and open
        let modalElement = document.getElementById('dashboardDetailsModal') || document.getElementById('detailsModal');
        if (modalElement) {
            const modal = new bootstrap.Modal(modalElement);
            modal.show();
        } else {
            console.error('Modal element not found: #dashboardDetailsModal or #detailsModal');
        }

        // Wire modal CSV download
        const dlBtn = document.getElementById('downloadModalCsvBtn');
        if (dlBtn && !dlBtn._has_listener) {
            dlBtn._has_listener = true;
            dlBtn.addEventListener('click', () => this.downloadModalCsv());
        }
    }

    loadModalTableData(device, status, round) {
        console.log(`Loading modal table for device=${device}, status=${status}, round=${round}`);
        const tableBody = document.getElementById('detailsTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    <div class="spinner-border" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                </td>
            </tr>
        `;

        // Reuse get_status_data.php (POST) which supports CORS and filtering
        this.fetchDashboardData(device, status, round);
    }

    /**
     * Fetches dashboard data from the API for a specific device and status.
     * @param {string} device - The device name.
     * @param {string} status - The specific status to fetch ('Pass', 'Fail', or 'To be Tested').
     *
   */
  fetchDashboardData(device, status, roundOverride) {
      const formData = new FormData();
      const modalRoundSelect = document.getElementById('modalRound');
      const roundVal = roundOverride || (modalRoundSelect && modalRoundSelect.value ? modalRoundSelect.value : (this.currentDashboardRound || ''));
      const menuId = this.currentDashboardMenuId || '';

      formData.append('device', device);
      formData.append('status', status);
      if (roundVal) {
          formData.append('round_id', roundVal); // Using correct field name
      }
      if (menuId) {
          formData.append('menu_id', menuId);
          formData.append('menuid', menuId);
          formData.append('menuId', menuId);
          formData.append('menu', menuId);
      }

            fetch('https://zdotapps.com/carelon_issueTracker/clickstream/backend/get_status_data.php', {
          method: 'POST',
          body: formData
      })
          .then(response => response.json())
          .then(data => {
              if (data.success && Array.isArray(data.data)) {
                  let rows = data.data;
                  const activeMenu = this.currentDashboardMenuId || '';
                  if (activeMenu) {
                      rows = rows.filter(item => {
                          const m = item.menu_id != null ? String(item.menu_id) : '';
                          const node = item.node_id != null ? String(item.node_id) : '';
                          return m === String(activeMenu) || node.startsWith(String(activeMenu));
                      });
                  }
                  this.currentModalData = rows;
                  this.displayDashboardResults(rows);
              } else {
                  this.currentModalData = [];
                  this.displayDashboardResults([]); // Display empty state if no data
              }
          })
      .catch(error => {
          console.error('Dashboard API Error:', error);
          document.getElementById('detailsTableBody').innerHTML = `
              <tr>
                  <td colspan="6" class="text-center text-danger">
                      <i class="fas fa-exclamation-triangle"></i> Error loading data.
                  </td>
              </tr>
          `;
      });
  }

  /**
   * Populates the modal's table with the fetched results.
   * @param {Array} results - The array of data objects from the API.
   */
  displayDashboardResults(results) {
      const tableBody = document.getElementById('detailsTableBody');
      
      if (results.length === 0) {
          tableBody.innerHTML = `
              <tr>
                  <td colspan="6" class="text-center text-muted p-3">
                      No data found for the selected criteria.
                  </td>
              </tr>
          `;
          return;
      }
      
      let tableHTML = '';
      results.forEach(item => {
          let badgeClass = '';
          switch(item.status) {
              case 'Pass': badgeClass = 'bg-success'; break;
              case 'Fail': badgeClass = 'bg-danger'; break;
              case 'To be Tested': badgeClass = 'bg-warning text-dark'; break;
              default: badgeClass = 'bg-secondary';
          }
          const statusBadge = `<span class="badge ${badgeClass} badge-status">${item.status}</span>`;
          const createdDate = new Date(item.createdDate).toLocaleString('en-US');
          const remarks = item.remarks || '-'; 
          
          tableHTML += `
              <tr>
                  <td>${item.menu_id}</td>
                  <td>${item.clickstream_id}</td>
                  <td>${item.node_id}</td>
                  <td>${statusBadge}</td>
                  <td title="${item.remarks || ''}">${remarks}</td>
                  <td>${createdDate}</td>
              </tr>
          `;
      });
      
      tableBody.innerHTML = tableHTML;
  }

  /**
   * Sets up click event listeners for the 'Pass' and 'Fail' filter buttons in the modal.
   * This is only called when the 'Total Tested' stat is clicked.
   */
  setupDashboardFilterButtons() {
    const filterButtons = ['filterPass', 'filterFail', 'filterYetToTest'];

    filterButtons.forEach(buttonId => {
        const button = document.getElementById(buttonId);
        if (button && !button.hasEventListener) {
            button.hasEventListener = true;
            button.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('#modal-filter-container a').forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const device = this.dashboardModalData.currentDevice;
                let statusToFetch = 'Pass';
                if (buttonId === 'filterFail') statusToFetch = 'Fail';
                if (buttonId === 'filterYetToTest') statusToFetch = 'To be Tested';

                this.fetchDashboardData(device, statusToFetch);
            });
        }
    });
}

// Export current modal table as CSV
downloadModalCsv() {
    const data = this.currentModalData || [];
    if (!data.length) {
        alert('No data to download.');
        return;
    }
    const header = ['Menu ID','Click Stream ID','Node ID','Status','Comments','Created Date'];
    const rows = data.map(item => [
        item.menu_id ?? '',
        item.clickstream_id ?? '',
        item.node_id ?? '',
        item.status ?? '',
        item.remarks ?? '',
        item.createdDate ? new Date(item.createdDate).toLocaleString('en-US') : ''
    ]);

    const csv = [header, ...rows].map(r => r.map(v => {
        const s = String(v);
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g,'""') + '"' : s;
    }).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'modal_results.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
  // ===== END: MODIFIED DASHBOARD MODAL SECTION =====

}

document.addEventListener("DOMContentLoaded", () => {
  window.app = new ClickstreamApp();
});

if (typeof module !== "undefined" && module.exports) {
  module.exports = ClickstreamApp;
}