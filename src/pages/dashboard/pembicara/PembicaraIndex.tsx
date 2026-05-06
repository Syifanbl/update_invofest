import { Link } from "react-router-dom";
import { usePembicaraStore } from "../../../store/usePembicara"; 

export default function PembicaraIndex() {
  // Ambil data pembicara dan fungsi hapus dari Zustand
  const { pembicaras, deletePembicara } = usePembicaraStore();

  return (
    <div className="p-6 w-full"> 
      <div className="flex flex-col items-start mb-6 w-full">
        <div>
          <h1 className="text-2xl font-bold text-red-900">Pembicara</h1>
          <p className="text-gray-600">Selamat datang di halaman Pembicara</p>
        </div>

        <Link
          to="/dashboard/pembicara/create"
          className="mt-4 bg-red-900 hover:bg-red-800 text-white px-5 py-2 rounded-lg transition duration-200 flex items-center gap-2 shadow-sm font-bold"
        >
          <span className="text-lg font-bold">+</span> Tambah Pembicara
        </Link>
      </div>

      {/* Tabel untuk menampilkan data pembicara */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-red-50">
        <table className="w-full text-left border-collapse">
          <thead className="bg-red-900 text-white">
            <tr>
              <th className="p-4 uppercase text-sm tracking-wider">Nama Pembicara</th>
              <th className="p-4 uppercase text-sm tracking-wider">Role / Jabatan</th>
              <th className="p-4 text-center uppercase text-sm tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pembicaras.map((p) => (
              <tr key={p.id} className="hover:bg-red-50/50 transition-colors">
                <td className="p-4 font-semibold text-gray-800">{p.Nama}</td>
                <td className="p-4 text-gray-600">{p.Role}</td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => {
                      if (window.confirm(`Hapus pembicara ${p.Nama}?`)) {
                        deletePembicara(p.id);
                      }
                    }}
                    className="bg-red-600 hover:bg-red-800 text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-sm transition active:scale-95"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}

            {/* Tampilan jika belum ada data */}
            {pembicaras.length === 0 && (
              <tr>
                <td colSpan={3} className="p-12 text-center text-gray-400 italic">
                  Belum ada data pembicara yang terdaftar.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}