/* GENERADO por compilar.js desde tecnica-ejercicios.jsx — no editar a mano. */
/* ============================================================
   CÓMO HACER BIEN ESTOS EJERCICIOS — plano secuencia (PT.concepto), formato pódcast
   Pedido del autor (diciembre de 2026), con un video de referencia de un influencer que responde
   una lista de opciones de corrido (una columna de iconos a la izquierda que se va llenando con la
   clave de cada una) y al final contesta dos preguntas de la entrevista en blanco y negro con el
   marco de grabación. Aquí Tor, sentado al micrófono, da la clave de diez ejercicios; la voz de
   la entrevista (fuera de cuadro) hace las dos preguntas del final (en la grabación las lee Víctor).
   Son claves de técnica (no cifras): no llevan estudio.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var E3 = global.E3,
    PS = global.PS,
    P = global.P,
    M = global.M;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var LISTA = [{
    n: 'SENTADILLA',
    clave: 'RODILLAS CON LOS PIES',
    u: 0.22
  }, {
    n: 'PESO MUERTO',
    clave: 'LA BARRA PEGADA',
    u: 0.27
  }, {
    n: 'PRESS DE BANCA',
    clave: 'ESCÁPULAS JUNTAS',
    u: 0.17
  }, {
    n: 'DOMINADAS',
    clave: 'SIN COLUMPIARTE',
    u: 0.72
  }, {
    n: 'REMO',
    clave: 'TIRA CON EL CODO',
    u: 0.24
  }, {
    n: 'PRESS MILITAR',
    clave: 'APRIETA GLÚTEOS',
    u: 0.24
  }, {
    n: 'HIP THRUST',
    clave: 'CANILLA VERTICAL',
    u: 0.6
  }, {
    n: 'PLANCHA',
    clave: 'CUERPO EN LÍNEA',
    u: 0.22
  }, {
    n: 'CURL DE BÍCEPS',
    clave: 'CODOS QUIETOS',
    u: 0.38
  }, {
    n: 'ZANCADA',
    clave: 'BAJA RECTO',
    u: 0.6
  }];

  /* ---- el set: silla, mesa y micrófono de pódcast (en la sala) ---- */
  var SET = [{
    tipo: 'silla',
    p: [0, 0, -0.12]
  }, {
    tipo: 'mesa',
    p: [0, 0, 0.62],
    ancho: 1.25,
    largo: 0.62,
    alto: 0.74
  }, {
    tipo: 'microfono',
    p: [0.36, 0.74, 0.78],
    codo: [0.34, 1.16, 0.7],
    a: [0.21, 1.27, 0.26],
    mira: [0.02, 1.38, 0.02]
  }];
  function sentado(T, habla, gesto) {
    var w = Math.sin(T * 0.9),
      g = gesto || 0;
    var p = {
      cadera: [0, 0.58, -0.08],
      tronco: [8 + 2 * Math.sin(T * 0.7) + 3 * habla, 2 * Math.sin(T * 0.4), 0],
      cabeza: [-4 + 3 * Math.sin(T * 1.1), 4 * w, 0],
      pieI: [-0.2, 0.115, 0.36],
      pieD: [0.2, 0.115, 0.36],
      rodillaI: [0.15, 0, 1],
      rodillaD: [0.15, 0, 1],
      manoI: [-0.24, 0.79, 0.42],
      codoI: [0.6, -0.6, -0.3],
      manoD: [0.24, 0.79, 0.42],
      codoD: [0.6, -0.6, -0.3]
    };
    // la mano derecha acompaña lo que dice (sube, se abre y vuelve a la mesa)
    if (g > 0) {
      var o = Math.sin(T * 3.1) * 0.04;
      p.manoD = E3.lerp3(p.manoD, [0.3 + o, 0.98 + o, 0.4], g);
      p.codoD = [0.7, -0.5, -0.2];
    }
    return p;
  }

  /* ---- la columna de la izquierda: los diez, cada uno con su clave cuando Tor la dice ---- */
  var X0 = 40,
    Y0 = 425,
    PASO = 98;
  function Columna(props) {
    var T = props.T,
      b = props.b;
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        pointerEvents: 'none'
      }
    }, LISTA.map(function (it, i) {
      var j = i + 1,
        entra = Easing.easeOutBack(clamp((T - (-0.3 + i * 0.07)) / 0.4, 0, 1));
      var ahora = b.entre(T, [j, 0], [j, 1]),
        hecho = T >= b.f(j, 0),
        clave = T >= b.f(j, it.u);
      var y = Y0 + i * PASO + M.life(T, 3.4, 3, i * 0.6);
      var kc = Easing.easeOutCubic(clamp((T - b.f(j, it.u)) / 0.35, 0, 1));
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        opacity: entra > 0 ? 1 : 0,
        transform: 'translate(' + X0 + ' ' + y.toFixed(1) + ') scale(' + Math.max(0.001, entra).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement("circle", {
        cx: 30,
        cy: 0,
        r: 30,
        fill: ahora ? C.YEL : hecho ? '#ffffff' : C.GRY,
        stroke: C.INK,
        strokeWidth: 6
      }), /*#__PURE__*/React.createElement("text", {
        x: 30,
        y: 11,
        textAnchor: "middle",
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 30,
        fill: C.INK
      }, j), /*#__PURE__*/React.createElement("text", {
        x: 76,
        y: clave ? -4 : 11,
        fontFamily: "'Barlow Semi Condensed', sans-serif",
        fontWeight: 800,
        fontSize: ahora ? 40 : 34,
        letterSpacing: 1,
        fill: hecho ? '#ffffff' : C.GRY,
        stroke: C.INK,
        strokeWidth: 8,
        style: {
          paintOrder: 'stroke'
        }
      }, it.n), clave ? /*#__PURE__*/React.createElement("text", {
        x: 78,
        y: 28,
        opacity: kc.toFixed(2),
        fontFamily: "'Barlow Semi Condensed', sans-serif",
        fontWeight: 700,
        fontSize: 28,
        letterSpacing: 1,
        fill: ahora ? C.YEL : '#ffffff',
        stroke: C.INK,
        strokeWidth: 6,
        style: {
          paintOrder: 'stroke'
        }
      }, it.clave) : null);
    }));
  }
  // el marco de grabación del final (las dos preguntas): esquinas, REC que titila y el contador
  function Rec(props) {
    var T = props.T,
      k = props.k;
    if (k <= 0) return null;
    var s = Math.max(0, T - props.desde),
      tc = '00:00:' + ('0' + Math.floor(s)).slice(-2) + ':' + ('0' + Math.floor(s % 1 * 24)).slice(-2);
    var esq = function (x, y, sx, sy, key) {
      return /*#__PURE__*/React.createElement("path", {
        key: key,
        d: 'M ' + x + ' ' + (y + sy * 90) + ' L ' + x + ' ' + y + ' L ' + (x + sx * 90) + ' ' + y,
        fill: "none",
        stroke: "#ffffff",
        strokeWidth: 9,
        strokeLinecap: "round"
      });
    };
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      opacity: k.toFixed(2),
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        pointerEvents: 'none'
      }
    }, esq(40, 250, 1, 1, 'a'), esq(1040, 250, -1, 1, 'b'), esq(40, 1540, 1, -1, 'c'), esq(1040, 1540, -1, -1, 'd'), Math.sin(T * 6) > -0.2 ? /*#__PURE__*/React.createElement("circle", {
      cx: 640,
      cy: 300,
      r: 16,
      fill: C.RED
    }) : null, /*#__PURE__*/React.createElement("text", {
      x: 666,
      y: 312,
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 34,
      fill: "#ffffff"
    }, "REC"), /*#__PURE__*/React.createElement("text", {
      x: 1010,
      y: 1515,
      textAnchor: "end",
      fontFamily: "'Courier Prime', monospace",
      fontWeight: 700,
      fontSize: 34,
      fill: "#ffffff"
    }, tc));
  }
  var LINEAS = [{
    vo: '¿Cómo hacer bien estos ejercicios?',
    nombre: 'Gancho'
  }, {
    vo: 'Sentadilla. Las rodillas van hacia donde apuntan los pies. Baja como si te sentaras.',
    nombre: 'Sentadilla'
  }, {
    vo: 'Peso muerto. La barra siempre pegada a las piernas. Empuja el piso. No tires con la espalda.',
    nombre: 'Peso muerto'
  }, {
    vo: 'Press banca. Escápulas juntas y hacia abajo y la barra a la parte baja del pecho.',
    nombre: 'Press de banca'
  }, {
    vo: 'Dominadas. Siempre con los brazos estirados y sin columpiarte.',
    nombre: 'Dominadas'
  }, {
    vo: 'Remo, tira con el codo y no con la mano.',
    nombre: 'Remo'
  }, {
    vo: 'Press militar. Aprieta glúteos y abdomen. Si arqueas la espalda, quizás es mucho peso.',
    nombre: 'Press militar'
  }, {
    vo: 'Hip thrust. Siempre tu barbilla al pecho y la canilla vertical arriba.',
    nombre: 'Hip thrust'
  }, {
    vo: 'Plancha, haz siempre una línea de la cabeza a los talones. Si se cae la cadera, se acabó la serie.',
    nombre: 'Plancha'
  }, {
    vo: 'Curl de bíceps, siempre mantén los codos quietos. Si se mueve el hombro, es puro ego.',
    nombre: 'Curl'
  }, {
    vo: 'Zancadas, paso largo y baja siempre recto.',
    nombre: 'Zancada'
  }, {
    vo: '¿Cuál es el más difícil de hacer bien?',
    nombre: 'Pregunta 1',
    habla: 'entrevista'
  }, {
    vo: 'Sin duda el peso muerto. Grábate de costado porque casi nadie lo aprende sin verse.',
    nombre: 'Respuesta 1'
  }, {
    vo: '¿Y para ti cuál es el más subestimado?',
    nombre: 'Pregunta 2',
    habla: 'entrevista'
  }, {
    vo: 'Para mí el más subestimado es la zancada. Nadie la quiere hacer y por eso nadie tiene buenas piernas.',
    nombre: 'Respuesta 2'
  }, {
    vo: 'Y para ti, ¿cuál de todos estos ejercicios es el más difícil de hacerlo bien? ¿Y cuál es el más infravalorado? Te leo en los comentarios.',
    nombre: 'Debate'
  }];
  LINEAS.forEach(function (l, j) {
    l.gesto = 'explica';
    l.vista = function (T, u, r, c) {
      var abre = c.ex && c.ex.abreDe ? c.ex.abreDe('tor') : l.habla ? 0 : c.abre;
      var habla = l.habla ? 0 : abre > 0.08 ? 1 : 0;
      var gesto = l.habla ? 0 : clamp(0.35 + 0.65 * habla, 0, 1) * (j === 0 ? 0 : 1);
      var p = sentado(T, habla, gesto);
      // las preguntas: escucha y mira hacia la entrevista (fuera de cuadro, a su izquierda)
      if (l.habla) {
        p.cabeza = [2, -26, 0];
      }
      if (j === 15) {
        // sentado, la cara queda mas abajo: el dedo apunta a la camara por debajo de la cara
        var ks = clamp((u - 0.3) / 0.15, 0, 1) * (1 - clamp((u - 0.88) / 0.1, 0, 1));
        PS.senalar(p, c.cam, ks, -1);
        p.manoI = [p.manoI[0] - 0.08 * ks, p.manoI[1] - 0.3 * ks, p.manoI[2]];
      }
      r.pose = p;
      r.absoluta = true;
      r.mira = l.habla ? 0 : 0.85;
      var cara = Object.assign({}, PS.boca(l.habla ? null : abre, 'sonrisa'));
      if (j === 12) cara.cejas = 'alzadas';
      if (j === 14) cara.cejas = 'enojo';
      r.cara = cara;
    };
  });
  global.PT.concepto({
    id: 'tecnica-ejercicios',
    titulo: 'Cómo hacer bien estos ejercicios',
    escenario: 'casa',
    rotulo: 'LA CLAVE DE *CADA EJERCICIO*',
    hablantes: {
      tor: {
        nombre: 'TOR',
        color: 'amarillo'
      },
      entrevista: {
        nombre: 'ENTREVISTA',
        color: 'gris'
      }
    },
    claves: {
      rodillas: 'amarillo',
      pegada: 'amarillo',
      escápulas: 'amarillo',
      columpiarte: 'rojo',
      codo: 'amarillo',
      glúteos: 'amarillo',
      canilla: 'amarillo',
      línea: 'amarillo',
      ego: 'rojo',
      recto: 'amarillo',
      grábate: 'verde',
      piernas: 'amarillo',
      comentarios: 'amarillo'
    },
    lineas: LINEAS,
    zona: function (T, b) {
      return b.entre(T, [11, 0], [15, 1]) ? [120, 420, 1000, 1400] : [560, 420, 1050, 1400];
    },
    libre: [],
    camara: [[[0, 0], {
      az: 14,
      el: 4,
      dist: 2.9,
      y: 1.2,
      dz: 0.1
    }], [[3, 0.5], {
      az: 22,
      el: 4,
      dist: 3.1,
      y: 1.15,
      dz: 0.1
    }], [[6, 0.5], {
      az: 8,
      el: 4,
      dist: 3.0,
      y: 1.2,
      dz: 0.1
    }], [[9, 0.5], {
      az: 20,
      el: 5,
      dist: 3.1,
      y: 1.15,
      dz: 0.1
    }], [[11, 0], {
      az: 14,
      el: 4,
      dist: 3.0,
      y: 1.2,
      dz: 0.1
    }], [[11, 0.02], {
      az: -18,
      el: 3,
      dist: 2.5,
      y: 1.25,
      dz: 0.05
    }], [[14, 1], {
      az: -10,
      el: 3,
      dist: 2.4,
      y: 1.28,
      dz: 0.05
    }], [[15, 0.02], {
      az: 6,
      el: 4,
      dist: 2.8,
      y: 1.22,
      dz: 0.1
    }], [[15, 1], {
      az: 4,
      el: 4,
      dist: 2.6,
      y: 1.25,
      dz: 0.1
    }]],
    vista: function (T, b, cam, ex, out) {
      SET.forEach(function (o) {
        out.objetos.push(o);
      });
    },
    encima: function (T, b) {
      var final = b.entre(T, [11, 0], [14, 1]);
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, final ? /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0,
          background: '#000000',
          mixBlendMode: 'saturation'
        }
      }) : null, /*#__PURE__*/React.createElement(Columna, {
        T: T,
        b: b
      }), /*#__PURE__*/React.createElement(Rec, {
        T: T,
        k: final ? 1 : 0,
        desde: b.f(11, 0)
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUÁL ES EL MÁS DIFÍCIL?',
      vo: ''
    }
  });
})(window);
