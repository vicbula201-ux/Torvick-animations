/* GENERADO por compilar.js desde que-es-peor.jsx — no editar a mano. */
/* ============================================================
   ¿QUE ES PEOR? — plano secuencia (PS) en el gimnasio, con dos Tors
   El del sofa no entrena pero se cuida en todo; el otro entrena fuerza pero come
   chatarra y fuma. Por increible que parezca, la ciencia dice que es peor no
   entrenar. Y el ojo: no es permiso para fumar.
   Evidencia:
   - Blair SN, Kampert JB, Kohl HW, y col. Influences of cardiorespiratory fitness and
     other precursors on cardiovascular disease and all-cause mortality in men and
     women. JAMA. 1996;276(3):205-210. 25.341 hombres y 7.080 mujeres: los que estaban
     en forma, aunque fumaran o tuvieran la presion o el colesterol altos, tuvieron
     menos muertes (ajustadas) que los que estaban fuera de forma sin esos factores.
     (Estudio observacional: asociacion, no prueba de causa.)
   - Momma H, Kawakami R, Honda T, Sawada SS. Muscle-strengthening activities are
     associated with lower risk and mortality in major non-communicable diseases: a
     systematic review and meta-analysis of cohort studies. Br J Sports Med.
     2022;56(13):755-763. Entrenar fuerza: de 10 a 17 % menos riesgo de muerte.
   - Jha P, Ramasundarahettige C, Landsman V, y col. 21st-century hazards of smoking
     and benefits of cessation in the United States. N Engl J Med. 2013;368:341-350.
     Fumar quita al menos diez anos de vida.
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
  var XA = -0.95,
    XB = 0.95; // el del sofa (A) y el que entrena (B)
  var ZONA_TARJETA = [70, 660, 1010, 1330];
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 5.4,
    vo: '¿Qué es peor? ¿No entrenar y tener buenos hábitos, o entrenar y tener malos hábitos?'
  }, {
    nombre: 'Respuesta',
    dur: 4.0,
    vo: 'Por increíble que parezca, la ciencia dice que es peor lo primero.'
  }, {
    nombre: 'Estudio',
    dur: 7.6,
    vo: 'Un estudio en 1996 con más de 30.000 personas demostró que aquellas personas que estaban en forma, aunque fumaran, morían menos que los sedentarios sin ningún mal hábito.'
  }, {
    nombre: 'Fuerza',
    dur: 4.8,
    vo: 'Y es que otro estudio en 2022 halló que entrenar fuerza se asocia con hasta un 17 % menos riesgo de morir.'
  }, {
    nombre: 'Ojo',
    dur: 4.6,
    vo: 'Y ojo, esto no significa que tienes permiso para fumar. Obviamente fumar te quita años de vida.'
  }, {
    nombre: 'Lo mejor',
    dur: 3.0,
    vo: 'Si lo que buscas es una buena longevidad, lo ideal es entrenar y dejar los malos hábitos.'
  }, {
    nombre: 'Debate final',
    dur: 3.6,
    vo: 'Y tú, ¿cuál de las dos personas eres tú? Te leo en los comentarios.'
  }];

  /* ---------------- poses ---------------- */
  function enX(p, x) {
    var o = Object.assign({}, p);
    ['cadera', 'manoI', 'manoD', 'pieI', 'pieD'].forEach(function (n) {
      if (p[n]) o[n] = [p[n][0] + x, p[n][1], p[n][2]];
    });
    return o;
  }
  // A: sentado en el sofa
  function sentado(T) {
    var r = 0.01 * Math.sin(T * 1.2);
    return enX({
      cadera: [0, 0.63, -0.02],
      tronco: [-10 + 2 * r, 0, 0],
      cabeza: [4, 0, 0],
      pieI: [-0.22, 0.115, 0.52],
      pieD: [0.22, 0.115, 0.52],
      manoI: [-0.3, 0.68, 0.22],
      manoD: [0.3, 0.68, 0.22],
      codoI: [0.3, 0, -1],
      codoD: [0.3, 0, -1]
    }, XA);
  }
  // curl con las dos mancuernas (k 0 abajo .. 1 arriba)
  function curl(T, x, k) {
    return PS.curl(PS.depie(T, {
      x: x
    }), k, x);
  }
  function flex(T, x, k) {
    var p = E3.poseFlex(k);
    return enX(Object.assign(p, {
      cadera: [0, 1.0, 0],
      pieI: [-0.2, 0.115, 0.02],
      pieD: [0.2, 0.115, 0.02]
    }), x);
  }
  // B se saca el cigarro de la boca (k 0 la mano abajo .. 1 en la boca) y lo tira (t 0..1)
  function tira(T, k, t) {
    var p = PS.depie(T, {
      x: XB
    });
    var boca = [XB + 0.02, 1.78, 0.2],
      afuera = [XB + 0.55, 1.5, 0.45];
    var m = k < 1 || t <= 0 ? E3.lerp3([XB + 0.33, 0.86, 0.06], boca, Easing.easeInOutSine(clamp(k, 0, 1))) : E3.lerp3(boca, afuera, Easing.easeOutCubic(clamp(t, 0, 1)));
    p.manoD = m;
    p.codoD = [0.6, -0.6, -0.4];
    return p;
  }

  // la boca de B (para el cigarro): centro de la cabeza + adelante y un poco abajo
  function bocaDe(p) {
    var J = TOR3D.esqueleto(p);
    var c = J.cabeza.clone().add(J.hd.clone().multiplyScalar(-0.085)).add(J.hf.clone().multiplyScalar(0.17));
    return {
      c: [c.x, c.y, c.z],
      giro: Math.atan2(-J.hf.z, J.hf.x) * 180 / Math.PI
    };
  }
  PS.video({
    id: 'que-es-peor',
    titulo: '¿Qué es peor? (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      peor: 'rojo',
      entrenar: 'verde',
      buenos: 'verde',
      malos: 'rojo',
      fumar: 'rojo',
      fumaran: 'rojo',
      forma: 'verde',
      menos: 'verde',
      fuerza: 'verde',
      sedentarios: 'rojo',
      primero: 'rojo',
      longevidad: 'verde'
    },
    camara: [[[0, 0], {
      az: 14,
      el: 2,
      dist: 3.8,
      y: 1.45,
      dx: XB,
      dz: 0
    }], [[0, 0.55], {
      az: 8,
      el: 4,
      dist: 6.6,
      y: 1.2,
      dx: 0,
      dz: 0
    }], [[1, 0.5], {
      az: -10,
      el: 5,
      dist: 6.4,
      y: 1.2,
      dx: -0.2,
      dz: 0
    }], [[2, 0.5], {
      az: 18,
      el: 6,
      dist: 6.6,
      y: 1.2,
      dx: 0,
      dz: 0
    }], [[3, 0.5], {
      az: 28,
      el: 4,
      dist: 5.4,
      y: 1.3,
      dx: XB * 0.6,
      dz: 0
    }], [[4, 0.5], {
      az: 34,
      el: 4,
      dist: 5.2,
      y: 1.35,
      dx: XB * 0.7,
      dz: 0.1
    }], [[5, 0.5], {
      az: 10,
      el: 4,
      dist: 6.6,
      y: 1.2,
      dx: 0,
      dz: 0
    }], [[6, 0.4], {
      az: 22,
      el: 4,
      dist: 5.0,
      y: 1.35,
      dx: XB * 0.6,
      dz: 0
    }], [[6, 1], {
      az: 24,
      el: 4,
      dist: 4.8,
      y: 1.35,
      dx: XB * 0.6,
      dz: 0
    }]],
    libre: [[[0, 0], [0, 0.3]]],
    golpes: [[1, 0.85], [4, 0.45], [6, 0.74]],
    zona: function (T, b) {
      if (b.entre(T, [1, 0.7], [5, 0.0]) || b.entre(T, [6, 0.25], [6, 1.01])) return ZONA_TARJETA;
      return [70, 480, 1010, 1330];
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0;
      // A: en el sofa; al final se levanta y entrena tambien
      var pa = sentado(T),
        caraA = {
          boca: 'sonrisa'
        },
        muscA = null,
        pesasA = null;
      if (b.entre(T, [1, 0.85], [5, 0.0])) caraA = {
        boca: 'triste',
        cejas: 'triste'
      };
      if (T >= b.f(5, 0.0)) {
        var sube = b.k(T, [5, 0.0], [5, 0.25], Easing.easeInOutSine);
        var kA = PS.rep(b.k(T, [5, 0.25], [7, 0]) * 3);
        pa = sube < 1 ? PS.mezclar(sentado(T), PS.depie(T, {
          x: XA
        }), sube) : curl(T, XA, kA);
        caraA = {
          boca: 'sonrisa'
        };
        muscA = sube >= 1 ? {
          biceps: true,
          brillo: 0.3
        } : null;
        if (sube >= 1) pesasA = PS.ejeCurl(kA);
      }
      // B: entrena (curl), flexiona, tira el cigarro, entrena y le habla a la camara
      var pb,
        caraB = PS.boca(abre, 'sonrisa'),
        muscB = {
          biceps: true,
          brillo: 0.25
        },
        pesasB = null;
      var u = PS.rep(T * 0.6);
      if (T < b.f(3, 0.28)) {
        pb = curl(T, XB, u);
        pesasB = PS.ejeCurl(u);
      } else if (T < b.f(4, 0.1)) {
        pb = flex(T, XB, b.k(T, [3, 0.28], [3, 0.48], Easing.easeOutBack));
        muscB = {
          biceps: true,
          pecho: true,
          abdomen: true,
          brillo: 0.5
        };
      } else if (T < b.f(5, 0.05)) {
        pb = tira(T, b.k(T, [4, 0.12], [4, 0.3]), b.k(T, [4, 0.36], [4, 0.5]));
        muscB = null;
        caraB.cejas = 'enojo';
      } else {
        var u2 = PS.rep(b.k(T, [5, 0.05], [7, 0]) * 3.4);
        pb = curl(T, XB, u2);
        pesasB = PS.ejeCurl(u2);
      }
      if (T > b.f(6, 0.4)) {
        // deja las pesas y senala a la camara
        pb = PS.depie(T, {
          x: XB,
          gesto: 0
        });
        pesasB = null;
        muscB = null;
        PS.senalar(pb, cam, b.k(T, [6, 0.55], [6, 0.72]) * (1 - b.k(T, [6, 0.88], [6, 1])), 1);
      }
      if (b.entre(T, [1, 0.1], [2, 0.0])) {
        caraB = PS.boca(abre, 'o');
        caraB.ojos = 'grandes';
      }
      PS.mirarCamara(pb, cam, b.entre(T, [3, 0.4], [4, 0.0]) || T > b.f(5, 0.6) || T < b.f(0, 0.4) ? 1 : 0.6);
      PS.mirarCamara(pa, cam, 0.4);
      var objs = [{
        tipo: 'sofa',
        p: [XA, 0, -0.12]
      }];
      // el cigarro: en la boca hasta que lo saca; vuela y cae al piso
      var conCig = T < b.f(4, 0.3),
        vuela = b.entre(T, [4, 0.3], [4, 0.75]);
      if (conCig) {
        var bc = bocaDe(pb);
        objs.push({
          tipo: 'cigarro',
          id: 'cig',
          p: bc.c,
          giro: bc.giro,
          ladea: -14
        });
      } else if (vuela) {
        var w = b.k(T, [4, 0.36], [4, 0.75]),
          m = pb.manoD;
        var c0 = w <= 0 ? m : [m[0] + 0.9 * w, m[1] + 0.5 * Math.sin(Math.PI * w) - 1.4 * w * w, m[2] + 0.5 * w];
        objs.push({
          tipo: 'cigarro',
          id: 'cig',
          p: [c0[0], Math.max(0.02, c0[1]), c0[2]],
          giro: 720 * w,
          ladea: 300 * w
        });
      }
      return {
        figuras: [{
          quien: 'tor',
          pose: pa,
          cara: caraA,
          musc: muscA,
          pesas: pesasA,
          ropa: {
            camiseta: 'gris',
            short: 'gris'
          },
          panza: 0.45
        }, {
          quien: 'tor',
          pose: pb,
          cara: caraB,
          musc: muscB,
          pesas: pesasB
        }],
        objetos: objs,
        escenario: 'gym'
      };
    },
    lienzo: function (T, b, pr) {
      var r = [];
      // el humo del cigarro
      if (T < b.f(4, 0.3)) {
        var cb = pr('cabeza', 1);
        r.push(/*#__PURE__*/React.createElement(V.Humo, {
          key: "humo",
          T: T,
          c: [cb[0] + 60, cb[1] + 10],
          v: 0.7,
          alto: 180
        }));
      }
      if (b.entre(T, [3, 0.32], [4, 0.0])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "br"
      }, E3.brilla(T, function (q) {
        return pr(q, 1);
      }, ['m:biceps:0', 'm:biceps:1'], 0.9, true, 70)));
      if (b.entre(T, [5, 0.58], [6, 0.4])) r.push(/*#__PURE__*/React.createElement(V.Confeti, {
        key: "cf",
        T: T,
        desde: b.f(5, 0.6),
        v: 1 - b.k(T, [6, 0.2], [6, 0.4])
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [],
        ca = pr('cabeza', 0),
        cb = pr('cabeza', 1);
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
        text: "\xBFQU\xC9 ES *PEOR*?",
        y: 300,
        s: 1.15,
        cuando: b.f(0, 0.04)
      })));
      // las etiquetas de cada uno (encima de la cabeza) hasta el estudio
      var et = 1 - b.k(T, [1, 0.7], [1, 0.9]);
      if (et > 0.01) {
        var chapa = function (key, c, cuando, txt, color, iconos) {
          var e = Easing.easeOutBack(clamp((T - cuando) / 0.45, 0, 1)) * et;
          if (e <= 0) return null;
          return /*#__PURE__*/React.createElement("div", {
            key: key,
            style: {
              position: 'absolute',
              left: c[0] - 160,
              top: c[1] - 300 + M_life(T),
              width: 320,
              transform: 'scale(' + e.toFixed(3) + ')',
              transformOrigin: '50% 100%'
            }
          }, /*#__PURE__*/React.createElement("div", {
            style: {
              display: 'flex',
              justifyContent: 'center',
              gap: 6,
              marginBottom: 6
            }
          }, iconos), /*#__PURE__*/React.createElement("div", {
            style: {
              margin: '0 auto',
              width: 'fit-content',
              background: color,
              color: color === C.YEL ? C.INK : '#ffffff',
              fontFamily: FUENTE,
              fontWeight: 800,
              fontSize: 34,
              letterSpacing: 1,
              padding: '6px 18px',
              borderRadius: 30,
              border: '5px solid ' + C.INK
            }
          }, txt));
        };
        r.push(chapa('ca', ca, b.f(0, 0.2), 'NO ENTRENA', C.YEL, [/*#__PURE__*/React.createElement(N.COMIDA.manzana, {
          key: "m",
          s: 0.42
        }), /*#__PURE__*/React.createElement(N.COMIDA.brocoli, {
          key: "b",
          s: 0.42
        })]));
        r.push(chapa('cb', cb, b.f(0, 0.56), 'ENTRENA', C.GRN, [/*#__PURE__*/React.createElement(N.COMIDA.hamburguesa, {
          key: "h",
          s: 0.42
        }), /*#__PURE__*/React.createElement(N.ICONOS.cajetilla, {
          key: "c",
          s: 0.42
        })]));
      }
      // la respuesta: X sobre el del sofa
      r.push(/*#__PURE__*/React.createElement(A.Mal, {
        key: "x1",
        T: T,
        x: Math.max(60, ca[0] - 110),
        y: ca[1] - 40,
        cuando: b.f(1, 0.85),
        hasta: b.f(2, 0.05),
        s: 0.55
      }));
      if (b.entre(T, [1, 0.66], [2, 0.03])) r.push(/*#__PURE__*/React.createElement(E3.Rot, {
        key: "peor",
        T: T,
        text: "*PEOR*: NO ENTRENAR",
        y: 300,
        s: 1.05,
        cuando: b.f(1, 0.68),
        tono: "rojo"
      }));
      // el estudio y lo que encontro
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e1",
        T: T,
        cuando: b.f(2, 0.04),
        hasta: b.f(2, 0.46),
        autor: "Blair y col., 1996",
        detalle: "32.000 personas, seguidas por a\xF1os"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
        key: "mur",
        T: T,
        cuando: b.f(2, 0.48),
        hasta: b.f(2, 0.98),
        y: 270,
        w: 840,
        h: 300,
        sombra: "verde"
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 30,
        y: 58,
        text: "MURIERON MENOS"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: 70,
        cy: 140,
        r: 30,
        fill: C.GRN,
        stroke: C.INK,
        strokeWidth: 5
      }), /*#__PURE__*/React.createElement("path", {
        d: "M 56 140 l 10 10 l 20 -22",
        stroke: "#ffffff",
        strokeWidth: 8,
        fill: "none",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }), /*#__PURE__*/React.createElement("text", {
        x: 120,
        y: 154,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 44,
        fill: C.INK
      }, "EN FORMA, AUNQUE FUMARAN"), /*#__PURE__*/React.createElement("circle", {
        cx: 70,
        cy: 240,
        r: 30,
        fill: C.RED,
        stroke: C.INK,
        strokeWidth: 5
      }), /*#__PURE__*/React.createElement("path", {
        d: "M 58 228 l 24 24 M 82 228 l -24 24",
        stroke: "#ffffff",
        strokeWidth: 8,
        strokeLinecap: "round"
      }), /*#__PURE__*/React.createElement("text", {
        x: 120,
        y: 254,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 44,
        fill: C.INK
      }, "SEDENTARIOS SIN VICIOS")));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e2",
        T: T,
        cuando: b.f(3, 0.06),
        hasta: b.f(3, 0.97),
        autor: "Momma y col., 2022",
        detalle: "Fuerza: de 10 a 17 % menos riesgo de morir",
        sombra: "verde"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e3",
        T: T,
        cuando: b.f(4, 0.06),
        hasta: b.f(4, 0.97),
        autor: "Jha y col., 2013",
        detalle: "Fumar: unos 10 a\xF1os menos de vida",
        sombra: "rojo"
      }));
      if (b.entre(T, [4, 0.5], [5, 0.0])) {
        var ep = Easing.easeOutBack(clamp((T - b.f(4, 0.52)) / 0.45, 0, 1)) * (1 - b.k(T, [4, 0.92], [5, 0]));
        r.push(/*#__PURE__*/React.createElement("div", {
          key: "pul",
          style: {
            position: 'absolute',
            left: 90,
            top: 760,
            transform: 'scale(' + ep.toFixed(3) + ')',
            transformOrigin: '50% 50%'
          }
        }, /*#__PURE__*/React.createElement(N.ICONOS.pulmones, {
          s: 0.9,
          humo: 1,
          color: C.RED
        })));
        r.push(/*#__PURE__*/React.createElement(A.Mal, {
          key: "x2",
          T: T,
          x: 150,
          y: 800,
          cuando: b.f(4, 0.6),
          s: 0.5
        }));
      }
      if (b.entre(T, [5, 0.4], [6, 0.05])) r.push(/*#__PURE__*/React.createElement(E3.Rot, {
        key: "mej",
        T: T,
        text: "*ENTRENA* Y DEJA LOS VICIOS",
        y: 300,
        s: 1.0,
        cuando: b.f(5, 0.42),
        tono: "verde"
      }));
      r.push(/*#__PURE__*/React.createElement(A.Bien, {
        key: "v1",
        T: T,
        x: 460,
        y: 560,
        cuando: b.f(5, 0.58),
        hasta: b.f(6, 0.2),
        s: 0.7
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(6, 0.28),
        pregunta: "\xBFCU\xC1L DE LOS DOS ERES?",
        a: {
          text: 'EL DEL SOFÁ',
          color: 'amarillo'
        },
        b: {
          text: 'EL DEL CIGARRO',
          color: 'rojo'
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
      if (!b.entre(T, [6, 0.6], [7, 0])) return null;
      var c = pr('manoD', 1);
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
        cuando: b.f(6, 0.72),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUÁL DE LOS DOS ERES?',
      vo: ''
    },
    cierreVo: '¿Quieres ver más videos similares? Sígueme para más contenido.'
  });
  function M_life(T) {
    return global.M.life(T, 3, 6);
  }
})(window);
