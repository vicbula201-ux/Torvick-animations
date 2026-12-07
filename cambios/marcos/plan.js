/* GENERADO por compilar.js desde cambios/marcos/plan.jsx — no editar a mano. */
/* Entrevista · Marco Visbal en el parque (P5 · entrevistas). Minimalista, como pidio el autor: sin
   sonidos ni emojis; subtitulos con los colores de siempre (las preguntas del autor sin caja, las
   respuestas de Marco con la caja amarilla); juego de camaras con cortes secos (plano de los dos,
   primer plano de Marco cuando responde, del autor cuando pregunta); las tomas de Marco saltando la
   cuerda (de su Instagram) mientras habla; enfasis en su mensaje final y las redes al cierre.
   Corte: cambios/marcos/corte.json (montar.py). */
(function (global) {
  var C = global.CAMBIOS,
    p = C.plan;
  var id = 'marcos';
  var t = C.buscador(id);
  var MARCO = [0.77, 0.3],
    VICTOR = [0.23, 0.3];
  // primer plano con corte seco (sin movimiento ni sonido)
  function plano(ini, fin, foco) {
    return p.camara(ini, fin, {
      zoom: 1.7,
      foco: foco,
      mira: [0.5, 0.3],
      mov: 'corte'
    });
  }
  var mensaje = t('bueno que le digo');
  C.registrar({
    id: id,
    titulo: 'Entrevista · Marco Visbal',
    video: 'cambios/' + id + '/media/fuente.mp4',
    lectura: 2,
    sonidos: false,
    firma: {
      estilo: 'grande',
      ini: t.fin('gracias') + 0.2
    },
    subs: {
      y: 1240,
      marcadas: ['disciplina', 'equilibrio', 'calistenia', 'gimnasio', 'pesas', 'médico', 'músculo', 'longevidad', 'quietos'],
      // las preguntas del autor: sin la caja amarilla
      sinCaja: [[t('estamos'), t('yo creo')], [t('cada cuánto'), t('5')], [t('pero así'), t('calistenia y')], [t('cuántos años'), t('45')], [t('pero te ves'), mensaje], [t('listo'), t.dur + 1]]
    },
    plan: [
    // quien es: el nombre encima de Marco en su primer plano
    p.etiqueta(t('yo creo') + 0.1, t('hace') + 1.2, 'Marco Visbal', {
      estilo: 'blanco',
      minus: true,
      letra: 'texto',
      tam: 54,
      pos: [540, 330]
    }),
    // juego de camaras
    plano(t('marco', t('visbal')), t('yo creo') - 0.02, VICTOR), plano(t('yo creo') - 0.02, t.corte(t('yo creo')), MARCO), plano(t('entonces domingo'), t('cada cuánto') - 0.02, MARCO), plano(t('cada cuánto') - 0.02, t('5') - 0.02, VICTOR), plano(t('calistenia y') - 0.02, t('cuántos años') - 0.02, MARCO), plano(t('entonces marco') - 0.02, mensaje - 0.02, VICTOR), plano(mensaje - 0.02, t.corte(mensaje), MARCO), plano(t.corte(t('si te gusta')), t('listo') - 0.02, MARCO),
    // su mensaje, en grande (debajo de la cara)
    p.titulo(t('músculo') - 0.1, t('si te gusta') - 0.3, 'EL MÚSCULO\nES LONGEVIDAD', {
      pos: [540, 980]
    }), p.titulo(t('no se queden') - 0.1, t.fin('gracias') + 0.1, 'NO SE QUEDEN\nQUIETOS', {
      pos: [540, 980]
    })]
  });
})(window);
