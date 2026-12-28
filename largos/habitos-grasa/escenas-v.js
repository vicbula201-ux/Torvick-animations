/* GENERADO por compilar.js desde largos/habitos-grasa/escenas-v.jsx — no editar a mano. */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ============================================================
   8 HABITOS — escenas pensadas para el vertical (clips 9:16)
   Miden 1080 de ancho y el alto del panel en ese momento (props.alto: 960 con la cara debajo,
   1920 a pantalla completa). Los tiempos vienen en segundos del CLIP (L.relojVertical).
   Arriba a la izquierda va el sello (y 148-210): el dibujo empieza en y 240. A pantalla completa
   los subtitulos van en y 1420: ahi no va nada importante.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var L = global.LARGOS,
    E = L.E,
    K = L.K,
    mov = L.mov,
    HG = global.HG;
  var MARCA = global.MARCA;
  var Easing = global.Easing,
    clamp = global.clamp;
  var INK = '#14110F',
    YEL = '#FFD400',
    RED = '#E03A2F',
    GRN = '#16A06A',
    GRY = '#C9C3B8',
    BLANCO = '#FFFFFF',
    TENUE = L.TENUE;
  var F = L.F;
  var prog = mov.prog,
    entra = mov.entra,
    deriva = mov.deriva;
  var sonido = L.sonido;
  var lerp = HG.lerp,
    tramo = HG.tramo,
    ePop = HG.ePop;
  var Svg = HG.Svg,
    Traza = HG.Traza,
    Pop = HG.Pop,
    Comida = HG.Comida,
    Com = HG.Com,
    Tor = HG.Tor,
    Suelo = HG.Suelo,
    Casilla = HG.Casilla,
    DIAS = HG.DIAS;
  var VW = 1080;
  function lleno(alto) {
    return clamp((alto - 960) / 960, 0, 1);
  }

  // la camara virtual del vertical: el punto (x, y) del mundo cae en el centro del ancho y a "cy" del alto
  function ViajeV(props) {
    var T = props.T,
      m = K.mirada(T, props.tomas),
      cy = props.cy == null ? 0.5 : props.cy;
    var tx = VW / 2 - m.x * m.z + Math.sin(T * 0.41) * 4,
      ty = props.alto * cy - m.y * m.z + Math.cos(T * 0.33) * 4;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
        transformOrigin: '0 0',
        transform: 'translate(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px) scale(' + m.z.toFixed(5) + ')'
      }
    }, props.children);
  }
  // toma real a pantalla completa, empujando despacio
  function TomaV(props) {
    var T = props.T,
      u = clamp((T - props.at) / Math.max(0.5, props.dur), 0, 1);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: INK
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: 'scale(' + (1.02 + 0.07 * u).toFixed(4) + ')',
        transformOrigin: props.origen || '50% 40%'
      }
    }, /*#__PURE__*/React.createElement(K.Clip, {
      T: T,
      clip: props.clip,
      c: props.at - 0.5 - (props.desde || 0) / (props.velocidad || 1),
      velocidad: props.velocidad || 0.6,
      foco: props.foco
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(12,10,9,0.55) 0%, rgba(12,10,9,0.12) 24%, rgba(12,10,9,0) 40%), linear-gradient(0deg, rgba(12,10,9,0.62) 0%, rgba(12,10,9,0.24) 34%, rgba(12,10,9,0) 52%)'
      }
    }), props.children);
  }

  /* =========================================================
     1 · LA ODISEA
     ========================================================= */

  // el arranque del clip: sin titulo, el barco ya navegando desde el primer cuadro
  function VBarcoAbre(props) {
    var T = props.T,
      u = tramo(T, 0, props.at + props.dur + 0.3, Easing.linear);
    return /*#__PURE__*/React.createElement(ViajeV, {
      T: T,
      tomas: [{
        x: 880,
        y: 470,
        z: 1.3
      }, {
        c: 0,
        d: 1.1,
        x: 930,
        y: 470,
        z: 1.16,
        ease: Easing.linear
      }, {
        c: props.cBajaP,
        d: 0.75,
        x: 1000,
        y: 480,
        z: 0.8,
        ease: Easing.easeInOutQuart
      }, {
        c: props.cBajaP + 0.8,
        d: 3.4,
        x: 1100,
        y: 480,
        z: 0.72,
        ease: Easing.linear
      }],
      alto: props.alto,
      cy: lerp(0.63, 0.5, lleno(props.alto))
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(HG.Mar, {
      T: T,
      y: 740,
      x0: -900,
      x1: 3600,
      hasta: 4200,
      atras: true
    })), /*#__PURE__*/React.createElement(HG.Barco, {
      T: T,
      x: lerp(860, 1130, u),
      y: 690,
      cuerda: 0,
      rema: 1.25,
      brazos: HG.gestos(T, [{
        b: {
          I: [14, 10],
          D: [82, 112]
        }
      }, {
        c: props.cOdi,
        b: {
          I: [150, 12],
          D: [150, 12]
        }
      }, {
        c: props.cBaja,
        b: HG.QUIETO
      }])
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(HG.Mar, {
      T: T,
      y: 850,
      x0: -900,
      x1: 3600,
      hasta: 4200
    })));
  }

  // el barco, las sirenas y la trampa
  function VSirenas(props) {
    var T = props.T,
      at = props.at,
      H = props.alto,
      XR = 3050;
    var xb = lerp(960, 1500, tramo(T, props.cSir - 0.6, props.cTrampa, Easing.easeInOutSine)),
      mala = tramo(T, props.cTrampa, props.cTrampa + 0.35);
    var susto = T > props.cComer ? Math.exp(-(T - props.cComer) / 0.35) : 0;
    var tomas = [{
      x: 960,
      y: 470,
      z: 0.68
    }, {
      c: at,
      d: props.cSir - at,
      x: 960,
      y: 480,
      z: 0.74,
      ease: Easing.linear
    }, {
      c: props.cSir - 0.45,
      d: 1.3,
      x: XR - 40,
      y: 520,
      z: 0.92,
      ease: Easing.easeInOutQuart
    }, {
      c: props.cTent - 0.35,
      d: 1.4,
      x: 2330,
      y: 560,
      z: 0.5
    }, {
      c: props.cTrampa - 0.3,
      d: 0.9,
      x: XR - 20,
      y: 470,
      z: 1.06,
      ease: Easing.easeInOutQuart
    }, {
      c: props.cComer - 0.25,
      d: 0.45,
      x: XR + 30,
      y: 330,
      z: 1.75,
      ease: Easing.easeOutCubic
    }];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: susto > 0.01 ? 'translate(' + (Math.sin(T * 70) * 9 * susto).toFixed(1) + 'px,' + (Math.cos(T * 61) * 7 * susto).toFixed(1) + 'px)' : undefined
      }
    }, /*#__PURE__*/React.createElement(ViajeV, {
      T: T,
      tomas: tomas,
      alto: H,
      cy: lerp(0.63, 0.46, lleno(H))
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(HG.Mar, {
      T: T,
      y: 740,
      x0: -900,
      x1: 5200,
      hasta: 4200,
      atras: true
    })), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(HG.Roca, {
      T: T,
      x: XR,
      y: 800,
      mala: mala
    })), /*#__PURE__*/React.createElement(HG.Barco, {
      T: T,
      x: xb,
      y: 690,
      cuerda: 0,
      brazos: HG.gestos(T, [{
        b: HG.QUIETO
      }, {
        c: props.cTent,
        b: {
          I: [14, 10],
          D: [82, 96]
        }
      }])
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(HG.Mar, {
      T: T,
      y: 850,
      x0: -900,
      x1: 5200,
      hasta: 4200
    }), T > props.cSir ? /*#__PURE__*/React.createElement(HG.Canto, {
      T: T,
      c: props.cSir,
      de: [XR - 320, 420],
      a: [xb + 260, 330],
      op: 1 - tramo(T, props.cTrampa - 0.3, props.cTrampa)
    }) : null)), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 540,
      y: 262,
      c: at + 0.25,
      s: props.cSir - 0.55,
      ancla: "centro",
      dir: "ninguna",
      tam: 1.45,
      fondo: "amarillo"
    }, "Odiseo y su tripulaci\xF3n"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 400,
      c: props.cSir + 0.05,
      s: props.cTent - 0.3,
      tam: 1.6
    }, "Las sirenas"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 420,
      c: props.cTent,
      s: props.cTrampa - 0.2,
      tam: 1.5,
      marcadas: ['tentación']
    }, 'La\ntentación'), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 400,
      c: props.cTrampa,
      tam: 1.42,
      marcadas: ['Es', 'una', 'trampa'].map(function (w) {
        return w + ':rojo';
      })
    }, "Es una trampa"));
  }

  // el plan: lo amarran al mastil; tira con todas sus ganas y no lo sueltan
  function VMastil(props) {
    var T = props.T,
      at = props.at,
      H = props.alto;
    var cuerda = tramo(T, props.cAmarra, props.cAmarra + 1.9, Easing.linear),
      jala = tramo(T, props.cGanas - 0.1, props.cGanas + 0.4) * (1 - 0.35 * tramo(T, props.cNoD, props.cNoD + 0.5));
    var tomas = [{
      x: 960,
      y: 480,
      z: 0.7
    }, {
      c: props.cAmarra - 0.5,
      d: 1.2,
      x: 960,
      y: 520,
      z: 0.84
    }, {
      c: props.cNada - 0.3,
      d: 1.1,
      x: 960,
      y: 440,
      z: 1.0
    }, {
      c: props.cGanas - 0.3,
      d: 1.0,
      x: 960,
      y: 500,
      z: 1.2
    }];
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ViajeV, {
      T: T,
      tomas: tomas,
      alto: H,
      cy: lerp(0.665, 0.6, lleno(H))
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(HG.Mar, {
      T: T,
      y: 740,
      x0: -900,
      x1: 2900,
      hasta: 4200,
      atras: true
    })), /*#__PURE__*/React.createElement(HG.Barco, {
      T: T,
      x: 960,
      y: 690,
      cuerda: cuerda,
      jala: jala,
      boca: T > props.cAmarra - 0.8 ? 'abierta' : 'sonrisa',
      gesto: T > props.cAmarra - 0.8 ? {
        cejas: 'enojo'
      } : null,
      brazos: HG.gestos(T, [{
        b: HG.QUIETO
      }, {
        c: at,
        b: {
          I: [14, 10],
          D: [82, 112]
        }
      }])
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(HG.Mar, {
      T: T,
      y: 850,
      x0: -900,
      x1: 2900,
      hasta: 4200
    }), T > props.cGanas ? /*#__PURE__*/React.createElement(HG.Canto, {
      T: T,
      c: props.cGanas - 2.5,
      de: [1650, 300],
      a: [1080, 300]
    }) : null)), /*#__PURE__*/React.createElement(E.Burbuja, {
      T: T,
      x: 805,
      y: 400,
      c: at + 0.35,
      s: props.cNada - 0.25,
      tam: 1.25
    }, /*#__PURE__*/React.createElement("span", null, "\xA1\xC1tenme", /*#__PURE__*/React.createElement("br", null), "al m\xE1stil!")), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 360,
      c: props.cNada,
      tam: 1.0,
      marcadas: ['nada']
    }, 'Por nada del mundo\nme suelten'));
  }

  // pasa al lado de la roca, amarrado: el plan funciono
  function VPlan(props) {
    var T = props.T,
      at = props.at,
      H = props.alto,
      XR = 1500,
      u = tramo(T, at - 0.3, at + props.dur + 0.3, Easing.linear);
    var xb = lerp(330, 900, u);
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ViajeV, {
      T: T,
      tomas: [{
        x: 1060,
        y: 600,
        z: 0.68
      }, {
        c: at,
        d: props.dur,
        x: 1330,
        y: 590,
        z: 0.72,
        ease: Easing.linear
      }],
      alto: H,
      cy: 0.55
    }, /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(HG.Mar, {
      T: T,
      y: 740,
      x0: -900,
      x1: 3200,
      hasta: 4200,
      atras: true
    })), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement("g", {
      opacity: 1
    }, /*#__PURE__*/React.createElement(HG.Roca, {
      T: T,
      x: XR + 430,
      y: 760,
      mala: 1
    }))), /*#__PURE__*/React.createElement(HG.Barco, {
      T: T,
      x: xb,
      y: 830,
      cuerda: 1,
      tapones: 1,
      rema: 1.25
    }), /*#__PURE__*/React.createElement(Svg, null, /*#__PURE__*/React.createElement(HG.Mar, {
      T: T,
      y: 990,
      x0: -900,
      x1: 3200,
      hasta: 4200
    }), /*#__PURE__*/React.createElement(HG.Canto, {
      T: T,
      c: at - 4,
      de: [XR + 200, 420],
      a: [xb + 200, 420]
    }))), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 370,
      c: props.cPlan,
      tam: 1.36,
      marcadas: ['plan']
    }, 'Primero\nel plan'), /*#__PURE__*/React.createElement(E.Check, {
      T: T,
      x: 905,
      y: 360,
      c: props.cCheck,
      tam: 150
    }));
  }
  function VPapitas(props) {
    var T = props.T;
    return /*#__PURE__*/React.createElement(TomaV, _extends({}, props, {
      clip: props.clip,
      velocidad: 0.8,
      origen: "50% 45%"
    }), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 540,
      y: 1200,
      c: props.at + 0.1,
      ancla: "centro",
      dir: "ninguna",
      tam: 2.1,
      fondo: "amarillo",
      sombra: true
    }, "Tu tentaci\xF3n"));
  }

  // un sistema: las decisiones ya tomadas
  var SISTEMA = [['plato', 'Tus comidas, listas'], ['camiseta', 'Tu ropa, a la mano'], ['luna', 'Tu hora de dormir']];
  function VSistema(props) {
    var T = props.T,
      H = props.alto;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 300,
      c: props.at - 0.28,
      tam: 1.25,
      marcadas: ['sistema:verde']
    }, "Ten un sistema"), SISTEMA.map(function (q, i) {
      var c = props.cs + i * 0.42,
        y = 470 + i * 172;
      return /*#__PURE__*/React.createElement(Pop, {
        key: i,
        T: T,
        x: 540,
        y: y,
        c: c,
        sonido: "pop",
        amp: 2
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 920,
          height: 146,
          borderRadius: 32,
          background: BLANCO,
          boxShadow: L.SOMBRA_CHICA,
          display: 'flex',
          alignItems: 'center',
          gap: 34,
          padding: '0 38px',
          boxSizing: 'border-box'
        }
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: q[0],
        p: tramo(T, c, c + 0.6),
        tam: 92,
        grosor: 10
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 900,
          fontSize: 56,
          letterSpacing: '-0.03em',
          color: INK,
          whiteSpace: 'nowrap'
        }
      }, q[1]), /*#__PURE__*/React.createElement("svg", {
        width: 74,
        height: 74,
        viewBox: "0 0 86 86",
        style: {
          marginLeft: 'auto',
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement(Traza, {
        T: T,
        c: c + 0.35,
        dur: 0.3,
        d: "M 14 46 L 36 68 L 74 20",
        color: GRN,
        g: 16
      }))));
    }));
  }

  /* =========================================================
     2 · "EMPIEZO EL LUNES"
     ========================================================= */

  // la semana, el desliz del jueves, "empiezo el lunes"... y el lunes que se repite hasta abandonar
  function VLunes(props) {
    var T = props.T,
      H = props.alto,
      at = props.desde != null ? props.desde : props.at,
      w = 126,
      g = 14,
      x0 = 540 - (7 * w + 6 * g) / 2;
    var k = props.cProb == null ? 0 : 1,
      h = k ? 150 : 196; // k = 1: segunda parte, las cuatro semanas
    var y1 = lerp(770, lerp(960, 480, k), lleno(H)),
      paso = k ? 212 : 270;
    var cx = function (d) {
        return x0 + w / 2 + d * (w + g);
      },
      cy = function (f) {
        return y1 + f * paso;
      };
    var des = T >= props.cUltra,
      lun0 = props.cLunes,
      lapso = k ? props.cAban - props.cProb : 1;
    var otra = k ? [props.cProb + 0.5, props.cProb + lapso * 0.38, props.cProb + lapso * 0.68] : [];
    var aban = k ? tramo(T, props.cAban - 0.2, props.cAban + 1.0) : 0;
    var anda = k ? 0 : tramo(T, 0.15, props.cUltra - 0.15, Easing.linear); // un salto por dia, hasta el jueves
    var malos = [];
    [4, 5, 6].forEach(function (d, i) {
      malos.push([d, 0, lun0 - 0.1 + i * 0.12]);
    });
    otra.forEach(function (c, f) {
      for (var d = 1; d < 7; d++) malos.push([d, f + 1, c + 0.3 + d * lapso * 0.034]);
    });
    var filas = k ? [0, 1, 2, 3] : [0, 1];
    var salta = function (f, c) {
      var p = tramo(T, c, c + 0.5);
      if (p <= 0) return null;
      return f === 0 ? /*#__PURE__*/React.createElement(Traza, {
        key: f,
        T: T,
        p: p,
        d: 'M ' + cx(3) + ' ' + (cy(0) + h / 2 + 8) + ' C ' + cx(3) + ' ' + (cy(0) + h / 2 + 52) + ' ' + cx(0) + ' ' + (cy(0) + h / 2 - 14) + ' ' + cx(0) + ' ' + (cy(1) - h / 2 - 8),
        color: RED,
        g: 12
      }) : /*#__PURE__*/React.createElement(Traza, {
        key: f,
        T: T,
        p: p,
        d: 'M ' + (cx(0) + 10) + ' ' + (cy(f) + 78) + ' L ' + (cx(0) + 10) + ' ' + (cy(f + 1) - 82),
        color: RED,
        g: 12
      });
    };
    return /*#__PURE__*/React.createElement(React.Fragment, null, filas.map(function (f) {
      return DIAS.map(function (d, i) {
        var c = f === 0 ? at - 0.28 + i * 0.045 : f === 1 ? lun0 - 0.35 + i * 0.04 : otra[f - 1] - 0.35 + i * 0.03;
        if (T < c) return null;
        var ok = f === 0 && i < 3 && (!props.cVistos || T >= props.cVistos[i]),
          malo = malos.filter(function (q) {
            return q[0] === i && q[1] === f;
          })[0],
          km = malo ? prog(T, malo[2], 0.3) : 0,
          lun = i === 0 && f > 0;
        var cl = lun ? prog(T, f === 1 ? lun0 : otra[f - 1] + 0.1, 0.3) : 0;
        var cae = aban > 0 ? Math.pow(clamp(aban * 1.8 - (i * 7 + f * 3) % 11 * 0.07, 0, 1), 2) : 0;
        return /*#__PURE__*/React.createElement(E.Pos, {
          key: f + ':' + i,
          x: cx(i),
          y: cy(f) + 1700 * cae,
          e: entra(T, c, {
            dy: 60
          }),
          rot: cae * ((i * 13 + f * 7) % 9 - 4) * 12
        }, /*#__PURE__*/React.createElement(Casilla, {
          dia: d,
          w: w,
          h: h,
          fondo: ok ? '#D9F0E5' : km > 0.4 ? '#E9E5DD' : cl > 0.5 ? YEL : BLANCO,
          colorDia: cl > 0.5 ? INK : undefined
        }, ok ? /*#__PURE__*/React.createElement("svg", {
          width: 66,
          height: 66,
          viewBox: "0 0 86 86"
        }, /*#__PURE__*/React.createElement(Traza, {
          T: T,
          c: props.cVistos ? props.cVistos[i] : at + 0.02 + i * 0.13,
          dur: 0.3,
          d: "M 14 46 L 36 68 L 74 20",
          color: GRN,
          g: 16
        })) : null, f === 0 && i === 3 && des ? /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'relative',
            width: w,
            height: 96
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            left: props.cAlc && T > props.cAlc ? 4 : 20,
            top: 4,
            transform: 'scale(' + ePop(T, props.cUltra, 0.45).escala.toFixed(3) + ')'
          }
        }, /*#__PURE__*/React.createElement(Com, {
          n: "pizza",
          tam: 84
        })), T > props.cAlc ? /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            left: 64,
            top: 26,
            transform: 'scale(' + ePop(T, props.cAlc, 0.45).escala.toFixed(3) + ')'
          }
        }, /*#__PURE__*/React.createElement(E.Ico, {
          n: "vaso",
          p: 1,
          tam: 62,
          grosor: 13
        })) : null) : null, km > 0.3 ? /*#__PURE__*/React.createElement("svg", {
          width: 64,
          height: 64,
          viewBox: "0 0 80 80",
          opacity: km
        }, /*#__PURE__*/React.createElement("path", {
          d: "M 18 18 L 62 62 M 62 18 L 18 62",
          stroke: RED,
          strokeWidth: 15,
          strokeLinecap: "round"
        })) : null));
      });
    }), /*#__PURE__*/React.createElement(Svg, {
      op: 1 - aban
    }, salta(0, lun0 - 0.1), k ? salta(1, otra[1] - 0.25) : null, k ? salta(2, otra[2] - 0.25) : null), k ? null : /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: lerp(cx(0), cx(3), anda),
      y: y1 - h / 2 + 2 - 40 * Math.abs(Math.sin(anda * 3 * Math.PI)),
      s: 0.27,
      c: -1,
      boca: T > props.cPiensa - 0.2 ? 'ondulada' : 'sonrisa',
      gesto: T > props.cPiensa - 0.2 ? {
        cejas: 'triste'
      } : null,
      brazos: HG.gestos(T, [{
        b: {
          I: [26, 62],
          D: [26, 62]
        }
      }, {
        c: props.cUltra,
        b: {
          I: [14, 10],
          D: [58, 118]
        }
      }, {
        c: props.cPiensa,
        b: {
          I: [34, 158],
          D: [34, 158]
        }
      }])
    }), k ? null : /*#__PURE__*/React.createElement(E.Burbuja, {
      T: T,
      x: 620,
      y: lerp(300, 330, lleno(H)),
      c: props.cPiensa,
      s: props.cLunes - 0.2,
      tam: 2.1
    }, "Ya la cagu\xE9\u2026"), k ? null : /*#__PURE__*/React.createElement(E.Burbuja, {
      T: T,
      x: 600,
      y: lerp(300, 330, lleno(H)),
      c: props.cLunes - 0.1,
      tam: 1.9
    }, "Empiezo el lunes"), k ? /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 305,
      c: props.at + 0.15,
      s: props.cAban - 0.35,
      tam: 1.0,
      marcadas: ['lunes']
    }, "Otro lunes\u2026 y otro") : null, k ? /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 470,
      c: props.cAban + 0.1,
      s: props.cQuita - 0.1,
      tam: 1.75,
      marcadas: ['Abandono:rojo']
    }, "Abandono") : null, k && aban > 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Suelo, {
      x: 540,
      y: 1300,
      w: 470,
      op: tramo(T, props.cAban + 0.4, props.cAban + 0.8)
    }), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: 540,
      y: 1300,
      s: 0.5,
      c: props.cAban + 0.35,
      boca: "ondulada",
      gesto: {
        cejas: 'triste'
      },
      rot: Math.sin(T * 1.3) * 1.2,
      brazos: HG.gestos(T, [{
        b: HG.QUIETO
      }, {
        c: props.cQuita + 0.15,
        b: {
          I: [34, 158],
          D: [34, 158]
        }
      }])
    }), /*#__PURE__*/React.createElement(E.Burbuja, {
      T: T,
      x: 600,
      y: 470,
      c: props.cQuita + 0.05,
      tam: 2.1
    }, "\xBFTodo o nada?")) : null);
  }

  // no es el lunes: es tu siguiente comida
  function VSiguiente(props) {
    var T = props.T,
      at = props.at,
      H = props.alto,
      m = lleno(H);
    var k = tramo(T, props.cSig - 0.3, props.cSig + 0.35, Easing.easeInOutQuart),
      yP = lerp(712, 900, m),
      z = lerp(0.84, 1.45, m);
    var pp = ePop(T, props.cSig + 0.1, 0.5);
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: VW,
        height: H,
        transform: 'translateY(' + (-70 * k).toFixed(0) + 'px) scale(' + (1 - 0.3 * k).toFixed(3) + ')',
        transformOrigin: '540px 260px',
        opacity: 1 - k
      }
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 370,
      c: at - 0.26,
      tam: 1.9
    }, "El lunes"), /*#__PURE__*/React.createElement(E.Tachon, {
      T: T,
      x: 540,
      y: 378,
      w: 760,
      c: props.cLun,
      rot: -3
    }), /*#__PURE__*/React.createElement(E.Icono, {
      T: T,
      n: "calendario",
      x: 540,
      y: 690,
      c: at - 0.15,
      tam: 320,
      grosor: 8
    }), /*#__PURE__*/React.createElement(E.Tacha, {
      T: T,
      x: 700,
      y: 570,
      c: props.cLun + 0.1,
      tam: 140
    })), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: lerp(378, 430, m),
      c: props.cSig,
      tam: 1.3,
      marcadas: ['siguiente:verde', 'comida:verde']
    }, 'Tu siguiente\ncomida'), k > 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 540,
        top: yP,
        transform: 'scale(' + (z * pp.escala).toFixed(3) + ')',
        opacity: pp.opacity
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: 10,
      height: 10,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("circle", {
      r: 210,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: 12
    }), /*#__PURE__*/React.createElement("circle", {
      r: 156,
      fill: "none",
      stroke: GRY,
      strokeWidth: 8
    })), /*#__PURE__*/React.createElement(Comida, {
      T: T,
      n: "pollo",
      x: -52,
      y: -44,
      tam: 175,
      c: props.cSig + 0.25,
      sonido: "pop"
    }), /*#__PURE__*/React.createElement(Comida, {
      T: T,
      n: "brocoli",
      x: 62,
      y: 0,
      tam: 155,
      c: props.cSig + 0.36
    }), /*#__PURE__*/React.createElement(Comida, {
      T: T,
      n: "arroz",
      x: -22,
      y: 82,
      tam: 145,
      c: props.cSig + 0.47
    })) : null, /*#__PURE__*/React.createElement(E.Check, {
      T: T,
      x: lerp(770, 850, m),
      y: yP - 180 * z,
      c: props.cSig + 0.75,
      tam: 140
    }));
  }

  /* =========================================================
     3 · LA BATERIA AL 30 % (dormir poco)
     ========================================================= */

  // pila de energia: k 0..1
  function PilaV(props) {
    var k = clamp(props.k, 0, 1),
      col = k < 0.22 ? RED : k < 0.45 ? YEL : GRN,
      w = props.w,
      h = props.h;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: -w / 2,
      y: -h / 2,
      width: w,
      height: h,
      rx: h * 0.22,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: h * 0.085
    }), /*#__PURE__*/React.createElement("rect", {
      x: w / 2 + h * 0.05,
      y: -h * 0.2,
      width: h * 0.14,
      height: h * 0.4,
      rx: h * 0.05,
      fill: INK
    }), /*#__PURE__*/React.createElement("rect", {
      x: -w / 2 + h * 0.13,
      y: -h / 2 + h * 0.13,
      width: Math.max(0, (w - h * 0.26) * k),
      height: h * 0.74,
      rx: h * 0.12,
      fill: col
    }));
  }

  // el celular: pasa el dia, llega la noche y carga solo hasta 30. Despues, el y tu se apagan a mitad del dia
  function VBateria(props) {
    var T = props.T,
      carga = tramo(T, props.cCarg, props.c30 + 0.35, Easing.easeInOutSine),
      dos = tramo(T, props.cTu - 0.45, props.cTu + 0.35, Easing.easeInOutQuart);
    var gasta = tramo(T, props.cTu + 0.3, props.cMitad + 0.15, Easing.easeInOutSine),
      fin = props.cMitad + 0.2,
      muerto = T >= fin;
    var k = T < props.cCarg ? lerp(0.62, 0.04, tramo(T, 0, props.cCarg - 0.2, Easing.linear)) : lerp(0.04, 0.3, carga) * (1 - gasta);
    var noche = tramo(T, props.cNoche - 0.5, props.cNoche + 0.3) * (1 - dos),
      dia = tramo(T, -0.8, props.cNoche - 0.2, Easing.linear),
      hora = lerp(7, 12, gasta),
      hh = Math.floor(hora),
      mm = Math.floor((hora - hh) * 12) * 5;
    var ang = Math.PI * (1 - dia),
      z = lerp(1.22, 0.86, dos),
      tiembla = muerto ? Math.sin(T * 60) * 2.5 * Math.exp(-(T - fin) * 6) : 0;
    if (T > fin - 0.1) sonido('golpe', fin, 0.4);
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: '#1B1714',
        opacity: noche
      }
    }), /*#__PURE__*/React.createElement("svg", {
      width: 10,
      height: 10,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (540 + 430 * Math.cos(ang)).toFixed(1) + ' ' + (820 - 480 * Math.sin(ang)).toFixed(1) + ')',
      opacity: 1 - tramo(T, props.cNoche - 0.4, props.cNoche)
    }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) {
      var a = i * Math.PI / 5 + T * 0.4;
      return /*#__PURE__*/React.createElement("path", {
        key: i,
        d: 'M ' + 100 * Math.cos(a) + ' ' + 100 * Math.sin(a) + ' L ' + 130 * Math.cos(a) + ' ' + 130 * Math.sin(a),
        stroke: INK,
        strokeWidth: 11,
        strokeLinecap: "round"
      });
    }), /*#__PURE__*/React.createElement("circle", {
      r: 76,
      fill: YEL,
      stroke: INK,
      strokeWidth: 11
    })), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(920 ' + (420 + 90 * (1 - noche) + deriva(T, 0.3, 6)).toFixed(1) + ')',
      opacity: noche * noche * noche
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 30 -92 A 96 96 0 1 0 92 40 A 78 78 0 0 1 30 -92 Z",
      fill: YEL,
      stroke: INK,
      strokeWidth: 11,
      strokeLinejoin: "round"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: lerp(540, 285, dos),
        top: lerp(810, 860, dos) + deriva(T, 0.7, 5),
        transform: 'translate(-50%,-50%) scale(' + z.toFixed(3) + ') rotate(' + (-3 + tiembla + Math.sin(T * 0.9) * 0.8).toFixed(2) + 'deg)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 420,
        height: 800,
        borderRadius: 66,
        background: INK,
        padding: 20,
        boxSizing: 'border-box',
        boxShadow: noche > 0.5 ? '0 0 0 5px rgba(255,255,255,0.55)' : L.SOMBRA
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%',
        height: '100%',
        borderRadius: 48,
        background: muerto ? '#0c0a09' : BLANCO,
        position: 'relative',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: 380,
      height: 760,
      style: {
        position: 'absolute',
        left: 0,
        top: 0
      }
    }, muerto ? /*#__PURE__*/React.createElement("g", {
      stroke: RED,
      strokeWidth: 9,
      fill: "none",
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("rect", {
      x: 69,
      y: 344,
      width: 230,
      height: 112,
      rx: 24
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 316 384 L 316 416",
      strokeWidth: 16
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 98 372 L 98 428",
      strokeWidth: 18,
      opacity: 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.cos((T - fin) * 6), 2)
    })) : /*#__PURE__*/React.createElement(PilaV, {
      x: 184,
      y: 400,
      w: 230,
      h: 112,
      k: k
    }), T > props.cCarg && dos < 0.1 ? /*#__PURE__*/React.createElement("path", {
      d: "M 198 494 L 168 556 L 190 556 L 176 608 L 214 540 L 192 540 L 206 494 Z",
      fill: YEL,
      stroke: INK,
      strokeWidth: 7,
      strokeLinejoin: "round"
    }) : null), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 130,
        textAlign: 'center',
        fontFamily: F,
        fontWeight: 900,
        fontSize: 124,
        letterSpacing: '-0.05em',
        color: muerto || k < 0.1 ? RED : INK
      }
    }, (muerto ? 0 : Math.round(k * 100)) + ' %')))), dos > 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: 'translateX(' + (700 * (1 - dos)).toFixed(0) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(Suelo, {
      x: 775,
      y: 1210,
      w: 420
    }), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: 775,
      y: 1210 + (muerto ? 8 : 0),
      s: 0.47,
      boca: muerto ? 'triste' : gasta > 0.5 ? 'ondulada' : 'sonrisa',
      gesto: {
        cejas: muerto ? 'triste' : undefined
      },
      ojos: muerto ? 'dormido' : undefined,
      brazos: {
        I: [lerp(13, 5, gasta), lerp(8, 2, gasta)],
        D: [lerp(13, 5, gasta), lerp(8, 2, gasta)]
      },
      rot: muerto ? 3 * Math.sin(T * 1.6) : 0,
      extra: function () {
        return /*#__PURE__*/React.createElement(PilaV, {
          x: 600,
          y: 742,
          w: 200,
          h: 96,
          k: muerto ? 0 : k
        });
      }
    }), /*#__PURE__*/React.createElement(E.Pos, {
      x: 540,
      y: 350
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 150,
        letterSpacing: '-0.04em',
        color: muerto ? RED : INK,
        whiteSpace: 'nowrap',
        fontVariantNumeric: 'tabular-nums'
      }
    }, (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm))) : null);
  }

  // cada efecto de dormir poco le baja una raya a la pila
  var POCO = [['cerebro', 'Decides peor'], ['hamburguesa', 'Más ansiedad por comer'], ['bateria', 'Menos recuperación'], ['sofa', 'Cero ganas de entrenar']];
  function VPoco(props) {
    var T = props.T,
      k = 0.94;
    props.cs.forEach(function (c) {
      k -= 0.21 * tramo(T, c, c + 0.5, Easing.easeInOutCubic);
    });
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Pos, {
      x: 540,
      y: 310,
      e: entra(T, props.at - 0.28, {
        dy: 50
      })
    }, /*#__PURE__*/React.createElement("svg", {
      width: 10,
      height: 10,
      style: {
        overflow: 'visible',
        display: 'block'
      }
    }, /*#__PURE__*/React.createElement(PilaV, {
      x: 0,
      y: 0,
      w: 480,
      h: 128,
      k: k
    }))), POCO.map(function (q, i) {
      var c = props.cs[i],
        act = T >= c && (i === 3 || T < props.cs[i + 1]);
      return /*#__PURE__*/React.createElement(Pop, {
        key: i,
        T: T,
        x: 540,
        y: 470 + i * 126,
        c: c,
        sonido: "pop",
        amp: 2
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 920,
          height: 110,
          borderRadius: 28,
          background: act ? YEL : BLANCO,
          boxShadow: L.SOMBRA_CHICA,
          display: 'flex',
          alignItems: 'center',
          gap: 32,
          padding: '0 36px',
          boxSizing: 'border-box'
        }
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: q[0],
        p: tramo(T, c, c + 0.5),
        tam: 76,
        grosor: 10,
        acento: act ? BLANCO : YEL
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 900,
          fontSize: 56,
          letterSpacing: '-0.03em',
          color: INK,
          whiteSpace: 'nowrap'
        }
      }, q[1])));
    }));
  }

  // Tasali 2022: 80 adultos, la mitad duerme mas, unas 270 calorias menos al dia
  function VEstudioSueno(props) {
    var T = props.T,
      a = tramo(T, props.c80 - 0.5, props.c80 + 0.15, Easing.easeInOutQuart),
      b = tramo(T, props.c270 - 0.95, props.c270 - 0.25, Easing.easeInOutQuart),
      parte = tramo(T, props.cGrupo, props.cGrupo + 0.9, Easing.easeInOutQuart);
    var kC = tramo(T, props.c270 - 0.6, props.c270 + 0.1, Easing.easeOutQuart),
      kB = tramo(T, props.c270 + 0.1, props.c270 + 1.1, Easing.easeInOutCubic),
      h2 = 560 * kC * (1 - 0.2 * kB);
    var pag = function (x, hijos) {
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0,
          transform: 'translateX(' + x.toFixed(0) + 'px)'
        }
      }, hijos);
    };
    return /*#__PURE__*/React.createElement(React.Fragment, null, a < 1 ? pag(-1080 * a, /*#__PURE__*/React.createElement(K.Estudio, {
      T: T,
      x: 540,
      y: 760,
      w: 960,
      c: props.at - 0.25,
      revista: "JAMA INTERNAL MEDICINE",
      ano: "2022",
      tipo: "ENSAYO ALEATORIZADO",
      fs: 50,
      rot: -1,
      titulo: "Effect of Sleep Extension on Objectively Assessed Energy Intake Among Adults With Overweight in Real-life Settings: A Randomized Clinical Trial",
      resaltar: [{
        txt: 'Sleep Extension',
        c: props.at + 0.7
      }, {
        txt: 'Energy Intake',
        c: props.at + 1.4
      }],
      autores: "Tasali E et al.",
      doi: "10.1001/jamainternmed.2021.8098"
    })) : null, a > 0 && b < 1 ? pag(1080 * (1 - a) - 1080 * b, /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 330,
      c: props.c80 - 0.1,
      tam: 1.5,
      marcadas: ['80']
    }, "80 adultos"), /*#__PURE__*/React.createElement("svg", {
      width: 10,
      height: 10,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, Array.apply(null, {
      length: 80
    }).map(function (_, i) {
      var c = i % 10,
        f = Math.floor(i / 10),
        der = c >= 5,
        k = Easing.easeOutBack(clamp((T - props.c80 + 0.3 - (c + f) * 0.03) / 0.35, 0, 1));
      return k > 0 ? /*#__PURE__*/React.createElement("g", {
        key: i,
        transform: 'translate(' + (540 + (c - 4.5) * 90 + (der ? 38 : -38) * parte) + ' ' + (510 + f * 92 + Math.sin(T * 2.6 + i) * 2.5) + ') scale(' + (0.7 * k).toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(HG.Persona, {
        x: 0,
        y: 0,
        color: der && parte > 0.5 ? YEL : BLANCO
      })) : null;
    })), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 540,
      y: 1262,
      c: props.cMenos,
      s: props.cGrupo - 0.1,
      ancla: "centro",
      dir: "ninguna",
      tam: 1.7,
      fondo: "rojo"
    }, "Dorm\xEDan menos de 6,5 h"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 277,
      y: 1262,
      c: props.cGrupo + 0.5,
      ancla: "centro",
      dir: "ninguna",
      tam: 1.45,
      fondo: "blanco"
    }, "Siguieron igual"), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 803,
      y: 1262,
      c: props.cGrupo + 0.3,
      ancla: "centro",
      dir: "ninguna",
      tam: 1.45,
      fondo: "amarillo"
    }, "Durmieron m\xE1s"))) : null, b > 0 ? pag(1080 * (1 - b), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Num, {
      T: T,
      x: 540,
      y: 365,
      c: props.c270 - 0.05,
      desde: 0,
      hasta: 270,
      prefijo: "\u2212",
      tam: 1.45,
      color: "verde",
      dur: 0.9,
      ancla: "centro"
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 510,
      c: props.c270 + 0.5,
      tam: 0.95
    }, "calor\xEDas al d\xEDa"), /*#__PURE__*/React.createElement("svg", {
      width: 10,
      height: 10,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("rect", {
      x: 200,
      y: 1190 - 560 * kC,
      width: 270,
      height: 560 * kC,
      rx: 18,
      fill: GRY,
      stroke: INK,
      strokeWidth: 10
    }), /*#__PURE__*/React.createElement("rect", {
      x: 610,
      y: 1190 - h2,
      width: 270,
      height: h2,
      rx: 18,
      fill: YEL,
      stroke: INK,
      strokeWidth: 10
    }), kB > 0.05 ? /*#__PURE__*/React.createElement("path", {
      d: 'M 745 645 L 745 ' + (620 + 112 * kB) + ' m -28 -30 l 28 30 l 28 -30',
      fill: "none",
      stroke: GRN,
      strokeWidth: 15,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }) : null, /*#__PURE__*/React.createElement("path", {
      d: "M 130 1190 L 950 1190",
      stroke: INK,
      strokeWidth: 11,
      strokeLinecap: "round"
    })), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: 335,
      y: 1240,
      c: props.c270 - 0.4,
      tam: 1.0,
      peso: 800,
      quieto: true
    }, "Grupo control"), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: 745,
      y: 1240,
      c: props.c270 - 0.3,
      tam: 1.0,
      peso: 800,
      quieto: true
    }, "Durmieron m\xE1s"), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: 540,
      y: 1318,
      c: props.c270 + 0.2,
      mono: true,
      tam: 0.62,
      color: TENUE,
      quieto: true
    }, "Tasali et al., 2022 \xB7 barras ilustrativas"))) : null);
  }

  // su toma durmiendo y la pila que por fin carga completa
  function VDuerme(props) {
    var T = props.T,
      k = lerp(0.06, 1, tramo(T, props.at + 0.2, props.cHoras + 1.5, Easing.easeInOutSine));
    return /*#__PURE__*/React.createElement(TomaV, _extends({}, props, {
      clip: props.clip,
      velocidad: 0.6,
      desde: 8.2,
      origen: "50% 45%"
    }), /*#__PURE__*/React.createElement(E.Pos, {
      x: 540,
      y: lerp(370, 1060, lleno(props.alto)),
      e: entra(T, props.at - 0.2, {
        dy: 50
      })
    }, /*#__PURE__*/React.createElement("svg", {
      width: 10,
      height: 10,
      style: {
        overflow: 'visible',
        display: 'block'
      }
    }, /*#__PURE__*/React.createElement(PilaV, {
      x: 0,
      y: 0,
      w: 520,
      h: 140,
      k: k
    }))), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: lerp(810, 1235, lleno(props.alto)),
      c: props.cHoras,
      tam: 1.5,
      color: "blanco",
      marcadas: ['7', '9'],
      sombra: true
    }, "7 a 9 horas"));
  }

  /* =========================================================
     MI CAMBIO FISICO, 6 MESES (clip retirado: el autor pidio otro; las escenas quedan para el proximo video)
     ========================================================= */

  // conocer no es aplicar
  function VAplicar(props) {
    var T = props.T,
      at = props.at,
      H = props.alto,
      m = tramo(T, props.cAp - 0.35, props.cAp + 0.35, Easing.easeInOutQuart);
    var fila = function (n, txt, y, c, on) {
      return /*#__PURE__*/React.createElement(Pop, {
        T: T,
        x: 540,
        y: y,
        c: c,
        sonido: "pop",
        amp: 3
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 860,
          height: 400,
          borderRadius: 48,
          background: on ? YEL : BLANCO,
          border: on ? '14px solid ' + INK : '14px solid rgba(20,17,15,0.14)',
          boxSizing: 'border-box',
          boxShadow: L.SOMBRA_CHICA,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 50
        }
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: n,
        p: tramo(T, c, c + 0.7),
        tam: 210,
        grosor: 9,
        acento: on ? BLANCO : YEL
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 900,
          fontSize: 118,
          letterSpacing: '-0.04em',
          color: INK
        }
      }, txt)));
    };
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: 1 - 0.55 * m
      }
    }, fila('libro', 'Conocer', 540, at - 0.3, false)), fila('mancuerna', 'Aplicar', 1110, props.cAp, true), /*#__PURE__*/React.createElement(E.Pos, {
      x: 540,
      y: 825,
      e: ePop(T, props.cDif, 0.45)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 150,
        height: 150,
        borderRadius: 75,
        background: RED,
        border: '12px solid ' + INK,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: 90,
      height: 90,
      viewBox: "0 0 90 90"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 12 32 L 78 32 M 12 58 L 78 58 M 62 8 L 28 82",
      stroke: BLANCO,
      strokeWidth: 13,
      strokeLinecap: "round",
      fill: "none"
    })))));
  }

  // la toma real de como esta hoy, y los seis meses por delante
  function VCambio(props) {
    var T = props.T,
      X = 130,
      W = 820,
      Y = 1268,
      k = tramo(T, props.cMes, props.at + props.dur - 0.3, Easing.easeInOutSine),
      e = entra(T, props.cMes - 0.3, {
        dy: 50
      });
    return /*#__PURE__*/React.createElement(TomaV, _extends({}, props, {
      clip: props.clip,
      velocidad: 0.62,
      desde: props.desde,
      origen: "50% 30%"
    }), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 1170,
      c: props.cTit,
      tam: 1.12,
      color: "blanco",
      marcadas: ['cambio'],
      sombra: true
    }, "Mi cambio f\xEDsico"), e.opacity > 0.002 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: X,
        top: Y + (e.y || 0),
        width: W,
        opacity: e.opacity
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: W,
        height: 16,
        borderRadius: 8,
        background: 'rgba(255,255,255,0.4)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: W * k,
        height: 16,
        borderRadius: 8,
        background: YEL
      }
    }), [0, 1, 2, 3, 4, 5, 6].map(function (i) {
      var on = k >= i / 6 - 0.005;
      return /*#__PURE__*/React.createElement(React.Fragment, {
        key: i
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: W * i / 6 - 21,
          top: -13,
          width: 42,
          height: 42,
          borderRadius: 21,
          background: on ? YEL : '#8b857c',
          border: '7px solid ' + INK,
          boxSizing: 'border-box'
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: W * i / 6 - 70,
          width: 140,
          top: 42,
          textAlign: 'center',
          fontFamily: F,
          fontWeight: 800,
          fontSize: 32,
          color: BLANCO,
          textShadow: '0 2px 12px rgba(0,0,0,0.8)'
        }
      }, i === 0 ? 'Hoy' : i === 6 ? '6 meses' : i));
    })) : null);
  }

  // lo que va a compartir
  function VLista(props) {
    var T = props.T;
    return /*#__PURE__*/React.createElement(React.Fragment, null, [['corazon', 'Cómo me siento', props.cs[0]], ['plato', 'Qué como', props.cs[1]], ['mancuerna', 'Cómo entreno', props.cs[2]], ['calendario', 'Cómo evoluciono', props.cs[3]]].map(function (q, i) {
      var c = q[2],
        y = 320 + i * 166,
        act = T >= c && (i === 3 || T < props.cs[i + 1]);
      return /*#__PURE__*/React.createElement(Pop, {
        key: i,
        T: T,
        x: 540,
        y: y,
        c: props.at - 0.3 + 0.07 * i,
        sonido: i === 0 ? 'pop' : null,
        amp: 2
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 920,
          height: 144,
          borderRadius: 32,
          background: act ? YEL : BLANCO,
          boxShadow: L.SOMBRA_CHICA,
          display: 'flex',
          alignItems: 'center',
          gap: 36,
          padding: '0 40px',
          boxSizing: 'border-box',
          transform: 'scale(' + (1 + 0.03 * Math.exp(-Math.pow((T - c - 0.15) / 0.15, 2))).toFixed(3) + ')',
          opacity: T >= c ? 1 : 0.42
        }
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: q[0],
        p: 1,
        tam: 90,
        grosor: 10,
        acento: act ? BLANCO : YEL
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 900,
          fontSize: 64,
          letterSpacing: '-0.03em',
          color: INK,
          whiteSpace: 'nowrap'
        }
      }, q[1])));
    }));
  }

  // la espalda: sus propias tomas en el celular
  function VEspalda(props) {
    var T = props.T,
      at = props.at,
      va = tramo(T, props.cAda - 0.45, props.cAda + 0.25, Easing.easeInOutQuart);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 90% 70% at 50% 45%, #3A332D 0%, #1B1714 70%, #14110F 100%)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: 'translateX(' + (-1000 * va).toFixed(0) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(K.Telefono, {
      T: T,
      x: 540,
      y: 862,
      w: 500,
      c: at - 0.2,
      clip: props.a,
      cClip: at - 0.3,
      bucle: true,
      velocidad: 0.42,
      giro: 8,
      rot: -3
    })), va > 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: 'translateX(' + (1000 * (1 - va)).toFixed(0) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(K.Telefono, {
      T: T,
      x: 540,
      y: 862,
      w: 500,
      c: props.cAda - 1.6,
      clip: props.b,
      cClip: props.cAda - 0.4,
      bucle: true,
      giro: -8,
      rot: 3
    })) : null, /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 540,
      y: 275,
      c: props.cCir,
      s: props.cAda - 0.4,
      ancla: "centro",
      dir: "ninguna",
      tam: 1.75,
      fondo: "rojo"
    }, "Cirug\xEDa de columna"), /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 268,
      c: props.cAda,
      tam: 1.12,
      color: "blanco",
      marcadas: ['adaptar']
    }, "Lo voy a adaptar"));
  }

  // no solo el antes y el despues: todo lo del medio
  function VMedio(props) {
    var T = props.T,
      at = props.at,
      k = tramo(T, props.cMedio - 0.35, props.cMedio + 0.6, Easing.easeInOutQuart);
    var ICO = ['zapatilla', 'plato', 'mancuerna', 'luna', 'camaraFoto', 'calendario'];
    var tarjeta = function (x, txt, c, panza, musc) {
      var z = 1 - 0.42 * k,
        y = lerp(760, 560, k);
      return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Pos, {
        x: x,
        y: y,
        e: entra(T, at - 0.2 + (x > 540 ? 0.12 : 0), {
          dy: 80
        }),
        esc: z
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 420,
          height: 700,
          borderRadius: 40,
          background: BLANCO,
          boxShadow: L.SOMBRA_CHICA,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          opacity: 0.32 * (1 - tramo(T, c - 0.1, c + 0.15))
        }
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: "camaraFoto",
        p: tramo(T, at - 0.1, at + 0.6),
        tam: 150,
        grosor: 9
      })))), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: x,
          top: y,
          transform: 'scale(' + z.toFixed(3) + ')'
        }
      }, T >= c ? /*#__PURE__*/React.createElement(Tor, {
        T: T,
        x: 0,
        y: 290,
        s: 0.42,
        c: c,
        panza: panza,
        musc: musc
      }) : null, /*#__PURE__*/React.createElement(E.Rot, {
        T: T,
        x: 0,
        y: -400,
        c: c + 0.05,
        ancla: "centro",
        dir: "ninguna",
        tam: 1.7
      }, txt)));
    };
    return /*#__PURE__*/React.createElement(React.Fragment, null, tarjeta(290, 'Antes', props.cAnt, 0.8, null), tarjeta(790, 'Después', props.cDes, 0, {
      pec: 1,
      bic: 1,
      delt: 1,
      abd: 1,
      cuad: 1
    }), k > 0.02 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 90,
        top: lerp(1200, 800, k),
        width: 900,
        height: 520,
        borderRadius: 44,
        background: YEL,
        overflow: 'hidden',
        boxShadow: L.SOMBRA_CHICA,
        opacity: clamp(k * 2, 0, 1)
      }
    }, ICO.map(function (n, i) {
      var c = props.cMedio + 0.25 + i * 0.17,
        e = ePop(T, c, 0.4);
      if (i % 2 === 0) sonido('pop', c, 0.15);
      return /*#__PURE__*/React.createElement("div", {
        key: n,
        style: {
          position: 'absolute',
          left: 32 + i % 3 * 284,
          top: 30 + Math.floor(i / 3) * 236,
          width: 268,
          height: 220,
          borderRadius: 28,
          background: BLANCO,
          border: '9px solid ' + INK,
          boxSizing: 'border-box',
          opacity: e.opacity,
          transform: 'scale(' + e.escala.toFixed(3) + ')',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: n,
        p: 1,
        tam: 140,
        grosor: 9
      }));
    })) : null);
  }

  // las dos redes, se tocan solas
  function VSigueme(props) {
    var T = props.T;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 320,
      c: props.at - 0.26,
      tam: 1.6,
      marcadas: ['Sígueme']
    }, "S\xEDgueme"), [['instagram', 'Instagram', props.cIg, 540], ['tiktok', 'TikTok', props.cTt, 760]].map(function (q, i) {
      var toca = tramo(T, q[2] + 0.2, q[2] + 0.32) * (1 - tramo(T, q[2] + 0.32, q[2] + 0.45)),
        sig = T >= q[2] + 0.34;
      if (T >= q[2]) sonido('click', q[2] + 0.32, 0.35);
      return /*#__PURE__*/React.createElement(E.Pos, {
        key: i,
        x: 540,
        y: q[3],
        e: entra(T, props.at - 0.18 + i * 0.1, {
          dy: 60
        })
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 940,
          height: 186,
          borderRadius: 40,
          background: BLANCO,
          boxShadow: L.SOMBRA_CHICA,
          display: 'flex',
          alignItems: 'center',
          padding: '0 32px',
          boxSizing: 'border-box',
          gap: 28
        }
      }, /*#__PURE__*/React.createElement(MARCA.Red, {
        red: q[0],
        s: 0.56
      }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 900,
          fontSize: 58,
          letterSpacing: '-0.03em',
          color: INK,
          lineHeight: 1.05
        }
      }, "@eltorvick"), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 600,
          fontSize: 34,
          color: TENUE
        }
      }, q[1])), /*#__PURE__*/React.createElement("div", {
        style: {
          marginLeft: 'auto',
          background: sig ? GRN : INK,
          color: BLANCO,
          fontFamily: F,
          fontWeight: 800,
          fontSize: 40,
          borderRadius: 24,
          padding: '22px 32px 24px',
          transform: 'scale(' + (1 - 0.1 * toca).toFixed(3) + ')'
        }
      }, sig ? 'Siguiendo' : 'Seguir')));
    }));
  }

  /* =========================================================
     EL CIERRE DE LOS TRES: el video completo
     ========================================================= */
  function VCierre(props) {
    var T = props.T,
      at = props.at,
      c = at + 0.18,
      late = 1 + 0.05 * Math.sin((T - at) * 5.2);
    sonido('marca', at + 0.3);
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 540,
      y: 400,
      c: c,
      tam: 1.3,
      marcadas: ['completo']
    }, "Video completo"), /*#__PURE__*/React.createElement(E.Pos, {
      x: 540,
      y: 820,
      e: ePop(T, c + 0.1, 0.55),
      dy: deriva(T, 0.4, 4)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 920,
        height: 518,
        borderRadius: 44,
        background: YEL,
        border: '14px solid ' + INK,
        boxSizing: 'border-box',
        boxShadow: '0 30px 70px rgba(20,17,15,0.28)',
        position: 'relative',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 40,
        top: 6,
        fontFamily: F,
        fontWeight: 900,
        fontSize: 400,
        letterSpacing: '-0.06em',
        color: INK,
        lineHeight: 1
      }
    }, "8"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 44,
        top: 372,
        fontFamily: F,
        fontWeight: 900,
        fontSize: 62,
        letterSpacing: '-0.035em',
        color: INK,
        lineHeight: 1.0,
        whiteSpace: 'nowrap'
      }
    }, "h\xE1bitos para perder grasa"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        right: 26,
        top: 26,
        background: INK,
        color: BLANCO,
        fontFamily: F,
        fontWeight: 800,
        fontSize: 36,
        borderRadius: 14,
        padding: '8px 16px 10px'
      }
    }, "22:48"), /*#__PURE__*/React.createElement(Tor, {
      T: T,
      x: 575,
      y: 372,
      s: 0.265,
      c: c + 0.25,
      flex: tramo(T, c + 0.4, c + 0.9),
      musc: {
        bic: 1
      }
    }))), /*#__PURE__*/React.createElement(E.Pos, {
      x: 540,
      y: 1190,
      e: ePop(T, c + 0.35, 0.5),
      esc: late
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 26,
        background: BLANCO,
        borderRadius: 34,
        padding: '22px 40px',
        boxShadow: L.SOMBRA_CHICA
      }
    }, /*#__PURE__*/React.createElement(MARCA.Red, {
      red: "youtube",
      s: 0.5
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 66,
        letterSpacing: '-0.03em',
        color: INK,
        whiteSpace: 'nowrap'
      }
    }, "@Eltorvick"))));
  }
  global.HGV = {
    VBarcoAbre: VBarcoAbre,
    VBateria: VBateria,
    VPoco: VPoco,
    VEstudioSueno: VEstudioSueno,
    VDuerme: VDuerme,
    VSirenas: VSirenas,
    VMastil: VMastil,
    VPlan: VPlan,
    VPapitas: VPapitas,
    VSistema: VSistema,
    VLunes: VLunes,
    VSiguiente: VSiguiente,
    VAplicar: VAplicar,
    VCambio: VCambio,
    VLista: VLista,
    VEspalda: VEspalda,
    VMedio: VMedio,
    VSigueme: VSigueme,
    VCierre: VCierre
  };
})(window);
