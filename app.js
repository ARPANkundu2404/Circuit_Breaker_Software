// Electrical Protection System Dashboard Application
class ElectricalProtectionDashboard {
    constructor() {
        this.currentUser = null;
        this.currentSection = 'overview';
        this.selectedFeeder = 'F01';
        this.charts = {};
        this.realTimeInterval = null;
        this.sessionTimeout = null;
        this.confirmCallback = null;
        this.data = {
            feeders: [
                {
                    id: "F01", name: "Feeder 01", status: "ONLINE",
                    voltage: { va: 230.5, vb: 229.8, vc: 231.2, vab: 399.2, vbc: 398.7, vca: 400.1 },
                    current: { ia: 245.3, ib: 248.7, ic: 242.1, in: 12.4, i_residual: 8.2 },
                    power: { p_total: 456.7, q_total: 123.4, s_total: 472.3, pf: 0.967 },
                    frequency: 50.02, thd_v: 3.2, thd_i: 8.5, negative_seq: 2.1,
                    protection_settings: {
                        oc_inst_pickup: 800, oc_time_pickup: 400, oc_time_delay: 0.1,
                        residual_pickup: 30, residual_delay: 0.3, afci_enabled: true,
                        afci_threshold: 0.15, line_break_i2_threshold: 0.2,
                        overvoltage_threshold: 110, undervoltage_threshold: 85,
                        overfreq_threshold: 52.0, underfreq_threshold: 47.0,
                        auto_reclose_enabled: true, reclose_attempts: 3, reclose_dead_time: 1.0
                    },
                    trip_counts: { total: 12, overcurrent: 5, residual: 3, arc_fault: 2, line_break: 1, voltage: 1, manual: 0 }
                },
                {
                    id: "F02", name: "Feeder 02", status: "ONLINE",
                    voltage: { va: 228.9, vb: 230.1, vc: 229.6, vab: 397.8, vbc: 399.5, vca: 398.2 },
                    current: { ia: 189.4, ib: 192.8, ic: 188.2, in: 8.7, i_residual: 5.1 },
                    power: { p_total: 342.1, q_total: 89.3, s_total: 353.4, pf: 0.968 },
                    frequency: 50.01, thd_v: 2.8, thd_i: 6.2, negative_seq: 1.8,
                    protection_settings: {
                        oc_inst_pickup: 800, oc_time_pickup: 400, oc_time_delay: 0.1,
                        residual_pickup: 30, residual_delay: 0.3, afci_enabled: true,
                        afci_threshold: 0.15, line_break_i2_threshold: 0.2,
                        overvoltage_threshold: 110, undervoltage_threshold: 85,
                        overfreq_threshold: 52.0, underfreq_threshold: 47.0,
                        auto_reclose_enabled: true, reclose_attempts: 3, reclose_dead_time: 1.0
                    },
                    trip_counts: { total: 8, overcurrent: 3, residual: 2, arc_fault: 1, line_break: 1, voltage: 1, manual: 0 }
                },
                {
                    id: "F03", name: "Feeder 03", status: "TRIPPED",
                    voltage: { va: 0.0, vb: 0.0, vc: 0.0, vab: 0.0, vbc: 0.0, vca: 0.0 },
                    current: { ia: 0.0, ib: 0.0, ic: 0.0, in: 0.0, i_residual: 0.0 },
                    power: { p_total: 0.0, q_total: 0.0, s_total: 0.0, pf: 0.0 },
                    frequency: 0.0, thd_v: 0.0, thd_i: 0.0, negative_seq: 0.0,
                    protection_settings: {
                        oc_inst_pickup: 800, oc_time_pickup: 400, oc_time_delay: 0.1,
                        residual_pickup: 30, residual_delay: 0.3, afci_enabled: true,
                        afci_threshold: 0.15, line_break_i2_threshold: 0.2,
                        overvoltage_threshold: 110, undervoltage_threshold: 85,
                        overfreq_threshold: 52.0, underfreq_threshold: 47.0,
                        auto_reclose_enabled: true, reclose_attempts: 3, reclose_dead_time: 1.0
                    },
                    trip_counts: { total: 15, overcurrent: 8, residual: 4, arc_fault: 2, line_break: 0, voltage: 1, manual: 0 }
                }
            ],
            system_overview: {
                total_feeders: 10, online_feeders: 8, tripped_feeders: 1, maintenance_feeders: 1,
                total_load_kw: 5247.3, system_frequency: 50.01,
                communication_status: "HEALTHY", time_sync_status: "SYNCHRONIZED",
                last_sync: "2025-09-06T09:53:00", cpu_usage: 42.1, memory_usage: 38.4,
                disk_usage: 28.7, uptime_days: 127, active_alarms: 3, total_events_today: 24
            },
            events: [
                {
                    id: "EVT_000001", timestamp: "2025-09-06T08:47:23", feeder_id: "F03",
                    type: "TRIP", severity: "CRITICAL", description: "Instantaneous overcurrent trip - 1847A detected",
                    acknowledged: false, user: null
                },
                {
                    id: "EVT_000002", timestamp: "2025-09-06T07:32:15", feeder_id: "F07",
                    type: "ALARM", severity: "HIGH", description: "Arc fault detection threshold exceeded",
                    acknowledged: true, user: "operator1"
                },
                {
                    id: "EVT_000003", timestamp: "2025-09-06T06:21:08", feeder_id: "F02",
                    type: "CONFIG_CHANGE", severity: "MEDIUM", description: "Overcurrent pickup changed from 350A to 400A",
                    acknowledged: true, user: "engineer2"
                }
            ],
            user_session: {
                username: "operator1", role: "OPERATOR",
                permissions: ["VIEW", "CONTROL", "CONFIGURE"],
                last_login: "2025-09-06T09:00:00", session_timeout: 3600
            }
        };

        this.generateAdditionalFeeders();
    }

