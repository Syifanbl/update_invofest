// useCategoryStore.ts (atau gabung di useAuthStore)
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Category {
  id: string;
  name: string;
}

interface CategoryState {
  categories: Category[];
  addCategory: (name: string) => void;
  deleteCategory: (id: string) => void;
}

export const useCategoryStore = create<CategoryState>()(
  persist(
    (set) => ({
      categories: [],
      addCategory: (name) => set((state) => ({
        categories: [...state.categories, { id: Date.now().toString(), name }]
      })),
      deleteCategory: (id) => set((state) => ({
        categories: state.categories.filter((cat) => cat.id !== id)
      })),
    }),
    { name: "category-storage" }
  )
);