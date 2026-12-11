/* GENERADO por compilar.js desde liviano-sin-parar.jsx — no editar a mano. */
/* ============================================================
   ¿Y SI LEVANTAS UN PESO LIVIANO Y NUNCA PARAS? — plano secuencia (PS), absurdo
   Tor hace curl con dos mancuernas chicas y no para: el contador sobre su cabeza,
   las fibras chicas y despues las grandes, el ardor, el fallo, el estudio (con el
   fallo, liviano crece casi igual que pesado), las mil repeticiones que ya no
   suman musculo, el caso de urgencias y la forma correcta.
   Evidencia:
   - Principio del tamano (Henneman): las unidades motoras chicas se usan primero
     y, con la fatiga, se suman las grandes (las fibras rapidas, las que mas crecen).
   - Schoenfeld BJ, Grgic J, Ogborn D, Krieger JW. Strength and hypertrophy
     adaptations between low- vs. high-load resistance training: a systematic
     review and meta-analysis. J Strength Cond Res. 2017;31(12):3508-23.
     Hipertrofia parecida con cargas bajas y altas cuando se llega al fallo.
   - Tran M, Hayden N, Garcia B, Tucci V. Low-intensity repetitive exercise induced
     rhabdomyolysis. Case Rep Emerg Med. 2015;2015:620785. Una mujer de 23 anos
     con rabdomiolisis tras muchas repeticiones de curl con pesas de 10-15 lb
     (4,5-6,8 kg), despues de meses sin entrenar. Es un caso, no una estadistica.
   - Yeo y col. Exertional rhabdomyolysis in a 21-year-old healthy woman: a case
     report. J Strength Cond Res. 2017 (PubMed 28146033). Una joven de 21 anos,
     143 repeticiones de curl con mancuernas llevadas al fallo con peso liviano:
     rabdomiolisis, fue al medico a los tres dias. Es el caso de las 143
     repeticiones que cuenta Victor (el dice "un joven" y "urgencias": la tarjeta
     dice solo lo que dice el estudio).
   Victor no grabo la moraleja (cerca del fallo, descansa y repite): el video
   termina en el peligro y el debate.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var M = global.M,
    V = global.V,
    E3 = global.E3,
    PS = global.PS,
    N = global.N,
    P = global.P;
  var Easing = global.Easing,
    clamp = global.clamp;
  var A = global.REELS.ayudas;
  var C = P.C;
  var ZONA_TARJETA = [70, 640, 1010, 1330];
  var ZONA_CONT = [70, 760, 1010, 1330]; // tarjeta arriba y el contador sobre la cabeza

  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 4.0,
    vo: '¿Qué pasaría si coges un peso liviano de 2 kilos y nunca paras?'
  }, {
    nombre: 'Primeras',
    dur: 4.6,
    vo: 'Las primeras repeticiones ni las sientes. Tu cuerpo en este momento solo utiliza las fibras pequeñas.'
  }, {
    nombre: 'Ardor',
    dur: 5.0,
    vo: 'Después de un tiempo viene el ardor. Esas fibras se van cansando y tu cuerpo va llamando a las fibras grandes para que sigan con el estímulo. Aquellas que más crecen.'
  }, {
    nombre: 'Fallo',
    dur: 3.0,
    vo: 'Hasta que finalmente llegas al fallo, donde ya no puedes subir la mancuerna.'
  }, {
    nombre: 'Estudio',
    dur: 5.4,
    vo: 'Un estudio de 2017 demostró que llegando al fallo con pesos livianos te hace crecer casi igual que... que con el peso pesado.'
  }, {
    nombre: 'Sigue',
    dur: 4.4,
    vo: 'Pero en este ejemplo dijimos que nunca pararías. Entonces, descansarías unos segundos y sigues. 100, 500, 1000 repeticiones.'
  }, {
    nombre: 'Nada',
    dur: 3.4,
    vo: 'Desde aquí ya no ganas nada de músculo. Lo único que ganas es cansancio.'
  }, {
    nombre: 'Peligro',
    dur: 6.6,
    vo: 'No se te ocurra hacer esto jamás. Un joven terminó en urgencias por hacer curl de bíceps al fallo con peso liviano: 143 repeticiones. A esto se le llama rabdomiólisis: el músculo se empieza a romper.'
  }, {
    nombre: 'Debate final',
    dur: 4.2,
    vo: '¿Y tú cuántas repeticiones aguantas sin parar? Te leo en los comentarios.'
  }];

  // repeticiones acumuladas en cada momento (para el contador y para mover los brazos)
  var TRAMOS = [[[0, 0], 0], [[0, 1], 3], [[1, 1], 13], [[2, 1], 24], [[3, 0.45], 26], [[3, 1], 26], [[4, 1], 26], [[5, 0.6], 26], [[5, 0.68], 100], [[5, 0.73], 500], [[5, 0.8], 1000], [[6, 1], 1180], [[7, 0.06], 1186]];
  function repsEn(T, b) {
    for (var i = 1; i < TRAMOS.length; i++) {
      var a = b.f(TRAMOS[i - 1][0][0], TRAMOS[i - 1][0][1]),
        c = b.f(TRAMOS[i][0][0], TRAMOS[i][0][1]);
      if (T <= c) {
        var u = clamp((T - a) / Math.max(0.01, c - a), 0, 1);
        return TRAMOS[i - 1][1] + (TRAMOS[i][1] - TRAMOS[i - 1][1]) * u;
      }
    }
    return TRAMOS[TRAMOS.length - 1][1];
  }
  function boca(abre, otra) {
    return PS.boca(abre, otra);
  }
  PS.video({
    id: 'liviano-sin-parar',
    titulo: '¿Peso liviano sin parar? (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      liviano: 'verde',
      livianos: 'verde',
      paras: 'rojo',
      pequeñas: 'amarillo',
      grandes: 'amarillo',
      ardor: 'rojo',
      fallo: 'amarillo',
      igual: 'verde',
      '1000': 'rojo',
      cansancio: 'rojo',
      jamás: 'rojo',
      urgencias: 'rojo',
      '143': 'rojo',
      rabdomiólisis: 'rojo',
      romper: 'rojo'
    },
    camara: [[[0, 0], {
      az: 18,
      el: 4,
      dist: 3.4,
      y: 1.55
    }], [[0, 0.9], {
      az: 8,
      el: 5,
      dist: 3.8,
      y: 1.5
    }], [[1, 0.7], {
      az: 30,
      el: 6,
      dist: 5.2,
      y: 1.15
    }], [[2, 0.6], {
      az: 46,
      el: 4,
      dist: 4.2,
      y: 1.35
    }], [[3, 0.6], {
      az: 20,
      el: 4,
      dist: 3.8,
      y: 1.45
    }], [[4, 0.6], {
      az: -18,
      el: 8,
      dist: 5.8,
      y: 1.05
    }], [[5, 0.6], {
      az: -40,
      el: 10,
      dist: 5.6,
      y: 1.1
    }], [[6, 0.6], {
      az: -10,
      el: 6,
      dist: 5.4,
      y: 1.1
    }], [[7, 0.5], {
      az: 26,
      el: 6,
      dist: 4.6,
      y: 1.25
    }], [[8, 0.6], {
      az: -4,
      el: 4,
      dist: 4.8,
      y: 1.15
    }], [[8, 1], {
      az: -8,
      el: 4,
      dist: 4.6,
      y: 1.18
    }]],
    libre: [[[0, 0], [0, 0.85]]],
    golpes: [[3, 0.45], [7, 0.1]],
    zona: function (T, b) {
      if (b.entre(T, [1, 0.1], [5, 0.2]) || b.entre(T, [6, 0.05], [7, 0.4])) return ZONA_CONT;
      if (b.entre(T, [7, 0.4], [8, 0.0]) || b.entre(T, [8, 0.25], [8, 1.01])) return ZONA_TARJETA;
      return T < b.f(1, 0.1) ? [70, 420, 1010, 1330] : PS.ZONA;
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0;
      var a = PS.depie(T, {
          x: 0
        }),
        cara = boca(abre),
        musc = null,
        pesas = 'neutro',
        mira = 0.85;
      var n = repsEn(T, b);
      if (T < b.f(3, 0.45) || b.entre(T, [5, 0.6], [7, 0.06])) {
        // curl: el brazo sigue al contador (una repeticion por unidad)
        var k = PS.rep(n),
          cans = b.k(T, [1, 0.6], [3, 0.4]);
        var tiembla = cans > 0.5 ? 0.01 * Math.sin(T * 60) * cans : 0;
        if (b.entre(T, [5, 0.6], [7, 0.06])) {
          tiembla = 0.012 * Math.sin(T * 70);
        }
        PS.curl(a, k, 0, tiembla);
        pesas = {
          I: PS.ejeCurl(k),
          D: PS.ejeCurl(k)
        };
        musc = {
          biceps: cans > 0.35 ? 'rojo' : true,
          brillo: 0.35 * k
        };
        if (cans > 0.35 && !b.entre(T, [5, 0.6], [7, 0.06])) cara = {
          boca: abre > 0.07 ? 'habla' : 'dientes',
          abre: abre,
          cerrada: 'dientes',
          cejas: 'enojo'
        };
        if (b.entre(T, [5, 0.6], [7, 0.06])) {
          cara = {
            boca: abre > 0.07 ? 'habla' : 'ondulada',
            abre: abre,
            cerrada: 'ondulada',
            ojos: 'borracho'
          };
          musc = {
            biceps: 'rojo',
            brillo: 0.2
          };
        }
        mira = T < b.f(1, 0.2) ? 1 : 0.6;
      } else if (b.entre(T, [3, 0.45], [4, 0])) {
        // el fallo: la mancuerna se queda a medio camino, temblando, y no sube
        var kf = 0.42 + 0.05 * Math.sin(T * 9) - 0.25 * b.k(T, [3, 0.75], [3, 1]);
        PS.curl(a, kf, 0, 0.015 * Math.sin(T * 75));
        pesas = {
          I: PS.ejeCurl(kf),
          D: PS.ejeCurl(kf)
        };
        musc = {
          biceps: 'rojo',
          brillo: 0.3
        };
        cara = {
          boca: 'dientes',
          cejas: 'enojo',
          ojos: 'cerrados'
        };
        mira = 0;
      } else if (b.entre(T, [4, 0], [5, 0.6])) {
        // descansa: brazos abajo, respira, explica (hasta el "y sigues")
        a = PS.depie(T, {
          x: 0,
          gesto: b.k(T, [4, 0.1], [4, 0.3]) * (1 - b.k(T, [4, 0.85], [5, 0.05])) + b.k(T, [5, 0.05], [5, 0.15]) * (1 - b.k(T, [5, 0.45], [5, 0.57]))
        });
        musc = {
          biceps: true,
          brillo: 0.25
        };
      } else if (b.entre(T, [7, 0.06], [8, 0])) {
        // el peligro: suelta las mancuernas y se agarra el brazo
        var ag = b.k(T, [7, 0.08], [7, 0.3], Easing.easeInOutSine);
        a.manoD = E3.lerp3(a.manoD, [-0.2, 1.22, 0.16], ag);
        a.codoD = E3.lerp3(a.codoD, [0.4, -0.8, -0.4], ag);
        pesas = {
          I: 'neutro',
          D: ag > 0.2 ? null : 'neutro'
        };
        musc = {
          biceps: 'rojo',
          brillo: 0.15
        };
        cara = {
          boca: abre > 0.07 ? 'habla' : 'o',
          abre: abre,
          cerrada: 'o',
          ojos: 'grandes',
          cejas: 'triste'
        };
      } else {
        pesas = null;
        cara = boca(abre, 'sonrisa');
        cara.cejas = 'alzadas';
        PS.senalar(a, cam, b.k(T, [8, 0.1], [8, 0.3]) * (1 - b.k(T, [8, 0.72], [8, 0.9])), 1);
        mira = 1;
      }
      if (b.entre(T, [0, 0], [1, 0.1])) cara.cejas = 'alzadas';
      PS.mirarCamara(a, cam, mira);
      var fig = {
        quien: 'tor',
        pose: a,
        pesas: pesas,
        musc: musc,
        cara: cara,
        ropa: {
          short: 'verde'
        }
      };
      if (pesas) {
        fig.pesaTam = {
          I: 0.72,
          D: 0.72
        };
        fig.pesaColor = {
          I: 'verde',
          D: 'verde'
        };
      }
      var objetos = [];
      // la mancuerna que suelta en el peligro queda en el piso
      if (b.entre(T, [7, 0.2], [8, 0.05])) objetos.push({
        tipo: 'mancuerna',
        p: [0.42, 0.06, 0.25],
        eje: [1, 0, 0.3]
      });
      return {
        figuras: [fig],
        objetos: objetos
      };
    },
    lienzo: function (T, b, pr) {
      var r = [];
      if (b.entre(T, [2, 0.3], [4, 0.05]) || b.entre(T, [5, 0.62], [7, 0.5])) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
        key: "g",
        T: T,
        c: pr('cabeza'),
        v: 1
      }));
      if (b.entre(T, [1, 0.05], [2, 0.2])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "br"
      }, E3.brilla(T, pr, ['m:biceps:0', 'm:biceps:1'], b.k(T, [1, 0.05], [1, 0.3]), true, 50)));
      if (b.entre(T, [5, 0.62], [7, 0.05])) {
        // lineas de velocidad: las repeticiones van rapidisimo
        [0, 1].forEach(function (i) {
          r.push(/*#__PURE__*/React.createElement(V.Lineas, {
            key: 'l' + i,
            T: T,
            c: pr(i ? 'manoD' : 'manoI'),
            v: 1,
            dir: [0, 1],
            largo: 140
          }));
        });
      }
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [],
        n = Math.floor(repsEn(T, b) + 0.6);
      // el contador de repeticiones sobre la cabeza (hasta el peligro)
      if (T > b.f(1, 0.02) && T < b.f(7, 0.35)) {
        var c = pr('cabeza'),
          e = Easing.easeOutBack(clamp((T - b.f(1, 0.02)) / 0.4, 0, 1)) * (1 - b.k(T, [7, 0.15], [7, 0.35]));
        var rojo = n >= 24;
        r.push(/*#__PURE__*/React.createElement("svg", {
          key: "cont",
          width: 1080,
          height: 1920,
          style: {
            position: 'absolute',
            left: 0,
            top: 0,
            overflow: 'visible'
          }
        }, /*#__PURE__*/React.createElement("g", {
          transform: 'translate(' + c[0].toFixed(1) + ' ' + (c[1] - 150).toFixed(1) + ') scale(' + e.toFixed(3) + ')'
        }, /*#__PURE__*/React.createElement("rect", {
          x: -96,
          y: -58,
          width: 192,
          height: 104,
          rx: 26,
          fill: rojo ? C.RED : C.GRN,
          stroke: C.INK,
          strokeWidth: 6
        }), /*#__PURE__*/React.createElement("text", {
          x: 0,
          y: 28,
          textAnchor: "middle",
          fontFamily: "'Archivo Black', sans-serif",
          fontSize: n >= 1000 ? 54 : 64,
          fill: "#ffffff"
        }, n), /*#__PURE__*/React.createElement("text", {
          x: 0,
          y: -66,
          textAnchor: "middle",
          fontFamily: "'Barlow Semi Condensed', sans-serif",
          fontWeight: 800,
          fontSize: 30,
          fill: "#ffffff",
          stroke: C.INK,
          strokeWidth: 6,
          style: {
            paintOrder: 'stroke'
          },
          letterSpacing: 3
        }, "REPS"))));
      }
      var tit = 1 - b.k(T, [0, 0.85], [1, 0.12]);
      if (tit > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "tit",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: tit
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "LIVIANO *Y SIN PARAR*",
        y: 262,
        s: 1.1,
        cuando: b.f(0, 0.04)
      })));
      // las fibras: primero solo las chicas, despues tambien las grandes
      if (b.entre(T, [1, 0.12], [3, 0.1])) {
        var chicas = b.k(T, [1, 0.6], [1, 0.9]),
          grandes = b.k(T, [2, 0.5], [2, 0.8]),
          ardor = b.k(T, [2, 0.12], [2, 0.3]);
        r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
          key: "fib",
          T: T,
          cuando: b.f(1, 0.15),
          hasta: b.f(2, 0.97),
          y: 270,
          w: 820,
          h: 300
        }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
          x: 30,
          y: 58,
          text: "FIBRAS QUE TRABAJAN"
        }), [0, 1, 2, 3, 4].map(function (i) {
          var on = chicas > i / 5 + 0.05;
          return /*#__PURE__*/React.createElement("circle", {
            key: 'c' + i,
            cx: 90 + i * 70,
            cy: 170,
            r: 24,
            fill: on ? ardor > 0.5 ? C.RED : C.YEL : '#EFEBE4',
            stroke: C.INK,
            strokeWidth: 5
          });
        }), /*#__PURE__*/React.createElement("text", {
          x: 230,
          y: 250,
          textAnchor: "middle",
          fontFamily: "'Barlow Semi Condensed', sans-serif",
          fontWeight: 800,
          fontSize: 34,
          fill: C.INK
        }, "PEQUE\xD1AS"), [0, 1, 2].map(function (i) {
          var on = grandes > i / 3 + 0.05;
          return /*#__PURE__*/React.createElement("circle", {
            key: 'g' + i,
            cx: 520 + i * 110,
            cy: 160,
            r: 46,
            fill: on ? C.YEL : '#EFEBE4',
            stroke: C.INK,
            strokeWidth: 6
          });
        }), /*#__PURE__*/React.createElement("text", {
          x: 630,
          y: 250,
          textAnchor: "middle",
          fontFamily: "'Barlow Semi Condensed', sans-serif",
          fontWeight: 800,
          fontSize: 34,
          fill: C.INK
        }, "GRANDES")));
      }
      // el ardor: fuego en los biceps
      if (b.entre(T, [2, 0.12], [4, 0.05])) {
        [0, 1].forEach(function (i) {
          var c3 = pr('m:biceps:' + i),
            ef = Easing.easeOutBack(clamp((T - b.f(2, 0.12)) / 0.4, 0, 1)) * (1 - b.k(T, [3, 0.85], [4, 0.05]));
          r.push(/*#__PURE__*/React.createElement("div", {
            key: 'f' + i,
            style: {
              position: 'absolute',
              left: c3[0] - 45,
              top: c3[1] - 100 + M.life(T, 0.5, 6, i),
              transform: 'scale(' + (ef * (0.9 + 0.1 * Math.sin(T * 12 + i))).toFixed(3) + ')',
              transformOrigin: '50% 100%'
            }
          }, /*#__PURE__*/React.createElement(N.ICONOS.fuego, {
            s: 0.38
          })));
        });
      }
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "fallo",
        T: T,
        cuando: b.f(3, 0.45),
        hasta: b.f(3, 0.98),
        text: "FALLO",
        color: "rojo",
        px: 150,
        y: 470
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e1",
        T: T,
        cuando: b.f(4, 0.1),
        hasta: b.f(4, 0.5),
        autor: "Schoenfeld y col., 2017",
        detalle: "Metaan\xE1lisis \xB7 liviano vs. pesado al fallo"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Barras, {
        key: "b1",
        T: T,
        cuando: b.f(4, 0.52),
        hasta: b.f(5, 0.25),
        titulo: "M\xDASCULO",
        items: [{
          label: 'LIVIANO',
          v: 0.8,
          color: 'verde',
          valor: ''
        }, {
          label: 'PESADO',
          v: 0.82,
          color: 'rojo',
          valor: ''
        }]
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Barras, {
        key: "b2",
        T: T,
        cuando: b.f(6, 0.08),
        hasta: b.f(7, 0.02),
        titulo: "DESDE AQU\xCD",
        sombra: "rojo",
        items: [{
          label: 'MÚSCULO',
          v: 0.08,
          color: 'verde',
          valor: 'CASI NADA'
        }, {
          label: 'CANSANCIO',
          v: 0.95,
          color: 'rojo',
          valor: ''
        }]
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e2",
        T: T,
        cuando: b.f(7, 0.15),
        hasta: b.f(7, 0.7),
        etiqueta: "CASO REAL",
        sombra: "rojo",
        autor: "Yeo y col., 2017",
        detalle: "143 curls al fallo con peso liviano"
      }));
      if (b.entre(T, [7, 0.1], [8, 0])) A.sonido('sirena', b.f(7, 0.25));
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "rab",
        T: T,
        cuando: b.f(7, 0.76),
        hasta: b.f(7, 0.99),
        text: "RABDOMI\xD3LISIS",
        color: "rojo",
        px: 92,
        y: 470
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(8, 0.3),
        pregunta: "\xBFCU\xC1NTAS AGUANTAS?",
        a: {
          text: '30',
          color: 'amarillo'
        },
        b: {
          text: '100+',
          color: 'verde'
        }
      }));
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    sobre: function (T, b, pr) {
      if (!b.entre(T, [8, 0.6], [9, 0])) return null;
      var c = pr('manoD');
      return /*#__PURE__*/React.createElement("svg", {
        width: 1080,
        height: 1920,
        style: {
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement(PS.Toque, {
        T: T,
        cuando: b.f(8, 0.7),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUÁNTAS AGUANTAS?',
      vo: ''
    },
    cierreVo: '¿Quieres ver más videos similares? Sígueme para más contenido.'
  });
})(window);
