/**
 * TravelViet - Authentication & Authorization Layer
 * Demo authentication handling for Admin and User roles
 */

import { getUserByEmailOrUsername, createUser } from './data.js';
import { showToast } from './utils.js';

const SESSION_KEY = 'TRAVELVIET_CURRENT_USER';

export function getCurrentUser() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading auth session:', e);
  }
  return null;
}

export function setCurrentUser(user, remember = false) {
  const safeUser = {
    id: user.id,
    username: user.username,
    full_name: user.full_name,
    email: user.email,
    phone: user.phone,
    address: user.address || '',
    country: user.country,
    role: user.role,
    avatar_url: user.avatar_url
  };

  if (remember) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
  } else {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
  }

  return safeUser;
}

export function login(identifier, password, remember = false) {
  const user = getUserByEmailOrUsername(identifier);
  if (!user) {
    return { success: false, message: 'Tài khoản hoặc email không tồn tại trong hệ thống demo.' };
  }

  if (user.password_hash !== password) {
    return { success: false, message: 'Mật khẩu không chính xác.' };
  }

  const sessionUser = setCurrentUser(user, remember);
  return { success: true, user: sessionUser };
}

export function register({ username, email, password, full_name, phone, address, country }) {
  const existing = getUserByEmailOrUsername(username) || getUserByEmailOrUsername(email);
  if (existing) {
    return { success: false, message: 'Tên đăng nhập hoặc email đã được sử dụng.' };
  }

  const newUser = createUser({
    username,
    email,
    password,
    full_name,
    phone,
    address,
    country
  });

  const sessionUser = setCurrentUser(newUser, false);
  return { success: true, user: sessionUser };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  window.location.href = (window.location.pathname.includes('/admin/')) ? '../index.html' : 'index.html';
}

export function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    const redirectUrl = encodeURIComponent(window.location.pathname + window.location.search);
    const loginPath = window.location.pathname.includes('/admin/') ? '../login.html' : 'login.html';
    window.location.href = `${loginPath}?redirect=${redirectUrl}`;
    return false;
  }
  return user;
}

export function requireAdmin() {
  const user = getCurrentUser();
  if (!user) {
    const redirectUrl = encodeURIComponent(window.location.pathname + window.location.search);
    window.location.href = `../login.html?redirect=${redirectUrl}`;
    return false;
  }

  if (user.role !== 'admin') {
    alert('Truy cập bị từ chối: Trang này chỉ dành riêng cho Quản trị viên.');
    window.location.href = '../index.html';
    return false;
  }

  return user;
}
