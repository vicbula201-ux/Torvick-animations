/* GENERADO por compilar.js desde cambios/pena/plan.jsx — no editar a mano. */
/* Espontáneo · «Me da pena decir que hago videos» (clip del video de feliz 2027). Minimalista, sin sonidos ni
   emojis: tres frases en grande, una por idea, y dos tomas de apoyo de sus videos. Corte:
   cambios/pena/corte.json (la misma toma que feliz2027). */
(function (global) {
  var C = global.CAMBIOS,
    p = C.plan;
  var id = 'pena';
  var t = C.buscador(id);
  var CARA = [0.5, 0.5];
  // lo que esta en pantalla se va justo antes del cambio de toma que sigue a esa frase
  function corte(frase) {
    return t.corte(t(frase)) - 0.24;
  }
  function plano(ini, fin) {
    return p.camara(ini, fin, {
      zoom: 1.12,
      foco: CARA,
      mov: 'corte'
    });
  }
  C.registrar({
    id: id,
    titulo: 'Espontáneo · Me da pena decir que hago videos',
    video: 'cambios/' + id + '/media/fuente.mp4',
    lectura: 2,
    sonidos: false,
    firma: {
      estilo: 'grande',
      ini: t.fin('sígueme para más contenido') + 0.1
    },
    subs: {
      y: 1470,
      marcadas: ['pena', 'años', 'patrocinador', 'peso', 'apasiona', 'duro', 'influencer', 'trabajar', 'trabajo', 'sígueme']
    },
    plan: [p.titulo(-0.5, corte('haciendo esto'), '$0 GANADOS', {
      arriba: 'años haciendo videos',
      tamArriba: 76,
      tiempos: [-0.5, -0.5],
      pos: [540, 330],
      borde: true
    }), plano(t('hasta el día') - 0.13, t('haces videos') - 0.06), plano(t('la gente') - 0.1, t('o siempre') - 0.06), p.titulo(t('vete a') - 0.15, corte('cosas así'), '«VETE A TRABAJAR\nDE VERDAD»', {
      pos: [540, 300],
      color: '#FFFFFF',
      borde: true
    }), p.titulo(t('esto es también') - 0.1, corte('un trabajo'), 'TAMBIÉN ES\nUN TRABAJO', {
      pos: [540, 300],
      borde: true
    })]
  });
})(window);
