/**
 * TravelViet - Cart & Checkout Layer
 */

import { showToast, generateBookingCode, formatVND } from './utils.js';
import { createBooking } from './data.js';
import { getCurrentUser } from './auth.js';

const CART_KEY = 'TRAVELVIET_CART';

export function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading cart:', e);
  }
  return [];
}

export function saveCart(items) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartBadge();
  } catch (e) {
    console.error('Error saving cart:', e);
  }
}

export function addToCart(item) {
  const cart = getCart();
  
  // Check if identical item exists
  const existingIndex = cart.findIndex(i => {
    if (i.item_type !== item.item_type) return false;
    if (item.item_type === 'tour') return i.tour_id === item.tour_id;
    if (item.item_type === 'flight') return i.flight_id === item.flight_id && i.fare_id === item.fare_id;
    return false;
  });

  if (existingIndex > -1) {
    cart[existingIndex].quantity += (item.quantity || 1);
  } else {
    cart.push({
      item_type: item.item_type,
      flight_id: item.flight_id || null,
      tour_id: item.tour_id || null,
      fare_id: item.fare_id || null,
      title: item.title,
      subtitle: item.subtitle || '',
      image: item.image || '',
      unit_price: Number(item.unit_price) || 0,
      quantity: Number(item.quantity) || 1,
      metadata: item.metadata || {}
    });
  }

  saveCart(cart);
  showToast(`Đã thêm "${item.title}" vào giỏ hàng thành công!`, 'success');
}

export function removeFromCart(index) {
  const cart = getCart();
  if (index >= 0 && index < cart.length) {
    const removed = cart.splice(index, 1)[0];
    saveCart(cart);
    showToast(`Đã xóa "${removed.title}" khỏi giỏ hàng.`, 'info');
  }
}

export function updateQuantity(index, quantity) {
  const cart = getCart();
  if (index >= 0 && index < cart.length) {
    const qty = parseInt(quantity, 10);
    if (qty <= 0) {
      removeFromCart(index);
    } else {
      cart[index].quantity = qty;
      saveCart(cart);
    }
  }
}

export function clearCart() {
  saveCart([]);
}

export function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + (item.unit_price * item.quantity), 0);
}

export function getCartCount() {
  const cart = getCart();
  return cart.reduce((count, item) => count + item.quantity, 0);
}

export function updateCartBadge() {
  const count = getCartCount();
  const badges = document.querySelectorAll('.cart-badge');
  badges.forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-flex' : 'none';
  });
}

export function submitCheckout({ customer_name, customer_email, customer_phone, country, notes }) {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    return { success: false, requireLogin: true, message: 'Vui lòng đăng nhập tài khoản trước khi thực hiện đặt vé.' };
  }

  const cart = getCart();
  if (cart.length === 0) {
    return { success: false, message: 'Giỏ hàng của bạn đang trống.' };
  }

  if (!customer_name || !customer_name.trim()) {
    return { success: false, message: 'Vui lòng nhập họ và tên.' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!customer_email || !emailRegex.test(customer_email.trim())) {
    return { success: false, message: 'Vui lòng nhập địa chỉ email hợp lệ.' };
  }

  if (!customer_phone || !customer_phone.trim()) {
    return { success: false, message: 'Vui lòng nhập số điện thoại liên hệ.' };
  }

  const bookingCode = generateBookingCode();
  const totalAmount = getCartTotal();

  const booking = createBooking({
    booking_code: bookingCode,
    user_id: currentUser.id,
    customer_name: customer_name.trim(),
    customer_email: customer_email.trim(),
    customer_phone: customer_phone.trim(),
    country: country || 'Việt Nam',
    notes: notes ? notes.trim() : '',
    total_amount: totalAmount,
    items: cart
  });

  // Clear cart after booking
  clearCart();

  // Create demo mailto link
  const emailSubject = encodeURIComponent(`[TravelViet] Xác nhận đơn đặt hàng ${bookingCode}`);
  const emailBody = encodeURIComponent(
    `Xin chào ${customer_name},\n\n` +
    `Cảm ơn quý khách đã tin tưởng và lựa chọn TravelViet.\n` +
    `Mã đặt chỗ của quý khách là: ${bookingCode}\n` +
    `Tổng giá trị: ${formatVND(totalAmount)}\n\n` +
    `Chi tiết các dịch vụ:\n` +
    cart.map((item, idx) => `${idx + 1}. ${item.title} (x${item.quantity}) - ${formatVND(item.unit_price * item.quantity)}`).join('\n') +
    `\n\nBộ phận chăm sóc khách hàng của chúng tôi sẽ liên hệ quý khách trong thời gian sớm nhất.\n` +
    `Trân trọng,\nĐội ngũ TravelViet`
  );
  const mailtoLink = `mailto:${customer_email}?subject=${emailSubject}&body=${emailBody}`;

  return {
    success: true,
    booking,
    mailtoLink
  };
}
