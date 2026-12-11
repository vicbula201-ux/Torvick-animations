/* GENERADO por compilar.js desde review-huevo.jsx — no editar a mano. */
/* ============================================================
   REVIEW DEL HUEVO — Tor reseña el huevo como si fuera un producto (plano secuencia, PT.concepto)
   Pedido del autor (diciembre de 2026): "Tor, review de lo que sea, sobre el huevo por ejemplo".
   Cada categoría con su nota y su dato:
   - Proteína: un huevo grande tiene unos 6 g de proteína, y casi la mitad está en la yema
     (USDA FoodData Central: clara 10,9 g y yema 15,9 g por 100 g; clara 33 g y yema 17 g).
   - Crudo: la proteína del huevo cocido se aprovecha un 91 %; la del crudo, un 51 %
     (Evenepoel y col., 1998, J Nutr: 5 personas con ileostomía, 25 g de proteína de huevo).
   - Colesterol: en tres cohortes de EE. UU. (215.618 personas), un huevo al día o más no se
     asoció con más enfermedad cardiovascular (Drouin-Chartier y col., 2020, BMJ).
   - Versatilidad y "no se pela solo": opinión de Tor (no es un dato).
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
  var A = global.REELS.ayudas;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var COLOR = {
    amarillo: C.YEL,
    rojo: C.RED,
    verde: C.GRN,
    gris: C.GRY
  };
  var MESA = {
    tipo: 'mesa',
    p: [0, 0, 0.5],
    ancho: 1.5,
    largo: 0.62,
    alto: 0.9
  };
  var SOBRE = 0.9; // altura del tablero

  // la tarjeta de la nota: la categoria, la nota grande (que entra con su "tin") y el dato con su fuente
  function Nota(o) {
    return function (T, cuando, hasta) {
      var w = 880,
        h = o.h || 300,
        kn = Easing.easeOutBack(clamp((T - cuando - 0.55) / 0.45, 0, 1));
      if (kn > 0) A.sonido(o.color === 'rojo' ? 'error' : 'tin', cuando + 0.6);
      var col = COLOR[o.color] || C.YEL;
      return /*#__PURE__*/React.createElement(PS.Tarjeta, {
        key: 'nota' + o.cat,
        T: T,
        cuando: cuando,
        hasta: hasta,
        y: 262,
        w: w,
        h: h,
        sombra: o.color || 'amarillo'
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 30,
        y: 58,
        text: o.cat
      }), /*#__PURE__*/React.createElement("text", {
        x: 34,
        y: 150,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: o.px || 52,
        fill: C.INK
      }, o.l1), o.l2 ? /*#__PURE__*/React.createElement("text", {
        x: 34,
        y: 206,
        fontFamily: FUENTE,
        fontWeight: 600,
        fontSize: 38,
        fill: "#5a534b"
      }, o.l2) : null, o.fuente ? /*#__PURE__*/React.createElement("text", {
        x: 34,
        y: h - 30,
        fontFamily: FUENTE,
        fontWeight: 700,
        fontSize: 28,
        fill: "#8a8278",
        letterSpacing: 1
      }, o.fuente) : null, o.barras ? o.barras.map(function (bb, i) {
        var y = 104 + i * 74,
          k = Easing.easeOutCubic(clamp((T - cuando - 0.3) / 0.9, 0, 1)),
          ancho = 330;
        return /*#__PURE__*/React.createElement("g", {
          key: i
        }, /*#__PURE__*/React.createElement("text", {
          x: 34,
          y: y + 42,
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 40,
          fill: C.INK
        }, bb.label), /*#__PURE__*/React.createElement("rect", {
          x: 200,
          y: y + 8,
          width: ancho,
          height: 46,
          rx: 23,
          fill: "#EFEBE4",
          stroke: C.INK,
          strokeWidth: 4
        }), /*#__PURE__*/React.createElement("rect", {
          x: 200,
          y: y + 8,
          width: Math.max(46, ancho * bb.v * k),
          height: 46,
          rx: 23,
          fill: COLOR[bb.color],
          stroke: C.INK,
          strokeWidth: 4
        }), /*#__PURE__*/React.createElement("text", {
          x: 200 + ancho + 18,
          y: y + 44,
          fontFamily: "'Archivo Black', sans-serif",
          fontSize: 36,
          fill: C.INK,
          opacity: k
        }, bb.valor));
      }) : null, kn > 0 ? /*#__PURE__*/React.createElement("g", {
        transform: 'translate(' + (w - 120) + ' ' + (h / 2 + 4) + ') scale(' + kn.toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement("circle", {
        cx: 6,
        cy: 8,
        r: 92,
        fill: C.INK
      }), /*#__PURE__*/React.createElement("circle", {
        cx: 0,
        cy: 0,
        r: 92,
        fill: col,
        stroke: C.INK,
        strokeWidth: 7
      }), /*#__PURE__*/React.createElement("text", {
        x: 0,
        y: 18,
        textAnchor: "middle",
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: o.nota.length > 1 ? 74 : 92,
        fill: o.color === 'rojo' || o.color === 'verde' ? '#ffffff' : C.INK
      }, o.nota), /*#__PURE__*/React.createElement("text", {
        x: 0,
        y: 62,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 30,
        fill: o.color === 'rojo' || o.color === 'verde' ? '#ffffff' : C.INK
      }, "DE 10")) : null);
    };
  }

  // las manos de Tor: el huevo en la derecha (lo muestra a la camara), la sarten, o pelandolo con las dos
  function mano(p, que, pos, codo, k) {
    p['mano' + que] = E3.lerp3(p['mano' + que], pos, k);
    if (codo) p['codo' + que] = E3.lerp3(p['codo' + que] || [0.6, -0.4, 0], codo, k);
  }
  var EN_MESA = [0.28, SOBRE + 0.045, 0.42],
    MUESTRA = [0.2, 1.52, 0.36];
  // el huevo va en la mano (un poco por encima de la palma) o apoyado en la mesa
  function huevo(r, p, enMano) {
    r.objetos.push({
      tipo: 'huevo',
      p: enMano ? [p[0], p[1] + 0.06, p[2] + 0.03] : p,
      s: 1.45
    });
  }
  // la sarten con el huevo frito (en la mesa, o en la mano con el huevo saltando)
  function sarten(r, c, salto) {
    r.objetos.push({
      tipo: 'sarten',
      p: c,
      s: 1.2
    });
    r.objetos.push({
      tipo: 'huevo',
      frito: true,
      p: [c[0], c[1] + 0.03 + 0.32 * (salto || 0), c[2]],
      s: 1.3,
      giro: 300 * (salto || 0)
    });
  }
  var SARTEN_MESA = [0.36, SOBRE + 0.02, 0.6];
  var LINEAS = [{
    vo: 'En este video voy a hablar sobre el huevo.',
    gesto: 'explica',
    nombre: 'Gancho',
    vista: function (T, u, r) {
      var reposo = r.pose.manoD;
      var hm = u < 0.1 ? E3.lerp3(reposo, EN_MESA, Easing.easeInOutSine(u / 0.1)) : E3.lerp3(EN_MESA, MUESTRA, Easing.easeInOutCubic(clamp((u - 0.1) / 0.3, 0, 1)));
      mano(r.pose, 'D', hm, [0.6, -0.6, 0.1], 1);
      if (u < 0.1) huevo(r, EN_MESA, false);else huevo(r, hm, true);
      sarten(r, SARTEN_MESA, 0);
      r.cara = {
        ojos: 'grandes',
        boca: u > 0.5 ? 'sonrisa' : 'o',
        cejas: 'alzadas'
      };
    }
  }, {
    vo: 'Aporta unos 6 gramos de proteína por huevo, y casi la mitad está en la yema. 8 de 10.',
    gesto: 'explica',
    nombre: 'Proteína',
    tarjeta: {
      tipo: 'propia',
      C: Nota({
        cat: 'PROTEÍNA',
        l1: '6 G POR HUEVO',
        l2: 'Casi la mitad, en la yema',
        nota: '8',
        fuente: 'USDA FOODDATA CENTRAL'
      })
    },
    vista: function (T, u, r) {
      mano(r.pose, 'D', E3.lerp3(MUESTRA, [0.24, 1.42, 0.34], Easing.easeInOutSine(clamp(u / 0.2, 0, 1))), [0.6, -0.6, 0.1], 1);
      huevo(r, r.pose.manoD, true);
      sarten(r, SARTEN_MESA, 0);
    }
  }, {
    vo: '¿Qué pasa si te comes el huevo crudo, como en las películas? Pues que desaprovechas toda su proteína. Si te lo comes cocido, aprovechas el 91 % de su proteína. Si te lo comes crudo, apenas el 51 %.',
    gesto: 'explica',
    nombre: 'Crudo',
    marca: 'x',
    tarjeta: {
      tipo: 'propia',
      C: Nota({
        cat: 'CRUDO',
        h: 320,
        barras: [{
          label: 'COCIDO',
          v: 0.91,
          color: 'verde',
          valor: '91 %'
        }, {
          label: 'CRUDO',
          v: 0.51,
          color: 'rojo',
          valor: '51 %'
        }],
        nota: '2',
        color: 'rojo',
        fuente: 'EVENEPOEL Y COL., 1998'
      })
    },
    vista: function (T, u, r) {
      // lo acerca a la boca como para tomarlo crudo... y se arrepiente
      var k = Easing.easeInOutSine(clamp(u / 0.25, 0, 1)) * (1 - Easing.easeInOutSine(clamp((u - 0.38) / 0.15, 0, 1)));
      mano(r.pose, 'D', E3.lerp3([0.24, 1.42, 0.34], [0.07, 1.64, 0.3], k), [0.6, -0.6, 0.1], 1);
      huevo(r, r.pose.manoD, true);
      sarten(r, SARTEN_MESA, 0);
      r.cara = u < 0.35 ? Object.assign({
        cejas: 'alzadas'
      }, PS.boca(0.4, 'o')) : {
        cejas: 'triste',
        boca: 'ondulada',
        mejillas: false
      };
      if (u > 0.35) {
        var no = Math.sin(clamp((u - 0.38) / 0.3, 0, 1) * Math.PI * 4) * 14;
        r.pose.cabeza = [r.pose.cabeza[0], r.pose.cabeza[1] + no, r.pose.cabeza[2]];
      }
    }
  }, {
    vo: '¿Y qué hay del colesterol? ¿Es cierto que el huevo sube el colesterol? En un estudio de 2020, en más de 200.000 personas, se encontró que un huevo al día no se asoció con enfermedad al corazón.',
    gesto: 'explica',
    nombre: 'Colesterol',
    marca: 'visto',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Drouin-Chartier y col., 2020',
      detalle: '215 mil personas · 1 huevo al día'
    },
    vista: function (T, u, r) {
      var k = Easing.easeInOutSine(clamp(u / 0.2, 0, 1)),
        d = Easing.easeInOutSine(clamp((u - 0.22) / 0.15, 0, 1));
      var hm = E3.lerp3(E3.lerp3([0.24, 1.42, 0.34], EN_MESA, k), r.pose.manoD, d);
      mano(r.pose, 'D', hm, [0.6, -0.5, 0.1], 1);
      huevo(r, u < 0.2 ? hm : EN_MESA, u < 0.2);
      sarten(r, SARTEN_MESA, 0);
    }
  }, {
    vo: 'El huevo es un alimento muy versátil. Te lo puedes comer frito, cocido, revuelto, en tortilla. Yo le doy un sólido 10 de 10.',
    gesto: 'explica',
    nombre: 'Versatilidad',
    tarjeta: {
      tipo: 'propia',
      C: Nota({
        cat: 'VERSATILIDAD',
        l1: 'FRITO · COCIDO',
        l2: 'Revuelto · en tortilla',
        nota: '10',
        color: 'verde'
      })
    },
    vista: function (T, u, r) {
      // agarra la sarten y salta el huevo frito dos veces
      var k = Easing.easeInOutSine(clamp(u / 0.18, 0, 1));
      var salto = 0;
      [0.4, 0.72].forEach(function (s0) {
        var q = clamp((u - s0) / 0.16, 0, 1);
        salto = Math.max(salto, Math.sin(Math.PI * q));
      });
      var mango = [SARTEN_MESA[0] + 0.33, SARTEN_MESA[1] + 0.02, SARTEN_MESA[2]];
      var hm = E3.lerp3(mango, [0.56, 1.12 + 0.05 * salto, 0.42], k);
      mano(r.pose, 'D', hm, [0.6, -0.7, 0.1], 1);
      sarten(r, [hm[0] - 0.33, hm[1] - 0.02, hm[2]], salto);
      huevo(r, EN_MESA, false);
      r.cara = {
        cejas: 'alzadas',
        boca: 'sonrisa'
      };
    }
  }, {
    vo: 'Bueno, mentiras. Le voy a dar un 9 de 10. Y le quito un punto por la simple razón de que no se puede pelar solo.',
    gesto: 'explica',
    nombre: 'Nota final',
    tarjeta: {
      tipo: 'grande',
      texto: '9/10',
      color: 'amarillo',
      px: 190,
      y: 560
    },
    vista: function (T, u, r) {
      // levanta el huevo (nota final) y despues lo pela con las dos manos, frustrado
      var k1 = Easing.easeInOutSine(clamp(u / 0.15, 0, 1)),
        k = Easing.easeInOutSine(clamp((u - 0.45) / 0.15, 0, 1)),
        w = Math.sin(T * 16) * 0.012 * k;
      var hm = E3.lerp3(E3.lerp3(r.pose.manoD, MUESTRA, k1), [0.07 - w, 1.25, 0.36], k);
      mano(r.pose, 'D', hm, [0.6, -0.6, 0.15], 1);
      mano(r.pose, 'I', [-0.06 + w, 1.24, 0.36], [-0.6, -0.6, 0.2], k);
      huevo(r, k > 0.5 ? [0.005, 1.29, 0.39] : hm, k <= 0.5);
      sarten(r, SARTEN_MESA, 0);
      if (k > 0.3) r.cara = {
        cejas: 'enojo',
        boca: 'dientes'
      };
    }
  }, {
    vo: '¿Y a ti cómo te gusta comer huevo? Te leo en los comentarios.',
    nombre: 'Debate',
    tarjeta: {
      tipo: 'encuesta',
      pregunta: '¿CÓMO TE GUSTAN?',
      a: {
        text: 'FRITOS',
        color: 'amarillo'
      },
      b: {
        text: 'COCIDOS',
        color: 'verde'
      }
    },
    vista: function (T, u, r) {
      huevo(r, EN_MESA, false);
      sarten(r, SARTEN_MESA, 0);
    }
  }];
  global.PT.concepto({
    id: 'review-huevo',
    titulo: 'Review del huevo',
    escenario: 'cocina',
    rotulo: 'REVIEW: *EL HUEVO*',
    claves: {
      huevo: 'amarillo',
      proteína: 'amarillo',
      crudo: 'rojo',
      desaprovechas: 'rojo',
      '51': 'rojo',
      cocido: 'verde',
      '91': 'verde',
      colesterol: 'rojo',
      versátil: 'verde',
      mentiras: 'rojo',
      '9': 'amarillo',
      comentarios: 'amarillo'
    },
    lineas: LINEAS,
    camara: [[[0, 0], {
      az: 8,
      el: 6,
      dist: 3.4,
      y: 1.42
    }], [[0, 0.6], {
      az: 4,
      el: 6,
      dist: 3.2,
      y: 1.45
    }], [[1, 0.55], {
      az: -14,
      el: 7,
      dist: 4.6,
      y: 1.2
    }], [[2, 0.55], {
      az: 18,
      el: 6,
      dist: 4.4,
      y: 1.25
    }], [[3, 0.55], {
      az: -10,
      el: 8,
      dist: 4.8,
      y: 1.15
    }], [[4, 0.55], {
      az: 22,
      el: 9,
      dist: 4.4,
      y: 1.15
    }], [[5, 0.55], {
      az: -6,
      el: 7,
      dist: 4.4,
      y: 1.2
    }], [[6, 1], {
      az: 2,
      el: 6,
      dist: 3.8,
      y: 1.3
    }]],
    libre: [[[0, 0], [0, 0.85]]],
    vista: function (T, b, cam, ex, out) {
      // la mesa y un par de huevos mas en la mesa
      out.objetos.push(MESA, {
        tipo: 'huevo',
        p: [-0.46, SOBRE + 0.045, 0.56],
        s: 1.45
      }, {
        tipo: 'huevo',
        p: [-0.36, SOBRE + 0.045, 0.64],
        s: 1.45,
        giro: 40,
        ladea: 70
      });
    },
    accion: {
      dur: 4.2,
      pregunta: '¿FRITOS O COCIDOS?',
      vo: ''
    }
  });
})(window);
