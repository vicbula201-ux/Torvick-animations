/* GENERADO por compilar.js desde delicioso.jsx — no editar a mano. */
/* ============================================================
   EJERCICIOS PARA EL DELICIOSO — plano secuencia (PT.concepto)
   Pedido del autor (diciembre de 2026), con un video de referencia: cada ejercicio con sus
   series en grande ("3x15"). Con buen gusto: nada explícito, el chiste es el título y la
   novia que aprueba al final. Los datos y sus estudios:
   - Kegel (suelo pélvico): en un ensayo con 55 hombres con disfunción eréctil, con ejercicios
     de suelo pélvico (enseñados por fisioterapeuta, con biorretroalimentación) el 40 % recuperó
     una erección normal a los 6 meses (Dorey y col., 2004, Br J Gen Pract; 2005, BJU Int).
   - Cardio: 160 minutos a la semana (40 minutos, 4 veces) de ejercicio aeróbico moderado a
     intenso durante 6 meses reducen los problemas de erección en hombres sedentarios, con
     obesidad, hipertensión o enfermedad cardiovascular (Gerbild y col., 2018, Sex Med).
   - Puente de glúteo y plancha: fuerza de cadera y abdomen (sin dato: la línea no lo promete).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var E3 = global.E3,
    PS = global.PS,
    P = global.P,
    M = global.M,
    TOR3D = global.TOR3D;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var RAD = Math.PI / 180;
  var COLCH = {
    tipo: 'colchoneta',
    p: [0, 0, -0.1],
    ancho: 1.0,
    largo: 2.3
  };
  var XC = -1.7,
    ZC = -1.7; // la caminadora (atras a la izquierda: no tapa la colchoneta)
  var CAD = 1.25;

  // boca arriba, rodillas dobladas, los hombros en la colchoneta; h = altura de la cadera (0.14 abajo .. 0.44 puente)
  function puente(h) {
    var zc = -0.02,
      L = 0.6,
      yc = 0.16,
      dy = h - yc,
      zn = zc - Math.sqrt(Math.max(0.01, L * L - dy * dy));
    var inc = Math.atan2(zn - zc, yc - h) / RAD;
    return {
      cadera: [0, h, zc],
      tronco: [inc, 0, 0],
      cabeza: [-6, 0, 0],
      pieI: [-0.17, 0.115, 0.44],
      pieD: [0.17, 0.115, 0.44],
      rodillaI: [0.12, 0, 1],
      rodillaD: [0.12, 0, 1],
      manoI: [-0.3, 0.06, -0.2],
      manoD: [0.3, 0.06, -0.2],
      codoI: [1, 0.2, 0],
      codoD: [1, 0.2, 0],
      _libre: true
    };
  }
  // la plancha de antebrazos, con la cabeza hacia -z (como el puente) sobre la colchoneta
  var ZA = 0.92,
    YA = 0.17,
    YS = 0.5,
    LH = 0.9,
    LS = 1.465;
  function plancha(cae) {
    var ZS = ZA - Math.sqrt(LS * LS - (YS - YA) * (YS - YA));
    var U = [0, (YS - YA) / LS, (ZS - ZA) / LS],
      NRM = [0, U[2], -U[1]];
    var k = 0.15 * (cae || 0);
    var cadera = [0, YA + U[1] * LH - NRM[1] * k, ZA + U[2] * LH - NRM[2] * k];
    var cuello = [0, YA + U[1] * (LH + 0.665), ZA + U[2] * (LH + 0.665)];
    // boca abajo: el cuerpo gira 180 (la cabeza hacia -z) y se inclina hacia adelante; antes iba con la
    // inclinacion negativa y quedaba boca arriba, con la cara al techo (el autor: "la cabeza la tiene al reves").
    // Girado 180, la izquierda de Tor queda en +x: por eso la mano y el pie izquierdos van en +x.
    var inc = -Math.atan2(cuello[2] - cadera[2], cuello[1] - cadera[1]) / RAD;
    return {
      cadera: cadera,
      tronco: [inc, -180, 0],
      cabeza: [12, 0, 0],
      pieI: [0.09, YA, ZA],
      pieD: [-0.09, YA, ZA],
      pies: [70, 70],
      rodillaI: [0.05, 0, 1],
      rodillaD: [0.05, 0, 1],
      manoI: [0.12, 0.065, ZS - 0.37],
      manoD: [-0.12, 0.065, ZS - 0.37],
      codoI: [0.25, -1, 1],
      codoD: [0.25, -1, 1],
      _libre: true
    };
  }
  function correr(T, cans) {
    return TOR3D.correr(T * CAD, {
      x: XC,
      z: ZC,
      suelo: TOR3D.CINTA_SUELO,
      cansancio: cans || 0
    });
  }

  // las series en grande arriba a la izquierda (como en la referencia): "3x10"
  function Series(props) {
    var T = props.T,
      e = Easing.easeOutBack(clamp((T - props.cuando) / 0.45, 0, 1));
    var sale = Easing.easeInCubic(clamp((T - props.hasta) / 0.3, 0, 1));
    if (e <= 0 || sale >= 1) return null;
    var y = 380 + M.life(T, 2.8, 6);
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
      opacity: (1 - sale).toFixed(3),
      transform: 'translate(70 ' + y.toFixed(1) + ') scale(' + e.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("text", {
      x: 8,
      y: 8,
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 112,
      fill: C.INK
    }, props.text), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 0,
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 112,
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 9,
      style: {
        paintOrder: 'stroke'
      }
    }, props.text), props.sub ? /*#__PURE__*/React.createElement("text", {
      x: 6,
      y: 62,
      fontFamily: "'Barlow Semi Condensed', sans-serif",
      fontWeight: 800,
      fontSize: 44,
      fill: C.INK,
      stroke: "#ffffff",
      strokeWidth: 8,
      style: {
        paintOrder: 'stroke'
      },
      letterSpacing: 2
    }, props.sub) : null));
  }
  // el pulso del Kegel: aprieta (anillos amarillos que se cierran) y suelta
  function Pulso(props) {
    var c = props.c;
    if (!c) return null;
    var fase = props.T * 0.5 % 1,
      aprieta = fase < 0.5,
      k = aprieta ? fase / 0.5 : (fase - 0.5) / 0.5;
    var r = aprieta ? 120 - 70 * Easing.easeOutCubic(k) : 50 + 70 * Easing.easeOutCubic(k);
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
      cx: c[0],
      cy: c[1],
      r: r,
      fill: "none",
      stroke: C.INK,
      strokeWidth: 14,
      opacity: 0.85
    }), /*#__PURE__*/React.createElement("circle", {
      cx: c[0],
      cy: c[1],
      r: r,
      fill: "none",
      stroke: aprieta ? C.YEL : '#ffffff',
      strokeWidth: 7
    }), /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: c[0] - 80,
      y: c[1] - 150,
      text: aprieta ? 'APRIETA' : 'SUELTA',
      fondo: aprieta ? C.INK : C.GRY,
      color: aprieta ? '#ffffff' : C.INK
    }));
  }

  // Tor en cada momento (todas las poses ya en el mundo: r.absoluta)
  function torEn(T, j, u, cam, abre) {
    var p,
      cara = Object.assign({}, PS.boca(abre, 'sonrisa')),
      musc = null,
      mira = 0.3,
      pesas = null;
    if (j === 0) {
      p = PS.girar(PS.depie(T, {
        gesto: 0.6
      }), 0, -0.85, 0.25);
      mira = 0.9;
      cara.cejas = 'alzadas';
      var gu = Math.sin(clamp((u - 0.55) / 0.2, 0, 1) * Math.PI);
      if (gu > 0.3) cara.cejas = 'alzadas';
    } else if (j === 1 || j === 2) {
      var ap = T * 0.5 % 1 < 0.5 ? 1 : 0;
      p = puente(0.14);
      if (j === 1 && u < 0.18) p = PS.mezclar(PS.girar(PS.depie(T, {}), 0, -0.85, 0.25), p, Easing.easeInOutSine(u / 0.18));
      cara = Object.assign({
        ojos: ap ? 'cerrados' : 'normal',
        cejas: ap ? 'enojo' : null
      }, PS.boca(abre, 'sonrisa'));
    } else if (j === 3) {
      var rep = PS.rep(u * 3.2);
      p = puente(0.14 + 0.3 * rep);
      musc = {
        gluteos: true,
        brillo: 0.4 * rep
      };
    } else if (j === 4) {
      var ent = Easing.easeInOutSine(clamp(u / 0.16, 0, 1));
      p = ent < 1 ? PS.mezclar(puente(0.14), plancha(0), ent) : plancha(0.15 * Math.sin(T * 2));
      musc = {
        abdomen: true,
        brillo: 0.4 * ent
      };
      cara = {
        cejas: 'enojo',
        boca: 'dientes'
      };
    } else {
      // se para, camina a la caminadora y corre
      var par = Easing.easeInOutSine(clamp(u / 0.12, 0, 1)),
        cam1 = clamp((u - 0.12) / 0.28, 0, 1);
      if (j === 5 && cam1 < 1) {
        var dep = PS.caminar(T, [0, 0.2], [XC, ZC], Easing.easeInOutSine(cam1));
        p = par < 1 ? PS.mezclar(plancha(0), dep, par) : dep;
      } else {
        var lento = j === 7 ? clamp(1 - u / 0.25, 0, 1) : 1;
        p = lento > 0 ? correr(T, 0) : PS.girar(PS.depie(T, {}), 0, XC, ZC + 0.05);
        if (j === 7 && lento < 1) p = PS.mezclar(PS.girar(PS.depie(T, {}), 0, XC, ZC + 0.05), correr(T, 0), lento);
        musc = {
          cuadriceps: true,
          gemelos: true,
          brillo: 0.2
        };
        p.cadera = [p.cadera[0], p.cadera[1] + (j === 7 ? 0 : 0), p.cadera[2]];
        mira = j === 7 ? 0.9 : 0.6;
      }
      if (j === 7) {
        PS.senalar(p, cam, clamp((u - 0.45) / 0.18, 0, 1) * (1 - clamp((u - 0.84) / 0.14, 0, 1)), -1);
        cara = Object.assign({
          cejas: 'alzadas'
        }, PS.boca(abre, 'sonrisa'));
      }
    }
    return {
      pose: p,
      cara: cara,
      musc: musc,
      mira: mira,
      pesas: pesas
    };
  }
  // la cinta se mueve solo mientras Tor corre
  function avanceEn(T, b) {
    var desde = b.f(5, 0.4),
      hasta = b.f(7, 0.25);
    return CAD * 4 * 0.27 * (clamp(T, desde, hasta) - desde);
  }
  var LINEAS = [{
    vo: 'Haz estos ejercicios para mejorar en el delicioso.',
    nombre: 'Gancho'
  }, {
    vo: 'Uno: Kegel. Aprieta como si cortaras el pis, cinco segundos, y suelta.',
    nombre: 'Kegel'
  }, {
    vo: 'En un ensayo, con estos ejercicios el 40 % de los hombres con disfunción eréctil recuperó una erección normal.',
    nombre: 'El ensayo',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Dorey y col., 2004',
      detalle: '55 hombres · 6 meses · 40 % normal'
    }
  }, {
    vo: 'Dos: puente de glúteo. Sube la cadera, aprieta arriba y baja lento.',
    nombre: 'Puente'
  }, {
    vo: 'Tres: plancha. Abdomen firme, treinta segundos.',
    nombre: 'Plancha'
  }, {
    vo: 'Cuatro: cardio. Cuarenta minutos, cuatro veces por semana.',
    nombre: 'Cardio'
  }, {
    vo: 'Una revisión vio que 160 minutos a la semana durante seis meses reducen los problemas de erección.',
    nombre: 'La revisión',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Gerbild y col., 2018',
      detalle: '160 min a la semana · 6 meses'
    }
  }, {
    vo: '¿Cuál te falta? Te leo en los comentarios.',
    nombre: 'Debate'
  }];
  LINEAS.forEach(function (l, j) {
    l.gesto = 'explica';
    l.vista = function (T, u, r, c) {
      var t = torEn(T, j, u, c.cam, c.abre);
      r.pose = t.pose;
      r.cara = t.cara;
      r.musc = t.musc;
      r.mira = t.mira;
      r.absoluta = true;
    };
  });
  global.PT.concepto({
    id: 'delicioso',
    titulo: 'Ejercicios para el delicioso',
    escenario: 'gym',
    rotulo: 'PARA EL *DELICIOSO*',
    claves: {
      delicioso: 'amarillo',
      Kegel: 'amarillo',
      '40': 'verde',
      puente: 'amarillo',
      plancha: 'amarillo',
      cardio: 'amarillo',
      '160': 'verde',
      comentarios: 'amarillo'
    },
    lineas: LINEAS,
    camara: [[[0, 0], {
      az: 30,
      el: 6,
      dist: 3.6,
      y: 1.4,
      dx: -0.85,
      dz: 0.25
    }], [[0, 0.9], {
      az: 50,
      el: 12,
      dist: 4.4,
      y: 0.9,
      dx: -0.4,
      dz: 0.1
    }], [[1, 0.5], {
      az: 72,
      el: 16,
      dist: 3.6,
      y: 0.45,
      dx: 0,
      dz: 0
    }], [[2, 0.6], {
      az: 62,
      el: 18,
      dist: 4.2,
      y: 0.5,
      dx: 0,
      dz: 0.05
    }], [[3, 0.5], {
      az: 80,
      el: 12,
      dist: 3.4,
      y: 0.42,
      dx: 0,
      dz: 0
    }], [[4, 0.5], {
      az: 64,
      el: 14,
      dist: 3.8,
      y: 0.5,
      dx: 0,
      dz: 0
    }], [[5, 0.3], {
      az: 20,
      el: 10,
      dist: 5.2,
      y: 0.9,
      dx: -0.9,
      dz: -0.9
    }], [[5, 0.8], {
      az: 26,
      el: 8,
      dist: 4.4,
      y: 1.2,
      dx: XC,
      dz: ZC
    }], [[6, 0.6], {
      az: 14,
      el: 8,
      dist: 4.8,
      y: 1.2,
      dx: XC,
      dz: ZC
    }], [[7, 1], {
      az: 10,
      el: 6,
      dist: 4.4,
      y: 1.3,
      dx: XC + 0.4,
      dz: ZC
    }]],
    libre: [[[0, 0], [0, 0.85]]],
    vista: function (T, b, cam, ex, out, j, u) {
      out.objetos.push(COLCH, {
        tipo: 'cinta',
        p: [XC, 0, ZC - 0.02],
        avance: avanceEn(T, b)
      });
      // la novia llega en el debate y aprueba
      if (j === 7) {
        var k = Easing.easeOutCubic(clamp(u / 0.3, 0, 1));
        var pn = E3.poseNovia(PS.depie(T + 0.7, {
          gesto: 0
        }));
        pn.manoI = [-0.24, 1.0, 0.02];
        pn.codoI = [1, 0.1, -0.4];
        pn = PS.girar(pn, -20, XC + 0.95 + 0.6 * (1 - k), ZC + 0.45);
        PS.mirarCamara(pn, cam, 0.8);
        out.figuras.push({
          quien: 'novia',
          pose: pn,
          cara: {
            boca: 'sonrisa',
            mejillas: true,
            cejas: 'alzadas'
          }
        });
      }
    },
    lienzo: function (T, b, pr) {
      if (!b.entre(T, [1, 0.15], [3, 0])) return null;
      var c = pr('cadera');
      return /*#__PURE__*/React.createElement(Pulso, {
        T: T,
        c: c ? [c[0], c[1] - 10] : null
      });
    },
    encima: function (T, b) {
      var S = [{
        j: 1,
        text: '3x10',
        sub: '5 S CADA UNA'
      }, {
        j: 3,
        text: '3x15'
      }, {
        j: 4,
        text: '3x30 S'
      }, {
        j: 5,
        text: '4x40 MIN',
        sub: 'A LA SEMANA'
      }];
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, S.map(function (s) {
        if (!b.entre(T, [s.j, 0.1], [s.j, 1])) return null;
        return /*#__PURE__*/React.createElement(Series, {
          key: s.j,
          T: T,
          text: s.text,
          sub: s.sub,
          cuando: b.f(s.j, 0.14),
          hasta: b.f(s.j, 0.96)
        });
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUÁL TE FALTA?',
      vo: ''
    }
  });
})(window);
