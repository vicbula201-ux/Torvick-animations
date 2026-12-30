/* GENERADO por compilar.js desde cine-mando.jsx — no editar a mano. */
/* ============================================================
   El equipo de un comando de mar, aire y tierra: casco con vision nocturna, chaleco, mascara, rebreather, traje de
   neopreno, aletas (se suman a CINET.ropa) y lo que lleva en las manos o usa el grupo (C.G). Sin escudos ni marcas.
     modelo: { mono: tela, camo: true, franja: false, botas: true, chaleco: color, casco: 'mando', visor: 'arriba' | 'abajo',
               auris: true, buceo: true (mascara), rebreather: true, neo: color (capucha), aletas: true, panuelo: color, parche: color }
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    azar = C.azar,
    G = C.G,
    P = C.pieza,
    q0 = K.prim,
    H = K.taller,
    REP = K.REP;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    mez = ve.mez,
    norma = ve.norma,
    caja = P.caja,
    cil = P.cil,
    bola = P.bola,
    torno = P.torno,
    blando = P.blando,
    pon = P.pon,
    L0 = {
      linea: 0,
      sombra: false
    };
  var cono = q0.cono,
    elip = q0.elip,
    esfera = q0.esfera,
    cajaR = q0.cajaR,
    toro = q0.toro,
    corte = q0.corte,
    dos = H.dos,
    elip0 = H.elip0,
    cas = H.cas,
    cap = H.cap,
    campo = K.campo;
  var TI = 0x17130F,
    NE = 0x24262B,
    GO = 0x2E3035;

  /* ---------------- la ropa ---------------- */
  // el chaleco: sigue la camiseta un poco mas afuera; tirantes, faja y bolsillos
  var CAM = null;
  function sobre(x, y, z) {
    if (!CAM) CAM = H.camiseta();
    return campo(CAM, x, y, z);
  }
  var CAJ_T = [-0.24, 1.00, -0.24, 0.24, 1.50, 0.26];
  function tor(f, k) {
    return [{
      h: 'torax',
      k: k || 0.006,
      caja: CAJ_T,
      f: f
    }];
  }
  function placasP() {
    return tor(function (x, y, z) {
      var e = Math.abs(x) - 0.128,
        a = y - 1.385 + 0.35 * Math.max(0, Math.abs(x) - 0.075),
        b = 1.085 - y;
      return Math.max(sobre(x, y, z) - 0.024, e, a, b, 0.03 - Math.abs(z));
    });
  }
  function tirantesP() {
    return tor(function (x, y, z) {
      return Math.max(sobre(x, y, z) - 0.017, Math.abs(Math.abs(x) - 0.088) - 0.024, 1.33 - y);
    });
  }
  function fajaP() {
    return tor(function (x, y, z) {
      return Math.max(sobre(x, y, z) - 0.014, Math.abs(y - 1.150) - 0.046, Math.abs(x) - 0.215);
    });
  }
  function bolsillosP() {
    var L = [];
    [-0.078, 0, 0.078].forEach(function (x) {
      L.push(cajaR([x, 1.130, 0.166 - Math.abs(x) * 0.16], [0.033, 0.062, 0.019], 0.010, 'torax', 0.004));
    });
    L.push(cajaR([0.035, 1.290, 0.155], [0.070, 0.040, 0.013], 0.009, 'torax', 0.004), cajaR([0, 1.235, -0.172], [0.095, 0.120, 0.034], 0.022, 'torax', 0.006));
    return L;
  }
  function tapitasP() {
    var L = [];
    [-0.078, 0, 0.078].forEach(function (x) {
      L.push(cajaR([x, 1.172, 0.176 - Math.abs(x) * 0.16], [0.034, 0.017, 0.014], 0.007, 'torax', 0.003));
    });
    L.push(cajaR([0.035, 1.318, 0.163], [0.071, 0.014, 0.010], 0.006, 'torax', 0.003));
    return L;
  }
  function radioP() {
    return [cajaR([-0.108, 1.300, 0.128], [0.022, 0.044, 0.018], 0.007, 'torax', 0.004), cono([-0.116, 1.34, 0.128], [-0.122, 1.455, 0.112], 0.0045, 0.0035, 'torax', 0.004)];
  }
  // el casco: cascaron alto que deja las orejas afuera, riel a cada lado y el soporte de adelante
  function mandoF(x, y, z, g) {
    return elip0([0, 1.722, -0.016], [0.127 + g, 0.131 + g, 0.150 + g], x, y, z);
  }
  function filoM(x, z) {
    var l = clamp((0.075 - Math.abs(z + 0.010)) / 0.03, 0, 1),
      at = clamp((-z - 0.06) / 0.05, 0, 1);
    return 1.747 + 0.018 * l - 0.062 * at;
  }
  function cascoMP() {
    return cas(function (x, y, z) {
      return Math.max(mandoF(x, y, z, 0), filoM(x, z) - y);
    }).concat([elip([0, 1.853, -0.02], [0.020, 0.004, 0.06], 'cabeza', 0.004)]);
  }
  function cascoMbP() {
    return cas(function (x, y, z) {
      return Math.max(mandoF(x, y, z, 0.003), Math.abs(y - filoM(x, z) - 0.003) - 0.0055);
    });
  }
  function rielP() {
    return dos([cajaR([0.128, 1.778, -0.014], [0.0055, 0.0085, 0.052], 0.003, 'cabeza', 0.003), cajaR([0.121, 1.772, -0.070], [0.006, 0.010, 0.012], 0.003, 'cabeza', 0.003)]).concat([cajaR([0, 1.795, 0.124], [0.022, 0.024, 0.008], 0.005, 'cabeza', 0.003)]);
  }
  function parchesP() {
    return cas(function (x, y, z) {
      return Math.max(mandoF(x, y, z, 0.0025), Math.max(Math.abs(x) - 0.038, Math.abs(z + 0.02) - 0.036), 1.80 - y);
    }).concat(cas(function (x, y, z) {
      return Math.max(mandoF(x, y, z, 0.0025), Math.abs(Math.abs(x) - 0.085) - 0.018, Math.abs(z + 0.03) - 0.036, 1.795 - y);
    }));
  }
  // la vision nocturna: dos tubos en su brazo, abajo (delante de los ojos) o arriba
  function visorP(ab) {
    var L = [];
    if (ab) {
      dos([cono([0.032, 1.688, 0.118], [0.032, 1.688, 0.190], 0.0225, 0.0205, 'cabeza', 0.004), cono([0.032, 1.688, 0.186], [0.032, 1.688, 0.204], 0.0245, 0.0245, 'cabeza', 0.003)]).forEach(function (q) {
        L.push(q);
      });
      L.push(cajaR([0, 1.712, 0.150], [0.034, 0.010, 0.022], 0.005, 'cabeza', 0.004), cajaR([0, 1.758, 0.142], [0.011, 0.048, 0.007], 0.004, 'cabeza', 0.003));
    } else {
      dos([cono([0.032, 1.868, 0.092], [0.032, 1.912, 0.150], 0.0225, 0.0205, 'cabeza', 0.004), cono([0.032, 1.909, 0.146], [0.032, 1.920, 0.160], 0.0245, 0.0245, 'cabeza', 0.003)]).forEach(function (q) {
        L.push(q);
      });
      L.push(cajaR([0, 1.878, 0.126], [0.034, 0.012, 0.016], 0.005, 'cabeza', 0.004), cajaR([0, 1.838, 0.134], [0.011, 0.040, 0.007], 0.004, 'cabeza', 0.003));
    }
    return L.map(function (q) {
      return Object.assign({}, q);
    });
  }
  function lentesP(ab) {
    return dos([ab ? esfera([0.032, 1.688, 0.202], 0.019, 'cabeza', 0.002) : esfera([0.032, 1.919, 0.158], 0.019, 'cabeza', 0.002)]);
  }
  function aurisP() {
    return dos([elip([0.112, 1.676, -0.012], [0.034, 0.056, 0.047], 'cabeza', 0.004), cajaR([0.130, 1.740, -0.012], [0.006, 0.030, 0.009], 0.003, 'cabeza', 0.004)]).concat([cono([0.128, 1.655, 0.022], [0.088, 1.612, 0.092], 0.0038, 0.0036, 'cabeza', 0.002), elip([0.066, 1.606, 0.104], [0.012, 0.008, 0.008], 'cabeza', 0.002)]);
  }
  // la boina: el aro ajustado en la frente y la copa caida hacia la derecha; el parche va sobre el ojo izquierdo
  function boinaP() {
    var a = 13 * Math.PI / 180,
      E = {
        X: [Math.cos(a), Math.sin(a), 0],
        Y: [-Math.sin(a), Math.cos(a), 0],
        Z: [0, 0, 1]
      };
    return cas(function (x, y, z) {
      return Math.max(elip0([0, 1.742, -0.012], [0.112, 0.060, 0.127], x, y, z), 1.734 + 0.10 * Math.max(0, -z - 0.03) * -0.3 - y);
    }).concat([elip([-0.014, 1.790, -0.016], [0.136, 0.036, 0.138], 'cabeza', 0.030, E), elip([-0.112, 1.752, -0.010], [0.036, 0.030, 0.088], 'cabeza', 0.030, E)]);
  }
  function escudoBP(g) {
    return [cajaR([0.050, 1.782, 0.116], [0.020 + g, 0.025 + g, 0.0065 - g * 0.4], 0.005, 'cabeza', 0.002, {
      X: [0.93, 0, -0.36],
      Y: [0.06, 0.985, 0.155],
      Z: [0.355, -0.17, 0.92]
    })];
  }
  function parcheMP() {
    return [Object.assign({}, elip(H.enBrazo(0.112, 0.060, 0.004), [0.012, 0.034, 0.028], 'brazoL', 0.002, H.EJB))];
  }
  function barbijoP() {
    return dos([cono([0.118, 1.745, 0.046], [0.098, 1.60, 0.030], 0.0050, 0.0050, 'cabeza', 0.002), cono([0.112, 1.735, -0.075], [0.098, 1.60, 0.030], 0.0042, 0.0042, 'cabeza', 0.002), cono([0.098, 1.60, 0.030], [0.0, 1.533, 0.060], 0.0052, 0.0052, 'cabeza', 0.002)]);
  }
  // la capucha de neopreno: la cabeza un poco mas afuera, con la cara libre
  var CAB = null;
  function cabF(x, y, z) {
    if (!CAB) CAB = H.cabeza();
    return campo(CAB, x, y, z);
  }
  function caraLibre(x, y, z) {
    var u = x / 0.070,
      v = (y - 1.655) / 0.082;
    return Math.max((Math.sqrt(u * u + v * v) - 1) * 0.074, -z);
  }
  function neoP() {
    return cap(function (x, y, z) {
      return Math.max(Math.min(cabF(x, y, z) - 0.0085, elip0([0, 1.505, -0.012], [0.080, 0.058, 0.080], x, y, z)), -caraLibre(x, y, z), 1.478 - y);
    }).map(function (q) {
      return Object.assign(q, {
        caja: [-0.14, 1.46, -0.16, 0.14, 1.86, 0.15]
      });
    });
  }
  // la mascara de buceo: el faldon negro, el marco y el vidrio
  function mascF(m, g) {
    return function (x, y, z) {
      var a = elip0([0, 1.690, -0.004], [0.098 + g, 0.130 + g, 0.128 + g], x, y, z),
        u = Math.abs(x) - 0.074 - m + 0.026,
        v = Math.abs(y - 1.684) - 0.036 - m + 0.026,
        w = Math.sqrt(Math.max(u, 0) * Math.max(u, 0) + Math.max(v, 0) * Math.max(v, 0)) + Math.min(Math.max(u, v), 0) - 0.026;
      return Math.max(a, w, 0.02 - z);
    };
  }
  function mascMarcoP() {
    var A = mascF(0.006, 0.022),
      B = mascF(-0.006, 0.040);
    return cap(function (x, y, z) {
      return Math.max(A(x, y, z), -B(x, y, z));
    }).concat([elip([0, 1.645, 0.128], [0.018, 0.022, 0.020], 'cabeza', 0.006)]);
  }
  function mascVidrioP() {
    return cap(function (x, y, z) {
      return Math.max(mascF(-0.005, 0.017)(x, y, z), -mascF(0.02, 0.013)(x, y, z));
    });
  }
  function mascCintaP(g) {
    return cap(function (x, y, z) {
      var a = elip0([0, 1.700, -0.016], [0.108 + g, 0.124 + g, 0.124 + g], x, y, z);
      return Math.max(a, -a - 0.010, Math.abs(y - 1.690) - 0.011, z - 0.075);
    });
  }
  // el rebreather: la caja negra en el pecho y las dos mangueras a la boca
  function cajaRbP() {
    return [cajaR([0, 1.215, 0.172], [0.115, 0.086, 0.044], 0.030, 'torax', 0.008), cajaR([0, 1.265, 0.218], [0.050, 0.022, 0.008], 0.006, 'torax', 0.004), elip([0.062, 1.190, 0.214], [0.022, 0.022, 0.010], 'torax', 0.003)];
  }
  function correasRbP() {
    return tor(function (x, y, z) {
      return Math.max(sobre(x, y, z) - 0.010, Math.min(Math.abs(Math.abs(x) - 0.085) - 0.016, Math.abs(y - 1.165) - 0.017));
    });
  }
  function mangRb(gr) {
    var B = [[0.036, 1.594, 0.128], [0.078, 1.590, 0.122], [0.112, 1.560, 0.104], [0.128, 1.510, 0.098], [0.130, 1.450, 0.110], [0.120, 1.380, 0.132], [0.098, 1.310, 0.152]],
      L = [],
      i,
      j;
    for (i = 0; i < B.length - 1; i++) {
      var h = i < 2 ? 'cabeza' : i < 3 ? 'cuello' : 'torax';
      L.push(cono(B[i], B[i + 1], gr ? 0.0135 : 0.0165, gr ? 0.0135 : 0.0165, h, 0.010));
    }
    return dos(L);
  }
  function anillosRb() {
    var B = [[0.036, 1.594, 0.128], [0.078, 1.590, 0.122], [0.112, 1.560, 0.104], [0.128, 1.510, 0.098], [0.130, 1.450, 0.110], [0.120, 1.380, 0.132], [0.098, 1.310, 0.152]],
      L = [],
      i,
      j;
    for (i = 0; i < B.length - 1; i++) {
      var h = i < 2 ? 'cabeza' : i < 3 ? 'cuello' : 'torax',
        n = 3;
      for (j = 0; j < n; j++) L.push(toro(mez(B[i], B[i + 1], (j + 0.5) / n), 0.0165, 0.0036, norma(sub(B[i + 1], B[i])), h, 0.002));
    }
    return dos(L);
  }
  function bocalP() {
    return [cono([-0.040, 1.594, 0.128], [0.040, 1.594, 0.128], 0.0195, 0.0195, 'cabeza', 0.004), elip([0, 1.594, 0.150], [0.018, 0.018, 0.012], 'cabeza', 0.004)];
  }
  function aletasP() {
    var x = REP.tobillo[0];
    return dos([elip([x, 0.040, 0.050], [0.056, 0.042, 0.105], 'pieL', 0.02), cajaR([x + 0.010, 0.030, 0.250], [0.070, 0.007, 0.130], 0.006, 'puntaL', 0.012), cajaR([x + 0.030, 0.030, 0.430], [0.082, 0.005, 0.090], 0.005, 'puntaL', 0.008), cono([x - 0.054, 0.033, 0.12], [x - 0.050, 0.031, 0.50], 0.009, 0.006, 'puntaL', 0.004), cono([x + 0.072, 0.033, 0.12], [x + 0.110, 0.031, 0.50], 0.009, 0.006, 'puntaL', 0.004)]);
  }
  function panueloP() {
    return [toro([0, 1.500, -0.004], 0.072, 0.028, [0, 1, 0.22], 'cuello', 0.012), elip([0.010, 1.468, 0.072], [0.062, 0.040, 0.030], 'torax', 0.014)];
  }
  function rodillerasP() {
    var x = REP.rodilla[0];
    return dos([elip([x, 0.505, 0.060], [0.050, 0.062, 0.030], 'rodillaL', 0.008)]);
  }
  function brazaleteP() {
    return [Object.assign({}, cono(H.enBrazo(0.135, 0.004, 0), H.enBrazo(0.185, 0.004, 0), 0.0725, 0.0705, 'brazoL', 0.006))];
  }
  K.ropa.push(function (o, c, p) {
    if (o.chaleco) {
      var v = o.chaleco,
        d = new global.THREE.Color(v).multiplyScalar(0.80).getHex();
      p(placasP(), v, 2, 0.0066, {
        sufijo: 'cha'
      });
      p(tirantesP(), d, 2, 0.0056, {
        sufijo: 'chat'
      });
      p(fajaP(), d, 2, 0.0056, {
        sufijo: 'chaf'
      });
      p(bolsillosP(), v, 2, 0.0050, {
        sufijo: 'chab'
      });
      if (!o.lejos) {
        p(tapitasP(), d, 2, 0.0038, {
          sufijo: 'chap'
        });
        p(radioP(), NE, 0, 0.0036, {
          sufijo: 'char'
        });
      }
    }
    if (o.casco === 'mando') {
      p(cascoMP(), c.casco || 0xB59B6E, 0, 0.0050, {
        sufijo: 'man'
      });
      p(cascoMbP(), TI, 0, 0.0036, {
        sufijo: 'manb'
      });
      p(barbijoP(), TI, 2, 0.0028, {
        sufijo: 'manc'
      });
      if (!o.lejos) {
        p(rielP(), GO, 0, 0.0032, {
          sufijo: 'manr'
        });
        p(parchesP(), c.velcro || 0x8E7A54, 2, 0.0044, {
          sufijo: 'manp'
        });
      }
    }
    if (o.boina) {
      p(boinaP(), o.boina === true ? TI : o.boina, 2, 0.0046, {
        sufijo: 'boi'
      });
      p(escudoBP(0.0035), 0xFFC800, 0, 0.0030, {
        sufijo: 'boie'
      });
      if (!o.lejos) p(escudoBP(-0.001).map(function (q) {
        return Object.assign({}, q);
      }), 0x9A2A22, 0, 0.0030, {
        sufijo: 'boir'
      });
    }
    if (o.parcheM && !o.lejos) p(parcheMP(), 0x8FA05C, 2, 0.0034, {
      sufijo: 'parm'
    });
    if (o.visor) {
      var ab = o.visor === 'abajo';
      p(visorP(ab), NE, 0, 0.0036, {
        sufijo: 'vis' + ab
      });
      p(lentesP(ab), 0x7CFFB0, ab ? 7 : 13, 0.0036, {
        sufijo: 'visl' + ab
      });
    }
    if (o.auris) p(aurisP(), NE, 0, 0.0036, {
      sufijo: 'aur'
    });
    if (o.neo) p(neoP(), o.neo, 2, 0.0050, {
      sufijo: 'neo'
    });
    if (o.buceo) {
      p(mascMarcoP(), TI, 0, 0.0038, {
        sufijo: 'mbu'
      });
      p(mascVidrioP(), 0xBFE4EC, 14, 0.0042, {
        sufijo: 'mbuv'
      });
      if (o.casco !== 'mando') p(mascCintaP(o.neo ? 0.008 : 0.002), TI, 2, 0.0040, {
        sufijo: 'mbuc' + !!o.neo
      });
    }
    if (o.rebreather) {
      p(cajaRbP(), NE, 0, 0.0056, {
        sufijo: 'reb'
      });
      p(correasRbP(), TI, 2, 0.0050, {
        sufijo: 'rebc'
      });
      p(mangRb(true), TI, 0, 0.0036, {
        sufijo: 'rebm'
      });
      if (!o.lejos) p(anillosRb(), 0x3A3D44, 0, 0.0030, {
        sufijo: 'reba'
      });
      p(bocalP(), GO, 0, 0.0036, {
        sufijo: 'rebb'
      });
    }
    if (o.aletas) p(aletasP(), c.aleta || NE, 0, 0.0056, {
      sufijo: 'ale'
    });
    if (o.panuelo) p(panueloP(), o.panuelo, 2, 0.0062, {
      sufijo: 'pan'
    });
    if (o.rodilleras) p(rodillerasP(), NE, 0, 0.0050, {
      sufijo: 'rod'
    });
    if (o.brazalete) p(brazaleteP(), o.brazalete, 2, 0.0050, {
      sufijo: 'bra'
    });
  });
})(window);

