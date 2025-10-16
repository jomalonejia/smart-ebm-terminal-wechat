const listeners = {}

export default {
  // 监听事件
  on(event, callback) {
    if (!listeners[event]) {
      listeners[event] = []
    }
    listeners[event].push(callback)
  },
  
  // 触发事件
  emit(event, data) {
    if (listeners[event]) {
      listeners[event].forEach(callback => callback(data))
    }
  },
  
  // 取消监听
  off(event, callback) {
    if (listeners[event]) {
      const index = listeners[event].indexOf(callback)
      if (index > -1) {
        listeners[event].splice(index, 1)
      }
    }
  }
}