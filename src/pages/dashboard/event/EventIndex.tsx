import { Link } from "react-router-dom";

export default function EventIndex() {
  return (
    <div className="p-6 w-full"> 
      <div className="flex flex-col items-start mb-6 w-full">
        <div>
          <h1 className="text-2xl font-bold text-red-900">Event</h1>
          <p className="text-gray-600">Selamat datang di halaman Event</p>
        </div>

        <Link
          to="/dashboard/event/create"
          className="mt-4 bg-red-900 hover:bg-red-800 text-white px-5 py-2 rounded-lg transition duration-200 flex items-center gap-2 shadow-sm"
        >
          <span className="text-lg font-bold">+</span> Tambah Event
        </Link>
      </div>
    </div>
  );
}