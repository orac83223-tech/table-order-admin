import { create } from 'zustand';
import { menuApi } from '@/services/menuApi';
import { categoryApi } from '@/services/categoryApi';
import type { Category, Menu, MenuCreateRequest, MenuUpdateRequest, MenuOrderItem } from '@/types';

interface MenuState {
  categories: Category[];
  menus: Menu[];
  selectedCategoryId: number | null;
  isLoading: boolean;
  error: string | null;

  fetchCategories: () => Promise<void>;
  addCategory: (name: string) => Promise<void>;
  editCategory: (id: number, name: string) => Promise<void>;
  deleteCategory: (id: number) => Promise<void>;

  fetchMenus: (categoryId?: number) => Promise<void>;
  addMenu: (data: MenuCreateRequest) => Promise<void>;
  editMenu: (id: number, data: MenuUpdateRequest) => Promise<void>;
  deleteMenu: (id: number) => Promise<void>;
  updateMenuOrder: (items: MenuOrderItem[]) => Promise<void>;

  selectCategory: (id: number) => void;
}

export const useMenuStore = create<MenuState>((set, get) => ({
  categories: [],
  menus: [],
  selectedCategoryId: null,
  isLoading: false,
  error: null,

  fetchCategories: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await categoryApi.getCategories();
      if (response.success && response.data) {
        const categories = response.data;
        set({ categories, isLoading: false });
        if (!get().selectedCategoryId && categories.length > 0) {
          const firstId = categories[0]?.id;
          if (firstId !== undefined) {
            set({ selectedCategoryId: firstId });
            await get().fetchMenus(firstId);
          }
        }
      }
    } catch {
      set({ error: 'common.serverError', isLoading: false });
    }
  },

  addCategory: async (name: string) => {
    try {
      const response = await categoryApi.createCategory(name);
      if (response.success && response.data) {
        set((s) => ({ categories: [...s.categories, response.data!] }));
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  editCategory: async (id: number, name: string) => {
    try {
      const response = await categoryApi.updateCategory(id, name);
      if (response.success && response.data) {
        set((s) => ({
          categories: s.categories.map((c) => (c.id === id ? response.data! : c)),
        }));
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  deleteCategory: async (id: number) => {
    try {
      const response = await categoryApi.deleteCategory(id);
      if (response.success) {
        const { categories, selectedCategoryId } = get();
        const filtered = categories.filter((c) => c.id !== id);
        const newSelected =
          selectedCategoryId === id ? (filtered[0]?.id ?? null) : selectedCategoryId;
        set({ categories: filtered, selectedCategoryId: newSelected });
        if (newSelected) {
          await get().fetchMenus(newSelected);
        } else {
          set({ menus: [] });
        }
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  fetchMenus: async (categoryId?: number) => {
    set({ isLoading: true, error: null });
    try {
      const response = await menuApi.getMenus(categoryId);
      if (response.success && response.data) {
        set({ menus: response.data, isLoading: false });
      }
    } catch {
      set({ error: 'common.serverError', isLoading: false });
    }
  },

  addMenu: async (data: MenuCreateRequest) => {
    try {
      const response = await menuApi.createMenu(data);
      if (response.success && response.data) {
        const { selectedCategoryId } = get();
        if (data.categoryId === selectedCategoryId) {
          set((s) => ({ menus: [...s.menus, response.data!] }));
        }
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  editMenu: async (id: number, data: MenuUpdateRequest) => {
    try {
      const response = await menuApi.updateMenu(id, data);
      if (response.success && response.data) {
        set((s) => ({
          menus: s.menus.map((m) => (m.id === id ? response.data! : m)),
        }));
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  deleteMenu: async (id: number) => {
    try {
      const response = await menuApi.deleteMenu(id);
      if (response.success) {
        set((s) => ({ menus: s.menus.filter((m) => m.id !== id) }));
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  updateMenuOrder: async (items: MenuOrderItem[]) => {
    try {
      const response = await menuApi.updateMenuOrder(items);
      if (response.success) {
        set((s) => ({
          menus: s.menus.map((m) => {
            const orderItem = items.find((i) => i.menuId === m.id);
            return orderItem ? { ...m, displayOrder: orderItem.displayOrder } : m;
          }).sort((a, b) => a.displayOrder - b.displayOrder),
        }));
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  selectCategory: (id: number) => {
    set({ selectedCategoryId: id });
    get().fetchMenus(id);
  },
}));
