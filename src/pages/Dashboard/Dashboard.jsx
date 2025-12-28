import { useEffect, useMemo, useState } from "react";
import * as XLSX from "xlsx";
import FisFormu from "../../components/FisFormu";
import FisListesi from "../../components/FisListesi";
import {
  fisleriDinle,
  fisEkle,
  fisSil,
  fisOdemeGuncelle,
} from "../../firebase/fisServisi";

export default function Dashboard({ onLogout }) {
  const [fisler, setFisler] = useState([]);
  const [odenenleriGizle, setOdenenleriGizle] = useState(true);
  const [hata, setHata] = useState("");

  // Firestore: canlı dinleme
  useEffect(() => {
    const unsub = fisleriDinle(
      (liste) => {
        setFisler(liste);
        setHata("");
      },
      (err) => {
        console.error(err);
        setHata("Veriler alınamadı. Firestore izinlerini kontrol etmeliyiz.");
      }
    );

    return () => unsub();
  }, []);

  const handleFisEkle = async (form) => {
    try {
      await fisEkle({
        fisNo: form.fisNo,
        alimTarih: form.alimTarih,
        kasaAdet: Number(form.kasaAdet),
        netKilo: Number(form.netKilo),
        cikanKilo: Number(form.cikanKilo),
        tutar: Number(form.tutar),
        sonOdeme: form.sonOdeme,
      });
    } catch (err) {
      console.error(err);
      setHata("Fiş eklenemedi. Firestore izinlerini kontrol etmeliyiz.");
    }
  };

  const handleFisSil = async (id) => {
    try {
      await fisSil(id);
    } catch (err) {
      console.error(err);
      setHata("Fiş silinemedi. Firestore izinlerini kontrol etmeliyiz.");
    }
  };

  const handleOdemeDegistir = async (id, odendiMi) => {
    try {
      await fisOdemeGuncelle(id, odendiMi);
    } catch (err) {
      console.error(err);
      setHata("Ödeme durumu güncellenemedi.");
    }
  };

  const gorunenFisler = useMemo(() => {
    if (!odenenleriGizle) return fisler;
    return fisler.filter((f) => !f.odendi);
  }, [fisler, odenenleriGizle]);

  const toplamTutar = useMemo(() => {
    return fisler.reduce((acc, f) => acc + (Number(f.tutar) || 0), 0);
  }, [fisler]);

  const odenmemisSayisi = useMemo(
    () => fisler.filter((f) => !f.odendi).length,
    [fisler]
  );
  const odenmisSayisi = useMemo(
    () => fisler.filter((f) => !!f.odendi).length,
    [fisler]
  );

  const excelIndir = () => {
    const satirlar = fisler.map((f) => ({
      "Fiş No": f.fisNo,
      "Alım Tarihi": f.alimTarih,
      "Kasa Adet": f.kasaAdet,
      "Net Kilo": f.netKilo,
      "Çıkan Kilo": f.cikanKilo,
      Tutar: f.tutar,
      "Son Ödeme": f.sonOdeme?.replace("T", " "),
      "Ödeme Durumu": f.odendi ? "Ödendi" : "Ödenmedi",
    }));

    const ws = XLSX.utils.json_to_sheet(satirlar);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Fisler");

    const dosyaAdi = `fis_deposu_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(wb, dosyaAdi);
  };

  return (
    <div style={styles.sayfa}>
      <div style={styles.ust}>
        <div>
          <h2 style={{ margin: 0 }}>Fiş Deposu</h2>
          <p style={{ margin: "6px 0 0", opacity: 0.8, fontSize: 13 }}>
            Toplam: <b>{fisler.length}</b> — Ödenmedi: <b>{odenmemisSayisi}</b>{" "}
            — Ödendi: <b>{odenmisSayisi}</b> — Toplam Tutar:{" "}
            <b>{toplamTutar}</b>
          </p>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <label
            style={{
              display: "flex",
              gap: 8,
              alignItems: "center",
              fontSize: 13,
            }}
          >
            <input
              type="checkbox"
              checked={odenenleriGizle}
              onChange={(e) => setOdenenleriGizle(e.target.checked)}
            />
            Ödenenleri gizle
          </label>

          <button onClick={excelIndir} style={styles.excelButon}>
            Excel İndir
          </button>

          <button onClick={onLogout} style={styles.cikis}>
            Çıkış
          </button>
        </div>
      </div>

      {hata && <div style={styles.hataKutusu}>{hata}</div>}

      <FisFormu onEkle={handleFisEkle} />

      <FisListesi
        fisler={gorunenFisler}
        onSil={handleFisSil}
        onOdemeDegistir={handleOdemeDegistir}
      />
    </div>
  );
}

const styles = {
  sayfa: {
    minHeight: "100vh",
    background: "#f6f7fb",
    padding: 16,
  },
  ust: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 16,
  },
  cikis: {
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid #ddd",
    background: "white",
    cursor: "pointer",
    fontWeight: 600,
  },
  excelButon: {
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid #ddd",
    background: "white",
    cursor: "pointer",
    fontWeight: 600,
  },
  hataKutusu: {
    background: "white",
    border: "1px solid #ffd1d1",
    color: "crimson",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
};
