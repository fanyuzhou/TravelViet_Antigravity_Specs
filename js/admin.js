/**
 * TravelViet - Admin Controller
 * Handles Admin authentication guard, Dashboard stats, Tours/Flights CRUD, and Profile
 */

import { requireAdmin, getCurrentUser, setCurrentUser, logout } from './auth.js';
import { 
  getDashboardStats, 
  getTours, 
  getTourById, 
  createTour, 
  updateTour, 
  deleteTour,
  getFlights,
  getFlightById,
  createFlight,
  updateFlight,
  deleteFlight,
  getAirlines,
  getAirports,
  getBookings,
  updateUserProfile
} from './data.js';
import { formatVND, formatDateVN, formatTimeVN, formatDuration, showToast, showConfirmModal, getQueryParams, escapeHTML } from './utils.js';
import { renderDashboardCharts } from './charts.js';

// Central Admin Guard check
export function setupAdminLayout() {
  const user = requireAdmin();
  if (!user) return null;

  // Render admin user info in topbar/sidebar
  const adminNameEl = document.getElementById('admin-user-name');
  if (adminNameEl) adminNameEl.textContent = user.full_name || user.username;

  const adminAvatarEl = document.getElementById('admin-user-avatar');
  if (adminAvatarEl) adminAvatarEl.src = user.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';

  const logoutBtn = document.getElementById('admin-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  }

  return user;
}

// DASHBOARD
export function initAdminDashboard() {
  const user = setupAdminLayout();
  if (!user) return;

  const stats = getDashboardStats();

  // Render KPI cards
  const kpiTours = document.getElementById('kpi-tours-count');
  const kpiFlights = document.getElementById('kpi-flights-count');
  const kpiTourCustomers = document.getElementById('kpi-tour-customers');
  const kpiFlightCustomers = document.getElementById('kpi-flight-customers');

  if (kpiTours) kpiTours.textContent = stats.kpi.toursInMonth;
  if (kpiFlights) kpiFlights.textContent = stats.kpi.totalFlights;
  if (kpiTourCustomers) kpiTourCustomers.textContent = stats.kpi.tourCustomers;
  if (kpiFlightCustomers) kpiFlightCustomers.textContent = stats.kpi.flightCustomers;

  // Render Charts
  renderDashboardCharts(stats);

  // Render Country Table
  const countryTableBody = document.getElementById('country-stats-tbody');
  if (countryTableBody) {
    countryTableBody.innerHTML = stats.countryStats.map((item, idx) => `
      <tr>
        <td><strong>#${idx + 1}</strong></td>
        <td><strong>${escapeHTML(item.country)}</strong></td>
        <td>${item.tours} tour</td>
        <td><span class="badge badge-primary">${item.customers} khách</span></td>
      </tr>
    `).join('');
  }

  // Render Recent Bookings Table
  const recentBookingsBody = document.getElementById('recent-bookings-tbody');
  if (recentBookingsBody) {
    const { bookings } = getBookings(1, 5);
    recentBookingsBody.innerHTML = bookings.map(b => `
      <tr>
        <td><strong>${escapeHTML(b.booking_code)}</strong></td>
        <td>${escapeHTML(b.customer_name)}</td>
        <td>${escapeHTML(b.country)}</td>
        <td><strong style="color: var(--color-accent);">${formatVND(b.total_amount)}</strong></td>
        <td><span class="badge badge-success">Thành công</span></td>
        <td>${formatDateVN(b.created_at)}</td>
      </tr>
    `).join('');
  }
}

// TOURS MANAGEMENT
let adminToursState = { search: '', page: 1, limit: 20 };

export function initAdminTours() {
  const user = setupAdminLayout();
  if (!user) return;

  const searchInput = document.getElementById('admin-tour-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      adminToursState.search = e.target.value;
      adminToursState.page = 1;
      renderAdminToursTable();
    });
  }

  renderAdminToursTable();
}

