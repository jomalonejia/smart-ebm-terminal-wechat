import eventBus from '../../utils/eventBus';

Page({
  data: {
    electricity: '0',
    remainelectricity: '0'
  },
  //获取输入框数据
  handleInputChange: function (event) {
    var that = this
    that.setData({
      electricity: event.detail.value.trim()
    })
  },
  //发布充值信息
  submit: function (event) {
    let content = {
      type: "electricityCharge",
      message: {
        value: "${this.data.electricity}",
      }
    }
    eventBus.emit('publishMqtt', JSON.stringify(content));
  },
  //查询剩余电量
  selectElectricity: function (event) {
    eventBus.emit('publishMqtt', `{"type":"electricitySearch","message":""}`);
  },

})