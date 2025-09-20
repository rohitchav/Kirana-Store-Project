import { Product, Customer, Debt, Bill, CartItem } from '../types';
import { Language } from '../contexts/LanguageContext';

const APP_STATE_KEY = 'kiranaStoreState';
const LANGUAGE_KEY = 'kiranaStoreLanguage';

export interface AppState {
  products: Product[];
  customers: Customer[];
  debts: Debt[];
  completedBills: Bill[];
  isAuthenticated: boolean;
  cartItems: CartItem[];
  discount: number;
}

// Function to save the main application state
export const saveState = (state: AppState) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(APP_STATE_KEY, serializedState);
  } catch (err) {
    console.error("Could not save state to local storage", err);
  }
};

// Function to load the main application state
export const loadState = (): AppState | undefined => {
  try {
    const serializedState = localStorage.getItem(APP_STATE_KEY);
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState) as AppState;
  } catch (err) {
    console.error("Could not load state from local storage", err);
    return undefined;
  }
};

// Function to save the language preference
export const saveLanguage = (language: Language) => {
    try {
        localStorage.setItem(LANGUAGE_KEY, language);
    } catch (err) {
        console.error("Could not save language to local storage", err);
    }
};

// Function to load the language preference
export const loadLanguage = (): Language | undefined => {
    try {
        const lang = localStorage.getItem(LANGUAGE_KEY);
        if (lang === 'en' || lang === 'mr') {
            return lang;
        }
        return undefined;
    } catch (err) {
        console.error("Could not load language from local storage", err);
        return undefined;
    }
};