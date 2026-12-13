/* GENERADO por compilar.js desde veganos.jsx — no editar a mano. */
/* ============================================================
   ¿QUE LE PASA A TU CUERPO SI ERES VEGETARIANO O VEGANO? — plano secuencia (PS)
   Tor en el supermercado: lo bueno (el corazon), lo malo (la B12, los huesos), el
   hierro y el omega 3, el musculo (crece igual si llegas a tu proteina), las fuentes
   de proteina y la creatina.
   Evidencia:
   - Tong TYN, Appleby PN, Bradbury KE, y col. Risks of ischaemic heart disease and stroke
     in meat eaters, fish eaters, and vegetarians over 18 years of follow-up: results from
     the prospective EPIC-Oxford study. BMJ. 2019;366:l4897. Vegetarianos: 22 % menos
     enfermedad coronaria (y algo mas de derrame cerebral).
   - Tong TYN, Appleby PN, Armstrong MEG, y col. Vegetarian and vegan diets and risks of
     total and site-specific fractures: results from the prospective EPIC-Oxford study.
     BMC Med. 2020;18:353. Veganos: 43 % mas fracturas que los que comen carne.
   - Melina V, Craig W, Levin S. Position of the Academy of Nutrition and Dietetics:
     vegetarian diets. J Acad Nutr Diet. 2016;116(12):1970-1980. La B12 casi solo viene de
     alimentos de origen animal; los veganos necesitan suplemento o alimentos fortificados.
   - Hevia-Larrain V, Gualano B, Longobardi I, y col. High-protein plant-based diet versus a
     protein-matched omnivorous diet to support resistance training adaptations: a
     comparison between habitual vegans and omnivores. Sports Med. 2021;51(6):1317-1330.
     Con la misma proteina (1,6 g/kg), ganaron musculo y fuerza igual (12 semanas).
   - Burke DG, Chilibeck PD, Parise G, y col. Effect of creatine and weight training on
     muscle creatine and performance in vegetarians. Med Sci Sports Exerc.
     2003;35(11):1946-1955. Los vegetarianos parten con menos creatina en el musculo y
     ganaron mas con el suplemento.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var V = global.V,
    E3 = global.E3,
    PS = global.PS,
    P = global.P,
    N = global.N;
  var Easing = global.Easing,
    clamp = global.clamp;
  var A = global.REELS.ayudas;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var ZONA_TARJETA = [70, 660, 1010, 1330];
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 3.8,
    vo: '¿Qué le pasaría a tu cuerpo si te vuelves vegetariano o vegano?'
  }, {
    nombre: 'Lo bueno',
    dur: 6.4,
    vo: 'En un estudio de 2019 se encontró que los vegetarianos tuvieron un 22 % menos de enfermedad del corazón. Aunque en ese mismo estudio tuvieron un poco más de derrames cerebrales.'
  }, {
    nombre: 'B12',
    dur: 6.8,
    vo: 'Lo malo es la vitamina B12, que casi siempre viene de la carne, los huevos y la leche. Si eres vegetariano, puedes consumirla de los huevos y de la leche. Si eres vegano, tómala en suplemento.'
  }, {
    nombre: 'Huesos',
    dur: 6.0,
    vo: 'Y en ese mismo grupo, los veganos tuvieron un 43 % más probabilidades de fracturas. ¿Por qué? Porque no consumieron la cantidad necesaria de calcio y vitamina D.'
  }, {
    nombre: 'Hierro y omega',
    dur: 6.0,
    vo: 'El hierro de las plantas se absorbe peor. Acompáñalo siempre con vitamina C. Y el omega 3 trata de encontrarlo en las algas.'
  }, {
    nombre: 'Músculo',
    dur: 6.0,
    vo: 'En un estudio de 2021 comparó veganos y omnívoros comiendo la misma cantidad de proteína, ganando músculo por igual.'
  }, {
    nombre: 'Proteína',
    dur: 5.0,
    vo: 'La clave siempre está en incluir proteína en tus comidas. Trátalo de incluir con legumbres, soya, tofu y si hace falta un batido de proteína.'
  }, {
    nombre: 'Creatina',
    dur: 5.0,
    vo: 'Y la creatina, los vegetarianos y los veganos tienen menos creatina en el músculo. Es por eso que también te convendría tomar creatina por aparte.'
  }, {
    nombre: 'Debate final',
    dur: 3.8,
    vo: '¿Y tú, eres más team carne o team plantas? Te leo en los comentarios.'
  }];

  // un icono que flota con su etiqueta (entra con rebote, respira y sale)
  function Flota(props) {
    var T = props.T,
      e = Easing.easeOutBack(clamp((T - props.cuando) / 0.45, 0, 1)),
      s = props.hasta != null ? clamp((T - props.hasta) / 0.35, 0, 1) : 0;
    if (e <= 0 || s >= 1) return null;
    var Comp = props.C;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: props.x,
        top: props.y + global.M.life(T, 3, 8, props.fase || 0),
        opacity: 1 - s,
        transform: 'scale(' + (e * (1 - 0.3 * s)).toFixed(3) + ')',
        transformOrigin: '50% 50%',
        textAlign: 'center',
        width: props.w || 200
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Comp, {
      s: props.s || 0.6,
      color: props.color,
      lleno: props.lleno
    })), props.label ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-block',
        marginTop: 4,
        background: props.fondo || C.INK,
        color: props.fondo === C.YEL ? C.INK : '#ffffff',
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 30,
        letterSpacing: 1,
        padding: '4px 14px',
        borderRadius: 24
      }
    }, props.label) : null, props.tacha ? /*#__PURE__*/React.createElement("svg", {
      width: 200,
      height: 200,
      style: {
        position: 'absolute',
        left: 0,
        top: -10,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 40 30 L 160 150 M 160 30 L 40 150",
      stroke: C.RED,
      strokeWidth: 18,
      strokeLinecap: "round"
    })) : null);
  }
  // una pastilla de texto suelta (para lo que no tiene icono: vitamina C, algas, soya)
  function Texto(props) {
    var T = props.T,
      e = Easing.easeOutBack(clamp((T - props.cuando) / 0.45, 0, 1)),
      s = props.hasta != null ? clamp((T - props.hasta) / 0.35, 0, 1) : 0;
    if (e <= 0 || s >= 1) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: props.x,
        top: props.y + global.M.life(T, 3, 6, props.fase || 0),
        opacity: 1 - s,
        transform: 'scale(' + e.toFixed(3) + ')',
        transformOrigin: '0 50%',
        background: props.fondo || C.YEL,
        color: props.fondo && props.fondo !== C.YEL ? '#ffffff' : C.INK,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: props.px || 44,
        padding: '8px 22px',
        borderRadius: 34,
        border: '6px solid ' + C.INK,
        boxShadow: '8px 8px 0 ' + C.INK,
        whiteSpace: 'nowrap'
      }
    }, props.text);
  }
  PS.video({
    id: 'veganos',
    titulo: '¿Qué le pasa a tu cuerpo si eres vegetariano o vegano? (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      vegetariano: 'verde',
      vegano: 'verde',
      vegetarianos: 'verde',
      veganos: 'verde',
      bueno: 'verde',
      corazón: 'verde',
      malo: 'rojo',
      derrames: 'rojo',
      b12: 'rojo',
      suplemento: 'amarillo',
      fracturas: 'rojo',
      calcio: 'amarillo',
      hierro: 'amarillo',
      algas: 'verde',
      igual: 'verde',
      proteína: 'amarillo',
      creatina: 'amarillo',
      plantas: 'verde',
      carne: 'rojo'
    },
    camara: [[[0, 0], {
      az: 14,
      el: 3,
      dist: 3.4,
      y: 1.5,
      dx: 0.2,
      dz: 0
    }], [[0, 0.85], {
      az: 22,
      el: 5,
      dist: 5.0,
      y: 1.2,
      dx: 0.4,
      dz: 0
    }], [[1, 0.5], {
      az: 34,
      el: 5,
      dist: 5.2,
      y: 1.2,
      dx: 0.5,
      dz: 0
    }], [[2, 0.5], {
      az: 12,
      el: 5,
      dist: 5.0,
      y: 1.2,
      dx: 0.5,
      dz: 0
    }], [[3, 0.5], {
      az: -16,
      el: 5,
      dist: 5.2,
      y: 1.2,
      dx: 0.4,
      dz: 0
    }], [[4, 0.5], {
      az: 10,
      el: 5,
      dist: 5.0,
      y: 1.2,
      dx: 0.5,
      dz: 0
    }], [[5, 0.5], {
      az: 30,
      el: 4,
      dist: 4.8,
      y: 1.3,
      dx: 0.3,
      dz: 0
    }], [[6, 0.5], {
      az: 6,
      el: 5,
      dist: 5.2,
      y: 1.2,
      dx: 0.5,
      dz: 0
    }], [[7, 0.5], {
      az: 26,
      el: 5,
      dist: 5.0,
      y: 1.2,
      dx: 0.5,
      dz: 0
    }], [[8, 0.4], {
      az: 18,
      el: 4,
      dist: 4.6,
      y: 1.3,
      dx: 0.3,
      dz: 0
    }], [[8, 1], {
      az: 20,
      el: 4,
      dist: 4.4,
      y: 1.3,
      dx: 0.3,
      dz: 0
    }]],
    libre: [[[0, 0], [0, 0.6]]],
    golpes: [[1, 0.9], [3, 0.5], [8, 0.74]],
    zona: function (T, b) {
      if (b.entre(T, [1, 0.0], [8, 0.0]) || b.entre(T, [8, 0.25], [8, 1.01])) return [520, 660, 1010, 1330];
      return [300, 420, 1010, 1330];
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0;
      var p = PS.depie(T, {
          x: 0,
          gesto: 0.6 + 0.4 * Math.sin(T * 0.9),
          lado: 1
        }),
        cara = PS.boca(abre, 'sonrisa'),
        musc = null;
      if (T < b.f(1, 0)) {
        cara = PS.boca(abre, 'o');
        cara.cejas = 'alzadas';
      }
      if (b.entre(T, [2, 0], [4, 0])) {
        cara = PS.boca(abre, 'recta');
        cara.cejas = 'triste';
      }
      if (b.entre(T, [5, 0.72], [6, 0.12])) {
        var fl = b.k(T, [5, 0.74], [5, 0.88], Easing.easeOutBack) * (1 - b.k(T, [6, 0.0], [6, 0.1]));
        p = PS.mezclar(p, Object.assign(E3.poseFlex(1), {
          cadera: [0, 1.0, 0],
          pieI: [-0.2, 0.115, 0.02],
          pieD: [0.2, 0.115, 0.02]
        }), fl);
        musc = {
          biceps: true,
          pecho: true,
          abdomen: true,
          brillo: 0.5 * fl
        };
        cara.ojos = 'grandes';
      }
      if (T > b.f(8, 0.3)) PS.senalar(p, cam, b.k(T, [8, 0.5], [8, 0.68]) * (1 - b.k(T, [8, 0.88], [8, 1])), 1);
      PS.mirarCamara(p, cam, 0.85);
      return {
        figuras: [{
          quien: 'tor',
          pose: p,
          musc: musc,
          cara: cara
        }],
        objetos: [],
        escenario: 'super'
      };
    },
    lienzo: function (T, b, pr) {
      var r = [];
      if (b.entre(T, [5, 0.78], [6, 0.06])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "br"
      }, E3.brilla(T, pr, ['m:biceps:0', 'm:biceps:1'], 0.9, true, 70)));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [];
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
        text: "\xBFVEGETARIANO O *VEGANO*?",
        y: 300,
        s: 1.0,
        cuando: b.f(0, 0.04)
      })));
      // gancho: la carne se tacha y aparece el brocoli
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "g1",
        T: T,
        C: N.COMIDA.carne,
        x: 40,
        y: 700,
        cuando: b.f(0, 0.28),
        hasta: b.f(0, 0.95),
        s: 0.85,
        tacha: T > b.f(0, 0.62),
        w: 240
      }));
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "g2",
        T: T,
        C: N.COMIDA.brocoli,
        x: 40,
        y: 1000,
        cuando: b.f(0, 0.66),
        hasta: b.f(0, 0.95),
        s: 0.85,
        fase: 1,
        w: 240
      }));
      // lo bueno
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e1",
        T: T,
        cuando: b.f(1, 0.05),
        hasta: b.f(1, 0.97),
        autor: "Tong y col., 2019",
        detalle: "Vegetarianos: 22 % menos enfermedad del coraz\xF3n",
        sombra: "verde",
        w: 900
      }));
      if (b.entre(T, [1, 0.48], [1, 0.9])) r.push(/*#__PURE__*/React.createElement("div", {
        key: "cor",
        style: {
          position: 'absolute',
          left: 120,
          top: 820 + global.M.life(T, 2.6, 8),
          transform: 'scale(' + (Easing.easeOutBack(clamp((T - b.f(1, 0.5)) / 0.45, 0, 1)) * (1 - b.k(T, [1, 0.8], [1, 0.88]))).toFixed(3) + ')'
        }
      }, /*#__PURE__*/React.createElement(P.Corazon, {
        s: 1.5,
        beat: 1 + 0.08 * Math.max(0, Math.sin(T * 7))
      })));
      r.push(/*#__PURE__*/React.createElement(A.Bien, {
        key: "v1",
        T: T,
        x: 300,
        y: 820,
        cuando: b.f(1, 0.58),
        hasta: b.f(1, 0.8),
        s: 0.6
      }));
      r.push(/*#__PURE__*/React.createElement(Texto, {
        key: "der",
        T: T,
        x: 40,
        y: 1110,
        cuando: b.f(1, 0.87),
        hasta: b.f(1, 0.99),
        text: "UN POCO M\xC1S DE DERRAMES",
        fondo: C.RED,
        px: 40
      }));
      if (b.entre(T, [1, 0.84], [2, 0.05])) r.push(/*#__PURE__*/React.createElement("div", {
        key: "cer",
        style: {
          position: 'absolute',
          left: 80,
          top: 790 + global.M.life(T, 2.8, 8),
          transform: 'scale(' + (Easing.easeOutBack(clamp((T - b.f(1, 0.86)) / 0.45, 0, 1)) * (1 - b.k(T, [1, 0.98], [2, 0.05]))).toFixed(3) + ')'
        }
      }, /*#__PURE__*/React.createElement(P.Cerebro, {
        s: 0.42,
        on: 0,
        T: T
      })));
      r.push(/*#__PURE__*/React.createElement(A.Mal, {
        key: "x0",
        T: T,
        x: 300,
        y: 820,
        cuando: b.f(1, 0.9),
        hasta: b.f(1, 0.99),
        s: 0.6
      }));
      // la B12
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "b12",
        T: T,
        cuando: b.f(2, 0.04),
        hasta: b.f(2, 0.97),
        n: "!",
        titulo: "LA B12",
        sub: "CARNE, HUEVOS Y LECHE",
        color: "rojo",
        sombra: "rojo"
      }));
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "c1",
        T: T,
        C: N.COMIDA.carne,
        x: 40,
        y: 600,
        cuando: b.f(2, 0.3),
        hasta: b.f(2, 0.64),
        s: 0.78,
        label: "CARNE",
        tacha: T > b.f(2, 0.52),
        w: 240
      }));
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "c2",
        T: T,
        C: N.COMIDA.huevo,
        x: 40,
        y: 830,
        cuando: b.f(2, 0.36),
        hasta: b.f(2, 0.85),
        s: 0.78,
        label: "HUEVOS",
        tacha: T > b.f(2, 0.81),
        fase: 1,
        w: 240
      }));
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "c3",
        T: T,
        C: N.COMIDA.leche,
        x: 40,
        y: 1060,
        cuando: b.f(2, 0.42),
        hasta: b.f(2, 0.85),
        s: 0.78,
        label: "LECHE",
        tacha: T > b.f(2, 0.81),
        fase: 2,
        w: 240
      }));
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "cap",
        T: T,
        C: N.ICONOS.capsula,
        x: 40,
        y: 820,
        cuando: b.f(2, 0.87),
        hasta: b.f(2, 0.99),
        s: 1.2,
        color: "rojo",
        label: "B12 EN SUPLEMENTO",
        fondo: C.RED,
        w: 380
      }));
      // los huesos
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e2",
        T: T,
        cuando: b.f(3, 0.04),
        hasta: b.f(3, 0.57),
        autor: "Tong y col., 2020",
        detalle: "Veganos: 43 % m\xE1s fracturas",
        sombra: "rojo"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "pq",
        T: T,
        cuando: b.f(3, 0.6),
        hasta: b.f(3, 0.84),
        text: "\xBFPOR QU\xC9?",
        px: 110,
        y: 470,
        color: "amarillo"
      }));
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "hue",
        T: T,
        C: N.ICONOS.hueso,
        x: 40,
        y: 760,
        cuando: b.f(3, 0.2),
        hasta: b.f(3, 0.97),
        s: 1.15,
        tacha: false,
        w: 300
      }));
      r.push(/*#__PURE__*/React.createElement(A.Mal, {
        key: "x1",
        T: T,
        x: 110,
        y: 800,
        cuando: b.f(3, 0.5),
        hasta: b.f(3, 0.8),
        s: 0.65
      }));
      r.push(/*#__PURE__*/React.createElement(Texto, {
        key: "cal",
        T: T,
        x: 40,
        y: 1090,
        cuando: b.f(3, 0.85),
        hasta: b.f(3, 0.98),
        text: "CALCIO + VITAMINA D",
        px: 42,
        fondo: C.GRN
      }));
      // hierro y omega 3
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "hie",
        T: T,
        cuando: b.f(4, 0.04),
        hasta: b.f(4, 0.97),
        n: "Fe",
        titulo: "EL HIERRO",
        sub: "CON VITAMINA C SE ABSORBE MEJOR"
      }));
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "esp",
        T: T,
        C: N.COMIDA.espinaca,
        x: 40,
        y: 700,
        cuando: b.f(4, 0.15),
        hasta: b.f(4, 0.56),
        s: 0.95,
        label: "HOJAS VERDES",
        w: 300
      }));
      r.push(/*#__PURE__*/React.createElement(Texto, {
        key: "vc",
        T: T,
        x: 40,
        y: 1040,
        cuando: b.f(4, 0.43),
        hasta: b.f(4, 0.56),
        text: "+ VITAMINA C"
      }));
      r.push(/*#__PURE__*/React.createElement(Texto, {
        key: "om",
        T: T,
        x: 40,
        y: 900,
        cuando: b.f(4, 0.62),
        hasta: b.f(4, 0.98),
        text: "OMEGA 3: ALGAS",
        fondo: C.GRN
      }));
      // el musculo
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e3",
        T: T,
        cuando: b.f(5, 0.04),
        hasta: b.f(5, 0.72),
        autor: "Hevia-Larra\xEDn y col., 2021",
        detalle: "Misma prote\xEDna: mismo m\xFAsculo",
        sombra: "verde"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Barras, {
        key: "b1",
        T: T,
        cuando: b.f(5, 0.74),
        hasta: b.f(6, 0.03),
        titulo: "M\xDASCULO EN 12 SEMANAS",
        sombra: "verde",
        items: [{
          label: 'VEGANOS',
          v: 0.82,
          color: 'verde',
          valor: 'IGUAL'
        }, {
          label: 'CARNE',
          v: 0.82,
          color: 'amarillo',
          valor: 'IGUAL'
        }]
      }));
      // la proteina
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "pro",
        T: T,
        cuando: b.f(6, 0.04),
        hasta: b.f(6, 0.97),
        n: "\u2713",
        titulo: "PROTE\xCDNA EN TUS COMIDAS",
        color: "verde",
        sombra: "verde"
      }));
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "p1",
        T: T,
        C: N.COMIDA.legumbres,
        x: 40,
        y: 620,
        cuando: b.f(6, 0.5),
        hasta: b.f(6, 0.97),
        s: 0.72,
        label: "LEGUMBRES",
        w: 240
      }));
      r.push(/*#__PURE__*/React.createElement(Texto, {
        key: "p2",
        T: T,
        x: 60,
        y: 850,
        cuando: b.f(6, 0.58),
        hasta: b.f(6, 0.97),
        text: "SOYA",
        fondo: C.YEL
      }));
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "p3",
        T: T,
        C: N.COMIDA.tofu,
        x: 40,
        y: 940,
        cuando: b.f(6, 0.64),
        hasta: b.f(6, 0.97),
        s: 0.72,
        label: "TOFU",
        fase: 1,
        w: 240
      }));
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "p4",
        T: T,
        C: N.ICONOS.bote,
        x: 40,
        y: 1170,
        cuando: b.f(6, 0.85),
        hasta: b.f(6, 0.97),
        s: 0.72,
        label: "BATIDO",
        color: "verde",
        fase: 2,
        w: 240
      }));
      // la creatina
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e4",
        T: T,
        cuando: b.f(7, 0.04),
        hasta: b.f(7, 0.97),
        autor: "Burke y col., 2003",
        detalle: "Vegetarianos: menos creatina en el m\xFAsculo",
        sombra: "verde",
        w: 860
      }));
      r.push(/*#__PURE__*/React.createElement(Flota, {
        key: "cre",
        T: T,
        C: N.ICONOS.cuchara,
        x: 40,
        y: 760,
        cuando: b.f(7, 0.7),
        hasta: b.f(7, 0.97),
        s: 1.2,
        lleno: 1,
        label: "CREATINA",
        fondo: C.YEL,
        w: 320
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(8, 0.28),
        pregunta: "\xBFCARNE O PLANTAS?",
        a: {
          text: 'CARNE',
          color: 'rojo'
        },
        b: {
          text: 'PLANTAS',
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
        cuando: b.f(8, 0.72),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CARNE O PLANTAS?',
      vo: ''
    },
    cierreVo: '¿Quieres ver más videos similares? Sígueme para más contenido.'
  });
})(window);
