/* ==========================================================================
   GraficIA · Datos de ejemplo
   Datos GENERADOS con una semilla fija (siempre salen iguales).
   NO son resultados reales. Se usan en el botón "Ver datos de ejemplo"
   y como vista previa inicial.
   Expone: window.GraficIAEjemplo.makeDemo()  ->  { cols, rows }
   ========================================================================== */
(function(){
  /* Generador pseudoaleatorio con semilla (mulberry32) */
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

  function makeDemo(){
    const r=rng(624);const pick=a=>a[Math.floor(r()*a.length)];
    const cols=["Edad (años cumplidos)","Género","Año de carrera","Cuatrimestre","¿Usa IA para programar?","Frecuencia de uso de IA","Tipo de uso de IA","Herramienta de IA que usa","Percepción de ayuda de la IA (1-10)","Percepción de dependencia de la IA (1-10)","Promedio en cursos de programación","Horas semanales de programación","Preferencia de dispositivo para el software"];
    const notas=["60-69","70-79","80-89","90-100"];
    const rows=[];
    for(let i=1;i<=30;i++){
      const base=[String(18+Math.floor(r()*6)),pick(["Masculino","Masculino","Femenino","Femenino","Otro"]),"Segundo año","Tercer cuatrimestre"];
      const dev=pick(["Computadora","Computadora","Celular"]);
      if(i%14===0){rows.push(base.concat(["No","Nunca","","","","",notas[1+Math.floor(r()*2)],String(6+Math.floor(r()*10)),dev]));continue}
      const uso=pick(["Copiar código","Copiar código","Entender conceptos","Entender conceptos","Depurar errores","Generar documentación","Otro"]);
      const copia=uso==="Copiar código";
      const h=Math.max(2,Math.round((copia?7:12)+r()*10-5));
      const n=Math.min(3,Math.max(0,Math.round(h/7+r()*1.2-(copia?0.6:0))));
      const sc=b=>String(Math.min(10,Math.max(1,Math.round(b+r()*3-1.5))));
      rows.push(base.concat(["Sí",pick(copia?["Diario","Diario","Semanal"]:["Diario","Semanal","Semanal","Mensual"]),uso,pick(["ChatGPT","ChatGPT","Copilot","Gemini","Otra"]),sc(copia?6:8),sc(copia?8:5),notas[n],String(h),dev]));
    }
    return {cols,rows};
  }

  window.GraficIAEjemplo={makeDemo};
})();
