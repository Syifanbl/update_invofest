import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { InputText } from "../../../components/ui/InputText";
import { Button } from "../../../components/Button";
import { Link } from "react-router-dom";

const schema = z.object({
  Nama: z.string().min(1, "Nama kategori harus diisi"),
});

type FormData = {
  Nama: string;
};

export default function CategoryCreate() {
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
    alert("Kategori Berhasil Ditambahkan");
    navigate("/dashboard/category/create");
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-150 bg-[#FCE7F3] shadow-lg rounded-2xl p-10">
        <h1 className="text-2xl font-bold mb-2 text-center text-red-900">
          Tambah Category Baru
        </h1>
        <p className="text-center mb-6 text-red-800">Selamat datang di halaman category</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <InputText
            label="Nama Kategori"
            Nama="Nama"
            register={register}
            error={errors.Nama?.message}
          />
          
          <div className="flex flex-row items-center gap-6 mt-6">
            <div className="w-fit">
              <Button
                type="submit"
                label="Simpan"
                variant="primary"
              />
            </div>

            <Link 
              to="/dashboard/category/create" 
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