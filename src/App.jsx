import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase/firebaseAyar";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";

export default function App() {
  const [kullanici, setKullanici] = useState(null);
  const [kontrolEdiliyor, setKontrolEdiliyor] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setKullanici(user);
      setKontrolEdiliyor(false);
    });
    return () => unsub();
  }, []);

  const logout = async () => {
    await signOut(auth);
  };

  if (kontrolEdiliyor) {
    return (
      <div
        style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}
      >
        Yükleniyor...
      </div>
    );
  }

  return kullanici ? <Dashboard onLogout={logout} /> : <Login />;
}
