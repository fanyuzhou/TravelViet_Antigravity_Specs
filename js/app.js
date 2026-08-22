/**
 * TravelViet - Common Application Script
 * Initializes shared navbar, auth state, and cart badge
 */

import { getCurrentUser, logout } from './auth.js';
import { updateCartBadge } from './cart.js';
import { escapeHTML } from './utils.js';

export function initCommonUI() {
  updateCartBadge();
  renderUserNav();
  setupMobileMenu();
}

function renderUserNav() {
  const userBox = document.getElementById('header-user-actions');
  if (!userBox) return;

  const currentUser = getCurrentUser();
  const isAdmin = currentUser && currentUser.role === 'admin';

  if (currentUser) {
    userBox.innerHTML = `
      <div class="user-menu-box">
        <a href="my-bookings.html" class="btn btn-sm btn-secondary" style="font-weight: 700; color: var(--color-primary); border-color: var(--color-primary-light); background: var(--color-primary-light);">
          🎫 Vé của tôi
        </a>
        <img src="${escapeHTML(currentUser.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80')}" alt="${escapeHTML(currentUser.full_name)}" class="user-avatar" />
        <span style="font-weight: 600; font-size: 0.875rem;">${escapeHTML(currentUser.full_name || currentUser.username)}</span>
        ${isAdmin ? `<a href="admin/index.html" class="btn btn-sm btn-secondary" style="margin-left: 0.25rem;">Quản Trị</a>` : ''}
        <button id="logout-btn" class="btn btn-sm btn-secondary" style="margin-left: 0.25rem;">Đăng xuất</button>
      </div>
    `;

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        logout();
      });
    }
  } else {
    userBox.innerHTML = `
      <a href="login.html" class="btn btn-sm btn-secondary">Đăng nhập</a>
      <a href="register.html" class="btn btn-sm btn-primary">Đăng ký</a>
    `;
  }
}

function setupMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('show');
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initCommonUI();
});
