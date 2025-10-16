import eventBus from '../../utils/eventBus';

Page({
  data: {
    deviceText: "...",
    deviceState: "..."
  },

  handleData(data) {
    console.log('接收到事件数据:', data);
    this.setData({ deviceText: data });
  },

  onLoad() {
    this.boundHandleData = this.handleData.bind(this);
    eventBus.on('dataUpdateFace', this.boundHandleData);
  },

  onUnload() {
    eventBus.off('dataUpdateFace', this.boundHandleData);
  }
});
