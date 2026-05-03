// Sidebar templates
function ownerSidebar() {
  const user = getUser();
  return `
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-logo">
      <h1>Stay<span>Ease</span></h1>
      <div style="font-size:0.7rem;color:rgba(255,255,255,0.4);margin-top:2px;">Owner Portal</div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-label">Overview</div>
      <a class="nav-item" href="owner-dashboard.html" data-page="dashboard">
        ${iconGrid()} Dashboard
      </a>
      <div class="nav-section-label">Management</div>
      <a class="nav-item" href="properties.html" data-page="properties">
        ${iconBuilding()} Properties
      </a>
      <a class="nav-item" href="rooms.html" data-page="rooms">
        ${iconDoor()} Rooms
      </a>
      <a class="nav-item" href="tenants.html" data-page="tenants">
        ${iconUsers()} Tenants
      </a>
      <div class="nav-section-label">Finance & Support</div>
      <a class="nav-item" href="payments.html" data-page="payments">
        ${iconCash()} Payments
      </a>
      <a class="nav-item" href="maintenance.html" data-page="maintenance">
        ${iconWrench()} Maintenance
      </a>
      <a class="nav-item" href="enquiries.html" data-page="enquiries">
        ${iconMail()} Enquiries
      </a>
    </nav>
    <div class="sidebar-footer">
      <div class="user-card">
        <div class="user-avatar">${user ? user.name[0].toUpperCase() : 'O'}</div>
        <div class="user-info">
          <div class="user-name">${user ? user.name : 'Owner'}</div>
          <div class="user-role">Property Owner</div>
        </div>
        <button class="btn-logout" onclick="logout()" title="Logout">
          <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
        </button>
      </div>
    </div>
  </aside>`;
}

function tenantSidebar() {
  const user = getUser();
  return `
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-logo">
      <h1>Stay<span>Ease</span></h1>
      <div style="font-size:0.7rem;color:rgba(255,255,255,0.4);margin-top:2px;">Tenant Portal</div>
    </div>
    <nav class="sidebar-nav">
      <a class="nav-item" href="tenant-dashboard.html" data-page="dashboard">
        ${iconGrid()} Dashboard
      </a>
      <a class="nav-item" href="my-room.html" data-page="my-room">
        ${iconDoor()} My Room
      </a>
      <a class="nav-item" href="my-payments.html" data-page="my-payments">
        ${iconCash()} My Payments
      </a>
      <a class="nav-item" href="my-maintenance.html" data-page="my-maintenance">
        ${iconWrench()} Maintenance
      </a>
      <a class="nav-item" href="listings.html" data-page="listings">
        ${iconBuilding()} Browse PGs
      </a>
    </nav>
    <div class="sidebar-footer">
      <div class="user-card">
        <div class="user-avatar">${user ? user.name[0].toUpperCase() : 'T'}</div>
        <div class="user-info">
          <div class="user-name">${user ? user.name : 'Tenant'}</div>
          <div class="user-role">Tenant</div>
        </div>
        <button class="btn-logout" onclick="logout()" title="Logout">
          <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
        </button>
      </div>
    </div>
  </aside>`;
}

function setActivePage(page) {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
}

// Icons
function iconGrid() { return `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`; }
function iconBuilding() { return `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`; }
function iconDoor() { return `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>`; }
function iconUsers() { return `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`; }
function iconCash() { return `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`; }
function iconWrench() { return `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>`; }
function iconMail() { return `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`; }

function menuToggle() {
  document.getElementById('sidebar').classList.toggle('open');
}
