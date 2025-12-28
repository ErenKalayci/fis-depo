import { useState } from "react";

const baslangicDegerleri = {
  fisNo: "",
  alimTarih: "", // YYYY-MM-DD
  kasaAdet: "",
  netKilo: "",
  cikanKilo: "",
  tutar: "",
  sonOdeme: "", // YYYY-MM-DDTHH:mm
};

export default function FisFormu({ onEkle }) {
  const [form, setForm] = useState(baslangicDegerleri);
  const [hata, setHata] = useState("");

  const degistir = (alan) => (e) => {
    setForm((once) => ({ ...once, [alan]: e.target.value }));
  };

  const handleEkle = (e) => {
    e.preventDefault();
    setHata("");

    // Basit zorunlu alan kontrolü
    const zorunlular = [
      "fisNo",
      "alimTarih",
      "kasaAdet",
      "netKilo",
      "cikanKilo",
      "tutar",
      "sonOdeme",
    ];

    const eksikVarMi = zorunlular.some((k) => String(form[k]).trim() === "");
    if (eksikVarMi) {
      setHata("Lütfen tüm alanları doldur.");
      return;
    }

    onEkle(form);
    setForm(baslangicDegerleri);
  };

  return (
    <form onSubmit={handleEkle} style={styles.kart}>
      <h3 style={{ marginTop: 0 }}>Yeni Fiş Ekle</h3>

      <div style={styles.grid}>
        <Alan label="Fiş No" value={form.fisNo} onChange={degistir("fisNo")} />

        <Alan
          label="Alım Tarihi"
          type="date"
          value={form.alimTarih}
          onChange={degistir("alimTarih")}
        />

        <Alan
          label="Kasa Adet"
          type="number"
          value={form.kasaAdet}
          onChange={degistir("kasaAdet")}
        />

        <Alan
          label="Net Kilo"
          type="number"
          step="0.01"
          value={form.netKilo}
          onChange={degistir("netKilo")}
        />

        <Alan
          label="Çıkan Kilo"
          type="number"
          step="0.01"
          value={form.cikanKilo}
          onChange={degistir("cikanKilo")}
        />

        <Alan
          label="Tutar"
          type="number"
          step="0.01"
          value={form.tutar}
          onChange={degistir("tutar")}
        />

        <Alan
          label="Son Ödeme (Tarih-Saat)"
          type="datetime-local"
          value={form.sonOdeme}
          onChange={degistir("sonOdeme")}
        />
      </div>

      {hata && <p style={styles.hata}>{hata}</p>}

      <button type="submit" style={styles.buton}>
        Ekle
      </button>
    </form>
  );
}

function Alan({ label, ...props }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 13 }}>{label}</label>
      <input {...props} style={styles.input} />
    </div>
  );
}

const styles = {
  kart: {
    background: "white",
    borderRadius: 12,
    padding: 16,
    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
    border: "1px solid #eee",
    marginBottom: 16,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: 12,
    alignItems: "end",
  },
  input: {
    padding: 10,
    borderRadius: 10,
    border: "1px solid #ddd",
    outline: "none",
  },
  buton: {
    marginTop: 12,
    padding: "10px 14px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    background: "#111827",
    color: "white",
    fontWeight: 600,
  },
  hata: { color: "crimson", marginBottom: 0 },
};
