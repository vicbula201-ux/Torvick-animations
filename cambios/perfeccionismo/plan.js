/* GENERADO por compilar.js desde cambios/perfeccionismo/plan.jsx — no editar a mano. */
/* Espontáneo · «La raíz de la inseguridad es el perfeccionismo» (clip del video de feliz 2027). Minimalista, sin
   sonidos ni emojis. El ejemplo es su proyecto Entrena con Tor: la animación 2D del comienzo, el Tor en 3D de
   hoy y la gráfica de seguidores (tomas de apoyo de cambios/2027/media/). Corte: cambios/perfeccionismo/corte.json */
(function (global) {
  var C = global.CAMBIOS,
    p = C.plan;
  var id = 'perfeccionismo';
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
  function rotulo(ini, fin, txt) {
    return p.etiqueta(ini, fin, txt, {
      estilo: 'blanco',
      minus: true,
      letra: 'texto',
      tam: 56,
      pos: [540, 200]
    });
  }
  C.registrar({
    id: id,
    titulo: 'Espontáneo · Perfeccionismo',
    video: 'cambios/' + id + '/media/fuente.mp4',
    lectura: 2,
    sonidos: false,
    firma: {
      estilo: 'grande',
      ini: t.fin('sígueme para más contenido') + 0.1
    },
    subs: {
      y: 1470,
      marcadas: ['inseguridad', 'perfeccionismo', 'perfeccionista', 'acción', 'ajustando', 'entrenacontor', 'crecimiento', 'sígueme']
    },
    plan: [p.titulo(-0.5, corte('es el perfeccionismo'), 'POR ESO\nNUNCA EMPIEZAS', {
      pos: [540, 300],
      borde: true
    }), plano(t('cuando eres') - 0.1, t('y mediante') - 0.1), p.titulo(t('acción constante') - 0.1, corte('ajustando'), 'ACCIÓN\nCONSTANTE', {
      pos: [540, 300],
      borde: true
    }), rotulo(t('empezó') - 0.1, corte('2d'), 'Así empezó'), rotulo(t('hasta llegar') - 0.1, corte('hoy'), 'Así va hoy')]
  });
})(window);
