/* AMANAH SMART — Firebase Messaging Service Worker
 * Revisi klik notifikasi: klik selalu membuka Portal Jamaah / pengumuman terkait.
 */
(function(){
  function decodeBase64Url(v){
    const b=String(v||'').replace(/-/g,'+').replace(/_/g,'/');
    const padded=b+'='.repeat((4-b.length%4)%4);
    const bin=atob(padded);let encoded='';
    for(let i=0;i<bin.length;i++)encoded+='%'+bin.charCodeAt(i).toString(16).padStart(2,'0');
    return decodeURIComponent(encoded);
  }
  function safeHttps(v){
    const s=String(v||'').trim();
    return /^https:\/\//i.test(s)?s:'';
  }
  const url=new URL(self.location.href);
  const raw=url.searchParams.get('cfg')||'';
  let data=null;
  try{data=JSON.parse(decodeBase64Url(raw));}catch(e){data=null;}
  if(!data||!data.firebaseConfig)return;

  /* Firebase menyarankan notificationclick didefinisikan sebelum library FCM diimpor. */
  self.addEventListener('notificationclick',function(event){
    try{event.stopImmediatePropagation();}catch(_){}
    try{event.notification.close();}catch(_){}
    const nd=(event.notification&&event.notification.data)||{};
    const fcm=nd.FCM_MSG||{};
    const fcmData=fcm.data||{};
    const fcmOptions=fcm.fcmOptions||fcm.fcm_options||{};
    const link=safeHttps(nd.amanahLink)||safeHttps(nd.link)||safeHttps(fcmData.amanahLink)||safeHttps(fcmData.link)||safeHttps(fcmOptions.link)||safeHttps(data.portalUrl);
    if(!link)return;
    event.waitUntil((async function(){
      try{
        if(self.clients&&self.clients.openWindow)return await self.clients.openWindow(link);
      }catch(_){}
    })());
  });

  importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
  importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');
  firebase.initializeApp(data.firebaseConfig);
  firebase.messaging();
})();