function renderAdminToursTable() {
  const tbody = document.getElementById('admin-tours-tbody');
  const countLabel = document.getElementById('admin-tours-count');
  if (!tbody) return;

  const result = getTours(adminToursState);
  if (countLabel) countLabel.textContent = `Tổng cộng: ${result.total} tour`;

  if (result.tours.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align: center; padding: 2rem;">Không tìm thấy tour nào.</td></tr>`;
    renderAdminPagination('admin-tours-pagination', result, (p) => {
      adminToursState.page = p;
      renderAdminToursTable();
    });
    return;
  }

  tbody.innerHTML = result.tours.map(tour => `
    <tr>
      <td>#${tour.id}</td>
      <td>
        <img src="${escapeHTML(tour.thumbnail_url)}" alt="${escapeHTML(tour.name)}" class="table-thumb-preview" />
      </td>
      <td>
        <strong>${escapeHTML(tour.name)}</strong>
        <div style="font-size: 0.75rem; color: var(--color-muted);">${tour.days}N${tour.nights}Đ</div>
      </td>
      <td>${escapeHTML(tour.operator_name || 'TravelViet')}</td>
      <td>${escapeHTML(tour.destination)}</td>
      <td>${tour.departure_date ? formatDateVN(tour.departure_date) : 'Đang cập nhật'}</td>
      <td><strong style="color: var(--color-accent);">${formatVND(tour.price)}</strong></td>
      <td>
        ${tour.featured ? '<span class="badge badge-accent">Nổi bật</span>' : '<span class="badge badge-primary">Thường</span>'}
      </td>
      <td>
        <div class="table-actions">
          <a href="tour-form.html?id=${tour.id}" class="btn btn-sm btn-secondary">Sửa</a>
          <button class="btn btn-sm btn-danger delete-tour-btn" data-id="${tour.id}" data-name="${escapeHTML(tour.name)}">Xóa</button>
        </div>
      </td>
    </tr>
  `).join('');

  // Attach delete handlers
  tbody.querySelectorAll('.delete-tour-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tourId = btn.dataset.id;
      const tourName = btn.dataset.name;
      showConfirmModal({
        title: 'Xác nhận xóa Tour',
        message: `Bạn có chắc chắn muốn xóa tour "${tourName}" (ID: #${tourId}) không? Thao tác này không thể hoàn tác.`,
        confirmText: 'Xóa vĩnh viễn',
        onConfirm: () => {
          deleteTour(tourId);
          showToast(`Đã xóa tour #${tourId} thành công!`, 'success');
          renderAdminToursTable();
        }
      });
    });
  });

  renderAdminPagination('admin-tours-pagination', result, (p) => {
    adminToursState.page = p;
    renderAdminToursTable();
  });
}

