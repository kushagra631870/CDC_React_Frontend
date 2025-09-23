import React, { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const ProtectedIITDH = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && currentUser.email.endsWith("@iitdh.ac.in")) {
        setUser(currentUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth]);

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      if (result.user.email.endsWith("@iitdh.ac.in")) {
        setUser(result.user);
      } else {
        alert("Access denied: Use IITDH email only.");
        await auth.signOut();
      }
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  if (loading) return <p>Loading...</p>;

  if (!user)
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <p>You must sign in with your IITDH account to access this page.</p>
        <button
          onClick={handleGoogleLogin}
          style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
        >
          Sign in with Google
        </button>
      </div>
    );

  return <>{children}</>;
};

export default ProtectedIITDH;