/* ============================================================
   Las poses del entrenamiento y lo que se lleva en las manos. Cada pose es f(segundos).
     C.flexion(t, { p, rumbo, k })   k: 0 abajo .. 1 arriba          C.dominada(t, { p: centro de la barra, rumbo, k, tope: altura del hombro arriba })
     C.abdominal(t, { p, rumbo, k }) k: 0 acostado .. 1 sentado      C.enOla(t, { p, rumbo, echa }) sentado en la orilla
     C.rodando(t, { p, rumbo, giro }) rueda por la arena             C.buzo(t, { p, dir, f, brazos }) nada con aletas
     C.troncoAlza(t, { p, rumbo, k }) empuja un tronco: { pose, c }   C.rema(t, { p, rumbo, lado }) { pose, pala }
     C.sena(pose, 'alto' | 'avancen' | 'alla', k)  C.otea(pose) + G.binocular(ob, id, C.binocularEn(F))  C.alHombro(pose, F0)  C.alumbra(pose) + G.linterna(...)
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    azar = C.azar,
    G2R = C.G2R,
    G = C.G,
    P = C.pieza,
    LUZ = C.LUZ;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    mez = ve.mez,
    norma = ve.norma,
    cruz = ve.cruz,
    caja = P.caja,
    cil = P.cil,
    bola = P.bola,
    torno = P.torno,
    blando = P.blando,
    pon = P.pon,
    L0 = {
      linea: 0,
      sombra: false
    },
    U = [0, 1, 0],
    PI2 = Math.PI * 2;
  var TI = 0x17130F,
    NE = 0x24262B,
    GO = 0x33363C,
    VE = 0x14905F,
    AM = 0xFFC800,
    RO = 0xD9362B,
    CO = 0x9A8258,
    OL = 0x5E6446,
    AC = 0xB9BEC6,
    col = C.colorL,
    DOS = [['L', 1], ['R', -1]];
  function ejes(Y, Z) {
    return {
      X: cruz(Y, Z),
      Y: Y,
      Z: Z
    };
  }
  function m4(fn, id) {
    return fn;
  }

  /* ---------------- las poses ---------------- */
  function flexion(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      k: 1
    }, o || {});
    var S = C.sitio(o.p, o.rumbo),
      a = lerp(4.6, 17.6, o.k) * G2R,
      A = S.d(0, 0, 1),
      Y = add(mul(A, Math.cos(a)), mul(U, Math.sin(a))),
      E = ejes(Y, add(mul(U, -Math.cos(a)), mul(A, Math.sin(a)))),
      tob = S.w(0, 0.165, -0.84);
    var q = {
      o: add(tob, mul(Y, 0.855)),
      ejes: E,
      pelvis: [0, 0, 0],
      abdomen: [2, 0, 0],
      torax: [2, 0, 0],
      cuello: [-12, 0, 0],
      cabeza: [-14, 0, 0],
      hombroL: 4,
      hombroR: 4
    };
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: add(tob, mul(E.X, s * 0.09)),
        cab: 4,
        punta: 74,
        polo: norma(add(E.Z, mul(E.X, s * 0.05)))
      };
      q['brazo' + n[0]] = {
        p: add(S.w(0, 0.048, 0.43), mul(E.X, s * 0.265)),
        polo: norma(add(add(mul(E.X, s * 0.8), mul(A, -0.7)), mul(U, 0.45))),
        dedos: norma(add(A, mul(E.X, s * 0.12))),
        pulgar: mul(E.X, -s)
      };
    });
    return q;
  }
  function dominada(t, o) {
    o = Object.assign({
      p: [0, 2.4, 0],
      rumbo: 0,
      k: 0,
      ancho: 0.29,
      tope: -0.080
    }, o || {});
    var S = C.sitio(o.p, o.rumbo),
      k = o.k,
      sh = lerp(-0.575, o.tope, k),
      z = lerp(-0.03, -0.205, Math.sin(k * 1.5708)),
      v = 0.03 * Math.sin(t * 2.1);
    var q = {
      o: S.w(0, sh - 0.47, z),
      rumbo: o.rumbo,
      pelvis: [lerp(2, -9, k), 0, 0],
      abdomen: [lerp(-1, -4, k), 0, 0],
      torax: [lerp(-3, -11, k), 0, 0],
      cuello: [-2 * k, 0, 0],
      cabeza: [lerp(-4, -7, k), 0, 0],
      hombroL: lerp(26, 2, k),
      hombroR: lerp(26, 2, k)
    };
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: S.w(s * 0.075, sh - 0.47 - 0.73, z - 0.28 + v),
        cab: 38,
        polo: S.d(s * 0.1, -0.2, 1)
      };
      C.agarraBarra(q, n[0], S.w(s * o.ancho, 0, 0), S.d(s * 0.85, -1, -0.15), S.d(0, 1, 0.12), S.d(-s, 0, 0));
    });
    return q;
  }
  // las manos cruzadas sobre el pecho
  function alPecho(q, k) {
    var F = C.esqueleto(q),
      T = F.torax;
    DOS.forEach(function (n) {
      var s = n[1],
        z = s > 0 ? 0.152 : 0.200;
      C.lleva(q, n[0], C.pegado(F, 'torax', [-s * 0.045, 1.315 + (s < 0 ? 0.045 : 0), z]), k == null ? 1 : k, {
        polo: norma(add(add(mul(T.X, s), mul(T.Y, -0.75)), mul(T.Z, 0.25))),
        dedos: norma(add(mul(T.X, -s), mul(T.Y, 0.42))),
        pulgar: norma(add(T.Y, mul(T.X, s * 0.42)))
      });
    });
    return q;
  }
  function abdominal(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      k: 0
    }, o || {});
    var S = C.sitio(o.p, o.rumbo),
      A = S.d(0, 0, 1),
      k = o.k,
      a = lerp(0, 46, k) * G2R,
      Y = add(mul(A, -Math.cos(a)), mul(U, Math.sin(a))),
      Z = add(mul(U, Math.cos(a)), mul(A, Math.sin(a)));
    var q = {
      o: S.w(0, 0.118 + 0.012 * k, 0),
      ejes: ejes(Y, Z),
      pelvis: [0, 0, 0],
      abdomen: [18 * k, 0, 0],
      torax: [16 * k, 0, 0],
      cuello: [10 * k + 4, 0, 0],
      cabeza: [6 * k + 3, 0, 0]
    };
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: S.w(s * 0.115, 0.076, 0.47),
        cab: 0,
        gira: s * 5,
        polo: S.d(s * 0.1, 1, 0.15)
      };
    });
    return alPecho(q);
  }
  // sentado en la orilla, echado hacia atras, los codos enganchados con el de al lado
  function enOla(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      echa: 34,
      tiembla: 0
    }, o || {});
    var S = C.sitio(o.p, o.rumbo),
      A = S.d(0, 0, 1),
      te = o.tiembla * Math.sin(t * 46),
      a = (90 - o.echa) * G2R,
      Y = add(mul(A, -Math.cos(a)), mul(U, Math.sin(a))),
      Z = add(mul(U, Math.cos(a)), mul(A, Math.sin(a)));
    var q = {
      o: S.w(0.002 * te, 0.118, 0),
      ejes: ejes(Y, Z),
      pelvis: [0, 0, 0],
      abdomen: [4, 0, 0],
      torax: [5 + 0.6 * te, 0, 0],
      cuello: [10, 0, 0],
      cabeza: [8 + 0.8 * te - (o.alza || 0), o.gira || 0, 0],
      hombroL: 14,
      hombroR: 14
    };
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: S.w(s * 0.10, 0.085, 0.79),
        cab: -52,
        gira: s * 14,
        polo: S.d(s * 0.15, 1, 0.1)
      };
    });
    var F = C.esqueleto(q),
      T = F.torax;
    DOS.forEach(function (n) {
      var s = n[1];
      C.lleva(q, n[0], C.pegado(F, 'torax', [s * 0.075, 1.185 + (s > 0 ? 0.035 : 0), 0.185]), 1, {
        polo: norma(add(add(mul(T.X, s), mul(T.Y, -0.5)), mul(T.Z, -0.25))),
        dedos: norma(add(mul(T.X, -s), mul(T.Y, 0.10))),
        pulgar: norma(add(T.Y, mul(T.X, s * 0.1)))
      });
    });
    return q;
  }
  function rodando(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      giro: 0
    }, o || {});
    var S = C.sitio(o.p, o.rumbo),
      f = o.giro * G2R,
      Y = S.d(0, 0, 1),
      Z = add(mul(U, Math.cos(f)), mul(S.d(1, 0, 0), Math.sin(f))),
      E = ejes(Y, Z),
      lado = Math.abs(Math.sin(f)),
      oo = S.w(0, 0.135 + 0.095 * lado, 0);
    var q = {
      o: oo,
      ejes: E,
      pelvis: [0, 0, 0],
      abdomen: [0, 0, 0],
      torax: [0, 0, 0],
      cuello: [2, 0, 0],
      cabeza: [3, 0, 0]
    };
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: add(oo, add(mul(Y, -0.815), mul(E.X, s * 0.075))),
        cab: 40,
        polo: norma(add(Z, mul(E.X, s * 0.1)))
      };
    });
    return alPecho(q);
  }
  // el buzo: boca abajo, patada larga con aletas; brazos: 'frente' (lleva algo delante) | 'atras'
  function buzo(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      dir: [0, 0, 1],
      f: 0.75,
      amp: 0.17,
      rol: 0,
      fase: 0,
      brazos: 'frente'
    }, o || {});
    var A = norma(o.dir),
      R = norma(cruz(U, A)),
      V = cruz(A, R),
      r = (o.rol + 5 * Math.sin(t * 1.3 + o.fase)) * G2R,
      Z = add(mul(V, -Math.cos(r)), mul(R, Math.sin(r))),
      E = ejes(A, Z),
      oo = add(o.p, mul(V, 0.02 * Math.sin(PI2 * (o.f * 2 * t + o.fase)))),
      loc = function (x, y, z) {
        return add(oo, add(add(mul(E.X, x), mul(E.Y, y)), mul(E.Z, z)));
      };
    var q = {
      o: oo,
      ejes: E,
      pelvis: [3 * Math.sin(PI2 * o.f * t), 0, 0],
      abdomen: [-2, 0, 0],
      torax: [-4, 0, 0],
      cuello: [-26, 0, 0],
      cabeza: [-34, o.gira || 0, 0],
      hombroL: 8,
      hombroR: 8
    };
    DOS.forEach(function (n) {
      var s = n[1],
        a = PI2 * (o.f * t + o.fase) + (s > 0 ? 0 : Math.PI),
        k = Math.sin(a),
        c = Math.cos(a);
      q['pie' + n[0]] = {
        p: loc(s * 0.095, -0.785 + 0.03 * k * k, 0.03 + o.amp * k),
        cab: 66 - 20 * c,
        gira: s * 4,
        punta: -10 - 14 * c,
        polo: norma(add(Z, mul(E.X, s * 0.15)))
      };
      q['brazo' + n[0]] = o.brazos === 'frente' ? {
        p: loc(s * 0.150, 0.84, 0.25),
        polo: norma(add(mul(E.X, s * 0.9), mul(E.Z, 0.7))),
        dedos: norma(add(add(mul(E.Y, 1), mul(E.X, -s * 0.25)), mul(E.Z, -0.1))),
        pulgar: norma(add(mul(E.X, -s * 0.2), mul(E.Z, -1)))
      } : {
        p: loc(s * 0.245, -0.035, 0.04),
        polo: norma(add(mul(E.X, s), mul(E.Z, -0.4))),
        dedos: norma(add(mul(E.Y, -1), mul(E.X, s * 0.06))),
        pulgar: E.Z
      };
    });
    return q;
  }
  // un tronco sobre las palmas: k 0 a la altura del pecho .. 1 arriba (k < 0: la sentadilla)
  function troncoAlza(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      k: 0,
      baja: 0,
      r: 0.145
    }, o || {});
    var S = C.sitio(o.p, o.rumbo),
      k = clamp(o.k, 0, 1),
      b = o.baja,
      m = Math.sin(Math.PI * clamp(k * 1.15, 0, 1)),
      q = C.sentadilla(t, {
        p: o.p,
        rumbo: o.rumbo,
        k: b,
        sinBarra: true,
        ancho: 0.17
      }).pose,
      cae = 0.383 * b,
      z0 = -0.26 * b;
    q.torax[0] -= 4 * m;
    q.cabeza[0] -= 6 * m;
    var c = S.w(0, lerp(1.315, 2.115, suave(0, 1, k)) - cae, lerp(0.345, 0.055, suave(0.62, 1, k)) + 0.035 * m + z0 + 0.10 * b);
    var gi = Math.PI * suave(0.06, 0.92, k);
    DOS.forEach(function (n) {
      var s = n[1];
      q['brazo' + n[0]] = {
        p: add(c, add(mul(U, -o.r - 0.038), add(mul(S.d(1, 0, 0), s * 0.245), mul(S.d(0, 0, 1), lerp(-0.045, 0.02, k))))),
        polo: S.d(s * 0.55, -1, lerp(0.10, 0.25, k)),
        dedos: S.d(s * (Math.sin(gi) + 0.10 * Math.cos(gi) * Math.cos(gi)), lerp(-0.05, 0.12, k), Math.cos(gi)),
        pulgar: S.d(s * Math.cos(gi), 0, -Math.sin(gi))
      };
    }); // la palma siempre arriba: los dedos giran por fuera, sin pasar por cero
    q.hombroL = q.hombroR = lerp(4, 22, k);
    return {
      pose: q,
      c: c
    };
  }
  // remar sentado en el tubo: lado +1 (el tubo de la izquierda) o -1; la pala entra al agua del lado de afuera
  function rema(t, o) {
    o = Object.assign({
      p: [0, 0.6, 0],
      rumbo: 0,
      lado: 1,
      f: 0.75,
      fase: 0
    }, o || {});
    var S = C.sitio(o.p, o.rumbo),
      s = o.lado,
      c = o.f * t + o.fase,
      f = c - Math.floor(c),
      da = f < 0.55 ? 1 - 2 * suave(0, 0.55, f) : -1 + 2 * suave(0.55, 1, f),
      al = f < 0.55 ? 0 : Math.sin(Math.PI * (f - 0.55) / 0.45),
      n0 = s > 0 ? 'L' : 'R',
      n1 = s > 0 ? 'R' : 'L';
    var q = {
      o: S.w(0, 0.105, 0),
      rumbo: o.rumbo,
      pelvis: [10 + 7 * da, 0, 0],
      abdomen: [6 + 5 * da, -s * 5 * da, 0],
      torax: [6 + 5 * da, -s * 9 * da, -s * 5],
      cuello: [-6, 0, 0],
      cabeza: [-10 - 9 * da, s * 6 * da, 0],
      hombroL: 4,
      hombroR: 4
    };
    q['pie' + n0] = {
      p: S.w(-s * 0.16, -0.30, 0.34),
      cab: 0,
      polo: S.d(-s * 0.1, 1, 0.8)
    };
    q['pie' + n1] = {
      p: S.w(-s * 0.36, -0.30, 0.22),
      cab: 0,
      polo: S.d(-s * 0.3, 1, 0.8)
    };
    var ar = S.w(s * 0.03, 0.52 + 0.09 * al, 0.42 + 0.10 * da),
      ab = S.w(s * 0.41, 0.21 + 0.17 * al, 0.36 + 0.25 * da),
      ej = norma(sub(ab, ar)),
      X = norma(cruz(ej, S.d(0, 0, 1))),
      F0 = C.esqueleto(q);
    C.agarraBarra(q, n1, ar, S.d(-s * 0.8, -0.4, -0.2), norma(add(S.d(s * 0.2, 0, 1), mul(ej, -0.1))), mul(ej, -1));
    C.agarraBarra(q, n0, ab, S.d(s * 0.9, -0.2, -0.5), S.d(s * 0.1, -0.1, 1), mul(ej, -1));
    return {
      pose: q,
      pala: C.Me(ar, X, mul(ej, -1), cruz(X, mul(ej, -1))),
      hoja: add(ar, mul(ej, 1.30)),
      clava: f < 0.55 ? 1 : 0
    };
  }

  /* ---------------- sin armas (pedido de Victor): los gestos del equipo. Todo va en el marco del pecho ---------------- */
  function enPecho(p, n, q, k, o) {
    var F = C.esqueleto(p),
      T = F.torax,
      v = function (a) {
        return norma(add(add(mul(T.X, a[0]), mul(T.Y, a[1])), mul(T.Z, a[2])));
      };
    return C.lleva(p, n, C.pegado(F, 'torax', q), k == null ? 1 : k, {
      polo: v(o.polo),
      dedos: v(o.dedos),
      pulgar: v(o.pulgar)
    });
  }
  // las señales con la mano derecha: 'alto' (el puño arriba), 'avancen' (la mano plana adelante), 'alla' (señala)
  function sena(p, tipo, k) {
    if (tipo === 'alto') return enPecho(p, 'R', [-0.285, 1.635, 0.215], k, {
      polo: [-0.9, -0.9, 0.0],
      dedos: [0.05, 1, 0.05],
      pulgar: [1, 0, -0.1]
    });
    return enPecho(p, 'R', tipo === 'alla' ? [-0.30, 1.47, 0.46] : [-0.25, 1.42, 0.46], k, {
      polo: [-0.8, -0.8, -0.1],
      dedos: tipo === 'alla' ? [-0.22, 0.06, 1] : [0.05, 0.05, 1],
      pulgar: [0.1, 1, 0]
    });
  }
  // mirar por los binoculares: las dos manos en los tubos, delante de los ojos
  function otea(p) {
    var F = C.esqueleto(p),
      H = F.cabeza,
      T = F.torax,
      v = function (Q, a) {
        return norma(add(add(mul(Q.X, a[0]), mul(Q.Y, a[1])), mul(Q.Z, a[2])));
      };
    [['L', 1], ['R', -1]].forEach(function (n) {
      C.agarraBarra(p, n[0], C.pegado(F, 'cabeza', [n[1] * 0.044, 1.686, 0.212]), v(T, [n[1] * 0.75, -1, 0.05]), v(H, [-n[1] * 0.40, 0.90, 0.12]), v(H, [0, -0.10, -1]));
    });
    return p;
  }
  function binocularEn(F) {
    var H = F.cabeza;
    return C.Me(C.pegado(F, 'cabeza', [0, 1.690, 0.200]), H.X, H.Y, H.Z);
  }
  // la fila: la mano izquierda en el hombro del de adelante (F0, su esqueleto)
  function alHombro(p, F0) {
    var T = F0.torax,
      v = function (a) {
        return norma(add(add(mul(T.X, a[0]), mul(T.Y, a[1])), mul(T.Z, a[2])));
      };
    return C.lleva(p, 'L', C.pegado(F0, 'torax', [0.150, 1.535, -0.135]), 1, {
      polo: v([0.9, -0.8, -0.2]),
      dedos: v([0, -0.12, 1]),
      pulgar: v([-1, 0, 0])
    });
  }
  // las manos en las correas de la mochila
  function correas(p, n) {
    var F = C.esqueleto(p),
      T = F.torax,
      l = n === 'L' ? 1 : -1,
      v = function (a) {
        return norma(add(add(mul(T.X, a[0]), mul(T.Y, a[1])), mul(T.Z, a[2])));
      };
    return C.agarraBarra(p, n, C.pegado(F, 'torax', [l * 0.112, 1.315, 0.205]), v([l * 0.9, -0.9, 0]), v([-l * 0.9, 0.35, -0.1]), v([l * 0.2, 1, 0]));
  }
  // la linterna en la mano derecha; devuelve su matriz con linternaEn
  function alumbra(p) {
    var F = C.esqueleto(p),
      T = F.torax,
      v = function (a) {
        return norma(add(add(mul(T.X, a[0]), mul(T.Y, a[1])), mul(T.Z, a[2])));
      };
    return C.agarraBarra(p, 'R', C.pegado(F, 'torax', [-0.175, 1.365, 0.360]), v([-0.7, -1, -0.1]), v([0.75, -0.45, 0.30]), v([0, 0, 1]));
  }
  function linternaEn(F) {
    var g = C.enPuno(F, 'R'),
      z = norma(add(F.torax.Z, [0, 0.10, 0])),
      x = norma(cruz([0, 1, 0], z));
    return C.Me(add(g.o, mul(z, 0.02)), x, cruz(z, x), z);
  }
  G.pala = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([cil(0.0165, 0.0165, 1.20, 0xC9A46F, 0, [0, -0.50, 0], null, 14), cil(0.018, 0.018, 0.12, TI, 0, [0, 0.09, 0], [0, 0, 90], 12), blando([0, -1.30, 0], [0.095, 0.24, 0.012], 0.010, 0x3A3D44, 0), caja(0.10, 0.10, 0.026, AM, 0, [0, -1.12, 0])]);
    }, M, {
      g: 'pala',
      linea: 0.0011
    });
  };
  // el bote inflable: 4,3 m, la proa hacia +z, el fondo en y = 0
  G.bote = function (ob, id, M) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        r = 0.235,
        c = col(0x3B4048),
        g = col(0x5C626B),
        pts = [],
        i;
      pts = [];
      for (i = 0; i <= 9; i++) pts.push([0.70, r, lerp(-2.05, 0.95, i / 9)]);
      for (i = 1; i < 30; i++) {
        var an = i / 30 * Math.PI;
        pts.push([0.70 * Math.cos(an), r + 0.16 * Math.sin(an), 0.95 + 1.02 * Math.sin(an)]);
      }
      for (i = 0; i <= 9; i++) pts.push([-0.70, r, lerp(0.95, -2.05, i / 9)]);
      m.tubo(pts, r, c, 0, 20);
      [0.70, -0.70].forEach(function (x) {
        m.tubo([[x, r, -2.02], [x, r, -2.24], [x, r, -2.40]], function (u) {
          return lerp(r, 0.05, u);
        }, c, 0, 20);
        [-1.75, -0.95, -0.15, 0.65].forEach(function (z) {
          m.tubo([[x - r * 1.0, r + 0.05, z], [x, r * 2.02, z], [x + r * 1.0, r + 0.05, z]], 0.012, g, 0, 6);
        });
      });
      [-1.15, -0.10, 0.85].forEach(function (z) {
        m.tubo([[-0.62, r + 0.02, z], [0.62, r + 0.02, z]], 0.13, c, 0, 14);
      });
      m.viga([0, 0.06, -2.05], [0, 0.06, 1.05], 0.66, 0.05, g, 0);
      m.viga([0, 0.09, 1.0], [0, 0.20, 1.62], 0.38, 0.05, g, 0);
      m.viga([-0.68, 0.32, -2.06], [0.68, 0.32, -2.06], 0.03, 0.24, g, 0);
      [0.70, -0.70].forEach(function (x) {
        m.tubo([[x + (x > 0 ? 1 : -1) * r * 1.01, r + 0.02, -1.9], [x + (x > 0 ? 1 : -1) * r * 1.03, r - 0.02, 0], [x + (x > 0 ? 1 : -1) * r * 1.01, r + 0.02, 0.9]], 0.014, col(AM), 0, 6);
      });
      return m.geo();
    }, M, {
      g: 'bote',
      linea: 0.0013
    });
  };
  // la lancha rapida: casco gris, collar, consola, arco y dos motores (proa +z, la linea de agua en y = 0)
  G.lancha = function (ob, id, M) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        gr = col(0x5E6873),
        os = col(0x2E3238),
        i,
        j,
        S = [],
        f = function (z) {
          var u = clamp((z + 4.2) / 8.6, 0, 1);
          return {
            w: 1.32 * Math.pow(1 - Math.pow(clamp((u - 0.45) / 0.55, 0, 1), 2.3), 0.62),
            q: -0.55 + 0.95 * Math.pow(clamp((u - 0.55) / 0.45, 0, 1), 1.7),
            b: 0.62 + 0.34 * u * u
          };
        };
      for (i = 0; i <= 22; i++) {
        var z = lerp(-4.2, 4.4, i / 22),
          q = f(z),
          fila = [];
        for (j = 0; j <= 8; j++) {
          var a = j / 8,
            x = q.w * (a < 0.5 ? a * 2 * 0.82 : lerp(0.82, 1, (a - 0.5) * 2)),
            y = a < 0.5 ? lerp(q.q, Math.max(q.q * 0.35, q.q + 0.02), a * 2) : lerp(Math.max(q.q * 0.35, q.q + 0.02), q.b, (a - 0.5) * 2);
          fila.push([x, y, z]);
        }
        S.push(fila);
      }
      [1, -1].forEach(function (s) {
        for (i = 0; i < 22; i++) for (j = 0; j < 8; j++) {
          var p = [S[i][j], S[i + 1][j], S[i + 1][j + 1], S[i][j + 1]].map(function (v) {
              return [v[0] * s, v[1], v[2]];
            }),
            n = norma(cruz(sub(p[1], p[0]), sub(p[3], p[0])));
          if (n[0] * s < 0 && Math.abs(n[0]) > 0.02 || Math.abs(n[0]) <= 0.02 && n[1] > 0) {
            n = mul(n, -1);
            p = [p[3], p[2], p[1], p[0]];
          }
          var id0 = p.map(function (v) {
            return m.v(v, n, gr, 12, 1);
          });
          if (ve.dot(cruz(sub(p[1], p[0]), sub(p[2], p[0])), n) > 0) m.cuad(id0[0], id0[1], id0[2], id0[3]);else m.cuad(id0[3], id0[2], id0[1], id0[0]);
        }
        var t = [];
        for (i = 0; i <= 22; i++) {
          var zz = lerp(-4.2, 4.4, i / 22),
            w = f(zz);
          t.push([s * (w.w + 0.02), w.b, zz]);
        }
        m.tubo(t, 0.20, os, 0, 14);
      });
      for (i = 0; i < 20; i++) {
        var z0 = lerp(-4.1, 3.6, i / 20),
          z1 = lerp(-4.1, 3.6, (i + 1) / 20),
          wm = f((z0 + z1) / 2).w;
        m.viga([0, 0.10, z0], [0, 0.10, z1], wm * 0.80, 0.03, col(0x767E88), 0);
      }
      m.viga([0, 0.35, -4.12], [0, 0.35, -4.26], 1.25, 0.42, gr, 0);
      [-0.42, 0.42].forEach(function (x) {
        C.bulto(m, [x, 0.78, -4.62], 0.34, 3, 0x24262B, 12, {
          d: 3,
          ru: 0,
          ey: 1.15
        });
        m.viga([x, 0.5, -4.62], [x, -0.75, -4.70], 0.07, 0.13, os, 0, [0, 0, 1]);
      });
      m.viga([0, 0.72, 0.35], [0, 0.72, 0.85], 0.42, 0.60, gr, 12);
      m.viga([0, 1.45, 0.80], [0, 1.72, 0.62], 0.44, 0.012, col(0x2A4054), 13);
      [-1, 1].forEach(function (s) {
        m.tubo([[s * 1.12, 0.62, -3.2], [s * 1.05, 2.35, -3.35], [s * 0.55, 2.72, -3.35], [0, 2.76, -3.35]], 0.05, os, 3, 10);
        m.tubo([[s * 0.55, 0.12, -0.75], [s * 0.55, 1.02, -0.75], [0, 1.02, -0.75]], 0.032, os, 3, 8);
        m.tubo([[s * 0.45, 0.12, 1.75], [s * 0.45, 1.02, 1.75], [0, 1.02, 1.75]], 0.032, os, 3, 8);
      });
      m.viga([-0.45, 2.9, -3.35], [0.45, 2.9, -3.35], 0.09, 0.07, col(0xE8E4DA), 12);
      m.tubo([[0.8, 2.5, -3.35], [0.86, 4.2, -3.6]], 0.012, os, 0, 6);
      return m.geo();
    }, M, {
      g: 'lancha',
      linea: 0.0013
    });
  };
  G.tronco = function (ob, id, M, lar) {
    lar = lar || 5;
    pon(ob, id, function () {
      var L = [],
        i;
      L.push(torno([[0.139, -lar / 2], [0.146, -lar / 4], [0.144, 0], [0.147, lar / 4], [0.140, lar / 2]], function (x, y, z) {
        var a = Math.atan2(z, x);
        return new global.THREE.Color(0x7D705C).multiplyScalar(0.86 + 0.28 * azar(Math.floor(a * 5.1) * 3 + Math.floor(y * 1.6 + a * 0.4) * 7)).getHex();
      }, 0, null, [0, 0, 90], 32));
      [-1, 1].forEach(function (s) {
        for (i = 0; i < 4; i++) L.push(cil(0.139 - i * 0.035, 0.139 - i * 0.035, 0.012, [0xD8B27A, 0xC79A62, 0xD8B27A, 0xB98A54][i], 0, [s * (lar / 2 + i * 0.0025), 0, 0], [0, 0, 90], 28));
        L.push(torno([[0.1475, -0.03], [0.1525, -0.03], [0.1525, 0.03], [0.1475, 0.03]], AM, 2, [s * lar * 0.44, 0, 0], [0, 0, 90], 28));
      });
      return C.juntar(L);
    }, M, {
      g: 'tronco' + lar,
      linea: 0.0013
    });
  };
  G.campana = function (ob, id, p, ry, bal) {
    pon(ob, id, function () {
      var L = [cil(0.055, 0.065, 2.2, 0x7A5634, 0, [0, 1.1, 0], null, 16), caja(0.62, 0.09, 0.09, 0x7A5634, 0, [0.24, 2.16, 0]), caja(0.40, 0.05, 0.05, 0x7A5634, 0, [0.14, 1.98, 0], [0, 0, 42])];
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      linea: 0.0013
    });
    pon(ob, id + 'c', function () {
      return C.juntar([torno([[0, 0], [0.035, 0], [0.065, -0.05], [0.085, -0.14], [0.10, -0.20], [0.135, -0.25], [0.140, -0.262], [0.120, -0.262], [0.085, -0.20], [0, -0.06]], 0xD8A23A, 3, null, null, 40), bola(0.028, 0x8A6A2A, 3, [0, -0.25, 0]), cil(0.008, 0.008, 0.42, 0xE8DCC0, 2, [0, -0.47, 0], null, 8)]);
    }, C.Mr(C.sitio(p, ry || 0).w(0.45, 2.10, 0), 0, 0, bal || 0), {
      g: 'campC',
      linea: 0.0011
    });
  };

  /* ---------------- el campo de tiro, el mapa, la brujula, la radio ---------------- */
  // la diana: circulos de colores en un caballete, y las calcomanias que marcan el puntaje (n)
  G.diana = function (ob, id, p, ry) {
    pon(ob, id, function () {
      var L = [caja(1.04, 1.04, 0.035, 0xF4F1EA, 0, [0, 1.42, 0]), caja(0.06, 2.0, 0.05, 0x9A7044, 0, [-0.40, 1.0, -0.045], [0, 0, -4]), caja(0.06, 2.0, 0.05, 0x9A7044, 0, [0.40, 1.0, -0.045], [0, 0, 4]), caja(0.98, 0.06, 0.05, 0x9A7044, 0, [0, 0.82, -0.045])],
        i,
        c = [GO, 0xF4F1EA, VE, 0xF4F1EA, RO];
      for (i = 0; i < 5; i++) L.push(cil(0.46 - i * 0.088, 0.46 - i * 0.088, 0.006, c[i], 0, [0, 1.42, 0.020 + i * 0.003], [90, 0, 0], 48));
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'diana',
      linea: 0.0012
    });
  };
  G.calco = function (ob, id, p, k) {
    pon(ob, id, function () {
      return C.juntar([cil(0.040, 0.040, 0.004, 0xFFC800, 0, [0, 0, 0], [90, 0, 0], 28), caja(0.012, 0.030, 0.004, GO, 0, [0.006, 0.002, 0.003], [0, 0, -38]), caja(0.012, 0.016, 0.004, GO, 0, [-0.010, -0.005, 0.003], [0, 0, 42])]);
    }, C.Mt(p, 0, k), {
      g: 'calco',
      linea: 0.0010
    });
  };
  // los binoculares: el centro entre los dos tubos, se mira hacia +z
  G.binocular = function (ob, id, M) {
    pon(ob, id, function () {
      var L = [caja(0.030, 0.026, 0.050, 0x3E4234, 0, [0, 0.004, 0.010])];
      [-0.034, 0.034].forEach(function (x) {
        L.push(torno([[0, -0.062], [0.017, -0.062], [0.019, -0.045], [0.022, -0.040], [0.024, 0.030], [0.030, 0.050], [0.031, 0.085], [0.026, 0.085], [0.025, 0.078], [0, 0.078]], 0x3E4234, 12, [x, 0, 0], [90, 0, 0], 28), cil(0.0245, 0.0245, 0.003, 0x7FC4E8, 13, [x, 0, 0.080], [90, 0, 0], 24));
      });
      return C.juntar(L);
    }, M, {
      g: 'binoc',
      linea: 0.0010
    });
  };
  // la linterna: se agarra en el origen y alumbra hacia +z
  G.linterna = function (ob, id, M, on) {
    pon(ob, id, function () {
      return C.juntar([torno([[0, -0.075], [0.016, -0.075], [0.017, 0.055], [0.028, 0.085], [0.029, 0.120], [0.024, 0.120], [0.022, 0.112], [0, 0.112]], 0xFFC800, 12, null, [90, 0, 0], 28), cil(0.0225, 0.0225, 0.003, 0xFFF6D8, on ? 7 : 13, [0, 0, 0.114], [90, 0, 0], 24)]);
    }, M, {
      g: 'lint' + (on ? 1 : 0),
      linea: 0.0010
    });
  };
  // la cuerda enrollada, la careta y las aletas de buceo, acostadas en la mesa
  G.rollo = function (ob, id, p) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        L = [],
        i;
      for (i = 0; i <= 330; i++) {
        var a = i / 330 * 6.2832 * 5.5,
          k = i / 330;
        L.push([Math.cos(a) * (0.150 - 0.012 * Math.sin(k * 40)), 0.018 + 0.080 * Math.abs(k * 1.6 % 2 - 1), Math.sin(a) * (0.150 - 0.012 * Math.sin(k * 40))]);
      }
      m.tubo(L, 0.0155, C.colorL(0xE0B860), 0, 7);
      return m.geo();
    }, C.Mt(p, 0), {
      g: 'rollo',
      linea: 0.0009
    });
  };
  G.careta = function (ob, id, p, ry) {
    pon(ob, id, function () {
      return C.juntar([blando([0, 0.045, 0], [0.090, 0.046, 0.030], 0.028, 0x24262B, 0), blando([-0.043, 0.048, 0.022], [0.034, 0.030, 0.012], 0.014, 0x7FC4E8, 13), blando([0.043, 0.048, 0.022], [0.034, 0.030, 0.012], 0.014, 0x7FC4E8, 13), blando([0, 0.024, 0.030], [0.018, 0.026, 0.020], 0.014, 0x24262B, 0)]);
    }, C.Mt(p, ry, 1.15), {
      g: 'careta',
      linea: 0.0010
    });
  };
  G.patas = function (ob, id, p, ry) {
    pon(ob, id, function () {
      var L = [];
      [-0.115, 0.115].forEach(function (x) {
        L.push(blando([x, 0.028, -0.15], [0.052, 0.026, 0.085], 0.024, 0x24262B, 0), blando([x, 0.014, 0.10], [0.090, 0.010, 0.200], 0.010, 0xFFC800, 12), caja(0.012, 0.012, 0.34, 0x24262B, 0, [x - 0.075, 0.024, 0.09]), caja(0.012, 0.012, 0.34, 0x24262B, 0, [x + 0.075, 0.024, 0.09]));
      });
      return C.juntar(L);
    }, C.Mt(p, ry), {
      g: 'patas',
      linea: 0.0010
    });
  };
  G.mapa = function (ob, id, M, k) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        w = 0.42,
        h = 0.30,
        i,
        j,
        y = 0.004,
        V = function (x, z, c, yy) {
          return m.v([x, yy || y, z], U, c, 0, 1);
        },
        ar = col(0xF1E9CF),
        n = 24;
      m.cuad(V(-w, h, ar), V(w, h, ar), V(w, -h, ar), V(-w, -h, ar));
      m.viga([-w, 0, 0], [w, 0, 0], h, 0.003, col(0xE4DABB), 0);
      var ag = col(0x9CC9D8),
        ve0 = col(0xB9CF9A);
      m.cuad(V(-w, h, ag, 0.0045), V(-w * 0.55, h, ag, 0.0045), V(-w * 0.72, -h, ag, 0.0045), V(-w, -h, ag, 0.0045));
      [[0.02, -0.04, 0.22], [0.22, 0.10, 0.13]].forEach(function (c0, q) {
        for (i = 1; i <= 4; i++) {
          var pts = [];
          for (j = 0; j <= n; j++) {
            var a = j / n * PI2,
              r = c0[2] * i / 4 * (1 + 0.22 * Math.sin(a * 3 + q) + 0.10 * Math.sin(a * 5 + i));
            pts.push([clamp(c0[0] + r * Math.cos(a), -w * 0.5, w * 0.97), 0.006, clamp(c0[1] + r * 0.75 * Math.sin(a), -h * 0.95, h * 0.95)]);
          }
          for (j = 0; j < n; j++) m.viga(pts[j], pts[j + 1], 0.0014, 0.0005, col(0xA0703C), 0);
        }
      });
      var R = [[-0.20, 0.22], [-0.10, 0.12], [-0.02, 0.15], [0.10, 0.03], [0.20, -0.02], [0.28, -0.18]];
      for (i = 0; i < R.length - 1; i++) m.viga([R[i][0], 0.0075, R[i][1]], [R[i + 1][0], 0.0075, R[i + 1][1]], 0.0045, 0.0008, col(RO), 0);
      [R[0], R[5]].forEach(function (q) {
        m.viga([q[0] - 0.014, 0.008, q[1]], [q[0] + 0.014, 0.008, q[1]], 0.014, 0.001, col(RO), 0);
      });
      for (i = 1; i < 6; i++) {
        m.viga([-w + i * w / 3, 0.0052, -h], [-w + i * w / 3, 0.0052, h], 0.0007, 0.0002, col(0x8AA0A8), 0);
        if (i < 5) m.viga([-w, 0.0052, -h + i * h * 0.4], [w, 0.0052, -h + i * h * 0.4], 0.0007, 0.0002, col(0x8AA0A8), 0);
      }
      return m.geo();
    }, M, {
      g: 'mapaP',
      linea: 0.0010
    });
  };
  G.brujula = function (ob, id, M, a) {
    pon(ob, id, function () {
      var L = [torno([[0, 0], [0.040, 0], [0.042, 0.004], [0.042, 0.016], [0.037, 0.018], [0.037, 0.011], [0, 0.011]], 0x4A5038, 0, null, null, 36), cil(0.0365, 0.0365, 0.002, 0xF4F1EA, 0, [0, 0.0115, 0], null, 36), caja(0.050, 0.006, 0.026, 0x4A5038, 0, [0, 0.006, 0.050])],
        i;
      for (i = 0; i < 12; i++) L.push(caja(0.002, 0.001, i % 3 ? 0.005 : 0.010, TI, 0, [0.030 * Math.sin(i * 0.5236), 0.0130, 0.030 * Math.cos(i * 0.5236)], [0, i * 30, 0]));
      return C.juntar(L);
    }, M, {
      g: 'bruj',
      linea: 0.0009
    });
    pon(ob, id + 'n', function () {
      return C.juntar([caja(0.0050, 0.0015, 0.026, RO, 0, [0, 0, 0.013]), caja(0.0050, 0.0015, 0.026, 0x3A3D44, 0, [0, 0, -0.013])]);
    }, C.matrizEn(M, [0, 0.0155, 0], 0, a || 0), {
      g: 'brujN',
      linea: 0
    });
  };
  G.radio = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([blando([0, 0, 0], [0.034, 0.085, 0.020], 0.012, 0x3E4234, 0), caja(0.040, 0.034, 0.006, 0x24262B, 0, [0, 0.035, 0.019]), cil(0.0075, 0.005, 0.24, TI, 0, [0.020, 0.200, 0], null, 10), cil(0.010, 0.010, 0.022, TI, 0, [-0.014, 0.092, 0], null, 12), caja(0.030, 0.012, 0.004, 0x8FE0A0, 7, [0, 0.040, 0.0225]), caja(0.030, 0.004, 0.003, TI, 0, [0, -0.012, 0.020]), caja(0.030, 0.004, 0.003, TI, 0, [0, -0.024, 0.020]), caja(0.030, 0.004, 0.003, TI, 0, [0, -0.036, 0.020])]);
    }, M, {
      g: 'radio',
      linea: 0.0010
    });
  };
  G.silbato = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([cil(0.013, 0.013, 0.020, AC, 3, [0, 0, 0], [0, 0, 90], 20), caja(0.014, 0.012, 0.040, AC, 3, [0, 0.007, 0.026])]);
    }, M, {
      g: 'silb',
      linea: 0.0009
    });
  };
  G.megafono = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0], [0.034, 0], [0.040, 0.10], [0.060, 0.20], [0.110, 0.32], [0.114, 0.325], [0.104, 0.322], [0.052, 0.20], [0, 0.18]], 0xF4F1EA, 12, null, [90, 0, 0], 36), torno([[0.112, 0.318], [0.118, 0.318], [0.118, 0.332], [0.112, 0.332]], RO, 12, null, [90, 0, 0], 36), caja(0.026, 0.10, 0.030, TI, 0, [0, -0.075, 0.06], [-8, 0, 0])]);
    }, M, {
      g: 'mega',
      linea: 0.0011
    });
  };
  // el paracaidas rectangular: el que cuelga esta en el origen
  G.paracaidas = function (ob, id, M) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        n = 9,
        W = 7.6,
        H = 5.2,
        i,
        s,
        c = [col(0x6F7550), col(0x5E6446)],
        P0 = function (u, z, y) {
          var a = (u - 0.5) * 1.05;
          return [Math.sin(a) * W * 0.62, H + (Math.cos(a) - 1) * W * 0.62 + y, z];
        };
      for (i = 0; i < n; i++) {
        var a = i / n,
          b = (i + 1) / n,
          k;
        for (k = 0; k < 6; k++) {
          var f = function (q) {
              return 0.26 * Math.sin(Math.PI * Math.pow(q, 0.6));
            },
            q0 = k / 6,
            q1 = (k + 1) / 6,
            z0 = lerp(1.3, -1.3, q0),
            z1 = lerp(1.3, -1.3, q1),
            A = P0(a, z0, f(q0)),
            B = P0(b, z0, f(q0)),
            D = P0(b, z1, f(q1)),
            E = P0(a, z1, f(q1)),
            mm = mul(add(add(A, B), add(D, E)), 0.25),
            nn = norma(sub(mm, [0, H - 4.7, 0]));
          [1, -1].forEach(function (l) {
            var w = l > 0 ? [A, B, D, E] : [P0(a, z0, -0.02), P0(a, z1, -0.02), P0(b, z1, -0.02), P0(b, z0, -0.02)],
              N = mul(nn, l),
              v = w.map(function (p) {
                return m.v(p, N, i === 4 ? col(AM) : c[i % 2], 2, 1);
              });
            if (ve.dot(cruz(sub(w[1], w[0]), sub(w[2], w[0])), N) > 0) m.cuad(v[0], v[1], v[2], v[3]);else m.cuad(v[3], v[2], v[1], v[0]);
          });
        }
      }
      for (i = 0; i <= n; i += 1) [0.9, -0.9].forEach(function (z) {
        var p = P0(i / n, z, 0),
          h = i < n / 2 ? -0.20 : 0.20;
        m.viga([h, 0.72, 0], p, 0.007, 0.007, col(0xE8E4DA), 0);
      });
      [-0.20, 0.20].forEach(function (x) {
        m.viga([x * 0.9, 0, 0], [x, 0.74, 0], 0.018, 0.008, col(TI), 2);
      });
      return m.geo();
    }, M, {
      g: 'paraca',
      linea: 0.0012
    });
  };

  /* ---------------- la comida ---------------- */
  G.bandeja = function (ob, id, M) {
    pon(ob, id, function () {
      var L = [blando([0, 0.010, 0], [0.235, 0.010, 0.165], 0.020, 0x9AA3AD, 3), caja(0.44, 0.004, 0.30, 0xC4CBD3, 3, [0, 0.020, 0])],
        i;
      [[-0.150, 0.075], [-0.080, 0.090]].forEach(function (q) {
        L.push(P.bola(0.055, 0xFFFDF6, 0, [q[0], 0.024, q[1]], [1, 0.16, 1]), P.bola(0.024, 0xFFB61E, 12, [q[0], 0.032, q[1]], [1, 0.62, 1]));
      }); // huevos
      for (i = 0; i < 3; i++) L.push(blando([-0.150 + i * 0.045, 0.036, -0.050 + 0.012 * i], [0.026, 0.015, 0.066], 0.012, [0xC98242, 0xD9924E, 0xBE7638][i], 0), caja(0.030, 0.002, 0.006, 0x7A4420, 0, [-0.150 + i * 0.045, 0.0515, -0.075 + 0.012 * i], [0, 20, 0]), caja(0.030, 0.002, 0.006, 0x7A4420, 0, [-0.150 + i * 0.045, 0.0515, -0.035 + 0.012 * i], [0, 20, 0])); // pollo
      for (i = 0; i < 90; i++) {
        var a = i * 2.4,
          r = 0.070 * Math.sqrt(i / 90);
        L.push(P.bola(0.0085, i % 7 ? 0xFBF6E8 : 0xF1E6C8, 0, [0.075 + r * Math.cos(a), 0.026 + 0.034 * Math.cos(r / 0.070 * 1.45), -0.060 + r * 0.92 * Math.sin(a)], [1.5, 0.8, 0.8]));
      } // arroz
      [[0.170, -0.085, 20], [0.185, -0.040, -12]].forEach(function (q) {
        L.push(blando([q[0], 0.036, q[1]], [0.034, 0.012, 0.030], 0.010, 0xC98A4A, 0), blando([q[0], 0.0365, q[1]], [0.030, 0.0125, 0.026], 0.008, 0xF1DCB0, 0));
      }); // pan
      for (i = 0; i < 7; i++) {
        var b = lerp(-0.62, 0.62, i / 6);
        L.push(cil(0.0185 - Math.abs(i - 3) * 0.0016, 0.0185 - Math.abs(i - 3) * 0.0016, 0.028, AM, 0, [0.075 + 0.105 * Math.sin(b), 0.040, 0.175 - 0.105 * Math.cos(b)], [0, -b / G2R, 90], 14));
      } // banana
      return C.juntar(L);
    }, M, {
      g: 'bandeja',
      linea: 0.0011
    });
  };

  /* ---------------- los lugares de la base ---------------- */
  function poste(L, x, z, h, noche) {
    L.push(cil(0.06, 0.09, h, 0x6E7680, 3, [x, h / 2, z], null, 12), caja(1.3, 0.10, 0.10, 0x6E7680, 3, [x, h, z]));
    [-0.45, 0, 0.45].forEach(function (d) {
      L.push(caja(0.34, 0.26, 0.12, 0x3A3D44, 0, [x + d, h + 0.16, z], [18, 0, 0]), caja(0.28, 0.20, 0.02, noche ? 0xFFF1CC : 0xDDE4E8, noche ? 7 : 12, [x + d, h + 0.15, z + 0.07], [18, 0, 0]));
    });
  }
  function pabellon(m, x, z, w, h, d, c) {
    var v = col(0x3C5068),
      t = col(0x6E7A84),
      b = col(c || 0xD9CFB8),
      i,
      n = Math.floor(w / 2.6);
    m.viga([x, h / 2, z - d / 2], [x, h / 2, z + d / 2], w / 2, h / 2, b, 0);
    m.viga([x, h + 0.12, z - d / 2 - 0.4], [x, h + 0.12, z + d / 2 + 0.4], w / 2 + 0.4, 0.14, t, 0);
    m.viga([x, 0.35, z - d / 2 - 0.03], [x, 0.35, z + d / 2 + 0.03], w / 2 + 0.03, 0.35, col(0x5E7288), 0);
    for (i = 0; i < n; i++) {
      var xx = x - w / 2 + (i + 0.5) * w / n;
      for (var y = 1.9; y < h - 0.6; y += 3.1) {
        m.viga([xx, y, z - d / 2 - 0.05], [xx, y, z + d / 2 + 0.05], 0.55, 0.52, v, 13);
        m.viga([xx, y - 0.62, z - d / 2 - 0.09], [xx, y - 0.62, z + d / 2 + 0.09], 0.66, 0.05, t, 0);
      }
    }
  }
  // el patio de cemento: las barras, las marcas del piso, los pabellones, los focos y la campana
  G.patio = function (ob, o) {
    o = o || {};
    pon(ob, 'pt-piso', function () {
      var L = [],
        i,
        j;
      for (i = 0; i < 14; i++) for (j = 0; j < 14; j++) L.push(caja(2.98, 0.05, 2.98, new global.THREE.Color(0x7C8088).multiplyScalar(0.92 + 0.13 * azar(i * 7 + j * 3.1)).getHex(), 0, [-19.5 + i * 3, -0.025, -19.5 + j * 3]));
      return C.juntar(L);
    }, null, {
      linea: 0
    });
    pon(ob, 'pt-marcas', function () {
      var L = [],
        i,
        j;
      for (i = -3; i <= 3; i++) for (j = -3; j <= 3; j++) {
        [-0.09, 0.09].forEach(function (x) {
          L.push(caja(0.07, 0.004, 0.22, 0xE8E4DA, 0, [i * 1.7 + x, 0.002, j * 2.3 + 0.95]));
        });
      }
      return C.juntar(L);
    }, null, {
      linea: 0,
      sombra: false
    });
    pon(ob, 'pt-casas', function () {
      var m = new C.Malla();
      pabellon(m, -1, -20, 30, 6.4, 7);
      pabellon(m, 22, -4, 7, 6.4, 26, 0xCFC4AC);
      pabellon(m, -24, 6, 7, 3.4, 20, 0xCFC4AC);
      pabellon(m, 4, -38, 44, 9.6, 8, 0xC4B9A2);
      return m.geo();
    }, null, {
      linea: 0.0012
    });
    pon(ob, 'pt-focos' + (o.noche ? 'n' : ''), function () {
      var L = [];
      [[-12, -13.5], [12, -13.5], [-15, 6], [15.5, 9]].forEach(function (q) {
        poste(L, q[0], q[1], 7.2, o.noche);
      });
      return C.juntar(L);
    }, null, {
      linea: 0.0012
    });
    if (o.barras !== false) G.barrasFijas(ob, 'pt-barras', o.barras || [0, 0, -9.5], 0, 6);
  };
  G.barrasFijas = function (ob, id, p, ry, n) {
    var h = 2.42,
      w = 1.5;
    pon(ob, id, function () {
      var L = [];
      for (var i = 0; i <= n; i++) {
        var x = (i - n / 2) * w;
        L.push(cil(0.045, 0.045, h + 0.08, 0x2B3550, 12, [x, (h + 0.08) / 2, 0], null, 14), cil(0.10, 0.10, 0.02, 0x2B3550, 0, [x, 0.01, 0], null, 18));
        if (i < n) L.push(cil(0.017, 0.017, w, AC, 3, [x + w / 2, h, 0], [0, 0, 90], 14));
      }
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      linea: 0.0012
    });
  };
  // un cuarto: piso, tres paredes, lamparas; se mira hacia -z
  G.cuarto = function (ob, o) {
    o = Object.assign({
      w: 10,
      d: 11,
      h: 3.4,
      muro: 0xC9D0C4,
      zoca: 0x5E6B56,
      piso: 0x8E9088,
      vent: true,
      id: 'cu'
    }, o || {});
    pon(ob, o.id + '-m', function () {
      var L = [],
        i,
        j,
        W = o.w / 2,
        D = o.d / 2,
        n = Math.round(o.w),
        q = Math.round(o.d);
      for (i = 0; i < n; i++) for (j = 0; j < q; j++) L.push(caja(o.w / n - 0.012, 0.04, o.d / q - 0.012, new global.THREE.Color(o.piso).multiplyScalar(0.93 + 0.12 * azar(i * 7 + j * 3.1)).getHex(), 0, [-W + (i + 0.5) * o.w / n, -0.02, -D + (j + 0.5) * o.d / q]));
      L.push(caja(o.w, 0.03, o.d, 0x4A4C48, 0, [0, -0.035, 0]));
      var pared = function (c, y0, y1, g) {
        var y = (y0 + y1) / 2,
          h = y1 - y0;
        L.push(caja(o.w + 0.2, h, 0.10 + g, c, 0, [0, y, -D - 0.05]), caja(0.10 + g, h, o.d, c, 0, [-W - 0.05, y, 0]), caja(0.10 + g, h, o.d, c, 0, [W + 0.05, y, 0]));
      };
      pared(o.muro, 1.1, o.h, 0);
      pared(o.zoca, 0, 1.1, 0.02);
      L.push(caja(o.w, 0.03, 0.14, TI, 0, [0, 1.11, -D]), caja(0.14, 0.03, o.d, TI, 0, [-W, 1.11, 0]), caja(0.14, 0.03, o.d, TI, 0, [W, 1.11, 0]));
      if (o.techo !== false) L.push(caja(o.w, 0.08, o.d, 0xD8D6CC, 0, [0, o.h + 0.04, 0]));
      if (o.vent) [-1, 1].forEach(function (s) {
        for (i = 0; i < 3; i++) {
          var z = -D + (i + 0.6) * o.d / 3.2;
          L.push(caja(0.03, 1.0, 1.5, o.noche ? 0x1B2A48 : 0xCFE6F2, o.noche ? 0 : 7, [s * (W - 0.005), 2.1, z]), caja(0.06, 1.12, 0.06, 0xE8E4DA, 0, [s * W, 2.1, z - 0.78]), caja(0.06, 1.12, 0.06, 0xE8E4DA, 0, [s * W, 2.1, z + 0.78]), caja(0.06, 0.06, 1.62, 0xE8E4DA, 0, [s * W, 2.63, z]), caja(0.10, 0.06, 1.62, 0xE8E4DA, 0, [s * W, 1.57, z]), caja(0.05, 1.0, 0.04, 0xE8E4DA, 0, [s * W, 2.1, z]));
        }
      });
      return C.juntar(L);
    }, null, {
      linea: 0.0011,
      g: o.id + o.muro + !!o.noche
    });
    pon(ob, o.id + '-l', function () {
      var L = [];
      for (var i = -1; i <= 1; i++) L.push(caja(1.5, 0.06, 0.22, 0x9AA3AD, 0, [0, o.h - 0.30, i * o.d / 3.4]), caja(1.4, 0.03, 0.14, o.apagado ? 0x5A6070 : 0xFFF6DC, o.apagado ? 0 : 7, [0, o.h - 0.335, i * o.d / 3.4]));
      return C.juntar(L);
    }, null, {
      linea: 0,
      g: o.id + 'l' + !!o.apagado
    });
  };
  G.litera = function (ob, id, p, ry, sin) {
    pon(ob, id, function () {
      var L = [],
        c = 0x3E4A5C;
      [[-0.46, -1.0], [0.46, -1.0], [-0.46, 1.0], [0.46, 1.0]].forEach(function (q) {
        L.push(cil(0.024, 0.024, 1.78, c, 3, [q[0], 0.89, q[1]], null, 12));
      });
      [0.40, 1.36].forEach(function (y, i) {
        L.push(caja(0.96, 0.05, 2.04, c, 0, [0, y, 0]), blando([0, y + 0.085, 0], [0.45, 0.075, 0.98], 0.045, 0xE8E4DA, 2));
        if (!(sin && i === 0)) L.push(blando([0, y + 0.115, 0.22], [0.465, 0.070, 0.74], 0.045, i ? 0x6B7350 : 0x5E6446, 2));
        L.push(blando([0, y + 0.195, -0.76], [0.28, 0.050, 0.17], 0.045, 0xF4F1EA, 2));
        [-1, 1].forEach(function (s) {
          L.push(cil(0.014, 0.014, 0.92, c, 3, [0, y + 0.30, s * 1.0], [0, 0, 90], 10));
        });
      });
      [0.62, 0.88, 1.14].forEach(function (y) {
        L.push(cil(0.012, 0.012, 0.92, c, 3, [0, y, 1.0], [0, 0, 90], 10));
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'litera' + !!sin,
      linea: 0.0012
    });
  };
  G.casillero = function (ob, id, p, ry, n) {
    pon(ob, id, function () {
      var L = [];
      for (var i = 0; i < n; i++) {
        var x = (i - (n - 1) / 2) * 0.52;
        L.push(caja(0.50, 1.9, 0.50, 0x5E7288, 0, [x, 0.95, 0]), caja(0.45, 1.80, 0.02, 0x6C829A, 0, [x, 0.95, 0.255]), caja(0.03, 0.12, 0.03, AC, 3, [x + 0.16, 0.98, 0.275]));
        for (var j = 0; j < 4; j++) L.push(caja(0.24, 0.012, 0.006, TI, 0, [x, 1.55 + j * 0.05, 0.267]));
      }
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'casi' + n,
      linea: 0.0012
    });
  };
  G.mesaLarga = function (ob, id, p, ry, lar) {
    pon(ob, id, function () {
      var L = [blando([0, 0.735, 0], [lar / 2, 0.022, 0.40], 0.015, 0xE8E4DA, 0), caja(lar - 0.1, 0.03, 0.70, 0x9AA3AD, 3, [0, 0.700, 0])];
      [-1, 1].forEach(function (s) {
        L.push(caja(0.06, 0.68, 0.06, 0x6E7680, 3, [s * (lar / 2 - 0.3), 0.35, 0]), caja(0.06, 0.04, 1.30, 0x6E7680, 3, [s * (lar / 2 - 0.3), 0.03, 0]), blando([0, 0.450, s * 0.66], [lar / 2, 0.020, 0.145], 0.014, 0x3F7FA8, 0), caja(lar - 0.3, 0.03, 0.05, 0x6E7680, 3, [0, 0.42, s * 0.66]));
        [-1, 1].forEach(function (z) {
          L.push(caja(0.04, 0.42, 0.04, 0x6E7680, 3, [s * (lar / 2 - 0.3), 0.21, z * 0.66]));
        });
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'mesaL' + lar,
      linea: 0.0012
    });
  };
  // la maqueta de la mision: el terreno en relieve sobre una mesa, casitas, el bote y las flechas
  G.relieve = function (ob, id, p, ry, u) {
    var f = function (x, z) {
      var a = suave(-0.35, 0.05, x),
        y = 0.02 + a * (0.05 + 0.10 * Math.max(0, C.fbm(x * 2.4 + 4, z * 2.4 + 9, 3) - 0.35) * 2.2);
      return x < -0.38 ? 0.012 : y;
    };
    pon(ob, id, function () {
      var m = new C.Malla(),
        n = 44,
        q = 30,
        W = 1.05,
        H = 0.66,
        i,
        j,
        I = [];
      for (j = 0; j <= q; j++) for (i = 0; i <= n; i++) {
        var x = lerp(-W, W, i / n),
          z = lerp(-H, H, j / q),
          y = f(x, z),
          e = 0.02,
          N = norma([f(x - e, z) - f(x + e, z), 2 * e, f(x, z - e) - f(x, z + e)]),
          c = y < 0.014 ? 0x2F8FB0 : y < 0.045 ? 0xE0C48A : y < 0.115 ? 0x86A35A : 0x9A8A62;
        I.push(m.v([x, 0.80 + y, z], N, col(c), 0, 1));
      }
      for (j = 0; j < q; j++) for (i = 0; i < n; i++) {
        var a = j * (n + 1) + i;
        m.cuad(I[a + n + 1], I[a + n + 2], I[a + 1], I[a]);
      }
      m.viga([-W - 0.05, 0.76, 0], [W + 0.05, 0.76, 0], H + 0.05, 0.05, col(0x7A5634), 0);
      [-1, 1].forEach(function (s) {
        m.viga([-W - 0.06, 0.81, s * (H + 0.03)], [W + 0.06, 0.81, s * (H + 0.03)], 0.03, 0.06, col(0x9A7044), 0);
        m.viga([s * (W + 0.03), 0.81, -H - 0.06], [s * (W + 0.03), 0.81, H + 0.06], 0.03, 0.06, col(0x9A7044), 0);
        [-1, 1].forEach(function (z) {
          m.viga([s * 0.92, 0, z * 0.55], [s * 0.92, 0.74, z * 0.55], 0.04, 0.04, col(0x6A4A2C), 0, [0, 0, 1]);
        });
      });
      [[0.52, -0.22], [0.66, -0.12], [0.50, -0.04], [0.70, -0.30]].forEach(function (h, k) {
        var y = 0.80 + f(h[0], h[1]);
        m.viga([h[0] - 0.05, y + 0.03, h[1]], [h[0] + 0.05, y + 0.03, h[1]], 0.040, 0.034, col(0xF4F1EA), 0);
        m.viga([h[0] - 0.056, y + 0.070, h[1]], [h[0] + 0.056, y + 0.070, h[1]], 0.045, 0.008, col(k ? 0x8A5C3A : RO), 0);
      });
      return m.geo();
    }, C.Mt(p, ry || 0), {
      linea: 0.0011
    });
    var S = C.sitio(p, ry || 0),
      R = [[-0.86, 0.34], [-0.62, 0.30], [-0.40, 0.20], [-0.20, 0.16], [0.02, 0.10], [0.22, 0.04], [0.40, -0.06], [0.50, -0.12]],
      k = clamp((u == null ? 9 : u) * 2.6, 0, R.length - 1);
    for (var i = 0; i < Math.floor(k); i++) (function (i) {
      pon(ob, id + 'r' + i, function () {
        var m = new C.Malla(),
          a = R[i],
          b = R[i + 1];
        m.viga([a[0], 0.80 + f(a[0], a[1]) + 0.022, a[1]], [lerp(a[0], b[0], 0.72), 0.80 + f(b[0], b[1]) + 0.022, lerp(a[1], b[1], 0.72)], 0.012, 0.006, col(RO), 7);
        return m.geo();
      }, C.Mt(p, ry || 0), L0);
    })(i);
    var j = Math.floor(k),
      fr = k - j,
      a = R[j],
      b = R[Math.min(R.length - 1, j + 1)],
      x = lerp(a[0], b[0], fr),
      z = lerp(a[1], b[1], fr);
    pon(ob, id + 'f', function () {
      return C.juntar([torno([[0, 0], [0.012, 0.028], [0.030, 0.075], [0.032, 0.095], [0.022, 0.115], [0, 0.122]], AM, 12, null, null, 24)]);
    }, C.Mt(S.w(x, 0.80 + f(x, z) + 0.01, z), 0), {
      g: 'ficha',
      linea: 0.0010
    });
  };
  // paredes de madera para practicar: puerta en el centro si o.puerta
  G.tabique = function (ob, id, p, ry, w, o) {
    o = o || {};
    pon(ob, id, function () {
      var L = [],
        h = 2.5,
        c = 0xC9A06A,
        pu = o.puerta ? 0.95 : 0,
        i,
        tr = function (x0, x1, y0, y1) {
          L.push(caja(x1 - x0, y1 - y0, 0.05, new global.THREE.Color(c).multiplyScalar(0.94 + 0.1 * azar(x0 * 3 + y0)).getHex(), 0, [(x0 + x1) / 2, (y0 + y1) / 2, 0]));
        };
      if (pu) {
        tr(-w / 2, -pu / 2, 0, h);
        tr(pu / 2, w / 2, 0, h);
        tr(-pu / 2, pu / 2, 2.1, h);
        [-1, 1].forEach(function (s) {
          L.push(caja(0.07, 2.1, 0.10, 0x8A6038, 0, [s * pu / 2, 1.05, 0]));
        });
        L.push(caja(pu + 0.14, 0.07, 0.10, 0x8A6038, 0, [0, 2.12, 0]));
      } else for (i = 0; i < Math.round(w / 1.22); i++) tr(-w / 2 + i * 1.22 + 0.005, -w / 2 + (i + 1) * 1.22 - 0.005, 0, h);
      L.push(caja(w, 0.08, 0.09, 0x8A6038, 0, [0, h, 0]));
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      linea: 0.0012
    });
  };
  // la carpa grande, los muros de bolsas y las cajas negras
  G.carpaM = function (ob, id, p, ry) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        c = col(0x7C7A55),
        d = col(0x6A6847),
        W = 3.0,
        D = 4.0,
        h1 = 1.9,
        h2 = 3.1;
      [1, -1].forEach(function (s) {
        m.viga([s * W / 2, (h1 + h2) / 2 + 0.02, -D], [s * W / 2, (h1 + h2) / 2 + 0.02, D], Math.hypot(W / 2, (h2 - h1) / 2) + 0.12, 0.03, c, 2, [s * (h2 - h1), W, 0]);
        m.viga([s * W, h1 / 2, -D], [s * W, h1 / 2, D], 0.03, h1 / 2, d, 2);
      });
      [-D, D].forEach(function (z) {
        m.viga([-W, h1 / 2, z], [-0.7, h1 / 2, z], 0.03, h1 / 2, d, 2);
        m.viga([0.7, h1 / 2, z], [W, h1 / 2, z], 0.03, h1 / 2, d, 2);
      });
      return m.geo();
    }, C.Mt(p, ry || 0), {
      linea: 0.0013
    });
  };
  G.gaviones = function (ob, id, p, ry, n) {
    pon(ob, id, function () {
      var L = [];
      for (var i = 0; i < n; i++) {
        L.push(blando([(i - (n - 1) / 2) * 1.12, 0.68, 0], [0.55, 0.68, 0.52], 0.10, [0xB79C6A, 0xC2A672, 0xAE9260][i % 3], 0));
        for (var j = 0; j < 4; j++) L.push(caja(0.012, 1.3, 0.012, 0x6E6A5C, 3, [(i - (n - 1) / 2) * 1.12 - 0.42 + j * 0.28, 0.68, 0.535]));
        L.push(caja(1.08, 0.012, 0.012, 0x6E6A5C, 3, [(i - (n - 1) / 2) * 1.12, 0.45, 0.535]), caja(1.08, 0.012, 0.012, 0x6E6A5C, 3, [(i - (n - 1) / 2) * 1.12, 0.92, 0.535]));
      }
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      linea: 0.0012
    });
  };
  G.cofre = function (ob, id, p, ry, k) {
    pon(ob, id, function () {
      var L = [blando([0, 0.20, 0], [0.48, 0.20, 0.30], 0.05, NE, 0), caja(0.98, 0.02, 0.62, GO, 0, [0, 0.27, 0])];
      [-0.30, 0.30].forEach(function (x) {
        L.push(caja(0.08, 0.10, 0.03, GO, 0, [x, 0.27, 0.305]));
      });
      L.push(caja(0.20, 0.03, 0.05, GO, 0, [0, 0.20, 0.315]));
      return C.juntar(L);
    }, C.Mt(p, ry || 0, k || 1), {
      g: 'cofre',
      linea: 0.0012
    });
  };
  // el fondo del mar: algas que se mecen
  G.algas = function (ob, id, L, alto) {
    pon(ob, id, function () {
      var m = new C.Malla();
      L.forEach(function (q, k) {
        var y0 = alto(q[0], q[1]),
          h = q[2],
          n = 14,
          i;
        for (i = 0; i < n; i++) {
          var a = i / n,
            b = (i + 1) / n,
            w = 0.10 * Math.sin(Math.PI * clamp(a + 0.08, 0, 1)) + 0.03,
            d = [Math.cos(q[3] + a * 2), 0, Math.sin(q[3] + a * 2)],
            c = C.tonoL([0x5E7A2E, 0x7A8A36, 0x4E6A34][k % 3], 0.8 + 0.5 * a),
            de = [0.25 * Math.sin(a * 5 + k), 0, 0.2 * Math.cos(a * 4 + k)],
            p0 = add([q[0], y0 + a * h, q[1]], de),
            p1 = add([q[0], y0 + b * h, q[1]], [0.25 * Math.sin(b * 5 + k), 0, 0.2 * Math.cos(b * 4 + k)]),
            nn = [d[2], 0, -d[0]],
            v = [m.v(add(p0, mul(d, -w)), nn, c, 10, 1), m.v(add(p0, mul(d, w)), nn, c, 10, 1), m.v(add(p1, mul(d, w)), nn, c, 10, 1), m.v(add(p1, mul(d, -w)), nn, c, 10, 1)];
          m.cuad(v[0], v[1], v[2], v[3]);
          m.cuad(v[3], v[2], v[1], v[0]);
        }
      });
      return m.geo();
    }, null, L0);
  };
  // el casco de un barco visto desde abajo (la linea de agua en y = 0)
  G.barco = function (ob, id, p, ry) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        n = 30,
        q = 10,
        i,
        j,
        L = 46,
        F = function (u, v) {
          var w = 5.2 * Math.pow(Math.sin(Math.PI * clamp(0.06 + 0.94 * Math.pow(1 - u, 0.62), 0, 1)), 0.55),
            a = (v - 0.5) * Math.PI,
            y = -4.2 * Math.pow(Math.cos(a), 0.55) * (0.35 + 0.65 * Math.pow(Math.sin(Math.PI * clamp(u * 0.9 + 0.08, 0, 1)), 0.4));
          return [Math.sin(a) * w, Math.min(0, y), (u - 0.5) * L];
        },
        I = [];
      for (i = 0; i <= n; i++) for (j = 0; j <= q; j++) {
        var u = i / n,
          v = j / q,
          e = 0.01,
          N = norma(cruz(sub(F(u, v + e), F(u, v - e)), sub(F(Math.min(1, u + e), v), F(Math.max(0, u - e), v))));
        if (N[1] > 0) N = mul(N, -1);
        I.push(m.v(F(u, v), N, col(0x7A2E26), 0, 1));
      }
      for (i = 0; i < n; i++) for (j = 0; j < q; j++) {
        var a = i * (q + 1) + j,
          k = [a, a + 1, a + q + 2, a + q + 1];
        m.cuad(k[0], k[1], k[2], k[3]);
        m.cuad(k[3], k[2], k[1], k[0]);
      }
      [-1.6, 1.6].forEach(function (x) {
        m.tubo([[x, -2.6, -19], [x, -2.9, -22.6]], 0.16, col(0x3A3D44), 3, 10);
        for (var b = 0; b < 4; b++) {
          var an = b * 1.5708;
          m.viga([x, -2.9, -22.5], [x + Math.cos(an) * 1.0, -2.9 + Math.sin(an) * 1.0, -22.7], 0.26, 0.04, col(0xC79A4A), 3);
        }
      });
      return m.geo();
    }, C.Mt(p, ry || 0), {
      linea: 0.0012
    });
  };

  /* ---------------- la costa: la playa a lo largo de z, el mar hacia -x ---------------- */
  var NIV = -0.42;
  function altoCosta(x, z) {
    var y = 0;
    if (x < -3) {
      var u = -3 - x;
      y -= 0.055 * u + 0.0045 * u * u;
    }
    if (x > 2.5) y += 0.10 * suave(2.5, 7, x) * (C.fbm(x / 5 + 3, z / 5, 3) - 0.4) * 3;
    if (x > 10) y += 0.13 * (x - 10) * (0.6 + 0.8 * C.fbm(x / 14, z / 14 + 7, 2));
    return clamp(y, -9, 9);
  }
  C.altoCosta = altoCosta;
  C.SITIO.costa = function (z, o) {
    return Object.assign({
      alto: altoCosta,
      centro: [0, z || 0],
      rumbo: 0,
      largo: [-14, 14],
      ancho: [-14, 14],
      paso: 0.3,
      lejos: 900,
      arena: 0xE0C79C,
      arena2: 0xD0B384,
      ondas: 0.25,
      vuela: 0.1,
      mar: {
        y: NIV,
        olas: 0.42,
        color: 0x0E4E68,
        color2: 0x3AA9AE,
        playa: function (x, z) {
          return clamp(1 - (NIV - altoCosta(x, z)) / 1.1, 0, 1);
        },
        centro: [-20, z || 0],
        largo: [-26, 26],
        ancho: [-15, 15],
        paso: 0.45,
        lejos: 2400
      }
    }, o || {});
  };
  C.nivelCosta = NIV;
  G.costa = function (ob, z, o) {
    o = o || {};
    z = z || 0;
    var k = 'cs' + z;
    pon(ob, k + 'matas', function () {
      var L = [];
      for (var i = 0; i < 90; i++) L.push([10.5 + 16 * azar(i * 1.3), z - 60 + i * 1.35, 0.4 + 0.7 * azar(i * 2.7), i]);
      return C.arbustos(L, altoCosta);
    }, null, L0);
    pon(ob, k + 'piedras', function () {
      var L = [];
      for (var i = 0; i < 30; i++) L.push([-3 + 14 * azar(i * 3.3), z - 26 + 52 * azar(i * 1.9), 0.02 + 0.05 * azar(i * 5.1), i]);
      return C.piedras(L, altoCosta);
    }, null, {
      linea: 0.0009
    });
    if (o.sierra !== false) pon(ob, 'cs-sierra', function () {
      return C.montanas({
        dist: 800,
        alto: 105,
        sem: 7,
        desde: -75,
        hasta: 80,
        tonos: [0x6E7F6A, 0x9AA08A],
        n: 300,
        hunde: 8
      });
    }, C.Mt([0, 0, 0], o.sierra || 0), L0);
    if (o.torre) pon(ob, k + 'torre', function () {
      var L = [],
        p = o.torre;
      [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]].forEach(function (q) {
        L.push(caja(0.12, 2.6, 0.12, 0x8A6038, 0, [q[0], 1.2, q[1]], [q[1] * 5, 0, -q[0] * 5]));
      });
      L.push(caja(2.3, 0.10, 2.3, 0x9A7044, 0, [0, 2.45, 0]), caja(1.8, 1.6, 1.8, 0xE8E4DA, 0, [0, 3.3, 0]), caja(1.2, 0.8, 1.84, 0x2A4054, 13, [0, 3.45, 0]), caja(1.84, 0.8, 1.2, 0x2A4054, 13, [0, 3.45, 0]), caja(2.5, 0.12, 2.5, RO, 0, [0, 4.18, 0]));
      return C.juntar(L);
    }, C.Mt([o.torre[0], altoCosta(o.torre[0], o.torre[1]), o.torre[1]], 0), {
      linea: 0.0012
    });
    if (o.focos) pon(ob, k + 'focos', function () {
      var L = [];
      o.focos.forEach(function (q) {
        poste(L, q[0], q[1], 5.6, true);
      });
      return C.juntar(L);
    }, null, {
      linea: 0.0012
    });
  };
  // la espuma de la orilla y las salpicaduras de quien corre por el agua
  C.pisaAgua = function (e, F, u, t, k) {
    DOS.forEach(function (n, i) {
      var p = F['pie' + n[0]].o,
        y = C.nivelCosta;
      if (altoCosta(p[0], p[2]) > y - 0.02) return;
      var f = (t * 2.9 + i * 0.5) % 1;
      C.salpica(e, [p[0], y + 0.05, p[2]], f * 0.35, {
        sem: Math.floor(t * 2.9 + i * 0.5) * 3 + i,
        n: k || 26,
        v: 1.7,
        dir: [0, 0.25, 0.4],
        bruma: 3
      });
    });
  };

  // la ola que rompe en la orilla: viene de -x hacia +x; o: { x: el labio, z0, z1, h, cae 0..1, y, t, sem }
  G.rompe = function (ob, id, o) {
    var m = new C.Malla(),
      n = 120,
      q = 30,
      Q = [],
      i,
      j,
      c0 = col(0x0B4356),
      c1 = col(0x2F93A0),
      bl = col(0xF4F9F8),
      sb = col(0x9CC6CC),
      mx = function (a, b, k) {
        return {
          r: lerp(a.r, b.r, k),
          g: lerp(a.g, b.g, k),
          b: lerp(a.b, b.b, k)
        };
      };
    for (i = 0; i <= n; i++) {
      var z = lerp(o.z0, o.z1, i / n),
        f = C.fbm(z * 0.32 + (o.sem || 0), o.t * 0.35, 3),
        h = o.h * (0.62 + 0.85 * f) * (1 - 0.86 * o.cae),
        xx = o.x + (f - 0.5) * 1.1,
        H2 = o.h * (1 - 0.35 * o.cae),
        fila = [];
      for (j = 0; j <= q; j++) {
        var s = j / q,
          X,
          Y;
        if (s < 0.45) {
          var a = s / 0.45;
          X = -2.9 * o.h * (1 - a);
          Y = h * suave(0, 1, a);
        } else if (s < 0.66) {
          var b = (s - 0.45) / 0.21;
          X = (0.42 + 0.5 * o.cae) * H2 * Math.sin(b * 1.5708);
          Y = h * (1 - 0.22 * b * b - 0.25 * o.cae * b);
        } else {
          var d = (s - 0.66) / 0.34;
          X = lerp((0.42 + 0.5 * o.cae) * H2, (0.22 + 1.5 * o.cae) * H2, Math.sin(d * 1.5708));
          Y = h * lerp(0.78 - 0.25 * o.cae, 0, d);
        }
        var g = 0.75 * (C.fbm(z * 1.9 + 7, X * 1.9 - o.t * 2.2, 2) - 0.5) + 0.30 * (C.fbm(z * 6.5 + 2, X * 6.5 - o.t * 3, 2) - 0.5),
          esp = suave(0.34, 0.62, s) + 0.7 * o.cae;
        Y += 0.24 * o.h * g * Math.min(1, esp) * Math.sin(Math.PI * clamp(s * 0.96 + 0.02, 0, 1));
        fila.push([xx + X + 0.10 * g * esp, o.y + Y - 0.04, z, s, g]);
      }
      Q.push(fila);
    }
    var I = Q.map(function (F, i) {
      return F.map(function (p, j) {
        var a = Q[Math.max(0, i - 1)][j],
          b = Q[Math.min(n, i + 1)][j],
          c = F[Math.max(0, j - 1)],
          d = F[Math.min(q, j + 1)],
          N = norma(cruz(sub(b, a), sub(d, c))),
          s = p[3],
          r = C.fbm(p[2] * 4.6 + 3, p[0] * 4.6 - o.t * 1.2, 4),
          l = C.fbm(p[2] * 11 + 1, p[0] * 11 - o.t * 2, 2);
        if (N[1] < 0 && s < 0.6) N = mul(N, -1);
        if (s >= 0.6 && N[0] < 0 && N[1] < 0) N = mul(N, -1);
        var e = suave(0.40, 0.66, r * 0.95 + 0.42 * Math.exp(-Math.pow((s - 0.58) / 0.16, 2)) + 0.12 * o.cae),
          w = mx(sb, bl, suave(0.22, 0.55, l));
        return m.v([p[0], p[1], p[2]], norma(add(N, [0.25, 0.55, 0])), mx(mx(c0, c1, s < 0.5 ? s * 1.2 : 0.7), w, e), 0, 0.80 + 0.20 * Math.min(1, s * 2));
      });
    });
    for (i = 0; i < n; i++) for (j = 0; j < q; j++) m.cuad(I[i][j], I[i + 1][j], I[i + 1][j + 1], I[i][j + 1]);
    ob.push({
      id: id,
      geo: m.geo(),
      linea: 0,
      suelta: true
    });
  };
  C.espuma = function (e, o, t, k) {
    for (var i = 0; i < 22; i++) {
      var c = t * 1.6 + i / 22,
        k0 = Math.floor(c),
        te = (c - k0) / 1.6,
        z = lerp(o.z0, o.z1, azar(k0 * 3.3 + i)),
        f = C.fbm(z * 0.32 + (o.sem || 0), o.t * 0.35, 3);
      C.salpica(e, [o.x + (f - 0.5) * 1.1 + 0.3 * o.h, o.y + o.h * 0.75 * (1 - 0.6 * o.cae), z], te, {
        sem: k0 * 7 + i,
        n: Math.round(16 * (k || 1)),
        v: 1.7 + 2.2 * o.cae,
        dir: [0.75, 0.45, 0],
        bruma: 3,
        tam: 1.2
      });
    }
    for (i = 0; i < 14; i++) {
      var c2 = t * 1.1 + i / 14,
        k2 = Math.floor(c2),
        z2 = lerp(o.z0, o.z1, azar(k2 * 5.1 + i * 1.7));
      C.humo(e, [o.x + (0.2 + 0.9 * azar(k2 + i * 2.9)) * o.h * (0.5 + o.cae), o.y + 0.14 + 0.35 * o.h * (1 - o.cae), z2], (c2 - k2) / 1.1, {
        n: 7,
        v: 0.9,
        sem: k2 * 11 + i,
        dir: [0.9, 0.5, 0],
        tam: 1.5,
        vida: 0.9,
        alfa: 0.24 * (k || 1),
        tono: [0.93, 0.97, 1]
      });
    }
  };
  G.catre = function (ob, id, p, ry) {
    pon(ob, id, function () {
      var L = [P.blando([0, 0.43, 0], [0.36, 0.022, 0.98], 0.02, 0x7A8060, 2)];
      [-0.37, 0.37].forEach(function (x) {
        L.push(cil(0.022, 0.022, 2.04, 0x8A6038, 0, [x, 0.43, 0], [90, 0, 0], 12));
      });
      [-0.75, 0, 0.75].forEach(function (z) {
        L.push(caja(0.80, 0.03, 0.035, 0x8A6038, 0, [0, 0.21, z], [0, 0, 28]), caja(0.80, 0.03, 0.035, 0x8A6038, 0, [0, 0.21, z + 0.04], [0, 0, -28]));
      });
      L.push(blando([0, 0.49, -0.78], [0.24, 0.045, 0.14], 0.04, 0x9AA3AD, 2));
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'catre',
      linea: 0.0012
    });
  };
  // un reloj grande de pared: horas y minutos en vueltas
  G.relojote = function (ob, id, p, ry, k, h, mi) {
    pon(ob, id, function () {
      var L = [cil(1.0, 1.0, 0.10, 0x24262B, 12, [0, 0, 0], [90, 0, 0], 60), cil(0.93, 0.93, 0.02, 0xFBF8F1, 0, [0, 0, 0.052], [90, 0, 0], 60)],
        i;
      for (i = 0; i < 12; i++) {
        var a = i * Math.PI / 6,
          r = i % 3 ? 0.82 : 0.78;
        L.push(caja(i % 3 ? 0.035 : 0.06, i % 3 ? 0.10 : 0.18, 0.012, TI, 0, [Math.sin(a) * r, Math.cos(a) * r, 0.066], [0, 0, -i * 30]));
      }
      return C.juntar(L);
    }, C.Mt(p, ry, k), {
      g: 'relojote',
      linea: 0.0013
    });
    var M = C.Mt(p, ry, k);
    [['h', 0.50, 0.075, h, TI], ['m', 0.74, 0.048, mi, RO]].forEach(function (q, i) {
      pon(ob, id + q[0], function () {
        return C.juntar([caja(q[2], q[1], 0.014, q[4], 0, [0, q[1] / 2 - 0.08, 0]), cil(0.055, 0.055, 0.02, TI, 0, [0, 0, 0.004], [90, 0, 0], 24)]);
      }, new global.THREE.Matrix4().multiplyMatrices(M, new global.THREE.Matrix4().makeRotationZ(-q[3] * PI2).setPosition(0, 0, 0.080 + i * 0.016)), {
        g: 'agujaR' + q[0],
        linea: 0.0010
      });
    });
  };

  /* ---------------- las luces ---------------- */
  LUZ.seAlba = {
    sol: [-0.80, 0.16, 0.55],
    solC: 0xFFB47C,
    solK: 1.55,
    amb: 0x7E94C8,
    ambK: 0.62,
    hor: 0xD9A48E,
    horK: 0.50,
    reb: 0x8A6E60,
    rebK: 0.40,
    niebla: 0xB9A2A8,
    nieblaSol: 0xFFC79A,
    dens: 0.0048,
    blando: 0.03,
    cielo: {
      alto: 0x33507E,
      medio: 0x9A93AC,
      bajo: 0xF7B98A,
      halo: 0xFFBE88,
      nubes: 0.8,
      nube: 0xD9A8A0,
      tam: 2.6,
      disco: 0xFFE0B0,
      discoK: 8
    }
  };
  LUZ.seGris = {
    sol: [-0.50, 0.55, 0.52],
    solC: 0xF4EDE0,
    solK: 1.35,
    amb: 0x9AB0C6,
    ambK: 0.68,
    hor: 0xD2D6D4,
    horK: 0.52,
    reb: 0xB8A88C,
    rebK: 0.40,
    niebla: 0xC2CCD2,
    nieblaSol: 0xE8E4D8,
    dens: 0.0055,
    blando: 0.05,
    cielo: {
      alto: 0x6E8CA8,
      medio: 0xA9BBC8,
      bajo: 0xDDE0DC,
      halo: 0xF4EEE0,
      haloK: 0.6,
      nubes: 1.0,
      nube: 0xEDEEEC,
      tam: 2.4
    }
  };
  LUZ.seNoche = {
    sol: [-0.46, 0.50, 0.62],
    solC: 0x9FBCF4,
    solK: 0.80,
    amb: 0x3A5490,
    ambK: 0.52,
    hor: 0x3A4E80,
    horK: 0.36,
    reb: 0x2C3858,
    rebK: 0.30,
    niebla: 0x1C2C50,
    nieblaSol: 0x3A5080,
    nieblaSolK: 1,
    dens: 0.0060,
    blando: 0.03,
    cielo: {
      alto: 0x081026,
      medio: 0x142248,
      bajo: 0x2C4270,
      halo: 0x6A8CD0,
      haloK: 0.5,
      nubes: 0.35,
      nube: 0x33487A,
      tam: 2.2,
      disco: 0xF4F1E6,
      discoK: 2.6,
      luna: true,
      estrellas: 1
    }
  };
  LUZ.seOcaso = {
    sol: [-0.78, 0.13, 0.50],
    solC: 0xFF9450,
    solK: 1.75,
    amb: 0x7A82BE,
    ambK: 0.52,
    hor: 0xE8906A,
    horK: 0.50,
    reb: 0x9A5E48,
    rebK: 0.38,
    niebla: 0xD08A70,
    nieblaSol: 0xFFB070,
    dens: 0.0055,
    blando: 0.03,
    cielo: {
      alto: 0x34467C,
      medio: 0xA8708C,
      bajo: 0xFF9E62,
      halo: 0xFFA058,
      nubes: 0.9,
      nube: 0xF08E72,
      tam: 3.0,
      disco: 0xFFD79A,
      discoK: 8
    }
  };
  LUZ.seDesierto = Object.assign({}, LUZ.dia, {
    sol: [-0.48, 0.44, 0.60],
    solK: 1.75,
    dens: 0.0022
  });
  LUZ.sePatio = Object.assign({}, LUZ.seNoche, {
    solK: 0.55,
    dens: 0.0045
  });
  LUZ.seCuarto = Object.assign({}, LUZ.casa, {
    sol: [0.35, 0.72, 0.60],
    solK: 1.05,
    ambK: 0.72,
    horK: 0.62
  });
  LUZ.seFondo = {
    sol: [-0.30, 0.82, 0.35],
    solC: 0xCFF0EE,
    solK: 1.05,
    amb: 0x4AA0B8,
    ambK: 0.72,
    hor: 0x2A7E98,
    horK: 0.62,
    reb: 0x0E4458,
    rebK: 0.5,
    niebla: 0x0E5C78,
    nieblaSol: 0x2A94AA,
    dens: 0.055,
    blando: 0.05,
    cielo: {
      alto: 0x74CCDA,
      medio: 0x187A94,
      bajo: 0x062E42,
      halo: 0xBFF4F4,
      haloK: 0.6,
      nubes: 0,
      nube: 0xffffff,
      tam: 1
    }
  };
  Object.assign(C, {
    flexion: flexion,
    dominada: dominada,
    abdominal: abdominal,
    enOla: enOla,
    rodando: rodando,
    buzo: buzo,
    troncoAlza: troncoAlza,
    rema: rema,
    sena: sena,
    enPecho: enPecho,
    otea: otea,
    binocularEn: binocularEn,
    alHombro: alHombro,
    correas: correas,
    alumbra: alumbra,
    linternaEn: linternaEn,
    alPecho: alPecho
  });
})(window);
