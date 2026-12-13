/* GENERADO por compilar.js desde voy-pa-adentro.jsx — no editar a mano. */
/* ============================================================
   TOR, VOY PA' ADENTRO — la parodia cantada (plano secuencia, PT.concepto)
   Pedido del autor (diciembre de 2026): una parodia del video viral de la entrada a la discoteca (el
   cantante que llega de noche, la luz roja, el fan con el parlante que le pone la base, la gente
   grabando con el celular), pero entrando al gimnasio: Tor llega, que no lo paren, que no le hablen,
   que hoy es pierna y va a hacer su rutina. "Con el mismo ritmo y musica": el mismo tempo (117,5 BPM,
   dembow), pero la base es ORIGINAL (herramientas/audio.py: dembow, sin samples ajenos) y la letra es
   nuestra; no se copia ni la musica ni la letra de la cancion.
   Cada escena dura 2 compases (o los que diga su dur); la voz la arma herramientas/cancion.py: la letra
   a la semicorchea sobre la base, y la base sola (videos/voy-pa-adentro-base.wav) para que Victor la
   grabe cantando. Todos se mueven al pulso (fase del compas desde T = 0).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var E3 = global.E3,
    PS = global.PS,
    P = global.P,
    V = global.V,
    TOR3D = global.TOR3D;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;

  // el tempo de la base: el que dejo cancion.py en voces/ (Victor la canto a 115,2; la voz clonada iba a 117,5)
  var VZ = (global.VOCES || {})['voy-pa-adentro'];
  var BPM = VZ && VZ.bpm || 117.5,
    PULSO = 60 / BPM,
    COMPAS = 4 * PULSO,
    DOS = 2 * COMPAS;
  function fase(T) {
    var x = T / PULSO;
    return x - Math.floor(x);
  }
  function golpe(T) {
    return Math.exp(-fase(T) * 7);
  } // 1 en el bombo y se apaga
  function cae(T) {
    return 0.5 + 0.5 * Math.cos(2 * Math.PI * fase(T));
  } // 1 en cada pulso (la cabeza baja)
  function vaiven(T) {
    return Math.sin(Math.PI * T / PULSO);
  } // de un lado al otro, cada dos pulsos
  function ee(x) {
    return Easing.easeInOutSine(clamp(x, 0, 1));
  }
  function ventana(u, a, c, r) {
    r = r || 0.07;
    return ee((u - a) / r) * (1 - ee((u - c) / r));
  }
  var L3 = function (a, c, k) {
    return E3.lerp3(a, c, k);
  };
  function mundo(q, ang, x, z) {
    var a = ang * Math.PI / 180,
      c = Math.cos(a),
      s = Math.sin(a);
    return [x + q[0] * c + q[2] * s, q[1], z - q[0] * s + q[2] * c];
  }
  function hacia(desde, hasta) {
    return Math.atan2(hasta[0] - desde[0], hasta[1] - desde[1]) * 180 / Math.PI;
  }

  // donde esta cada uno (x, z)
  var LLEGA = [2.6, 0.45],
    CENTRO = [0, 0],
    ADENTRO = [0, -3.3];
  var FAN = [-0.66, 1.05],
    NOVIA = [-0.74, -0.8],
    PATO = [0.8, -0.62],
    PATO2 = [1.3, -0.95],
    PREG = [1.05, 0.2],
    ENTRA = [2.6, 0.9];
  var A_FAN = hacia(FAN, CENTRO),
    A_NOVIA = hacia(NOVIA, CENTRO),
    A_PREG = hacia(PREG, CENTRO);

  // Tor de pie bailando al pulso (local, mirando a +z); la mano I lleva el shaker
  function bailar(T) {
    var p = PS.depie(T, {
        gesto: 0
      }),
      dn = cae(T),
      lado = vaiven(T);
    p.cadera = [p.cadera[0] + 0.022 * lado, p.cadera[1] - 0.03 * dn, p.cadera[2]];
    p.tronco = [p.tronco[0] + 3 * dn, p.tronco[1] + 5 * lado, p.tronco[2] - 2 * lado];
    p.cabeza = [p.cabeza[0] - 7 * dn, p.cabeza[1], p.cabeza[2]];
    p.manoI = [-0.3, 0.95 + 0.02 * dn, 0.14];
    p.codoI = [0.35, 0.2, -1];
    return p;
  }
  // el gesto de cada linea (en la pose local de Tor mirando a la camara); devuelve cuanto mira a la camara
  function gesto(p, T, j, u, cam) {
    var dn = cae(T),
      mira = 0.9,
      k;
    var pon = function (L, mano, codo, kk) {
      if (kk <= 0) return;
      p['mano' + L] = L3(p['mano' + L], mano, kk);
      if (codo) p['codo' + L] = L3(p['codo' + L], codo, kk);
    };
    var corta = function (kk) {
      pon('D', [0.28, 1.2 + 0.08 * dn, 0.44], [0.6, -0.6, -0.3], kk);
    }; // la mano que corta el aire al pulso
    if (j === 0) {
      pon('D', [0.1, 1.79, 0.2], [0.55, -0.7, 0.1], ventana(u, 0.74, 0.92)); // se acomoda las gafas
    } else if (j === 1) {
      corta(ventana(u, 0.02, 0.5));
      k = ventana(u, 0.52, 0.97);
      pon('D', [0.62, 1.42, -0.06], [0.4, -0.4, -0.6], k); // "no me paren en la puerta": al patovica
      p.cabeza = [p.cabeza[0], p.cabeza[1] + 38 * k, p.cabeza[2]];
      mira = 0.9 * (1 - k);
    } else if (j === 2) {
      pon('I', [-0.26, 1.92, 0.22], [0.5, -0.9, 0.1], ventana(u, 0.02, 0.42)); // "traigo el shaker"
      pon('D', [0.12, 1.47, 0.3], [0.4, -0.2, -0.8], ventana(u, 0.4, 0.66)); // "y la toalla"
      k = ventana(u, 0.66, 1.2); // "la rutina ya esta abierta"
      pon('I', [-0.66, 1.42, 0.22], [0.4, -0.5, 0.2], k);
      pon('D', [0.66, 1.42, 0.22], [0.4, -0.5, 0.2], k);
    } else if (j === 3) {
      corta(ventana(u, 0.02, 0.48));
      pon('D', [0.3, 1.45, 0.46], [0.6, -0.5, -0.2], ventana(u, 0.48, 0.7)); // "no me hablen": la palma
      k = ventana(u, 0.7, 1.2); // "no me graben": la mano a la camara
      if (k > 0 && cam) {
        var az = (cam.az || 0) * Math.PI / 180;
        pon('D', [0.03 + Math.sin(az) * 0.85, 1.6, Math.cos(az) * 0.85], [0.3, -1, 0], k);
        p.cabeza = [p.cabeza[0] + 6 * k, p.cabeza[1] - 24 * k, p.cabeza[2]];
        mira = 0.9 * (1 - k);
      }
    } else if (j === 4) {
      k = ventana(u, 0.02, 0.52); // "que hoy es pierna": las manos a los muslos
      p.tronco = [p.tronco[0] + 14 * k, p.tronco[1], p.tronco[2]];
      pon('D', [0.2, 0.74 + 0.04 * dn, 0.22], [0.5, 0.1, -0.8], k);
      pon('I', [-0.2, 0.76 + 0.04 * dn, 0.22], [0.5, 0.1, -0.8], k);
      pon('D', [0.16, 1.8, 0.13], [0.5, -0.8, 0.1], ventana(u, 0.56, 1.2)); // "y los que saben, saben": la sien
    } else if (j === 5 || j === 7) {
      k = ventana(u, j === 5 ? 0.2 : 0.02, j === 5 ? 0.6 : 0.55); // le preguntan (el de la derecha): brazos cruzados
      pon('I', [0.14, 1.3, 0.25], [-0.5, -0.4, 0.6], k);
      pon('D', [-0.14, 1.26, 0.28], [-0.5, -0.4, 0.6], k);
      p.cabeza = [p.cabeza[0] + 4 * k, p.cabeza[1] + 34 * k, p.cabeza[2]];
      mira = 0.9 * (1 - k);
      var k2 = ventana(u, j === 5 ? 0.6 : 0.55, 1.2); // "despues" / "no, no, no": el dedo
      pon('D', [0.26 + 0.05 * Math.sin(2 * Math.PI * T / PULSO), 1.62, 0.32], [0.6, -0.7, -0.2], k2);
      if (j === 7) p.cabeza = [p.cabeza[0], p.cabeza[1] + 24 * vaiven(T) * k2, p.cabeza[2]];
    } else if (j === 6) {
      k = ventana(u, 0.04, 0.95); // sentadillas al pulso (cada dos)
      var hondo = k * 0.2 * (0.5 - 0.5 * Math.cos(Math.PI * T / PULSO));
      p.cadera = [p.cadera[0] * (1 - k), p.cadera[1] - hondo, p.cadera[2] - 0.6 * hondo];
      p.tronco = [p.tronco[0] + 34 * hondo, p.tronco[1] * (1 - k), p.tronco[2]];
      p.pieI = [-0.25, 0.115, 0.04];
      p.pieD = [0.25, 0.115, 0.04];
      p.rodillaI = [0.35, 0, 1];
      p.rodillaD = [0.35, 0, 1];
      pon('I', [-0.06, 1.3 - hondo * 0.9, 0.32], [0.4, -0.6, -0.4], k);
      pon('D', [0.06, 1.3 - hondo * 0.9, 0.32], [0.4, -0.6, -0.4], k);
    } else if (j === 8) {
      k = ventana(u, 0.02, 0.34); // "audifonos puestos": las manos a las orejas
      pon('D', [0.21, 1.76, 0.03], [0.6, -0.4, -0.3], k);
      pon('I', [-0.21, 1.76, 0.03], [0.6, -0.4, -0.3], k);
      pon('D', [0.08, 1.37, 0.27], [0.5, -0.3, -0.6], ventana(u, 0.36, 0.62)); // "aqui entreno yo": el pulgar al pecho
      var fl = ventana(u, 0.62, 1.3, 0.1); // y saca biceps
      if (fl > 0) {
        var pf = E3.poseFlex(1);
        ['manoI', 'manoD', 'codoI', 'codoD'].forEach(function (q) {
          p[q] = L3(p[q], pf[q], fl);
        });
      }
    } else if (j === 9) {
      pon('D', [0.36, 1.56, -0.12], [0.6, -0.5, -0.4], ventana(u, 0.04, 0.46)); // "voy pa' adentro": el pulgar para atras
    }
    return mira;
  }

  // la pose de Tor en el mundo y hacia donde mira (llega caminando, canta, y al final se mete al gimnasio)
  function torPose(T, b, j, u, cam) {
    var p,
      mira = 0.9;
    if (j === 0 && u < 0.66) {
      var w = clamp(u / 0.62, 0, 1);
      var pc = PS.caminar(T, LLEGA, CENTRO, Easing.easeOutQuad(w));
      if (u > 0.56) p = PS.mezclar(pc, PS.girar(bailar(T), hacia(LLEGA, CENTRO), 0, 0), ee((u - 0.56) / 0.1));else p = pc;
      mira = 0;
    } else if (j === 9 && u > 0.5) {
      var giro = 180 * ee((u - 0.5) / 0.12);
      var ps = PS.girar(bailar(T), giro, 0, 0);
      var wc = clamp((u - 0.58) / 0.42, 0, 1);
      if (wc > 0) {
        var pw = PS.caminar(T, CENTRO, ADENTRO, Easing.easeInQuad(wc) * 0.6 + wc * 0.4);
        p = PS.mezclar(ps, pw, ee(wc / 0.12));
      } else p = ps;
      mira = 0.9 * (1 - ee((u - 0.5) / 0.08));
    } else {
      p = bailar(T);
      var ang = 0;
      if (j === 0) ang = hacia(LLEGA, CENTRO) * (1 - ee((u - 0.66) / 0.14));
      mira = gesto(p, T, j, u, cam);
      if (j === 0) mira = 0.9 * ee((u - 0.7) / 0.1);
      p = PS.girar(p, ang, 0, 0);
    }
    if (mira > 0) PS.mirarCamara(p, cam, mira);
    return p;
  }

  // la gente: el fan con el parlante, la novia que graba, el patovica y el que pregunta
  function gente(T, b, j, u) {
    var dn = cae(T),
      lado = vaiven(T),
      festeja = j === 9 ? ee((u - 0.55) / 0.1) : 0;
    var figs = [],
      objs = [];
    var depie = function (fase0) {
      var q = PS.depie(T + fase0, {
        gesto: 0
      });
      q.cadera = [q.cadera[0] + 0.015 * lado, q.cadera[1] - 0.02 * dn, q.cadera[2]];
      q.cabeza = [q.cabeza[0] - 5 * dn, q.cabeza[1], q.cabeza[2]];
      return q;
    };
    // el fan (de espaldas a la camara): el parlante en alto con la mano de adentro y el celular en la otra
    var pf = depie(1.3);
    pf.manoI = L3([-0.2, 1.34 + 0.015 * dn, 0.5], [-0.12, 1.95, 0.3], festeja);
    pf.codoI = [0.5, -0.6, -0.2];
    pf.manoD = [0.17, 1.24, 0.3];
    pf.codoD = [0.6, -0.5, -0.3];
    pf.cabeza = [pf.cabeza[0] - 6, pf.cabeza[1], pf.cabeza[2]];
    var wf = PS.girar(pf, A_FAN, FAN[0], FAN[1]);
    figs.push({
      quien: 'flaco',
      pose: wf,
      ropa: {
        camiseta: 'negro',
        short: 'gris'
      },
      cara: {
        boca: festeja > 0.3 ? 'abierta' : 'sonrisa'
      },
      encuadre: false
    });
    var parlante = [wf.manoI[0], wf.manoI[1] - 0.19, wf.manoI[2]];
    objs.push({
      tipo: 'parlante',
      p: parlante,
      giro: A_FAN,
      pulso: golpe(T)
    });
    objs.push({
      tipo: 'celular',
      p: mundo([0.17, 1.33, 0.34], A_FAN, FAN[0], FAN[1]),
      giro: A_FAN + 180,
      inclina: -12
    });
    // la novia: graba con el celular a la altura de la cara (al final festeja con los brazos arriba)
    var pn = E3.poseNovia({
      cabeza: [-4 - 4 * dn, 0, -4],
      tronco: [0, 0, 2 + 2 * lado]
    });
    pn.cadera = [0.015 * lado, 1.0 - 0.02 * dn, 0];
    pn.manoD = L3([0.05, 1.53, 0.3], [0.32, 2.0, 0.12], festeja);
    pn.codoD = L3([0.8, -0.6, -0.2], [0.5, -1, 0], festeja);
    pn.manoI = L3([-0.12, 1.2, 0.22], [-0.32, 2.0, 0.12], festeja);
    pn.codoI = L3([0.6, -0.3, -0.6], [0.5, -1, 0], festeja);
    var wn = PS.girar(pn, A_NOVIA, NOVIA[0], NOVIA[1]);
    figs.push({
      quien: 'novia',
      pose: wn,
      cara: {
        boca: festeja > 0.3 ? 'abierta' : 'sonrisa'
      },
      encuadre: false
    });
    objs.push({
      tipo: 'celular',
      p: festeja > 0.5 ? [wn.manoD[0], wn.manoD[1] + 0.04, wn.manoD[2]] : mundo([0.05, 1.6, 0.36], A_NOVIA, NOVIA[0], NOVIA[1]),
      giro: A_NOVIA + 180,
      inclina: festeja > 0.5 ? 70 : -6
    });
    // el patovica: brazos cruzados; en "no me paren en la puerta" se corre con las manos arriba; al final, "pase"
    var corre = j > 1 ? 1 : j === 1 ? ee((u - 0.56) / 0.18) : 0;
    var manos = j === 1 ? ventana(u, 0.56, 0.86) : 0;
    var pase = j === 9 ? ventana(u, 0.52, 1.3) : 0;
    var lugar = [PATO[0] + (PATO2[0] - PATO[0]) * corre, PATO[1] + (PATO2[1] - PATO[1]) * corre];
    var pp = depie(2.1);
    pp.manoI = [0.14, 1.3, 0.24];
    pp.codoI = [-0.5, -0.4, 0.6];
    pp.manoD = [-0.14, 1.26, 0.27];
    pp.codoD = [-0.5, -0.4, 0.6];
    pp.manoI = L3(pp.manoI, [-0.36, 1.62, 0.3], manos);
    pp.manoD = L3(pp.manoD, [0.36, 1.62, 0.3], manos);
    pp.codoI = L3(pp.codoI, [0.6, -0.6, -0.2], manos);
    pp.codoD = L3(pp.codoD, [0.6, -0.6, -0.2], manos);
    pp.manoI = L3(pp.manoI, [-0.62, 1.2, -0.2], pase);
    pp.codoI = L3(pp.codoI, [0.4, -0.3, -0.6], pase);
    figs.push({
      quien: 'tor',
      pose: PS.girar(pp, -24 - 40 * pase, lugar[0], lugar[1]),
      ropa: {
        camiseta: 'negro',
        short: 'negro'
      },
      gafas: 'sol',
      cara: {
        boca: manos > 0.3 ? 'o' : 'recta',
        cejas: manos > 0.3 ? 'alzadas' : 'enojo'
      },
      encuadre: false
    });
    // el que pregunta ("bro, ¿me prestas la maquina?", "¿cual rutina haces?"): la mano abierta hacia Tor
    // entra recien en el verso, desde la derecha
    if (j >= 5) {
      var pide = j === 5 ? ventana(u, 0.22, 0.58) : j === 7 ? ventana(u, 0.04, 0.53) : 0;
      var pq = depie(0.6);
      pq.manoD = L3(pq.manoD, [0.22, 1.24, 0.46], pide);
      pq.codoD = L3(pq.codoD, [0.6, -0.6, -0.3], pide);
      pq.cabeza = [pq.cabeza[0] + 6 * pide, pq.cabeza[1], pq.cabeza[2] + 10 * pide];
      pq.manoI = L3(pq.manoI, [-0.3, 1.95, 0.2], festeja);
      pq.codoI = L3(pq.codoI, [0.5, -1, 0], festeja);
      var wq = PS.girar(pq, A_PREG, PREG[0], PREG[1]);
      if (j === 5 && u < 0.24) {
        var pc = PS.caminar(T, ENTRA, PREG, Easing.easeOutQuad(clamp(u / 0.2, 0, 1)));
        wq = PS.mezclar(pc, wq, ee((u - 0.18) / 0.06));
      }
      figs.push({
        quien: 'flaco',
        pose: wq,
        ropa: {
          camiseta: 'amarillo',
          short: 'gris'
        },
        cara: pide > 0.3 ? {
          cejas: 'alzadas',
          boca: 'o'
        } : {
          boca: festeja > 0.3 ? 'abierta' : 'sonrisa'
        },
        encuadre: false
      });
    }
    return {
      figuras: figs,
      objetos: objs,
      parlante: parlante
    };
  }
  var ult = {
    T: -1
  };
  function actual(T, b) {
    var j = 0;
    for (var i = 0; i < 10; i++) if (T >= b.f(i, 0)) j = i;
    return j;
  }

  // un globo de historieta con "?" (el que pregunta)
  function Globo(props) {
    var c = props.c,
      e = props.e;
    if (!c || e <= 0.01) return null;
    var s = Easing.easeOutBack(clamp(e, 0, 1));
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + c[0].toFixed(1) + ' ' + (c[1] - 150).toFixed(1) + ') scale(' + s.toFixed(3) + ')',
      opacity: clamp(e * 2, 0, 1)
    }, /*#__PURE__*/React.createElement("path", {
      d: "M -62 -48 Q -62 -88 -22 -88 L 22 -88 Q 62 -88 62 -48 L 62 -8 Q 62 32 22 32 L 4 32 L -18 66 L -14 32 L -22 32 Q -62 32 -62 -8 Z",
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 9,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 8,
      textAnchor: "middle",
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 84,
      fill: C.INK
    }, "?"));
  }
  // las notas que salen del parlante
  function Notas(props) {
    var T = props.T,
      c = props.c;
    if (!c) return null;
    return /*#__PURE__*/React.createElement("g", null, [0, 1, 2, 3].map(function (i) {
      var u = (T / (2 * PULSO) + i / 4) % 1,
        x = c[0] - 30 + 70 * Math.sin(u * 5 + i * 1.7),
        y = c[1] - 60 - 300 * u,
        op = Math.sin(Math.PI * u);
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        opacity: op.toFixed(2),
        transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (-12 + 10 * Math.sin(T * 3 + i)).toFixed(1) + ')'
      }, /*#__PURE__*/React.createElement("line", {
        x1: 14,
        y1: 0,
        x2: 14,
        y2: -62,
        stroke: C.INK,
        strokeWidth: 8,
        strokeLinecap: "round"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M14 -62 Q 34 -54 36 -34",
        fill: "none",
        stroke: C.INK,
        strokeWidth: 8,
        strokeLinecap: "round"
      }), /*#__PURE__*/React.createElement("ellipse", {
        cx: 0,
        cy: 0,
        rx: 17,
        ry: 13,
        transform: "rotate(-20)",
        fill: i % 2 ? C.YEL : '#ffffff',
        stroke: C.INK,
        strokeWidth: 6
      }));
    }));
  }
  var DUR = DOS; // cada linea, dos compases
  global.PT.concepto({
    id: 'voy-pa-adentro',
    titulo: "Tor, voy pa' adentro (la parodia)",
    escenario: {
      tipo: 'gym',
      rojo: true
    },
    suave: false,
    figura: {
      gafas: 'sol',
      ropa: {
        short: 'negro'
      }
    },
    rotulo: "VOY PA' *ADENTRO*",
    claves: {
      adentro: 'amarillo',
      pierna: 'verde',
      graben: 'rojo',
      'después': 'rojo',
      yo: 'amarillo'
    },
    camara: [[[0, 0], {
      az: -30,
      el: 3,
      dist: 5.6,
      y: 1.12,
      dx: 1.6
    }], [[0, 0.45], {
      az: -18,
      el: 3,
      dist: 5.0,
      y: 1.15,
      dx: 0.9
    }], [[0, 0.85], {
      az: -8,
      el: 4,
      dist: 4.6,
      y: 1.3,
      dx: 0.1
    }], [[1, 0.15], {
      az: -4,
      el: 4,
      dist: 4.4,
      y: 1.55,
      dx: 0.05
    }], [[1, 0.8], {
      az: 10,
      el: 4,
      dist: 7.3,
      y: 1.3,
      dx: 0.32
    }], [[2, 0.5], {
      az: 8,
      el: 4,
      dist: 4.3,
      y: 1.58,
      dx: -0.05
    }], [[3, 0.4], {
      az: 2,
      el: 3,
      dist: 4.1,
      y: 1.6,
      dx: 0
    }], [[3, 0.88], {
      az: 0,
      el: 3,
      dist: 3.5,
      y: 1.62,
      dx: 0.02
    }], [[4, 0.35], {
      az: -6,
      el: 6,
      dist: 6.3,
      y: 1.05,
      dx: 0
    }], [[4, 0.85], {
      az: 0,
      el: 4,
      dist: 4.3,
      y: 1.6,
      dx: 0
    }], [[5, 0.4], {
      az: 18,
      el: 4,
      dist: 5.4,
      y: 1.45,
      dx: 0.35
    }], [[6, 0.5], {
      az: 8,
      el: 6,
      dist: 4.9,
      y: 1.0,
      dx: 0
    }], [[7, 0.4], {
      az: 18,
      el: 4,
      dist: 5.4,
      y: 1.45,
      dx: 0.35
    }], [[8, 0.3], {
      az: 4,
      el: 3,
      dist: 3.9,
      y: 1.65,
      dx: 0
    }], [[8, 0.85], {
      az: -6,
      el: 4,
      dist: 4.7,
      y: 1.5,
      dx: 0
    }], [[9, 0.25], {
      az: 10,
      el: 3,
      dist: 3.9,
      y: 1.62,
      dx: 0
    }], [[9, 0.55], {
      az: 8,
      el: 5,
      dist: 5.0,
      y: 1.45,
      dx: 0
    }], [[9, 1], {
      az: 6,
      el: 7,
      dist: 6.5,
      y: 1.3,
      dx: 0,
      dz: -1.0
    }]],
    zona: function (T, b) {
      return b.entre(T, [6, 0], [6, 1]) ? [70, 620, 1010, 1330] : null;
    },
    libre: [[[1, 0.1], [5, 0.2]], [[7, 0.6], [9, 0.45]]],
    lineas: [{
      vo: '',
      dur: DUR,
      nombre: 'Intro'
    }, {
      vo: "Voy pa' adentro, voy pa' adentro, no me paren en la puerta,",
      dur: DUR,
      nombre: 'Coro 1'
    }, {
      vo: 'traigo el shaker y la toalla, la rutina ya está abierta,',
      dur: DUR,
      nombre: 'Coro 2'
    }, {
      vo: "voy pa' adentro, voy pa' adentro, no me hablen, no me graben,",
      dur: DUR,
      nombre: 'Coro 3'
    }, {
      vo: 'hoy día de pierna, y los que saben, ya saben.',
      dur: DUR,
      nombre: 'Coro 4'
    }, {
      vo: 'Oye bro, ¿me prestas la máquina? Después.',
      dur: DUR,
      nombre: 'Verso 1'
    }, {
      vo: '¿No ves que voy por la tercera serie y me faltan aún 10?',
      dur: DUR,
      nombre: 'Verso 2'
    }, {
      vo: 'Wow bro, ¿y qué rutina haces? No, no, no, no, no, no, no, no.',
      dur: DUR,
      nombre: 'Verso 3'
    }, {
      vo: 'Nada de eso. Audífonos puestos, aquí entreno yo.',
      dur: DUR,
      nombre: 'Verso 4'
    }, {
      vo: "Voy pa' adentro, voy pa' adentro, voy pa' adentro, voy pa' adentro.",
      dur: DUR,
      nombre: 'Corte'
    }],
    vista: function (T, b, cam, ex, out, j, u) {
      var fig = out.figuras[0],
        abre = ex ? ex.abre : 0;
      fig.pose = torPose(T, b, j, u, cam);
      var cara = Object.assign({}, PS.boca(abre));
      if (j === 1 && u > 0.55 || j === 3 && u > 0.5 || j === 5 || j === 7) cara.cejas = 'enojo';
      if (j === 0 || j === 9 && u > 0.5) cara = {
        boca: 'sonrisa'
      };
      fig.cara = cara;
      fig.musc = j === 4 && u < 0.55 ? {
        cuadriceps: true,
        brillo: 0.5
      } : j === 8 && u > 0.62 ? {
        biceps: true,
        brillo: 0.45
      } : null;
      fig.audifonos = j > 8 || j === 8 && u > 0.24;
      out.objetos = [];
      // el shaker en la mano izquierda (la toalla va al cuello: fig.toalla)
      fig.toalla = true;
      var mI = fig.pose.manoI;
      out.objetos.push({
        tipo: 'shaker',
        p: [mI[0], mI[1] - 0.11, mI[2]],
        giro: (fig.pose.tronco || [0, 0, 0])[1]
      });
      var g = gente(T, b, j, u);
      out.figuras = out.figuras.concat(g.figuras);
      out.objetos = out.objetos.concat(g.objetos);
      out.escenario = {
        tipo: 'gym',
        rojo: true,
        luz: [fig.pose.cadera[0], fig.pose.cadera[2]]
      };
      ult = {
        T: T,
        parlante: g.parlante
      };
    },
    lienzo: function (T, b, pr) {
      var j = actual(T, b),
        u = b.en(T, j),
        r = [];
      var c = ult.T === T && ult.parlante ? pr(ult.parlante) : null;
      if (c) {
        r.push(/*#__PURE__*/React.createElement(Notas, {
          key: "no",
          T: T,
          c: c
        }));
        r.push(/*#__PURE__*/React.createElement(V.Ondas, {
          key: "on",
          T: T,
          c: c,
          v: 0.35 + 0.65 * golpe(T),
          r: 70
        }));
      }
      if (j === 5 || j === 7) r.push(/*#__PURE__*/React.createElement(Globo, {
        key: "gl",
        c: pr('cabeza', 4),
        e: ventana(u, 0.06, j === 5 ? 0.56 : 0.5, 0.06)
      }));
      if (j === 9) r.push(/*#__PURE__*/React.createElement(V.Confeti, {
        key: "cf",
        T: T,
        desde: b.f(9, 0.52),
        n: 46
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var j = actual(T, b),
        r = [];
      // "no me graben": el flash de los celulares
      if (j === 3) {
        var u = b.en(T, 3),
          fl = 0;
        [0.74, 0.82, 0.9].forEach(function (q) {
          fl = Math.max(fl, Math.exp(-Math.max(0, u - q) * 60) * (u >= q ? 1 : 0));
        });
        if (fl > 0.02) r.push(/*#__PURE__*/React.createElement("div", {
          key: "fl",
          style: {
            position: 'absolute',
            inset: 0,
            background: '#ffffff',
            opacity: (0.55 * fl).toFixed(2)
          }
        }));
      }
      // "voy por la tercera serie y me faltan diez"
      if (j === 6) {
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "s3",
          T: T,
          cuando: b.f(6, 0.14),
          hasta: b.f(6, 0.42),
          text: "SERIE 3",
          color: "amarillo",
          y: 480,
          px: 120
        }));
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "f10",
          T: T,
          cuando: b.f(6, 0.44),
          hasta: b.f(6, 0.97),
          text: "FALTAN 10",
          color: "rojo",
          y: 480,
          px: 120
        }));
      }
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    sobre: function () {
      return null;
    },
    golpes: [[3, 0.74], [3, 0.82], [3, 0.9]],
    accion: {
      dur: DOS,
      pregunta: '¿A QUIÉN SE LO MANDAS?',
      vo: ''
    }
  });
})(window);
