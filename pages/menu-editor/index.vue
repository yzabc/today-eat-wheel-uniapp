<template>
  <view class="page">
    <view class="nav">
      <view class="nav-left" @click="goBack">
        <text class="back-arrow">‹</text>
        <text class="back-text">返回</text>
      </view>
      <text class="nav-title">编辑菜单</text>
      <button class="nav-save" @click="handleSave">保存</button>
    </view>

    <scroll-view scroll-y class="content">
      <view class="section glass-card">
        <text class="section-title">菜单列表</text>
        <view class="menu-tabs">
          <view
            v-for="(menu, index) in localState.menus"
            :key="menu.id"
            :class="['menu-tab', currentMenu.id === menu.id && 'menu-tab-active']"
            @click="selectMenu(menu.id)"
          >
            <view class="tab-main">
              <text class="tab-name">{{ menu.name || `菜单${index + 1}` }}</text>
              <text class="tab-meta">{{ (menu.items || []).length }} 道</text>
            </view>
            <view v-if="localState.activeMenuId === menu.id" class="active-tag">使用中</view>
          </view>
        </view>
        <view class="menu-actions">
          <button class="small-btn secondary" @click="addMenu">新增菜单</button>
          <button class="small-btn" @click="setAsActive">设为当前使用</button>
        </view>
      </view>

      <view class="section glass-card" v-if="currentMenu.id">
        <text class="section-title">菜单信息</text>
        <view class="field">
          <text class="field-label">菜单名称</text>
          <input v-model="currentMenu.name" class="input" maxlength="12" placeholder="请输入菜单名称" />
        </view>
        <view class="field">
          <view class="field-row">
            <text class="field-label">菜品列表</text>
            <button v-if="localState.menus.length > 1" class="danger-text" @click="removeCurrentMenu">删除菜单</button>
          </view>
          <view class="dish-list">
            <view v-for="(dish, index) in currentMenu.items" :key="index" class="dish-item">
              <input
                :value="dish"
                class="input dish-input"
                maxlength="16"
                placeholder="请输入菜名"
                @input="updateDish(index, $event.detail.value)"
              />
              <button class="delete-btn" @click="removeDish(index)">删除</button>
            </view>
          </view>
          <button class="add-dish-btn" @click="addDish">+ 添加菜品</button>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { createMenu, loadMenus, saveMenus } from '@/utils/storage'

