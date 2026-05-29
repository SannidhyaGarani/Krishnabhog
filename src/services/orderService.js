
import { db } from "../components/Firebase";
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  getDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  runTransaction,
  Timestamp,
} from "firebase/firestore";

const ORDERS_COLLECTION = "orders";

export const createOrder = async (orderData) => {
  console.log("orderService.createOrder called with orderData:", orderData);
  try {
    // First, check inventory (if product has quantity field)
    for (const item of orderData.items) {
      if (item.productId) {
        const productRef = doc(db, "products", item.productId);
        const productSnap = await getDoc(productRef);
        if (!productSnap.exists()) {
          throw new Error(`Product ${item.name} not found`);
        }
        const product = productSnap.data();
        if (!product.available) {
          throw new Error(`${item.name} is out of stock`);
        }
        // Only check quantity if product has quantity field
        if (product.quantity !== undefined && product.quantity !== null) {
          if (product.quantity < item.quantity) {
            throw new Error(`Insufficient quantity for ${item.name}`);
          }
        }
      }
    }

    console.log("Adding order to Firestore:", { ...orderData, status: "Pending" });
    // Create order
    const orderRef = await addDoc(collection(db, ORDERS_COLLECTION), {
      ...orderData,
      orderId: null,
      status: "Pending",
      paymentStatus: "Pending",
      assignedDeliveryPartner: null,
      deliveryProof: null,
      timeline: [
        {
          status: "Order Placed",
          time: Timestamp.now(),
        },
      ],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    // Update order with orderId
    await updateDoc(orderRef, {
      orderId: orderRef.id,
    });

    // Update inventory using transaction (only if product has quantity)
    await runTransaction(db, async (tx) => {
      for (const item of orderData.items) {
        if (item.productId) {
          const productRef = doc(db, "products", item.productId);
          const productSnap = await tx.get(productRef);
          if (productSnap.exists()) {
            const product = productSnap.data();
            // Only update quantity if product has quantity field
            if (product.quantity !== undefined && product.quantity !== null) {
              const newQuantity = product.quantity - item.quantity;
              
              tx.update(productRef, {
                quantity: newQuantity,
                available: newQuantity > 0,
              });
            }
          }
        }
      }
    });

    // Create notification
    await addDoc(collection(db, "notifications"), {
      userId: orderData.customerId,
      title: "Order Placed",
      body: `Your order #${orderRef.id.slice(-6)} has been placed successfully!`,
      type: "order_placed",
      orderId: orderRef.id,
      read: false,
      createdAt: serverTimestamp(),
    });

    return orderRef.id;
  } catch (error) {
    throw error;
  }
};

export const updateOrder = async (id, orderData) => {
  try {
    const orderRef = doc(db, ORDERS_COLLECTION, id);
    await updateDoc(orderRef, {
      ...orderData,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    throw error;
  }
};

export const updateOrderStatus = async (orderId, newStatus) => {
  try {
    const orderRef = doc(db, ORDERS_COLLECTION, orderId);
    const orderSnap = await getDoc(orderRef);
    
    if (!orderSnap.exists()) {
      throw new Error("Order not found");
    }
    
    const order = orderSnap.data();
    
    // Add to timeline
    const newTimeline = [
      ...(order.timeline || []),
      {
        status: newStatus,
        time: Timestamp.now(),
      },
    ];
    
    await updateDoc(orderRef, {
      status: newStatus,
      timeline: newTimeline,
      updatedAt: serverTimestamp(),
    });

    // Create notification
    await addDoc(collection(db, "notifications"), {
      userId: order.customerId,
      title: `Order ${newStatus}`,
      body: `Your order #${orderId.slice(-6)} is now ${newStatus}`,
      type: "order_update",
      orderId,
      read: false,
      createdAt: serverTimestamp(),
    });

  } catch (error) {
    throw error;
  }
};

export const getOrders = (callback) => {
  const q = query(collection(db, ORDERS_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const orders = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(orders);
  });
};

export const getOrderById = (orderId, callback) => {
  const orderRef = doc(db, ORDERS_COLLECTION, orderId);
  return onSnapshot(orderRef, (snapshot) => {
    if (snapshot.exists()) {
      callback({ id: snapshot.id, ...snapshot.data() });
    } else {
      callback(null);
    }
  });
};

export const getUserOrders = (userId, callback) => {
  const q = query(
    collection(db, ORDERS_COLLECTION),
    where("customerId", "==", userId),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snapshot) => {
    const orders = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(orders);
  });
};

export const getPartnerOrders = (partnerId, callback) => {
  const q = query(
    collection(db, ORDERS_COLLECTION),
    where("assignedDeliveryPartner", "==", partnerId),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snapshot) => {
    const orders = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(orders);
  });
};

export const assignDeliveryPartner = async (orderId, partnerId) => {
  try {
    await updateOrder(orderId, {
      assignedDeliveryPartner: partnerId,
      status: "Assigned",
      timeline: [
        {
          status: "Assigned",
          time: Timestamp.now(),
        },
      ],
    });
  } catch (error) {
    throw error;
  }
};

export const confirmOrder = async (orderId) => {
  try {
    await updateOrderStatus(orderId, "Confirmed");
  } catch (error) {
    throw error;
  }
};

export const rejectOrder = async (orderId, reason) => {
  try {
    await updateOrder(orderId, {
      status: "Rejected",
      rejectReason: reason,
      timeline: [
        {
          status: "Rejected",
          reason,
          time: Timestamp.now(),
        },
      ],
    });
  } catch (error) {
    throw error;
  }
};