    generateAdditionalFeeders() {
        const baseFeeder = this.data.feeders[0];
        for (let i = 4; i <= 10; i++) {
            const feederId = `F${i.toString().padStart(2, '0')}`;
            const status = Math.random() > 0.8 ? (Math.random() > 0.5 ? 'TRIPPED' : 'MAINTENANCE') : 'ONLINE';
            const variation = 0.8 + Math.random() * 0.4;
            
            const newFeeder = {
                id: feederId,
                name: `Feeder ${i.toString().padStart(2, '0')}`,
                status: status,
                voltage: {
                    va: status === 'ONLINE' ? baseFeeder.voltage.va * variation : 0,
                    vb: status === 'ONLINE' ? baseFeeder.voltage.vb * variation : 0,
                    vc: status === 'ONLINE' ? baseFeeder.voltage.vc * variation : 0,
                    vab: status === 'ONLINE' ? baseFeeder.voltage.vab * variation : 0,
                    vbc: status === 'ONLINE' ? baseFeeder.voltage.vbc * variation : 0,
                    vca: status === 'ONLINE' ? baseFeeder.voltage.vca * variation : 0
                },
                current: {
                    ia: status === 'ONLINE' ? baseFeeder.current.ia * variation : 0,
                    ib: status === 'ONLINE' ? baseFeeder.current.ib * variation : 0,
                    ic: status === 'ONLINE' ? baseFeeder.current.ic * variation : 0,
                    in: status === 'ONLINE' ? baseFeeder.current.in * variation : 0,
                    i_residual: status === 'ONLINE' ? baseFeeder.current.i_residual * variation : 0
                },
                power: {
                    p_total: status === 'ONLINE' ? baseFeeder.power.p_total * variation : 0,
                    q_total: status === 'ONLINE' ? baseFeeder.power.q_total * variation : 0,
                    s_total: status === 'ONLINE' ? baseFeeder.power.s_total * variation : 0,
                    pf: status === 'ONLINE' ? baseFeeder.power.pf : 0
                },
                frequency: status === 'ONLINE' ? baseFeeder.frequency + (Math.random() - 0.5) * 0.1 : 0,
                thd_v: status === 'ONLINE' ? baseFeeder.thd_v * variation : 0,
                thd_i: status === 'ONLINE' ? baseFeeder.thd_i * variation : 0,
                negative_seq: status === 'ONLINE' ? baseFeeder.negative_seq * variation : 0,
                protection_settings: { ...baseFeeder.protection_settings },
                trip_counts: {
                    total: Math.floor(Math.random() * 20),
                    overcurrent: Math.floor(Math.random() * 10),
                    residual: Math.floor(Math.random() * 5),
                    arc_fault: Math.floor(Math.random() * 3),
                    line_break: Math.floor(Math.random() * 2),
                    voltage: Math.floor(Math.random() * 2),
                    manual: 0
                }
            };
            this.data.feeders.push(newFeeder);
        }
    }

