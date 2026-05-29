
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { auth, db } from "../../components/Firebase";
import { doc, getDoc } from "firebase/firestore";

const ProtectedRoute = ({ children }) => {
  const { user, loading: authLoading } = useAuth();
  const [checkingAdmin, setCheckingAdmin] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      if (!user) {
        setCheckingAdmin(false);
        setIsAdmin(false);
        return;
      }

      const adminDoc = await getDoc(doc(db, "admin", user.uid));
      if (adminDoc.exists()) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
      setCheckingAdmin(false);
    };

    checkAdmin();
  }, [user]);

  if (authLoading || checkingAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDF8F1]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#0F5E2F]"></div>
      </div>
    );
  }

  return isAdmin ? children : <Navigate to="/admin/login" />;
};

export default ProtectedRoute;
