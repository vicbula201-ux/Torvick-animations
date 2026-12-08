/* GENERADO por compilar.js desde cambios/sorpresa/plan.jsx — no editar a mano. */
/* Mini vlog · la sorpresa del aniversario (P5). Minimalista: sin sonidos ni emojis, subtitulos con los
   colores de siempre y poco texto. Corte: cambios/sorpresa/corte.json (montar.py: las tomas en orden,
   la del auto como transicion y la reaccion al final, con sus momentos tal cual). Sin las redes al final. */
(function (global) {
  var C = global.CAMBIOS,
    p = C.plan;
  var id = 'sorpresa';
  var t = C.buscador(id);
  C.registrar({
    id: id,
    titulo: 'Mini vlog · Sorpresa de aniversario',
    video: 'cambios/' + id + '/media/fuente.mp4',
    lectura: 2,
    sonidos: false,
    // este video termina con la reaccion, sin las redes (pedido del autor, solo para este)
    firma: false,
    subs: {
      y: 1240,
      marcadas: ['sorpresa', 'aniversario', 'discusión', 'regalo', 'flores', 'nervioso', 'rosas', 'instantánea']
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
