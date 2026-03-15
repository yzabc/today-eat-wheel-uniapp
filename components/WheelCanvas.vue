<template>
  <view class="wheel-shell">
    <view class="pointer-wrap">
      <view class="pointer"></view>
      <view class="pointer-dot"></view>
    </view>
    <view class="wheel-frame" :style="frameStyle">
      <canvas
        canvas-id="eatWheelCanvas"
        id="eatWheelCanvas"
        class="wheel-canvas"
        :style="canvasStyle"
      />
      <view class="wheel-inner-ring"></view>
    </view>
  </view>
</template>

<script>
import { WHEEL_COLORS } from '@/utils/constants'

export default {
  name: 'WheelCanvas',
  props: {
    items: {
      type: Array,
      default: () => []
    },
    rotation: {
      type: Number,
      default: 0
    },
    size: {
      type: Number,
      default: 620
    }
  },
  computed: {
    canvasStyle() {
      return `width:${this.size}rpx;height:${this.size}rpx;transform: rotate(${this.rotation}deg);`
    },
    frameStyle() {
      return `width:${this.size}rpx;height:${this.size}rpx;`
    }
  },
  watch: {
    items: {
      handler() {
        this.drawWheel()
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    this.drawWheel()
  },
  methods: {
    drawWheel() {
      const list = (this.items || []).filter(Boolean)
      this.$nextTick(() => {
        const ctx = uni.createCanvasContext('eatWheelCanvas', this)
        const sizePx = uni.upx2px(this.size)
        const radius = sizePx / 2
        const textRadius = radius * 0.68
        const angle = (Math.PI * 2) / Math.max(list.length, 1)

        ctx.clearRect(0, 0, sizePx, sizePx)
        ctx.save()
        ctx.translate(radius, radius)

        if (!list.length) {
          ctx.beginPath()
          ctx.arc(0, 0, radius - 6, 0, Math.PI * 2)
          ctx.setFillStyle('#1c1c1e')
          ctx.fill()
          ctx.setFillStyle('#ffffff')
          ctx.setFontSize(16)
          ctx.setTextAlign('center')
          ctx.setTextBaseline('middle')
          ctx.fillText('请先添加菜品', 0, 0)
          ctx.restore()
          ctx.draw()
          return
        }

        list.forEach((item, index) => {
          const start = -Math.PI / 2 + angle * index
          const end = start + angle
          const colorPair = WHEEL_COLORS[index % WHEEL_COLORS.length]
          const gradient = ctx.createLinearGradient(0, -radius, 0, radius)
          gradient.addColorStop(0, colorPair[0])
          gradient.addColorStop(1, colorPair[1])

          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.arc(0, 0, radius - 6, start, end)
          ctx.closePath()
          ctx.setFillStyle(gradient)
          ctx.fill()

          ctx.save()
          ctx.rotate(start + angle / 2)
          ctx.setFillStyle('#ffffff')
          ctx.setFontSize(14)
          ctx.setTextAlign('center')
          ctx.setTextBaseline('middle')
          const text = String(item).slice(0, 8)
          ctx.fillText(text, textRadius, 0)
          ctx.restore()
        })

        ctx.beginPath()
        ctx.arc(0, 0, radius - 8, 0, Math.PI * 2)
        ctx.setStrokeStyle('rgba(255,255,255,0.16)')
        ctx.setLineWidth(4)
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(0, 0, radius * 0.13, 0, Math.PI * 2)
        ctx.setFillStyle('#f5f5f7')
        ctx.fill()

        ctx.restore()
        ctx.draw()
      })
    }
  }
}
</script>

<style scoped>
.wheel-shell {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wheel-frame {
  position: relative;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.14), inset 0 2rpx 0 rgba(255,255,255,0.5);
}

.wheel-canvas {
  border-radius: 50%;
}

.wheel-inner-ring {
  pointer-events: none;
  position: absolute;
  inset: 18rpx;
  border-radius: 50%;
  border: 2rpx solid rgba(255, 255, 255, 0.18);
}

.pointer-wrap {
  position: absolute;
  top: -10rpx;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.pointer {
  width: 0;
  height: 0;
  border-left: 20rpx solid transparent;
  border-right: 20rpx solid transparent;
  border-top: 42rpx solid #ff7a00;
  filter: drop-shadow(0 8rpx 12rpx rgba(255, 122, 0, 0.28));
}

.pointer-dot {
  width: 28rpx;
  height: 28rpx;
  margin-top: -4rpx;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 4rpx 14rpx rgba(0,0,0,0.18);
}
</style>
