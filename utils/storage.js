import { DEFAULT_MENUS, STORAGE_KEY } from './constants'

function clone(data) {
  return JSON.parse(JSON.stringify(data))
}

export function loadMenus() {
  try {
    const raw = uni.getStorageSync(STORAGE_KEY)
    if (!raw) {
      const initial = clone(DEFAULT_MENUS)
      saveMenus(initial)
      return initial
    }
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw
    if (!parsed || !Array.isArray(parsed.menus) || !parsed.activeMenuId) {
      throw new Error('invalid menus')
    }
    return parsed
  } catch (error) {
    const fallback = clone(DEFAULT_MENUS)
    saveMenus(fallback)
    return fallback
  }
}

export function saveMenus(data) {
  uni.setStorageSync(STORAGE_KEY, JSON.stringify(data))
}

export function buildMenuName(index) {
  return `菜单${index + 1}`
}

export function createMenu(index = 0) {
  return {
    id: `menu_${Date.now()}_${index}`,
    name: buildMenuName(index),
    items: ['示例菜品']
  }
}
