
import React, { useEffect, useState } from "react";
import { auth, db } from "../../components/Firebase";
import { doc, getDoc, query, collection, where, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../components/useAuth";

const DeliveryProtectedRoute = ({ children }) => {
  const { user, loading: authLoading, userRole } = useAuth();
  const [checkingPartner, setCheckingPartner] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      if (authLoading) return;

      if (!user) {
        navigate("/delivery/login");
        return;
      }

      if (userRole === "delivery") {
        setAuthorized(true);
        setCheckingPartner(false);
        return;
      }
      
      // Fallback manual check
      let partnerDoc = await getDoc(doc(db, "deliveryPartners", user.uid));
      let partnerData = partnerDoc.data();
      
      if (!partnerDoc.exists()) {
        const q = query(collection(db, "deliveryPartners"), where("uid", "==", user.uid));
        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
          await auth.signOut();
          navigate("/delivery/login");
          return;
        }
        partnerData = querySnapshot.docs[0].data();
      }
      
      if (!partnerData || partnerData.role !== "delivery") {
        await auth.signOut();
        navigate("/delivery/login");
        return;
      }
      
      setAuthorized(true);
      setCheckingPartner(false);
    };
    
    checkAuth();
  }, [user, authLoading, userRole, navigate]);

  if (authLoading || checkingPartner) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdf7ef]">
        <div className="w-12 h-12 border-4 border-[#e15a25] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return authorized ? children : null;
};

export default DeliveryProtectedRoute;
