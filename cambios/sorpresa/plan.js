/* GENERADO por compilar.js desde cambios/sorpresa/plan.jsx — no editar a mano. */
/* Mini vlog · la sorpresa del aniversario (P5). Minimalista: sin sonidos ni emojis, subtitulos con los
   colores de siempre y poco texto. Corte: cambios/sorpresa/corte.json (montar.py: cinco tomas en orden,
   la del auto como transicion y el ultimo cuadro quieto para las redes). */
(function (global) {
  var C = global.CAMBIOS,
    p = C.plan;
  var id = 'sorpresa';
  var t = C.buscador(id);
  var ella = t('qué', t('espero que bien'));
  C.registrar({
    id: id,
    titulo: 'Mini vlog · Sorpresa de aniversario',
    video: 'cambios/' + id + '/media/fuente.mp4',
    lectura: 2,
    sonidos: false,
    firma: {
      estilo: 'grande',
      ini: t.fin('gracias', ella) + 0.1
    },
    subs: {
      y: 1240,
      marcadas: ['sorpresa', 'aniversario', 'discusión', 'regalo', 'flores', 'nervioso'],
      // lo que dice ella al recibir las flores: sin la caja
      sinCaja: [[ella - 0.2, t.dur + 1]]
    },
    plan: [p.etiqueta(0.1, 3.6, 'Sorpresa de aniversario', {
      estilo: 'blanco',
      minus: true,
      letra: 'texto',
      tam: 54,
      pos: [540, 330]
    }),
    // la compra (la caja, la bolsa, el regalo envuelto)
    p.etiqueta(t('se me olvidó') + 0.2, t('aquí estoy') - 0.1, 'La cámara: lista', {
      estilo: 'blanco',
      icono: 'check',
      minus: true,
      letra: 'texto',
      tam: 54,
      pos: [540, 330]
    }), p.titulo(t('feliz aniversario') - 0.1, t('vamos a ver') + 0.6, 'FELIZ\nANIVERSARIO', {
      pos: [540, 980]
    })]
  });
})(window);
