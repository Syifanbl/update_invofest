import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router-dom";
import { InputText } from "../../../components/ui/InputText";
import { Button } from "../../../components/Button";
import { usePembicaraStore } from "../../../store/usePembicara"; 

const schema = z.object({
  Nama: z.string().min(1, "Nama pembicara harus diisi"),
  Role: z.string().min(1, "Role harus diisi"),
  Foto: z.any().optional(),
});

type FormData = {
  Nama: string;
  Role: string;
  Foto?: any;
};

export default function PembicaraCreate() {
  const navigate = useNavigate();
  
  // Ambil fungsi addPembicara dari Zustand Store
  const addPembicara = usePembicaraStore((state) => state.addPembicara);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    // 1. Simpan data ke Zustand Store
    // Untuk Foto, kita ambil nama filenya saja karena ini simulasi client-side storage
    addPembicara({
      Nama: data.Nama,
      Role: data.Role,
      Foto: data.Foto?.[0]?.name || "default-avatar.png",
    });

    // 2. Beri feedback dan pindah halaman
    alert("Pembicara Berhasil Ditambahkan");
    navigate("/dashboard/pembicara"); 
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-6">
      <div className="w-150 bg-[#FCE7F3] shadow-lg rounded-2xl p-10">
        <h1 className="text-2xl font-bold mb-2 text-center text-red-900">
          Tambah Pembicara Baru
        </h1>
        <p className="text-center mb-6 text-red-800">Silahkan isi data pembicara di bawah ini</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Input Nama */}
          <InputText
            label="Nama Pembicara"
            Nama="Nama"
            register={register}
            error={errors.Nama?.message}
          />

          {/* Input Role */}
          <InputText
            label="Role / Jabatan"
            Nama="Role"
            register={register}
            error={errors.Role?.message}
          />

          {/* Input Foto */}
          <div className="flex flex-col gap-1">
            <label className="text-red-900 font-semibold">Foto Pembicara</label>
            <input 
              type="file" 
              {...register("Foto")}
              className="w-full bg-white border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-900"
            />
            {errors.Foto && (
              <p className="text-red-500 text-sm">
                {errors.Foto.message?.toString()}
              </p>
            )}
          </div>
          
          <div className="flex flex-row items-center gap-6 mt-8">
            <div className="w-fit">
              <Button
                type="submit"
                label="Simpan"
                variant="primary"
              />
            </div>

            {/* Link Batal diarahkan kembali ke halaman index */}
            <Link 
              to="/dashboard/pembicara"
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