/* GENERADO por compilar.js desde cobra-sofa.jsx — no editar a mano. */
/* ============================================================
   ¿Y SI LA COBRA DEJARA EL SOFÁ? — plano secuencia (PT.concepto)
   Pedido del autor (diciembre de 2026): ¿qué pasaría si la Cobra (el streamer) dejara el sofá de
   una vez y se pusiera a entrenar? Tor lo levanta del sofá recordándole cómo estaba antes.
   Caricatura con cariño de una figura pública: no se burla de su cuerpo; la Cobra no habla (no se
   clona su voz) y el remate es que vuelve al sofá. Sus fotos de referencia NO van al repositorio.
   Los datos:
   - La Velada del Año 4 (13 de julio de 2024, estadio Santiago Bernabéu): la Cobra le ganó a
     Guanyar (el combate se detuvo por el hombro de Guanyar); entrenó meses para esa pelea.
   - Paluch y col., 2022 (Lancet Public Health 7:e219): metaanálisis de 15 cohortes con pasos
     medidos: en menores de 60 años, el riesgo de muerte baja con más pasos hasta los 8.000 a
     10.000 al día (en mayores de 60, hasta 6.000 a 8.000).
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
  var SX = -0.9,
    SZ = -0.6; // el sofa (la Cobra sentada en el)
  var CX = 1.15,
    CZ = -0.7; // la caminadora
  var KX = 0.42,
    KZ = -0.02; // donde entrena la Cobra (entre el sofa y la caminadora)
  var TX = -0.5,
    TZ = 0.5; // donde se para Tor mientras lo entrena
  function e(k) {
    return Easing.easeInOutSine(clamp(k, 0, 1));
  }
  function lerp(a, b, k) {
    return a + (b - a) * k;
  }

  // la Cobra sentada en el sofa (con la laptop en las piernas)
  function sentado(T, extra) {
    var w = Math.sin(T * 0.7);
    return Object.assign({
      cadera: [SX, 0.63, SZ + 0.1],
      tronco: [-12 + 2 * w, 0, 0],
      cabeza: [-6, 6 * Math.sin(T * 0.4), 0],
      pieI: [SX - 0.22, 0.115, SZ + 0.64],
      pieD: [SX + 0.22, 0.115, SZ + 0.64],
      manoI: [SX - 0.2, 0.78, SZ + 0.42],
      manoD: [SX + 0.2, 0.78, SZ + 0.42],
      codoI: [0.6, -0.6, -0.3],
      codoD: [0.6, -0.6, -0.3]
    }, extra || {});
  }
  function dePie(T, x, z, giro) {
    return PS.girar(PS.depie(T + 1.3, {
      gesto: 0
    }), giro || 0, x, z);
  }
  function caminando(T) {
    return TOR3D.correr(T * 0.8, {
      x: CX,
      z: CZ,
      suelo: TOR3D.CINTA_SUELO,
      largo: 0.55,
      alto: 0.25
    });
  }
  // la panza baja con el entrenamiento
  var PANZA = [1, 1, 1, 1, 1, 0.6, 0.12, 0.12];
  function panzaEn(j, u) {
    if (j === 4) return lerp(1, 0.6, e(u));
    if (j === 5) return lerp(0.6, 0.45, e(u));
    if (j === 6) return lerp(0.45, 0.12, e(u / 0.25));
    return PANZA[j];
  }

  /* ---- la Cobra en cada linea: { pose, cara, objetos } ---- */
  function cobraEn(T, j, u, b) {
    var p,
      cara = {
        boca: 'recta'
      },
      obj = [],
      k;
    if (j === 0) {
      p = sentado(T);
      obj.push({
        tipo: 'laptop',
        p: [SX, 0.8, SZ + 0.4],
        giro: 0,
        inclina: 0,
        abre: 1
      });
      cara = {
        boca: 'sonrisa',
        ojos: 'normal'
      };
    } else if (j === 1) {
      // Tor le tira de las manos y lo levanta
      k = e((u - 0.12) / 0.3);
      var arriba = dePie(T, SX, SZ + 0.45, 0);
      var s = sentado(T);
      s.manoI = [SX - 0.16, 1.0, SZ + 0.62];
      s.manoD = [SX + 0.16, 1.0, SZ + 0.62];
      arriba.manoI = [SX - 0.16, 1.05, SZ + 0.78];
      arriba.manoD = [SX + 0.16, 1.05, SZ + 0.78];
      var ks = e(u / 0.14);
      p = PS.mezclar(PS.mezclar(sentado(T), s, ks), arriba, k);
      obj.push({
        tipo: 'laptop',
        p: [SX + 0.55, 0.56, SZ + 0.1],
        giro: 20,
        abre: 0.4
      });
      cara = {
        boca: 'o',
        cejas: 'triste'
      };
    } else if (j === 2) {
      p = dePie(T, SX, SZ + 0.45, 18);
      cara = {
        boca: 'o',
        ojos: 'grandes',
        cejas: 'alzadas'
      };
      p.cabeza = [10, 25, 0];
    } else if (j === 3) {
      // a la caminadora: camina y despues sigue caminando en la cinta
      var ir = e((u - 0.17) / 0.12);
      if (ir < 1) p = PS.caminar(T, [SX, SZ + 0.45], [CX, CZ], ir);else p = caminando(T);
      cara = {
        boca: 'triste',
        cejas: 'triste'
      };
    } else if (j === 4) {
      // pesas al lado de la caminadora
      var baja = e(u / 0.18);
      var rep = PS.rep(clamp((u - 0.18) / 0.82, 0, 1) * 3.4);
      var de0 = PS.depie(T + 1.3, {});
      PS.curl(de0, rep, 0);
      var de = PS.girar(de0, -15, KX, KZ);
      p = baja < 1 ? PS.mezclar(caminando(T), de, baja) : de;
      cara = rep > 0.6 ? {
        boca: 'dientes',
        cejas: 'enojo'
      } : {
        boca: 'recta'
      };
      return {
        pose: p,
        cara: cara,
        objetos: obj,
        pesas: 'neutro',
        musc: {
          biceps: true,
          brillo: 0.3 * rep
        }
      };
    } else if (j === 5) {
      // la bolsa de papas: Tor se la quita de la mano
      p = dePie(T, KX, KZ, -15);
      p.manoI = E3.lerp3([KX - 0.3, 1.15, KZ + 0.3], [KX - 0.3, 0.9, KZ + 0.12], e((u - 0.47) / 0.12));
      p.codoI = [0.6, -0.6, -0.2];
      cara = u > 0.72 ? {
        boca: 'sonrisa',
        cejas: 'alzadas'
      } : u > 0.47 ? {
        boca: 'triste',
        cejas: 'triste'
      } : {
        boca: 'sonrisa'
      };
    } else if (j === 6) {
      // tres meses despues: en forma, saca biceps
      p = PS.girar(E3.poseFlex(e((u - 0.1) / 0.25)), -15, KX, KZ);
      cara = {
        boca: 'sonrisa',
        cejas: 'alzadas'
      };
      return {
        pose: p,
        cara: cara,
        objetos: obj,
        musc: {
          biceps: true,
          pecho: true,
          abdomen: true,
          brillo: 0.5
        }
      };
    } else {
      // ... y vuelve al sofa
      var va = e((u - 0.42) / 0.2),
        sienta = e((u - 0.62) / 0.12);
      if (u < 0.42) p = PS.girar(E3.poseFlex(1 - e((u - 0.26) / 0.14)), -15, KX, KZ);else if (va < 1) p = PS.caminar(T, [KX, KZ], [SX, SZ + 0.45], va);else p = PS.mezclar(dePie(T, SX, SZ + 0.45, 0), sentado(T), sienta);
      if (sienta > 0.6) obj.push({
        tipo: 'laptop',
        p: [SX, 0.8, SZ + 0.4],
        giro: 0,
        abre: 1
      });
      cara = {
        boca: 'sonrisa'
      };
    }
    return {
      pose: p,
      cara: cara,
      objetos: obj
    };
  }
  /* ---- Tor ---- */
  function torEn(T, j, u, cam, abre) {
    var p,
      cara = Object.assign({}, PS.boca(abre, 'sonrisa')),
      mira = 0.85;
    if (j === 0) {
      p = PS.girar(PS.depie(T, {
        gesto: 0.6
      }), -20, 0.35, 0.3);
    } else if (j === 1) {
      p = PS.girar(PS.depie(T, {}), 180, SX, SZ + 1.25);
      var k = e((u - 0.12) / 0.3),
        ks = e(u / 0.14);
      p.manoI = E3.lerp3(p.manoI, [SX + 0.16, lerp(1.0, 1.05, k), lerp(SZ + 0.68, SZ + 0.84, k)], ks);
      p.manoD = E3.lerp3(p.manoD, [SX - 0.16, lerp(1.0, 1.05, k), lerp(SZ + 0.68, SZ + 0.84, k)], ks);
      p.codoI = [0.4, -0.6, -0.4];
      p.codoD = [0.4, -0.6, -0.4];
      p.tronco = [p.tronco[0] + 14 * ks * (1 - k), p.tronco[1], p.tronco[2]];
      cara = Object.assign({
        cejas: 'enojo'
      }, PS.boca(abre, 'sonrisa'));
      mira = 0.4;
    } else if (j === 2) {
      p = PS.girar(PS.depie(T, {
        gesto: 0.6
      }), 0, -0.2, 0.45);
    } else if (j === 3) {
      var ir = e((u - 0.17) / 0.12);
      p = PS.girar(PS.depie(T, {
        gesto: 0.6
      }), 20, lerp(-0.2, TX + 0.3, ir), lerp(0.45, TZ - 0.2, ir));
    } else if (j === 4 || j === 5) {
      p = PS.girar(PS.depie(T, {
        gesto: 0.6
      }), 20, TX, TZ);
      if (j === 5) {
        // le quita las papas y las tira
        var q = e((u - 0.34) / 0.13),
          lanza = e((u - 0.52) / 0.1),
          ofrece = e((u - 0.68) / 0.1);
        p.manoD = E3.lerp3(p.manoD, [KX - 0.32, 1.12, KZ + 0.32], q);
        p.codoD = [0.7, -0.4, 0.2];
        if (lanza > 0) {
          p.manoD = E3.lerp3(p.manoD, [TX - 0.35, 1.7, TZ + 0.1], lanza);
        }
        if (ofrece > 0) {
          p.manoD = E3.lerp3(p.manoD, [KX - 0.52, 1.28, KZ + 0.52], ofrece);
        }
        cara = u > 0.68 ? Object.assign({
          cejas: 'alzadas'
        }, PS.boca(abre, 'sonrisa')) : Object.assign({
          cejas: 'enojo'
        }, PS.boca(abre, 'triste'));
      }
    } else if (j === 6) {
      p = PS.girar(E3.poseFlex(e((u - 0.2) / 0.3)), 20, TX, TZ);
      cara = Object.assign({
        cejas: 'alzadas'
      }, PS.boca(abre, 'sonrisa'));
    } else {
      // se hace a un lado para que la Cobra pase detras hacia el sofa
      var lado = e(u / 0.3);
      p = lado < 1 ? PS.caminar(T, [TX, TZ], [0.95, 0.5], lado) : PS.girar(PS.depie(T, {}), -10, 0.95, 0.5);
      // se tapa la cara... y le pregunta al que mira
      var tapa = e((u - 0.6) / 0.08) * (1 - e((u - 0.74) / 0.07));
      p.manoD = E3.lerp3(p.manoD, [0.97, 1.66, 0.72], tapa);
      p.codoD = [0.6, -0.4, 0.3];
      PS.senalar(p, cam, e((u - 0.78) / 0.1), -1);
      cara = tapa > 0.5 ? Object.assign({
        ojos: 'cerrados',
        cejas: 'triste'
      }, PS.boca(abre, 'triste')) : Object.assign({
        cejas: 'alzadas'
      }, PS.boca(abre, 'sonrisa'));
    }
    return {
      pose: p,
      cara: cara,
      mira: mira
    };
  }
  var LINEAS = [{
    vo: '¿Qué pasaría si la Cobra dejara el sofá de una vez por todas y se pusiera a entrenar?',
    nombre: 'Gancho'
  }, {
    vo: 'Cobra, arriba. ¿Te acuerdas de cómo estabas en 2024?',
    nombre: 'Arriba'
  }, {
    vo: 'Entrenaste meses para la velada del año para ganarle a Guanyar. Ganaste en el Bernabéu y le mostraste la camiseta del Barcelona de Messi a todos los presentes en el Bernabéu.',
    nombre: 'El recuerdo',
    tarjeta: {
      tipo: 'estudio',
      etiqueta: 'EL RECUERDO',
      autor: 'La Velada del Año 4',
      detalle: '13 de julio de 2024 · Bernabéu'
    }
  }, {
    vo: 'Vamos Cobra, yo te voy a ayudar a recuperar tu Prime. Primero, ponte en la caminadora. En un estudio de 2022 se encontró que en personas menores de 60 años el beneficio sigue subiendo de caminar de 8000 a 10.000 pasos al día. Vamos Cobra, yo te voy a ayudar. Sigue caminando, dale duro.',
    nombre: 'Caminar',
    // la tarjeta entra cuando dice "en un estudio de 2022" (0.28 de la linea; la plantilla las pone en 0.1)
    tarjeta: {
      tipo: 'propia',
      C: function (T, cuando, hasta) {
        var c = cuando + (0.28 - 0.1) / 0.885 * (hasta - cuando);
        return /*#__PURE__*/React.createElement(PS.Estudio, {
          T: T,
          cuando: c,
          hasta: hasta,
          autor: 'Paluch y col., 2022',
          detalle: 'Menores de 60: hasta 8 a 10 mil pasos'
        });
      }
    }
  }, {
    vo: 'Después vamos a entrenar tres veces pesas por semana, así como cuando entrenaba para la velada.',
    nombre: 'Pesas'
  }, {
    vo: 'Y sobre todo, menos delivery y menos queque. Nada de queque. Pura proteína en cada comida.',
    nombre: 'Delivery',
    marca: 'x'
  }, {
    vo: 'Tres meses después me lo vas a agradecer, Cobra. Vas a volver a tu Prime e incluso vas a estar mejor que antes.',
    nombre: 'Tres meses',
    tarjeta: {
      tipo: 'grande',
      texto: '3 MESES DESPUÉS',
      color: 'verde',
      px: 96
    }
  }, {
    vo: '¿Tú crees que la Cobra logra su cambio físico o vuelve al sofá? Te leo en los comentarios.',
    nombre: 'Debate'
  }];
  LINEAS.forEach(function (l, j) {
    l.gesto = 'explica';
    l.vista = function (T, u, r, c) {
      var t = torEn(T, j, u, c.cam, c.abre);
      r.pose = t.pose;
      r.cara = t.cara;
      r.mira = t.mira;
      r.absoluta = true;
    };
  });
  var guardado = {};
  global.PT.concepto({
    id: 'cobra-sofa',
    titulo: '¿Y si la Cobra dejara el sofá?',
    escenario: 'casa',
    rotulo: '¿Y SI *LA COBRA* ENTRENA?',
    claves: {
      cobra: 'amarillo',
      sofa: 'rojo',
      velada: 'amarillo',
      bernabeu: 'amarillo',
      messi: 'amarillo',
      caminando: 'verde',
      pesas: 'verde',
      proteina: 'verde',
      delivery: 'rojo',
      queque: 'rojo',
      prime: 'amarillo',
      comentarios: 'amarillo'
    },
    lineas: LINEAS,
    camara: [[[0, 0], {
      az: 18,
      el: 8,
      dist: 4.6,
      y: 1.0,
      dx: -0.3,
      dz: -0.2
    }], [[0, 0.9], {
      az: 10,
      el: 8,
      dist: 4.4,
      y: 1.05,
      dx: -0.35,
      dz: -0.1
    }], [[1, 0.5], {
      az: -68,
      el: 8,
      dist: 4.0,
      y: 1.05,
      dx: SX,
      dz: SZ + 0.75
    }], [[2, 0.5], {
      az: 8,
      el: 6,
      dist: 5.0,
      y: 1.15,
      dx: -0.15,
      dz: -0.1
    }], [[3, 0.6], {
      az: 62,
      el: 6,
      dist: 4.8,
      y: 1.15,
      dx: CX - 0.4,
      dz: CZ + 0.3
    }], [[4, 0.5], {
      az: 6,
      el: 6,
      dist: 4.2,
      y: 1.15,
      dx: 0,
      dz: 0.2
    }], [[5, 0.5], {
      az: -4,
      el: 6,
      dist: 4.0,
      y: 1.2,
      dx: 0,
      dz: 0.2
    }], [[6, 0.5], {
      az: 6,
      el: 6,
      dist: 4.2,
      y: 1.2,
      dx: 0,
      dz: 0.2
    }], [[7, 0.4], {
      az: 12,
      el: 8,
      dist: 5.6,
      y: 1.05,
      dx: 0,
      dz: -0.1
    }], [[7, 1], {
      az: 8,
      el: 8,
      dist: 5.2,
      y: 1.1,
      dx: 0.1,
      dz: 0
    }]],
    libre: [],
    vista: function (T, b, cam, ex, out, j, u) {
      out.objetos.push({
        tipo: 'sofa',
        p: [SX, 0, SZ - 0.12]
      });
      out.objetos.push({
        tipo: 'cinta',
        p: [CX, 0, CZ - 0.02],
        avance: 0.8 * 4 * 0.55 * 0.5 * clamp(T - b.f(3, 0.29), 0, b.f(4, 0.1) - b.f(3, 0.29))
      });
      var co = cobraEn(T, j, u, b);
      co.pose.panza = panzaEn(j, u);
      out.figuras.push({
        quien: 'cobra',
        pose: co.pose,
        cara: co.cara,
        pesas: co.pesas || null,
        musc: co.musc || null
      });
      co.objetos.forEach(function (o) {
        out.objetos.push(o);
      });
      // la bolsa de papas: en la mano de la Cobra, en la de Tor, y vuela
      if (j === 5) {
        var tor = out.figuras[0].pose,
          kq = clamp((u - 0.46) / 0.04, 0, 1),
          vuela = clamp((u - 0.58) / 0.2, 0, 1);
        var enC = [co.pose.manoI[0], co.pose.manoI[1] + 0.12, co.pose.manoI[2] + 0.04],
          enT = [tor.manoD[0], tor.manoD[1] + 0.12, tor.manoD[2] + 0.04];
        var pq = kq < 1 ? enC : enT;
        if (vuela > 0) pq = [enT[0] - 1.6 * vuela, enT[1] + 0.9 * vuela - 2.2 * vuela * vuela, enT[2] - 0.3 * vuela];
        if (vuela < 1) out.objetos.push({
          tipo: 'paquete',
          p: pq,
          giro: 20 + 400 * vuela,
          ladea: 10,
          s: 0.8
        });
        // "pura proteina": le ofrece el batido
        var sh = clamp((u - 0.66) / 0.06, 0, 1);
        if (sh > 0) out.objetos.push({
          tipo: 'shaker',
          p: [tor.manoD[0], tor.manoD[1] - 0.12, tor.manoD[2]],
          s: 1.4 * sh
        });
      }
      // el recuerdo: la Cobra en forma de la Velada aparece en una nube de tiza
      if (j === 2 && u > 0.18 && u < 0.92) {
        var rf = E3.poseFlex(e((u - 0.22) / 0.2));
        rf.panza = 0;
        // "le mostraste la camiseta" (0.63): los brazos arriba, festejando
        var fe = e((u - 0.58) / 0.08);
        if (fe > 0) {
          rf.manoI = E3.lerp3(rf.manoI, [-0.34, 2.1, 0.1], fe);
          rf.manoD = E3.lerp3(rf.manoD, [0.34, 2.1, 0.1], fe);
          rf.codoI = [1, 0, 0.2];
          rf.codoD = [1, 0, 0.2];
        }
        out.figuras.push({
          quien: 'cobra',
          pose: PS.girar(rf, -20, 0.55, -0.5),
          cara: {
            boca: 'sonrisa',
            cejas: 'alzadas'
          },
          musc: {
            biceps: true,
            pecho: true,
            abdomen: true,
            brillo: 0.5
          },
          encuadre: false
        });
      }
      guardado.j = j;
    },
    // la nube de tiza y el confeti son SVG: van en el lienzo (en encima, que es HTML, no se veian)
    lienzo: function (T, b, pr) {
      return /*#__PURE__*/React.createElement("g", null, function () {
        if (b.entre(T, [2, 0.2], [2, 0.9])) {
          try {
            var c = pr('cadera', 2);
            if (c) guardado.nube = c;
          } catch (err) {/* sin la figura */}
        }
        return null;
      }(), guardado.nube ? /*#__PURE__*/React.createElement(V.Polvo, {
        T: T,
        cuando: b.f(2, 0.18),
        c: guardado.nube,
        n: 40,
        color: '#ffffff'
      }) : null, guardado.nube ? /*#__PURE__*/React.createElement(V.Polvo, {
        T: T,
        cuando: b.f(2, 0.92),
        c: guardado.nube,
        n: 40,
        color: '#ffffff'
      }) : null, /*#__PURE__*/React.createElement(V.Confeti, {
        T: T,
        desde: b.f(6, 0.5),
        n: 60,
        v: 1 - clamp((T - b.f(6, 1)) / 0.4, 0, 1)
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿LO LOGRA?',
      vo: ''
    }
  });
})(window);
