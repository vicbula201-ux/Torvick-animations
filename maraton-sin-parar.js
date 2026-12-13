/* GENERADO por compilar.js desde maraton-sin-parar.jsx — no editar a mano. */
/* ============================================================
   ¿Y SI CORRES UNA MARATON Y NUNCA PARAS? — plano secuencia (PS), absurdo
   Tor corre en la caminadora de su gimnasio y nunca para: el kilometraje y el
   reloj arriba, la reserva de azucar que se vacia (el muro), la meta de los 42 km
   que pasa de largo, la noche sin dormir (alucina un caballo), el que se duerme
   corriendo, las semanas por Europa y, al final, se baja agotado.
   Evidencia:
   - Rapoport BI. Metabolic factors limiting performance in marathon runners.
     PLoS Comput Biol. 2010;6(10):e1000960. Mas del 40 % de los corredores
     "chocan con el muro" en una maraton (se acaba el glucogeno).
   - Kishi A, Millet GY, Desplan M, Lemarchand B, Bouscaren N. Sleep and
     ultramarathon: exploring patterns, strategies, and repercussions of 1,154
     mountain ultramarathons finishers. Sports Med Open. 2024;10:34. El 80 %
     conto sintomas por falta de sueno (caidas, alucinaciones).
   - Dean Karnazes (2005): 350 millas (~560 km) en 80 h 44 min sin dormir; conto
     que se dormia corriendo ("sleep running"). Es un relato, no un estudio.
   - Schutz UHW, Billich C, Konig K, y col. Characteristics, changes and influence
     of body composition during a 4486 km transcontinental ultramarathon: results
     from the TransEurope FootRace mobile whole body MRI-project. BMC Med.
     2013;11:122. Perdieron mas de la mitad de la grasa y tambien tejido magro
     (musculo), por el balance de energia negativo.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var M = global.M,
    V = global.V,
    E3 = global.E3,
    PS = global.PS,
    TOR3D = global.TOR3D,
    N = global.N,
    P = global.P;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var ZT = 0.02; // donde corre Tor sobre la cinta
  var CAD = 1.35; // zancadas por segundo
  var ZONA_TARJETA = [70, 640, 1010, 1330];
  var CINTA = [[-0.42, 0, -0.9, 0.04], [0.42, 0, -0.9, 0.04], [-0.42, 0, 1.1, 0.04], [0.42, 0, 1.1, 0.04], [0, 1.32, 1.02, 0.08]];
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 4.2,
    vo: '¿Qué le pasaría a tu cuerpo si corres una maratón y nunca paras?'
  }, {
    nombre: 'Arranque',
    dur: 5.0,
    vo: 'Los primeros kilómetros, todo bien. Tus músculos queman el azúcar que tienen guardada y un poco de grasa.'
  }, {
    nombre: 'El muro',
    dur: 5.4,
    vo: 'Pero esa reserva se acaba. En un estudio se demostró que 4 de cada 10 maratonistas dijeron haberse chocado contra el muro.'
  }, {
    nombre: 'La meta',
    dur: 3.0,
    vo: 'Llegas a los 42 kilómetros y sigues.'
  }, {
    nombre: 'La noche',
    dur: 6.6,
    vo: 'Pasan las noches sin poder dormir. En dos ultramaratones de montaña, 8 de cada 10 corredores tuvieron síntomas por falta de sueño, como caídas y alucinaciones.'
  }, {
    nombre: 'El récord',
    dur: 5.6,
    vo: 'El récord lo tiene Dean Karnazes. Corrió más de 570 kilómetros en unas 80 horas sin dormir, y cuenta que incluso se durmió mientras corría.'
  }, {
    nombre: 'Semanas',
    dur: 6.4,
    vo: '¿Qué pasa si sigues corriendo por semanas? En una carrera de 4.500 kilómetros por Europa, los corredores perdieron casi la mitad de su grasa corporal y también músculo de las piernas.'
  }, {
    nombre: 'Moraleja',
    dur: 4.0,
    vo: 'Si bien tu cuerpo aguanta muchísimo, sin el descanso óptimo no vas a llegar a ningún lado.'
  }, {
    nombre: 'Debate final',
    dur: 4.4,
    vo: '¿Y tú? ¿Cuántos kilómetros harías sin parar? Te leo en los comentarios.'
  }];

  // el kilometraje y la hora en cada momento (absurdo: el tiempo vuela en el video)
  function kmEn(T, b) {
    var tramos = [[[0, 0], 0], [[1, 0], 0.4], [[1, 1], 12], [[2, 1], 31], [[3, 0.55], 42.2], [[4, 1], 140], [[5, 1], 563], [[6, 0.15], 600], [[6, 0.85], 4486], [[9, 1], 4486]];
    for (var i = 1; i < tramos.length; i++) {
      var a = b.f(tramos[i - 1][0][0], tramos[i - 1][0][1]),
        c = b.f(tramos[i][0][0], tramos[i][0][1]);
      if (T <= c) return tramos[i - 1][1] + (tramos[i][1] - tramos[i - 1][1]) * Easing.easeInOutSine(clamp((T - a) / Math.max(0.01, c - a), 0, 1));
    }
    return 4486;
  }
  // horas corriendo (para el reloj): 42 km ~ 4 h, 563 km ~ 80 h, 4486 km ~ 64 dias
  function horasEn(km) {
    if (km <= 42.2) return km / 10.5;
    if (km <= 563) return 4 + (km - 42.2) / (563 - 42.2) * 76;
    return 80 + (km - 563) / (4486 - 563) * (64 * 24 - 80);
  }
  function fmtKm(km) {
    return km < 100 ? km.toFixed(1).replace('.', ',') : Math.round(km).toLocaleString('es').replace(/,/g, '.');
  }
  function fmtHora(h) {
    if (h >= 72) return 'DÍA ' + Math.max(1, Math.ceil(h / 24 - 0.001));
    var hh = Math.floor(h),
      mm = Math.floor((h - hh) * 60);
    return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm + ' H';
  }

  // la noche (0..1): desde la escena de la noche; en las semanas pasan dias y noches
  function nocheEn(T, b) {
    var n = b.k(T, [4, 0.0], [4, 0.2]) * (1 - b.k(T, [5, 0.75], [6, 0.05]));
    if (b.entre(T, [6, 0.1], [6, 0.9])) n = Math.max(n, 0.5 + 0.5 * Math.sin((T - b.f(6, 0.1)) * 5.5));
    return clamp(n, 0, 1);
  }
  // cansancio de la carrera 0..1
  function cansancioEn(T, b) {
    var c = 0.05 * b.k(T, [1, 0], [1, 1]) + 0.65 * b.k(T, [2, 0.15], [2, 0.7]) - 0.25 * b.k(T, [3, 0.1], [3, 0.5]) + 0.45 * b.k(T, [4, 0.2], [4, 0.8]);
    return clamp(c, 0, 1);
  }
  PS.video({
    id: 'maraton-sin-parar',
    titulo: '¿Maratón sin parar? (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      maratón: 'amarillo',
      paras: 'rojo',
      azúcar: 'amarillo',
      grasa: 'amarillo',
      muro: 'rojo',
      sigues: 'amarillo',
      alucinaciones: 'rojo',
      dormir: 'rojo',
      corriendo: 'amarillo',
      músculo: 'rojo',
      descanso: 'verde',
      kilómetros: 'amarillo'
    },
    camara: [[[0, 0], {
      az: 34,
      el: 6,
      dist: 3.4,
      y: 1.8
    }], [[0, 0.9], {
      az: 24,
      el: 5,
      dist: 3.8,
      y: 1.72
    }], [[1, 0.6], {
      az: 58,
      el: 8,
      dist: 6.2,
      y: 1.1
    }], [[2, 0.5], {
      az: 80,
      el: 6,
      dist: 5.6,
      y: 1.15
    }], [[3, 0.6], {
      az: 42,
      el: 12,
      dist: 6.6,
      y: 1.05
    }], [[4, 0.5], {
      az: 30,
      el: 8,
      dist: 5.4,
      y: 1.2
    }], [[5, 0.4], {
      az: 62,
      el: 6,
      dist: 5.0,
      y: 1.25
    }], [[6, 0.5], {
      az: 120,
      el: 14,
      dist: 7.0,
      y: 1.05
    }], [[7, 0.5], {
      az: 50,
      el: 8,
      dist: 5.6,
      y: 1.1
    }], [[8, 0.6], {
      az: 36,
      el: 5,
      dist: 4.8,
      y: 1.3
    }], [[8, 1], {
      az: 32,
      el: 5,
      dist: 4.6,
      y: 1.32
    }]],
    libre: [[[0, 0], [0, 0.8]]],
    golpes: [[2, 0.42], [3, 0.5]],
    zona: function (T, b) {
      if (b.entre(T, [2, 0.25], [3, 0.0]) || b.entre(T, [4, 0.3], [7, 0.0]) || b.entre(T, [8, 0.25], [8, 1.01])) return ZONA_TARJETA;
      return T < b.f(1, 0.9) ? [70, 420, 1010, 1330] : PS.ZONA;
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0;
      var cans = cansancioEn(T, b);
      var para = b.k(T, [7, 0.08], [7, 0.4], Easing.easeInOutSine); // la cinta se frena y Tor se baja el ritmo
      var fase = T * CAD;
      var p = TOR3D.correr(fase, {
        x: 0,
        z: ZT,
        suelo: TOR3D.CINTA_SUELO,
        cansancio: cans,
        largo: 0.27 * (1 - para),
        alto: 0.24 * (1 - para)
      });
      var cara = PS.boca(abre, 'sonrisa'),
        musc = null;
      if (b.entre(T, [1, 0], [2, 0.1])) musc = {
        cuadriceps: true,
        gemelos: true,
        brillo: 0.25
      };
      if (b.entre(T, [2, 0.1], [3, 0.1])) {
        cara = {
          boca: abre > 0.07 ? 'habla' : 'dientes',
          abre: abre,
          cerrada: 'dientes',
          cejas: 'triste'
        };
        musc = {
          cuadriceps: 'rojo',
          gemelos: 'rojo'
        };
      }
      if (b.entre(T, [3, 0.1], [4, 0])) {
        cara = PS.boca(abre, 'sonrisa');
        cara.ojos = 'grandes';
        cara.cejas = 'alzadas';
      }
      if (b.entre(T, [4, 0.35], [5, 0.15])) {
        cara = PS.boca(abre, 'ondulada');
        cara.ojos = 'borracho';
      }
      if (b.entre(T, [5, 0.35], [5, 1])) {
        cara = {
          boca: 'o',
          ojos: 'cerrados'
        };
      }
      if (b.entre(T, [6, 0], [7, 0.1])) {
        cara = PS.boca(abre, 'recta');
        cara.cejas = 'triste';
        musc = {
          cuadriceps: 'rojo',
          gemelos: 'rojo',
          abdomen: 'gris'
        };
      }
      if (b.entre(T, [7, 0.1], [8, 0])) {
        // se baja el ritmo hasta parar y se apoya en las rodillas, sin aire
        var ap = b.k(T, [7, 0.35], [7, 0.65], Easing.easeInOutSine),
          S = TOR3D.CINTA_SUELO;
        if (ap > 0) {
          var q = {
            cadera: [0, S + 0.9 - 0.06 * ap, ZT - 0.08 * ap],
            tronco: [10 + 45 * ap, 0, 0],
            cabeza: [-10 - 30 * ap, 0, 0],
            pieI: [-0.15, S + 0.115, ZT + 0.02],
            pieD: [0.15, S + 0.115, ZT + 0.02],
            rodillaI: [0.1, 0, 1],
            rodillaD: [0.1, 0, 1],
            manoI: [-0.2, S + 0.58, ZT + 0.22],
            manoD: [0.2, S + 0.58, ZT + 0.22],
            codoI: [0.6, 0, -0.5],
            codoD: [0.6, 0, -0.5]
          };
          var resp = 0.02 * Math.sin(T * 7) * ap;
          q.cadera[1] += resp;
          q.tronco[0] += resp * 60;
          p = ap >= 1 ? q : mezclar(p, q, ap);
        }
        cara = {
          boca: abre > 0.07 ? 'habla' : 'abierta',
          abre: abre,
          cerrada: 'abierta',
          cejas: 'triste'
        };
        musc = null;
      }
      if (b.entre(T, [8, 0], [9, 0])) {
        // se endereza y le pregunta a la camara
        var dp = PS.depie(T, {
          x: 0,
          z: ZT
        });
        dp.cadera[1] += TOR3D.CINTA_SUELO;
        dp.pieI[1] += TOR3D.CINTA_SUELO;
        dp.pieD[1] += TOR3D.CINTA_SUELO;
        dp.manoI[1] += TOR3D.CINTA_SUELO;
        dp.manoD[1] += TOR3D.CINTA_SUELO;
        p = dp;
        PS.senalar(p, cam, b.k(T, [8, 0.15], [8, 0.35]) * (1 - b.k(T, [8, 0.7], [8, 0.9])), 1);
        cara = PS.boca(abre, 'sonrisa');
        cara.cejas = 'alzadas';
      }
      var mira = T < b.f(1, 0.2) ? 1 : b.entre(T, [3, 0.1], [3, 1]) || b.entre(T, [7, 0.6], [9, 0]) ? 0.9 : b.entre(T, [5, 0.35], [5, 1]) ? 0 : 0.5;
      PS.mirarCamara(p, cam, mira);
      var avance = CAD * 4 * 0.27 * Math.min(T, b.f(7, 0.08)) + CAD * 4 * 0.27 * 0.5 * Math.max(0, Math.min(T, b.f(7, 0.4)) - b.f(7, 0.08));
      return {
        figuras: [{
          quien: 'tor',
          pose: p,
          musc: musc,
          cara: cara
        }],
        objetos: [{
          tipo: 'cinta',
          p: [0, 0, 0],
          avance: avance
        }],
        encuadreExtra: CINTA
      };
    },
    lienzo: function (T, b, pr) {
      var r = [],
        n = nocheEn(T, b);
      // la noche: todo se oscurece un poco
      if (n > 0.01) r.push(/*#__PURE__*/React.createElement("rect", {
        key: "noche",
        x: 0,
        y: 0,
        width: 1080,
        height: 1920,
        fill: C.INK,
        opacity: (0.42 * n).toFixed(3)
      }));
      if (b.entre(T, [2, 0.2], [3, 0.1]) || b.entre(T, [6, 0.2], [7, 0.4])) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
        key: "g",
        T: T,
        c: pr('cabeza'),
        v: 1
      }));
      if (b.entre(T, [1, 0.05], [2, 0.1])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "br"
      }, E3.brilla(T, pr, ['m:cuadriceps:0', 'm:cuadriceps:1'], b.k(T, [1, 0.05], [1, 0.3]), true, 60)));
      if (b.entre(T, [3, 0.4], [4, 0.2])) r.push(/*#__PURE__*/React.createElement(V.Confeti, {
        key: "cf",
        T: T,
        desde: b.f(3, 0.45),
        v: 1 - b.k(T, [4, 0.05], [4, 0.2])
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [],
        km = kmEn(T, b),
        h = horasEn(km),
        n = nocheEn(T, b);
      // el tablero: kilometros y tiempo, arriba a la derecha
      var eH = Easing.easeOutBack(clamp((T - b.f(0, 0.3)) / 0.5, 0, 1));
      r.push(/*#__PURE__*/React.createElement("svg", {
        key: "hud",
        width: 1080,
        height: 1920,
        style: {
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement("g", {
        transform: 'translate(1044 140) scale(' + eH.toFixed(3) + ') translate(-420 0)'
      }, /*#__PURE__*/React.createElement("rect", {
        x: 8,
        y: 8,
        width: 420,
        height: 76,
        rx: 38,
        fill: C.YEL,
        stroke: C.INK,
        strokeWidth: 5
      }), /*#__PURE__*/React.createElement("rect", {
        x: 0,
        y: 0,
        width: 420,
        height: 76,
        rx: 38,
        fill: C.INK
      }), /*#__PURE__*/React.createElement("text", {
        x: 24,
        y: 50,
        fontFamily: "'Barlow Semi Condensed', sans-serif",
        fontWeight: 800,
        fontSize: 28,
        fill: "#ffffff",
        letterSpacing: 2
      }, "KM"), /*#__PURE__*/React.createElement("text", {
        x: 232,
        y: 56,
        textAnchor: "end",
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 42,
        fill: C.YEL
      }, fmtKm(km)), /*#__PURE__*/React.createElement("rect", {
        x: 248,
        y: 10,
        width: 162,
        height: 56,
        rx: 28,
        fill: "#ffffff"
      }), /*#__PURE__*/React.createElement("text", {
        x: 329,
        y: 49,
        textAnchor: "middle",
        fontFamily: "'Barlow Semi Condensed', sans-serif",
        fontWeight: 800,
        fontSize: 32,
        fill: C.INK,
        letterSpacing: 1
      }, fmtHora(h)))));
      // la luna de la noche
      if (n > 0.05) r.push(/*#__PURE__*/React.createElement("div", {
        key: "luna",
        style: {
          position: 'absolute',
          left: 905,
          top: 560,
          opacity: n,
          transform: 'translateY(' + M.life(T, 3, 8).toFixed(1) + 'px)'
        }
      }, /*#__PURE__*/React.createElement(N.ICONOS.luna, {
        s: 0.55
      })));
      // el titulo mientras dura la pregunta
      var tit = 1 - b.k(T, [1, 0.75], [1, 1]);
      if (tit > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "tit",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: tit
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "MARAT\xD3N *SIN PARAR*",
        y: 300,
        s: 1.1,
        cuando: b.f(0, 0.06)
      })));
      // la reserva de azucar (bateria) que se vacia: del arranque al muro
      if (b.entre(T, [1, 0.1], [3, 0.05])) {
        var pb = 1 - b.k(T, [1, 0.3], [2, 0.45]);
        var eb = Easing.easeOutBack(clamp((T - b.f(1, 0.1)) / 0.5, 0, 1)) * (1 - b.k(T, [2, 0.85], [3, 0.05]));
        var c = pr('cabeza');
        r.push(/*#__PURE__*/React.createElement("div", {
          key: "bat",
          style: {
            position: 'absolute',
            left: c[0] + 120,
            top: c[1] - 170,
            transform: 'scale(' + eb.toFixed(3) + ')',
            transformOrigin: '0 100%'
          }
        }, /*#__PURE__*/React.createElement(N.ICONOS.bateria, {
          s: 0.75,
          p: pb
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "'Barlow Semi Condensed', sans-serif",
            fontWeight: 800,
            fontSize: 30,
            color: '#ffffff',
            textShadow: '0 0 6px #14110F, 0 0 3px #14110F',
            letterSpacing: 2,
            marginTop: -8
          }
        }, "RESERVA")));
      }
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e1",
        T: T,
        cuando: b.f(2, 0.3),
        hasta: b.f(2, 0.98),
        autor: "Rapoport, 2010",
        detalle: "+40 % de los corredores chocan con el muro"
      }));
      // la meta: 42,2
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "meta",
        T: T,
        cuando: b.f(3, 0.42),
        hasta: b.f(3, 0.98),
        text: "42,2 KM",
        px: 150,
        y: 470
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e2",
        T: T,
        cuando: b.f(4, 0.32),
        hasta: b.f(4, 0.98),
        autor: "Kishi y col., 2024",
        detalle: "8 de cada 10: s\xEDntomas por falta de sue\xF1o"
      }));
      // la alucinacion: un caballo que flota al lado
      if (b.entre(T, [4, 0.55], [5, 0.1])) {
        var ec = Easing.easeOutBack(clamp((T - b.f(4, 0.55)) / 0.5, 0, 1)) * (1 - b.k(T, [4, 0.95], [5, 0.1]));
        r.push(/*#__PURE__*/React.createElement("div", {
          key: "cab",
          style: {
            position: 'absolute',
            left: 90,
            top: 760 + M.life(T, 2.2, 22),
            opacity: 0.9,
            transform: 'scale(' + ec.toFixed(3) + ') rotate(' + (8 * Math.sin(T * 2)).toFixed(1) + 'deg)'
          }
        }, /*#__PURE__*/React.createElement(P.Caballo, {
          s: 0.9
        })));
      }
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e3",
        T: T,
        cuando: b.f(5, 0.06),
        hasta: b.f(5, 0.98),
        etiqueta: "R\xC9CORD",
        autor: "Dean Karnazes, 2005",
        detalle: "350 millas (563 km) en 80 horas sin dormir"
      }));
      // dormido corriendo: las zetas
      if (b.entre(T, [5, 0.4], [6, 0])) {
        var c2 = pr('cabeza');
        [0, 1, 2].forEach(function (i) {
          var u = ((T - b.f(5, 0.4)) * 0.8 + i / 3) % 1;
          r.push(/*#__PURE__*/React.createElement("div", {
            key: 'z' + i,
            style: {
              position: 'absolute',
              left: c2[0] + 70 + 60 * u,
              top: c2[1] - 120 - 160 * u,
              opacity: 1 - u,
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: 50 + 30 * u,
              color: '#ffffff',
              WebkitTextStroke: '3px #14110F'
            }
          }, "Z"));
        });
      }
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e4",
        T: T,
        cuando: b.f(6, 0.2),
        hasta: b.f(6, 0.62),
        autor: "Sch\xFCtz y col., 2013",
        detalle: "TransEurope: 4.486 km en 64 d\xEDas"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Barras, {
        key: "b1",
        T: T,
        cuando: b.f(6, 0.64),
        hasta: b.f(7, 0.06),
        titulo: "AL TERMINAR",
        sombra: "rojo",
        items: [{
          label: 'GRASA',
          v: 0.45,
          color: 'amarillo',
          valor: '−50 %'
        }, {
          label: 'MÚSCULO',
          v: 0.9,
          color: 'rojo',
          valor: 'MENOS'
        }]
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(8, 0.3),
        pregunta: "\xBFHASTA D\xD3NDE LLEGAS?",
        a: {
          text: '10 KM',
          color: 'amarillo'
        },
        b: {
          text: '42 KM',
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
        cuando: b.f(8, 0.74),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUÁNTOS KM AGUANTAS?',
      vo: ''
    },
    cierreVo: '¿Quieres ver más videos similares? Sígueme para más contenido.'
  });

  // mezcla dos poses (k 0 = a, 1 = b) campo por campo
  function mezclar(a, c, k) {
    var out = {};
    Object.keys(c).forEach(function (n) {
      var x = a[n],
        y = c[n];
      if (Array.isArray(x) && Array.isArray(y) && x.length === y.length) out[n] = x.map(function (v, i) {
        return v + (y[i] - v) * k;
      });else out[n] = k < 0.5 && x != null ? x : y;
    });
    return out;
  }
})(window);
