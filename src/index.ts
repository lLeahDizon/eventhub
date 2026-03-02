class EventHub {
  private cache: {[key: string]: Array<(data: unknown) => void>} = {}
  // {
  // '楚天都市报': [fn1, fn2, fn3],
  // '羊城晚报': [fn1, fn2, fn3]
  // }
  on(eventName: string, fn: (data: unknown) => void) {
    // 把 fn 推进 this.cache[eventName] 数组
    // eventName = 楚天, fn
    this.cache[eventName] = this.cache[eventName] || []
    this.cache[eventName].push(fn)
  }
  emit(eventName: string, data?: unknown) {
    // 把 this.cache[eventName] 数组里面的 fn 依次调用
    (this.cache[eventName] || []).forEach(fn => fn(data))
  }
  off(eventName: string, fn: (data: unknown) => void) {
    // 把 fn 从 this.cache[eventName] 数组删掉
    this.cache[eventName] = (this.cache[eventName] || []).filter(item => item !== fn)
  }
}

export default EventHub