export default {
  data() {
    return {
      localState: {
        activeMenuId: '',
        menus: []
      },
      selectedMenuId: ''
    }
  },
  computed: {
    currentMenu() {
      return this.localState.menus.find(item => item.id === this.selectedMenuId) || {}
    }
  },
  onLoad() {
    const data = loadMenus()
    this.localState = JSON.parse(JSON.stringify(data))
    this.selectedMenuId = this.localState.activeMenuId || (this.localState.menus[0] && this.localState.menus[0].id) || ''
  },
  onBackPress() {
    this.goBack()
    return true
  },
  methods: {
    selectMenu(id) {
      this.selectedMenuId = id
    },
    setAsActive() {
      this.localState.activeMenuId = this.selectedMenuId
      uni.showToast({ title: '已切换当前菜单', icon: 'none' })
    },
    addMenu() {
      const menu = createMenu(this.localState.menus.length)
      this.localState.menus.push(menu)
      this.selectedMenuId = menu.id
    },
    removeCurrentMenu() {
      if (this.localState.menus.length <= 1) return
      const currentId = this.selectedMenuId
      const nextMenus = this.localState.menus.filter(item => item.id !== currentId)
      this.localState.menus = nextMenus
      if (this.localState.activeMenuId === currentId) {
        this.localState.activeMenuId = nextMenus[0].id
      }
      this.selectedMenuId = nextMenus[0].id
    },
    updateDish(index, value) {
      this.$set(this.currentMenu.items, index, value)
    },
    addDish() {
      if (!Array.isArray(this.currentMenu.items)) {
        this.$set(this.currentMenu, 'items', [])
      }
      this.currentMenu.items.push('')
    },
    removeDish(index) {
      this.currentMenu.items.splice(index, 1)
    },
    validateBeforeSave() {
      const normalizedMenus = this.localState.menus.map(menu => ({
        ...menu,
        name: (menu.name || '').trim() || '未命名菜单',
        items: (menu.items || []).map(item => (item || '').trim()).filter(Boolean)
      }))

      if (!normalizedMenus.length) {
        uni.showToast({ title: '至少保留一个菜单', icon: 'none' })
        return null
      }

      const invalid = normalizedMenus.find(item => !item.items.length)
      if (invalid) {
        uni.showToast({ title: `${invalid.name} 不能为空菜单`, icon: 'none' })
        return null
      }

      return {
        activeMenuId: this.localState.activeMenuId || normalizedMenus[0].id,
        menus: normalizedMenus
      }
    },
    handleSave() {
      const payload = this.validateBeforeSave()
      if (!payload) return
      saveMenus(payload)
      uni.showToast({ title: '已保存', icon: 'success' })
      setTimeout(() => {
        this.goBack()
      }, 280)
    },
    goBack() {
      uni.navigateBack({
        delta: 1,
        animationType: 'slide-out-right',
        animationDuration: 240,
        fail: () => {
          uni.reLaunch({ url: '/pages/index/index' })
        }
      })
    }
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: linear-gradient(180deg, #fbfbfd 0%, #f1f2f6 100%);
  display: flex;
  flex-direction: column;
}

.nav {
  padding: 26rpx 28rpx 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-left {
  min-width: 120rpx;
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.back-arrow {
  font-size: 42rpx;
  line-height: 1;
  color: #111;
}

.back-text,
.nav-save {
  font-size: 28rpx;
  color: #111;
}

.nav-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #111;
}

.nav-save {
  min-width: 120rpx;
  text-align: right;
  background: transparent;
  font-weight: 600;
}

.content {
  flex: 1;
  padding: 8rpx 28rpx 40rpx;
}

.section {
  margin-bottom: 24rpx;
}

.glass-card {
  padding: 28rpx;
  border-radius: 32rpx;
  background: rgba(255,255,255,0.78);
  backdrop-filter: blur(24rpx);
  box-shadow: 0 16rpx 48rpx rgba(17,17,17,0.08);
}

.section-title {
  display: block;
  margin-bottom: 24rpx;
  font-size: 34rpx;
  font-weight: 600;
  color: #111;
}

.menu-tabs {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.menu-tab {
  padding: 24rpx;
  border-radius: 24rpx;
  background: #f6f6f8;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20rpx;
}

.menu-tab-active {
  background: #111111;
}

.tab-main {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.tab-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #111;
}

.tab-meta {
  font-size: 24rpx;
  color: #8e8e93;
}

.menu-tab-active .tab-name,
.menu-tab-active .tab-meta,
.menu-tab-active .active-tag {
  color: #fff;
}

.active-tag {
  font-size: 24rpx;
  color: #6e6e73;
}

.menu-actions {
  margin-top: 20rpx;
  display: flex;
  gap: 16rpx;
}

.small-btn {
  flex: 1;
  padding: 24rpx;
  border-radius: 22rpx;
  background: #111;
  color: #fff;
  font-size: 28rpx;
}

.secondary {
  background: #ececf1;
  color: #111;
}

.field + .field {
  margin-top: 24rpx;
}

.field-label {
  font-size: 26rpx;
  color: #6e6e73;
}

.field-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16rpx;
}

.input {
  width: 100%;
  margin-top: 12rpx;
  padding: 26rpx 24rpx;
  border-radius: 22rpx;
  background: #f5f5f7;
  font-size: 28rpx;
  color: #111;
}

.dish-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.dish-item {
  display: flex;
  gap: 16rpx;
  align-items: center;
}

.dish-input {
  flex: 1;
  margin-top: 0;
}

.delete-btn,
.add-dish-btn {
  border-radius: 20rpx;
  font-size: 26rpx;
}

.delete-btn {
  min-width: 112rpx;
  padding: 24rpx 16rpx;
  background: #ffe9e7;
  color: #c44b3a;
}

.add-dish-btn {
  margin-top: 18rpx;
  padding: 26rpx;
  background: #ececf1;
  color: #111;
}

.danger-text {
  font-size: 24rpx;
  color: #c44b3a;
  background: transparent;
}
</style>
