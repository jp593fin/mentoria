(() => {
  const corte = Date.parse('2027-01-01T00:00:00-05:00');
  const lanzamiento = [90,225], regular = [110,275];
  let timer;
  function actualizar(){
    clearTimeout(timer);
    const falta = corte - Date.now();
    const promo = falta > 0;
    const precios = promo ? lanzamiento : regular;
    const importe = i => '$'+precios[i];
    const nombres = ['Arranque','Acompañamiento 90 días'];
    window.tarifaMentoria = i => nombres[i]+' · '+importe(i);
    document.querySelectorAll('[data-plan]').forEach(el=>{
      const i=Number(el.dataset.plan);
      el.querySelector('b').textContent=importe(i);
      const tachado=el.querySelector('s');
      tachado.textContent=promo?'$'+regular[i]:'';
      tachado.style.display=promo?'':'none';
    });
    const aviso=document.getElementById('vigencia');
    if(aviso) {
      aviso.textContent=promo?'Precio de lanzamiento hasta el 31 de diciembre de 2026, hora de Quito. Desde enero, $110 y $275.':'';
      aviso.style.display=promo?'':'none';
    }
    document.querySelectorAll('[data-servicio]').forEach(el=>{
      el.firstChild.nodeValue=window.tarifaMentoria(Number(el.dataset.servicio));
    });
    if(promo) timer=setTimeout(actualizar,Math.min(falta,86400000));
  }
  actualizar();
  window.addEventListener('pageshow',actualizar);
  document.addEventListener('visibilitychange',actualizar);
})();
