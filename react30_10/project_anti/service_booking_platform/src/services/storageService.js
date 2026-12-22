import { STORAGE_KEYS } from '../utils/constants';
import {
  SEED_BOOKINGS,
  SEED_CATEGORIES,
  SEED_REVIEWS,
  SEED_SERVICES,
  SEED_USERS,
} from '../data/seedData';

export function readStorage(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    console.error(`Failed reading key "${key}" from localStorage:`, error);
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Failed writing key "${key}" to localStorage:`, error);
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Failed removing key "${key}" from localStorage:`, error);
  }
}

export function initializeSeedData() {
  writeStorage(STORAGE_KEYS.USERS, SEED_USERS);//writeStorage(STORAGE_KEYS.USERS, SEED_USERS); every i update name in code it also change in verytime refresh in use this line right
  if (readStorage(STORAGE_KEYS.USERS) === null) {
    writeStorage(STORAGE_KEYS.USERS, SEED_USERS);
  }
  if (readStorage(STORAGE_KEYS.CATEGORIES) === null) {
    writeStorage(STORAGE_KEYS.CATEGORIES, SEED_CATEGORIES);
  }
  if (readStorage(STORAGE_KEYS.SERVICES) === null) {
    writeStorage(STORAGE_KEYS.SERVICES, SEED_SERVICES);
  }
  if (readStorage(STORAGE_KEYS.BOOKINGS) === null) {
    writeStorage(STORAGE_KEYS.BOOKINGS, SEED_BOOKINGS);
  }
  if (readStorage(STORAGE_KEYS.REVIEWS) === null) {
    writeStorage(STORAGE_KEYS.REVIEWS, SEED_REVIEWS);
  }
}
