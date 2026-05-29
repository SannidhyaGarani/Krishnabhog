
import { auth, db } from "../components/Firebase";
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import {
  collection,
  addDoc,
  setDoc,
  doc,
  updateDoc,
  deleteDoc,
  getDocs,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

const DELIVERY_PARTNERS_COLLECTION = "deliveryPartners";

export const addDeliveryPartner = async (partnerData) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, partnerData.email, partnerData.password);
    const user = userCredential.user;

    await setDoc(doc(db, DELIVERY_PARTNERS_COLLECTION, user.uid), {
      uid: user.uid,
      name: partnerData.name,
      email: partnerData.email,
      phone: partnerData.phone,
      vehicleNumber: partnerData.vehicleNumber,
      role: "delivery",
      status: "active",
      createdAt: serverTimestamp(),
    });

    return user;
  } catch (error) {
    throw error;
  }
};

export const updateDeliveryPartner = async (id, partnerData) => {
  try {
    const partnerRef = doc(db, DELIVERY_PARTNERS_COLLECTION, id);
    await updateDoc(partnerRef, partnerData);
  } catch (error) {
    throw error;
  }
};

export const resetPartnerPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    throw error;
  }
};

export const deleteDeliveryPartner = async (id) => {
  try {
    const partnerRef = doc(db, DELIVERY_PARTNERS_COLLECTION, id);
    await deleteDoc(partnerRef);
  } catch (error) {
    throw error;
  }
};

export const getDeliveryPartners = (callback) => {
  const q = query(collection(db, DELIVERY_PARTNERS_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const partners = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(partners);
  });
};
