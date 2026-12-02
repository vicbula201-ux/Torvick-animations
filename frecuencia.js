/* GENERADO por compilar.js desde frecuencia.jsx — no editar a mano. */
/* ============================================================
   ¿BASTA CON UNA VEZ POR SEMANA? — el primer video hecho con la plantilla PT.concepto
   (la fabrica de Tor: el video entero son estos datos).
   Evidencia: Schoenfeld BJ, Ogborn D, Krieger JW. Effects of resistance training
   frequency on measures of muscle hypertrophy: a systematic review and meta-analysis.
   Sports Med. 2016;46(11):1689-1697 (entrenar cada musculo dos veces por semana dio
   mas hipertrofia que una: tamano del efecto 0,49 contra 0,30; las barras guardan esa
   proporcion). Schoenfeld BJ, Grgic J, Krieger J. How many times per week should a
   muscle be trained to maximize muscle hypertrophy? J Sports Sci. 2019;37(11):1286-1295
   (con el mismo volumen semanal, la frecuencia no cambio la hipertrofia de forma
   significativa: manda el total de series; la frecuencia sirve para repartirlas).
   ============================================================ */
(function (global) {
  'use strict';

  global.PT.concepto({
    id: 'frecuencia',
    titulo: '¿Basta con una vez por semana? (plantilla)',
    escenario: 'gym',
    rotulo: '¿UNA VEZ POR *SEMANA*?',
    claves: {
      dos: 'verde',
      una: 'rojo',
      series: 'amarillo',
      desapareció: 'amarillo'
    },
    lineas: [{
      vo: '¿Basta con entrenar cada músculo una vez por semana?',
      gesto: 'duda',
      cara: 'duda'
    }, {
      vo: 'Mucha gente hace un día de pecho, otro de espalda, otro de pierna... y no repite en toda la semana.'
    }, {
      vo: 'Un análisis de 2016 comparó entrenar cada músculo una o dos veces por semana.',
      tarjeta: {
        tipo: 'estudio',
        autor: 'Schoenfeld y col., 2016',
        detalle: 'Metaanálisis · 1 vs. 2 veces por semana'
      }
    }, {
      vo: 'Y dos veces por semana hizo crecer más el músculo.',
      marca: 'visto',
      tarjeta: {
        tipo: 'barras',
        titulo: 'MÚSCULO',
        items: [{
          label: '1 VEZ',
          v: 0.5,
          color: 'rojo'
        }, {
          label: '2 VECES',
          v: 0.8,
          color: 'verde'
        }]
      }
    }, {
      vo: 'Pero en 2019 igualaron la cantidad de series, y la diferencia casi desapareció.',
      gesto: 'brazos',
      cara: 'sorpresa',
      tarjeta: {
        tipo: 'estudio',
        autor: 'Schoenfeld y col., 2019',
        detalle: 'Metaanálisis · mismas series por semana'
      }
    }, {
      vo: 'O sea, lo que más importa es cuántas series haces en la semana.',
      gesto: 'pesa'
    }, {
      vo: 'Y repartirlas en dos días hace más fácil sumar series bien hechas.',
      gesto: 'flex',
      marca: 'visto'
    }, {
      vo: '¿Y tú? ¿Cuántas veces entrenas cada músculo? Te leo en los comentarios.',
      tarjeta: {
        tipo: 'encuesta',
        pregunta: '¿CUÁNTAS VECES?',
        a: {
          text: '1 VEZ',
          color: 'rojo'
        },
        b: {
          text: '2 O MÁS',
          color: 'verde'
        }
      }
    }],
    accion: {
      dur: 4.2,
      pregunta: '¿UNA O DOS VECES?',
      vo: ''
    }
  });
})(window);
