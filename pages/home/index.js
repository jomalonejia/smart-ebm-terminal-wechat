import eventBus from '../../utils/eventBus';


Page({
  data: {
    temperature: '0',
    humidity: '0',
    fan: '0',
    fan_status: '?',
    beep: '0',
    beep_status: '?'
  },

  //LED1开关响应函数
  onled1Change: function (event) {
    let sw = event.detail.value
    let content = {
      type: "led",
      message: {
        id: "1",
        isOpen: sw 
      }
    }
    eventBus.emit('publishMqtt', JSON.stringify(content))
  },
  //LED2开关响应函数
  onled2Change: function (event) {
    let sw = event.detail.value
    let content = {
      type: "led",
      message: {
        id: "2",
        isOpen: sw 
      }
    }
    eventBus.emit('publishMqtt', JSON.stringify(content))
  },
  //LED3开关响应函数
  onled3Change: function (event) {
    let sw = event.detail.value
    let content = {
      type: "led",
      message: {
        id: "3",
        isOpen: sw 
      }
    }
    eventBus.emit('publishMqtt', JSON.stringify(content))
  },
  // 风扇开关的响应函数
  onFanChange: function (event) {
    let sw = event.detail.value
    let content = {
      type: "fan",
      message: {
        speed: "255",
        isOpen: sw 
      }
    }
    eventBus.emit('publishMqtt', JSON.stringify(content))
  },


  // 报警器开关的响应函数
  onBeepChange: function (event) {
    let sw = event.detail.value
    let content = {
      type: "beep",
      message: {
        isOpen: sw 
      }
    }
    eventBus.emit('publishMqtt', JSON.stringify(content))
  },

  onLoad() {

  },

  onUnload() {

  }
})