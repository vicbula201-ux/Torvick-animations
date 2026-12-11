/* GENERADO por compilar.js desde ironman.jsx — no editar a mano. */
/* ============================================================
   COMO PREPARARTE PARA UN IRONMAN — plano secuencia (PS) en el gimnasio
   Tres Tors entrenan a la vez el triatlon: uno nada en una piscina contracorriente,
   otro pedalea y otro corre en la caminadora. Las distancias (3,8 km, 180 km y la
   maraton, en menos de 17 horas), los 76 largos, las calorias, la base, las carreras
   mas cortas antes, las semanas mas duras y entrenar el estomago.
   Evidencia:
   - Kimber NE, Ross JJ, Mason SL, Speedy DB. Energy balance during an ironman triathlon
     in male and female triathletes. Int J Sport Nutr Exerc Metab. 2002;12(1):47-62.
     Gasto: unas 10.000 kcal los hombres (unas 8.500 las mujeres).
   - Jeukendrup AE. Training the gut for athletes. Sports Med. 2017;47(Suppl 1):101-110.
     El intestino se adapta: practicar comer y tomar durante el entreno mejora lo que
     se tolera y se absorbe en carrera.
   - Distancias y tiempo limite: los del reglamento de IRONMAN (3,8 + 180,2 + 42,2 km,
     17 horas). Victor dice "nadar 8 kilometros" en la linea de los largos (son 3,8 km:
     76 largos de 50 m); la tarjeta dice 3,8 km. Las horas por semana (10 a 15 en los picos) son las de los planes
     habituales para un primer Ironman, no un estudio.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var V = global.V,
    E3 = global.E3,
    PS = global.PS,
    P = global.P,
    N = global.N,
    TOR3D = global.TOR3D;
  var Easing = global.Easing,
    clamp = global.clamp;
  var A = global.REELS.ayudas;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var XN = -1.8,
    ZN = -0.55; // el que nada (piscina)
  var XB = 0,
    ZB = 0.35; // el de la bici (el que habla)
  var XC = 1.8,
    ZC = -0.3; // el que corre (caminadora)
  var CAD = 1.3;
  var ZONA_TARJETA = [70, 660, 1010, 1330];
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 3.8,
    vo: 'Si estás loco y algún día quieres hacer un Ironman, mira este video.'
  }, {
    nombre: 'Distancias',
    dur: 7.0,
    vo: 'Son 3,8 kilómetros nadando, 180 kilómetros en bicicleta y una maratón completa, es decir, 42 kilómetros. Todo de seguido, en menos de 17 horas.'
  }, {
    nombre: 'Piscina',
    dur: 3.6,
    vo: 'Nadar 8 kilómetros representa 76 largos de una piscina olímpica.'
  }, {
    nombre: 'Calorías',
    dur: 4.4,
    vo: 'Y haciendo solo eso gastarías alrededor de unas 10.000 calorías: lo que comes en 4 o 5 días.'
  }, {
    nombre: 'Base',
    dur: 5.0,
    vo: 'Para llegar necesitas meses de entrenamiento: nadar, pedalear y correr varias veces por semana.'
  }, {
    nombre: 'Carreras',
    dur: 4.4,
    vo: 'Antes, haz carreras más cortas: un sprint, un olímpico y un medio Ironman.'
  }, {
    nombre: 'Semanas duras',
    dur: 4.8,
    vo: 'En las semanas más duras, los planes llegan de hasta 10 a 15 horas de entrenamiento.'
  }, {
    nombre: 'Estómago',
    dur: 6.0,
    vo: 'No solamente hay que entrenar el cuerpo. También hay que entrenar el estómago. Practica comer y tomar mientras pedaleas, o si no, el día de la carrera tu cuerpo te va a fallar.'
  }, {
    nombre: 'Debate final',
    dur: 3.8,
    vo: '¿Y tú? ¿Estás tan loco para ser algún Ironman? Te leo en los comentarios.'
  }];

  /* ---------------- poses ---------------- */
  // crol en el lugar (la piscina contracorriente): fase en brazadas
  function nadar(fase) {
    var a = fase * Math.PI * 2,
      x = XN,
      y = 0.36,
      z = ZN;
    var p = {
      cadera: [x, y, z],
      tronco: [90, 0, 0],
      cabeza: [0, 34 * Math.sin(a), 0],
      hombros: {
        sube: 0.4
      },
      _libre: true
    };
    [-1, 1].forEach(function (s, i) {
      var L = s < 0 ? 'I' : 'D',
        th = -a + (i ? Math.PI : 0),
        hx = x + s * 0.24,
        hy = y + 0.06,
        hz = z + 0.56;
      p['mano' + L] = [hx + s * 0.04, hy + 0.66 * Math.sin(th), hz + 0.66 * Math.cos(th)];
      p['codo' + L] = [0.5, 0.6, -0.2];
      p['pie' + L] = [x + s * 0.1, y + 0.05 + 0.07 * Math.sin(4 * a + i * Math.PI), z - 0.96];
      p['rodilla' + L] = [0, -1, 0];
    });
    p.pies = [80, 80];
    return p;
  }
  function pedalear(T, extra) {
    return Object.assign(TOR3D.bici(T * 260, XB, ZB), extra || {});
  }
  function correr(T, cans) {
    return TOR3D.correr(T * CAD, {
      x: XC,
      z: ZC,
      suelo: TOR3D.CINTA_SUELO,
      cansancio: cans || 0
    });
  }
  PS.video({
    id: 'ironman',
    titulo: 'Cómo prepararte para un Ironman (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      ironman: 'amarillo',
      loco: 'rojo',
      nadando: 'amarillo',
      bici: 'amarillo',
      maratón: 'amarillo',
      '17': 'rojo',
      largos: 'amarillo',
      calorías: 'rojo',
      base: 'verde',
      cortas: 'verde',
      sprint: 'amarillo',
      olímpico: 'amarillo',
      duras: 'rojo',
      estómago: 'amarillo',
      fallar: 'rojo'
    },
    camara: [[[0, 0], {
      az: 18,
      el: 4,
      dist: 3.8,
      y: 1.35,
      dx: XB,
      dz: ZB
    }], [[0, 0.85], {
      az: 34,
      el: 10,
      dist: 7.6,
      y: 1.0,
      dx: 0,
      dz: 0
    }], [[1, 0.5], {
      az: 40,
      el: 12,
      dist: 7.8,
      y: 1.0,
      dx: 0,
      dz: 0
    }], [[2, 0.45], {
      az: -36,
      el: 16,
      dist: 4.6,
      y: 0.6,
      dx: XN,
      dz: ZN + 0.3
    }], [[3, 0.5], {
      az: 14,
      el: 6,
      dist: 4.4,
      y: 1.2,
      dx: XB,
      dz: ZB
    }], [[4, 0.5], {
      az: 36,
      el: 12,
      dist: 7.8,
      y: 1.0,
      dx: 0,
      dz: 0
    }], [[5, 0.5], {
      az: 50,
      el: 6,
      dist: 4.6,
      y: 1.25,
      dx: XC,
      dz: ZC
    }], [[6, 0.5], {
      az: 28,
      el: 12,
      dist: 7.8,
      y: 1.0,
      dx: 0,
      dz: 0
    }], [[7, 0.5], {
      az: 30,
      el: 6,
      dist: 4.2,
      y: 1.25,
      dx: XB,
      dz: ZB
    }], [[8, 0.4], {
      az: 20,
      el: 6,
      dist: 4.6,
      y: 1.2,
      dx: XB,
      dz: ZB
    }], [[8, 1], {
      az: 22,
      el: 6,
      dist: 4.4,
      y: 1.2,
      dx: XB,
      dz: ZB
    }]],
    libre: [[[0, 0], [0, 0.55]]],
    golpes: [[8, 0.74]],
    zona: function (T, b) {
      if (b.entre(T, [1, 0.0], [8, 0.0]) || b.entre(T, [8, 0.25], [8, 1.01])) return ZONA_TARJETA;
      return [70, 420, 1010, 1330];
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0;
      var duro = b.k(T, [6, 0.1], [6, 0.4]) * (1 - b.k(T, [7, 0.0], [7, 0.2]));
      // el que habla: en la bici (al final se para y senala)
      var pb = pedalear(T),
        caraB = PS.boca(abre, 'sonrisa');
      if (T < b.f(1, 0)) {
        caraB.ojos = 'grandes';
        caraB.cejas = 'alzadas';
      }
      if (duro > 0.3) {
        caraB = PS.boca(abre, 'dientes');
        caraB.cejas = 'triste';
      }
      if (b.entre(T, [7, 0.4], [7, 0.86])) {
        pb.manoD = [XB + 0.12, 1.62, ZB + 0.38];
        pb.codoD = [0.6, -0.6, -0.3];
      } // come pedaleando
      if (T > b.f(8, 0.3)) PS.senalar(pb, cam, b.k(T, [8, 0.5], [8, 0.68]) * (1 - b.k(T, [8, 0.88], [8, 1])), 1);
      PS.mirarCamara(pb, cam, T < b.f(1, 0.2) || T > b.f(8, 0) || b.entre(T, [3, 0], [4, 0]) ? 0.9 : 0.4);
      // el que nada y el que corre
      var pn = nadar(T * 0.75),
        pc = correr(T, 0.1 + 0.5 * duro);
      var caraN = {
          boca: 'o',
          ojos: 'cerrados'
        },
        caraC = duro > 0.3 ? {
          boca: 'abierta',
          cejas: 'triste'
        } : {
          boca: 'sonrisa'
        };
      var musc = {
        cuadriceps: true,
        gemelos: true,
        brillo: 0.2
      };
      var avance = CAD * 4 * 0.27 * T;
      // a quien encuadra la camara en cada escena (los otros siguen ahi, pero no cuentan para el encuadre)
      var foco = T < b.f(1, 0) || b.entre(T, [3, 0], [4, 0]) || b.entre(T, [7, 0], [9, 0]) ? 'B' : b.entre(T, [2, 0], [3, 0]) ? 'N' : b.entre(T, [5, 0], [6, 0]) ? 'C' : 'todos';
      var en = function (q) {
        return foco === 'todos' || foco === q;
      };
      return {
        figuras: [{
          quien: 'tor',
          pose: pb,
          cara: caraB,
          musc: musc,
          encuadre: en('B')
        }, {
          quien: 'tor',
          pose: pn,
          cara: caraN,
          musc: {
            dorsal: true,
            deltoides: true,
            brillo: 0.2
          },
          encuadre: en('N')
        }, {
          quien: 'tor',
          pose: pc,
          cara: caraC,
          musc: musc,
          encuadre: en('C')
        }],
        objetos: [{
          tipo: 'bici',
          p: [XB, 0, ZB],
          pedal: T * 260
        }, {
          tipo: 'piscina',
          p: [XN, 0, ZN + 0.2],
          T: T
        }, {
          tipo: 'cinta',
          p: [XC, 0, ZC - 0.02],
          avance: avance
        }],
        encuadreExtra: foco === 'todos' ? [[XN, 0.4, ZN - 1.3, 0.1], [XN, 0.4, ZN + 1.8, 0.1], [XC, 1.3, ZC + 1.0, 0.1]] : foco === 'N' ? [[XN, 0.45, ZN + 1.4, 0.1], [XN, 0.45, ZN - 1.1, 0.1]] : [],
        escenario: 'gym'
      };
    },
    lienzo: function (T, b, pr) {
      var r = [];
      var duro = b.k(T, [6, 0.1], [6, 0.4]) * (1 - b.k(T, [7, 0.0], [7, 0.2]));
      if (duro > 0.2) {
        r.push(/*#__PURE__*/React.createElement(V.Gotas, {
          key: "g1",
          T: T,
          c: pr('cabeza', 0),
          v: duro
        }));
        r.push(/*#__PURE__*/React.createElement(V.Gotas, {
          key: "g3",
          T: T,
          c: pr('cabeza', 2),
          v: duro
        }));
      }
      // salpicaduras del que nada
      var cn = pr([XN, 0.42, ZN + 0.9]);
      r.push(/*#__PURE__*/React.createElement("g", {
        key: "spl",
        opacity: 0.85
      }, [0, 1, 2].map(function (i) {
        var u = (T * 1.5 + i / 3) % 1;
        return /*#__PURE__*/React.createElement("circle", {
          key: i,
          cx: cn[0] + 40 * Math.sin(i * 2.3 + T * 3),
          cy: cn[1] - 30 * u,
          r: 8 + 16 * u,
          fill: "#ffffff",
          stroke: C.INK,
          strokeWidth: 3,
          opacity: 1 - u
        });
      })));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [],
        cn = pr('cabeza', 1),
        cb = pr('cabeza', 0),
        cc = pr('cabeza', 2);
      var tit = 1 - b.k(T, [0, 0.85], [1, 0.05]);
      if (tit > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "tit",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: tit
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "\xBFUN *IRONMAN*?",
        y: 300,
        s: 1.15,
        cuando: b.f(0, 0.05)
      })));
      // las tres distancias, encima de cada uno
      var et = 1 - b.k(T, [1, 0.92], [2, 0.05]);
      if (et > 0.01 && T > b.f(1, 0.0)) {
        var chapa = function (key, c, cuando, txt, color) {
          var e = Easing.easeOutBack(clamp((T - cuando) / 0.45, 0, 1)) * et;
          if (e <= 0) return null;
          return /*#__PURE__*/React.createElement("div", {
            key: key,
            style: {
              position: 'absolute',
              left: c[0] - 150,
              top: c[1] - 170,
              width: 300,
              display: 'flex',
              justifyContent: 'center',
              transform: 'scale(' + e.toFixed(3) + ')',
              transformOrigin: '50% 100%'
            }
          }, /*#__PURE__*/React.createElement("div", {
            style: {
              background: color,
              color: color === C.YEL ? C.INK : '#ffffff',
              fontFamily: FUENTE,
              fontWeight: 800,
              fontSize: 40,
              padding: '6px 18px',
              borderRadius: 30,
              border: '5px solid ' + C.INK,
              whiteSpace: 'nowrap'
            }
          }, txt));
        };
        r.push(chapa('d1', cn, b.f(1, 0.06), '3,8 KM', C.YEL));
        r.push(chapa('d2', cb, b.f(1, 0.22), '180 KM', C.YEL));
        r.push(chapa('d3', cc, b.f(1, 0.47), '42,2 KM', C.YEL));
      }
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "h17",
        T: T,
        cuando: b.f(1, 0.84),
        hasta: b.f(1, 0.98),
        text: "< 17 HORAS",
        px: 110,
        y: 470,
        color: "rojo"
      }));
      // los largos de la piscina
      var largos = Math.round(76 * b.k(T, [2, 0.2], [2, 0.6], Easing.easeInOutSine));
      if (b.entre(T, [2, 0.0], [3, 0.1])) r.push(/*#__PURE__*/React.createElement(PS.Pastilla, {
        key: "lar",
        T: T,
        cuando: b.f(2, 0.04),
        hasta: b.f(3, 0.0),
        label: "LARGOS",
        valor: largos,
        color: largos >= 76 ? 'verde' : 'amarillo',
        pulso: b.f(2, 0.6)
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "pis",
        T: T,
        cuando: b.f(2, 0.06),
        hasta: b.f(2, 0.97),
        n: "76",
        titulo: "LARGOS",
        sub: "3,8 KM EN PISCINA OL\xCDMPICA (50 M)"
      }));
      // las calorias: el estudio y la comida de 4 o 5 dias
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e1",
        T: T,
        cuando: b.f(3, 0.04),
        hasta: b.f(3, 0.97),
        autor: "Kimber y col., 2002",
        detalle: "Un Ironman entero: unas 10.000 kcal",
        sombra: "rojo"
      }));
      if (b.entre(T, [3, 0.55], [4, 0.05])) {
        var platos = [N.COMIDA.pizza, N.COMIDA.pollo, N.COMIDA.arroz, N.COMIDA.hamburguesa, N.COMIDA.pasta || N.COMIDA.papa];
        platos.forEach(function (Pl, i) {
          var e = Easing.easeOutBack(clamp((T - b.f(3, 0.6 + i * 0.08)) / 0.4, 0, 1)) * (1 - b.k(T, [3, 0.95], [4, 0.05]));
          if (e > 0) r.push(/*#__PURE__*/React.createElement("div", {
            key: 'pl' + i,
            style: {
              position: 'absolute',
              left: 60 + i * 196,
              top: 1180,
              transform: 'scale(' + e.toFixed(3) + ')'
            }
          }, /*#__PURE__*/React.createElement(Pl, {
            s: 0.62
          }), /*#__PURE__*/React.createElement("div", {
            style: {
              textAlign: 'center',
              fontFamily: FUENTE,
              fontWeight: 800,
              fontSize: 30,
              color: '#ffffff',
              textShadow: '0 0 6px #14110F, 0 0 3px #14110F'
            }
          }, 'DÍA ' + (i + 1))));
        });
      }
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "base",
        T: T,
        cuando: b.f(4, 0.04),
        hasta: b.f(4, 0.97),
        n: "1",
        titulo: "MESES DE BASE",
        sub: "NADAR, PEDALEAR Y CORRER"
      }));
      // la escalera de carreras
      if (b.entre(T, [5, 0.0], [6, 0.05])) {
        var filas = [['SPRINT', '0,75 · 20 · 5'], ['OLÍMPICO', '1,5 · 40 · 10'], ['MEDIO IRONMAN', '1,9 · 90 · 21'], ['IRONMAN', '3,8 · 180 · 42']];
        r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
          key: "car",
          T: T,
          cuando: b.f(5, 0.04),
          hasta: b.f(5, 0.97),
          y: 270,
          w: 840,
          h: 380,
          sombra: "verde"
        }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
          x: 30,
          y: 58,
          text: "2 \xB7 ANTES, CARRERAS M\xC1S CORTAS (KM)"
        }), filas.map(function (f, i) {
          var on = T > b.f(5, [0.4, 0.55, 0.76, 0.9][i]),
            y = 96 + i * 68,
            ult = i === 3;
          return /*#__PURE__*/React.createElement("g", {
            key: i,
            opacity: on ? 1 : 0.3
          }, /*#__PURE__*/React.createElement("rect", {
            x: 30,
            y: y,
            width: 780,
            height: 56,
            rx: 28,
            fill: ult ? C.YEL : on ? '#EFEBE4' : '#ffffff',
            stroke: C.INK,
            strokeWidth: 4
          }), /*#__PURE__*/React.createElement("text", {
            x: 56,
            y: y + 40,
            fontFamily: FUENTE,
            fontWeight: 800,
            fontSize: 36,
            fill: C.INK
          }, f[0]), /*#__PURE__*/React.createElement("text", {
            x: 790,
            y: y + 40,
            textAnchor: "end",
            fontFamily: FUENTE,
            fontWeight: 600,
            fontSize: 34,
            fill: C.INK
          }, f[1]));
        })));
      }
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "h15",
        T: T,
        cuando: b.f(6, 0.44),
        hasta: b.f(6, 0.97),
        text: "10-15 H",
        px: 130,
        y: 430,
        color: "rojo"
      }));
      if (b.entre(T, [6, 0.45], [7, 0.0])) r.push(/*#__PURE__*/React.createElement("div", {
        key: "sem",
        style: {
          position: 'absolute',
          left: 0,
          right: 0,
          top: 470,
          textAlign: 'center',
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 46,
          color: '#ffffff',
          textShadow: '0 0 8px #14110F, 0 0 4px #14110F',
          opacity: b.k(T, [6, 0.5], [6, 0.62])
        }
      }, "POR SEMANA, EN LAS M\xC1S DURAS"));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "est",
        T: T,
        cuando: b.f(7, 0.16),
        hasta: b.f(7, 0.62),
        n: "3",
        titulo: "ENTRENA EL EST\xD3MAGO",
        sub: "COME Y TOMA MIENTRAS PEDALEAS"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e2",
        T: T,
        cuando: b.f(7, 0.64),
        hasta: b.f(7, 0.98),
        autor: "Jeukendrup, 2017",
        detalle: "El intestino tambi\xE9n se entrena",
        sombra: "verde"
      }));
      if (b.entre(T, [7, 0.38], [7, 0.9])) {
        var ce = pr('manoD', 0),
          ee = Easing.easeOutBack(clamp((T - b.f(7, 0.4)) / 0.4, 0, 1)) * (1 - b.k(T, [7, 0.8], [7, 0.9]));
        r.push(/*#__PURE__*/React.createElement("div", {
          key: "ban",
          style: {
            position: 'absolute',
            left: ce[0] - 50,
            top: ce[1] - 110,
            transform: 'scale(' + ee.toFixed(3) + ') rotate(-20deg)'
          }
        }, /*#__PURE__*/React.createElement(N.COMIDA.banana, {
          s: 0.45
        })));
      }
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(8, 0.28),
        pregunta: "\xBFTE LE MEDIR\xCDAS?",
        a: {
          text: 'NI LOCO',
          color: 'amarillo'
        },
        b: {
          text: '¡CLARO!',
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
      var c = pr('manoD', 0);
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
        cuando: b.f(8, 0.72),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿TE LE MEDIRÍAS?',
      vo: ''
    },
    cierreVo: '¿Quieres ver más videos similares? Sígueme para más contenido.'
  });
})(window);
