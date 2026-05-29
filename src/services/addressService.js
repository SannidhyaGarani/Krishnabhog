
import { db } from "../components/Firebase";
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";

const ADDRESSES_COLLECTION = "addresses";

export const getAddresses = (userId, callback) => {
  const q = query(
    collection(db, ADDRESSES_COLLECTION),
    where("userId", "==", userId)
  );
  return onSnapshot(q, (snapshot) => {
    const addresses = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(addresses);
  });
};

export const addAddress = async (userId, addressData) => {
  try {
    const docRef = await addDoc(collection(db, ADDRESSES_COLLECTION), {
      ...addressData,
      userId,
      isDefault: false,
    });
    return docRef.id;
  } catch (error) {
    throw error;
  }
};

export const updateAddress = async (addressId, addressData) => {
  try {
    const addressRef = doc(db, ADDRESSES_COLLECTION, addressId);
    await updateDoc(addressRef, addressData);
  } catch (error) {
    throw error;
  }
};

export const deleteAddress = async (addressId) => {
  try {
    await deleteDoc(doc(db, ADDRESSES_COLLECTION, addressId));
  } catch (error) {
    throw error;
  }
};

export const setDefaultAddress = async (userId, addressId) => {
  try {
    // First get all addresses for the user
    const q = query(
      collection(db, ADDRESSES_COLLECTION),
      where("userId", "==", userId)
    );
    const snapshot = await getDocs(q);
    
    // Set all to non-default
    snapshot.docs.forEach(async (docSnap) => {
      await updateDoc(doc(db, ADDRESSES_COLLECTION, docSnap.id), {
        isDefault: false,
      });
    });
    
    // Set selected to default
    await updateDoc(doc(db, ADDRESSES_COLLECTION, addressId), {
      isDefault: true,
    });
  } catch (error) {
    throw error;
  }
};
