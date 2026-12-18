(function(){
  var root=document.documentElement, key='theme-ace';
  function apply(theme){ root.dataset.theme=theme; }
  function preferred(){
    try{
      var saved=localStorage.getItem(key);
      if(saved==='dark'||saved==='light') return saved;
    }catch(e){ return 'light'; }
    try{
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }catch(e){ return 'light'; }
  }
  apply(preferred());
  document.addEventListener('click', function(e){
    var toggle=e.target.closest('[data-theme-toggle]');
    if(toggle){
      var next=root.dataset.theme==='dark'?'light':'dark';
      apply(next);
      try{ localStorage.setItem(key,next); }catch(err){}
    }
    if(document.body.classList.contains('nav-open') && !e.target.closest('.sb,[data-burger],[data-act="menu"]')){
      document.body.classList.remove('nav-open');
    }
  });
})();
