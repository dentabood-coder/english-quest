// English Quest: sends each player's progress to Firebase so the admin page can see it.
// Does nothing until config.js holds a Firebase config.
(function(){
 window.EQCloud=null;
 const cfg=window.EQ_FIREBASE;
 if(!cfg||!window.firebase)return;
 try{
  firebase.initializeApp(cfg);
  const auth=firebase.auth(),fs=firebase.firestore();
  const ts=()=>firebase.firestore.FieldValue.serverTimestamp();
  const device=()=>{const u=navigator.userAgent;if(/iPad|Macintosh/.test(u)&&navigator.maxTouchPoints>1)return"iPad";if(/iPhone/.test(u))return"iPhone";if(/iPad/.test(u))return"iPad";if(/Android/.test(u))return"Android";if(/Mac/.test(u))return"Mac";if(/Windows/.test(u))return"Windows";return"Other"};
  const ready=new Promise(res=>{const off=auth.onAuthStateChanged(u=>{off();if(u)res(u.uid);else auth.signInAnonymously().then(c=>res(c.user.uid)).catch(e=>{console.warn("EQ cloud sign-in",e);res(null)})})});
  let chain=Promise.resolve();
  const q=f=>{chain=chain.then(async()=>{const uid=await ready;if(uid)await f(uid)}).catch(e=>console.warn("EQ cloud",e));return chain};
  const ref=p=>fs.collection("players").doc(p.id);
  window.EQCloud={
   save(p){const d=JSON.parse(JSON.stringify(p));const hasPin=!!p.pin;delete d.pin;delete d.seen;
    q(uid=>ref(p).set(Object.assign(d,{owner:uid,hasPin,device:device(),removed:false,lastSeen:ts()})))},
   log(p,entry){q(uid=>ref(p).collection("rounds").add(Object.assign(JSON.parse(JSON.stringify(entry)),{owner:uid,at:ts()})))},
   remove(p){q(uid=>ref(p).update({removed:true,lastSeen:ts()}))}
  };
 }catch(e){console.warn("EQ cloud",e)}
})();
