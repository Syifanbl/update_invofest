import { Link } from "react-router-dom";
import { useEventStore } from "../../../store/useEvent";

export default function EventIndex() {
  // Ambil data events dan fungsi delete dari store
  const { events, deleteEvent } = useEventStore();

  return (
    <div className="p-6 w-full">
      <div className="flex flex-col items-start mb-6 w-full">
        <div>
          <h1 className="text-2xl font-bold text-red-900">Event</h1>
          <p className="text-gray-600">Daftar event yang tersedia di Invofest</p>
        </div>

        <Link
          to="/dashboard/event/create"
          className="mt-4 bg-red-900 hover:bg-red-800 text-white px-5 py-2 rounded-lg transition duration-200 flex items-center gap-2 shadow-sm font-bold"
        >
          <span className="text-lg font-bold">+</span> Tambah Event
        </Link>
      </div>

      {/* Tabel Data Event */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-red-50">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-red-900 text-white">
              <tr>
                <th className="p-4 uppercase text-xs font-bold">Nama Event</th>
                <th className="p-4 uppercase text-xs font-bold">Pembicara</th>
                <th className="p-4 uppercase text-xs font-bold text-center">Waktu</th>
                <th className="p-4 uppercase text-xs font-bold text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {events.map((event) => (
                <tr key={event.id} className="hover:bg-red-50/50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-gray-800">{event.namaEvent}</p>
                    <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-semibold">
                      {event.kategori || "Umum"}
                    </span>
                  </td>
                  <td className="p-4 text-gray-600 text-sm">
                    {event.pembicara}
                  </td>
                  <td className="p-4 text-center">
                    <p className="text-sm font-semibold text-gray-700">{event.tanggal}</p>
                    <p className="text-xs text-gray-500">{event.jam} WIB</p>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => {
                        if (window.confirm(`Hapus event "${event.namaEvent}"?`)) {
                          deleteEvent(event.id);
                        }
                      }}
                      className="bg-red-100 text-red-600 hover:bg-red-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all active:scale-95"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}

              {/* Tampilan jika data masih kosong */}
              {events.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-gray-400 italic">
                    Belum ada event yang ditambahkan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}