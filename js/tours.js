/**
 * TravelViet - Tours Listing & Filter Controller
 */

import { getTours, getAirlines } from './data.js';
import { formatVND, formatDateVN, getQueryParams, updateQueryParams, escapeHTML } from './utils.js';

let state = {
  search: '',
  priceOrder: '',
  airlineId: '',
  duration: '',
  page: 1,
  limit: 20
};

export function initToursPage() {
  const params = getQueryParams();
  state.search = params.search || '';
  state.priceOrder = params.sort || '';
  state.airlineId = params.airline || '';
  state.duration = params.duration || '';
  state.page = parseInt(params.page, 10) || 1;

  setupFilterControls();
  renderAirlineFilterSelect();
  applyFiltersAndRender();
}

function renderAirlineFilterSelect() {
  const select = document.getElementById('filter-tour-airline');
  if (!select) return;

  const airlines = getAirlines();
  select.innerHTML = '<option value="">Tất cả hãng hàng không</option>' + 
    airlines.map(a => `<option value="${a.id}" ${state.airlineId == a.id ? 'selected' : ''}>${escapeHTML(a.name)}</option>`).join('');

  select.addEventListener('change', (e) => {
    state.airlineId = e.target.value;
    state.page = 1;
    applyFiltersAndRender();
  });
}

function setupFilterControls() {
  const searchInput = document.getElementById('tour-search-input');
  if (searchInput) {
    searchInput.value = state.search;
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      state.page = 1;
      applyFiltersAndRender();
    });
  }

  const priceSort = document.getElementById('filter-tour-price-sort');
  if (priceSort) {
    priceSort.value = state.priceOrder;
    priceSort.addEventListener('change', (e) => {
      state.priceOrder = e.target.value;
      state.page = 1;
      applyFiltersAndRender();
    });
  }

  const durationSelect = document.getElementById('filter-tour-duration');
  if (durationSelect) {
    durationSelect.value = state.duration;
    durationSelect.addEventListener('change', (e) => {
      state.duration = e.target.value;
      state.page = 1;
      applyFiltersAndRender();
    });
  }

  const resetBtn = document.getElementById('reset-tour-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.search = '';
      state.priceOrder = '';
      state.airlineId = '';
      state.duration = '';
      state.page = 1;

      if (searchInput) searchInput.value = '';
      if (priceSort) priceSort.value = '';
      if (durationSelect) durationSelect.value = '';
      const airlineSelect = document.getElementById('filter-tour-airline');
      if (airlineSelect) airlineSelect.value = '';

      applyFiltersAndRender();
    });
  }
}

function applyFiltersAndRender() {
  updateQueryParams({
    search: state.search,
    sort: state.priceOrder,
    airline: state.airlineId,
    duration: state.duration,
    page: state.page > 1 ? state.page : null
  });

  const result = getTours(state);
  renderTourResults(result);
  renderTourPagination(result);
}

function renderTourResults({ tours, total }) {
  const container = document.getElementById('tours-list-container');
  const countBadge = document.getElementById('tours-count-badge');
  if (countBadge) {
    countBadge.textContent = `${total} tour du lịch`;
  }

  if (!container) return;

  if (tours.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-state-icon">🏖</div>
        <h3 class="empty-state-title">Không tìm thấy tour du lịch phù hợp</h3>
        <p class="empty-state-desc">Hãy thử thay đổi từ khóa tìm kiếm hoặc làm mới bộ lọc để khám phá các hành trình thú vị khác.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = tours.map(tour => `
    <div class="tour-card">
      <div class="tour-thumb-wrapper">
        <img src="${escapeHTML(tour.thumbnail_url)}" alt="${escapeHTML(tour.name)}" class="tour-thumb-img" loading="lazy" />
        <span class="tour-operator-tag">${escapeHTML(tour.operator_name || 'TravelViet')}</span>
        <span class="tour-duration-tag">${tour.days}N${tour.nights}Đ</span>
      </div>
      <div class="tour-content">
        <h3 class="tour-title">
          <a href="tour-detail.html?id=${tour.id}">${escapeHTML(tour.name)}</a>
        </h3>
        <div class="tour-meta">
          <div class="tour-meta-item">
            <span>📍 Khởi hành: <strong>${escapeHTML(tour.departure_point)}</strong></span>
          </div>
          <div class="tour-meta-item">
            <span>📅 Ngày đi: ${tour.departure_date ? formatDateVN(tour.departure_date) : 'Hàng ngày'}</span>
          </div>
          <div class="tour-meta-item">
            <span>✈ ${escapeHTML(tour.airline ? tour.airline.name : 'Đang cập nhật')}</span>
          </div>
        </div>
        <div class="tour-footer">
          <div class="tour-price-box">
            <span class="tour-price-label">Giá trọn gói từ</span>
            <span class="tour-price-value">${formatVND(tour.price)}</span>
          </div>
          <a href="tour-detail.html?id=${tour.id}" class="btn btn-accent btn-sm">Xem chi tiết</a>
        </div>
      </div>
    </div>
  `).join('');
}

function renderTourPagination({ totalPages, currentPage }) {
  const container = document.getElementById('tours-pagination');
  if (!container) return;

  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  let html = `
    <button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}">« Trước</button>
  `;

  for (let i = 1; i <= totalPages; i++) {
    html += `
      <button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>
    `;
  }

  html += `
    <button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}">Sau »</button>
  `;

  container.innerHTML = html;

  container.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = parseInt(btn.dataset.page, 10);
      if (page && page !== state.page) {
        state.page = page;
        applyFiltersAndRender();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}
