import { Link } from "react-router-dom";
import { useCategoryStore } from "../../../store/useCategory"; // 

export default function CategoryIndex() {
  // Ambil data categories dan fungsi deleteCategory dari store
  const { categories, deleteCategory } = useCategoryStore();

  return (
    <div className="p-6 w-full"> 
      <div className="flex flex-col items-start mb-6 w-full">
        <h1 className="text-2xl font-bold text-red-900">Category</h1>
        <p className="text-gray-600">Daftar kategori yang tersedia</p>

        <Link
          to="/dashboard/category/create"
          className="mt-4 bg-red-900 hover:bg-red-800 text-white px-5 py-2 rounded-lg transition duration-200 flex items-center gap-2 shadow-sm"
        >
          <span className="text-lg font-bold">+</span> Tambah Category
        </Link>
      </div>

      {/* TABEL DATA */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-red-900 text-white">
            <tr>
              <th className="p-4">Nama Kategori</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="border-b hover:bg-red-50 transition">
                <td className="p-4 font-medium text-gray-800">{cat.name}</td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => deleteCategory(cat.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-sm transition"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
            
            {/* Tampilan jika data kosong */}
            {categories.length === 0 && (
              <tr>
                <td colSpan={2} className="p-10 text-center text-gray-400 italic">
                  Belum ada data kategori.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}