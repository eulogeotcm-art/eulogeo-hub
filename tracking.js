// Eulogeo hub tracking parameters, private patch Dec 19 2026. No personal data, no cookies.
// Works standalone (UTM capture + form source + mailto source). Sends events to Umami/Plausible/GA if Danielle approves and adds their script.
(function(){var q=new URLSearchParams(location.search);var keys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
keys.forEach(function(k){if(q.get(k))sessionStorage.setItem('eulogeo_'+k,q.get(k));});
function src(){var o={};keys.forEach(function(k){o[k]=q.get(k)||sessionStorage.getItem('eulogeo_'+k)||'';});o.landing_page=location.pathname+location.hash;o.referrer=document.referrer||'';o.timestamp=new Date().toISOString();return o;}
function track(name,props){var p=Object.assign({},src(),props||{});
 if(window.umami&&umami.track)umami.track(name,p);
 if(window.plausible)plausible(name,{props:p});
 if(window.gtag)gtag('event',name,p);
 document.dispatchEvent(new CustomEvent('eulogeo:track',{detail:{name:name,props:p}}));}
window.eulogeoTrack=track;
document.addEventListener('click',function(e){var a=e.target.closest('a,button');if(!a)return;var href=a.getAttribute('href')||'';var text=(a.textContent||'').trim().toLowerCase();var name=a.dataset.event||'';
 if(!name){if(href.includes('printify'))name='merch_click';else if(href.includes('checkout.page'))name='ep_buy_click';
 else if(text.includes('notify me'))name='notify_me_click';else if(href.includes('nplk-order'))name='nplk_order_click';
 else if(href.startsWith('mailto:'))name='email_click';else if(href.startsWith('http'))name='outbound_click';else return;}
 track(name,{label:text.slice(0,80),destination:href.split('?')[0]});
 if(href.startsWith('mailto:')){var s=src();var tag=' [src:'+(s.utm_source||'direct')+'/'+(s.utm_campaign||'none')+'/'+(s.utm_content||'none')+']';
  if(!href.includes(encodeURIComponent(tag.trim()))){a.setAttribute('href',href+(href.includes('subject=')?'':(href.includes('?')?'&':'?')+'subject=')+encodeURIComponent(tag));}}},true);
document.addEventListener('DOMContentLoaded',function(){var s=src();document.querySelectorAll('form').forEach(function(f){
 Object.keys(s).forEach(function(k){if(!f.querySelector('[name="'+k+'"]')){var i=document.createElement('input');i.type='hidden';i.name=k;i.value=s[k];f.appendChild(i);}});
 f.addEventListener('submit',function(){track(f.id?f.id+'_submit':'form_submit',{});});});});
track('hub_pageview',{});})();
