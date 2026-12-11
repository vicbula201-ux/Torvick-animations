/* GENERADO por compilar.js desde ranking-satira.jsx — no editar a mano. */
/* ============================================================
   RANKING SÁTIRA — "EXPERTO" CALIFICA HÁBITOS DE GIMNASIO (plano secuencia, PT.concepto)
   Pedido del autor (diciembre de 2026): "ranking sátira", con un video de referencia de un creador que
   califica hábitos con razones absurdas dichas muy en serio. Tomamos el concepto del chiste, no lo que
   dice: Tor hace de "experto" de gafas de sol y califica hábitos de gimnasio del 1 al 10, dando los puestos
   en desorden (la escala de la izquierda se va llenando), con lógica de experto falso: lo sano queda
   abajo y lo absurdo arriba, y el primer puesto es no ir al gimnasio.

   Regla de este formato (pedido de siempre: "lo absurdo es la premisa, no los datos"): ninguna razón
   se presenta como dato real ni lleva estudio; todas son ridículas a propósito, y al final Tor se saca
   las gafas y lo dice claro: todo era mentira; duerme, toma agua, calienta y entrena pierna.
   (La "ventana anabólica de 30 segundos" exagera un mito que sí circula: la proteína alrededor del
   entrenamiento no tiene una ventana tan corta; Schoenfeld, Aragon y Krieger, 2013.)
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var E3 = global.E3,
    PS = global.PS,
    P = global.P,
    V = global.V,
    M = global.M;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var ease = Easing.easeInOutSine;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";

  // la escala: cada puesto con su habito (la linea donde se dice y la etiqueta corta)
  var PUESTOS = {
    10: 'DORMIR 8 H',
    6: 'SALTAR PIERNA',
    3: 'EL ESPEJO',
    8: 'TOMAR AGUA',
    4: 'SOLO BÍCEPS',
    7: 'CALENTAR',
    2: 'GRITAR',
    9: 'TENER RUTINA',
    5: 'BATIDO YA',
    1: 'NO IR'
  };
  var ORDEN = [10, 6, 3, 8, 4, 7, 2, 9, 5, 1]; // la linea 1 dice el 10, la 2 el 6...
  var X0 = 34,
    Y0 = 396,
    FILA = 90;
  // en que fraccion de cada linea dice "puesto" (la grabacion de Victor): ahi sale el numero y se llena la escalera
  var PU = [0, 0.2, 0.2, 0.21, 0.13, 0.19, 0.22, 0.17, 0.1, 0.3, 0.03];
  function Escalera(props) {
    var T = props.T,
      b = props.b,
      fin = props.fin;
    var entra = Easing.easeOutCubic(b.k(T, [0, 0.15], [0, 0.55]));
    var op = 1 - 0.88 * fin;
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
    }, /*#__PURE__*/React.createElement("g", {
      opacity: op,
      transform: 'translate(' + (-460 * (1 - entra)).toFixed(1) + ' 0)'
    }, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
      var y = Y0 + (n - 1) * FILA,
        j = ORDEN.indexOf(n) + 1,
        cuando = b.f(j, PU[j] + 0.02);
      var lleno = T >= cuando,
        k = Easing.easeOutBack(clamp((T - cuando) / 0.4, 0, 1));
      var actual = b.entre(T, [j, PU[j] + 0.02], [j + 1, 0]);
      var dy = M.life(T, 3.4, 3, n);
      return /*#__PURE__*/React.createElement("g", {
        key: n,
        transform: 'translate(0 ' + dy.toFixed(1) + ')'
      }, /*#__PURE__*/React.createElement("rect", {
        x: X0 + 86,
        y: y + 6,
        width: 320,
        height: 70,
        rx: 14,
        fill: C.INK
      }), /*#__PURE__*/React.createElement("rect", {
        x: X0 + 80,
        y: y,
        width: 320,
        height: 70,
        rx: 14,
        fill: "#ffffff",
        stroke: C.INK,
        strokeWidth: 6
      }), lleno ? /*#__PURE__*/React.createElement("g", {
        transform: 'translate(' + (X0 + 240) + ' ' + (y + 35) + ') scale(' + k.toFixed(3) + ') translate(' + -(X0 + 240) + ' ' + -(y + 35) + ')'
      }, /*#__PURE__*/React.createElement("rect", {
        x: X0 + 80,
        y: y,
        width: 320,
        height: 70,
        rx: 14,
        fill: actual ? C.YEL : n <= 3 ? '#FFF1A6' : '#ffffff',
        stroke: C.INK,
        strokeWidth: 6
      }), /*#__PURE__*/React.createElement("text", {
        x: X0 + 240,
        y: y + 47,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 36,
        fill: C.INK
      }, PUESTOS[n])) : null, /*#__PURE__*/React.createElement("circle", {
        cx: X0 + 34,
        cy: y + 35,
        r: 33,
        fill: n <= 3 ? C.YEL : '#ffffff',
        stroke: C.INK,
        strokeWidth: 6
      }), /*#__PURE__*/React.createElement("text", {
        x: X0 + 34,
        y: y + 50,
        textAnchor: "middle",
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: n === 10 ? 32 : 40,
        fill: C.INK
      }, n));
    })));
  }

  // el sello del final y las cuatro verdades (cada una cuando la dice)
  var VERDADES = ['DUERME BIEN', 'TOMA AGUA', 'CALIENTA', 'ENTRENA'];
  function Verdad(props) {
    var T = props.T,
      b = props.b,
      j = props.j;
    var ks = Easing.easeOutBack(b.k(T, [j, 0.12], [j, 0.2]));
    if (ks <= 0) return null;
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
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(250 560) rotate(-11) scale(' + (2.2 - 1.2 * ks).toFixed(3) + ')',
      opacity: Math.min(1, ks * 1.4)
    }, /*#__PURE__*/React.createElement("rect", {
      x: -215,
      y: -62,
      width: 430,
      height: 124,
      rx: 16,
      fill: "#ffffff",
      stroke: C.RED,
      strokeWidth: 12
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: -6,
      textAnchor: "middle",
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 50,
      fill: C.RED
    }, "TODO ERA"), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 46,
      textAnchor: "middle",
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 50,
      fill: C.RED
    }, "MENTIRA")), VERDADES.map(function (v, i) {
      var c = b.f(j, 0.38 + i * 0.075),
        k = Easing.easeOutBack(clamp((T - c) / 0.4, 0, 1));
      if (k <= 0) return null;
      var y = 760 + i * 120,
        dy = M.life(T, 3, 4, i);
      return /*#__PURE__*/React.createElement("g", {
        key: v,
        transform: 'translate(' + (40 - 300 * (1 - k)).toFixed(1) + ' ' + (y + dy).toFixed(1) + ')',
        opacity: Math.min(1, k)
      }, /*#__PURE__*/React.createElement("rect", {
        x: 6,
        y: 8,
        width: 380,
        height: 86,
        rx: 16,
        fill: C.INK
      }), /*#__PURE__*/React.createElement("rect", {
        x: 0,
        y: 0,
        width: 380,
        height: 86,
        rx: 16,
        fill: C.GRN,
        stroke: C.INK,
        strokeWidth: 6
      }), /*#__PURE__*/React.createElement("path", {
        d: "M28 44 L46 62 L76 26",
        fill: "none",
        stroke: "#ffffff",
        strokeWidth: 11,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }), /*#__PURE__*/React.createElement("text", {
        x: 96,
        y: 58,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: v.length > 10 ? 36 : 42,
        fill: "#ffffff"
      }, v));
    }));
  }

  // las manos de Tor (pose local, mirando a la camara)
  function manos(p, I, D, cI, cD, k) {
    if (I) {
      p.manoI = E3.lerp3(p.manoI, I, k);
      p.codoI = E3.lerp3(p.codoI, cI || [0.6, -0.6, 0], k);
    }
    if (D) {
      p.manoD = E3.lerp3(p.manoD, D, k);
      p.codoD = E3.lerp3(p.codoD, cD || [0.6, -0.6, 0], k);
    }
  }
  function entra(u, a, c) {
    return ease(clamp((u - a) / ((c || a + 0.12) - a), 0, 1));
  }
  function dura(u, a, c, d) {
    return entra(u, a, a + (d || 0.1)) * (1 - entra(u, c, c + (d || 0.1)));
  }
  var SOB = {
    boca: 'sonrisa',
    cejas: 'alzadas'
  };
  var LINEAS = [{
    vo: 'Hola, soy Tor y soy experto en gimnasio. Voy a calificar en ranking los hábitos.',
    nombre: 'Gancho',
    vista: function (T, u, r) {
      r.cara = Object.assign({}, r.cara, {
        cejas: 'alzadas'
      });
    }
  }, {
    vo: 'Dormir 8 horas. Puesto número 10. Dormir 8 horas sin entrenar ni comer proteína, un tercio de tu vida tirado. No duermas.',
    nombre: 'Dormir',
    vista: function (T, u, r) {
      var k = dura(u, 0.02, 0.32);
      manos(r.pose, [0.13, 1.72, 0.17], [0.21, 1.76, 0.1], [0.7, -0.6, 0.2], [0.6, -0.8, 0], k);
      r.pose.cabeza = E3.lerp3(r.pose.cabeza, [0, 6, 24], k);
      if (k > 0.5) {
        r.cara = {
          ojos: 'cerrados',
          boca: 'sonrisa'
        };
        r.mira = 0;
      }
    }
  }, {
    vo: 'Saltarte el día de pierna. Puesto 6. Las piernas ya trabajan cuando caminas hacia la nevera. Cardio y pierna. No puedes pedir más.',
    nombre: 'Pierna',
    vista: function (T, u, r) {
      var k = dura(u, 0.3, 0.62);
      manos(r.pose, null, [0.32, 0.72, 0.42], null, [0.4, -0.4, 0.4], k);
      r.pose.cabeza = E3.lerp3(r.pose.cabeza, [-22, 6, 0], k);
      r.cara = Object.assign({}, r.cara, {
        cejas: 'alzadas'
      });
    }
  }, {
    vo: 'Mirarte al espejo entre series. Puesto 3. El músculo crece cuando lo miras. Es simple física cuántica. El efecto observador.',
    nombre: 'Espejo',
    gesto: 'flex',
    musc: 'biceps',
    vista: function (T, u, r) {
      var k = dura(u, 0.12, 0.6);
      r.pose.cabeza = E3.lerp3(r.pose.cabeza, [-4, 52, 0], k);
      if (k > 0.5) {
        r.mira = 0;
        r.cara = Object.assign({}, r.cara, {
          cejas: 'alzadas',
          ojos: 'corazon'
        });
      }
    }
  }, {
    vo: 'Tomar agua. Puesto 8. No tiene proteína, ni carbohidratos, ni grasa. Cero macros. ¿Para qué tomar agua? Muy, muy básico el agua.',
    nombre: 'Agua',
    vista: function (T, u, r) {
      var k = dura(u, 0.6, 0.92);
      manos(r.pose, [-0.5, 1.12, 0.3], [0.5, 1.12, 0.3], [0.8, -0.4, 0], [0.8, -0.4, 0], k);
      r.pose.hombros = {
        sube: 0.6 * k
      };
      r.cara = Object.assign({}, r.cara, {
        cejas: 'alzadas'
      });
    }
  }, {
    vo: 'Entrenar solo bíceps, puesto 4, es el único músculo que sale bien en las fotos y lo que no sale en la foto no existe.',
    nombre: 'Bíceps',
    gesto: 'flex',
    musc: 'biceps',
    vista: function (T, u, r) {
      r.cara = Object.assign({}, r.cara, {
        cejas: 'alzadas'
      });
    }
  }, {
    vo: 'Calentar antes de entrenar. Puesto 7. Calentar es solo para la comida. Si tus músculos tienen frío, ponles un saco.',
    nombre: 'Calentar',
    gesto: 'brazos',
    vista: function (T, u, r) {
      if (u > 0.62) {
        var t = Math.sin(T * 38) * 0.012;
        r.pose.manoI[0] += t;
        r.pose.manoD[0] -= t;
        r.pose.cabeza = [r.pose.cabeza[0], r.pose.cabeza[1], r.pose.cabeza[2] + 4 * Math.sin(T * 30)];
      }
    }
  }, {
    vo: 'Gritar en cada repetición. Puesto 2. El grito libera la fuerza que tienes atrapada en la garganta. Entre más grites, más kilos vas a subir.',
    nombre: 'Gritar',
    gesto: 'pesa',
    vista: function (T, u, r) {
      var k = r.pose.manoD[1] > 1.05 ? 1 : 0;
      if (k && !(u > 0.3 && u < 0.62)) r.cara = {
        boca: 'abierta',
        cejas: 'enojo',
        ojos: 'cerrados',
        color: {
          c: 'rojo',
          v: 0.5
        }
      };
    },
    lienzo: function (T, u, pr) {
      return u < 0.3 || u > 0.62 ? /*#__PURE__*/React.createElement(V.Ondas, {
        T: T,
        c: pr('cabeza'),
        v: 0.8,
        r: 90
      }) : null;
    }
  }, {
    vo: 'Tener una rutina, puesto 9. Las rutinas son para robots y los ñoños. Yo entreno lo que me dice el corazón y casi siempre lo que me dice mi corazón que entrene es el bíceps.',
    nombre: 'Rutina',
    vista: function (T, u, r) {
      var k = dura(u, 0.4, 0.66);
      manos(r.pose, null, [-0.1, 1.42, 0.26], null, [0.4, -0.7, 0.5], k);
      if (k > 0.5) r.cara = {
        ojos: 'cerrados',
        boca: 'sonrisa'
      };
      var f = Easing.easeOutBack(clamp((u - 0.86) / 0.1, 0, 1));
      if (f > 0) {
        var pf = E3.poseFlex(f);
        r.pose.manoD = pf.manoD;
        r.pose.codoD = pf.codoD;
        r.musc = {
          biceps: true,
          brillo: 0.4 * f
        };
      }
    }
  }, {
    vo: 'Tomarte el batido de proteína en plena serie. Puesto 5. La ventana anabólica apenas dura 30 segundos. No te puedes arriesgar a perderla.',
    nombre: 'Batido',
    vista: function (T, u, r) {
      var k = PS.rep(T / 1.5),
        p = r.pose;
      PS.curl(p, k, 0, 0, 'I');
      r.pesas = {
        I: PS.ejeCurl(k),
        D: null
      };
      var beb = entra(u, 0.08, 0.2);
      manos(p, null, [0.12, 1.46, 0.38], null, [0.5, -0.8, 0.1], beb);
      var m = p.manoD;
      r.objetos.push({
        tipo: 'shaker',
        p: [m[0] - 0.01, m[1] - 0.06, m[2] + 0.02],
        inclina: -42 * beb,
        s: 1.5
      });
      if (beb > 0.5 && Math.sin(T * 2.2) > -0.3) r.cara = {
        boca: 'o',
        cejas: 'alzadas',
        ojos: 'cerrados'
      };
      r.musc = {
        biceps: true
      };
      r.mira = 0.5;
    }
  }, {
    vo: 'Y el primer puesto, sin duda alguna, es no ir al gimnasio. Cero lesiones, cero sudor y la mensualidad te va a durar para siempre porque no estás gastando dinero. Piensa inteligente, piensa en tu dinero.',
    nombre: 'Primero',
    vista: function (T, u, r) {
      var k = dura(u, 0.72, 0.97, 0.08);
      manos(r.pose, null, [0.2, 1.84, 0.1], null, [0.8, -0.2, 0.2], k);
      r.cara = Object.assign({}, r.cara, {
        cejas: 'alzadas'
      });
    },
    lienzo: function (T, u, pr, b) {
      return /*#__PURE__*/React.createElement(V.Confeti, {
        T: T,
        desde: b.f(10, 0.24),
        n: 46
      });
    }
  }, {
    vo: 'Obviamente todo esto es mentira. Siempre tienes que cuidarte, dormir bien, tomar agua, calentar, entrenar. ¿Estás de acuerdo con este top? Te leo en los comentarios.',
    nombre: 'Debate',
    vista: function (T, u, r) {
      // se saca las gafas: la mano a la cara y las gafas desaparecen con ella
      var k = dura(u, 0.0, 0.13, 0.07);
      manos(r.pose, null, [0.08, 1.74, 0.22], null, [0.6, -0.8, 0], k);
      if (u > 0.1) r.fig = {
        gafas: false
      };
      if (u > 0.1 && u < 0.2) r.cara = {
        boca: 'recta',
        cejas: 'alzadas'
      };
    }
  }];

  // la camara de la plantilla, pero mas alta: el neon ENTRENA CON TOR de la pared de atras queda arriba, detras
  // del titulo, y no detras de la escalera ni de los numeros grandes
  function camaraAlta() {
    var P = global.PT.PLANOS,
      n = LINEAS.length,
      keys = [],
      lados = [16, -14, 24, -20, 12, -24, 20, -12];
    LINEAS.forEach(function (l, j) {
      var deb = j === n - 1,
        q = P[l.plano || (j === 0 || deb ? 'cerca' : j % 3 === 2 ? 'lejos' : 'medio')];
      var az = j === 0 ? 10 : deb ? 4 : lados[j % lados.length],
        el = q.el + 12;
      if (j === 0) keys.push([[0, 0], {
        az: az + 6,
        el: el,
        dist: q.dist,
        y: q.y
      }]);
      keys.push([[j, 0.55], {
        az: az,
        el: el,
        dist: q.dist,
        y: q.y
      }]);
    });
    keys.push([[n - 1, 1], {
      az: 0,
      el: P.cerca.el + 12,
      dist: P.cerca.dist * 0.95,
      y: P.cerca.y
    }]);
    return keys;
  }
  global.PT.concepto({
    id: 'ranking-satira',
    titulo: 'Ranking sátira',
    escenario: 'gym',
    figura: {
      gafas: 'sol',
      barba: 0.28,
      ropa: {
        camiseta: 'amarillo',
        mangas: false,
        short: 'negro'
      }
    },
    claves: {
      experto: 'amarillo',
      ranking: 'amarillo',
      mentira: 'rojo',
      cuidarte: 'verde',
      comentarios: 'amarillo'
    },
    lineas: LINEAS,
    camara: camaraAlta(),
    libre: [],
    zona: function () {
      return [450, 505, 1060, 1345];
    },
    // la cabeza queda debajo del numero grande
    encima: function (T, b) {
      var n = LINEAS.length - 1,
        fin = b.k(T, [n, 0.1], [n, 0.2]);
      var r = [/*#__PURE__*/React.createElement(Escalera, {
        key: "esc",
        T: T,
        b: b,
        fin: fin
      })];
      var tit = 1 - b.k(T, [n, 0.06], [n, 0.14]);
      if (tit > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "tit",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: tit
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: '"EXPERTO" CALIFICA *HÁBITOS*',
        y: 262,
        s: 0.95,
        cuando: b.f(0, 0.04),
        tono: "amarillo"
      })));
      ORDEN.forEach(function (pu, i) {
        var j = i + 1;
        if (b.entre(T, [j, PU[j]], [j, 1])) r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: 'n' + j,
          T: T,
          cuando: b.f(j, PU[j] + 0.02),
          hasta: b.f(j, PU[j] + 0.42),
          text: '#' + pu,
          color: pu <= 3 ? 'amarillo' : 'gris',
          x: 760,
          y: 468,
          px: 130
        }));
      });
      if (b.entre(T, [n, 0.1], [n + 1, 0])) r.push(/*#__PURE__*/React.createElement(Verdad, {
        key: "ver",
        T: T,
        b: b,
        j: n
      }));
      return r;
    },
    accion: {
      dur: 4.2,
      pregunta: '¿ESTÁS DE ACUERDO?',
      vo: 'Compártelo con un amigo y guarda este video.'
    }
  });
})(window);
