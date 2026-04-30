import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useMenuStore } from '../menuStore';

vi.mock('@/services/menuApi', () => ({
  menuApi: {
    getMenus: vi.fn(),
    createMenu: vi.fn(),
    updateMenu: vi.fn(),
    deleteMenu: vi.fn(),
    updateMenuOrder: vi.fn(),
  },
}));

vi.mock('@/services/categoryApi', () => ({
  categoryApi: {
    getCategories: vi.fn(),
    createCategory: vi.fn(),
    updateCategory: vi.fn(),
    deleteCategory: vi.fn(),
  },
}));

describe('menuStore', () => {
  beforeEach(() => {
    useMenuStore.setState({
      categories: [
        { id: 1, name: '메인', displayOrder: 1 },
        { id: 2, name: '사이드', displayOrder: 2 },
      ],
      menus: [
        { id: 1, categoryId: 1, name: '김치찌개', price: 9000, description: '', imageUrl: '', displayOrder: 1 },
      ],
      selectedCategoryId: 1,
      isLoading: false,
      error: null,
    });
  });

  it('selectCategory가 카테고리를 선택한다', async () => {
    const { menuApi } = await import('@/services/menuApi');
    vi.mocked(menuApi.getMenus).mockResolvedValue({ success: true, data: [], error: null });

    useMenuStore.getState().selectCategory(2);
    expect(useMenuStore.getState().selectedCategoryId).toBe(2);
  });

  it('addMenu가 메뉴를 추가한다', async () => {
    const { menuApi } = await import('@/services/menuApi');
    vi.mocked(menuApi.createMenu).mockResolvedValue({
      success: true,
      data: { id: 2, categoryId: 1, name: '된장찌개', price: 8000, description: '', imageUrl: '', displayOrder: 2 },
      error: null,
    });

    await useMenuStore.getState().addMenu({
      categoryId: 1, name: '된장찌개', price: 8000, description: '', imageUrl: '',
    });

    expect(useMenuStore.getState().menus).toHaveLength(2);
  });

  it('deleteMenu가 메뉴를 제거한다', async () => {
    const { menuApi } = await import('@/services/menuApi');
    vi.mocked(menuApi.deleteMenu).mockResolvedValue({ success: true, data: null, error: null });

    await useMenuStore.getState().deleteMenu(1);

    expect(useMenuStore.getState().menus).toHaveLength(0);
  });
});
