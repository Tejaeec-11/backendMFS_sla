export function validateEmail(email) {
  if (!email || !email.trim()) return 'Email address is required.';
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(email.trim())) return 'Enter a valid email address.';
  return '';
}

export function validateRequired(value, label = 'Field') {
  if (value === null || value === undefined || String(value).trim() === '') {
    return `${label} is required.`;
  }
  return '';
}

export function validatePassword(password) {
  if (!password) return 'Password is required.';
  if (password.length < 6) return 'Password must be at least 6 characters.';
  return '';
}

export function validatePrice(value) {
  if (value === '' || value === null || value === undefined) return 'Price is required.';
  const num = Number(value);
  if (Number.isNaN(num) || num <= 0) return 'Price must be greater than 0.';
  return '';
}

export function validateFutureOrTodayDate(dateStr) {
  if (!dateStr) return 'Please choose a service date.';
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const chosen = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(chosen.getTime())) return 'Invalid date selected.';
  if (chosen < today) return 'Date cannot be in the past.';
  return '';
}

export function validateIndianPhone(phone) {
  if (!phone || !phone.trim()) return 'Phone number is required.';
  const digits = phone.replace(/[^\d]/g, '');
  if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) {
    return 'Enter a valid +91 Indian mobile number (10 digits).';
  }
  return '';
}

export function validatePinCode(pincode) {
  if (!pincode || !String(pincode).trim()) return '';
  if (!/^\d{6}$/.test(String(pincode).trim())) {
    return 'Enter a valid 6-digit Tamil Nadu PIN code.';
  }
  return '';
}
