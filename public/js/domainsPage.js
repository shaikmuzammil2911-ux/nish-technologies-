import { DOMAINS, APP_CONFIG } from '/js/data.js';
import { paymentService } from '/js/paymentService.js?v=20261207b';

function initDomainsPage() {
  const catalog = document.getElementById('domains-catalog-container');
  const searchInput = document.getElementById('domains-search-input');
  const filterTabs = document.querySelectorAll('.filter-tab-btn');

  if (!catalog || !searchInput) return;

  function render(items) {
    catalog.innerHTML = items.map(d => `
      <div class="catalog-domain-card" data-domain-id="${d.id}">
        <div>
          <div class="card-top-row">
            <span class="card-cat-badge">${d.category}</span>
            <span style="font-size: 1.4rem;">${d.iconColor ? '⚡' : '💻'}</span>
          </div>
          <h3 style="font-size: 1.25rem; font-weight: 800; color: var(--navy-header); margin-top: 10px;">${d.shortTitle}</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 12px;">${d.tagline}</p>
          
          <div class="card-img-thumb">
            <img src="/${d.image.replace(/^\/+/, '')}" alt="${d.name}">
          </div>

          <div style="font-size: 0.82rem; color: var(--navy-text); margin: 12px 0;">
            <strong>Key Skills:</strong> ${d.skills.slice(0, 2).join(', ')}
          </div>
        </div>

        <div style="display: flex; gap: 10px; margin-top: 12px;">
          <button type="button" class="btn-secondary-cta btn-view-details" data-id="${d.id}" style="flex: 1; padding: 10px 14px; font-size: 0.86rem; justify-content: center;">
            Details
          </button>
          <button type="button" class="btn-primary-cta btn-apply-exam" data-id="${d.id}" style="flex: 1.2; padding: 10px 14px; font-size: 0.86rem; justify-content: center;">
            Apply &rarr;
          </button>
        </div>
      </div>
    `).join('');

    catalog.querySelectorAll('.btn-view-details').forEach(btn => {
      btn.addEventListener('click', () => {
        const dom = DOMAINS.find(d => d.id === btn.getAttribute('data-id'));
        if (dom) openDomain(dom);
      });
    });

    catalog.querySelectorAll('.btn-apply-exam').forEach(btn => {
      btn.addEventListener('click', () => {
        const dom = DOMAINS.find(d => d.id === btn.getAttribute('data-id'));
        if (dom) applyDomain(dom);
      });
    });
  }

  function filterDomains() {
    const query = searchInput.value.toLowerCase().trim();
    const activeTab = document.querySelector('.filter-tab-btn.active')?.getAttribute('data-filter') || 'all';

    let filtered = DOMAINS;
    if (activeTab !== 'all') {
      filtered = filtered.filter(d => d.categorySlug === activeTab || d.category.toLowerCase().includes(activeTab));
    }

    if (query) {
      filtered = filtered.filter(d =>
        d.name.toLowerCase().includes(query) ||
        d.shortTitle.toLowerCase().includes(query) ||
        d.skills.some(s => s.toLowerCase().includes(query)) ||
        d.category.toLowerCase().includes(query)
      );
    }

    render(filtered);
  }

  searchInput.addEventListener('input', filterDomains);
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      filterDomains();
    });
  });

  const select = document.getElementById('form-domain');
  if (select) {
    select.innerHTML = DOMAINS.map(d => `<option value="${d.shortTitle}">${d.name}</option>`).join('');
  }

  function openDomain(dom) {
    document.getElementById('modal-domain-title').textContent = dom.name;
    document.getElementById('modal-domain-subtitle').textContent = dom.tagline;
    document.getElementById('domain-modal-desc').textContent = dom.fullDescription;
    document.getElementById('domain-modal-img').src = '/' + dom.image.replace(/^\/+/, '');
    document.getElementById('domain-modal-skills').innerHTML = dom.skills.map(s => `<div class="learn-item"><div class="learn-check-icon">✓</div><span>${s}</span></div>`).join('');
    document.getElementById('modal-domain-detail').classList.add('active');
  }

  function applyDomain(dom) {
    document.getElementById('form-domain').value = dom.shortTitle;
    document.getElementById('apply-form-title').textContent = `Apply for ${dom.shortTitle} Exam`;
    document.getElementById('modal-apply-form').classList.add('active');
  }

  document.getElementById('btn-domain-apply-now')?.addEventListener('click', () => {
    document.getElementById('modal-domain-detail').classList.remove('active');
    const title = document.getElementById('modal-domain-title').textContent;
    const dom = DOMAINS.find(d => d.name === title) || DOMAINS[0];
    applyDomain(dom);
  });

  document.getElementById('btn-navbar-register')?.addEventListener('click', () => {
    applyDomain(DOMAINS[0]);
  });

  document.querySelectorAll('[data-close-modal]').forEach(b => {
    b.addEventListener('click', () => {
      const m = document.getElementById(b.getAttribute('data-close-modal'));
      if (m) m.classList.remove('active');
    });
  });

  const form = document.getElementById('candidate-apply-form');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fullName = document.getElementById('form-fullName').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const mobile = document.getElementById('form-mobile').value.trim();
    const qualification = document.getElementById('form-qualification').value;
    const domain = document.getElementById('form-domain').value;
    const program = document.getElementById('form-program')?.value || 'Course Program';

    if (!fullName || !email || !mobile || !qualification) {
      alert('Please fill all required fields.');
      return;
    }

    const order = await paymentService.createOrder({ fullName, email, mobile, qualification, domain, program });
    document.getElementById('modal-apply-form').classList.remove('active');
    document.getElementById('payment-summary-exam-name').textContent = order.items[0].name;
    const baseEl = document.getElementById('payment-summary-base-fee');
    if (baseEl) baseEl.textContent = `₹${order.items[0].amount}`;
    const platEl = document.getElementById('payment-summary-platform-fee');
    if (platEl) platEl.textContent = `₹${order.items[1].amount}`;
    document.getElementById('payment-summary-total').textContent = `₹${order.totalAmount}`;
    document.getElementById('btn-pay-now').textContent = `Pay ₹${order.totalAmount}`;
    document.getElementById('modal-payment').classList.add('active');
  });

  document.getElementById('btn-pay-now')?.addEventListener('click', async () => {
    const order = JSON.parse(sessionStorage.getItem('nti_current_order') || '{}');
    const verified = await paymentService.processPayment(order);
    document.getElementById('modal-payment').classList.remove('active');
    document.getElementById('ticket-app-id').textContent = verified.applicationId;
    document.getElementById('ticket-domain').textContent = verified.candidate.domain;
    if (document.getElementById('ticket-program')) {
      document.getElementById('ticket-program').textContent = verified.candidate.program || 'Course Program';
    }
    if (document.getElementById('ticket-amount')) {
      document.getElementById('ticket-amount').textContent = `₹${verified.amountPaid || 204} (Verified)`;
    }
    const chanBtn = document.getElementById('btn-join-whatsapp-channel');
    if (chanBtn) chanBtn.href = verified.whatsappChannelUrl || 'https://whatsapp.com/channel/0029Vb9EdXyGU3BCLhfpAa43';
    const grpBtn = document.getElementById('btn-join-whatsapp-group');
    if (grpBtn) grpBtn.href = verified.whatsappGroupUrl || APP_CONFIG.whatsappGroupUrl;
    document.getElementById('modal-payment-success').classList.add('active');
  });

  const mobileToggle = document.getElementById('btn-mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-menu-drawer');
  mobileToggle?.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    mobileDrawer?.classList.toggle('active');
  });

  render(DOMAINS);

  const urlParams = new URLSearchParams(window.location.search);
  const domainParam = urlParams.get('domain');
  if (domainParam) {
    const query = domainParam.toLowerCase().trim();
    const match = DOMAINS.find(d =>
      d.id.toLowerCase() === query ||
      d.shortTitle.toLowerCase() === query ||
      d.name.toLowerCase().includes(query)
    );
    if (match) {
      setTimeout(() => openDomain(match), 150);
    }
  }
}

window.initDomainsPage = initDomainsPage;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDomainsPage);
} else {
  initDomainsPage();
}
