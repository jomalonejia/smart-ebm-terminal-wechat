const util = require('../../utils/util.js');
var mqtt = require('../../utils/mqtt.js');
var config = require('../../config');
import eventBus from '../../utils/eventBus';

var client;

Page({
  data: {
    deviceState: '...',
  },

  navigateToHome() {
    wx.navigateTo({ url: '/pages/home/index' });
  },
  navigateToAmmeter() {
    wx.navigateTo({ url: '/pages/ammeter/index' });
  },
  navigateToFace() {
    wx.navigateTo({ url: '/pages/face/index' });
  },

  connect() {
    const options = {
      keepalive: 60,
      clean: true,
      protocolVersion: 4,
      username: config.mqtt.username,
      password: config.mqtt.password,
      clientId: config.mqtt.clientId,
    };

    client = mqtt.connect(`wxs://${config.mqtt.host}/mqtt`, options);

    client.on('connect', () => {
      console.log('连接服务器成功');
      const dataTime = util.formatTime(new Date());
      this.setData({ deviceState: dataTime + ' 连接成功！' });

      client.subscribe(config.mqtt.topic, { qos: 0 }, (err) => {
        if (!err) {
          console.log("订阅成功");
        } else {
          console.error("订阅失败:", err);
        }
      });
    });

    client.on('error', (err) => {
      console.error('连接错误:', err);
      const dataTime = util.formatTime(new Date());
      this.setData({ deviceState: dataTime + ' 连接失败: ' + err.message });
    });

    client.on('message', (topic, message) => {
      const recvstr = message.toString();
      this.updateData(recvstr);
    });
  },

  test() {
    //eventBus.emit('testEvent', 'hello from page1');
  },

  disconnect() {
    if (client) {
      client.end();
      console.log('服务器连接断开');
      const dateTime = util.formatTime(new Date());
      this.setData({ deviceState: dateTime + ' 断开连接!' });
    }
  },

  updateData(recvstr) {
    const jsonObj = JSON.parse(recvstr);
    const { clientId,type, message } = jsonObj;
    if(clientId ===  config.mqtt.clientId){
      return;
    }
    console.log(message);
    if (type === 'alarm') {
      eventBus.emit('dataUpdateFace', message);
    }
  },

  onLoad() {
    eventBus.on('publishMqtt', (message) => {
      if (client && client.connected) {
        let jsonObject = JSON.parse(message);
        jsonObject['clientId',config.mqtt.clientId];
        client.publish(config.mqtt.topic, JSON.stringify(jsonObject));
      }
    });
  },
  onUnload() {
    eventBus.off('publishMqtt');
  },
});
