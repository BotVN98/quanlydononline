/* Service worker: hiển thị thông báo + sẵn sàng nhận push (FCM) khi có máy chủ */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
function quiet(){var h=new Date().getHours();return h===17}   /* không thông báo 17h–18h */
function show(title,body){return self.registration.showNotification(title,{body:body,tag:'don-online',renotify:true,icon:'icon.png',badge:'icon.png'})}
self.addEventListener('push',function(e){if(quiet())return;var d={};try{d=e.data?e.data.json():{}}catch(x){}
  e.waitUntil(show(d.title||'Cập nhật đơn online',d.body||'Mở ứng dụng để cập nhật đơn mới.'))});
self.addEventListener('periodicsync',function(e){if(e.tag==='don-update'&&!quiet())e.waitUntil(show('Cập nhật đơn online','Đã đến giờ cập nhật đơn — chạm để mở và tải file mới.'))});
self.addEventListener('notificationclick',function(e){e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++){if('focus' in l[i])return l[i].focus()}return self.clients.openWindow('./')}))});
