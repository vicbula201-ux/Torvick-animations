/* GENERADO por compilar.js desde cambios/arcelio/plan.jsx — no editar a mano. */
/* Entrevista · Arcelio Díaz Zúñiga, exboxeador profesional y profesor de boxeo (P5 · entrevistas).
   Como la de Marco Visbal: minimalista, sin sonidos ni emojis; subtitulos con los colores de siempre
   (las preguntas del autor sin caja, las respuestas de Arcelio con la caja amarilla) y juego de camaras
   con cortes secos. Lo que suma (pedido del autor): las fotos que encontro y la pelea con Antonio
   Cermeño (2000) en tarjetas con un zoom lento (tomas de apoyo de corte.json, armadas en
   media/apoyo/), y algunos datos animados: los torneos que nombra y su record (BoxRec).
   El record no lleva el total: Arcelio dice 67 peleas y BoxRec registra 53 (el autor lo sabe). */
(function (global) {
  var C = global.CAMBIOS,
    p = C.plan;
  var id = 'arcelio';
  var t = C.buscador(id);
  var ARCELIO = [0.75, 0.26],
    VICTOR = [0.27, 0.26];
  // primer plano con corte seco (el video es de 720: zoom moderado)
  function plano(ini, fin, foco) {
    return p.camara(ini, fin, {
      zoom: 1.45,
      foco: foco,
      mira: [0.5, 0.3],
      mov: 'corte'
    });
  }
  var record = t('67 peleas');
  C.registrar({
    id: id,
    titulo: 'Entrevista · Arcelio Díaz',
    video: 'cambios/' + id + '/media/fuente.mp4',
    lectura: 2,
    sonidos: false,
    firma: {
      estilo: 'grande',
      ini: t.fin('gracias') + 0.2
    },
    subs: {
      y: 1400,
      marcadas: ['boxeo', 'boxeador', 'profesional', 'mundiales', '67', '14', 'papá', 'salud', 'defenderse', 'deporte'],
      // las preguntas del autor: sin la caja amarilla
      sinCaja: [[0, t('sí claro')], [t('hace cuánto'), t('ya 19')], [t('ok y por qué'), t('claro fui')], [t('muy muy'), t('claro toda')], [t('qué le motivó'), t('mi papá')], [t('y qué opina'), t('yo no practico')], [t('interesante porque'), t('y a un señor')], [t('para finalizar'), t('buena pregunta')], [t('mensaje final'), t('que practique')]]
    },
    plan: [
    // quien es: arranca con la pelea y su nombre
    p.titulo(0.1, t('sí claro') - 0.1, 'ARCELIO DÍAZ', {
      arriba: 'exboxeador profesional',
      pos: [540, 300]
    }), p.etiqueta(t('ya 19') + 0.2, t('ok y por qué') + 1.2, 'Profesor de boxeo · 19 años', {
      estilo: 'blanco',
      minus: true,
      letra: 'texto',
      tam: 52,
      pos: [540, 300]
    }),
    // juego de camaras (las tomas de apoyo cortan solas)
    plano(t('sí claro') - 0.02, t('ok y por qué') - 0.02, ARCELIO), plano(t('ok y por qué') - 0.02, t.corte(t('usted fue')), VICTOR), plano(t.corte(t('amateur')), t.corte(t('estuve')), ARCELIO), plano(t.corte(t('comencé')), t.corte(t('qué le motivó')), VICTOR), plano(t('yo no practico') - 0.02, t('interesante porque') - 0.02, ARCELIO), plano(t('y a un señor') - 0.02, t('para finalizar') - 0.02, ARCELIO), plano(t('para finalizar') - 0.02, t('buena pregunta') - 0.02, VICTOR), plano(t('buena pregunta') - 0.02, t('practicar por salud') - 0.02, ARCELIO), plano(t('que practique') - 0.02, t('gracias') - 0.02, ARCELIO),
    // su etapa de aficionado: cada torneo cuando lo nombra
    p.lista(t('estuve') + 0.2, record - 0.4, {
      titulo: 'Como amateur',
      pos: [60, 760, 'i', 's'],
      tam: 44,
      items: [{
        texto: 'Mundial · Italia',
        busca: 'Italia'
      }, {
        texto: 'Mundial · Dominicana',
        busca: 'Dominicana'
      }, {
        texto: 'Panamericanos · Caracas',
        busca: 'Caracas'
      }, {
        texto: 'Campeón suramericano · Ecuador',
        busca: 'Ecuador'
      }]
    }),
    // su record profesional encima de la pelea (sin el total: ver arriba)
    p.tabla(t('peleas', record) + 0.05, t('toda la vida desde') - 0.3, {
      encabezado: 'Arcelio Díaz Zúñiga',
      titulo: 'Récord profesional',
      sub: '1985 – 2002 · 356 asaltos',
      pie: 'Fuente: BoxRec',
      sale: 'izquierda',
      filas: [{
        nombre: 'Victorias',
        valor: 33,
        grande: true,
        t: t('peleas', record) + 0.5
      }, {
        nombre: 'Por nocaut',
        valor: 17,
        sub: true,
        t: t('peleas', record) + 1.1
      }, {
        nombre: 'Derrotas',
        valor: 18,
        t: t('peleas', record) + 1.7
      }, {
        nombre: 'Empates',
        valor: 2,
        t: t('peleas', record) + 2.2
      }]
    }),
    // la pelea, con quien era
    p.etiqueta(t('mi papá') + 0.1, t.fin('boxeo', t('mi papá')) - 0.05, 'vs. Antonio Cermeño · 2000', {
      estilo: 'blanco',
      minus: true,
      letra: 'texto',
      tam: 50,
      pos: [540, 330]
    }),
    // su mensaje, en grande (debajo de la cara)
    p.titulo(t('por salud') - 0.1, t('interesante porque') - 0.15, 'LO HAGO\nPOR SALUD', {
      pos: [540, 1000]
    }), p.titulo(t('el deporte es') - 0.1, t.fin('gracias') + 0.1, 'EL DEPORTE\nES SALUD', {
      pos: [540, 1000]
    })]
  });
})(window);