    init() {
        console.log('Initializing Electrical Protection Dashboard');
        
        // Wait a bit for DOM to be fully ready
        setTimeout(() => {
            this.setupEventListeners();
            this.updateCurrentTime();
            this.setTimeInterval();
        }, 100);
    }

    setupEventListeners() {
        console.log('Setting up event listeners');

        // Login form handler
        const loginForm = document.getElementById('login-form');
        const loginBtn = loginForm?.querySelector('button[type="submit"]');
        
        if (loginForm) {
            console.log('Found login form, attaching event listener');
            
            // Remove any existing listeners
            loginForm.removeEventListener('submit', this.handleLogin);
            
            // Add form submit event
            loginForm.addEventListener('submit', (e) => {
                console.log('Login form submit event triggered');
                e.preventDefault();
                e.stopPropagation();
                this.performLogin();
                return false;
            });
            
            // Also add click event to button as backup
            if (loginBtn) {
                loginBtn.addEventListener('click', (e) => {
                    console.log('Login button clicked');
                    e.preventDefault();
                    e.stopPropagation();
                    this.performLogin();
                    return false;
                });
            }
        } else {
            console.error('Login form not found');
        }

        // Set up other event listeners
        this.setupOtherEventListeners();
    }

    setupOtherEventListeners() {
        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleLogout();
            });
        }

        // Navigation buttons
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.currentTarget.dataset.section;
                this.navigateToSection(section);
            });
        });

        // Feeder selector
        const feederSelector = document.getElementById('feeder-selector');
        if (feederSelector) {
            feederSelector.addEventListener('change', (e) => {
                this.selectedFeeder = e.target.value;
                this.updateFeederControl();
            });
        }

        // Control buttons
        const tripBtn = document.getElementById('trip-btn');
        if (tripBtn) {
            tripBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showConfirmationModal('Trip Feeder', `Are you sure you want to TRIP feeder ${this.selectedFeeder}?`, () => {
                    this.tripFeeder(this.selectedFeeder);
                });
            });
        }

        const closeBtn = document.getElementById('close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showConfirmationModal('Close Feeder', `Are you sure you want to CLOSE feeder ${this.selectedFeeder}?`, () => {
                    this.closeFeeder(this.selectedFeeder);
                });
            });
        }

        // Emergency stop
        const emergencyBtn = document.getElementById('emergency-stop');
        if (emergencyBtn) {
            emergencyBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showConfirmationModal('EMERGENCY STOP', 'This will TRIP ALL feeders immediately. Are you absolutely sure?', () => {
                    this.emergencyStop();
                });
            });
        }

        // Settings tabs
        document.querySelectorAll('.settings-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = e.currentTarget.dataset.tab;
                this.switchSettingsTab(tabName);
            });
        });

        // Modal handlers
        const modalCancel = document.getElementById('modal-cancel');
        if (modalCancel) {
            modalCancel.addEventListener('click', (e) => {
                e.preventDefault();
                this.hideConfirmationModal();
            });
        }

        const confirmationModal = document.getElementById('confirmation-modal');
        if (confirmationModal) {
            confirmationModal.addEventListener('click', (e) => {
                if (e.target.id === 'confirmation-modal') {
                    this.hideConfirmationModal();
                }
            });
        }

        // Settings save
        const saveSettingsBtn = document.getElementById('save-settings');
        if (saveSettingsBtn) {
            saveSettingsBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.saveProtectionSettings();
            });
        }

        // Event filters
        const eventFilter = document.getElementById('event-filter');
        if (eventFilter) {
            eventFilter.addEventListener('change', () => {
                this.updateEventsTable();
            });
        }

        // Populate feeder selectors
        this.populateFeederSelectors();
    }

    populateFeederSelectors() {
        const selectors = ['feeder-selector', 'waveform-feeder'];
        selectors.forEach(selectorId => {
            const selector = document.getElementById(selectorId);
            if (selector) {
                selector.innerHTML = '';
                this.data.feeders.forEach(feeder => {
                    const option = document.createElement('option');
                    option.value = feeder.id;
                    option.textContent = `${feeder.id} - ${feeder.name}`;
                    selector.appendChild(option);
                });
            }
        });
    }

    performLogin() {
        console.log('Performing login...');
        
        try {
            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            
            if (!usernameInput || !passwordInput) {
                console.error('Login form elements not found');
                this.showLoginError('Login form error. Please refresh the page.');
                return;
            }

            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();

            console.log('Login attempt for username:', username);

            if (!username || !password) {
                this.showLoginError('Please enter both username and password.');
                return;
            }

            // Simple authentication simulation
            if (username === 'operator1' && password === 'password') {
                console.log('Login credentials valid, proceeding with login');
                this.handleSuccessfulLogin(username);
            } else {
                console.log('Invalid credentials provided');
                this.showLoginError('Invalid credentials. Please use:\nUsername: operator1\nPassword: password');
            }
        } catch (error) {
            console.error('Error during login:', error);
            this.showLoginError('An error occurred during login. Please try again.');
        }
    }

    handleSuccessfulLogin(username) {
        console.log('Handling successful login for:', username);
        
        try {
            this.currentUser = {
                username: username,
                role: 'OPERATOR',
                permissions: ['VIEW', 'CONTROL', 'CONFIGURE']
            };
            
            // Hide login screen and show main app
            const loginScreen = document.getElementById('login-screen');
            const mainApp = document.getElementById('main-app');
            
            if (!loginScreen || !mainApp) {
                console.error('Required DOM elements not found');
                this.showLoginError('Application error. Please refresh the page.');
                return;
            }

            console.log('Switching to main application');
            
            loginScreen.classList.add('hidden');
            mainApp.classList.remove('hidden');
            
            // Update username display
            const usernameDisplay = document.getElementById('username-display');
            if (usernameDisplay) {
                usernameDisplay.textContent = username;
            }
            
            // Initialize dashboard components
            console.log('Initializing dashboard components');
            this.startRealTimeUpdates();
            
            // Delay chart initialization to ensure DOM is ready
            setTimeout(() => {
                console.log('Initializing charts');
                this.initializeCharts();
                this.updateDashboard();
            }, 200);
            
            this.startSessionTimeout();
            
            console.log('Login process completed successfully');
            
        } catch (error) {
            console.error('Error during successful login handling:', error);
            this.showLoginError('An error occurred initializing the dashboard. Please refresh and try again.');
        }
    }

    showLoginError(message) {
        // Create or update error message display
        let errorDiv = document.getElementById('login-error');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.id = 'login-error';
            errorDiv.className = 'login-error';
            errorDiv.style.cssText = `
                color: var(--color-error);
                background: rgba(var(--color-error-rgb), 0.1);
                border: 1px solid var(--color-error);
                padding: var(--space-12);
                margin: var(--space-16) 0;
                border-radius: var(--radius-base);
                font-size: var(--font-size-sm);
            `;
            
            const loginForm = document.getElementById('login-form');
            if (loginForm) {
                loginForm.appendChild(errorDiv);
            }
        }
        
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            if (errorDiv) {
                errorDiv.style.display = 'none';
            }
        }, 5000);
    }

    handleLogout() {
        console.log('Handling logout');
        
        try {
            this.currentUser = null;
            this.stopRealTimeUpdates();
            this.clearSessionTimeout();
            
            const mainApp = document.getElementById('main-app');
            const loginScreen = document.getElementById('login-screen');
            
            if (mainApp && loginScreen) {
                mainApp.classList.add('hidden');
                loginScreen.classList.remove('hidden');
            }
            
            // Clear form
            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            if (usernameInput) usernameInput.value = 'operator1';
            if (passwordInput) passwordInput.value = 'password';
            
            // Clear any error messages
            const errorDiv = document.getElementById('login-error');
            if (errorDiv) {
                errorDiv.style.display = 'none';
            }
            
        } catch (error) {
            console.error('Error during logout:', error);
        }
    }

    navigateToSection(sectionName) {
        console.log('Navigating to section:', sectionName);
        
        try {
            // Update navigation
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
            });
            const activeNavItem = document.querySelector(`[data-section="${sectionName}"]`);
            if (activeNavItem) {
                activeNavItem.classList.add('active');
            }

            // Update content sections
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.remove('active');
            });
            const activeSection = document.getElementById(sectionName);
            if (activeSection) {
                activeSection.classList.add('active');
            }

            this.currentSection = sectionName;

            // Initialize section-specific functionality
            setTimeout(() => {
                switch (sectionName) {
                    case 'overview':
                        this.updateOverviewDashboard();
                        break;
                    case 'feeder-control':
                        this.updateFeederControl();
                        break;
                    case 'events-alarms':
                        this.updateEventsTable();
                        break;
                    case 'waveforms':
                        this.updateWaveforms();
                        break;
                    case 'analytics':
                        this.updateAnalytics();
                        break;
                }
            }, 50);
        } catch (error) {
            console.error('Error navigating to section:', error);
        }
    }

    startRealTimeUpdates() {
        console.log('Starting real-time updates');
        this.realTimeInterval = setInterval(() => {
            this.simulateRealTimeData();
            this.updateDashboard();
        }, 2000);
    }

    stopRealTimeUpdates() {
        if (this.realTimeInterval) {
            console.log('Stopping real-time updates');
            clearInterval(this.realTimeInterval);
            this.realTimeInterval = null;
        }
    }

    simulateRealTimeData() {
        // Simulate real-time data changes
        this.data.feeders.forEach(feeder => {
            if (feeder.status === 'ONLINE') {
                // Add small random variations to measurements
                const variation = 0.98 + Math.random() * 0.04; // ±2% variation
                
                feeder.current.ia = Math.max(0, feeder.current.ia * variation);
                feeder.current.ib = Math.max(0, feeder.current.ib * variation);
                feeder.current.ic = Math.max(0, feeder.current.ic * variation);
                feeder.power.p_total = Math.max(0, feeder.power.p_total * variation);
                feeder.frequency = 50.0 + (Math.random() - 0.5) * 0.1;
            }
        });

        // Update system overview
        this.data.system_overview.cpu_usage = Math.max(10, Math.min(90, 35 + Math.random() * 15));
        this.data.system_overview.memory_usage = Math.max(10, Math.min(80, 30 + Math.random() * 20));
    }

    updateCurrentTime() {
        const now = new Date();
        const timeString = now.toLocaleString('en-GB', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const timeElement = document.getElementById('current-time');
        if (timeElement) {
            timeElement.textContent = timeString;
        }
    }

    setTimeInterval() {
        setInterval(() => {
            this.updateCurrentTime();
        }, 1000);
    }

    updateDashboard() {
        try {
            if (this.currentSection === 'overview') {
                this.updateOverviewDashboard();
            } else if (this.currentSection === 'feeder-control') {
                this.updateFeederControl();
            }
            
            this.updateHeaderStatus();
        } catch (error) {
            console.error('Error updating dashboard:', error);
        }
    }

    updateHeaderStatus() {
        const cpuUsageElement = document.getElementById('cpu-usage');
        if (cpuUsageElement) {
            cpuUsageElement.textContent = `${this.data.system_overview.cpu_usage.toFixed(1)}%`;
        }
    }

    updateOverviewDashboard() {
        try {
            // Update system status
            const onlineFeeders = this.data.feeders.filter(f => f.status === 'ONLINE').length;
            const trippedFeeders = this.data.feeders.filter(f => f.status === 'TRIPPED').length;
            const totalLoad = this.data.feeders.reduce((sum, f) => sum + (f.power?.p_total || 0), 0);

            const elements = {
                'total-feeders': this.data.feeders.length,
                'online-feeders': onlineFeeders,
                'tripped-feeders': trippedFeeders,
                'total-load': `${totalLoad.toFixed(1)} kW`
            };

            Object.entries(elements).forEach(([id, value]) => {
                const element = document.getElementById(id);
                if (element) {
                    element.textContent = value;
                }
            });

            // Update mimic diagram
            this.updateMimicDiagram();

            // Update charts
            this.updateLoadTrendChart();
        } catch (error) {
            console.error('Error updating overview dashboard:', error);
        }
    }

    updateMimicDiagram() {
        const mimicContainer = document.getElementById('mimic-diagram');
        if (mimicContainer) {
            mimicContainer.innerHTML = '';

            this.data.feeders.forEach(feeder => {
                const indicator = document.createElement('div');
                indicator.className = `feeder-indicator ${feeder.status.toLowerCase()}`;
                indicator.innerHTML = `
                    <div class="feeder-id">${feeder.id}</div>
                    <div class="feeder-status-text">${feeder.status}</div>
                `;
                mimicContainer.appendChild(indicator);
            });
        }
    }

    updateFeederControl() {
        try {
            const feeder = this.data.feeders.find(f => f.id === this.selectedFeeder);
            if (!feeder) return;

            // Update measurements
            const measurements = {
                'va-value': (feeder.voltage?.va || 0).toFixed(1),
                'vb-value': (feeder.voltage?.vb || 0).toFixed(1),
                'vc-value': (feeder.voltage?.vc || 0).toFixed(1),
                'ia-value': (feeder.current?.ia || 0).toFixed(1),
                'ib-value': (feeder.current?.ib || 0).toFixed(1),
                'ic-value': (feeder.current?.ic || 0).toFixed(1),
                'p-value': `${(feeder.power?.p_total || 0).toFixed(1)} kW`,
                'q-value': `${(feeder.power?.q_total || 0).toFixed(1)} kVAr`,
                'pf-value': (feeder.power?.pf || 0).toFixed(3)
            };

            Object.entries(measurements).forEach(([id, value]) => {
                const element = document.getElementById(id);
                if (element) {
                    element.textContent = value;
                }
            });

            // Update status
            const statusBadge = document.getElementById('feeder-status');
            if (statusBadge) {
                statusBadge.textContent = feeder.status;
                statusBadge.className = `status-badge ${feeder.status.toLowerCase()}`;
            }

            // Update feeder trend chart
            this.updateFeederTrendChart();
        } catch (error) {
            console.error('Error updating feeder control:', error);
        }
    }

    initializeCharts() {
        console.log('Initializing charts');
        try {
            this.initLoadTrendChart();
            this.initFeederTrendChart();
            this.initWaveformCharts();
            this.initAnalyticsCharts();
        } catch (error) {
            console.error('Error initializing charts:', error);
        }
    }

    initLoadTrendChart() {
        const ctx = document.getElementById('load-trend-chart');
        if (!ctx) {
            console.log('Load trend chart canvas not found');
            return;
        }

        try {
            // Destroy existing chart
            if (this.charts.loadTrend) {
                this.charts.loadTrend.destroy();
            }

            // Generate sample data
            const labels = [];
            const data = [];
            const now = new Date();
            
            for (let i = 23; i >= 0; i--) {
                const time = new Date(now.getTime() - i * 60 * 60 * 1000);
                labels.push(time.getHours().toString().padStart(2, '0') + ':00');
                data.push(4000 + Math.random() * 2000);
            }

            this.charts.loadTrend = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'System Load (kW)',
                        data: data,
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointRadius: 0,
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: false,
                            grid: {
                                color: 'rgba(128, 128, 128, 0.2)'
                            },
                            ticks: {
                                color: 'var(--color-text-secondary)'
                            }
                        },
                        x: {
                            grid: {
                                color: 'rgba(128, 128, 128, 0.2)'
                            },
                            ticks: {
                                color: 'var(--color-text-secondary)'
                            }
                        }
                    }
                }
            });
            console.log('Load trend chart initialized successfully');
        } catch (error) {
            console.error('Error creating load trend chart:', error);
        }
    }

    updateLoadTrendChart() {
        if (this.charts.loadTrend) {
            try {
                // Add new data point and remove oldest
                const newValue = this.data.feeders.reduce((sum, f) => sum + (f.power?.p_total || 0), 0);
                this.charts.loadTrend.data.datasets[0].data.push(newValue);
                this.charts.loadTrend.data.datasets[0].data.shift();
                
                // Update time labels
                const now = new Date();
                this.charts.loadTrend.data.labels.push(now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0'));
                this.charts.loadTrend.data.labels.shift();
                
                this.charts.loadTrend.update('none');
            } catch (error) {
                console.error('Error updating load trend chart:', error);
            }
        }
    }

    // Placeholder methods for other chart types
    initFeederTrendChart() {
        const ctx = document.getElementById('feeder-trend-chart');
        if (!ctx) return;
        console.log('Feeder trend chart initialized (placeholder)');
    }

    updateFeederTrendChart() {
        // Placeholder
    }

    initWaveformCharts() {
        console.log('Waveform charts initialized (placeholder)');
    }

    initAnalyticsCharts() {
        console.log('Analytics charts initialized (placeholder)');
    }

    // Placeholder methods for other functionality
    updateEventsTable() {
        console.log('Events table updated (placeholder)');
    }

    updateWaveforms() {
        console.log('Waveforms updated (placeholder)');
    }

    updateAnalytics() {
        console.log('Analytics updated (placeholder)');
    }

    switchSettingsTab(tabName) {
        console.log('Switched to settings tab:', tabName);
    }

    saveProtectionSettings() {
        alert('Protection settings saved successfully (placeholder)');
    }

    tripFeeder(feederId) {
        console.log('Trip feeder:', feederId);
        alert(`Feeder ${feederId} tripped (placeholder)`);
    }

    closeFeeder(feederId) {
        console.log('Close feeder:', feederId);
        alert(`Feeder ${feederId} closed (placeholder)`);
    }

    emergencyStop() {
        console.log('Emergency stop activated');
        alert('Emergency stop activated (placeholder)');
    }

    addEvent(type, severity, description) {
        console.log('Event added:', { type, severity, description });
    }

    showConfirmationModal(title, message, onConfirm) {
        const confirmed = confirm(`${title}\n\n${message}`);
        if (confirmed && onConfirm) {
            onConfirm();
        }
    }

    hideConfirmationModal() {
        // Placeholder
    }

    startSessionTimeout() {
        this.sessionTimeout = setTimeout(() => {
            alert('Session expired. Please login again.');
            this.handleLogout();
        }, 3600000); // 1 hour
    }

    clearSessionTimeout() {
        if (this.sessionTimeout) {
            clearTimeout(this.sessionTimeout);
            this.sessionTimeout = null;
        }
    }
}

// Global variable to store the dashboard instance
let dashboardInstance = null;

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing dashboard');
    try {
        dashboardInstance = new ElectricalProtectionDashboard();
        dashboardInstance.init();
    } catch (error) {
        console.error('Failed to initialize dashboard:', error);
        alert('Failed to initialize the dashboard. Please refresh the page.');
    }
});