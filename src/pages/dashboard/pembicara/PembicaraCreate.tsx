import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { InputText } from "../../../components/ui/InputText";
import { Button } from "../../../components/Button";
import { Link } from "react-router-dom";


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

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    console.log(data);
    alert("Pembicara Berhasil Ditambahkan");
    navigate("/dashboard/pembicara"); 
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-6">
      <div className="w-150 bg-[#FCE7F3] shadow-lg rounded-2xl p-10">
        <h1 className="text-2xl font-bold mb-2 text-center text-red-900 ">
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
            {errors.Foto && <p className="text-red-500 text-sm">{errors.Foto.message?.toString()}</p>}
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
              to="/dashboard/pembicara/create"
              className="bg-gray-500 text-white py-2 px-6 rounded hover:bg-gray-600 transition shadow-md whitespace-nowrap"
            >
              Batal
            </Link>
          </div>
            
        </form>
      </div>
    </div>
  );
}