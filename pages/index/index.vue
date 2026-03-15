<template>
  <view class="page">
    <view class="bg-orb orb-1"></view>
    <view class="bg-orb orb-2"></view>

    <view class="hero-card">
      <text class="eyebrow">TODAY EAT</text>
      <view class="hero-top">
        <view>
          <text class="title">今天吃啥</text>
          <text class="subtitle">让选择困难症交给转盘。</text>
        </view>
        <button class="icon-btn" @click="openEditor">
          <text class="icon-text">☰</text>
        </button>
      </view>

      <view class="wheel-area">
        <wheel-canvas :items="activeMenu.items" :rotation="displayRotation" />
      </view>

      <view class="result-card">
        <text class="result-label">本次结果</text>
        <text class="result-value">{{ resultText }}</text>
      </view>

      <button class="spin-btn" :disabled="spinning || !hasItems" @click="startSpin">
        <text class="spin-btn-main">{{ spinning ? '转动中…' : '开始' }}</text>
        <text class="spin-btn-sub">{{ hasItems ? '随机圈数，先快后慢' : '请先添加菜品' }}</text>
      </button>
    </view>

    <menu-sheet-preview :menu="activeMenu" @edit="openEditor" />

    <view class="footer-bar">
      <view class="menu-switch">
        <view
          v-for="menu in menuState.menus"
          :key="menu.id"
          :class="['menu-seg', menu.id === menuState.activeMenuId && 'menu-seg-active']"
          @click="switchMenu(menu.id)"
        >
          {{ menu.name }}
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import WheelCanvas from '@/components/WheelCanvas.vue'
import MenuSheetPreview from '@/components/MenuSheetPreview.vue'
import { loadMenus, saveMenus } from '@/utils/storage'
import { calcTargetRotation, easeOutQuint, pickRandomIndex, randomInt } from '@/utils/wheel'

export default {
  components: {
    WheelCanvas,
    MenuSheetPreview
  },
  data() {
    return {
      menuState: loadMenus(),
      displayRotation: 0,
      spinning: false,
      resultText: '点击开始试试手气',
      animationFrame: null
    }
  },
  computed: {
    activeMenu() {
      return this.menuState.menus.find(item => item.id === this.menuState.activeMenuId) || { name: '', items: [] }
    },
    hasItems() {
      return (this.activeMenu.items || []).length > 0
    }
  },
  onShow() {
    this.menuState = loadMenus()
  },
  onUnload() {
    if (this.animationFrame) {
      clearTimeout(this.animationFrame)
      this.animationFrame = null
    }
  },
  methods: {
    switchMenu(id) {
      this.menuState.activeMenuId = id
      saveMenus(this.menuState)
      const selected = this.activeMenu
      this.resultText = selected.items && selected.items.length ? `当前使用：${selected.name}` : '当前菜单暂无菜品'
    },
    openEditor() {
      uni.navigateTo({
        url: '/pages/menu-editor/index',
        animationType: 'slide-in-right',
        animationDuration: 260
      })
    },
    startSpin() {
      const items = this.activeMenu.items || []
      if (!items.length || this.spinning) return

      const pickedIndex = pickRandomIndex(items.length)
      const extraSpins = randomInt(6, 10)
      const from = this.displayRotation
      const to = calcTargetRotation({
        currentRotation: from,
        index: pickedIndex,
        count: items.length,
        extraSpins
      })

      this.spinning = true
      this.runSpinAnimation({
        from,
        to,
        duration: randomInt(4200, 5200),
        onDone: () => {
          this.displayRotation = to
          this.resultText = items[pickedIndex]
          this.spinning = false
        }
      })
    },
    runSpinAnimation({ from, to, duration, onDone }) {
      const startAt = Date.now()
      const step = () => {
        const progress = Math.min((Date.now() - startAt) / duration, 1)
        const eased = easeOutQuint(progress)
        this.displayRotation = from + (to - from) * eased
        if (progress < 1) {
          this.animationFrame = setTimeout(step, 16)
        } else {
          this.animationFrame = null
          onDone && onDone()
        }
      }
      step()
    }
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  padding: 44rpx 28rpx 40rpx;
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #fbfbfd 0%, #f1f2f6 100%);
}

.bg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(60rpx);
  opacity: 0.5;
}

.orb-1 {
  width: 360rpx;
  height: 360rpx;
  top: -80rpx;
  right: -100rpx;
  background: rgba(133, 183, 255, 0.22);
}

.orb-2 {
  width: 420rpx;
  height: 420rpx;
  left: -160rpx;
  bottom: 160rpx;
  background: rgba(255, 171, 120, 0.18);
}

.hero-card {
  position: relative;
  z-index: 1;
  padding: 30rpx;
  border-radius: 40rpx;
  background: rgba(255,255,255,0.76);
  backdrop-filter: blur(24rpx);
  box-shadow: 0 18rpx 56rpx rgba(0, 0, 0, 0.08);
}

.eyebrow {
  font-size: 22rpx;
  letter-spacing: 4rpx;
  color: #8e8e93;
}

.hero-top {
  margin-top: 16rpx;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.title {
  display: block;
  font-size: 64rpx;
  line-height: 1.1;
  font-weight: 700;
  color: #111111;
}

.subtitle {
  display: block;
  margin-top: 12rpx;
  font-size: 26rpx;
  color: #6e6e73;
}

.icon-btn {
  width: 88rpx;
  height: 88rpx;
  border-radius: 24rpx;
  background: #f3f3f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-text {
  font-size: 34rpx;
  color: #111;
}

.wheel-area {
  margin-top: 30rpx;
  padding: 26rpx 0 10rpx;
  display: flex;
  justify-content: center;
}

.result-card {
  margin-top: 16rpx;
  padding: 24rpx 28rpx;
  border-radius: 28rpx;
  background: linear-gradient(180deg, #ffffff 0%, #f4f4f6 100%);
}

.result-label {
  font-size: 24rpx;
  color: #8e8e93;
}

.result-value {
  display: block;
  margin-top: 10rpx;
  font-size: 40rpx;
  font-weight: 600;
  color: #111111;
}

.spin-btn {
  margin-top: 22rpx;
  width: 100%;
  padding: 28rpx;
  border-radius: 999rpx;
  background: linear-gradient(180deg, #111111 0%, #2d2d31 100%);
  box-shadow: 0 16rpx 32rpx rgba(17, 17, 17, 0.22);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
}

.spin-btn[disabled] {
  opacity: 0.7;
}

.spin-btn-main {
  font-size: 34rpx;
  font-weight: 600;
  color: #ffffff;
}

.spin-btn-sub {
  font-size: 22rpx;
  color: rgba(255,255,255,0.72);
}

.footer-bar {
  position: relative;
  z-index: 1;
  margin-top: 24rpx;
}

.menu-switch {
  display: flex;
  gap: 16rpx;
  padding: 12rpx;
  border-radius: 28rpx;
  background: rgba(255,255,255,0.7);
  box-shadow: 0 10rpx 30rpx rgba(0,0,0,0.06);
}

.menu-seg {
  flex: 1;
  text-align: center;
  padding: 22rpx 12rpx;
  border-radius: 22rpx;
  font-size: 28rpx;
  color: #6e6e73;
  background: transparent;
}

.menu-seg-active {
  color: #111111;
  font-weight: 600;
  background: #ffffff;
  box-shadow: 0 8rpx 22rpx rgba(0,0,0,0.06);
}
</style>
