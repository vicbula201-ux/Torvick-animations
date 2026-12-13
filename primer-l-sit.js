/* GENERADO por compilar.js desde primer-l-sit.jsx — no editar a mano. */
/* ============================================================
   ¿COMO LOGRAR TU PRIMER L-SIT? — plano secuencia (PS) en el parque
   Tor en las paralelas no puede subir las piernas; despues los pasos: el soporte
   (brazos estirados, hombros abajo), las rodillas al pecho, una pierna y la otra,
   las dos estiradas (el L-sit), la practica sentado en el piso levantando los pies
   y sumar treinta segundos en series cortas de cinco a diez. Es una progresion de
   entrenamiento (no lleva estudio).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var V = global.V,
    E3 = global.E3,
    PS = global.PS,
    P = global.P;
  var Easing = global.Easing,
    clamp = global.clamp;
  var A = global.REELS.ayudas;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var ALTO = 1.22,
    SEP = 0.6; // las paralelas
  var MY = ALTO + 0.06; // donde van las manos
  var PZ = 1.1; // donde se sienta en el piso (delante de las paralelas)
  var ZONA_TARJETA = [70, 640, 1010, 1330];
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 3.2,
    vo: '¿Quieres lograr tu primer L-sit? Mira este video.'
  }, {
    nombre: 'Soporte',
    dur: 3.8,
    vo: 'Paso 1. Soporte en paralelas. Los brazos estirados y los hombros hacia abajo.'
  }, {
    nombre: 'Rodillas',
    dur: 3.0,
    vo: 'Paso 2. Sube las rodillas al pecho y aguanta.'
  }, {
    nombre: 'Una pierna',
    dur: 3.0,
    vo: 'Paso 3. Estira una pierna y después la otra.'
  }, {
    nombre: 'L-sit',
    dur: 3.2,
    vo: 'Paso 4. Estira ambas piernas y tendrás tu L-sit.'
  }, {
    nombre: 'En el piso',
    dur: 4.2,
    vo: 'Si todavía no te suben las piernas, practica sentado en el piso levantando los pies.'
  }, {
    nombre: 'Series',
    dur: 3.6,
    vo: 'Suma 30 segundos en series cortas de 5 a 10.'
  }, {
    nombre: 'Debate final',
    dur: 3.6,
    vo: '¿Y tú? ¿Ya logras tu primer L-sit? ¿Cuántos segundos aguantas? Te leo en los comentarios.'
  }];

  /* ---------------- poses ---------------- */
  // soporte en las paralelas; hs: hombros (1 encogidos .. -0,4 abajo); piernas: li, ld 0 colgando .. 1 rodilla al pecho .. 2 estirada al frente
  function soporte(hs, li, ld, tiembla) {
    var h = hs == null ? -0.3 : hs,
      sy = 2.0 - 0.06 * Math.max(0, h) + 0.03 * Math.max(0, -h),
      t = tiembla || 0;
    var cad = [0, sy - 0.565 + t, -0.03];
    var p = {
      cadera: cad,
      tronco: [4, 0, 0],
      cabeza: [0, 0, 0],
      hombros: {
        sube: h
      },
      manoI: [-SEP / 2, MY, 0.04],
      manoD: [SEP / 2, MY, 0.04],
      codoI: [0.15, 0, -1],
      codoD: [0.15, 0, -1],
      _libre: true
    };
    [['I', -1, li], ['D', 1, ld]].forEach(function (q) {
      var L = q[0],
        s = q[1],
        k = clamp(q[2] || 0, 0, 2);
      var colgando = [s * 0.1, cad[1] - 0.9, cad[2] + 0.06],
        rodilla = [s * 0.1, cad[1] - 0.1, cad[2] + 0.34],
        estirada = [s * 0.09, cad[1] + 0.02 + t, cad[2] + 0.93];
      var pie = k <= 1 ? E3.lerp3(colgando, rodilla, Easing.easeInOutSine(k)) : E3.lerp3(rodilla, estirada, Easing.easeInOutSine(k - 1));
      p['pie' + L] = pie;
      p['rodilla' + L] = k <= 1 ? [0, 0.6 * k, 1] : [0, 0.6 * (2 - k), 1];
    });
    p.pies = [20, 20];
    return p;
  }
  // sentado en el piso, piernas estiradas; lev 0..1 levanta los pies
  function piso(lev, T) {
    var e = clamp(lev, 0, 1),
      r = 0.012 * Math.sin((T || 0) * 30) * e;
    return {
      cadera: [0, 0.16 + 0.05 * e, PZ - 0.05],
      tronco: [10 - 6 * e, 0, 0],
      cabeza: [-4, 0, 0],
      hombros: {
        sube: -0.2
      },
      manoI: [-0.3, 0.05, PZ + 0.02],
      manoD: [0.3, 0.05, PZ + 0.02],
      codoI: [0.25, 0, -1],
      codoD: [0.25, 0, -1],
      pieI: [-0.11, 0.12 + 0.16 * e + r, PZ + 0.86],
      pieD: [0.11, 0.12 + 0.16 * e + r, PZ + 0.86],
      rodillaI: [0, 0.2, 1],
      rodillaD: [0, 0.2, 1],
      pies: [-20, -20],
      _libre: true
    };
  }
  function depie(T, gesto) {
    return PS.depie(T, {
      x: 0,
      z: 0.0,
      gesto: gesto || 0
    });
  }
  function pose(T, b) {
    // 0 Gancho: en soporte, intenta estirar las piernas y no le suben (tiembla)
    if (T < b.f(1, 0)) {
      var i0 = b.k(T, [0, 0.15], [0, 0.5], Easing.easeOutCubic) * (1 - b.k(T, [0, 0.62], [0, 0.85], Easing.easeInCubic));
      return soporte(0.6, 0.55 * i0, 0.55 * i0, 0.01 * Math.sin(T * 38) * i0);
    }
    // 1 Soporte: hombros encogidos -> abajo
    if (T < b.f(2, 0)) return soporte(1 - 1.4 * b.k(T, [1, 0.68], [1, 0.92], Easing.easeInOutSine), 0, 0);
    // 2 rodillas al pecho
    if (T < b.f(3, 0)) return soporte(-0.4, b.k(T, [2, 0.22], [2, 0.5]), b.k(T, [2, 0.22], [2, 0.5]));
    // 3 una pierna, despues la otra
    if (T < b.f(4, 0)) {
      var d = 1 + b.k(T, [3, 0.22], [3, 0.45]) * (1 - b.k(T, [3, 0.52], [3, 0.66])),
        iz = 1 + b.k(T, [3, 0.6], [3, 0.88]);
      return soporte(-0.4, iz, d);
    }
    // 4 las dos estiradas: el L-sit
    if (T < b.f(5, 0)) {
      var l = 1 + b.k(T, [4, 0.25], [4, 0.5]);
      return soporte(-0.4, l, l, 0.004 * Math.sin(T * 30));
    }
    // 5 baja al piso y practica levantando los pies
    if (T < b.f(5, 0.12)) return PS.mezclar(soporte(-0.4, 2, 2), piso(0, T), b.k(T, [5, 0.0], [5, 0.12], Easing.easeInOutSine));
    if (T < b.f(6, 0.0)) return piso(PS.rep(b.k(T, [5, 0.2], [5, 0.98]) * 2), T);
    // 6 de vuelta a las paralelas: series cortas de L-sit
    if (T < b.f(6, 0.12)) return PS.mezclar(piso(0, T), soporte(-0.4, 2, 2), b.k(T, [6, 0.0], [6, 0.12], Easing.easeInOutSine));
    if (T < b.f(7, 0.0)) {
      var s6 = b.k(T, [6, 0.12], [6, 1]) * 2,
        f6 = s6 - Math.floor(s6),
        k6 = f6 < 0.7 ? 2 : 2 - 2 * Math.sin(Math.PI * (f6 - 0.7) / 0.3);
      return soporte(-0.4, k6, k6);
    }
    // 7 en soporte con las piernas colgando, le habla a la camara
    return soporte(-0.2, 0.15, 0.15);
  }

  /* ---------------- tarjetas ---------------- */
  // treinta segundos en series cortas: seis bloques de cinco segundos que se llenan
  function Treinta(props) {
    var T = props.T,
      w = 840,
      n = 6,
      k = clamp((T - props.cuando - 0.3) / Math.max(0.5, props.llena - props.cuando - 0.3), 0, 1);
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: 270,
      w: w,
      h: 250,
      sombra: "verde"
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: "SUMA 30 SEGUNDOS"
    }), Array.apply(null, Array(n)).map(function (_, i) {
      var x = 30 + i * ((w - 60) / n),
        on = k * n > i + 0.5;
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("rect", {
        x: x + 6,
        y: 100,
        width: (w - 60) / n - 12,
        height: 70,
        rx: 18,
        fill: on ? C.GRN : '#EFEBE4',
        stroke: C.INK,
        strokeWidth: 5
      }), /*#__PURE__*/React.createElement("text", {
        x: x + (w - 60) / n / 2,
        y: 148,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 36,
        fill: on ? '#ffffff' : C.INK
      }, "5 S"));
    }), /*#__PURE__*/React.createElement("text", {
      x: w / 2,
      y: 222,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 34,
      fill: "#5a534b",
      letterSpacing: 2
    }, "SERIES DE 5 A 10 SEGUNDOS"));
  }
  PS.video({
    id: 'primer-l-sit',
    titulo: '¿Cómo lograr tu primer L-sit? (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      'l-sit': 'amarillo',
      soporte: 'amarillo',
      estirados: 'verde',
      abajo: 'verde',
      rodillas: 'amarillo',
      pecho: 'amarillo',
      pierna: 'amarillo',
      ambas: 'verde',
      piso: 'amarillo',
      pies: 'amarillo',
      '30': 'verde',
      cortas: 'verde'
    },
    camara: [[[0, 0], {
      az: 22,
      el: 2,
      dist: 4.4,
      y: 1.55,
      dx: 0,
      dz: 0.2
    }], [[0, 0.9], {
      az: 34,
      el: 4,
      dist: 5.0,
      y: 1.45,
      dx: 0,
      dz: 0.2
    }], [[1, 0.6], {
      az: 28,
      el: 4,
      dist: 5.0,
      y: 1.5,
      dx: 0,
      dz: 0.2
    }], [[2, 0.5], {
      az: 62,
      el: 6,
      dist: 5.2,
      y: 1.45,
      dx: 0,
      dz: 0.3
    }], [[4, 0.5], {
      az: 84,
      el: 6,
      dist: 5.2,
      y: 1.45,
      dx: 0,
      dz: 0.35
    }], [[5, 0.5], {
      az: 64,
      el: 12,
      dist: 4.6,
      y: 0.6,
      dx: 0,
      dz: PZ + 0.35
    }], [[6, 0.5], {
      az: 78,
      el: 6,
      dist: 5.2,
      y: 1.4,
      dx: 0,
      dz: 0.35
    }], [[7, 0.4], {
      az: 30,
      el: 4,
      dist: 4.8,
      y: 1.5,
      dx: 0,
      dz: 0.2
    }], [[7, 1], {
      az: 32,
      el: 4,
      dist: 4.6,
      y: 1.5,
      dx: 0,
      dz: 0.2
    }]],
    libre: [[[0, 0], [0, 0.8]]],
    golpes: [[7, 0.74]],
    zona: function (T, b) {
      if (b.entre(T, [1, 0.0], [7, 0.0]) || b.entre(T, [7, 0.25], [7, 1.01])) return ZONA_TARJETA;
      return PS.ZONA;
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0,
        p = pose(T, b),
        cara = PS.boca(abre, 'sonrisa'),
        musc = null;
      if (T < b.f(1, 0)) {
        cara = {
          boca: abre > 0.07 ? 'habla' : 'dientes',
          abre: abre,
          cerrada: 'dientes',
          cejas: 'triste'
        };
        musc = {
          abdomen: 'rojo',
          cuadriceps: 'rojo'
        };
      } else if (T < b.f(2, 0)) musc = {
        triceps: true,
        dorsal: true,
        brillo: 0.2
      };else if (T < b.f(5, 0)) musc = {
        abdomen: true,
        cuadriceps: true,
        triceps: true,
        brillo: 0.35
      };else if (T < b.f(6, 0)) musc = {
        abdomen: true,
        cuadriceps: true,
        brillo: 0.3
      };else if (T < b.f(7, 0)) musc = {
        abdomen: true,
        cuadriceps: true,
        triceps: true,
        brillo: 0.4
      };
      if (b.entre(T, [4, 0.5], [5, 0])) {
        cara = PS.boca(abre, 'sonrisa');
        cara.ojos = 'grandes';
      }
      if (T > b.f(7, 0)) {
        // suelta una mano para senalar a la camara
        var k = b.k(T, [7, 0.6], [7, 0.74]) * (1 - b.k(T, [7, 0.88], [7, 1]));
        if (k > 0) {
          p._libre = false;
          PS.senalar(p, cam, k, 1);
        }
      }
      PS.mirarCamara(p, cam, T < b.f(1, 0) || T > b.f(7, 0) ? 1 : 0.5);
      return {
        figuras: [{
          quien: 'tor',
          pose: p,
          musc: musc,
          cara: cara
        }],
        objetos: [{
          tipo: 'paralelas',
          p: [0, 0, 0],
          alto: ALTO,
          sep: SEP
        }],
        escenario: 'parque'
      };
    },
    lienzo: function (T, b, pr) {
      var r = [];
      if (T < b.f(1, 0)) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
        key: "g",
        T: T,
        c: pr('cabeza'),
        v: 1
      }));
      // los hombros que bajan (escena 1)
      if (b.entre(T, [1, 0.45], [1, 0.95])) {
        ['hombroI', 'hombroD'].forEach(function (n, i) {
          var c = pr(n),
            u = b.k(T, [1, 0.45], [1, 0.7]);
          r.push(/*#__PURE__*/React.createElement(E3.Flecha, {
            key: 'f' + i,
            a: [c[0] + (i ? 46 : -46), c[1] - 100],
            b: [c[0] + (i ? 46 : -46), c[1] + 10],
            p: u,
            color: C.GRN
          }));
        });
      }
      // la L: guia amarilla por el torso y las piernas
      if (b.entre(T, [4, 0.5], [5, 0.0])) {
        var g = b.k(T, [4, 0.5], [4, 0.72]),
          cad = pr('cadera'),
          cue = pr('cuello'),
          tob = pr('tobilloD');
        r.push(/*#__PURE__*/React.createElement(E3.Guia, {
          key: "g1",
          a: cad,
          b: cue,
          p: g
        }));
        r.push(/*#__PURE__*/React.createElement(E3.Guia, {
          key: "g2",
          a: cad,
          b: tob,
          p: g
        }));
      }
      if (b.entre(T, [2, 0.1], [5, 0.0]) || b.entre(T, [6, 0.12], [7, 0.0])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "br"
      }, E3.brilla(T, pr, ['m:abdomen'], 0.8, true, 90)));
      if (b.entre(T, [4, 0.48], [5, 0.3])) r.push(/*#__PURE__*/React.createElement(V.Confeti, {
        key: "cf",
        T: T,
        desde: b.f(4, 0.5),
        v: 1 - b.k(T, [5, 0.1], [5, 0.3])
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [];
      var tit = 1 - b.k(T, [0, 0.8], [1, 0.0]);
      if (tit > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "tit",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: tit
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "TU PRIMER *L-SIT*",
        y: 300,
        s: 1.1,
        cuando: b.f(0, 0.05)
      })));
      // los segundos que aguanta: 0 en el gancho, cuenta en el L-sit y llega a 30 en las series
      var seg = T < b.f(4, 0.5) ? 0 : T < b.f(6, 0.12) ? Math.min(10, Math.floor((T - b.f(4, 0.5)) * 3)) : Math.min(30, 10 + Math.floor(20 * b.k(T, [6, 0.12], [6, 0.95])));
      r.push(/*#__PURE__*/React.createElement(PS.Pastilla, {
        key: "cont",
        T: T,
        cuando: b.f(0, 0.25),
        label: "SEGUNDOS",
        valor: seg,
        color: seg >= 30 ? 'verde' : seg > 0 ? 'amarillo' : 'rojo',
        pulso: b.f(6, 0.95)
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p1",
        T: T,
        cuando: b.f(1, 0.04),
        hasta: b.f(1, 0.96),
        n: "1",
        titulo: "SOPORTE",
        sub: "BRAZOS ESTIRADOS, HOMBROS ABAJO"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p2",
        T: T,
        cuando: b.f(2, 0.04),
        hasta: b.f(2, 0.96),
        n: "2",
        titulo: "RODILLAS AL PECHO",
        sub: "Y AGUANTA"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p3",
        T: T,
        cuando: b.f(3, 0.04),
        hasta: b.f(3, 0.96),
        n: "3",
        titulo: "UNA PIERNA",
        sub: "DESPU\xC9S LA OTRA"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p4",
        T: T,
        cuando: b.f(4, 0.04),
        hasta: b.f(4, 0.96),
        n: "4",
        titulo: "LAS DOS ESTIRADAS",
        sub: "ESE ES TU L-SIT",
        color: "verde"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p5",
        T: T,
        cuando: b.f(5, 0.06),
        hasta: b.f(5, 0.96),
        n: "+",
        titulo: "EN EL PISO",
        sub: "MANOS AL LADO, LEVANTA LOS PIES"
      }));
      r.push(/*#__PURE__*/React.createElement(Treinta, {
        key: "t30",
        T: T,
        cuando: b.f(6, 0.04),
        hasta: b.f(6, 0.97),
        llena: b.f(6, 0.92)
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(7, 0.28),
        pregunta: "\xBFCU\xC1NTO AGUANTAS?",
        a: {
          text: 'MENOS DE 10 S',
          color: 'amarillo'
        },
        b: {
          text: 'MÁS DE 30 S',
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
      if (!b.entre(T, [7, 0.6], [8, 0])) return null;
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
        cuando: b.f(7, 0.74),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUÁNTO AGUANTAS?',
      vo: ''
    },
    cierreVo: '¿Quieres ver más videos similares? Sígueme para más contenido.'
  });
})(window);
