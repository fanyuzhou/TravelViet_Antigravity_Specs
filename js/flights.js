/**
 * TravelViet - Flights Listing & Filter Controller
 */

import { getFlights, getAirlines, getAirports } from './data.js';
import { formatVND, formatTimeVN, formatDuration, formatDateVN, getQueryParams, updateQueryParams, escapeHTML } from './utils.js';

let state = {
  fromCode: '',
  toCode: '',
  departureDate: '',
  tripType: '',
  priceOrder: '',
  directOnly: false,
  airlines: [],
  cabins: [],
  timeOfDay: '',
  search: '',
  page: 1,
  limit: 20
};

export function initFlightsPage() {
  const params = getQueryParams();
  state.fromCode = params.from || '';
  state.toCode = params.to || '';
  state.departureDate = params.departure || '';
  state.tripType = params.type || '';
  state.priceOrder = params.sort || '';
  state.page = parseInt(params.page, 10) || 1;

  if (params.airline) {
    state.airlines = [parseInt(params.airline, 10)];
  }

  renderSearchSummary();
  setupFilterControls();
  renderAirlineFilterCheckboxes();
  applyFiltersAndRender();
}

function renderSearchSummary() {
  const summaryBox = document.getElementById('search-summary-box');
  if (!summaryBox) return;

  const airports = getAirports();
  const depAirport = airports.find(a => a.code === state.fromCode);
  const arrAirport = airports.find(a => a.code === state.toCode);

  if (state.fromCode && state.toCode) {
    summaryBox.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; background: #ffffff; padding: 1.25rem 1.5rem; border-radius: var(--radius-lg); border: 1px solid var(--color-border); margin-bottom: 1.5rem; box-shadow: var(--shadow-sm);">
        <div>
          <div style="font-size: 1.2rem; font-weight: 800; color: var(--color-primary);">
            ${escapeHTML(depAirport ? depAirport.city : state.fromCode)} (${escapeHTML(state.fromCode)}) 
            ✈ 
            ${escapeHTML(arrAirport ? arrAirport.city : state.toCode)} (${escapeHTML(state.toCode)})
          </div>
          <div style="font-size: 0.85rem; color: var(--color-muted); margin-top: 0.25rem;">
            ${state.departureDate ? `Ngày đi: ${formatDateVN(state.departureDate, true)}` : 'Tất cả ngày khởi hành'} | 
            ${state.tripType === 'roundtrip' ? 'Khứ hồi' : 'Một chiều'}
          </div>
        </div>
        <a href="index.html" class="btn btn-sm btn-secondary">Thay đổi tìm kiếm</a>
      </div>
    `;
  } else {
    summaryBox.innerHTML = '';
  }
}

function renderAirlineFilterCheckboxes() {
  const container = document.getElementById('filter-airlines-list');
  if (!container) return;

  const airlines = getAirlines();
  container.innerHTML = airlines.map(airline => `
    <label class="filter-option">
      <input type="checkbox" name="filter_airline" value="${airline.id}" ${state.airlines.includes(airline.id) ? 'checked' : ''} />
      <span>${escapeHTML(airline.name)}</span>
    </label>
  `).join('');

  container.querySelectorAll('input[name="filter_airline"]').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      const selected = Array.from(container.querySelectorAll('input[name="filter_airline"]:checked')).map(cb => parseInt(cb.value, 10));
      state.airlines = selected;
      state.page = 1;
      applyFiltersAndRender();
    });
  });
}

function setupFilterControls() {
  // Search text
  const searchInput = document.getElementById('flight-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      state.page = 1;
      applyFiltersAndRender();
    });
  }

  // Price sort
  const priceSort = document.getElementById('filter-price-sort');
  if (priceSort) {
    if (state.priceOrder) priceSort.value = state.priceOrder;
    priceSort.addEventListener('change', (e) => {
      state.priceOrder = e.target.value;
      state.page = 1;
      applyFiltersAndRender();
    });
  }

  // Trip Type radios
  const tripTypeRadios = document.querySelectorAll('input[name="filter_trip_type"]');
  tripTypeRadios.forEach(radio => {
    if (state.tripType && radio.value === state.tripType) radio.checked = true;
    radio.addEventListener('change', (e) => {
      state.tripType = e.target.value;
      state.page = 1;
      applyFiltersAndRender();
    });
  });

  // Direct Flight Only checkbox
  const directCheck = document.getElementById('filter-direct-only');
  if (directCheck) {
    directCheck.addEventListener('change', (e) => {
      state.directOnly = e.target.checked;
      state.page = 1;
      applyFiltersAndRender();
    });
  }

  // Cabins
  const cabinChecks = document.querySelectorAll('input[name="filter_cabin"]');
  cabinChecks.forEach(check => {
    check.addEventListener('change', () => {
      state.cabins = Array.from(document.querySelectorAll('input[name="filter_cabin"]:checked')).map(c => c.value);
      state.page = 1;
      applyFiltersAndRender();
    });
  });

  // Time of Day
  const timeRadios = document.querySelectorAll('input[name="filter_time"]');
  timeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      state.timeOfDay = e.target.value;
      state.page = 1;
      applyFiltersAndRender();
    });
  });

  // Reset Filters button
  const resetBtn = document.getElementById('reset-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.search = '';
      state.priceOrder = '';
      state.tripType = '';
      state.directOnly = false;
      state.airlines = [];
      state.cabins = [];
      state.timeOfDay = '';
      state.page = 1;

      if (searchInput) searchInput.value = '';
      if (priceSort) priceSort.value = '';
      if (directCheck) directCheck.checked = false;
      document.querySelectorAll('input[name="filter_trip_type"]').forEach(r => r.checked = false);
      document.querySelectorAll('input[name="filter_cabin"]').forEach(r => r.checked = false);
      document.querySelectorAll('input[name="filter_time"]').forEach(r => r.checked = false);
      document.querySelectorAll('input[name="filter_airline"]').forEach(r => r.checked = false);

      applyFiltersAndRender();
    });
  }
}

function applyFiltersAndRender() {
  updateQueryParams({
    from: state.fromCode,
    to: state.toCode,
    departure: state.departureDate,
    type: state.tripType,
    sort: state.priceOrder,
    page: state.page > 1 ? state.page : null
  });

  const result = getFlights(state);
  renderFlightResults(result);
  renderPagination(result);
}

function renderFlightResults({ flights, total }) {
  const container = document.getElementById('flights-list-container');
  const countBadge = document.getElementById('flights-count-badge');
  if (countBadge) {
    countBadge.textContent = `${total} chuyến bay`;
  }

  if (!container) return;

  if (flights.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">✈</div>
        <h3 class="empty-state-title">Không tìm thấy chuyến bay phù hợp</h3>
        <p class="empty-state-desc">Vui lòng thử điều chỉnh hoặc xóa bớt tiêu chí trong bộ lọc để xem các lựa chọn chuyến bay khác.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = flights.map(flight => {
    const depTime = formatTimeVN(flight.departure_at);
    const arrTime = formatTimeVN(flight.arrival_at);
    const duration = formatDuration(flight.duration_minutes);
    const services = flight.services_json ? JSON.parse(flight.services_json) : [];

    return `
      <div class="flight-card">
        <div class="flight-main-row">
          <div class="flight-airline-info">
            <img src="${escapeHTML(flight.airline.logo_url)}" alt="${escapeHTML(flight.airline.name)}" class="flight-airline-logo" loading="lazy" />
            <div>
              <div class="flight-airline-name">${escapeHTML(flight.airline.name)}</div>
              <div class="flight-number">${escapeHTML(flight.flight_number)} • ${escapeHTML(flight.aircraft_type || 'Máy bay')}</div>
            </div>
          </div>

          <div class="flight-timeline">
            <div class="flight-time-point">
              <div class="flight-time">${depTime}</div>
              <div class="flight-airport-code">${escapeHTML(flight.departureAirport ? flight.departureAirport.code : 'SGN')}</div>
              <div class="flight-airport-city">${escapeHTML(flight.departureAirport ? flight.departureAirport.city : '')}</div>
            </div>

            <div class="flight-duration-center">
              <div class="flight-duration-text">${duration}</div>
              <div class="flight-path-line">
                <div class="flight-path-dot"></div>
              </div>
              <div class="flight-stops-tag">${flight.stops === 0 ? 'Bay thẳng' : `${flight.stops} điểm dừng`}</div>
            </div>

            <div class="flight-time-point arrival">
              <div class="flight-time">${arrTime}</div>
              <div class="flight-airport-code">${escapeHTML(flight.arrivalAirport ? flight.arrivalAirport.code : 'HAN')}</div>
              <div class="flight-airport-city">${escapeHTML(flight.arrivalAirport ? flight.arrivalAirport.city : '')}</div>
            </div>
          </div>

          <div class="flight-price-action">
            <div class="flight-price">${formatVND(flight.lowestPrice)}</div>
            <a href="flight-detail.html?id=${flight.id}" class="btn btn-accent btn-sm">Chọn chuyến bay</a>
          </div>
        </div>

        <div class="flight-details-extra">
          <div>
            ${services.map(s => `<span class="service-tag" style="margin-right: 4px;">✓ ${escapeHTML(s)}</span>`).join('')}
          </div>
          <div>
            ${flight.fares.map(f => `<span class="badge ${f.cabin === 'business' ? 'badge-accent' : 'badge-primary'}" style="margin-left: 4px;">${f.cabin === 'business' ? 'Thương Gia' : 'Phổ Thông'}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderPagination({ totalPages, currentPage }) {
  const container = document.getElementById('flights-pagination');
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
    btn.addEventListener('click', (e) => {
      const page = parseInt(btn.dataset.page, 10);
      if (page && page !== state.page) {
        state.page = page;
        applyFiltersAndRender();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}
