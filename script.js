/* ==========================================================================
   CRM Pro – Customer Management System (Frontend Demo)
   Project ID: WD-CRM-001 | Data Alcott Systems | SouthStar Business Solutions
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'crmpro_state_v1';
  const SESSION_KEY = 'crmpro_session_v1';
  const THEME_KEY = 'crmpro_theme_v1';

  const charts = {};
  let currentUser = null;
  let confirmCallback = null;
  let currentCustPage = 1;
  const CUST_PAGE_SIZE = 6;
  let currentLeadView = 'table';
  let dashRange = 'year';
  let notificationsEnabled = true;

  // ==================== SEED DATA ====================
  function createSeedState() {
    const users = [
      { id: 'u1', name: 'Karthik Raj', email: 'admin@crmpro.com', password: 'admin123', role: 'Administrator', status: 'Active' },
      { id: 'u2', name: 'Priya Lakshmi', email: 'priya@crmpro.com', password: 'priya123', role: 'Sales Manager', status: 'Active' },
      { id: 'u3', name: 'Aravind Kumar', email: 'aravind@crmpro.com', password: 'aravind123', role: 'CRM Executive', status: 'Active' },
      { id: 'u4', name: 'Divya Srinivasan', email: 'divya@crmpro.com', password: 'divya123', role: 'Customer Support', status: 'Active' },
      { id: 'u5', name: 'Vignesh Raj', email: 'vignesh@crmpro.com', password: 'vignesh123', role: 'CRM Executive', status: 'Active' },
      { id: 'u6', name: 'Harini Priya', email: 'harini@crmpro.com', password: 'harini123', role: 'Sales Executive', status: 'Active' }
    ];

    const custSeed = [
      ['Suresh', 'Kumar', 'Coimbatore', 'Kovai Textiles Pvt Ltd', 'Textiles', 'Active', 'Priya Lakshmi'],
      ['Nithya', 'Lakshmi', 'Chennai', 'Marina Tech Park', 'IT Services', 'VIP', 'Karthik Raj'],
      ['Santhosh', 'Raj', 'Salem', 'Salem Steel Works', 'Manufacturing', 'Active', 'Aravind Kumar'],
      ['Harini', 'Priya', 'Madurai', 'Vaigai Logistics', 'Logistics', 'Active', 'Priya Lakshmi'],
      ['Vignesh', 'Kumar', 'Tiruchirappalli', 'Kaveri Agro Exports', 'Agriculture', 'Active', 'Vignesh Raj'],
      ['Meenakshi', 'Devi', 'Erode', 'Bhavani Handlooms', 'Retail', 'VIP', 'Priya Lakshmi'],
      ['Praveen', 'Raj', 'Bengaluru', 'Deccan Cloud Systems', 'Software', 'Active', 'Aravind Kumar'],
      ['Abinaya', 'Srinivasan', 'Kochi', 'Malabar Marine Exports', 'Shipping', 'Active', 'Divya Srinivasan'],
      ['Dinesh', 'Kumar', 'Coimbatore', 'PSG Precision Tools', 'Engineering', 'Active', 'Karthik Raj'],
      ['Kavitha', 'Murugan', 'Chennai', 'Guindy Healthcare', 'Healthcare', 'VIP', 'Priya Lakshmi'],
      ['Ramesh', 'Babu', 'Salem', 'Yercaud Coffee Estates', 'FMCG', 'Inactive', 'Aravind Kumar'],
      ['Keerthana', 'M', 'Madurai', 'Temple City Jewels', 'Retail', 'Active', 'Harini Priya'],
      ['Senthil', 'Kumar', 'Tiruppur', 'Dollar Knitwears', 'Apparel', 'Active', 'Vignesh Raj'],
      ['Anitha', 'Devi', 'Bengaluru', 'Indiranagar Designs', 'Architecture', 'Active', 'Priya Lakshmi'],
      ['Balaji', 'Krishnan', 'Coimbatore', 'Nilgiri Motors', 'Automotive', 'VIP', 'Karthik Raj']
    ];

    const customers = custSeed.map((c, i) => ({
      id: `CUST-${1001 + i}`,
      firstName: c[0],
      lastName: c[1],
      gender: i % 2 === 0 ? 'Male' : 'Female',
      dob: '1990-05-14',
      email: `${c[0].toLowerCase()}.${c[1].toLowerCase()}@example.in`,
      mobile: `+91 98422 ${String(10100 + i * 37)}`,
      altMobile: '',
      address: `${12 + i} Main Road`,
      city: c[2],
      state: c[2] === 'Bengaluru' ? 'Karnataka' : c[2] === 'Kochi' ? 'Kerala' : 'Tamil Nadu',
      pin: '641002',
      company: c[3],
      industry: c[4],
      designation: 'Director',
      type: c[5] === 'VIP' ? 'Enterprise' : 'SMB',
      assigned: c[6],
      source: i % 2 === 0 ? 'Website' : 'Referral',
      status: c[5],
      regDate: `2026-0${(i % 9) + 1}-12`,
      notes: `Priority ${c[4]} client in ${c[2]}.`
    }));

    const leads = [
      { id: 'LD-501', name: 'Arjun Kumar', email: 'arjun.k@example.in', phone: '+91 98421 22101', company: 'Coimbatore Spinners', source: 'Website', value: 185000, stage: 'New', assigned: 'Priya Lakshmi', closeDate: '2026-12-20' },
      { id: 'LD-502', name: 'Priya Sharma', email: 'priya.s@example.in', phone: '+91 98401 33202', company: 'Chennai FinServe', source: 'LinkedIn', value: 240000, stage: 'Contacted', assigned: 'Aravind Kumar', closeDate: '2026-12-24' },
      { id: 'LD-503', name: 'Vignesh Raj', email: 'vignesh.r@example.in', phone: '+91 98425 44303', company: 'Trichy Solar Grid', source: 'Referral', value: 310000, stage: 'Qualified', assigned: 'Karthik Raj', closeDate: '2026-12-28' },
      { id: 'LD-504', name: 'Nithya Devi', email: 'nithya.d@example.in', phone: '+91 98423 55404', company: 'Madurai Spices Co.', source: 'Inbound Call', value: 150000, stage: 'Proposal Sent', assigned: 'Priya Lakshmi', closeDate: '2026-12-30' },
      { id: 'LD-505', name: 'Santhosh Kumar', email: 'santhosh.k@example.in', phone: '+91 98427 66505', company: 'Salem Builders', source: 'Website', value: 420000, stage: 'Negotiation', assigned: 'Vignesh Raj', closeDate: '2027-01-05' },
      { id: 'LD-506', name: 'Meena Lakshmi', email: 'meena.l@example.in', phone: '+91 98429 77606', company: 'Erode Organics', source: 'Referral', value: 195000, stage: 'Converted', assigned: 'Priya Lakshmi', closeDate: '2026-12-04' },
      { id: 'LD-507', name: 'Karthik S', email: 'karthik.s@example.in', phone: '+91 98420 88707', company: 'Pollachi Agro', source: 'Cold Call', value: 95000, stage: 'Lost', assigned: 'Aravind Kumar', closeDate: '2026-11-28' }
    ];

    const interactions = [
      { id: 'INT-1', customerId: 'CUST-1001', customerName: 'Suresh Kumar', type: 'Phone Call', date: '2026-12-07', time: '10:30', employee: 'Priya Lakshmi', desc: 'Discussed new service requirements.', followupDate: '2026-12-10', status: 'Completed' },
      { id: 'INT-2', customerId: 'CUST-1002', customerName: 'Nithya Lakshmi', type: 'Meeting', date: '2026-12-06', time: '15:00', employee: 'Karthik Raj', desc: 'Quarterly enterprise CRM renewal review in Chennai.', followupDate: '2026-12-12', status: 'Scheduled' },
      { id: 'INT-3', customerId: 'CUST-1003', customerName: 'Santhosh Raj', type: 'WhatsApp', date: '2026-12-05', time: '11:15', employee: 'Aravind Kumar', desc: 'Shared updated quotation PDF for Salem Steel Works.', followupDate: '2026-12-09', status: 'Pending' },
      { id: 'INT-4', customerId: 'CUST-1004', customerName: 'Harini Priya', type: 'Email', date: '2026-12-04', time: '16:45', employee: 'Divya Srinivasan', desc: 'Resolved onboarding ticket and sent user guide.', followupDate: '', status: 'Completed' }
    ];

    const activities = [
      { id: 'a1', text: 'Priya Lakshmi logged a Phone Call with Suresh Kumar', time: '15 mins ago' },
      { id: 'a2', text: 'Karthik Raj scheduled renewal meeting with Nithya Lakshmi', time: '1 hour ago' },
      { id: 'a3', text: 'Meena Lakshmi lead marked as Converted (₹1,95,000)', time: '3 hours ago' },
      { id: 'a4', text: 'Aravind Kumar added follow-up for Santhosh Raj', time: 'Yesterday' }
    ];

    const notifications = [
      { id: 'n1', text: 'Follow-up due: Santhosh Raj (Salem Steel Works)', time: 'Today', unread: true },
      { id: 'n2', text: 'New Lead assigned: Arjun Kumar (₹1,85,000)', time: '1 hour ago', unread: true },
      { id: 'n3', text: 'Renewal meeting with Nithya Lakshmi on Dec 12', time: '3 hours ago', unread: true }
    ];

    return { users, customers, leads, interactions, activities, notifications };
  }

  // ==================== STATE ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    const seed = createSeedState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  let state = loadState();
  const saveState = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const formatINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function toast(msg, isErr = false) {
    const el = document.createElement('div');
    el.className = `toast ${isErr ? 'error' : ''}`;
    el.textContent = msg;
    $('#toast-container').appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function openConfirm(title, msg, onOk) {
    $('#confirm-title').textContent = title;
    $('#confirm-message').textContent = msg;
    confirmCallback = onOk;
    $('#confirm-modal').classList.remove('hidden');
  }

  function addActivity(text) {
    state.activities.unshift({ id: 'a' + Date.now(), text, time: 'Just now' });
    state.activities = state.activities.slice(0, 12);
    state.notifications.unshift({ id: 'n' + Date.now(), text, time: 'Just now', unread: true });
    state.notifications = state.notifications.slice(0, 15);
    saveState();
    renderNotifications();
    if (notificationsEnabled) toast(text);
  }

  function downloadCSV(filename, headers, rows) {
    const csv = [headers.join(','), ...rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast(`Exported ${filename}`);
  }

  function renderChart(id, cfg) {
    if (typeof Chart === 'undefined') return;
    const canvas = document.getElementById(id);
    if (!canvas) return;
    if (charts[id]) charts[id].destroy();
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    Chart.defaults.color = isDark ? '#94A3B8' : '#64748B';
    Chart.defaults.borderColor = isDark ? '#334155' : '#E2E8F0';
    charts[id] = new Chart(canvas, cfg);
  }

  function badgeClass(val) {
    const s = String(val || '').toLowerCase();
    if (['active', 'vip', 'converted', 'completed'].includes(s)) return 'badge-green';
    if (['lost', 'inactive'].includes(s)) return 'badge-red';
    return 'badge-amber';
  }

  // ==================== AUTH & ROLES ====================
  function showApp() {
    $('#auth-view').classList.add('hidden');
    $('#app-shell').classList.remove('hidden');
    const initials = currentUser.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    $('#sidebar-avatar').textContent = initials;
    $('#sidebar-username').textContent = currentUser.name;
    $('#sidebar-role').textContent = currentUser.role;

    $$('.nav-item').forEach((btn) => {
      const allowed = (btn.dataset.roles || '').split(',');
      btn.classList.toggle('hidden', !allowed.includes(currentUser.role));
    });
    renderNotifications();
    populateSelects();
    navigateTo('dashboard');
  }

  function showAuth() {
    $('#app-shell').classList.add('hidden');
    $('#auth-view').classList.remove('hidden');
  }

  // ==================== NAVIGATION ====================
  const TITLES = {
    dashboard: 'Dashboard',
    customers: 'Customer Management',
    'add-customer': 'Customer Registration',
    'customer-detail': 'Customer Profile',
    interactions: 'Interaction & Activity Log',
    leads: 'Leads Pipeline',
    reports: 'Reports & Analytics',
    users: 'User Management',
    settings: 'System Settings'
  };

  function navigateTo(sec) {
    const navBtn = $(`.nav-item[data-section="${sec}"]`);
    if (navBtn && !(navBtn.dataset.roles || '').split(',').includes(currentUser.role)) {
      return toast('Access restricted for your role.', true);
    }
    $$('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.section === sec));
    $$('.page-section').forEach((s) => s.classList.toggle('active', s.id === `section-${sec}`));
    $('#page-title').textContent = TITLES[sec] || 'Dashboard';
    $('#sidebar').classList.remove('open');
    $('#sidebar-backdrop').classList.remove('open');

    if (sec === 'dashboard') renderDashboard();
    else if (sec === 'customers') renderCustomers();
    else if (sec === 'interactions') renderInteractions();
    else if (sec === 'leads') renderLeads();
    else if (sec === 'reports') renderReports();
    else if (sec === 'users') renderUsers();
    else if (sec === 'settings') renderSettings();
  }

  function populateSelects() {
    const empOpts = state.users.map((u) => `<option value="${esc(u.name)}">${esc(u.name)} (${esc(u.role)})</option>`).join('');
    $('#cf-assigned').innerHTML = empOpts;
    $('#int-emp').innerHTML = empOpts;
    $('#ld-emp').innerHTML = empOpts;
    $('#int-customer').innerHTML = state.customers.map((c) => `<option value="${c.id}">${esc(c.firstName + ' ' + c.lastName)} – ${esc(c.company)}</option>`).join('');
  }

  // ==================== DASHBOARD ====================
  function renderDashboard() {
    const mult = dashRange === 'today' ? 0.08 : dashRange === 'week' ? 0.25 : dashRange === 'month' ? 0.55 : 1;
    const custDelta = state.customers.length - 15;
    const activeDelta = state.customers.filter((c) => c.status !== 'Inactive').length - 14;
    const leadDelta = state.leads.length - 7;
    const convDelta = state.leads.filter((l) => l.stage === 'Converted').length - 1;
    const pendDelta = state.interactions.filter((i) => i.status !== 'Completed').length - 2;
    const revDelta = state.leads.filter((l) => l.stage === 'Converted').reduce((s, l) => s + Number(l.value || 0), 0) - 195000;

    const kpis = [
      { label: 'Total Customers', val: Math.round((1250 + custDelta) * mult).toLocaleString('en-IN'), icon: 'fa-users', cls: 'indigo' },
      { label: 'Active Customers', val: Math.round((980 + activeDelta) * mult).toLocaleString('en-IN'), icon: 'fa-user-check', cls: 'green' },
      { label: 'Total Leads', val: Math.round((320 + leadDelta) * mult).toLocaleString('en-IN'), icon: 'fa-funnel-dollar', cls: 'indigo' },
      { label: 'Converted Leads', val: Math.round((185 + convDelta) * mult).toLocaleString('en-IN'), icon: 'fa-trophy', cls: 'green' },
      { label: 'Pending Follow-ups', val: Math.max(0, Math.round((24 + pendDelta) * mult)), icon: 'fa-clock', cls: 'amber' },
      { label: 'Total Revenue', val: formatINR(Math.round((1250000 + revDelta) * mult)), icon: 'fa-indian-rupee-sign', cls: 'green' }
    ];

    $('#dashboard-stats-grid').innerHTML = kpis
      .map((k) => `<div class="stat-card"><div class="stat-top"><span class="stat-label">${k.label}</span><div class="stat-icon ${k.cls}"><i class="fa-solid ${k.icon}"></i></div></div><div class="stat-value">${k.val}</div></div>`)
      .join('');

    $('#dash-recent-customers').innerHTML = state.customers
      .slice(0, 5)
      .map((c) => `<tr style="cursor:pointer;" data-view-cust="${c.id}"><td><strong>${esc(c.firstName + ' ' + c.lastName)}</strong></td><td>${esc(c.company)}</td><td>${esc(c.city)}</td><td><span class="status-badge ${badgeClass(c.status)}">${c.status}</span></td></tr>`)
      .join('');

    const followups = state.interactions.filter((i) => i.status !== 'Completed').slice(0, 4);
    $('#dash-followups-list').innerHTML = followups.length
      ? followups.map((f) => `<div class="list-row"><div><strong>${esc(f.customerName)}</strong><div class="text-muted">${esc(f.type)} &bull; ${esc(f.employee)}</div></div><span class="status-badge badge-amber">${f.followupDate || f.date}</span></div>`).join('')
      : '<p class="text-muted">All follow-ups completed!</p>';

    const reps = ['Priya Lakshmi', 'Karthik Raj', 'Aravind Kumar', 'Vignesh Raj'];
    $('#dash-sales-perf').innerHTML = reps
      .map((r, i) => {
        const pct = [88, 82, 74, 68][i];
        return `<div><div style="display:flex;justify-content:space-between;font-size:0.84rem;"><strong>${r}</strong><span>${pct}% Target</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div>`;
      })
      .join('');

    $('#dash-recent-activities').innerHTML = state.activities
      .slice(0, 5)
      .map((a) => `<div class="list-row"><span>${esc(a.text)}</span><span class="text-muted">${a.time}</span></div>`)
      .join('');

    renderChart('dash-growth-chart', {
      type: 'line',
      data: { labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], datasets: [{ label: 'Customers', data: [980, 1040, 1095, 1150, 1205, 1250 + custDelta], borderColor: '#4F46E5', backgroundColor: 'rgba(79,70,229,0.12)', fill: true, tension: 0.35 }] },
      options: { responsive: true, maintainAspectRatio: false }
    });

    const stageCounts = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Converted'].map((s) => state.leads.filter((l) => l.stage === s).length);
    renderChart('dash-lead-chart', {
      type: 'doughnut',
      data: { labels: ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Converted'], datasets: [{ data: stageCounts, backgroundColor: ['#6366F1', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899', '#16A34A'] }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });

    renderChart('dash-revenue-chart', {
      type: 'bar',
      data: { labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], datasets: [{ label: 'Revenue (₹ Lakhs)', data: [1.6, 1.8, 2.0, 2.1, 2.4, 2.6], backgroundColor: '#4F46E5', borderRadius: 6 }] },
      options: { responsive: true, maintainAspectRatio: false }
    });
  }

  // ==================== CUSTOMERS ====================
  function getFilteredCustomers() {
    const q = $('#cust-search').value.trim().toLowerCase();
    const loc = $('#cust-filter-location').value;
    const st = $('#cust-filter-status').value;
    const sort = $('#cust-sort').value;

    const list = state.customers.filter((c) => {
      const full = `${c.firstName} ${c.lastName}`.toLowerCase();
      return (!q || full.includes(q) || c.company.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)) && (!loc || c.city === loc) && (!st || c.status === st);
    });

    list.sort((a, b) => {
      const na = `${a.firstName} ${a.lastName}`;
      const nb = `${b.firstName} ${b.lastName}`;
      if (sort === 'name-asc') return na.localeCompare(nb);
      if (sort === 'name-desc') return nb.localeCompare(na);
      return b.regDate.localeCompare(a.regDate);
    });
    return list;
  }

  function renderCustomers() {
    const list = getFilteredCustomers();
    const totalPages = Math.max(1, Math.ceil(list.length / CUST_PAGE_SIZE));
    if (currentCustPage > totalPages) currentCustPage = totalPages;
    const slice = list.slice((currentCustPage - 1) * CUST_PAGE_SIZE, currentCustPage * CUST_PAGE_SIZE);

    const tbody = $('#customers-table-body');
    tbody.innerHTML = slice.length
      ? slice
          .map(
            (c) => `
        <tr>
          <td><strong>${c.id}</strong></td>
          <td><button type="button" class="link-btn" data-view-cust="${c.id}">${esc(c.firstName + ' ' + c.lastName)}</button></td>
          <td>${esc(c.email)}</td>
          <td>${esc(c.mobile)}</td>
          <td>${esc(c.company)}</td>
          <td>${esc(c.city)}</td>
          <td><span class="status-badge ${badgeClass(c.status)}">${c.status}</span></td>
          <td>${esc(c.assigned)}</td>
          <td>
            <div class="table-actions">
              <button type="button" class="icon-btn" data-view-cust="${c.id}" title="View"><i class="fa-regular fa-eye"></i></button>
              <button type="button" class="icon-btn" data-edit-cust="${c.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
              <button type="button" class="icon-btn" data-del-cust="${c.id}" title="Delete"><i class="fa-solid fa-trash text-red"></i></button>
            </div>
          </td>
        </tr>`
          )
          .join('')
      : '<tr><td colspan="9" style="text-align:center;padding:30px;">No customers match your filters.</td></tr>';

    $('#customers-pagination').innerHTML = `
      <span class="text-muted">Showing ${slice.length} of ${list.length} customers (Page ${currentCustPage} of ${totalPages})</span>
      <div class="page-btns">
        <button type="button" class="btn btn-outline btn-sm" id="cust-prev-pg" ${currentCustPage <= 1 ? 'disabled' : ''}>Prev</button>
        <button type="button" class="btn btn-outline btn-sm" id="cust-next-pg" ${currentCustPage >= totalPages ? 'disabled' : ''}>Next</button>
      </div>`;
    $('#cust-prev-pg')?.addEventListener('click', () => { currentCustPage--; renderCustomers(); });
    $('#cust-next-pg')?.addEventListener('click', () => { currentCustPage++; renderCustomers(); });
  }

  function openCustomerEdit(c = null) {
    $('#cust-form-title').textContent = c ? `Edit Customer (${c.id})` : 'Add New Customer';
    $('#cf-id').value = c ? c.id : '';
    $('#cf-first').value = c ? c.firstName : '';
    $('#cf-last').value = c ? c.lastName : '';
    $('#cf-gender').value = c ? c.gender : 'Male';
    $('#cf-dob').value = c ? c.dob : '';
    $('#cf-email').value = c ? c.email : '';
    $('#cf-mobile').value = c ? c.mobile : '';
    $('#cf-alt').value = c ? c.altMobile || '' : '';
    $('#cf-address').value = c ? c.address : '';
    $('#cf-city').value = c ? c.city : 'Coimbatore';
    $('#cf-state').value = c ? c.state : 'Tamil Nadu';
    $('#cf-pin').value = c ? c.pin : '641002';
    $('#cf-company').value = c ? c.company : '';
    $('#cf-industry').value = c ? c.industry : '';
    $('#cf-designation').value = c ? c.designation : '';
    $('#cf-type').value = c ? c.type : 'SMB';
    $('#cf-assigned').value = c ? c.assigned : state.users[0].name;
    $('#cf-source').value = c ? c.source : 'Website';
    $('#cf-status').value = c ? c.status : 'Active';
    $('#cf-notes').value = c ? c.notes || '' : '';
    navigateTo('add-customer');
  }

  function openCustomerDetail(custId) {
    const c = state.customers.find((x) => x.id === custId);
    if (!c) return;
    const custInts = state.interactions.filter((i) => i.customerId === c.id || i.customerName === `${c.firstName} ${c.lastName}`);
    const initials = (c.firstName[0] + c.lastName[0]).toUpperCase();

    $('#customer-detail-container').innerHTML = `
      <div class="card">
        <div class="card-header">
          <div style="display:flex;align-items:center;gap:14px;">
            <div class="user-avatar" style="width:52px;height:52px;font-size:1.1rem;">${initials}</div>
            <div>
              <h2>${esc(c.firstName + ' ' + c.lastName)}</h2>
              <span class="text-muted">${c.id} &bull; ${esc(c.company)} &bull; Registered ${c.regDate}</span>
            </div>
          </div>
          <div class="btn-group">
            <button type="button" class="btn btn-outline btn-sm" data-edit-cust="${c.id}"><i class="fa-solid fa-pen"></i> Edit Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="cd-add-int"><i class="fa-solid fa-phone"></i> Add Interaction</button>
            <button type="button" class="btn btn-primary btn-sm" id="cd-add-lead"><i class="fa-solid fa-plus"></i> Create Lead</button>
            <button type="button" class="btn btn-outline-danger btn-sm" data-del-cust="${c.id}"><i class="fa-solid fa-trash"></i> Delete</button>
          </div>
        </div>
        <div class="grid-2">
          <div>
            <h4 class="form-section-title">Contact Information</h4>
            <p><strong>Email:</strong> ${esc(c.email)}</p>
            <p><strong>Mobile:</strong> ${esc(c.mobile)}</p>
            <p><strong>Address:</strong> ${esc(c.address)}, ${esc(c.city)}, ${esc(c.state)} - ${c.pin}</p>
          </div>
          <div>
            <h4 class="form-section-title">Business Details</h4>
            <p><strong>Industry:</strong> ${esc(c.industry)} (${esc(c.type)})</p>
            <p><strong>Assigned To:</strong> ${esc(c.assigned)}</p>
            <p><strong>Status:</strong> <span class="status-badge ${badgeClass(c.status)}">${c.status}</span></p>
          </div>
        </div>
        <div style="margin-top:14px;"><strong>Notes:</strong> <span class="text-muted">${esc(c.notes || 'None')}</span></div>
      </div>

      <div class="card">
        <h3>Interaction History (${custInts.length})</h3>
        <div class="timeline-list" style="margin-top:12px;">
          ${custInts.length ? custInts.map((i) => `<div class="timeline-card"><div><strong>${esc(i.type)}</strong> &bull; ${i.date} ${i.time}<p>${esc(i.desc)}</p></div><span class="status-badge ${badgeClass(i.status)}">${i.status}</span></div>`).join('') : '<p class="text-muted">No interactions recorded yet.</p>'}
        </div>
      </div>
    `;
    navigateTo('customer-detail');

    $('#cd-add-int').addEventListener('click', () => openInteractionModal(null, c.id));
    $('#cd-add-lead').addEventListener('click', () => openLeadModal(null, c));
  }

  // ==================== INTERACTIONS ====================
  function renderInteractions() {
    const q = $('#int-search').value.trim().toLowerCase();
    const type = $('#int-filter-type').value;
    const list = state.interactions.filter((i) => (!q || i.customerName.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)) && (!type || i.type === type));

    $('#interactions-timeline').innerHTML = list.length
      ? list
          .map(
            (i) => `
        <div class="timeline-card">
          <div>
            <span class="chip chip-indigo">${esc(i.type)}</span>
            <strong style="margin-left:8px;">${esc(i.customerName)}</strong>
            <span class="text-muted"> &bull; ${i.date} ${i.time} &bull; Assigned: ${esc(i.employee)}</span>
            <p style="margin-top:8px;">${esc(i.desc)}</p>
            ${i.followupDate ? `<small class="text-muted">Next Follow-up: ${i.followupDate}</small>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="status-badge ${badgeClass(i.status)}">${i.status}</span>
            <button type="button" class="icon-btn" data-edit-int="${i.id}"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="icon-btn" data-del-int="${i.id}"><i class="fa-solid fa-trash text-red"></i></button>
          </div>
        </div>`
          )
          .join('')
      : '<div class="card" style="text-align:center;padding:30px;">No interactions found.</div>';
  }

  function openInteractionModal(item = null, presetCustId = null) {
    populateSelects();
    $('#int-modal-title').textContent = item ? 'Edit Interaction' : 'Add Interaction';
    $('#int-id').value = item ? item.id : '';
    $('#int-customer').value = item ? item.customerId : presetCustId || state.customers[0]?.id;
    $('#int-type').value = item ? item.type : 'Phone Call';
    $('#int-date').value = item ? item.date : new Date().toISOString().slice(0, 10);
    $('#int-time').value = item ? item.time : '10:30';
    $('#int-status').value = item ? item.status : 'Completed';
    $('#int-emp').value = item ? item.employee : state.users[0].name;
    $('#int-followup').value = item ? item.followupDate || '' : '';
    $('#int-desc').value = item ? item.desc : '';
    $('#interaction-modal').classList.remove('hidden');
  }

  // ==================== LEADS & KANBAN ====================
  function renderLeads() {
    const q = $('#lead-search').value.trim().toLowerCase();
    const st = $('#lead-filter-stage').value;
    const list = state.leads.filter((l) => (!q || l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q)) && (!st || l.stage === st));

    $('#leads-table-wrap').classList.toggle('hidden', currentLeadView !== 'table');
    $('#leads-kanban-wrap').classList.toggle('hidden', currentLeadView !== 'kanban');

    $('#leads-table-body').innerHTML = list.length
      ? list
          .map(
            (l) => `
        <tr>
          <td><strong>${l.id}</strong></td>
          <td>${esc(l.name)}<br><span class="text-muted">${esc(l.email)}</span></td>
          <td>${esc(l.company)}</td>
          <td>${esc(l.source)}</td>
          <td><strong>${formatINR(l.value)}</strong></td>
          <td>
            <select class="lead-stage-sel" data-lead-stage="${l.id}" style="width:auto;padding:4px 8px;">
              ${['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Converted', 'Lost'].map((s) => `<option value="${s}" ${l.stage === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </td>
          <td>${esc(l.assigned)}</td>
          <td>${l.closeDate}</td>
          <td>
            <div class="table-actions">
              ${l.stage !== 'Converted' ? `<button type="button" class="btn btn-outline btn-sm" data-convert-lead="${l.id}">Convert</button>` : ''}
              <button type="button" class="icon-btn" data-edit-lead="${l.id}"><i class="fa-solid fa-pen"></i></button>
              <button type="button" class="icon-btn" data-del-lead="${l.id}"><i class="fa-solid fa-trash text-red"></i></button>
            </div>
          </td>
        </tr>`
          )
          .join('')
      : '<tr><td colspan="9" style="text-align:center;padding:30px;">No leads found.</td></tr>';

    const stages = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Converted', 'Lost'];
    $('#leads-kanban-wrap').innerHTML = stages
      .map((stage) => {
        const cards = list.filter((l) => l.stage === stage);
        return `
        <div class="kanban-col">
          <div class="kanban-col-head"><span>${stage}</span><span class="chip chip-indigo">${cards.length}</span></div>
          ${cards
            .map(
              (l) => `
            <div class="kanban-card">
              <strong>${esc(l.name)}</strong>
              <div class="text-muted">${esc(l.company)}</div>
              <div style="margin:6px 0;font-weight:700;color:var(--indigo);">${formatINR(l.value)}</div>
              ${stage !== 'Converted' ? `<button type="button" class="btn btn-outline btn-sm btn-block" data-convert-lead="${l.id}">Convert to Customer</button>` : ''}
            </div>`
            )
            .join('')}
        </div>`;
      })
      .join('');
  }

  function openLeadModal(lead = null, presetCust = null) {
    populateSelects();
    $('#lead-modal-title').textContent = lead ? `Edit Lead (${lead.id})` : 'Add New Lead';
    $('#ld-id').value = lead ? lead.id : '';
    $('#ld-name').value = lead ? lead.name : presetCust ? `${presetCust.firstName} ${presetCust.lastName}` : '';
    $('#ld-company').value = lead ? lead.company : presetCust ? presetCust.company : '';
    $('#ld-email').value = lead ? lead.email : presetCust ? presetCust.email : '';
    $('#ld-phone').value = lead ? lead.phone : presetCust ? presetCust.mobile : '';
    $('#ld-source').value = lead ? lead.source : 'Website';
    $('#ld-value').value = lead ? lead.value : 150000;
    $('#ld-stage').value = lead ? lead.stage : 'New';
    $('#ld-emp').value = lead ? lead.assigned : state.users[0].name;
    $('#ld-close').value = lead ? lead.closeDate : '2026-12-30';
    $('#lead-modal').classList.remove('hidden');
  }

  function convertLeadToCustomer(leadId) {
    const l = state.leads.find((x) => x.id === leadId);
    if (!l || l.stage === 'Converted') return;
    l.stage = 'Converted';
    const parts = l.name.split(' ');
    const newCust = {
      id: `CUST-${1001 + state.customers.length}`,
      firstName: parts[0] || l.name,
      lastName: parts.slice(1).join(' ') || 'S',
      gender: 'Male',
      dob: '',
      email: l.email,
      mobile: l.phone,
      altMobile: '',
      address: 'Avinashi Road',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      pin: '641004',
      company: l.company,
      industry: 'Business Services',
      designation: 'Decision Maker',
      type: 'Enterprise',
      assigned: l.assigned,
      source: l.source,
      status: 'Active',
      regDate: new Date().toISOString().slice(0, 10),
      notes: `Converted from Lead ${l.id} (${formatINR(l.value)})`
    };
    state.customers.unshift(newCust);
    saveState();
    addActivity(`Converted lead ${l.name} (${l.company}) into Customer ${newCust.id}`);
    renderLeads();
  }

  // ==================== REPORTS, USERS, SETTINGS ====================
  function renderReports() {
    const statusCounts = ['Active', 'VIP', 'Inactive'].map((s) => state.customers.filter((c) => c.status === s).length);
    renderChart('rep-status-chart', { type: 'pie', data: { labels: ['Active', 'VIP', 'Inactive'], datasets: [{ data: statusCounts, backgroundColor: ['#16A34A', '#4F46E5', '#EF4444'] }] }, options: { responsive: true, maintainAspectRatio: false } });

    const stages = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Converted', 'Lost'];
    renderChart('rep-lead-chart', { type: 'bar', data: { labels: stages, datasets: [{ label: 'Leads', data: stages.map((s) => state.leads.filter((l) => l.stage === s).length), backgroundColor: '#4F46E5', borderRadius: 6 }] }, options: { responsive: true, maintainAspectRatio: false } });

    const intTypes = ['Phone Call', 'Email', 'Meeting', 'WhatsApp', 'Follow-up'];
    renderChart('rep-interaction-chart', { type: 'doughnut', data: { labels: intTypes, datasets: [{ data: intTypes.map((t) => state.interactions.filter((i) => i.type === t).length), backgroundColor: ['#4F46E5', '#16A34A', '#F59E0B', '#0EA5E9', '#8B5CF6'] }] }, options: { responsive: true, maintainAspectRatio: false } });

    renderChart('rep-revenue-chart', { type: 'line', data: { labels: ['Q1', 'Q2', 'Q3', 'Q4'], datasets: [{ label: 'Revenue (₹ Lakhs)', data: [2.4, 3.1, 3.3, 3.7], borderColor: '#16A34A', tension: 0.3 }] }, options: { responsive: true, maintainAspectRatio: false } });
  }

  function renderUsers() {
    $('#users-table-body').innerHTML = state.users
      .map(
        (u) => `
      <tr>
        <td><strong>${esc(u.name)}</strong></td>
        <td>${esc(u.email)}</td>
        <td><span class="chip chip-indigo">${esc(u.role)}</span></td>
        <td><span class="status-badge ${badgeClass(u.status)}">${u.status}</span></td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-outline btn-sm" data-toggle-user="${u.id}">${u.status === 'Active' ? 'Deactivate' : 'Activate'}</button>
            <button type="button" class="icon-btn" data-edit-user="${u.id}"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="icon-btn" data-del-user="${u.id}"><i class="fa-solid fa-trash text-red"></i></button>
          </div>
        </td>
      </tr>`
      )
      .join('');
  }

  function renderSettings() {
    $('#set-name').value = currentUser.name;
    $('#set-email').value = currentUser.email;
  }

  function renderNotifications() {
    const unread = state.notifications.filter((n) => n.unread).length;
    $('#notif-badge').textContent = unread;
    $('#notif-badge').classList.toggle('hidden', unread === 0);
    $('#notification-list').innerHTML = state.notifications.map((n) => `<div class="notif-item ${n.unread ? 'unread' : ''}"><strong>${esc(n.text)}</strong><div class="text-muted">${n.time}</div></div>`).join('');
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    // Auth
    $$('.auth-tab').forEach((t) => t.addEventListener('click', () => {
      $$('.auth-tab').forEach((x) => x.classList.remove('active'));
      t.classList.add('active');
      $('#login-form').classList.toggle('active', t.dataset.authTab === 'login');
      $('#register-form').classList.toggle('active', t.dataset.authTab === 'register');
    }));
    $$('.demo-pill').forEach((p) => p.addEventListener('click', () => {
      $('#login-email').value = p.dataset.email;
      $('#login-password').value = p.dataset.pass;
      $('#login-form').dispatchEvent(new Event('submit'));
    }));
    $('#forgot-pw-btn').addEventListener('click', () => toast('Demo mode: Use admin@crmpro.com / admin123'));
    $('#login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#login-email').value.trim();
      const pw = $('#login-password').value.trim();
      const u = state.users.find((x) => x.email.toLowerCase() === email.toLowerCase() && x.password === pw && x.status === 'Active');
      if (!u) return toast('Invalid credentials or inactive account.', true);
      currentUser = u;
      localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      toast(`Welcome, ${u.name}!`);
      showApp();
    });
    $('#register-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#reg-name').value.trim();
      const email = $('#reg-email').value.trim();
      const pw = $('#reg-password').value;
      if (!name || !/\S+@\S+\.\S+/.test(email) || pw.length < 6) return toast('Fill all fields (min 6 char password).', true);
      const nu = { id: 'u' + Date.now(), name, email, password: pw, role: $('#reg-role').value, status: 'Active' };
      state.users.push(nu);
      saveState();
      currentUser = nu;
      localStorage.setItem(SESSION_KEY, JSON.stringify(nu));
      showApp();
    });
    $('#logout-btn').addEventListener('click', () => {
      currentUser = null;
      localStorage.removeItem(SESSION_KEY);
      showAuth();
    });

    // Navigation & Sidebar
    $$('.nav-item').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.section === 'add-customer') openCustomerEdit(null);
      else navigateTo(b.dataset.section);
    }));
    $$('[data-nav]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.nav === 'add-customer') openCustomerEdit(null);
      else navigateTo(b.dataset.nav);
    }));
    $('#mobile-menu-btn').addEventListener('click', () => { $('#sidebar').classList.add('open'); $('#sidebar-backdrop').classList.add('open'); });
    $('#sidebar-close').addEventListener('click', () => { $('#sidebar').classList.remove('open'); $('#sidebar-backdrop').classList.remove('open'); });
    $('#sidebar-backdrop').addEventListener('click', () => { $('#sidebar').classList.remove('open'); $('#sidebar-backdrop').classList.remove('open'); });

    // Theme & Notifications & Search
    const toggleTheme = () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(THEME_KEY, next);
      renderDashboard();
    };
    $('#theme-toggle-btn').addEventListener('click', toggleTheme);
    $('#set-theme-btn').addEventListener('click', toggleTheme);
    $('#notification-btn').addEventListener('click', (e) => { e.stopPropagation(); $('#notification-panel').classList.toggle('hidden'); });
    $('#mark-all-read-btn').addEventListener('click', () => { state.notifications.forEach((n) => (n.unread = false)); saveState(); renderNotifications(); });

    $('#global-search-input').addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      const box = $('#global-search-results');
      if (!q) return box.classList.add('hidden');
      const hits = [
        ...state.customers.filter((c) => `${c.firstName} ${c.lastName} ${c.company}`.toLowerCase().includes(q)).map((c) => ({ label: `${c.firstName} ${c.lastName}`, tag: 'Customer', fn: () => openCustomerDetail(c.id) })),
        ...state.leads.filter((l) => `${l.name} ${l.company}`.toLowerCase().includes(q)).map((l) => ({ label: l.name, tag: 'Lead', fn: () => navigateTo('leads') }))
      ].slice(0, 6);
      box.innerHTML = hits.length ? hits.map((h, i) => `<div class="search-hit" data-gsearch="${i}"><span>${esc(h.label)}</span><span class="chip chip-indigo">${h.tag}</span></div>`).join('') : '<div class="search-hit text-muted">No matches</div>';
      box.querySelectorAll('[data-gsearch]').forEach((el) => el.addEventListener('click', () => { hits[Number(el.dataset.gsearch)].fn(); box.classList.add('hidden'); }));
      box.classList.remove('hidden');
    });

    // Dashboard filters & quick actions
    $$('#dash-date-pills .pill').forEach((p) => p.addEventListener('click', () => {
      $$('#dash-date-pills .pill').forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      dashRange = p.dataset.range;
      renderDashboard();
    }));
    $$('[data-quick]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.quick === 'add-interaction') openInteractionModal();
      else if (b.dataset.quick === 'add-lead') openLeadModal();
    }));

    // Customer Form & Filters
    ['#cust-search', '#cust-filter-location', '#cust-filter-status', '#cust-sort'].forEach((s) => $(s).addEventListener('input', () => { currentCustPage = 1; renderCustomers(); }));
    $('#cf-reset-btn').addEventListener('click', () => $('#customer-form').reset());
    $('#customer-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#cf-id').value;
      const firstName = $('#cf-first').value.trim();
      const lastName = $('#cf-last').value.trim();
      const email = $('#cf-email').value.trim();
      const mobile = $('#cf-mobile').value.trim();
      const company = $('#cf-company').value.trim();
      if (!firstName || !lastName || !/\S+@\S+\.\S+/.test(email) || !mobile || !company) return toast('Please complete all required customer fields.', true);

      const payload = {
        id: id || `CUST-${1001 + state.customers.length}`,
        firstName,
        lastName,
        gender: $('#cf-gender').value,
        dob: $('#cf-dob').value,
        email,
        mobile,
        altMobile: $('#cf-alt').value,
        address: $('#cf-address').value.trim(),
        city: $('#cf-city').value.trim(),
        state: $('#cf-state').value.trim(),
        pin: $('#cf-pin').value.trim(),
        company,
        industry: $('#cf-industry').value.trim(),
        designation: $('#cf-designation').value.trim(),
        type: $('#cf-type').value,
        assigned: $('#cf-assigned').value,
        source: $('#cf-source').value,
        status: $('#cf-status').value,
        regDate: new Date().toISOString().slice(0, 10),
        notes: $('#cf-notes').value.trim()
      };
      if (id) {
        const idx = state.customers.findIndex((x) => x.id === id);
        if (idx > -1) state.customers[idx] = { ...state.customers[idx], ...payload };
        addActivity(`Updated customer ${firstName} ${lastName}`);
      } else {
        state.customers.unshift(payload);
        addActivity(`Added new customer ${firstName} ${lastName} (${company})`);
      }
      saveState();
      navigateTo('customers');
    });
    $('#export-customers-csv').addEventListener('click', () => {
      downloadCSV('crmpro_customers.csv', ['ID', 'Name', 'Email', 'Mobile', 'Company', 'City', 'Status', 'Assigned'], state.customers.map((c) => [c.id, `${c.firstName} ${c.lastName}`, c.email, c.mobile, c.company, c.city, c.status, c.assigned]));
    });

    // Interactions, Leads, Users Forms
    $('#add-interaction-btn').addEventListener('click', () => openInteractionModal());
    ['#int-search', '#int-filter-type'].forEach((s) => $(s).addEventListener('input', renderInteractions));
    $('#interaction-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#int-id').value;
      const cid = $('#int-customer').value;
      const cust = state.customers.find((c) => c.id === cid);
      const payload = {
        id: id || 'INT-' + Date.now(),
        customerId: cid,
        customerName: cust ? `${cust.firstName} ${cust.lastName}` : 'Customer',
        type: $('#int-type').value,
        date: $('#int-date').value,
        time: $('#int-time').value,
        status: $('#int-status').value,
        employee: $('#int-emp').value,
        followupDate: $('#int-followup').value,
        desc: $('#int-desc').value.trim()
      };
      if (!payload.desc) return toast('Description is required.', true);
      if (id) {
        const idx = state.interactions.findIndex((x) => x.id === id);
        if (idx > -1) state.interactions[idx] = payload;
      } else {
        state.interactions.unshift(payload);
        addActivity(`${payload.employee} logged ${payload.type} with ${payload.customerName}`);
      }
      saveState();
      $('#interaction-modal').classList.add('hidden');
      renderInteractions();
    });

    $('#add-lead-btn').addEventListener('click', () => openLeadModal());
    ['#lead-search', '#lead-filter-stage'].forEach((s) => $(s).addEventListener('input', renderLeads));
    $$('[data-lead-view]').forEach((b) => b.addEventListener('click', () => {
      currentLeadView = b.dataset.leadView;
      $$('[data-lead-view]').forEach((x) => x.classList.toggle('active', x === b));
      renderLeads();
    }));
    $('#lead-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#ld-id').value;
      const payload = {
        id: id || `LD-${501 + state.leads.length}`,
        name: $('#ld-name').value.trim(),
        company: $('#ld-company').value.trim(),
        email: $('#ld-email').value.trim(),
        phone: $('#ld-phone').value.trim(),
        source: $('#ld-source').value,
        value: Number($('#ld-value').value),
        stage: $('#ld-stage').value,
        assigned: $('#ld-emp').value,
        closeDate: $('#ld-close').value
      };
      if (!payload.name || !payload.company || !payload.email) return toast('Fill all required lead fields.', true);
      if (id) {
        const idx = state.leads.findIndex((x) => x.id === id);
        if (idx > -1) state.leads[idx] = payload;
      } else {
        state.leads.unshift(payload);
        addActivity(`Added lead ${payload.name} (${formatINR(payload.value)})`);
      }
      saveState();
      $('#lead-modal').classList.add('hidden');
      renderLeads();
    });

    $('#add-user-btn').addEventListener('click', () => {
      $('#user-modal-title').textContent = 'Add Team User';
      $('#user-form').reset();
      $('#usr-id').value = '';
      $('#user-modal').classList.remove('hidden');
    });
    $('#user-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#usr-id').value;
      const name = $('#usr-name').value.trim();
      const email = $('#usr-email').value.trim();
      if (!name || !/\S+@\S+\.\S+/.test(email)) return toast('Valid name and email required.', true);
      if (id) {
        const u = state.users.find((x) => x.id === id);
        if (u) { u.name = name; u.email = email; u.role = $('#usr-role').value; u.status = $('#usr-status').value; }
      } else {
        state.users.push({ id: 'u' + Date.now(), name, email, password: 'user123', role: $('#usr-role').value, status: $('#usr-status').value });
      }
      saveState();
      $('#user-modal').classList.add('hidden');
      renderUsers();
      populateSelects();
      toast('Team user saved.');
    });

    // Delegated clicks & stage changes
    document.addEventListener('click', (e) => {
      const vc = e.target.closest('[data-view-cust]');
      if (vc) return openCustomerDetail(vc.dataset.viewCust);
      const ec = e.target.closest('[data-edit-cust]');
      if (ec) return openCustomerEdit(state.customers.find((x) => x.id === ec.dataset.editCust));
      const dc = e.target.closest('[data-del-cust]');
      if (dc) return openConfirm('Delete Customer', 'Remove this customer record?', () => {
        state.customers = state.customers.filter((x) => x.id !== dc.dataset.delCust);
        saveState();
        navigateTo('customers');
        toast('Customer deleted.');
      });
      const ei = e.target.closest('[data-edit-int]');
      if (ei) return openInteractionModal(state.interactions.find((x) => x.id === ei.dataset.editInt));
      const di = e.target.closest('[data-del-int]');
      if (di) return openConfirm('Delete Interaction', 'Delete this interaction log?', () => {
        state.interactions = state.interactions.filter((x) => x.id !== di.dataset.delInt);
        saveState();
        renderInteractions();
      });
      const el = e.target.closest('[data-edit-lead]');
      if (el) return openLeadModal(state.leads.find((x) => x.id === el.dataset.editLead));
      const dl = e.target.closest('[data-del-lead]');
      if (dl) return openConfirm('Delete Lead', 'Remove this lead?', () => {
        state.leads = state.leads.filter((x) => x.id !== dl.dataset.delLead);
        saveState();
        renderLeads();
      });
      const cl = e.target.closest('[data-convert-lead]');
      if (cl) return convertLeadToCustomer(cl.dataset.convertLead);

      const tu = e.target.closest('[data-toggle-user]');
      if (tu) {
        const u = state.users.find((x) => x.id === tu.dataset.toggleUser);
        if (u) { u.status = u.status === 'Active' ? 'Inactive' : 'Active'; saveState(); renderUsers(); }
      }
      const eu = e.target.closest('[data-edit-user]');
      if (eu) {
        const u = state.users.find((x) => x.id === eu.dataset.editUser);
        if (u) {
          $('#user-modal-title').textContent = 'Edit User';
          $('#usr-id').value = u.id; $('#usr-name').value = u.name; $('#usr-email').value = u.email; $('#usr-role').value = u.role; $('#usr-status').value = u.status;
          $('#user-modal').classList.remove('hidden');
        }
      }
      const du = e.target.closest('[data-del-user]');
      if (du) return openConfirm('Delete User', 'Remove this team member?', () => {
        state.users = state.users.filter((x) => x.id !== du.dataset.delUser);
        saveState();
        renderUsers();
      });
    });

    document.addEventListener('change', (e) => {
      if (e.target.matches('.lead-stage-sel')) {
        const l = state.leads.find((x) => x.id === e.target.dataset.leadStage);
        if (l) { l.stage = e.target.value; saveState(); toast(`Lead stage updated to ${l.stage}`); }
      }
    });

    // Reports & Settings & Modals
    $('#rep-date-range').addEventListener('change', renderReports);
    $('#rep-export-csv').addEventListener('click', () => {
      downloadCSV('crmpro_leads_report.csv', ['Lead ID', 'Name', 'Company', 'Value (INR)', 'Stage', 'Assigned'], state.leads.map((l) => [l.id, l.name, l.company, l.value, l.stage, l.assigned]));
    });
    $('#rep-print-btn').addEventListener('click', () => window.print());
    $('#settings-profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      currentUser.name = $('#set-name').value.trim() || currentUser.name;
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
      $('#sidebar-username').textContent = currentUser.name;
      toast('Profile updated.');
    });
    $('#set-notif-toggle').addEventListener('change', (e) => { notificationsEnabled = e.target.checked; });
    $('#export-json-btn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'crmpro_backup.json'; a.click(); URL.revokeObjectURL(url);
    });
    $('#reset-demo-btn').addEventListener('click', () => openConfirm('Reset Demo Data', 'Restore all CRM Pro sample records?', () => {
      state = createSeedState(); saveState(); renderDashboard(); toast('Demo data restored.');
    }));

    $$('.modal-close, .modal-backdrop').forEach((el) => el.addEventListener('click', () => el.closest('.modal').classList.add('hidden')));
    $('#confirm-cancel-btn').addEventListener('click', () => $('#confirm-modal').classList.add('hidden'));
    $('#confirm-ok-btn').addEventListener('click', () => { $('#confirm-modal').classList.add('hidden'); if (confirmCallback) confirmCallback(); confirmCallback = null; });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.setAttribute('data-theme', localStorage.getItem(THEME_KEY) || 'light');
    bindEvents();
    try { currentUser = JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { currentUser = null; }
    if (currentUser) showApp(); else showAuth();
  });
})();
