
(function(){
var r=document.documentElement,b=document.getElementById('th'),installEvt=null,ban=null;
function maj(t){
  r.setAttribute('data-theme',t);
  var m=document.querySelector('meta[name=theme-color]');
  if(m)m.content=t==='dark'?'#14121F':'#FFE600';
}
function setTheme(t){
  try{localStorage.setItem('adel-theme-mode',t)}catch(err){console.warn('ADeL',err)}
  maj(t);
}
maj(r.getAttribute('data-theme')||'light');

function isStandalone(){
  return matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
}
function isIOS(){
  return /iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream;
}
function isHidden(){
  try{var ts=+localStorage.getItem('adel-inst-hide')||0;return Date.now()-ts<7*864e5}catch(e){return false}
}
function hideLater(){
  try{localStorage.setItem('adel-inst-hide',String(Date.now()))}catch(err){console.warn('ADeL',err)}
  if(ban){ban.remove();ban=null}
}
var visites=1;
try{visites=(+localStorage.getItem('adel-visites')||0)+1;localStorage.setItem('adel-visites',String(visites))}catch(err){console.warn('ADeL',err)}

function showBanner(){
  if(ban||isStandalone()||isHidden()||visites<2)return;
  if(!installEvt&&!isIOS())return;
  ban=document.createElement('div');
  ban.className='pwa-ban';
  ban.setAttribute('role','region');
  ban.setAttribute('aria-label','Installer ADeL');
  if(installEvt){
    ban.innerHTML='<span class="pwa-ban-i" aria-hidden="true">A</span>'
      +'<div class="pwa-ban-txt"><b>Installer ADeL</b>Ajoute-la à ton écran d’accueil pour y accéder même hors ligne.</div>'
      +'<div class="pwa-ban-act">'
        +'<button type="button" class="pwa-ok" data-go>Installer</button>'
        +'<button type="button" class="pwa-x" data-no aria-label="Plus tard">×</button>'
      +'</div>';
    ban.querySelector('[data-go]').onclick=async function(){
      if(!installEvt)return;
      installEvt.prompt();
      var res=await installEvt.userChoice.catch(function(){return null});
      installEvt=null;
      if(res&&res.outcome==='accepted'){if(ban){ban.remove();ban=null}}else{hideLater()}
    };
  }else{
    ban.innerHTML='<span class="pwa-ban-i" aria-hidden="true">A</span>'
      +'<div class="pwa-ban-txt"><b>ADeL sur ton écran d’accueil</b>Appuie sur <b>Partager</b> <svg class="ios-sh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-label="Partager"><path d="M12 3v12"/><path d="m7.5 7.5 4.5-4.5 4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg> en bas de l’écran, puis sur <b>« Sur l’écran d’accueil »</b>.</div>'
      +'<button type="button" class="pwa-x" data-no aria-label="Fermer">×</button>';
  }
  ban.querySelector('[data-no]').onclick=hideLater;
  document.body.append(ban);
}

addEventListener('beforeinstallprompt',function(e){
  e.preventDefault();
  installEvt=e;
  showBanner();
});
addEventListener('appinstalled',function(){
  installEvt=null;
  if(ban){ban.remove();ban=null}
});
if(isIOS()&&!isStandalone()&&visites>=2&&!isHidden()){
  setTimeout(showBanner,1800);
}

var h=document.querySelector('header'),n=h&&h.querySelector('nav');
function coller(){if(n)h.style.setProperty('--htop',-n.offsetTop+'px')}
coller();addEventListener('resize',coller);addEventListener('load',coller);
if(!b)return;
b.addEventListener('click',function(){
  var maj=window.ADEL_MAJ;
  try{localStorage.setItem('adel-pm-vu','1');if(maj&&maj.version)localStorage.setItem('adel-maj-vue',maj.version)}catch(err){console.warn('ADeL',err)}
  if(window.adelMajBadges)window.adelMajBadges();
  var cur=r.getAttribute('data-theme')==='dark'?'dark':'light';
  var standalone=isStandalone();
  var prefs=window.adelPreferences&&typeof window.adelPreferences.get==='function'
    ?window.adelPreferences.get():{son:true,vib:true};
  var el=document.createElement('div');
  el.className='edi';
  el.innerHTML='<div class="pm-dlg" role="dialog" aria-modal="true" aria-label="Paramètres">'
    +'<button type="button" class="croix" data-f aria-label="Fermer">✕</button>'
    +'<h2 style="margin:0 0 6px">Paramètres</h2>'
    +(maj&&maj.texte?'<div class="pm-sec"><h3>Nouveautés</h3><p style="margin:0;font-size:14.5px;line-height:1.45">'+maj.texte.replace(/[&<>"']/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]})+'</p>'+(maj.version?'<small style="display:block;margin-top:6px;color:var(--soft);font-size:12.5px">Mise à jour : '+maj.version+'</small>':'')+'</div>':'')
    +'<div class="pm-sec"><h3>Thème</h3>'
      +'<div class="pm-themes">'
        +'<button type="button" data-t="light" aria-pressed="'+(cur==='light')+'">Clair</button>'
        +'<button type="button" data-t="dark" aria-pressed="'+(cur==='dark')+'">Sombre</button>'
      +'</div>'
    +'</div>'
    +'<div class="pm-sec"><h3>Son et vibreur</h3>'
      +'<label class="pm-sw"><span>Effets sonores (quiz et flashcards)</span><input type="checkbox" data-pm-son '+(prefs.son?'checked':'')+'></label>'
      +'<label class="pm-sw"><span>Vibration sur téléphone</span><input type="checkbox" data-pm-vib '+(prefs.vib?'checked':'')+'></label>'
    +'</div>'
    +'<div class="pm-sec"><h3>Inviter un ami</h3>'+'<p style="margin:0 0 10px;font-size:14px;line-height:1.45;color:var(--soft)">Partage ADeL avec un camarade pour réviser ensemble (cours, quiz, codes et fiches PDF).</p>'+'<button type="button" class="btn f" data-inviter style="width:100%;justify-content:center">Inviter un ami sur ADeL</button>'+'</div>'+'<div class="pm-sec"><h3><span class="pm-info-i" aria-hidden="true">i</span><span>Installer ADeL</span></h3>'
      +'<ul class="pm-list">'
        +'<li><b>Accessible hors ligne :</b> une fois les pages ouvertes, tes cours, fiches, cartes et quiz restent disponibles même sans connexion Internet (seul le classement du mois nécessite du réseau).</li>'
        +'<li><b>Sur ton écran d’accueil :</b> ajoute ADeL comme une application pour l’ouvrir en un geste et profiter du plein écran.</li>'
      +'</ul>'
      +'<div class="pm-guide">'
        +'<div><b>Android (Chrome) :</b> appuie sur le menu <b>⋮</b> en haut à droite, puis sur <b>« Installer l’application »</b> ou <b>« Ajouter à l’écran d’accueil »</b>.</div>'
        +'<div><b>iPhone / iPad (Safari) :</b> appuie sur l’icône <b>Partager</b> <svg class="ios-sh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-label="Partager"><path d="M12 3v12"/><path d="m7.5 7.5 4.5-4.5 4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg> (le carré avec une flèche vers le haut) en bas de l’écran, puis sur <b>« Sur l’écran d’accueil »</b>.</div>'
      +'</div>'
      +(standalone?'<p class="aide" style="margin:10px 0 0"><b>Déjà installée :</b> ADeL est déjà lancée comme une application.</p>':'<button type="button" class="btn f pm-inst" data-inst>Installer ADeL sur mon appareil</button><p class="aide" data-inst-msg style="margin:8px 0 0"></p>')
    +'</div>'
  +'</div>';
  document.body.append(el);
  var close=function(){el.remove();b.focus()};
  var cbSon=el.querySelector('[data-pm-son]');
  if(cbSon)cbSon.onchange=function(){
    window.adelPreferences?.set('son',cbSon.checked);
    if(cbSon.checked)window.adelFeedback?.(true);
  };
  var cbVib=el.querySelector('[data-pm-vib]');
  if(cbVib)cbVib.onchange=function(){
    window.adelPreferences?.set('vib',cbVib.checked);
    if(cbVib.checked&&navigator.vibrate)try{navigator.vibrate(35)}catch(err){console.warn('ADeL',err)}
  };
  var btnInv=el.querySelector('[data-inviter]');
  if(btnInv)btnInv.onclick=async function(){
    var url=location.origin+location.pathname;
    var msg='Rejoins-moi sur ADeL (Académie de droit en ligne) pour réviser le droit sénégalais et OHADA : cours, quiz, codes et fiches PDF gratuits ! ';
    if(navigator.share){
      try{await navigator.share({title:'ADeL : Académie de droit en ligne',text:msg,url:url});return}
      catch(e){if(e&&e.name==='AbortError')return}
    }
    try{await navigator.clipboard.writeText(msg+url);window.adelToast?.('Lien copié ! Envoie-le à un ami.')}
    catch(e){window.prompt('Copie ce lien pour inviter un ami :',msg+url)}
  };
el.querySelector('[data-f]').onclick=close;
  el.onclick=function(e){if(e.target===el)close()};
  el.onkeydown=function(e){if(e.key==='Escape')close()};
  el.querySelectorAll('[data-t]').forEach(function(bt){
    bt.onclick=function(){
      var nt=bt.getAttribute('data-t');
      setTheme(nt);
      el.querySelectorAll('[data-t]').forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-t')===nt?'true':'false')});
    };
  });
  var inst=el.querySelector('[data-inst]'),imsg=el.querySelector('[data-inst-msg]');
  if(inst)inst.onclick=async function(){
    if(installEvt){
      installEvt.prompt();
      var res=await installEvt.userChoice.catch(function(){return null});
      installEvt=null;
      if(res&&res.outcome==='accepted'){
        if(ban){ban.remove();ban=null}
        if(imsg)imsg.textContent='Merci ! ADeL est maintenant en cours d’ajout sur ton écran d’accueil.';
      }else if(imsg){
        imsg.textContent='Installation annulée. Tu peux réessayer plus tard en rechargeant la page ou via les étapes ci-dessus.';
      }
      return;
    }
    if(imsg){
      imsg.textContent=isIOS()
        ?'Sur iPhone / iPad, utilise l’icône Partager (carré avec une flèche vers le haut) en bas de Safari, puis « Sur l’écran d’accueil ».'
        :'Si l’invite directe n’apparaît pas encore, recharge la page ou ouvre le menu ⋮ de ton navigateur puis « Installer l’application ».';
    }
  };
});
})();