// TOUR CREATE / EDIT FORM
export function initAdminTourForm() {
  const user = setupAdminLayout();
  if (!user) return;

  const params = getQueryParams();
  const editId = params.id ? parseInt(params.id, 10) : null;
  const isEdit = Boolean(editId);

  const titleEl = document.getElementById('form-page-title');
  if (titleEl) titleEl.textContent = isEdit ? `Chỉnh sửa Tour #${editId}` : 'Tạo Tour du lịch mới';

  // Load airlines dropdown
  const airlineSelect = document.getElementById('tour-airline-select');
  if (airlineSelect) {
    const airlines = getAirlines();
    airlineSelect.innerHTML = airlines.map(a => `<option value="${a.id}">${escapeHTML(a.name)}</option>`).join('');
  }

  let itinerariesData = [
    { day_number: 1, title: 'Ngày 1: Khởi hành & Tham quan', description: 'Đón đoàn tại sân bay và di chuyển về khách sạn nhận phòng.' }
  ];

  if (isEdit) {
    const tour = getTourById(editId);
    if (tour) {
      document.getElementById('tour-name').value = tour.name || '';
      document.getElementById('tour-operator').value = tour.operator_name || '';
      document.getElementById('tour-thumbnail').value = tour.thumbnail_url || '';
      document.getElementById('tour-departure-point').value = tour.departure_point || '';
      document.getElementById('tour-destination').value = tour.destination || '';
      document.getElementById('tour-departure-date').value = tour.departure_date || '';
      document.getElementById('tour-return-date').value = tour.return_date || '';
      document.getElementById('tour-days').value = tour.days || 1;
      document.getElementById('tour-nights').value = tour.nights || 0;
      if (airlineSelect) airlineSelect.value = tour.airline_id || 1;
      document.getElementById('tour-duration-mins').value = tour.flight_duration_minutes || 0;
      document.getElementById('tour-aircraft').value = tour.aircraft_type || '';
      document.getElementById('tour-price').value = tour.price || 0;
      document.getElementById('tour-description').value = tour.description || '';
      document.getElementById('tour-featured').checked = Boolean(tour.featured);

      const services = tour.services_json ? (typeof tour.services_json === 'string' ? JSON.parse(tour.services_json) : tour.services_json) : [];
      document.getElementById('tour-services').value = services.join(', ');

      if (tour.itineraries && tour.itineraries.length > 0) {
        itinerariesData = tour.itineraries;
      }
    }
  }

  const renderItineraries = () => {
    const container = document.getElementById('itinerary-builder-list');
    if (!container) return;
    container.innerHTML = itinerariesData.map((item, idx) => `
      <div class="itinerary-builder-item" data-index="${idx}">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
          <strong>Ngày ${item.day_number || idx + 1}</strong>
          ${itinerariesData.length > 1 ? `<button type="button" class="btn btn-sm btn-danger remove-itinerary-btn" data-index="${idx}">Xóa ngày này</button>` : ''}
        </div>
        <div class="form-group" style="margin-bottom: 0.5rem;">
          <input type="text" class="form-control itinerary-title-input" value="${escapeHTML(item.title || '')}" placeholder="Tiêu đề ngày (ví dụ: Hà Nội - Vịnh Hạ Long)" />
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <textarea class="form-control itinerary-desc-input" rows="2" placeholder="Mô tả chi tiết lịch trình trong ngày">${escapeHTML(item.description || '')}</textarea>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.remove-itinerary-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index, 10);
        itinerariesData.splice(idx, 1);
        renderItineraries();
      });
    });

    container.querySelectorAll('.itinerary-title-input').forEach((input, idx) => {
      input.addEventListener('input', (e) => { itinerariesData[idx].title = e.target.value; });
    });

    container.querySelectorAll('.itinerary-desc-input').forEach((textarea, idx) => {
      textarea.addEventListener('input', (e) => { itinerariesData[idx].description = e.target.value; });
    });
  };

  renderItineraries();

  const addDayBtn = document.getElementById('add-itinerary-day-btn');
  if (addDayBtn) {
    addDayBtn.addEventListener('click', () => {
      const nextDay = itinerariesData.length + 1;
      itinerariesData.push({
        day_number: nextDay,
        title: `Ngày ${nextDay}: `,
        description: ''
      });
      renderItineraries();
    });
  }

  // Handle Form Submit
  const form = document.getElementById('admin-tour-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const rawServices = document.getElementById('tour-services').value;
      const servicesArray = rawServices.split(',').map(s => s.trim()).filter(Boolean);

      const payload = {
        name: document.getElementById('tour-name').value.trim(),
        operator_name: document.getElementById('tour-operator').value.trim(),
        thumbnail_url: document.getElementById('tour-thumbnail').value.trim() || 'https://images.unsplash.com/photo-1528127269322-539801943592?w=600&h=400&auto=format&fit=crop&q=80',
        departure_point: document.getElementById('tour-departure-point').value.trim(),
        destination: document.getElementById('tour-destination').value.trim(),
        departure_date: document.getElementById('tour-departure-date').value,
        return_date: document.getElementById('tour-return-date').value,
        days: parseInt(document.getElementById('tour-days').value, 10) || 1,
        nights: parseInt(document.getElementById('tour-nights').value, 10) || 0,
        airline_id: parseInt(airlineSelect.value, 10) || 1,
        flight_duration_minutes: parseInt(document.getElementById('tour-duration-mins').value, 10) || 0,
        aircraft_type: document.getElementById('tour-aircraft').value.trim(),
        price: parseFloat(document.getElementById('tour-price').value) || 0,
        description: document.getElementById('tour-description').value.trim(),
        featured: document.getElementById('tour-featured').checked,
        services_json: JSON.stringify(servicesArray),
        itineraries: itinerariesData.map((item, idx) => ({
          day_number: idx + 1,
          title: item.title,
          description: item.description
        }))
      };

      if (!payload.name || !payload.destination || payload.price <= 0) {
        showToast('Vui lòng điền đầy đủ tên tour, điểm đến và giá tour hợp lệ.', 'error');
        return;
      }

      if (isEdit) {
        updateTour(editId, payload);
        showToast('Đã cập nhật thông tin tour thành công!', 'success');
      } else {
        createTour(payload);
        showToast('Đã tạo mới tour thành công!', 'success');
      }

      setTimeout(() => {
        window.location.href = 'tours.html';
      }, 1000);
    });
  }
}

// FLIGHTS MANAGEMENT
let adminFlightsState = { search: '', page: 1, limit: 20 };

export function initAdminFlights() {
  const user = setupAdminLayout();
  if (!user) return;

  const searchInput = document.getElementById('admin-flight-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      adminFlightsState.search = e.target.value;
      adminFlightsState.page = 1;
      renderAdminFlightsTable();
    });
  }

  renderAdminFlightsTable();
}

function renderAdminFlightsTable() {
  const tbody = document.getElementById('admin-flights-tbody');
  const countLabel = document.getElementById('admin-flights-count');
  if (!tbody) return;

  const result = getFlights(adminFlightsState);
  if (countLabel) countLabel.textContent = `Tổng cộng: ${result.total} chuyến bay`;

  if (result.flights.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align: center; padding: 2rem;">Không tìm thấy chuyến bay nào.</td></tr>`;
    renderAdminPagination('admin-flights-pagination', result, (p) => {
      adminFlightsState.page = p;
      renderAdminFlightsTable();
    });
    return;
  }

  tbody.innerHTML = result.flights.map(f => `
    <tr>
      <td>#${f.id}</td>
      <td>
        <strong>${escapeHTML(f.airline ? f.airline.name : '')}</strong>
      </td>
      <td>
        <span class="badge badge-primary">${escapeHTML(f.flight_number)}</span>
      </td>
      <td>
        <strong>${escapeHTML(f.departureAirport ? f.departureAirport.code : '')}</strong> ➔ 
        <strong>${escapeHTML(f.arrivalAirport ? f.arrivalAirport.code : '')}</strong>
      </td>
      <td>${formatTimeVN(f.departure_at)}</td>
      <td>${formatTimeVN(f.arrival_at)}</td>
      <td>${formatDuration(f.duration_minutes)}</td>
      <td><strong style="color: var(--color-accent);">${formatVND(f.lowestPrice)}</strong></td>
      <td>
        <div class="table-actions">
          <a href="flight-form.html?id=${f.id}" class="btn btn-sm btn-secondary">Sửa</a>
          <button class="btn btn-sm btn-danger delete-flight-btn" data-id="${f.id}" data-code="${escapeHTML(f.flight_number)}">Xóa</button>
        </div>
      </td>
    </tr>
  `).join('');

  // Attach delete handlers
  tbody.querySelectorAll('.delete-flight-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const flightId = btn.dataset.id;
      const flightCode = btn.dataset.code;
      showConfirmModal({
        title: 'Xác nhận xóa Chuyến bay',
        message: `Bạn có chắc chắn muốn xóa chuyến bay "${flightCode}" (ID: #${flightId}) không? Thao tác này không thể hoàn tác.`,
        confirmText: 'Xóa vĩnh viễn',
        onConfirm: () => {
          deleteFlight(flightId);
          showToast(`Đã xóa chuyến bay #${flightId} thành công!`, 'success');
          renderAdminFlightsTable();
        }
      });
    });
  });

  renderAdminPagination('admin-flights-pagination', result, (p) => {
    adminFlightsState.page = p;
    renderAdminFlightsTable();
  });
}

