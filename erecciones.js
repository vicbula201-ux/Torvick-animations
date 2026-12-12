/* GENERADO por compilar.js desde erecciones.jsx — no editar a mano. */
/* ============================================================
   ¿POR QUÉ AMANECEMOS ASÍ? — la erección de la mañana (plano secuencia, PT.concepto)
   Pedido del autor (diciembre de 2026): Tor acostado en su cuarto, con la erección
   debajo de la sábana, explica por qué los hombres amanecemos erectos. Nada explícito
   (TikTok e Instagram castigan lo sexual aunque sea animado): solo la "carpa" en la manta,
   que Tor tapa con la almohada en cuanto se da cuenta; lo demás es la explicación.
   Los datos y sus estudios:
   - En la fase REM las neuronas noradrenérgicas del locus coeruleus dejan de disparar; la
     hipótesis más aceptada es que eso suelta el "freno" de la erección (Bancroft, 2005;
     la causa no está demostrada del todo, por eso se dice "la explicación más aceptada").
   - Las fases REM se alargan hacia el final de la noche (fisiología del sueño), por eso es
     común despertar en una.
   - Pasa varias veces por noche, y la frecuencia y la duración bajan con la edad
     (Schiavi y Schreiner-Engel, 1988: 40 hombres sanos de 23 a 73 años, J Gerontol).
   - Es señal de que los vasos y los nervios funcionan: la prueba de tumescencia nocturna se
     usa para distinguir la disfunción eréctil física de la psicológica.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var E3 = global.E3,
    PS = global.PS,
    P = global.P,
    N = global.N,
    MU = global.MU,
    M = global.M;
  var Easing = global.Easing,
    clamp = global.clamp;
  var A = global.REELS.ayudas;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";

  // la cama va en el origen (cabecera en -z); Tor acostado boca arriba con la cabeza en la almohada
  var CAMA = {
    tipo: 'cama',
    p: [0, 0, 0],
    mantaY: 0.74
  };
  function acostado(T, despierta) {
    var w = Math.sin(T * 1.2);
    return {
      cadera: [0, 0.66, -0.12],
      tronco: [-88 + 2 * w * (1 - despierta) + 24 * despierta, 0, 0],
      cabeza: [-4 + 26 * despierta, 0, 0],
      pieI: [-0.13, 0.66, 0.78],
      pieD: [0.13, 0.66, 0.78],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.1, 0, 1],
      manoI: [-0.16, 0.84 + 0.01 * w, -0.42 + 0.1 * despierta],
      manoD: [0.16, 0.84 + 0.01 * w, -0.42 + 0.1 * despierta],
      codoI: [1, 0.3, 0],
      codoD: [1, 0.3, 0],
      _libre: true
    };
  }
  // sentado en la cama, la espalda contra la cabecera y la almohada en las piernas
  function sentado(T, habla) {
    var w = Math.sin(T * 1.4);
    return {
      cadera: [0, 0.68, -0.3],
      tronco: [-14 + 1.5 * w, 0, 0],
      cabeza: [2, 0, 0],
      pieI: [-0.14, 0.66, 0.66],
      pieD: [0.14, 0.66, 0.66],
      rodillaI: [0.1, 1, 0.2],
      rodillaD: [0.1, 1, 0.2],
      manoI: [-0.2, 0.9, 0.06],
      manoD: [0.2 + 0.1 * habla, 0.92 + 0.32 * habla + 0.04 * habla * Math.sin(T * 5), 0.1 + 0.08 * habla],
      codoI: [1, -0.3, 0],
      codoD: [1, -0.5, 0.2],
      _libre: true
    };
  }
  function mezcla(a, b, k) {
    return PS.mezclar(a, b, k);
  }

  // la noche: un velo INK encima de todo (se va cuando suena el despertador)
  function nocheEn(T, b) {
    return 1 - b.k(T, [0, 0.28], [0, 0.38]);
  }

  // el sueño de una noche: los ciclos con su fase REM (amarilla), cada vez mas larga hacia la manana
  function Noche(T, cuando, hasta) {
    var w = 860,
      h = 330,
      k = Easing.easeOutCubic(clamp((T - cuando - 0.3) / 1.6, 0, 1));
    var rem = [[60, 40], [190, 62], [340, 86], [510, 112], [690, 130]];
    var x0 = 50,
      x1 = w - 50,
      yBase = 240,
      yRem = 150;
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      key: "noche",
      T: T,
      cuando: cuando,
      hasta: hasta,
      y: 270,
      w: w,
      h: h
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: "TU NOCHE"
    }), /*#__PURE__*/React.createElement("text", {
      x: w - 34,
      y: 66,
      textAnchor: "end",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 34,
      fill: "#5a534b"
    }, "LA FASE REM SE ALARGA"), /*#__PURE__*/React.createElement("line", {
      x1: x0,
      y1: yBase + 30,
      x2: x1,
      y2: yBase + 30,
      stroke: C.INK,
      strokeWidth: 5,
      strokeLinecap: "round"
    }), rem.map(function (r, i) {
      var u = clamp((k * (x1 - x0) - (r[0] - x0)) / r[1], 0, 1);
      if (u <= 0) return null;
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("rect", {
        x: r[0],
        y: yRem,
        width: r[1] * u,
        height: yBase - yRem,
        rx: 10,
        fill: C.YEL,
        stroke: C.INK,
        strokeWidth: 5
      }), u > 0.7 && r[1] > 60 ? /*#__PURE__*/React.createElement("text", {
        x: r[0] + r[1] / 2,
        y: yRem + 70,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 30,
        fill: C.INK
      }, "REM") : null);
    }), /*#__PURE__*/React.createElement("text", {
      x: x0,
      y: yBase + 72,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 30,
      fill: "#5a534b"
    }, "NOCHE"), /*#__PURE__*/React.createElement("text", {
      x: x1,
      y: yBase + 72,
      textAnchor: "end",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 30,
      fill: C.INK
    }, "MA\xD1ANA"));
  }
  var LINEAS = [{
    vo: '¿Por qué los hombres amanecemos con el pene erecto?',
    antes: 3.2,
    nombre: 'Gancho'
  }, {
    vo: 'Tranquilo, es normal. Esto pasa en la fase REM del sueño.',
    nombre: 'REM',
    tarjeta: {
      tipo: 'grande',
      texto: 'SUEÑO REM',
      color: 'amarillo',
      px: 118,
      y: 520
    }
  }, {
    vo: 'En un estudio de 2005 se encontró que la explicación más aceptada es que en esta fase REM se apagan unas neuronas que de día frenan la erección. Se suelta el freno, básicamente.',
    nombre: 'El freno',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Bancroft, 2005',
      detalle: 'En la fase REM se apaga el freno',
      etiqueta: 'LA HIPÓTESIS'
    }
  }, {
    vo: 'Y como las fases REM se alargan hacia la mañana, muchas veces te despiertas justo en una fase REM.',
    nombre: 'La mañana',
    tarjeta: {
      tipo: 'propia',
      C: Noche
    }
  }, {
    vo: 'De hecho, en un estudio de 1988 se encontró que esto pasa varias veces cada noche y con los años que pasan cada vez son menos y más cortas.',
    nombre: 'Varias veces',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Schiavi y Schreiner-Engel, 1988',
      detalle: '40 hombres sanos de 23 a 73 años'
    }
  }, {
    vo: 'De hecho, que tengas erecciones matutinas es buena señal. Quiere decir que tus vasos sanguíneos y tus nervios funcionan en óptimas condiciones. Si dejan de aparecer las erecciones, eso es grave. Consulta a tu médico.',
    nombre: 'Buena señal',
    marca: 'visto'
  }, {
    vo: 'Y tú, ¿ya sabías por qué pasaba esto? Te leo en los comentarios.',
    nombre: 'Debate'
  }];

  // Tor en cada momento: dormido, despierta, mira la carpa, se sienta y la tapa con la almohada
  LINEAS.forEach(function (l, j) {
    l.vista = function (T, u, r, c) {
      var b = c.b,
        abre = c.abre,
        p,
        cara;
      if (j === 0) {
        // la voz entra en 0.52 (antes: 3.2 s de silencio): duerme, suena el despertador, despierta, mira y pregunta
        var desp = Easing.easeInOutSine(clamp((u - 0.3) / 0.1, 0, 1));
        p = acostado(T, desp);
        // mira hacia abajo (la carpa) y despues a la camara
        var baja = clamp((u - 0.4) / 0.05, 0, 1) * (1 - clamp((u - 0.47) / 0.05, 0, 1));
        p.cabeza = [p.cabeza[0] + 28 * baja, p.cabeza[1], p.cabeza[2]];
        r.mira = u > 0.5 ? Easing.easeInOutSine(clamp((u - 0.5) / 0.08, 0, 1)) : 0;
        cara = u < 0.31 ? {
          ojos: 'cerrados',
          boca: 'o'
        } : u < 0.5 ? {
          ojos: 'grandes',
          boca: 'o',
          cejas: 'alzadas'
        } : Object.assign({
          cejas: 'alzadas',
          mejillas: true
        }, PS.boca(abre, 'o'));
      } else {
        var hab = abre > 0.08 ? 1 : 0.3;
        p = sentado(T, j === 6 ? 0 : hab * (0.6 + 0.4 * Math.sin(T * 1.7 + j)));
        if (j === 1) {
          // de acostado a sentado al empezar la linea
          var ks = Easing.easeInOutCubic(clamp(u / 0.3, 0, 1));
          p = mezcla(acostado(T, 1), p, ks);
          cara = Object.assign({
            mejillas: u < 0.4
          }, PS.boca(abre, 'sonrisa'));
        } else cara = Object.assign({}, PS.boca(abre, 'sonrisa'));
        if (j === 2 || j === 4) cara.cejas = 'alzadas';
        if (j === 6) PS.senalar(p, c.cam, clamp((u - 0.6) / 0.12, 0, 1) * (1 - clamp((u - 0.9) / 0.1, 0, 1)), -1);
        r.mira = 0.9;
      }
      r.pose = p;
      r.cara = cara;
      r.absoluta = true;
      r.musc = null;
      // la cama con la carpa (crece mientras duerme) y la almohada que la tapa
      var carpa = j === 0 ? Easing.easeInOutSine(clamp((u - 0.04) / 0.24, 0, 1)) : 1;
      var tapa = j === 0 ? 0 : Easing.easeOutBack(clamp((b.en(T, 1) - 0.12) / 0.28, 0, 1));
      r.objetos.push(Object.assign({}, CAMA, {
        manta: j === 0 ? 0.82 : 0.86,
        carpa: carpa * (1 - tapa),
        carpaZ: j === 0 ? 0.0 : -0.02
      }));
      if (tapa > 0.02) {
        var desde = [0.6, 0.62, -0.75],
          hasta = [0, 0.86, 0.06];
        r.objetos.push({
          tipo: 'almohada',
          p: E3.lerp3(desde, hasta, tapa),
          inclina: 8 * tapa,
          giro: 0
        });
      }
    };
  });
  global.PT.concepto({
    id: 'erecciones',
    titulo: '¿Por qué amanecemos así?',
    escenario: 'casa',
    claves: {
      amanecemos: 'amarillo',
      rem: 'amarillo',
      freno: 'rojo',
      '2005': 'amarillo',
      '1988': 'amarillo',
      senal: 'verde',
      medico: 'verde',
      comentarios: 'amarillo'
    },
    camara: [[[0, 0], {
      az: 40,
      el: 24,
      dist: 5.8,
      y: 0.82,
      dz: -0.2
    }], [[0, 0.35], {
      az: 36,
      el: 20,
      dist: 5.0,
      y: 0.86,
      dz: -0.28
    }], [[0, 0.58], {
      az: 28,
      el: 14,
      dist: 4.0,
      y: 0.92,
      dz: -0.42
    }], [[1, 0.5], {
      az: 24,
      el: 10,
      dist: 4.4,
      y: 0.95,
      dz: -0.1
    }], [[2, 0.55], {
      az: 12,
      el: 9,
      dist: 4.6,
      y: 0.95,
      dz: -0.1
    }], [[3, 0.55], {
      az: 32,
      el: 10,
      dist: 4.6,
      y: 0.95,
      dz: -0.1
    }], [[4, 0.55], {
      az: 18,
      el: 9,
      dist: 4.4,
      y: 0.95,
      dz: -0.1
    }], [[5, 0.55], {
      az: 26,
      el: 9,
      dist: 4.0,
      y: 1.0,
      dz: -0.2
    }], [[6, 1], {
      az: 14,
      el: 7,
      dist: 3.6,
      y: 1.02,
      dz: -0.25
    }]],
    libre: [[[0, 0], [0, 1]]],
    lineas: LINEAS,
    lienzo: function (T, b) {
      var n = nocheEn(T, b);
      if (n <= 0.01) return null;
      return /*#__PURE__*/React.createElement("rect", {
        x: -200,
        y: -200,
        width: 1480,
        height: 2320,
        fill: C.INK,
        opacity: (0.55 * n).toFixed(3)
      });
    },
    encima: function (T, b, pr) {
      var r = [],
        n = nocheEn(T, b);
      // las zzz mientras duerme
      if (b.entre(T, [0, 0], [0, 0.3])) {
        var c = pr('cabeza');
        if (c) for (var i = 0; i < 3; i++) {
          var u = (T * 0.55 + i / 3) % 1;
          r.push(/*#__PURE__*/React.createElement("div", {
            key: 'z' + i,
            style: {
              position: 'absolute',
              left: c[0] + 40 + 70 * u,
              top: c[1] - 90 - 200 * u,
              opacity: Math.sin(Math.PI * u) * Math.min(1, n * 2),
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 44 + 30 * u,
              color: '#ffffff',
              WebkitTextStroke: '3px ' + C.INK
            }
          }, "Z"));
        }
      }
      // la luna (de noche) y el despertador que suena
      if (n > 0.02) r.push(/*#__PURE__*/React.createElement("div", {
        key: "luna",
        style: {
          position: 'absolute',
          left: 760,
          top: 300,
          opacity: n,
          transform: 'translateY(' + M.life(T, 3.4, 8).toFixed(1) + 'px)'
        }
      }, /*#__PURE__*/React.createElement(N.ICONOS.luna, {
        s: 0.75
      })));
      if (b.entre(T, [0, 0.2], [1, 0.3])) {
        var e = Easing.easeOutBack(clamp((T - b.f(0, 0.2)) / 0.35, 0, 1)),
          sale = b.k(T, [0, 0.9], [1, 0.25]);
        var suena = T > b.f(0, 0.27) && T < b.f(0, 0.42);
        if (e > 0) {
          A.sonido('campana', b.f(0, 0.27));
          r.push(/*#__PURE__*/React.createElement("div", {
            key: "desp",
            style: {
              position: 'absolute',
              left: 60,
              top: 1080 + 60 * sale,
              opacity: clamp(e * 1.5, 0, 1) * (1 - sale),
              transform: 'scale(' + (0.62 * e).toFixed(3) + ')',
              transformOrigin: '0 0'
            }
          }, /*#__PURE__*/React.createElement(MU.Despertador, {
            T: T,
            hora: 6,
            suena: suena
          })));
        }
      }
      // el rotulo del gancho, cuando ya se dio cuenta
      if (b.entre(T, [0, 0.5], [1, 0.1])) {
        var tit = 1 - b.k(T, [0, 0.96], [1, 0.08]);
        r.push(/*#__PURE__*/React.createElement("div", {
          key: "tit",
          style: {
            position: 'absolute',
            inset: 0,
            opacity: tit
          }
        }, /*#__PURE__*/React.createElement(E3.Rot, {
          T: T,
          text: "\xBFPOR QU\xC9 *AMANECEMOS* AS\xCD?",
          y: 262,
          s: 1.08,
          cuando: b.f(0, 0.52)
        })));
      }
      // el freno que se suelta (sobre la tarjeta de la hipotesis)
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    accion: {
      dur: 4.2,
      pregunta: '¿LO SABÍAS?',
      vo: ''
    }
  });
})(window);
