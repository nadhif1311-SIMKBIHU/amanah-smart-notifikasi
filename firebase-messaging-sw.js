/* AMANAH SMART — Firebase Messaging Service Worker */
(function(){
  function decodeBase64Url(v){
    const b=String(v||'').replace(/-/g,'+').replace(/_/g,'/');
    const padded=b+'='.repeat((4-b.length%4)%4);
    const bin=atob(padded);let encoded='';
    for(let i=0;i<bin.length;i++)encoded+='%'+bin.charCodeAt(i).toString(16).padStart(2,'0');
    return decodeURIComponent(encoded);
  }
  const url=new URL(self.location.href);
  const raw=url.searchParams.get('cfg')||'';
  let data=null;
  try{data=JSON.parse(decodeBase64Url(raw));}catch(e){data=null;}
  if(!data||!data.firebaseConfig)return;

  importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
  importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');
  firebase.initializeApp(data.firebaseConfig);
  firebase.messaging();
})();