// FLIGHT CREATE / EDIT FORM
export function initAdminFlightForm() {
  const user = setupAdminLayout();
  if (!user) return;

  const params = getQueryParams();
  const editId = params.id ? parseInt(params.id, 10) : null;
  const isEdit = Boolean(editId);

  const titleEl = document.getElementById('form-page-title');
  if (titleEl) titleEl.textContent = isEdit ? `Chỉnh sửa Chuyến bay #${editId}` : 'Tạo Chuyến bay mới';

  // Load Airlines & Airports
  const airlineSelect = document.getElementById('flight-airline-select');
  const depAirportSelect = document.getElementById('flight-dep-airport');
  const arrAirportSelect = document.getElementById('flight-arr-airport');

  if (airlineSelect) {
    airlineSelect.innerHTML = getAirlines().map(a => `<option value="${a.id}">${escapeHTML(a.name)} (${escapeHTML(a.code)})</option>`).join('');
  }

  if (depAirportSelect && arrAirportSelect) {
    const airports = getAirports();
    const airportOpts = airports.map(a => `<option value="${a.id}">${escapeHTML(a.city)} - ${escapeHTML(a.name)} (${escapeHTML(a.code)})</option>`).join('');
    depAirportSelect.innerHTML = airportOpts;
    arrAirportSelect.innerHTML = airportOpts;
    arrAirportSelect.selectedIndex = 1;
  }

  if (isEdit) {
    const flight = getFlightById(editId);
    if (flight) {
      if (airlineSelect) airlineSelect.value = flight.airline_id;
      document.getElementById('flight-number').value = flight.flight_number || '';
      if (depAirportSelect) depAirportSelect.value = flight.departure_airport_id;
      if (arrAirportSelect) arrAirportSelect.value = flight.arrival_airport_id;
      document.getElementById('flight-dep-time').value = flight.departure_at || '';
      document.getElementById('flight-arr-time').value = flight.arrival_at || '';
      document.getElementById('flight-duration').value = flight.duration_minutes || 120;
      document.getElementById('flight-stops').value = flight.stops || 0;
      document.getElementById('flight-aircraft').value = flight.aircraft_type || '';
      document.getElementById('flight-trip-type').value = flight.trip_type || 'roundtrip';

      const services = flight.services_json ? (typeof flight.services_json === 'string' ? JSON.parse(flight.services_json) : flight.services_json) : [];
      document.getElementById('flight-services').value = services.join(', ');

      const ecoFare = flight.fares.find(f => f.cabin === 'economy');
      const busFare = flight.fares.find(f => f.cabin === 'business');

      if (ecoFare) document.getElementById('flight-eco-price').value = ecoFare.price;
      if (busFare) document.getElementById('flight-bus-price').value = busFare.price;
    }
  }

  const form = document.getElementById('admin-flight-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const rawServices = document.getElementById('flight-services').value;
      const servicesArray = rawServices.split(',').map(s => s.trim()).filter(Boolean);

      const payload = {
        airline_id: parseInt(airlineSelect.value, 10),
        flight_number: document.getElementById('flight-number').value.trim(),
        departure_airport_id: parseInt(depAirportSelect.value, 10),
        arrival_airport_id: parseInt(arrAirportSelect.value, 10),
        departure_at: document.getElementById('flight-dep-time').value,
        arrival_at: document.getElementById('flight-arr-time').value,
        duration_minutes: parseInt(document.getElementById('flight-duration').value, 10) || 120,
        stops: parseInt(document.getElementById('flight-stops').value, 10) || 0,
        aircraft_type: document.getElementById('flight-aircraft').value.trim(),
        trip_type: document.getElementById('flight-trip-type').value,
        services_json: JSON.stringify(servicesArray),
        economyPrice: parseFloat(document.getElementById('flight-eco-price').value) || 1000000,
        businessPrice: parseFloat(document.getElementById('flight-bus-price').value) || 2500000
      };

      if (!payload.flight_number || payload.departure_airport_id === payload.arrival_airport_id) {
        showToast('Vui lòng kiểm tra lại số hiệu và sân bay đi/đến (không được trùng nhau).', 'error');
        return;
      }

      if (isEdit) {
        updateFlight(editId, payload);
        showToast('Đã cập nhật chuyến bay thành công!', 'success');
      } else {
        createFlight(payload);
        showToast('Đã tạo chuyến bay mới thành công!', 'success');
      }

      setTimeout(() => {
        window.location.href = 'flights.html';
      }, 1000);
    });
  }
}

