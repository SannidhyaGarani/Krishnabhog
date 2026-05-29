import { db } from "../components/Firebase";
import {
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";
import bcrypt from "bcryptjs";

const CUSTOMERS_COLLECTION = "customers";
const SESSION_STORAGE_KEY = "krishnabhog_customer_session";

// Hash password
const hashPassword = async (password) => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

// Verify password
const verifyPassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

// Signup customer (Firestore only)
export const signupCustomer = async (email, password, displayName) => {
  try {
    // Check if email already exists
    const q = query(collection(db, CUSTOMERS_COLLECTION), where("email", "==", email.toLowerCase()));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      throw new Error("Email already in use");
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create customer document
    const customerDoc = doc(collection(db, CUSTOMERS_COLLECTION));
    await setDoc(customerDoc, {
      email: email.toLowerCase(),
      displayName,
      password: hashedPassword,
      role: "customer",
      createdAt: serverTimestamp(),
    });

    // Create session object
    const session = {
      uid: customerDoc.id,
      email: email.toLowerCase(),
      displayName,
      role: "customer",
    };

    // Save to localStorage
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));

    return session;
  } catch (error) {
    throw error;
  }
};

// Login customer (Firestore only)
export const loginCustomer = async (email, password) => {
  try {
    // Find customer by email
    const q = query(collection(db, CUSTOMERS_COLLECTION), where("email", "==", email.toLowerCase()));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      throw new Error("Invalid email or password");
    }

    const customerDoc = querySnapshot.docs[0];
    const customerData = customerDoc.data();

    // Verify password
    const passwordMatch = await verifyPassword(password, customerData.password);
    if (!passwordMatch) {
      throw new Error("Invalid email or password");
    }

    // Create session object
    const session = {
      uid: customerDoc.id,
      email: customerData.email,
      displayName: customerData.displayName,
      role: "customer",
    };

    // Save to localStorage
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));

    return session;
  } catch (error) {
    throw error;
  }
};

// Logout customer
export const logoutCustomer = () => {
  localStorage.removeItem(SESSION_STORAGE_KEY);
};

// Get current customer from localStorage
export const getCurrentCustomer = () => {
  const sessionStr = localStorage.getItem(SESSION_STORAGE_KEY);
  if (!sessionStr) return null;
  try {
    return JSON.parse(sessionStr);
  } catch {
    return null;
  }
};

// Listen for auth changes (using localStorage)
export const onCustomerAuthStateChange = (callback) => {
  // Initial check
  callback(getCurrentCustomer());

  // Listen for storage events from other tabs/windows
  const handleStorageChange = (e) => {
    if (e.key === SESSION_STORAGE_KEY) {
      callback(getCurrentCustomer());
    }
  };

  window.addEventListener("storage", handleStorageChange);

  // Also add a custom event listener for local changes
  const handleCustomEvent = (e) => {
    callback(getCurrentCustomer());
  };
  window.addEventListener("krishnabhog_auth_change", handleCustomEvent);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener("krishnabhog_auth_change", handleCustomEvent);
  };
};

// Helper to trigger auth state change event
export const triggerAuthChange = () => {
  window.dispatchEvent(new CustomEvent("krishnabhog_auth_change"));
};
