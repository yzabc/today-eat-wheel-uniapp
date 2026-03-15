<template>
  <view class="card">
    <view class="row top-row">
      <view>
        <text class="caption">当前菜单</text>
        <view class="menu-name-row">
          <text class="menu-name">{{ menu.name || '未命名菜单' }}</text>
          <view class="pill">{{ itemCount }} 道</view>
        </view>
      </view>
      <button class="ghost-btn" @click="$emit('edit')">编辑</button>
    </view>
    <scroll-view scroll-x class="chips-scroll" show-scrollbar="false">
      <view class="chips">
        <view v-for="(item, index) in previewItems" :key="index" class="chip">{{ item }}</view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  name: 'MenuSheetPreview',
  props: {
    menu: {
      type: Object,
      default: () => ({})
    }
  },
  computed: {
    itemCount() {
      return (this.menu.items || []).length
    },
    previewItems() {
      return (this.menu.items || []).slice(0, 8)
    }
  }
}
</script>

<style scoped>
.card {
  padding: 30rpx;
  border-radius: 32rpx;
  background: rgba(255,255,255,0.72);
  backdrop-filter: blur(18rpx);
  box-shadow: 0 12rpx 40rpx rgba(17, 17, 17, 0.08);
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.top-row {
  gap: 24rpx;
}

.caption {
  font-size: 24rpx;
  color: #8a8a8e;
}

.menu-name-row {
  margin-top: 8rpx;
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.menu-name {
  font-size: 42rpx;
  font-weight: 600;
  color: #111111;
}

.pill {
  padding: 8rpx 16rpx;
  font-size: 22rpx;
  color: #666;
  background: #f0f0f2;
  border-radius: 999rpx;
}

.ghost-btn {
  min-width: 112rpx;
  padding: 18rpx 24rpx;
  border-radius: 999rpx;
  font-size: 26rpx;
  font-weight: 500;
  color: #111;
  background: #ececf1;
}

.chips-scroll {
  margin-top: 24rpx;
  white-space: nowrap;
}

.chips {
  display: inline-flex;
  gap: 16rpx;
}

.chip {
  padding: 16rpx 22rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
  color: #1c1c1e;
  background: #f7f7f8;
  border: 1rpx solid rgba(0,0,0,0.04);
}
</style>