// PROFILE
export function initAdminProfile() {
  const user = setupAdminLayout();
  if (!user) return;

  document.getElementById('profile-username').value = user.username || '';
  document.getElementById('profile-name').value = user.full_name || '';
  document.getElementById('profile-email').value = user.email || '';
  document.getElementById('profile-phone').value = user.phone || '';
  document.getElementById('profile-country').value = user.country || 'Việt Nam';
  document.getElementById('profile-avatar').value = user.avatar_url || '';

  const form = document.getElementById('admin-profile-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const updated = updateUserProfile(user.id, {
        full_name: document.getElementById('profile-name').value.trim(),
        email: document.getElementById('profile-email').value.trim(),
        phone: document.getElementById('profile-phone').value.trim(),
        country: document.getElementById('profile-country').value.trim(),
        avatar_url: document.getElementById('profile-avatar').value.trim()
      });

      if (updated) {
        setCurrentUser(updated, true);
        showToast('Cập nhật thông tin tài khoản thành công!', 'success');
        setupAdminLayout();
      }
    });
  }
}

function renderAdminPagination(containerId, { totalPages, currentPage }, onPageChange) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  let html = `
    <button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}">«</button>
  `;

  for (let i = 1; i <= totalPages; i++) {
    html += `
      <button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>
    `;
  }

  html += `
    <button class="page-btn ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}">»</button>
  `;

  container.innerHTML = html;

  container.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = parseInt(btn.dataset.page, 10);
      if (p) onPageChange(p);
    });
  });
}
