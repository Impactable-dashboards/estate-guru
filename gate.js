/* Strategy Room — access gate. Client-side obfuscation ONLY (not hard auth);
   see STRATEGY_ROOM_BLUEPRINT.md §5 + SECURITY note. Per client: set PW to
   room.config.json -> client.password. Leave the placeholder to ship ungated
   (e.g. the template demo). Markup IDs: #ifgate #ifpw #ifgo #iferr. */
(function(){
  var KEY='room_unlocked';
  var PW='<set-per-client>';            /* <- per-client knob */
  var g=document.getElementById('ifgate');
  if(!g)return;
  if(!PW||PW==='<set-per-client>'){ if(g.parentNode)g.parentNode.removeChild(g); return; }
  function ok(){try{return sessionStorage.getItem(KEY)==='1'}catch(e){return window.__room===1}}
  function set(){try{sessionStorage.setItem(KEY,'1')}catch(e){window.__room=1}}
  if(ok()){g.parentNode.removeChild(g);return;}
  document.documentElement.style.overflow='hidden';
  function go(){
    if(document.getElementById('ifpw').value===PW){
      set();g.style.opacity='0';document.documentElement.style.overflow='';
      setTimeout(function(){if(g.parentNode)g.parentNode.removeChild(g)},320);
    } else { document.getElementById('iferr').style.display='block'; }
  }
  document.getElementById('ifgo').addEventListener('click',go);
  document.getElementById('ifpw').addEventListener('keydown',function(e){if(e.key==='Enter')go();});
  var i=document.getElementById('ifpw');if(i)i.focus();
})();
