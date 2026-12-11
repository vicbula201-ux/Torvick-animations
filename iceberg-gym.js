/* GENERADO por compilar.js desde iceberg-gym.jsx — no editar a mano. */
/* ============================================================
   ICEBERG DEL GIMNASIO — plano secuencia (PT.concepto), ~1 minuto
   Pedido del autor (diciembre de 2026): Tor narra un iceberg de cosas raras o turbias que han
   pasado en gimnasios; mientras mas abajo, mas turbio. El iceberg es un panel a la izquierda que
   baja de nivel con cada linea; Tor, a la derecha, lo actua. Sin nombres propios de personas
   (el del fondo es una muerte: se cuenta con respeto y con la leccion). Los datos y sus fuentes:
   - La alarma del gruñido: la "lunk alarm" de Planet Fitness (sirena y luz cuando alguien gruñe
     fuerte o tira las pesas; la activa el encargado).
   - Pagar y no ir: DellaVigna y Malmendier, 2006 (Am Econ Rev 96:694): con la cuota mensual de
     mas de 70 dolares pagaban en promedio 70 % mas que pagando por visita.
   - La caminadora carcel: la rueda de andar de William Cubitt, 1818, en las carceles inglesas
     (Britannica; abolida por la Ley de Prisiones de 1898).
   - "Dumbbell" = campana muda: el nombre vendria de un aparato para practicar los toques de
     campana sin campana (Addison lo menciona en 1711; la explicacion es la mas aceptada).
   - Encerrado: Utah, enero de 2020: un hombre nadaba solo y el gimnasio cerro temprano; lo
     sacó la policia cerca de una hora despues.
   - La foto del vestuario: 2017, una modelo publico la foto de una mujer desnuda en el
     vestuario; no contest a invasion de la privacidad: 3 años de libertad condicional y
     limpiar grafitis (Tribunal Superior de Los Angeles).
   - Brazos de aceite: un fisicoculturista ruso se inyecto un gel tipo vaselina; en 2019 le
     sacaron 1,4 kg de aceite y musculo muerto (su cirujano, Dmitry Melnikov).
   - Vigorexia: Pope, Katz y Hudson, 1993 (Compr Psychiatry 34:406): 9 de 108 culturistas
     (8,3 %, uno de cada 12) se veian pequeños y debiles siendo grandes y musculosos.
   - El fondo: julio de 2023, Bali: un influencer de 33 años murio al caerle en el cuello una
     barra de 210 kg en una sentadilla. Leccion: barras de seguridad y alguien que te cuide.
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

  /* ---------------- el panel del iceberg ---------------- */
  var PX = 30,
    PY = 390,
    PW = 570,
    PH = 1010; // el panel en pantalla
  var AGUA = 330,
    NIV = [0, AGUA, 780, 1230, 1680, 2180],
    H = 2180; // los niveles en coordenadas del iceberg
  // cada cosa: en que linea aparece, donde va, su rotulo y su fuente
  var COSAS = [{
    j: 1,
    y: 120,
    x: 24,
    t: 'LA ALARMA DEL GRUÑIDO',
    f: 'Planet Fitness'
  }, {
    j: 2,
    y: 250,
    x: 24,
    t: 'PAGAS Y NO VAS',
    f: 'DellaVigna y Malmendier, 2006'
  }, {
    j: 3,
    y: 470,
    x: 24,
    t: 'LA CAMINADORA CÁRCEL',
    f: 'William Cubitt, 1818'
  }, {
    j: 4,
    y: 640,
    x: 24,
    t: 'LA CAMPANA MUDA',
    f: 'Dumbbell, desde 1711'
  }, {
    j: 5,
    y: 930,
    x: 24,
    t: 'ENCERRADO DE NOCHE',
    f: 'Utah, 2020'
  }, {
    j: 6,
    y: 1100,
    x: 24,
    t: 'LA FOTO DEL VESTUARIO',
    f: 'Los Ángeles, 2017'
  }, {
    j: 7,
    y: 1380,
    x: 24,
    t: 'BRAZOS DE ACEITE',
    f: 'Rusia, 2019'
  }, {
    j: 8,
    y: 1550,
    x: 24,
    t: 'VIGOREXIA',
    f: 'Pope y col., 1993'
  }, {
    j: 9,
    y: 1900,
    x: 24,
    t: 'LOS 210 KILOS',
    f: 'Bali, 2023'
  }];
  var MASA = 'M 196 ' + AGUA + ' L 236 170 L 262 196 L 292 70 L 318 150 L 342 128 L 372 ' + AGUA + ' L 470 520 L 528 860 L 500 1180 L 534 1520 L 470 1830 L 380 2080 L 240 2130 L 120 2010 L 44 1700 L 70 1400 L 26 1080 L 60 760 L 110 500 Z';

  // el desplazamiento del iceberg: en el gancho se ve entero; despues baja hasta la cosa de la linea
  function vista(T, b) {
    var j = 0;
    for (var q = 0; q < 11; q++) if (b.entre(T, [q, 0], [q, 1])) j = q;
    function objetivo(n) {
      if (n <= 0) return {
        s: PH / H,
        y: 0
      };
      var c = COSAS[Math.min(n, 9) - 1];
      return {
        s: 1,
        y: clamp(c.y - PH * 0.42, 0, H - PH)
      };
    }
    var a = objetivo(j - 1),
      c = objetivo(Math.min(j, 9)),
      k = Easing.easeInOutCubic(clamp(b.en(T, j) / 0.28, 0, 1));
    if (j >= 10) {
      a = c = objetivo(9);
    }
    if (j === 0) {
      a = c = objetivo(0);
    }
    return {
      s: a.s + (c.s - a.s) * k,
      y: a.y + (c.y - a.y) * k,
      j: j
    };
  }
  function Iceberg(props) {
    var T = props.T,
      b = props.b,
      w = vista(T, b),
      e = Easing.easeOutBack(clamp((T + 0.4) / 0.5, 0, 1));
    var cx = PW / 2;
    var out = [];
    // el agua por niveles (cada nivel mas oscuro: capas de tinta, sin degradados)
    out.push(/*#__PURE__*/React.createElement("rect", {
      key: "cielo",
      x: -700,
      y: -400,
      width: PW + 1400,
      height: AGUA + 400,
      fill: "#ffffff"
    }));
    out.push(/*#__PURE__*/React.createElement("rect", {
      key: "agua",
      x: -700,
      y: AGUA,
      width: PW + 1400,
      height: H - AGUA + 400,
      fill: C.GRY
    }));
    out.push(/*#__PURE__*/React.createElement("path", {
      key: "masa",
      d: MASA,
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 7,
      strokeLinejoin: "round"
    }));
    for (var n = 2; n <= 5; n++) out.push(/*#__PURE__*/React.createElement("rect", {
      key: "n" + n,
      x: -700,
      y: NIV[n - 1],
      width: PW + 1400,
      height: NIV[n] - NIV[n - 1] + (n === 5 ? 400 : 0),
      fill: C.INK,
      opacity: (0.1 + 0.15 * (n - 2)).toFixed(2)
    }));
    // la linea del agua que se mueve
    var ola = 'M -20 ' + AGUA;
    for (var x = -20; x <= PW + 20; x += 20) ola += ' L ' + x + ' ' + (AGUA + 6 * Math.sin(x * 0.05 + T * 2.4)).toFixed(1);
    out.push(/*#__PURE__*/React.createElement("path", {
      key: "ola",
      d: ola,
      fill: "none",
      stroke: C.INK,
      strokeWidth: 6,
      strokeLinecap: "round"
    }));
    // los niveles
    for (var m = 1; m <= 5; m++) {
      var yl = m === 1 ? 40 : NIV[m - 1] + 46;
      out.push(/*#__PURE__*/React.createElement("text", {
        key: 't' + m,
        x: PW - 24,
        y: yl,
        textAnchor: "end",
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 30,
        fill: m >= 4 ? '#ffffff' : C.INK,
        opacity: 0.8
      }, 'NIVEL ' + m));
      if (m > 1) out.push(/*#__PURE__*/React.createElement("line", {
        key: 'l' + m,
        x1: 0,
        x2: PW,
        y1: NIV[m - 1],
        y2: NIV[m - 1],
        stroke: m >= 4 ? '#ffffff' : C.INK,
        strokeWidth: 3,
        strokeDasharray: "10 12",
        opacity: 0.5
      }));
    }
    // las cosas: aparecen cuando se nombran; la de ahora en amarillo
    COSAS.forEach(function (c, i) {
      var t0 = b.f(c.j, 0.12);
      if (T < t0) return;
      var k = Easing.easeOutBack(clamp((T - t0) / 0.4, 0, 1)),
        ahora = w.j === c.j;
      out.push(/*#__PURE__*/React.createElement("g", {
        key: 'c' + i,
        transform: 'translate(' + c.x + ' ' + c.y + ') scale(' + k.toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 0,
        y: 0,
        text: c.t,
        px: ahora ? 40 : 34,
        fondo: ahora ? C.YEL : C.INK,
        color: ahora ? C.INK : '#ffffff'
      }), /*#__PURE__*/React.createElement("text", {
        x: 14,
        y: ahora ? 56 : 48,
        fontFamily: "'Barlow Semi Condensed', sans-serif",
        fontWeight: 700,
        fontSize: 28,
        fill: c.j >= 6 ? '#ffffff' : C.INK,
        stroke: c.j >= 6 ? C.INK : '#ffffff',
        strokeWidth: 5,
        style: {
          paintOrder: 'stroke'
        }
      }, c.f)));
    });
    var dy = M.life(T, 3.6, 5);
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
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("clipPath", {
      id: "ice-clip"
    }, /*#__PURE__*/React.createElement("rect", {
      x: 0,
      y: 0,
      width: PW,
      height: PH,
      rx: 26
    }))), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (PX + PW / 2) + ' ' + (PY + PH / 2 + dy) + ') scale(' + e.toFixed(3) + ') translate(' + -PW / 2 + ' ' + -PH / 2 + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: 12,
      y: 12,
      width: PW,
      height: PH,
      rx: 26,
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 6
    }), /*#__PURE__*/React.createElement("g", {
      clipPath: "url(#ice-clip)"
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (cx - cx * w.s) + ' ' + -w.y * w.s + ') scale(' + w.s.toFixed(4) + ')'
    }, out)), /*#__PURE__*/React.createElement("rect", {
      x: 0,
      y: 0,
      width: PW,
      height: PH,
      rx: 26,
      fill: "none",
      stroke: C.INK,
      strokeWidth: 7
    })));
  }

  /* ---------------- Tor, a la derecha, actua cada cosa ---------------- */
  var CINTA = {
    tipo: 'cinta',
    p: [0, 0, -0.05]
  };
  function torEn(T, j, u, r, c) {
    var p = PS.depie(T, {
        gesto: 0.5
      }),
      cara = Object.assign({}, PS.boca(c.abre, 'sonrisa'));
    r.mira = 0.9;
    r.pesas = null;
    r.musc = null;
    if (j === 1) {
      // curl con gruñido: la alarma le salta encima
      var k = PS.rep(u * 2.4);
      PS.curl(p, k, 0, 0, 'D');
      r.pesas = {
        I: null,
        D: PS.ejeCurl(k)
      };
      cara = u < 0.38 ? {
        boca: 'dientes',
        cejas: 'enojo',
        ojos: 'cerrados'
      } : {
        boca: 'o',
        ojos: 'grandes',
        cejas: 'alzadas'
      };
      r.musc = {
        biceps: true,
        brillo: 0.3 * k
      };
    } else if (j === 2) {
      cara = Object.assign({
        cejas: 'alzadas'
      }, PS.boca(c.abre, 'sonrisa'));
    } else if (j === 3) {
      // la caminadora: camina sin parar con cara de preso
      p = TOR3D.correr(T * 0.75, {
        x: 0,
        z: 0,
        suelo: TOR3D.CINTA_SUELO,
        cansancio: 0.6,
        largo: 0.6,
        alto: 0.4
      });
      cara = {
        boca: 'triste',
        cejas: 'triste'
      };
      r.mira = 0.5;
    } else if (j === 4) {
      // agita la mancuerna como una campana... y no suena
      var sw = Math.sin(T * 7) * clamp((u - 0.15) / 0.1, 0, 1);
      p.manoD = [0.3 + 0.08 * sw, 1.28, 0.3];
      p.codoD = [0.5, -0.6, -0.4];
      r.pesas = {
        I: null,
        D: [0.3 * sw, 1, 0]
      };
      cara = u > 0.86 ? {
        boca: 'o',
        cejas: 'alzadas'
      } : Object.assign({}, PS.boca(c.abre, 'sonrisa'));
    } else if (j === 5) {
      // se apagan las luces: mira a todos lados
      p.cabeza = [0, 35 * Math.sin(T * 1.6), 0];
      cara = {
        ojos: 'grandes',
        boca: 'o',
        cejas: 'triste'
      };
      r.mira = 0;
    } else if (j === 6) {
      // el celular con la X: eso no se hace
      p.manoD = [0.22, 1.25, 0.32];
      p.codoD = [0.4, -0.8, -0.4];
      p.cabeza = [0, 14 * Math.sin(T * 5) * clamp((u - 0.62) / 0.1, 0, 1), 0];
      cara = {
        cejas: 'enojo',
        boca: 'triste'
      };
    } else if (j === 7) {
      p = PS.mezclar(p, E3.poseFlex(1), 0.9);
      cara = {
        boca: 'ondulada',
        color: {
          c: 'verde',
          v: 0.5
        },
        cejas: 'triste'
      };
      r.musc = {
        biceps: 'rojo',
        brillo: 0.4
      };
    } else if (j === 8) {
      p = PS.mezclar(p, E3.poseFlex(1), 0.9);
      cara = {
        boca: 'triste',
        cejas: 'triste'
      };
      r.musc = {
        biceps: 'gris',
        pecho: 'gris'
      };
    } else if (j === 9) {
      cara = Object.assign({
        cejas: 'triste'
      }, PS.boca(c.abre, 'triste'));
    }
    return {
      pose: p,
      cara: cara
    };
  }
  var LINEAS = [{
    vo: 'Iceberg de cosas raras que han pasado en un gimnasio.',
    nombre: 'Gancho'
  }, {
    vo: 'En la cadena de gimnasios Planet Fitness suena una alarma con luces si gruñes, gritas o tiras las pesas al suelo.',
    nombre: 'La alarma'
  }, {
    vo: 'Pagas y no vas. Con la cuota mensual, la gente pagaba 70 % más que pagando por visita. Es decir, la gente paga y no va al gimnasio.',
    nombre: 'Pagas y no vas'
  }, {
    vo: 'La caminadora realmente nació en las cárceles inglesas de 1818. Los presos la utilizaban bastante tiempo durante horas.',
    nombre: 'La caminadora'
  }, {
    vo: 'En inglés, mancuerna es dumbbell, lo que significa campana muda, lo cual realmente venía de un aparato para practicar campanas sin hacer ruido.',
    nombre: 'Campana muda'
  }, {
    vo: 'En 2020, un hombre se quedó encerrado en un gimnasio, estaba nadando y cerraron temprano. Al final, lo terminó sacando la policía.',
    nombre: 'Encerrado'
  }, {
    vo: 'En 2017, una modelo subió la foto de una señora desnuda en el vestuario. La condenaron a tres años de libertad condicional.',
    nombre: 'La foto',
    marca: 'x'
  }, {
    vo: 'En 2019, un fisiculturista se inyectó un gel tipo vaselina para inflar sus brazos. Al final, le terminaron sacando más de un kilo de aceite y músculo muerto.',
    nombre: 'Brazos de aceite',
    marca: 'x'
  }, {
    vo: 'En un estudio de 1993 se encontró que uno de cada 12 culturistas se sentían pequeños y débiles aunque realmente fueran enormes.',
    nombre: 'Vigorexia'
  }, {
    vo: 'En 2023 un influencer murió al caerle en el cuello una barra de 210 kilos. Siempre utiliza barras de seguridad y que alguien te cuide cuando utilices pesos muy muy altos.',
    nombre: 'El fondo'
  }, {
    vo: '¿Cuál de todos te impresionó más? Te leo en los comentarios.',
    nombre: 'Debate'
  }];
  LINEAS.forEach(function (l, j) {
    l.gesto = j === 10 ? 'camara' : 'explica';
    if (j === 10) return;
    l.vista = function (T, u, r, c) {
      var t = torEn(T, j, u, r, c);
      r.pose = t.pose;
      r.cara = t.cara;
      r.absoluta = true;
    };
  });
  global.PT.concepto({
    id: 'iceberg-gym',
    titulo: 'Iceberg del gimnasio',
    escenario: 'gym',
    rotulo: 'ICEBERG *DEL GIMNASIO*',
    claves: {
      alarma: 'amarillo',
      grunes: 'rojo',
      '70': 'amarillo',
      '%': 'amarillo',
      carceles: 'amarillo',
      dumbbell: 'amarillo',
      encerrado: 'amarillo',
      condenaron: 'rojo',
      vaselina: 'rojo',
      culturistas: 'amarillo',
      enormes: 'amarillo',
      policia: 'amarillo',
      seguridad: 'verde',
      comentarios: 'amarillo'
    },
    lineas: LINEAS,
    // Tor a la derecha del panel
    zona: function () {
      return [610, 420, 1050, 1400];
    },
    libre: [],
    // la camara un poco alta: el neon ENTRENA CON TOR de la pared de atras queda arriba, detras del rotulo, y no detras de la cabeza
    camara: [[[0, 0], {
      az: -8,
      el: 16,
      dist: 4.4,
      y: 1.15
    }], [[2, 0.5], {
      az: 8,
      el: 16,
      dist: 4.6,
      y: 1.1
    }], [[3, 0.5], {
      az: 30,
      el: 16,
      dist: 4.8,
      y: 1.1
    }], [[5, 0.5], {
      az: -10,
      el: 18,
      dist: 4.4,
      y: 1.15
    }], [[7, 0.5], {
      az: 12,
      el: 16,
      dist: 4.2,
      y: 1.2
    }], [[9, 0.5], {
      az: 0,
      el: 14,
      dist: 4.0,
      y: 1.2
    }], [[10, 1], {
      az: -6,
      el: 14,
      dist: 3.8,
      y: 1.25
    }]],
    vista: function (T, b, cam, ex, out, j, u) {
      if (j === 3) out.objetos.push(Object.assign({
        avance: 0.75 * 4 * 0.6 * 0.5 * (T - b.f(3, 0))
      }, CINTA));
      if (j === 6) {
        var fig = out.figuras[0];
        if (fig && fig.pose && fig.pose.manoD) out.objetos.push({
          tipo: 'celular',
          p: [fig.pose.manoD[0] - 0.02, fig.pose.manoD[1] + 0.05, fig.pose.manoD[2] + 0.04],
          giro: 0,
          inclina: -20,
          s: 1.6
        });
      }
      if (j === 9) out.objetos.push({
        tipo: 'barra',
        c: [0, 0.225, -0.9],
        eje: [1, 0, 0],
        encuadre: false
      });
    },
    encima: function (T, b) {
      var j = 0;
      for (var q = 0; q < 11; q++) if (b.entre(T, [q, 0], [q, 1])) j = q;
      // se apagan las luces cuando "cerraron temprano" y vuelven con la policia
      var u5 = b.en(T, 5),
        luces = j === 5 ? 0.5 * clamp((u5 - 0.57) / 0.07, 0, 1) * (1 - clamp((u5 - 0.88) / 0.07, 0, 1)) : 0;
      var alarma = j === 1 && b.en(T, 1) > 0.38 ? Math.sin(T * 16) > 0 ? 0.22 : 0 : 0;
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, luces > 0 ? /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0,
          background: C.INK,
          opacity: luces
        }
      }) : null, alarma > 0 ? /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0,
          background: C.RED,
          opacity: alarma
        }
      }) : null, /*#__PURE__*/React.createElement(Iceberg, {
        T: T,
        b: b
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUÁL TE IMPRESIONÓ MÁS?',
      vo: ''
    }
  });
})(window);
