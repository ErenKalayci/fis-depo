import { db } from "./firebaseAyar";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

const fislerCol = collection(db, "fisler");

// Listeyi canlı dinle (her cihazda anlık güncellenir)
export function fisleriDinle(onData, onError) {
  const q = query(fislerCol, orderBy("createdAt", "desc"));

  return onSnapshot(
    q,
    (snap) => {
      const liste = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      onData(liste);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

// Yeni fiş ekle
export async function fisEkle(fis) {
  return addDoc(fislerCol, {
    ...fis,
    odendi: false,
    createdAt: serverTimestamp(),
  });
}

// Fiş sil
export async function fisSil(id) {
  return deleteDoc(doc(db, "fisler", id));
}

// Ödeme durumunu değiştir
export async function fisOdemeGuncelle(id, odendiMi) {
  return updateDoc(doc(db, "fisler", id), {
    odendi: odendiMi,
    odemeIsaretlemeTarihi: odendiMi ? serverTimestamp() : null,
  });
}
