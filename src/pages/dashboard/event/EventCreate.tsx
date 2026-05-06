import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router-dom";
import { InputText } from "../../../components/ui/InputText";
import { Button } from "../../../components/Button";
import { useEventStore } from "../../../store/useEvent"; 

// Schema Validasi menggunakan Zod
const schema = z.object({
  namaEvent: z.string().min(1, "Nama event harus diisi"),
  pembicara: z.string().min(1, "Pilih pembicara"),
  tanggal: z.string().min(1, "Tanggal harus diisi"),
  jam: z.string().min(1, "Jam harus diisi"),
});

type FormData = {
  namaEvent: string;
  pembicara: string;
  tanggal: string;
  jam: string;
};

export default function EventCreate() {
  const navigate = useNavigate();
  
  // Ambil fungsi addEvent dari Zustand Store
  const addEvent = useEventStore((state) => state.addEvent);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    // 1. Simpan ke Store
    addEvent({
      namaEvent: data.namaEvent,
      pembicara: data.pembicara,
      tanggal: data.tanggal,
      jam: data.jam, 
    });

    // 2. Notifikasi & Navigasi
    alert("Event Berhasil Disimpan");
    navigate("/dashboard/event");
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-6">
      <div className="w-150 bg-[#FCE7F3] shadow-lg rounded-2xl p-10 border border-red-100">
        <h1 className="text-2xl font-bold mb-2 text-center text-red-900 ">
          Tambah Event Baru
        </h1>
        <p className="text-center mb-6 text-red-800">Isi detail event di bawah ini</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Nama Event */}
          <InputText
            label="Nama Event"
            Nama="namaEvent"
            register={register}
            error={errors.namaEvent?.message}
          />

          {/* Pembicara */}
          <InputText
            label="Pembicara"
            Nama="pembicara"
            register={register}
            error={errors.pembicara?.message}
          />

          {/* Tanggal & Jam Berjejer */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-red-900 font-semibold">Tanggal</label>
              <input 
                type="date" 
                {...register("tanggal")}
                className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-900 outline-none bg-white"
              />
              {errors.tanggal && (
                <p className="text-red-500 text-xs mt-1 italic">{errors.tanggal.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-red-900 font-semibold">Jam</label>
              <input 
                type="time" 
                {...register("jam")}
                className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-900 outline-none bg-white"
              />
              {errors.jam && (
                <p className="text-red-500 text-xs mt-1 italic">{errors.jam.message}</p>
              )}
            </div>
          </div>
          
          <div className="flex flex-row items-center gap-6 mt-8">
            <div className="w-fit">
              <Button
                type="submit"
                label="Simpan"
                variant="primary"
              />
            </div>

            <Link 
              to="/dashboard/event" 
              className="bg-gray-500 text-white py-2 px-6 rounded hover:bg-gray-600 transition shadow-md whitespace-nowrap font-bold"
            >
              Batal
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}