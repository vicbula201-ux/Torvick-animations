/* GENERADO por compilar.js desde cambios/limitando/plan.jsx — no editar a mano. */
/* Divagación · «Me están limitando» (P5). El autor se desahoga: minimalista, sin sonidos ni
   emojis, subtítulos con los colores de siempre, las capturas de Instagram cuando habla de cada
   cosa y algún acercamiento lento donde pesa. Corte: cambios/limitando/corte.json (montar.py:
   las dos tomas en orden, saltando la llamada que cortó la primera). */
(function (global) {
  var C = global.CAMBIOS,
    p = C.plan;
  var id = 'limitando';
  var t = C.buscador(id);
  var IMG = 'cambios/' + id + '/media/img/';
  var CARA = [0.5, 0.48];
  // captura en la pared, encima de la cabeza (la cabeza empieza en y ~800): 520 de alto como mucho
  function captura(ini, fin, n, prop) {
    var alto = Math.min(520, Math.round(900 * prop));
    return p.imagen(ini, fin, IMG + n + '.png', {
      ancho: Math.round(alto / prop),
      alto: alto,
      pos: [540, 240, 'c', 's'],
      rot: -2
    });
  }
  function empuje(ini, fin) {
    return p.camara(ini, fin, {
      zoom: 1.12,
      foco: CARA,
      mov: 'empuje'
    });
  }
  C.registrar({
    id: id,
    titulo: 'Divagación · Me están limitando',
    video: 'cambios/' + id + '/media/fuente.mp4',
    lectura: 2,
    sonidos: false,
    firma: {
      estilo: 'grande'
    },
    subs: {
      y: 1340,
      marcadas: ['limitarme', 'limitado', 'limitando', 'recomendar', 'desmotiva', 'perfeccionista', 'seguidores', 'apoyes']
    },
    plan: [
    // «…cada publicación nueva no me la va a recomendar»
    captura(t('no me la va') - 0.1, t('es una') - 0.2, '0415', 0.653), empuje(t('es una'), t('desmotiva') + 1.5),
    // «la razón por la cual estoy limitado es por aquel video…»
    captura(t('la razón') - 0.1, t('satirizaba') + 1.0, '0416', 0.707),
    // «…y pum, otra vez me lo bajaron»
    empuje(t('pum') - 0.2, t('contenido', t('pum')) + 0.6),
    // las estadisticas: lo reciente casi no sale en la pestaña Reels; lo de antes, si
    captura(t('notaba') - 0.1, t('por ejemplo') - 0.2, 'e0435', 0.822), captura(t('por ejemplo') - 0.1, t('comencé a revisar') - 0.2, 'e0434', 0.803), captura(t('comencé a revisar') - 0.1, t('pestaña') - 0.2, 'e0437', 0.707), captura(t('pestaña') - 0.1, t('lo cual') - 0.1, 'e0436', 0.593),
    // «…el tema de chat, de IA, de soporte»
    captura(t('chat') - 0.2, t('tampoco hay') - 0.2, '0414', 0.739),
    // «me dice para volver a revisar el contenido, pero no me dice una fecha concreta…»
    captura(t('volver a') - 0.2, t('fecha') - 0.3, '0418', 0.434), captura(t('fecha') - 0.2, t.fin('vilo') + 0.4, '0417', 0.869),
    // el cierre, lo que le pide a quien lo ve
    empuje(t('para que sepan') - 0.2, t.fin('quiten esto') + 0.5)]
  });
})(window);
