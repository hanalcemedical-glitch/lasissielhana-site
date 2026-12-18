/* PostHog (EU, plan gratuit) — mesure d'audience + clics WhatsApp / téléphone.
   Clé publique projet (phc_) uniquement : prévue pour être visible. Jamais de clé phx_ ici. */
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
posthog.init('phc_m7xyRw3FWE9rbH43cWL4XBH7yqHYx3YQ69ptdNrtjPB3', {
  api_host: 'https://eu.i.posthog.com',
  defaults: '2026-08-30',
  person_profiles: 'identified_only',   // visiteurs anonymes : moins d'usage, reste gratuit
  disable_session_recording: true      // pas d'enregistrement d'écran (confidentialité santé)
});

(function(){
  var last = null; // dernier élément cliqué (pour les boutons qui ouvrent WhatsApp par script)

  function section(el){
    if(!el || !el.closest) return 'inconnue';
    var s = el.closest('section[id],header[id],footer[id],[data-section]');
    if(s) return s.getAttribute('data-section') || s.id;
    if(el.closest('nav')) return 'barre-contact';
    if(el.closest('header')) return 'en-tete';
    if(el.closest('footer')) return 'pied-de-page';
    return 'autre';
  }
  function label(el){
    return el ? (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 60) : '';
  }
  function send(name, el){
    try{
      posthog.capture(name, {
        page: location.pathname,
        section: section(el),
        bouton: label(el)
      }, { transport: 'sendBeacon', send_instantly: true });
    }catch(_){}
  }

  document.addEventListener('click', function(e){
    var t = e.target && e.target.closest ? e.target : null;
    last = t;
    var a = t && t.closest('a[href]');
    if(!a) return;
    var h = a.getAttribute('href') || '';
    if(/wa\.me|api\.whatsapp\.com|whatsapp:/i.test(h)) send('whatsapp_click', a);
    else if(/^tel:/i.test(h)) send('phone_click', a);
  }, true);

  // Appelé par les boutons qui ouvrent WhatsApp en JavaScript (index.html : openWA)
  window.lehTrackWA = function(){
    var el = last && last.closest ? (last.closest('a,button,[role="button"]') || last) : null;
    send('whatsapp_click', el);
  };
})();
