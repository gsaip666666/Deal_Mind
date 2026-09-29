// DealMind — Main Application Controller
const App = {
  currentView: 'dashboard',
  currentParams: {},

init() {
  let user = null;

  try {
    const storedUser = localStorage.getItem('dealmind_user');

    if (storedUser) {
      user = JSON.parse(storedUser);
    }
  } catch (e) {
    console.error('Error reading saved user:', e);
    localStorage.removeItem('dealmind_user');
  }

  if (user && user.id) {
    this.showApp();
  } else {
    this.showLogin();
  }
},

showLogin() {
  let registerMode = false;

  const renderAuthForm = () => {
    document.body.innerHTML = `
      <style>
        @keyframes dmFadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes dmSlideRight {
          from {
            opacity: 0;
            transform: translateX(45px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes dmGlow {
          0%, 100% {
            opacity: .35;
            transform: scale(1);
          }
          50% {
            opacity: .55;
            transform: scale(1.08);
          }
        }

        @keyframes dmPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(37, 99, 235, .25);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(37, 99, 235, 0);
          }
        }

        .dm-login-left {
          animation: dmFadeUp .7s ease-out both;
        }

        .dm-logo {
          animation: dmFadeUp .6s ease-out both;
        }

        .dm-headline {
          animation: dmFadeUp .7s .12s ease-out both;
        }

        .dm-description {
          animation: dmFadeUp .7s .22s ease-out both;
        }

        .dm-feature {
          opacity: 0;
          animation: dmFadeUp .55s ease-out forwards;
        }

        .dm-feature:nth-child(1) {
          animation-delay: .32s;
        }

        .dm-feature:nth-child(2) {
          animation-delay: .43s;
        }

        .dm-feature:nth-child(3) {
          animation-delay: .54s;
        }

        .dm-login-panel {
          animation: dmSlideRight .7s .05s ease-out both;
        }

        .dm-glow {
          position: absolute;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          background: rgba(37, 99, 235, .13);
          filter: blur(80px);
          right: 42%;
          top: 18%;
          animation: dmGlow 5s ease-in-out infinite;
          pointer-events: none;
        }

        .dm-auth-input {
          transition:
            border-color .2s ease,
            box-shadow .2s ease,
            transform .2s ease;
        }

        .dm-auth-input:focus {
          outline: none;
          border-color: #2563eb !important;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, .10);
          transform: translateY(-1px);
        }

        .dm-auth-button {
          transition:
            transform .2s ease,
            box-shadow .2s ease;
        }

        .dm-auth-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(37, 99, 235, .25);
        }

        .dm-auth-button:active {
          transform: translateY(0);
        }

        .dm-logo-icon {
          animation: dmPulse 3s 1s ease-in-out infinite;
        }

        .dm-link {
          transition: color .2s ease;
        }

        .dm-link:hover {
          color: #1d4ed8 !important;
        }
      </style>

      <div style="
        min-height: 100vh;
        display: flex;
        background: #111827;
        position: relative;
        overflow: hidden;
      ">

        <div class="dm-glow"></div>

        <!-- LEFT SIDE -->
        <div
          class="dm-login-left"
          style="
            width: 68%;
            padding: 70px 8%;
            color: white;
            display: flex;
            flex-direction: column;
            justify-content: center;
            position: relative;
            z-index: 1;
          "
        >

          <!-- Logo -->
          <div
            class="dm-logo"
            style="
              display: flex;
              align-items: center;
              gap: 16px;
              margin-bottom: 50px;
            "
          >

            <div
              class="dm-logo-icon"
              style="
                width: 54px;
                height: 54px;
                background: #2563eb;
                border-radius: 14px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 28px;
              "
            >
              ◔
            </div>

            <div>
              <div style="
                font-size: 30px;
                font-weight: 700;
              ">
                DealMind
              </div>

              <div style="
                color: #93c5fd;
                font-size: 14px;
              ">
                Self-Learning Deal Intelligence Agent
              </div>
            </div>

          </div>


          <!-- Headline -->
          <h1
            class="dm-headline"
            style="
              font-size: 42px;
              line-height: 1.15;
              max-width: 500px;
              margin: 0 0 20px;
            "
          >
            Your deals have<br>
            a memory.
          </h1>


          <!-- Description -->
          <p
            class="dm-description"
            style="
              color: #93a4c3;
              font-size: 18px;
              line-height: 1.6;
              max-width: 600px;
              margin-bottom: 30px;
            "
          >
            Remember every interaction. Learn from every outcome.<br>
            Win the next conversation with context.
          </p>


          <!-- Features -->
          <div style="
            display: flex;
            flex-direction: column;
            gap: 18px;
          ">

            <div
              class="dm-feature"
              style="
                display: flex;
                align-items: center;
                gap: 12px;
              "
            >
              <div style="
                width: 30px;
                height: 30px;
                border-radius: 8px;
                background: rgba(37,99,235,.25);
                color: #60a5fa;
                display: flex;
                align-items: center;
                justify-content: center;
              ">
                ✓
              </div>

              <span>
                AI-powered meeting preparation using persistent deal memory
              </span>
            </div>


            <div
              class="dm-feature"
              style="
                display: flex;
                align-items: center;
                gap: 12px;
              "
            >
              <div style="
                width: 30px;
                height: 30px;
                border-radius: 8px;
                background: rgba(16,185,129,.2);
                color: #34d399;
                display: flex;
                align-items: center;
                justify-content: center;
              ">
                ✓
              </div>

              <span>
                Learn from deal outcomes — improve future strategy recommendations
              </span>
            </div>


            <div
              class="dm-feature"
              style="
                display: flex;
                align-items: center;
                gap: 12px;
              "
            >
              <div style="
                width: 30px;
                height: 30px;
                border-radius: 8px;
                background: rgba(245,158,11,.2);
                color: #fbbf24;
                display: flex;
                align-items: center;
                justify-content: center;
              ">
                ✓
              </div>

              <span>
                Objection tracking, competitor intelligence, risk analysis
              </span>
            </div>

          </div>
        </div>


        <!-- RIGHT AUTH PANEL -->
        <div
          class="dm-login-panel"
          style="
            width: 32%;
            background: white;
            border-radius: 32px 0 0 32px;
            padding: 70px 5%;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            z-index: 2;
          "
        >

          <div style="
            width: 100%;
            max-width: 400px;
          ">

            <h2 style="
              font-size: 28px;
              margin-bottom: 12px;
              color: #111827;
            ">
              ${registerMode ? 'Create your account' : 'Welcome back'}
            </h2>

            <p style="
              color: #64748b;
              margin-bottom: 38px;
            ">
              ${
                registerMode
                  ? 'Create your DealMind workspace'
                  : 'Sign in to your DealMind workspace'
              }
            </p>


            ${
              registerMode
                ? `

                  <!-- NAME -->
                  <div style="margin-bottom: 20px;">
                    <label style="
                      display: block;
                      margin-bottom: 8px;
                      font-weight: 600;
                      color: #1e293b;
                    ">
                      Full name
                    </label>

                    <input
                      id="register-name"
                      class="dm-auth-input"
                      type="text"
                      placeholder="Your name"
                      style="
                        width: 100%;
                        box-sizing: border-box;
                        padding: 14px;
                        border: 1px solid #dbe3ef;
                        border-radius: 10px;
                        font-size: 14px;
                      "
                    >
                  </div>


                  <!-- EMAIL -->
                  <div style="margin-bottom: 20px;">
                    <label style="
                      display: block;
                      margin-bottom: 8px;
                      font-weight: 600;
                      color: #1e293b;
                    ">
                      Email
                    </label>

                    <input
                      id="register-email"
                      class="dm-auth-input"
                      type="email"
                      placeholder="you@company.com"
                      style="
                        width: 100%;
                        box-sizing: border-box;
                        padding: 14px;
                        border: 1px solid #dbe3ef;
                        border-radius: 10px;
                        font-size: 14px;
                      "
                    >
                  </div>


                  <!-- PASSWORD -->
                  <div style="margin-bottom: 20px;">
                    <label style="
                      display: block;
                      margin-bottom: 8px;
                      font-weight: 600;
                      color: #1e293b;
                    ">
                      Password
                    </label>

                    <input
                      id="register-password"
                      class="dm-auth-input"
                      type="password"
                      placeholder="Minimum 6 characters"
                      style="
                        width: 100%;
                        box-sizing: border-box;
                        padding: 14px;
                        border: 1px solid #dbe3ef;
                        border-radius: 10px;
                        font-size: 14px;
                      "
                    >
                  </div>


                  <!-- ROLE -->
                  <div style="margin-bottom: 25px;">
                    <label style="
                      display: block;
                      margin-bottom: 8px;
                      font-weight: 600;
                      color: #1e293b;
                    ">
                      Role
                    </label>

                    <select
                      id="register-role"
                      class="dm-auth-input"
                      style="
                        width: 100%;
                        box-sizing: border-box;
                        padding: 14px;
                        border: 1px solid #dbe3ef;
                        border-radius: 10px;
                        font-size: 14px;
                        background: white;
                        color: #1e293b;
                      "
                    >
                      <option value="Account Executive">
                        Account Executive
                      </option>

                      <option value="Sales Representative">
                        Sales Representative
                      </option>

                      <option value="Sales Manager">
                        Sales Manager
                      </option>

                      <option value="Sales Director">
                        Sales Director
                      </option>
                    </select>
                  </div>


                  <button
                    class="dm-auth-button"
                    onclick="App.handleRegister()"
                    style="
                      width: 100%;
                      padding: 14px;
                      border: none;
                      border-radius: 10px;
                      background: #2563eb;
                      color: white;
                      font-size: 15px;
                      font-weight: 600;
                      cursor: pointer;
                    "
                  >
                    Create Account
                  </button>


                  <div style="
                    text-align: center;
                    margin-top: 22px;
                    color: #64748b;
                    font-size: 14px;
                  ">
                    Already have an account?

                    <a
                      class="dm-link"
                      href="javascript:void(0)"
                      onclick="App.showLoginRegisterMode(false)"
                      style="
                        color: #2563eb;
                        font-weight: 600;
                        text-decoration: none;
                      "
                    >
                      Sign in
                    </a>
                  </div>

                `
                : `

                  <!-- EMAIL -->
                  <div style="margin-bottom: 20px;">
                    <label style="
                      display: block;
                      margin-bottom: 8px;
                      font-weight: 600;
                      color: #1e293b;
                    ">
                      Email
                    </label>

                    <input
                      id="login-email"
                      class="dm-auth-input"
                      type="email"
                      placeholder="you@company.com"
                      style="
                        width: 100%;
                        box-sizing: border-box;
                        padding: 14px;
                        border: 1px solid #dbe3ef;
                        border-radius: 10px;
                        font-size: 14px;
                      "
                    >
                  </div>


                  <!-- PASSWORD -->
                  <div style="margin-bottom: 25px;">
                    <label style="
                      display: block;
                      margin-bottom: 8px;
                      font-weight: 600;
                      color: #1e293b;
                    ">
                      Password
                    </label>

                    <input
                      id="login-password"
                      class="dm-auth-input"
                      type="password"
                      placeholder="••••••••"
                      style="
                        width: 100%;
                        box-sizing: border-box;
                        padding: 14px;
                        border: 1px solid #dbe3ef;
                        border-radius: 10px;
                        font-size: 14px;
                      "
                    >
                  </div>


                  <button
                    class="dm-auth-button"
                    onclick="App.handleLogin()"
                    style="
                      width: 100%;
                      padding: 14px;
                      border: none;
                      border-radius: 10px;
                      background: #2563eb;
                      color: white;
                      font-size: 15px;
                      font-weight: 600;
                      cursor: pointer;
                    "
                  >
                    Sign In
                  </button>


                  <div style="
                    text-align: center;
                    margin-top: 22px;
                    font-size: 14px;
                  ">
                    <span style="color: #64748b;">
                      Forgot password? ·
                    </span>

                    <a
                      class="dm-link"
                      href="javascript:void(0)"
                      onclick="App.showLoginRegisterMode(true)"
                      style="
                        color: #2563eb;
                        font-weight: 600;
                        text-decoration: none;
                      "
                    >
                      Create account
                    </a>
                  </div>

                `
            }


            <div style="
              margin-top: 45px;
              padding-top: 25px;
              border-top: 1px solid #e5e7eb;
              text-align: center;
              color: #94a3b8;
              font-size: 13px;
            ">
              Powered by
              <strong style="color: #1e3a8a;">
                Hindsight Memory Engine
              </strong>
              +
              <strong style="color: #1e3a8a;">
                Groq AI
              </strong>
            </div>

          </div>
        </div>
      </div>
    `;

    this.showLoginRegisterMode = (mode) => {
      registerMode = mode;
      renderAuthForm();
    };
  };

  renderAuthForm();
},
async handleLogin() {
  const emailElement = document.getElementById('login-email');
  const passwordElement = document.getElementById('login-password');

  const email = emailElement ? emailElement.value.trim() : '';
  const password = passwordElement ? passwordElement.value : '';

  if (!email || !password) {
    this.showToast('Please enter email and password.', 'error');
    return;
  }

  try {
    const res = await DealMindAPI.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: email,
        password: password
      })
    });

    if (!res || !res.user) {
      throw new Error('Invalid login response.');
    }

    localStorage.setItem(
      'dealmind_user',
      JSON.stringify(res.user)
    );

    if (res.token) {
      localStorage.setItem('dealmind_token', res.token);
    }

    this.showApp();

  } catch (e) {
    console.error('Login failed:', e);

    localStorage.removeItem('dealmind_user');
    localStorage.removeItem('dealmind_token');

    this.showToast(
      e.message || 'Invalid email or password.',
      'error'
    );
  }
},
async handleRegister() {
  const nameElement = document.getElementById('register-name');
  const emailElement = document.getElementById('register-email');
  const passwordElement = document.getElementById('register-password');
  const roleElement = document.getElementById('register-role');

  const name = nameElement ? nameElement.value.trim() : '';
  const email = emailElement ? emailElement.value.trim() : '';
  const password = passwordElement ? passwordElement.value : '';
  const role = roleElement ? roleElement.value : 'Account Executive';

  if (!name || !email || !password) {
    this.showToast('Please fill in all fields.', 'error');
    return;
  }

  if (password.length < 6) {
    this.showToast(
      'Password must be at least 6 characters.',
      'error'
    );
    return;
  }

  try {
    const res = await DealMindAPI.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name,
        email,
        password,
        role
      })
    });

    if (!res || !res.user) {
      throw new Error('Invalid registration response.');
    }

    localStorage.setItem(
      'dealmind_user',
      JSON.stringify(res.user)
    );

    if (res.token) {
      localStorage.setItem(
        'dealmind_token',
        res.token
      );
    }

    this.showApp();

  } catch (e) {
    console.error('Registration failed:', e);

    this.showToast(
      e.message || 'Could not create account.',
      'error'
    );
  }
},

