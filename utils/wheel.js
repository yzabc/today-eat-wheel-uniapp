export function normalizeAngle(angle) {
  return ((angle % 360) + 360) % 360
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function pickRandomIndex(length) {
  return randomInt(0, Math.max(length - 1, 0))
}

export function calcTargetRotation({ currentRotation = 0, index = 0, count = 1, extraSpins = 6 }) {
  if (!count) return currentRotation
  const angle = 360 / count
  const sliceCenter = index * angle + angle / 2
  const targetBase = normalizeAngle(-90 - sliceCenter)
  const currentBase = normalizeAngle(currentRotation)
  let delta = targetBase - currentBase
  if (delta < 0) delta += 360
  return currentRotation + extraSpins * 360 + delta
}

export function easeOutQuint(t) {
  return 1 - Math.pow(1 - t, 5)
}
