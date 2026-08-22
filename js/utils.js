/**
 * TravelViet - Utility Functions
 */

export function formatVND(amount) {
  if (amount === undefined || amount === null || isNaN(amount)) return '0 ₫';
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

export function formatDateVN(dateStr, includeWeekday = false) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  
  const options = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  };
  
  if (includeWeekday) {
    options.weekday = 'long';
  }
  
  return d.toLocaleDateString('vi-VN', options);
}

export function formatTimeVN(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) {
    // If it's in ISO string format "2026-09-10T06:00:00"
    const match = dateStr.match(/T(\d{2}:\d{2})/);
    return match ? match[1] : dateStr;
  }
  return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', hour12: false });
}

export function formatDuration(minutes) {
  if (!minutes || isNaN(minutes)) return '';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins} phút`;
  if (mins === 0) return `${hours} giờ`;
  return `${hours} giờ ${mins} phút`;
}

export function getQueryParams() {
  const params = new URLSearchParams(window.location.search);
  const result = {};
  for (const [key, value] of params.entries()) {
    result[key] = value;
  }
  return result;
}

export function updateQueryParams(paramsObj) {
  const url = new URL(window.location.href);
  for (const key in paramsObj) {
    if (paramsObj[key] === null || paramsObj[key] === undefined || paramsObj[key] === '') {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, paramsObj[key]);
    }
  }
  window.history.replaceState({}, '', url.toString());
}

export function escapeHTML(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

export function generateBookingCode() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.floor(1000 + Math.random() * 9000);
  return `TV-${year}${month}${day}-${random}`;
}

export function showToast(message, type = 'success', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast-item toast-${type} animate-slide-in`;
  
  const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : type === 'warning' ? '⚠' : 'ℹ';
  
  toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-message">${escapeHTML(message)}</div>
    <button class="toast-close" aria-label="Đóng">&times;</button>
  `;

  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    toast.classList.add('animate-fade-out');
    setTimeout(() => toast.remove(), 300);
  });

  container.appendChild(toast);

  setTimeout(() => {
    if (toast.parentElement) {
      toast.classList.add('animate-fade-out');
      setTimeout(() => toast.remove(), 300);
    }
  }, duration);
}

export function showConfirmModal({ title = 'Xác nhận', message, confirmText = 'Đồng ý', cancelText = 'Hủy', onConfirm, onCancel }) {
  const existingModal = document.getElementById('travelviet-confirm-modal');
  if (existingModal) existingModal.remove();

  const modal = document.createElement('div');
  modal.id = 'travelviet-confirm-modal';
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal-content animate-scale-up">
      <div class="modal-header">
        <h3 class="modal-title">${escapeHTML(title)}</h3>
        <button class="modal-close" id="modal-close-btn">&times;</button>
      </div>
      <div class="modal-body">
        <p>${escapeHTML(message)}</p>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" id="modal-cancel-btn">${escapeHTML(cancelText)}</button>
        <button class="btn btn-danger" id="modal-confirm-btn">${escapeHTML(confirmText)}</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const closeModal = () => {
    modal.classList.add('modal-closing');
    setTimeout(() => modal.remove(), 200);
  };

  modal.querySelector('#modal-close-btn').addEventListener('click', () => {
    closeModal();
    if (onCancel) onCancel();
  });

  modal.querySelector('#modal-cancel-btn').addEventListener('click', () => {
    closeModal();
    if (onCancel) onCancel();
  });

  modal.querySelector('#modal-confirm-btn').addEventListener('click', () => {
    closeModal();
    if (onConfirm) onConfirm();
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
      if (onCancel) onCancel();
    }
  });
}