showApp() {
  document.body.innerHTML = `
    <div id="app-container">
      <!-- LEFT SIDEBAR -->
      <nav class="sidebar">
        <div class="sidebar-logo">
          <div class="brand-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
              <path d="M12 2a10 10 0 0 1 10 10"/>
              <path d="M12 12l8.5-5"/>
            </svg>
          </div>

          <div class="brand-text">
            <h1>DealMind</h1>
            <p>Deal Intelligence Agent</p>
          </div>
        </div>

        <div class="sidebar-nav">
          <div class="nav-section-label">Main</div>

          <div class="nav-item active" data-view="dashboard" onclick="App.navigateTo('dashboard')">
            <i data-lucide="layout-dashboard"></i> Dashboard
          </div>

          <div class="nav-item" data-view="deals" onclick="App.navigateTo('deals')">
            <i data-lucide="briefcase"></i> Deals <span class="badge">30</span>
          </div>

          <div class="nav-item" data-view="accounts" onclick="App.navigateTo('accounts')">
            <i data-lucide="building-2"></i> Accounts
          </div>

          <div class="nav-item" data-view="contacts" onclick="App.navigateTo('contacts')">
            <i data-lucide="users"></i> Contacts
          </div>

          <div class="nav-item" data-view="meetings" onclick="App.navigateTo('meetings')">
            <i data-lucide="calendar"></i> Meetings
          </div>

          <div class="nav-section-label">Intelligence</div>

          <div class="nav-item" data-view="objections" onclick="App.navigateTo('objections')">
            <i data-lucide="alert-circle"></i> Objections
          </div>

          <div class="nav-item" data-view="competitors" onclick="App.navigateTo('competitors')">
            <i data-lucide="shield"></i> Competitors
          </div>

          <div class="nav-item" data-view="insights" onclick="App.navigateTo('insights')">
            <i data-lucide="brain-circuit"></i> Insights
          </div>

          <div class="nav-item" data-view="memory" onclick="App.navigateTo('memory')">
            <i data-lucide="database"></i> Memory <span class="badge">200+</span>
          </div>

          <div class="nav-section-label">AI</div>

          <div class="nav-item" data-view="assistant" onclick="App.navigateTo('assistant')">
            <i data-lucide="message-square"></i> AI Assistant
          </div>

          <div class="nav-item" data-view="demo" onclick="App.navigateTo('demo')">
            <i data-lucide="sparkles"></i> Hindsight Demo
          </div>

          <div class="nav-section-label">System</div>

          <div class="nav-item" data-view="settings" onclick="App.navigateTo('settings')">
            <i data-lucide="settings"></i> Settings
          </div>
        </div>

        <div class="sidebar-footer">
          <div class="memory-status-widget">
            <div class="title">
              <div class="status-pill"></div>
              Hindsight Memory Engine
            </div>
            <div class="desc">200+ memories retained · Active</div>
          </div>
        </div>
      </nav>

      <!-- MAIN CONTENT -->
      <div class="main-wrapper">

        <!-- TOP BAR -->
        <header class="topbar">

          <div class="topbar-left">
            <div class="global-search">
              <i data-lucide="search"></i>
              <input
                type="text"
                placeholder="Search deals, accounts, memories..."
                onkeyup="if(event.key==='Enter') App.globalSearch(this.value)"
              />
            </div>
          </div>

          <div class="topbar-right">

            <button
              class="btn btn-outline"
              style="padding: 8px; position: relative;"
              title="Notifications"
              onclick="App.openNotificationsModal()"
            >
              <i data-lucide="bell"></i>

              <span
                style="position:absolute; top:4px; right:4px; width:8px; height:8px; background:var(--color-red); border-radius:50%;"
              ></span>
            </button>

            <div
              id="hindsight-status-indicator"
              class="hindsight-status-btn status-offline"
              onclick="App.showHindsightStatus()"
              title="Hindsight Memory Engine Status"
            >
              <span class="status-dot dot-gray" id="hindsight-dot"></span>
              <span id="hindsight-status-text">Hindsight</span>
            </div>

            <button class="btn btn-primary" onclick="App.openAddNoteModal()">
              <i data-lucide="plus"></i> Add
            </button>

            <!-- DYNAMIC LOGGED-IN USER -->
            <div class="user-profile" onclick="App.logout()">
              <div class="avatar" id="current-user-avatar">U</div>

              <div style="font-size: 13px;">
                <div id="current-user-name" style="font-weight: 600;">
                  User
                </div>

                <div
                  id="current-user-role"
                  style="font-size: 11px; color: var(--text-muted);"
                >
                  Account Executive
                </div>
              </div>
            </div>

          </div>
        </header>

        <!-- CONTENT AREA -->
        <main class="content-area" id="main-content">
          <div style="text-align: center; padding: 60px; color: var(--text-muted);">
            Loading DealMind workspace...
          </div>
        </main>

      </div>
    </div>

    <!-- MODAL OVERLAY -->
    <div
      class="modal-overlay"
      id="modal-overlay"
      onclick="if(event.target===this) App.closeModal()"
    >
      <div id="modal-content"></div>
    </div>
  `;

  // Create Lucide icons
  if (window.lucide && typeof lucide.createIcons === 'function') {
    lucide.createIcons();
  }

  // Load the currently logged-in user
  let currentUser = {};

  try {
    currentUser = JSON.parse(
      localStorage.getItem('dealmind_user') || '{}'
    );
  } catch (e) {
    console.error('Could not read logged-in user:', e);
  }

  const userName = currentUser.name || 'User';
  const userRole = currentUser.role || 'Account Executive';

  // Generate initials
  const initials = userName
    .split(' ')
    .filter(Boolean)
    .map(part => part[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  // Update user information in top bar
  const avatar = document.getElementById('current-user-avatar');
  const nameElement = document.getElementById('current-user-name');
  const roleElement = document.getElementById('current-user-role');

  if (avatar) {
    avatar.textContent = initials || 'U';
  }

  if (nameElement) {
    nameElement.textContent = userName;
  }

  if (roleElement) {
    roleElement.textContent = userRole;
  }

  // Load dashboard
  this.navigateTo('dashboard');

  // Start Hindsight status polling
  this.pollHindsightStatus();

  this._hindsightPoll = setInterval(
    () => this.pollHindsightStatus(),
    30000
  );
},

  async pollHindsightStatus() {
    try {
      const status = await DealMindAPI.getHindsightStatus();
      const indicator = document.getElementById('hindsight-status-indicator');
      const dot = document.getElementById('hindsight-dot');
      const text = document.getElementById('hindsight-status-text');
      if (!indicator) return;
      if (status.is_connected) {
        indicator.className = 'hindsight-status-btn status-connected';
        dot.className = 'status-dot dot-green';
        text.textContent = `● Hindsight (${status.memories_count || 0})`;
      } else {
        indicator.className = 'hindsight-status-btn status-offline';
        dot.className = 'status-dot dot-gray';
        text.textContent = `○ Hindsight Offline`;
      }
    } catch (e) {
      // Silently keep offline state
    }
  },

  async showHindsightStatus() {
    try {
      const status = await DealMindAPI.getHindsightStatus();
      const connectedHtml = status.is_connected
        ? `<span style="color:#059669; font-weight:700;">● CONNECTED</span>`
        : `<span style="color:#94a3b8; font-weight:700;">○ OFFLINE</span>`;
      this.openModal(`
        <div style="padding: 28px; max-width: 420px;">
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 20px;">
            <i data-lucide="database" style="color:#2563eb; width:22px; height:22px;"></i>
            <h2 style="font-size:18px; font-weight:800; color:var(--text-main);">Hindsight Memory Engine</h2>
          </div>
          <div style="display: flex; flex-direction: column; gap: 14px; font-size: 13.5px;">
            <div style="display: flex; justify-content: space-between; padding: 12px 16px; background: #f8fafc; border-radius: 8px;">
              <span style="color: var(--text-muted); font-weight: 600;">Service Status</span>
              ${connectedHtml}
            </div>
            <div style="display: flex; justify-content: space-between; padding: 12px 16px; background: #f8fafc; border-radius: 8px;">
              <span style="color: var(--text-muted); font-weight: 600;">Memory Service</span>
              <span>${status.is_connected ? 'Connected' : 'Local Database Only'}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 12px 16px; background: #f8fafc; border-radius: 8px;">
              <span style="color: var(--text-muted); font-weight: 600;">Last Memory</span>
              <span>${status.last_memory_time || 'N/A'}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 12px 16px; background: #eff6ff; border-radius: 8px; border: 1px solid #bfdbfe;">
              <span style="color: #1d4ed8; font-weight: 700;">Memories Available</span>
              <span style="color: #1d4ed8; font-weight: 800;">${(status.memories_count || 0).toLocaleString()}</span>
            </div>
            ${!status.is_connected && status.has_api_key ? `<div style="padding: 12px 16px; background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; font-size: 12px; color: #92400e;">⚠ Hindsight API key is configured but service is unreachable. Using local memory store.</div>` : ''}
            ${!status.has_api_key ? `<div style="padding: 12px 16px; background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; font-size: 12px; color: var(--text-muted);">Configure HINDSIGHT_API_KEY in .env to enable cloud memory.</div>` : ''}
          </div>
          <button class="btn btn-primary" style="width: 100%; margin-top: 20px;" onclick="App.closeModal()">Close</button>
        </div>
      `);
    } catch (e) {
      this.showToast('Could not fetch Hindsight status', 'error');
    }
  },

  // Persistent notification store (survives modal close/reopen)
 _notifications: [
  {
    id: 'n1',
    bg: '#fef2f2',
    border: '#fecaca',
    titleColor: '#991b1b',
    textColor: '#7f1d1d',
    title: '🚨 Deal Risk Warning: Acme Corporation',
    body: 'Pricing objection raised twice by CFO (Sarah). Competitor X under active evaluation.',
    time: '10m ago',
    action: 'Prepare Meeting',
    actionFn: "App.dismissNotification('n1'); App.closeModal(); App.openPrepareMeetingModal(1);"
  },
  {
    id: 'n2',
    bg: '#fffbeb',
    border: '#fde68a',
    titleColor: '#92400e',
    textColor: '#78350f',
    title: '⏰ Commitment Due Soon',
    body: 'Deliver comprehensive security compliance packet to Acme engineering team by Friday.',
    time: '1h ago',
    action: 'Review Deal',
    actionFn: "App.dismissNotification('n2'); App.closeModal(); App.navigateTo('deals', {dealId: 1});"
  },
  {
    id: 'n3',
    bg: '#ecfdf5',
    border: '#a7f3d0',
    titleColor: '#065f46',
    textColor: '#14532d',
    title: '🧠 Hindsight Lesson Retained',
    body: 'New win strategy learned: ROI-based value justification for enterprise pricing objections.',
    time: '2h ago',
    action: 'View Memory',
    actionFn: "App.dismissNotification('n3'); App.closeModal(); App.navigateTo('memory');"
  },
],

  dismissNotification(id) {
    this._notifications = this._notifications.filter(n => n.id !== id);
    // Update bell badge
    const bellBadge = document.querySelector('.topbar-right .btn-outline span');
    if (bellBadge) {
      if (this._notifications.length === 0) bellBadge.style.display = 'none';
    }
    // Re-render the notification list inside the open modal
    const list = document.getElementById('notif-list');
    if (list) this._renderNotifList(list);
    // Update count badge
    const countBadge = document.getElementById('notif-count-badge');
    if (countBadge) {
      countBadge.textContent = this._notifications.length > 0 ? `${this._notifications.length} New` : 'All Read';
      countBadge.style.background = this._notifications.length > 0 ? '#fef2f2' : '#f0fdf4';
      countBadge.style.color = this._notifications.length > 0 ? '#ef4444' : '#059669';
    }
  },

  _renderNotifList(container) {
    if (this._notifications.length === 0) {
      container.innerHTML = `
        <div style="padding: 32px; text-align: center; color: var(--text-muted);">
          <div style="font-size: 32px; margin-bottom: 8px;">✅</div>
          <div style="font-size: 14px; font-weight: 600;">All caught up!</div>
          <div style="font-size: 12px; margin-top: 4px;">No new notifications.</div>
        </div>`;
      return;
    }
    container.innerHTML = this._notifications.map(n => `
      <div style="padding:14px; background:${n.bg}; border:1px solid ${n.border}; border-radius:8px; display:flex; flex-direction:column; gap:4px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:13.5px; color:${n.titleColor};">${n.title}</strong>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:11px; color:${n.titleColor};">${n.time}</span>
            <button onclick="App.dismissNotification('${n.id}')" style="border:none; background:none; cursor:pointer; font-size:16px; color:${n.titleColor}; line-height:1; padding:0;" title="Dismiss">&times;</button>
          </div>
        </div>
        <p style="font-size:12.5px; color:${n.textColor}; margin:0;">${n.body}</p>
        <div style="margin-top:6px;">
          <button class="btn btn-outline" style="font-size:11px; padding:3px 8px; color:${n.titleColor}; border-color:${n.border};" onclick="${n.actionFn}">${n.action}</button>
        </div>
      </div>
    `).join('');
  },

  openNotificationsModal() {
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'padding:28px; max-width:480px;';
    wrapper.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:20px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <i data-lucide="bell" style="color:#2563eb; width:22px; height:22px;"></i>
          <h2 style="font-size:18px; font-weight:800; color:var(--text-main);">Notifications</h2>
        </div>
        <span id="notif-count-badge" class="badge" style="background:${this._notifications.length > 0 ? '#fef2f2' : '#f0fdf4'}; color:${this._notifications.length > 0 ? '#ef4444' : '#059669'}; font-weight:700;">${this._notifications.length > 0 ? this._notifications.length + ' New' : 'All Read'}</span>
      </div>
      <div id="notif-list" style="display:flex; flex-direction:column; gap:12px;"></div>
      <button class="btn btn-primary" style="width:100%; margin-top:20px;" onclick="App.closeModal()">Close</button>
    `;

    const overlay = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    if (!overlay || !content) return;
    content.innerHTML = '';
    content.appendChild(wrapper);
    overlay.classList.add('active');

    this._renderNotifList(wrapper.querySelector('#notif-list'));
    if (window.lucide) lucide.createIcons();
  },

  async navigateTo(view, params = {}) {
    this.currentView = view;
    this.currentParams = params;

    // Update sidebar active state
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const activeNav = document.querySelector(`.nav-item[data-view="${view}"]`);
    if (activeNav) activeNav.classList.add('active');

    const contentArea = document.getElementById('main-content');
    if (!contentArea) return;

    let html = '';
    try {
      switch (view) {
        case 'dashboard':
          html = await DashboardComponent.render();
          break;
        case 'deals':
          html = await DealsComponent.render(params);
          break;
        case 'accounts':
          html = await AccountsComponent.render();
          break;
        case 'contacts':
          html = await StakeholdersComponent.render();
          break;
        case 'meetings':
          html = await MeetingsComponent.render();
          break;
        case 'objections':
          html = await ObjectionsComponent.render();
          break;
        case 'competitors':
          html = await CompetitorsComponent.render();
          break;
        case 'insights':
          html = await InsightsComponent.render();
          break;
        case 'memory':
          html = await MemoryComponent.render();
          break;
        case 'assistant':
          html = await AssistantComponent.render();
          break;
        case 'demo':
          html = await DemoComponent.render();
          break;
        case 'import':
          html = await ImportComponent.render();
          break;
        case 'settings':
          html = await SettingsComponent.render();
          break;
        default:
          html = '<div>Page not found</div>';
      }
    } catch (e) {
      console.error('Navigation error:', e);
      html = `<div style="padding:40px; text-align:center; color:var(--color-red);">Error loading page. Check backend connectivity.</div>`;
    }

    contentArea.innerHTML = html;
    if (window.lucide && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }

    // Initialize charts if on dashboard
    if (view === 'dashboard') {
      setTimeout(() => {
        if (typeof DashboardComponent.initCharts === 'function') {
          DashboardComponent.initCharts();
        }
      }, 100);
    }
  },

  async openPrepareMeetingModal(dealId) {
    const overlay = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    content.innerHTML = '<div style="background: white; border-radius: 20px; padding: 40px; text-align: center; color: var(--primary); font-weight: 600;">Generating AI Meeting Brief using Hindsight memory...</div>';
    overlay.classList.add('active');

    try {
      const res = await DealMindAPI.prepareMeeting(dealId);
      const brief = res.brief || {};
      brief.deal_id = dealId;
      content.innerHTML = MeetingBriefComponent.renderModalContent(brief);
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    } catch (e) {
      console.error(e);
      content.innerHTML = '<div style="background:white; border-radius:20px; padding:40px; text-align:center; color:var(--color-red);">Failed to generate meeting brief. Check backend.</div>';
    }
  },

  async generateFollowupEmail(dealId) {
    try {
      const res = await DealMindAPI.generateFollowup(dealId);
      const content = document.getElementById('modal-content');
      content.innerHTML = `
        <div class="modal-card">
          <div class="modal-header">
            <h2>Generated Follow-up Email</h2>
            <button class="close-btn" onclick="App.closeModal()">&times;</button>
          </div>
          <div class="modal-body">
            <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 4px;">SUBJECT:</div>
            <div style="font-size: 15px; font-weight: 700; color: var(--text-main); margin-bottom: 16px;">${res.subject}</div>
            
            <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 4px;">BODY:</div>
            <div style="background: #f8fafc; border: 1px solid var(--border); border-radius: var(--radius-md); padding: 18px; font-size: 13.5px; line-height: 1.7; white-space: pre-line;">${res.body}</div>

            <div style="display: flex; gap: 10px; margin-top: 16px; justify-content: flex-end;">
              <button class="btn btn-outline" onclick="navigator.clipboard.writeText(\`${res.body.replace(/`/g, "'")}\`); alert('Copied!')">
                <i data-lucide="copy"></i> Copy
              </button>
              <button class="btn btn-primary" onclick="alert('Saved to deal notes!'); App.closeModal()">
                <i data-lucide="save"></i> Save
              </button>
            </div>
          </div>
        </div>
      `;
      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    } catch (e) {
      alert('Failed to generate follow-up email.');
    }
  },

  openModal(html) {
    const overlay = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    if (!overlay || !content) return;
    content.innerHTML = html;
    overlay.classList.add('active');
    if (window.lucide && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  },

  showCustomModal(html) {
    this.openModal(html);
  },

  closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) overlay.classList.remove('active');
  },

  openAddNoteModal() {
    MeetingsComponent.openExtractModal();
  },

  openAssistantDrawer(query) {
    this.navigateTo('assistant');
    setTimeout(() => {
      const input = document.getElementById('assistant-input');
      if (input && query) {
        input.value = query;
      }
    }, 500);
  },

  globalSearch(query) {
    if (query) {
      this.navigateTo('memory');
      setTimeout(() => {
        const searchInput = document.getElementById('memory-search-input');
        if (searchInput) {
          searchInput.value = query;
          MemoryComponent.handleSearch({ key: 'Enter', target: searchInput });
        }
      }, 500);
    }
  },

  logout() {
    if (confirm('Sign out of DealMind?')) {
      try {
        localStorage.removeItem('dealmind_user');
      } catch (e) {}
      if (this._hindsightPoll) clearInterval(this._hindsightPoll);
      this.showLogin();
    }
  },

  showToast(message, type = 'success') {
    const existing = document.getElementById('dm-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'dm-toast';
    const bg = type === 'success' ? '#059669' : (type === 'error' ? '#dc2626' : '#3b82f6');
    toast.style.cssText = `
      position: fixed; bottom: 24px; right: 24px; z-index: 9999;
      background: ${bg}; color: white; border-radius: 10px;
      padding: 12px 20px; font-size: 13.5px; font-weight: 600;
      box-shadow: 0 8px 24px rgba(0,0,0,0.2);
      animation: fadeIn 0.3s ease; display: flex; align-items: center; gap: 8px;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  },

  async openSimilarDealsModal(dealId) {
    this.openModal(`<div style="padding:40px; text-align:center;"><p style="font-size:14px; color:#64748b;">Searching Hindsight memory for similar deals...</p></div>`);
    try {
      const data = await DealMindAPI.getSimilarDeals(dealId);
      const similar = data.similar_deals || [];
      const reflection = data.reflection || {};
      
      const dealsHtml = similar.length > 0 ? similar.map(d => `
        <div class="similar-deal-card">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-size: 14px; font-weight: 700; color: var(--text-main);">${d.deal_name}</div>
              <div style="font-size: 12px; color: var(--text-muted);">${d.account_name} · ${d.deal_value}</div>
            </div>
            <span style="font-size: 20px; font-weight: 800; color: var(--primary);">${d.similarity_score}</span>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <span class="badge" style="background:#fef2f2; color:#ef4444;">Objection: ${d.primary_objection}</span>
            <span class="badge" style="background:#eff6ff; color:#2563eb;">Strategy: ${d.strategy_used}</span>
            <span class="badge" style="background:${d.outcome==='Won'?'#ecfdf5':'#fef2f2'}; color:${d.outcome==='Won'?'#059669':'#dc2626'};">Outcome: ${d.outcome}</span>
          </div>
          <div style="font-size: 12.5px; color: var(--text-muted); background: #f8fafc; padding: 8px 12px; border-radius: 6px;">
            <strong>Lesson:</strong> ${d.lessons_learned}
          </div>
        </div>
      `).join('') : `<div style="padding:24px; text-align:center; color:var(--text-muted);">No similar historical deals found yet. Record more deal outcomes to build memory.</div>`;

      const reflectionHtml = reflection.has_evidence 
        ? `<div style="padding: 16px; background: linear-gradient(135deg, #eff6ff, #dbeafe); border: 1px solid #3b82f6; border-radius: 8px; font-size: 13px; color: #1e3a8a; line-height: 1.6; margin-top: 16px;">
            <strong>DealMind Reflection:</strong> ${reflection.synthesis}
          </div>`
        : `<div style="padding: 16px; background: #f8fafc; border-radius: 8px; font-size: 13px; color: var(--text-muted); margin-top: 16px;">Not enough historical evidence for cross-deal pattern synthesis yet.</div>`;

      this.openModal(`
        <div style="padding: 28px; max-width: 600px; max-height: 80vh; overflow-y: auto;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
            <div>
              <h2 style="font-size: 18px; font-weight: 800; color: var(--text-main);">Similar Historical Deals</h2>
              <p style="font-size: 12px; color: var(--text-muted); margin-top: 3px;">Matched by objection, stage, size, and deal memory</p>
            </div>
            <span class="badge" style="background:#eff6ff; color:#1d4ed8; font-weight: 700;">${similar.length} matches</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px;">${dealsHtml}</div>
          ${reflectionHtml}
          <div style="display: flex; gap: 10px; margin-top: 20px;">
            <button class="btn btn-flagship" onclick="App.openAssistantDrawer('What can I learn from similar deals to #${dealId}?')">
              <i data-lucide="brain-circuit"></i> Ask DealMind What We Can Learn
            </button>
            <button class="btn btn-outline" onclick="App.closeModal()">Close</button>
          </div>
        </div>
      `);
    } catch (e) {
      this.showToast('Could not load similar deals', 'error');
    }
  },

  async openDealAutopsyModal(dealId) {
    this.openModal(`
      <div style="padding: 28px; max-width: 520px;">
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px;">
          <i data-lucide="trophy" style="color:#2563eb;"></i>
          <h2 style="font-size: 18px; font-weight: 800; color: var(--text-main);">Deal Autopsy</h2>
        </div>
        <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 24px;">Close this deal and retain lessons in persistent Hindsight memory for future recommendations.</p>
        
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div>
            <label style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; display: block; margin-bottom: 6px;">Outcome *</label>
            <select id="autopsy-outcome" style="width:100%; padding: 10px 12px; border: 1px solid var(--border); border-radius: 8px; font-size: 14px; background: white;">
              <option value="Won">Closed Won</option>
              <option value="Lost">Closed Lost</option>
            </select>
          </div>
          <div>
            <label style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; display: block; margin-bottom: 6px;">1. What was the main objection?</label>
            <input id="autopsy-objection" type="text" placeholder="e.g. Pricing — CFO concerned about annual commitment" style="width:100%; padding:10px 12px; border:1px solid var(--border); border-radius:8px; font-size:14px;" value="Pricing" />
          </div>
          <div>
            <label style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; display: block; margin-bottom: 6px;">2. What strategy was used?</label>
            <input id="autopsy-strategy" type="text" placeholder="e.g. ROI-based value justification" style="width:100%; padding:10px 12px; border:1px solid var(--border); border-radius:8px; font-size:14px;" value="ROI justification" />
          </div>
          <div>
            <label style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; display: block; margin-bottom: 6px;">3. What factors influenced the result?</label>
            <input id="autopsy-factors" type="text" placeholder="e.g. Quantified annual savings of $240k" style="width:100%; padding:10px 12px; border:1px solid var(--border); border-radius:8px; font-size:14px;" value="Quantified ROI and multi-year price lock" />
          </div>
          <div>
            <label style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; display: block; margin-bottom: 6px;">4. What should DealMind remember?</label>
            <textarea id="autopsy-remember" rows="3" placeholder="e.g. ROI-based explanation was effective for this enterprise pricing objection" style="width:100%; padding:10px 12px; border:1px solid var(--border); border-radius:8px; font-size:14px; resize:vertical;">ROI-based explanation was effective for this enterprise pricing objection</textarea>
          </div>
        </div>
        
        <div style="display: flex; gap: 10px; margin-top: 24px;">
          <button class="btn btn-flagship" style="flex: 1;" onclick="App.submitDealAutopsy(${dealId})">
            <i data-lucide="database"></i> Close Deal & Retain Lesson
          </button>
          <button class="btn btn-outline" onclick="App.closeModal()">Cancel</button>
        </div>
        <p style="font-size: 11px; color: var(--text-muted); margin-top: 10px; text-align: center;">Lesson will be stored in Hindsight persistent memory and used in future recommendations.</p>
      </div>
    `);
  },

  async submitDealAutopsy(dealId) {
    const outcome = document.getElementById('autopsy-outcome')?.value || 'Won';
    const objection = document.getElementById('autopsy-objection')?.value || 'Pricing';
    const strategy = document.getElementById('autopsy-strategy')?.value || 'ROI justification';
    const factors = document.getElementById('autopsy-factors')?.value || 'Quantified ROI';
    const remember = document.getElementById('autopsy-remember')?.value || 'ROI approach worked';

    const btn = document.querySelector('#modal-content .btn-flagship');
    if (btn) { btn.textContent = 'Saving to Hindsight...'; btn.disabled = true; }

    try {
      const result = await DealMindAPI.submitDealAutopsy(dealId, {
        outcome: outcome,
        main_objection: objection,
        strategy_used: strategy,
        influencing_factors: factors,
        remember: remember
      });

      this.closeModal();
      this.showToast('Lesson retained in Hindsight memory!', 'success');
      
      // Show the "What Did DealMind Learn?" panel on the deal page
      const contentArea = document.getElementById('deal-tab-content') || document.getElementById('main-content');
      if (contentArea && DealsComponent.currentDetail) {
        const learnedPanel = document.createElement('div');
        learnedPanel.className = 'what-learned-panel';
        learnedPanel.innerHTML = `
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
            <i data-lucide="sparkles" style="color:#059669;"></i>
            <strong style="font-size: 14px; color: #065f46;">WHAT DEALMIND LEARNED</strong>
          </div>
          <div style="font-size: 13.5px; color: #166534; line-height: 1.6;">${result.synthesized_lesson || 'New lesson retained successfully.'}</div>
          <div style="display: flex; gap: 8px; margin-top: 6px; flex-wrap: wrap; font-size: 12px;">
            <span style="color: #059669; font-weight: 700;">Source: Deal #${dealId} Autopsy</span>
            <span style="color: #059669;">·</span>
            <span style="color: #059669; font-weight: 700;">Outcome: ${outcome}</span>
            <span style="color: #059669;">·</span>
            <span style="color: #059669; font-weight: 700;">Stored in Hindsight: YES</span>
            <button class="btn btn-outline" style="font-size: 11px; padding: 3px 8px; color: #059669; border-color: #059669;" onclick="App.navigateTo('memory')">View Memory</button>
          </div>
        `;
        contentArea.insertBefore(learnedPanel, contentArea.firstChild);
        if (window.lucide) lucide.createIcons();
      }

      // Refresh Hindsight status
      this.pollHindsightStatus();

    } catch (e) {
      this.showToast('Error saving lesson: ' + e.message, 'error');
    }
  }
};

// Safe Boot the application
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => App.init());
} else {
  App.init();
}
