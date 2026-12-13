/* GENERADO por compilar.js desde cambios/subida/plan.jsx — no editar a mano. */
/* Cambio físico · la subida espontánea a la loma de Miramar (P4). Minimalista, como pidio el autor:
   subtitulos, sin sonidos ni emojis, los pasos en una pastilla y el mensaje final en grande; las redes
   al cierre. Corte: cambios/subida/corte.json (montar.py; sin los desvios de los ciclistas y de los
   datos, para quedar debajo de 3 minutos). */
(function (global) {
  var C = global.CAMBIOS,
    p = C.plan;
  var id = 'subida';
  var t = C.buscador(id);
  C.registrar({
    id: id,
    titulo: 'Cambio físico · Subida espontánea',
    video: 'cambios/' + id + '/media/fuente.mp4',
    lectura: 2,
    sonidos: false,
    firma: {
      estilo: 'grande'
    },
    subs: {
      y: 1340,
      marcadas: ['loma', 'pasos', 'pereza', 'disciplina', 'ganas', 'crecer', 'progresar', 'retos', 'hazlo', 'equilibrio']
    },
    plan: [p.etiqueta(t('pasos') - 0.3, t('subiendo la loma') + 0.5, '4.500 pasos', {
      estilo: 'blanco',
      minus: true,
      letra: 'texto',
      tam: 60,
      pos: [540, 330]
    }), p.titulo(t('disciplina') - 0.1, t('ganas') + 0.8, 'DISCIPLINA', {
      arriba: 'hacer las cosas sin ganas',
      pos: [540, 1040]
    }), p.titulo(t('no tienes que pensar') - 0.1, t('ya lo hiciste') + 0.8, 'NO LO PIENSES\nTANTO', {
      pos: [540, 1040]
    }), p.titulo(t('hazlo') - 0.15, t('hazlo') + 1.8, 'HAZLO', {
      pos: [540, 1040]
    })]
  });
})(window);
