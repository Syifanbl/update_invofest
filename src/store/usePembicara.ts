import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Pembicara {
  id: string;
  Nama: string;
  Role: string;
  Foto?: string; // Kita simpan sebagai string (URL/fakepath) untuk simulasi
}

interface PembicaraState {
  pembicaras: Pembicara[];
  addPembicara: (data: Omit<Pembicara, "id">) => void;
  deletePembicara: (id: string) => void;
}

export const usePembicaraStore = create<PembicaraState>()(
  persist(
    (set) => ({
      pembicaras: [],
      addPembicara: (data) =>
        set((state) => ({
          pembicaras: [
            ...state.pembicaras,
            { ...data, id: Date.now().toString() },
          ],
        })),
      deletePembicara: (id) =>
        set((state) => ({
          pembicaras: state.pembicaras.filter((p) => p.id !== id),
        })),
    }),
    { name: "pembicara-storage" }
  )
);