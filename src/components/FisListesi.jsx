import { useEffect, useMemo, useState } from "react";

export default function FisListesi({ fisler, onSil, onOdemeDegistir }) {
  // her saniye yeniden render için
  const [simdi, setSimdi] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setSimdi(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (fisler.length === 0) {
    return (
      <div style={styles.kart}>
        <p style={{ margin: 0, opacity: 0.8 }}>
          Henüz fiş yok. Yukarıdan ekleyebilirsin.
        </p>
      </div>
    );
  }

  return (
    <div style={styles.kart}>
      <h3 style={{ marginTop: 0 }}>Kayıtlı Fişler</h3>

      <div style={{ overflowX: "auto" }}>
        <table style={styles.tablo}>
          <thead>
            <tr>
              <Th>Ödendi</Th>
              <Th>Fiş No</Th>
              <Th>Alım Tarih</Th>
              <Th>Kasa</Th>
              <Th>Net</Th>
              <Th>Çıkan</Th>
              <Th>Tutar</Th>
              <Th>Son Ödeme</Th>
              <Th>Kalan Süre (G:SS:DD:SS)</Th>
              <Th>İşlem</Th>
            </tr>
          </thead>

          <tbody>
            {fisler.map((fis) => (
              <tr key={fis.id}>
                <Td>
                  <input
                    type="checkbox"
                    checked={!!fis.odendi}
                    onChange={(e) => onOdemeDegistir(fis.id, e.target.checked)}
                  />
                </Td>

                <Td>{fis.fisNo}</Td>
                <Td>{fis.alimTarih}</Td>
                <Td>{fis.kasaAdet}</Td>
                <Td>{fis.netKilo}</Td>
                <Td>{fis.cikanKilo}</Td>
                <Td>{fis.tutar}</Td>
                <Td>{formatTarihSaat(fis.sonOdeme)}</Td>
                <Td style={{ fontVariantNumeric: "tabular-nums" }}>
                  {kalanSureSayisal(fis.sonOdeme, simdi)}
                </Td>

                <Td>
                  <button style={styles.silButon} onClick={() => onSil(fis.id)}>
                    Sil
                  </button>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ marginTop: 10, fontSize: 12, opacity: 0.75 }}>
        Kalan Süre formatı: <b>Gün:Saat:Dakika:Saniye</b> (ör: 3:04:12:09)
      </p>
    </div>
  );
}

function formatTarihSaat(deger) {
  if (!deger) return "";
  return deger.replace("T", " ");
}

function kalanSureSayisal(sonOdeme, simdiMs) {
  if (!sonOdeme) return "";

  const hedef = new Date(sonOdeme).getTime();
  let fark = hedef - simdiMs;

  if (Number.isNaN(hedef)) return "";

  // süre geçtiyse 0 göster
  if (fark <= 0) return "0:00:00:00";

  const saniye = Math.floor(fark / 1000);

  const gun = Math.floor(saniye / 86400);
  const kalanGunSaniye = saniye % 86400;

  const saat = Math.floor(kalanGunSaniye / 3600);
  const kalanSaatSaniye = kalanGunSaniye % 3600;

  const dakika = Math.floor(kalanSaatSaniye / 60);
  const sn = kalanSaatSaniye % 60;

  return `${gun}:${pad2(saat)}:${pad2(dakika)}:${pad2(sn)}`;
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function Th({ children }) {
  return <th style={styles.th}>{children}</th>;
}

function Td({ children, style }) {
  return <td style={{ ...styles.td, ...(style || {}) }}>{children}</td>;
}

const styles = {
  kart: {
    background: "white",
    borderRadius: 12,
    padding: 16,
    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
    border: "1px solid #eee",
  },
  tablo: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: 1100,
  },
  th: {
    textAlign: "left",
    fontSize: 13,
    padding: "10px 8px",
    borderBottom: "1px solid #eee",
    whiteSpace: "nowrap",
  },
  td: {
    padding: "10px 8px",
    borderBottom: "1px solid #f2f2f2",
    fontSize: 13,
    whiteSpace: "nowrap",
  },
  silButon: {
    padding: "6px 10px",
    borderRadius: 10,
    border: "1px solid #ddd",
    background: "white",
    cursor: "pointer",
  },
};
