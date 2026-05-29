import React, { useEffect, useState } from "react";
import { auth, db } from "./Firebase";
import { onAuthStateChanged, signOut, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp, query, collection, where, getDocs } from "firebase/firestore";
import { AuthContext } from "./useAuth";
import {
  signupCustomer,
  loginCustomer,
  logoutCustomer,
  onCustomerAuthStateChange,
  getCurrentCustomer,
  triggerAuthChange,
} from "../services/customerAuthService";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    let unsubscribeFirebase = null;
    let unsubscribeCustomer = null;

    console.log("AuthProvider initializing...");

    // First check for customer session
    const customerSession = getCurrentCustomer();
    console.log("Customer session found:", customerSession);
    if (customerSession) {
      setUser(customerSession);
      setUserRole("customer");
      setUserData(customerSession);
      setLoading(false);
    } else {
      // Check Firebase Auth for admin/delivery
      unsubscribeFirebase = onAuthStateChanged(auth, async (u) => {
        console.log("Firebase auth user:", u);
        if (u) {
          setUser(u);
          
          // Check if user is admin
          const adminDoc = await getDoc(doc(db, "admin", u.uid));
          if (adminDoc.exists()) {
            setUserRole("admin");
            setUserData(adminDoc.data());
          } else {
            // Check if user is delivery partner
            let partnerDoc = await getDoc(doc(db, "deliveryPartners", u.uid));
            if (partnerDoc.exists()) {
              setUserRole("delivery");
              setUserData(partnerDoc.data());
            } else {
              // Check if partner is stored with random ID but has uid field
              const q = query(collection(db, "deliveryPartners"), where("uid", "==", u.uid));
              const querySnapshot = await getDocs(q);
              if (!querySnapshot.empty) {
                setUserRole("delivery");
                setUserData(querySnapshot.docs[0].data());
              } else {
                // Default to customer if nothing else, but we won't use Firebase Auth for customers
                setUserRole("customer");
                setUserData({ email: u.email });
              }
            }
          }
        } else {
          setUser(null);
          setUserRole(null);
          setUserData(null);
        }
        
        setLoading(false);
      });
    }

    // Listen for customer auth changes
    unsubscribeCustomer = onCustomerAuthStateChange((customer) => {
      console.log("Customer auth change:", customer);
      if (customer) {
        setUser(customer);
        setUserRole("customer");
        setUserData(customer);
        setLoading(false);
      } else if (!getCurrentCustomer()) {
        // Only reset if no customer session
        setUser(null);
        setUserRole(null);
        setUserData(null);
      }
    });

    return () => {
      if (unsubscribeFirebase) unsubscribeFirebase();
      if (unsubscribeCustomer) unsubscribeCustomer();
    };
  }, []);

  const login = async (email, password) => {
    // Try customer login first
    try {
      const customer = await loginCustomer(email, password);
      triggerAuthChange();
      return customer;
    } catch (customerError) {
      // If customer login fails, try Firebase Auth for admin/delivery
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
      } catch (firebaseError) {
        throw customerError || firebaseError;
      }
    }
  };

  const signup = async (email, password, displayName) => {
    // Only use customer signup for regular users
    const customer = await signupCustomer(email, password, displayName);
    triggerAuthChange();
    return customer;
  };

  const logout = async () => {
    // Logout both customer and Firebase Auth
    logoutCustomer();
    try {
      await signOut(auth);
    } catch (e) {
      // Ignore Firebase logout errors if not logged in
    }
    triggerAuthChange();
  };

  const value = { user, loading, login, signup, logout, userRole, userData };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
