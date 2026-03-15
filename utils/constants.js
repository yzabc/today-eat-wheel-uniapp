export const STORAGE_KEY = 'today-eat-wheel:menus'

export const DEFAULT_MENUS = {
  activeMenuId: 'lunch',
  menus: [
    {
      id: 'lunch',
      name: '午餐',
      items: ['黄焖鸡米饭', '番茄牛腩面', '轻食沙拉', '猪脚饭', '麻辣烫', '烤肉饭']
    },
    {
      id: 'dinner',
      name: '晚餐',
      items: ['寿喜锅', '牛肉粉', '煲仔饭', '饺子', '炒饭', '酸菜鱼']
    }
  ]
}

export const WHEEL_COLORS = [
  ['#111111', '#1f1f21'],
  ['#232326', '#34343a'],
  ['#3a3a40', '#4a4a52'],
  ['#565661', '#696977'],
  ['#7a7a89', '#8d8d9b'],
  ['#9d9da8', '#b0b0b9']
]
