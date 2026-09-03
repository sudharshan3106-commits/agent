document.addEventListener('DOMContentLoaded', () => {
    // ─── LOGIN ENFORCEMENT & PROFILE DISPLAY ────────────────────────────────
    const currentUser = localStorage.getItem('currentUser');
    const currentUsername = localStorage.getItem('currentUsername');

    if (!currentUser) {
        // If not logged in, force redirect to login page!
        alert("Authentication required. Redirecting to login...");
        window.location.href = 'login.html';
        return;
    }

    // Update the profile avatar and name in the top right corner
    document.querySelectorAll('.topbar-right span').forEach(el => {
        if (el.innerText.includes('@')) {
            el.innerText = currentUser;
        }
    });

    document.querySelectorAll('.avatar').forEach(el => {
        el.innerText = currentUsername ? currentUsername.charAt(0).toUpperCase() : 'U';
    });

    // Handle logout
    document.querySelectorAll('.logout-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            localStorage.removeItem('currentUsername');
            window.location.href = 'index.html';
        });
    });
    // ────────────────────────────────────────────────────────────────────────
    // Main Threat Chart (only on dashboard page)
    const chartEl = document.getElementById('mainThreatChart');
    if (chartEl) {
        const ctx = chartEl.getContext('2d');
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.5)');
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)');
        const chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['06:00','07:00','08:00','09:00','10:00','11:00','12:00'],
                datasets: [{
                    label: 'Anomalies',
                    data: [5, 8, 12, 45, 32, 15, 20],
                    borderColor: '#3b82f6',
                    backgroundColor: gradient,
                    borderWidth: 2, tension: 0.4, fill: true,
                    pointBackgroundColor: '#030712', pointBorderColor: '#3b82f6', pointBorderWidth: 2, pointRadius: 4
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { backgroundColor: 'rgba(17,24,39,0.9)', titleColor: '#f9fafb', bodyColor: '#f9fafb', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1 } },
                scales: {
                    x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9ca3af' } },
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9ca3af' }, beginAtZero: true }
                }
            }
        });
        setInterval(() => {
            const now = new Date();
            const label = `${now.getHours()}:${String(now.getMinutes()).padStart(2,'0')}`;
            chart.data.labels.shift(); chart.data.labels.push(label);
            chart.data.datasets[0].data.shift(); chart.data.datasets[0].data.push(Math.floor(Math.random()*40)+5);
            chart.update('none');
        }, 5000);
    }

    // Fetch Real-time Dashboard Stats from Flask Backend
    async function fetchDashboardStats() {
        try {
            const response = await fetch('http://localhost:5000/api/dashboard');
            if (response.ok) {
                const data = await response.json();
                
                // Update Dashboard Stat Cards if they exist
                const threatCounter = document.getElementById('dash-threat-counter');
                if (threatCounter) threatCounter.innerText = data.threat_alerts;

                const activeSessions = document.getElementById('active-sessions');
                if (activeSessions) activeSessions.innerText = data.active_sessions;

                // Optionally update more elements based on IDs (you can add IDs to HTML later)
            }
        } catch (error) {
            console.error('Error fetching backend stats:', error);
        }
    }

    // Call immediately and refresh every 3 seconds
    fetchDashboardStats();
    setInterval(fetchDashboardStats, 3000);

    // Threats chart (threats.html)
    const threatTimeEl = document.getElementById('threatTimeChart');
    if (threatTimeEl) {
        const ctx2 = threatTimeEl.getContext('2d');
        const g2 = ctx2.createLinearGradient(0,0,0,200);
        g2.addColorStop(0,'rgba(239,68,68,0.5)'); g2.addColorStop(1,'rgba(239,68,68,0)');
        new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
                datasets: [{ label: 'Threats', data: [8,12,5,18,22,10,14], backgroundColor: 'rgba(239,68,68,0.5)', borderColor: '#ef4444', borderWidth: 1, borderRadius: 5 }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9ca3af' } },
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9ca3af' }, beginAtZero: true }
                }
            }
        });
    }

    // Analytics bar chart animation
    document.querySelectorAll('.bar-fill').forEach(bar => {
        const target = bar.getAttribute('data-width');
        setTimeout(() => { bar.style.width = target; }, 300);
    });

    // Filter rows by search or dropdown
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const val = searchInput.value.toLowerCase();
            document.querySelectorAll('.dash-table tbody tr').forEach(row => {
                row.style.display = row.innerText.toLowerCase().includes(val) ? '' : 'none';
            });
        });
    }

    const severityFilter = document.getElementById('severityFilter');
    if (severityFilter) {
        severityFilter.addEventListener('change', () => {
            const val = severityFilter.value.toLowerCase();
            document.querySelectorAll('.dash-table tbody tr').forEach(row => {
                if (!val) { row.style.display = ''; return; }
                row.style.display = row.innerText.toLowerCase().includes(val) ? '' : 'none';
            });
        });
    }
});
