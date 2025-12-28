import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebaseAyar";

export default function Login() {
  const [email, setEmail] = useState("");
  const [sifre, setSifre] = useState("");
  const [hata, setHata] = useState("");
  const [yukleniyor, setYukleniyor] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setHata("");
    setYukleniyor(true);

    try {
      await signInWithEmailAndPassword(auth, email, sifre);
      // başarılı olunca App.jsx zaten kullanıcıyı algılayacak (birazdan bağlayacağız)
    } catch (err) {
      setHata("Giriş başarısız. Email veya şifre hatalı olabilir.");
    } finally {
      setYukleniyor(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={{ marginBottom: 12 }}>Giriş</h2>

        <label style={styles.label}>Email</label>
        <input
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="örn: admin@firma.com"
        />

        <label style={styles.label}>Şifre</label>
        <input
          style={styles.input}
          type="password"
          value={sifre}
          onChange={(e) => setSifre(e.target.value)}
          placeholder="••••••••"
        />

        {hata && <p style={styles.error}>{hata}</p>}

        <button style={styles.button} type="submit" disabled={yukleniyor}>
          {yukleniyor ? "Giriş yapılıyor..." : "Giriş Yap"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    background: "#f6f7fb",
    padding: 16,
  },
  card: {
    width: "100%",
    maxWidth: 360,
    background: "white",
    borderRadius: 12,
    padding: 20,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
  },
  label: { marginTop: 10, marginBottom: 6, fontSize: 14 },
  input: {
    padding: 10,
    borderRadius: 10,
    border: "1px solid #ddd",
    outline: "none",
  },
  button: {
    marginTop: 14,
    padding: 10,
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    background: "#111827",
    color: "white",
    fontWeight: 600,
  },
  error: { color: "crimson", marginTop: 10, marginBottom: 0, fontSize: 13 },
};
