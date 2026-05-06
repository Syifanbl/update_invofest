import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router-dom";
import { useCategoryStore } from "../../../store/useCategory"; // Sesuaikan path store
import { InputText } from "../../../components/ui/InputText";
import { Button } from "../../../components/Button";

const schema = z.object({
  Nama: z.string().min(1, "Nama kategori harus diisi"),
});

type FormData = {
  Nama: string;
};

export default function CategoryCreate() {
  const navigate = useNavigate();
  // Ambil fungsi addCategory dari store
  const addCategory = useCategoryStore((state) => state.addCategory);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    // 1. Simpan data ke Zustand
    addCategory(data.Nama); 
    
    alert("Kategori Berhasil Ditambahkan");
    
    // 2. Navigasi ke halaman list (bukan balik ke create)
    navigate("/dashboard/category"); 
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-150 bg-[#FCE7F3] shadow-lg rounded-2xl p-10">
        <h1 className="text-2xl font-bold mb-2 text-center text-red-900">Tambah Category Baru</h1>
        <p className="text-center mb-6 text-red-800">Silakan isi form di bawah ini</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <InputText
            label="Nama Kategori"
            Nama="Nama"
            register={register}
            error={errors.Nama?.message}
          />
          
          <div className="flex flex-row items-center gap-6 mt-6">
            <Button type="submit" label="Simpan" variant="primary" />
            <Link to="/dashboard/category" className="bg-gray-500 text-white py-2 px-6 rounded hover:bg-gray-600 transition shadow-md">
              Batal
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}