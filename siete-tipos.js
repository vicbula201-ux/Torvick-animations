/* GENERADO por compilar.js desde siete-tipos.jsx — no editar a mano. */
/* ============================================================
   7 TIPOS DE PERSONAS EN EL GIMNASIO (plano secuencia, PT.concepto)
   Pedido del autor (diciembre de 2026): "7 tipos de personas en el gimnasio", con un video de referencia
   (muñecos de colores en un gimnasio, el nombre de cada tipo y un número grande). Tomamos la idea, no el
   texto: las líneas son de Tor y el remate es suyo (el octavo tipo: el que está viendo este video entre
   series, que rompe la cuarta pared).

   Cómo está armado: el gimnasio redondo de Tor con ocho estaciones en un círculo (radio 2,9), todas
   ocupadas a la vez y todas con Tor, cada uno con su ropa y su manía. La cámara está en el medio y va
   de una estación a la otra sin cortes (en el gancho da la vuelta entera y pasa por todos). El tipo de
   la línea que suena es la figura principal (la que encuadra la cámara); los vecinos que entran en
   cuadro se dibujan aparte con el mismo movimiento, así el cambio de una a otra no se nota. El de enero
   desaparece en una nube en su línea y el que sí entrena se va caminando: después ya no están.
   No es un video de datos: no lleva cifras de estudios.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var E3 = global.E3,
    PS = global.PS,
    P = global.P,
    V = global.V;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var ease = Easing.easeInOutSine;

  /* ---- las estaciones: k = 1..8 en un circulo, cada una mirando al centro ---- */
  var R = 2.9;
  function fi(k) {
    return 90 - (k - 1) * 45;
  } // angulo de la estacion (grados)
  function mira(k) {
    return fi(k) + 180;
  } // hacia donde mira (= az de la camara de frente)
  function centro(k) {
    var a = fi(k) * Math.PI / 180;
    return [R * Math.sin(a), R * Math.cos(a)];
  }
  function aMundo(k, p, ang, x, z) {
    var q = centro(k);
    var pl = PS.girar(p, ang || 0, x || 0, z || 0);
    return PS.girar(pl, mira(k), q[0], q[1]);
  }
  function punto(k, v) {
    // punto local de la estacion -> mundo
    var a = mira(k) * Math.PI / 180,
      c = Math.cos(a),
      s = Math.sin(a),
      q = centro(k);
    return [q[0] + v[0] * c + v[2] * s, v[1], q[1] - v[0] * s + v[2] * c];
  }
  function dir(k, v) {
    var a = mira(k) * Math.PI / 180,
      c = Math.cos(a),
      s = Math.sin(a);
    return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c];
  }
  function envolver(a) {
    return (a % 360 + 540) % 360 - 180;
  }

  // linea -> estacion (0 gancho, 1..7 los tipos, 8 el bonus, 9 el debate)
  var EST = [1, 1, 2, 3, 4, 5, 6, 7, 8, 8];
  function sentado(T) {
    return {
      cadera: [0, 0.56, -0.1],
      tronco: [14 + 2 * Math.sin(T * 0.7), 2 * Math.sin(T * 0.4), 0],
      cabeza: [-28, 0, 0],
      pieI: [-0.2, 0.115, 0.34],
      pieD: [0.2, 0.115, 0.34],
      rodillaI: [0.15, 0, 1],
      rodillaD: [0.15, 0, 1],
      manoI: [-0.06, 0.93, 0.3],
      codoI: [0.6, -0.6, -0.3],
      manoD: [0.06, 0.93, 0.3],
      codoD: [0.6, -0.6, -0.3]
    };
  }
  function bancoDe(k) {
    return {
      tipo: 'banco',
      p: punto(k, [0, 0, -0.1]),
      giro: mira(k) + 90,
      largo: 1.2
    };
  }
  function celular(k, v, inclina) {
    return {
      tipo: 'celular',
      p: punto(k, v),
      giro: mira(k) + 180,
      inclina: inclina || 0,
      s: 1.15
    };
  }

  // las notas que salen de la cabeza del que canta
  function Notas(props) {
    var T = props.T,
      c = props.c;
    return /*#__PURE__*/React.createElement("g", null, [0, 1, 2].map(function (i) {
      var u = (T / 1.6 + i / 3) % 1,
        x = c[0] + 90 + 60 * Math.sin(u * 5 + i),
        y = c[1] - 40 - 230 * u,
        op = Math.sin(Math.PI * u);
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        opacity: op,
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
        fill: C.YEL,
        stroke: C.INK,
        strokeWidth: 6
      }));
    }));
  }

  /* ---- armar(o): el video entero. armar({}) es el original; armar({ pulido: true, ... }) la version pulida
     (siete-tipos-pulido.jsx: cortes con golpe de zoom, un Tor por toma y mas grande, las tomas de la voz recortadas).
     o.tm cambia los momentos con nombre (fracciones de su linea); por defecto, los del original ---- */
  var TM0 = {
    sube: 0.74,
    min: 0.75,
    sentadillas: 0.6,
    nube: 0.6,
    series: 0.6,
    deja: 0.5,
    sale: 0.6,
    nombre: 0.66,
    arriba: 0.5,
    situ: 0.62,
    tu: 2
  };
  function armar(o) {
    o = o || {};
    var TM = Object.assign({}, TM0, o.tm || {});
    var TOMAS = o.tomas || [],
      tomaEn = function (T, b) {
        var n = 0;
        for (var i = 1; i < TOMAS.length; i++) if (T >= b.de(TOMAS[i].en)) n = i;
        return n;
      };

    /* ---- cada tipo: devuelve { fig, extra: [figuras], objetos: [] } (pose ya en el mundo) ---- */
    var TIPO = {};

    // 1. el fotografo: el celular arriba con la derecha, una pose por foto
    TIPO[1] = function (T) {
      var per = 0.55,
        n = Math.floor(T / per),
        est = n % 3;
      var p = PS.depie(T, {});
      p.manoD = [0.3, 1.86 + 0.015 * Math.sin(T * 2), 0.6];
      p.codoD = [0.6, -0.4, -0.2];
      var pf = E3.poseFlex(1);
      if (est === 0) {
        p.manoI = pf.manoI;
        p.codoI = pf.codoI;
      } else if (est === 1) {
        p.manoI = [-0.3, 1.06, -0.04];
        p.codoI = [1, 0, -0.3];
      } else {
        p.manoI = [-0.12, 1.66, 0.26];
        p.codoI = [0.5, -0.8, 0.1];
      }
      p.cabeza = [-8, 20 - est * 8, (est - 1) * 12];
      p.tronco = [p.tronco[0], p.tronco[1] - 6 + est * 6, p.tronco[2]];
      return {
        fig: {
          quien: 'tor',
          pose: aMundo(1, p),
          ropa: {
            camiseta: 'rojo',
            mangas: false,
            short: 'negro'
          },
          cara: est === 2 ? {
            boca: 'o',
            cejas: 'alzadas'
          } : {
            boca: 'sonrisa',
            cejas: est === 0 ? 'alzadas' : undefined
          },
          musc: est === 0 ? {
            biceps: true
          } : null
        },
        objetos: [celular(1, [0.29, 1.96, 0.64], -12)]
      };
    };

    // 2. el que descansa: sentado en el banco con el celular; la novia espera la maquina (brazos cruzados, pie que golpea)
    TIPO[2] = function (T) {
      var p = sentado(T);
      var vistazo = Math.max(0, Math.sin(T * 0.7 - 1)) > 0.92 ? 1 : 0;
      p.cabeza = [-28 + 24 * vistazo, 18 * vistazo, 0];
      p.manoD = [0.06, 0.93 + 0.012 * Math.max(0, Math.sin(T * 5)), 0.3];
      var pn = E3.poseNovia({
        manoI: [0.14, 1.28, 0.22],
        codoI: [-0.5, -0.4, 0.6],
        manoD: [-0.14, 1.25, 0.25],
        codoD: [-0.5, -0.4, 0.6],
        cabeza: [-4, 14 * Math.sin(T * 1.3), -6]
      });
      pn.pieD = [0.13, 0.115 + 0.035 * Math.max(0, Math.sin(T * 9)), 0.1];
      pn.pies = [0, 18 * Math.max(0, Math.sin(T * 9))];
      return {
        fig: {
          quien: 'tor',
          pose: aMundo(2, p),
          ropa: {
            camiseta: 'negro',
            short: 'gris'
          },
          cara: {
            boca: 'recta'
          }
        },
        extra: [{
          quien: 'novia',
          pose: aMundo(2, pn, -18, 0.46, -0.95),
          cara: {
            cejas: 'enojo',
            boca: 'recta'
          },
          encuadre: false
        }],
        objetos: [bancoDe(2), celular(2, [0, 0.99, 0.33], -55)]
      };
    };

    // 3. el que grita: curl con mancuernas chiquitas, la cara roja y la boca abierta
    TIPO[3] = function (T) {
      var k = PS.rep(T / 1.7),
        tiembla = 0.012 * Math.sin(T * 47) * k;
      var p = PS.depie(T, {});
      PS.curl(p, k, 0, tiembla);
      p.tronco = [p.tronco[0] - 6 * k, p.tronco[1] + 2 * Math.sin(T * 41) * k, p.tronco[2]];
      p.cabeza = [-14 * k, 0, 3 * Math.sin(T * 37) * k];
      var esf = k > 0.08;
      return {
        fig: {
          quien: 'tor',
          pose: aMundo(3, p),
          ropa: {
            camiseta: 'amarillo',
            short: 'negro'
          },
          cara: esf ? {
            boca: 'abierta',
            cejas: 'enojo',
            ojos: k > 0.6 ? 'cerrados' : 'normal',
            color: {
              c: 'rojo',
              v: 0.55 * k
            }
          } : {
            boca: 'recta'
          },
          pesas: {
            I: PS.ejeCurl(k),
            D: PS.ejeCurl(k)
          },
          pesaTam: {
            I: 0.5,
            D: 0.5
          },
          pesaColor: {
            I: 'rojo',
            D: 'rojo'
          },
          musc: {
            biceps: true
          }
        }
      };
    };

    // 4. el experto: con barriga, le explica la sentadilla al flaco (que no le pidio nada)
    TIPO[4] = function (T) {
      var p = PS.depie(T, {});
      var ges = 0.5 + 0.5 * Math.sin(T * 2.3);
      p.manoD = [0.5 + 0.06 * ges, 1.32 + 0.08 * ges, 0.18];
      p.codoD = [0.5, -0.8, 0];
      p.manoI = [-0.22, 1.08, 0.3];
      p.codoI = [0.8, -0.4, 0.2];
      p.cabeza = [0, 26, 0];
      var abre = 0.5 + 0.5 * Math.sin(T * 13);
      var k = PS.rep(T / 2.2);
      var pf = {
        cadera: [0, 1.0 - 0.36 * k, -0.14 * k],
        tronco: [24 * k, 0, 0],
        cabeza: [-18 * k, -10, 0],
        pieI: [-0.24, 0.115, 0.04],
        pieD: [0.24, 0.115, 0.04],
        rodillaI: [0.35, 0, 1],
        rodillaD: [0.35, 0, 1],
        manoI: [-0.08, 1.3 - 0.33 * k, 0.24 + 0.06 * k],
        codoI: [0.6, -0.8, 0],
        manoD: [0.08, 1.3 - 0.33 * k, 0.24 + 0.06 * k],
        codoD: [0.6, -0.8, 0]
      };
      var pfM = aMundo(4, pf, -20, 0.5, -0.85);
      var md = pfM.manoI,
        me = pfM.manoD;
      return {
        fig: {
          quien: 'tor',
          pose: aMundo(4, Object.assign(p, {
            panza: 0.6
          }), 24, -0.18, 0.12),
          ropa: {
            camiseta: 'gris',
            short: 'negro'
          },
          cara: {
            boca: 'habla',
            abre: abre,
            cerrada: 'sonrisa',
            cejas: 'alzadas'
          }
        },
        extra: [{
          quien: 'flaco',
          pose: pfM,
          ropa: {
            camiseta: 'rojo',
            short: 'negro'
          },
          cara: {
            cejas: 'enojo',
            boca: 'recta'
          },
          encuadre: false
        }],
        objetos: [{
          tipo: 'mancuerna',
          p: [(md[0] + me[0]) / 2, (md[1] + me[1]) / 2 + 0.02, (md[2] + me[2]) / 2],
          eje: [0, 1, 0]
        }]
      };
    };

    // 5. el de enero: ropa nueva, saltos de tijera a toda maquina... y en su linea desaparece en una nube
    TIPO[5] = function (T, b) {
      if (T >= b.f(5, TM.nube)) return null;
      var k = 0.5 + 0.5 * Math.sin(T * 7.5),
        sal = Math.abs(Math.sin(T * 7.5));
      var p = {
        cadera: [0, 1.0 + 0.06 * sal, 0],
        tronco: [0, 0, 0],
        cabeza: [-4, 0, 0],
        pieI: [-0.18 - 0.22 * k, 0.115 + 0.06 * sal, 0.02],
        pieD: [0.18 + 0.22 * k, 0.115 + 0.06 * sal, 0.02],
        manoI: E3.lerp3([-0.34, 0.86, 0.08], [-0.42, 2.16, 0.06], k),
        manoD: E3.lerp3([0.34, 0.86, 0.08], [0.42, 2.16, 0.06], k),
        codoI: [1, 0, 0],
        codoD: [1, 0, 0]
      };
      return {
        fig: {
          quien: 'tor',
          pose: aMundo(5, p),
          ropa: {
            camiseta: 'verde',
            short: 'blanco'
          },
          cara: {
            ojos: 'grandes',
            boca: 'sonrisa',
            cejas: 'alzadas'
          }
        }
      };
    };

    // 6. el del concierto: audifonos, baila y canta con la mancuerna de microfono
    TIPO[6] = function (T) {
      var w = Math.sin(T * 6.2),
        sal = Math.abs(w);
      var p = {
        cadera: [0.06 * w, 1.0 - 0.04 * sal, 0],
        tronco: [2, 10 * w, 6 * w],
        cabeza: [-10 + 8 * Math.sin(T * 12.4), -6 * w, 8 * w],
        pieI: [-0.22, 0.115, 0.02],
        pieD: [0.22, 0.115, 0.02],
        rodillaI: [0.2, 0, 1],
        rodillaD: [0.2, 0, 1],
        manoD: [0.16, 1.44, 0.34],
        codoD: [0.6, -0.8, 0],
        manoI: [-0.4 - 0.1 * Math.max(0, -w), 1.2 + 0.55 * Math.max(0, -w), 0.25],
        codoI: [0.8, -0.3, 0]
      };
      var pm = aMundo(6, p);
      return {
        fig: {
          quien: 'tor',
          pose: pm,
          ropa: {
            camiseta: 'claro',
            short: 'negro'
          },
          audifonos: true,
          cara: {
            ojos: 'cerrados',
            boca: Math.sin(T * 9) > 0 ? 'o' : 'abierta'
          },
          pesas: {
            I: null,
            D: dir(6, [0.15, 1, 0.3])
          },
          pesaTam: {
            D: 0.6
          },
          pesaColor: {
            D: 'gris'
          }
        }
      };
    };

    // 7. el que si entrena: curl serio, deja las mancuernas en el piso y se va caminando
    TIPO[7] = function (T, b) {
      var u = b.en(T, 7),
        sale = b.k(T, [7, TM.sale], [7, 0.98]);
      var piso = [{
        tipo: 'mancuerna',
        p: punto(7, [-0.4, 0.1, 0.16]),
        eje: dir(7, [1, 0, 0.15])
      }, {
        tipo: 'mancuerna',
        p: punto(7, [0.4, 0.1, 0.16]),
        eje: dir(7, [1, 0, -0.15])
      }];
      if (T >= b.f(8, 0)) return {
        objetos: piso
      };
      var musc = {
          biceps: true
        },
        cara = {
          cejas: 'enojo',
          boca: 'recta'
        };
      if (u < TM.deja || T < b.f(7, 0)) {
        var k = PS.rep(T / 2.0),
          p = PS.depie(T, {});
        PS.curl(p, k, 0, 0);
        p.cabeza = [-8, 0, 0];
        return {
          fig: {
            quien: 'tor',
            pose: aMundo(7, p),
            ropa: {
              camiseta: 'negro',
              short: 'negro'
            },
            cara: cara,
            musc: musc,
            pesas: {
              I: PS.ejeCurl(k),
              D: PS.ejeCurl(k)
            },
            pesaColor: {
              I: 'gris',
              D: 'gris'
            },
            pesaTam: {
              I: 1.25,
              D: 1.25
            }
          }
        };
      }
      if (sale <= 0) {
        // las deja en el piso: se agacha y se endereza
        var a = ease(clamp((u - TM.deja) / 0.1, 0, 1)),
          dob = Math.sin(Math.PI * a);
        var q = PS.depie(T, {});
        q.cadera = [0, 1.0 - 0.3 * dob, -0.1 * dob];
        q.tronco = [40 * dob, 0, 0];
        q.manoI = E3.lerp3([-0.34, 0.86, 0.1], [-0.34, 0.18, 0.18], dob);
        q.manoD = E3.lerp3([0.34, 0.86, 0.1], [0.34, 0.18, 0.18], dob);
        return {
          fig: {
            quien: 'tor',
            pose: aMundo(7, q),
            ropa: {
              camiseta: 'negro',
              short: 'negro'
            },
            cara: cara,
            pesas: a < 0.5 ? 'neutro' : null,
            pesaColor: {
              I: 'gris',
              D: 'gris'
            },
            pesaTam: {
              I: 1.25,
              D: 1.25
            }
          },
          objetos: a < 0.5 ? [] : piso
        };
      }
      // se va: camina de costado y sale del cuadro (la camara se queda)
      var pc = PS.caminar(T, [0, 0], [-3.2, -0.6], sale);
      return {
        fig: {
          quien: 'tor',
          pose: aMundo(7, pc),
          ropa: {
            camiseta: 'negro',
            short: 'negro'
          },
          cara: cara,
          encuadre: false
        },
        objetos: piso
      };
    };

    // 8. Tor (el de siempre): sentado mirando el celular (este video); en el bonus levanta la vista y te senala
    TIPO[8] = function (T, b, cam) {
      var uB = b.en(T, 8),
        uD = b.en(T, 9),
        objs = [bancoDe(8)];
      var p = sentado(T),
        miraK = 0,
        cara = {
          boca: 'recta'
        };
      var arriba = T >= b.f(8, 0) ? ease(clamp((uB - TM.arriba) / 0.12, 0, 1)) : 0;
      var parado = T >= b.f(9, 0) ? ease(clamp(uD / 0.22, 0, 1)) : 0;
      if (arriba > 0) {
        p.cabeza = [-28 * (1 - arriba), 0, 0];
        miraK = arriba;
        p.manoI = E3.lerp3(p.manoI, [-0.1, 1.2, 0.66], arriba);
        p.codoI = E3.lerp3(p.codoI, [0.3, -1, 0], arriba);
      }
      if (parado > 0) {
        var pd = PS.depie(T, {});
        var cl = cam ? {
          az: cam.az - mira8()
        } : null;
        var ks = clamp((uD - 0.42) / 0.16, 0, 1) * (1 - clamp((uD - 0.86) / 0.12, 0, 1));
        if (cl) PS.senalar(pd, cl, ks, -1);
        p = PS.mezclar(p, pd, parado);
        miraK = 1;
      }
      if (o.pulido && T < b.f(1, 0) && cam) {
        var ap = ease(clamp((b.en(T, 0) - TM.tu) / 0.1, 0, 1));
        if (ap > 0) {
          // sentado: la mano izquierda hacia la camara a la altura del pecho (PS.senalar apunta de pie)
          var az8 = (cam.az - mira8() - 30) * Math.PI / 180,
            eA = ease(ap); // un poco al costado del lente: el brazo se lee
          p.cabeza = [-28 * (1 - ap), 0, 0];
          miraK = ap;
          cara = null;
          p.manoI = E3.lerp3(p.manoI, [p.cadera[0] - 0.14 + Math.sin(az8) * 0.6, 1.04, Math.cos(az8) * 0.6], eA);
          p.codoI = E3.lerp3(p.codoI, [0.3, -1, 0], eA);
        }
      }
      if (T >= b.f(8, 0)) cara = null; // habla con la voz
      if (parado < 0.5) objs.push(arriba > 0.3 ? celular(8, [0.06, 0.95, 0.32], -55) : celular(8, [0, 0.99, 0.33], -55));
      return {
        fig: {
          quien: 'tor',
          pose: aMundo(8, p),
          cara: cara
        },
        objetos: objs,
        mira: miraK
      };
    };
    function mira8() {
      return mira(8);
    }

    /* ---- las etiquetas de cada tipo (arriba) y su numero grande ---- */
    var NOMBRE = {
      1: '1 · EL FOTÓGRAFO',
      2: '2 · EL QUE DESCANSA',
      3: '3 · EL QUE GRITA',
      4: '4 · EL EXPERTO',
      5: '5 · EL DE ENERO',
      6: '6 · EL DEL CONCIERTO',
      7: '7 · EL QUE SÍ ENTRENA',
      8: 'BONUS · EL DE ENTRE SERIES'
    };
    // window.CAPAS_FUERA: las etiquetas y los numeros grandes los dibuja otro (pruebas/remotion-7-tipos, pruebas/hyperframes-7-tipos)
    function Etiq(T, b, j, text) {
      if (global.CAPAS_FUERA) return null;
      var op = 1 - b.k(T, [j, 0.93], [j, 1]);
      return /*#__PURE__*/React.createElement("div", {
        key: 'et' + j,
        style: {
          position: 'absolute',
          inset: 0,
          opacity: op
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: text,
        y: 262,
        s: 0.92,
        cuando: b.f(j, 0.03),
        tono: "amarillo"
      }));
    }
    function Grande(T, b, j, text, color, desde, hasta, px) {
      if (global.CAPAS_FUERA) return null;
      return /*#__PURE__*/React.createElement(PS.Grande, {
        key: 'g' + j + text,
        T: T,
        cuando: b.f(j, desde),
        hasta: b.f(j, hasta),
        text: text,
        color: color,
        y: o.pulido ? 455 : 470,
        px: (px || 116) * (o.pulido ? 0.62 : 1)
      });
    }
    var LINEAS = [{
      vo: 'En todos los gimnasios hay siete tipos de personas, y tú seguramente eres alguno de ellos.',
      nombre: 'Gancho'
    }, {
      vo: 'Uno, el fotógrafo. Entrena más el pulgar que el pecho, hace 40 fotos, sube una y se va del gimnasio.',
      nombre: 'Fotógrafo'
    }, {
      vo: o.pulido ? 'Dos, el que descansa. Hace una serie, abre el celular y veinte minutos después sigue sentado en la máquina.' : 'Dos, el que descansa. Hace una serie, abre el celular y veinte minutos después sigue sentado en la máquina con el celular.',
      nombre: 'Descansa'
    }, {
      vo: '3. El que grita. Levanta apenas 5 kilos y suena como si estuviera empujando un carro.',
      nombre: 'Grita'
    }, {
      vo: '4. El experto. Te corrige la técnica sin que se lo pidas, y él no ha hecho una sentadilla buena en su vida.',
      nombre: 'Experto'
    }, {
      vo: 'Cinco, el de enero. Llega el primero de enero con ropa nueva y mucha motivación. En febrero ya nadie lo volvió a ver.',
      nombre: 'Enero'
    }, {
      vo: '6. El del concierto, con los audífonos puestos, cantando, bailando, y la serie la deja para después.',
      nombre: 'Concierto'
    }, {
      vo: o.pulido ? 'Y siete, el que sí entrena. No habla, no graba, no baila, hace su rutina y se va. Nadie sabe su nombre.' : 'Y siete, el que sí entrena. No habla, no graba, no baila, hace su rutina y se va. Caballero: hace lo suyo y se retira. Nadie sabe su nombre.',
      nombre: 'Entrena'
    }, {
      vo: 'Y el bonus: aquella persona que está viendo este video entre series. Sí, te estoy hablando a ti.',
      nombre: 'Bonus'
    }, {
      vo: '¿Con cuál de las 7 personas te identificas más? Te leo en los comentarios.',
      nombre: 'Debate'
    }];
    // cada linea arma su estacion como figura principal (la que encuadra la camara)
    LINEAS.forEach(function (l, j) {
      l.gesto = j === 9 ? undefined : 'explica';
      l.vista = function (T, u, r, c) {
        var k = o.pulido && j === 0 ? TOMAS[tomaEn(T, c.b)].k : EST[j],
          t = TIPO[k](T, c.b, c.cam) || {};
        var mirando = c.cam ? c.cam.az - 180 : fi(k);
        // en la vuelta del gancho la estacion principal puede quedar detras de la camara: ahi no se dibuja
        if (!o.pulido && Math.abs(envolver(fi(k) - mirando)) > 80) t = {};
        r.absoluta = true;
        if (t.fig) {
          r.pose = t.fig.pose;
          r.musc = t.fig.musc || null;
          if (t.fig.cara) r.cara = t.fig.cara;
          r.pesas = t.fig.pesas || null;
          r.pesaColor = t.fig.pesaColor;
          r.fig = {
            quien: t.fig.quien,
            ropa: t.fig.ropa,
            pesaTam: t.fig.pesaTam,
            audifonos: t.fig.audifonos,
            encuadre: t.fig.encuadre,
            oculto: false
          };
        } else {
          // el que ya no esta (el de enero despues de la nube, el que se fue): la figura principal queda escondida
          r.pose = aMundo(k, PS.depie(T, {}));
          r.fig = {
            oculto: true
          };
        }
        r.mira = t.mira || 0;
        r.figuras = r.figuras.concat(t.extra || []);
        r.objetos = r.objetos.concat(t.objetos || []);
        // los vecinos que entran en cuadro (y en el gancho, todos)
        for (var q = 1; q <= 8; q++) {
          if (q === k || Math.abs(envolver(fi(q) - mirando)) > (o.pulido ? 20 : 80)) continue;
          var ov = TIPO[q](T, c.b, c.cam);
          if (!ov) continue;
          if (ov.fig) r.figuras.push(Object.assign({}, ov.fig, {
            encuadre: false
          }));
          r.figuras = r.figuras.concat(ov.extra || []);
          r.objetos = r.objetos.concat(ov.objetos || []);
        }
        if (t.extra && t.extra.length) {
          var ex0 = t.extra[0].pose;
          r.encuadreExtra = [[ex0.cadera[0], ex0.cadera[1] + 0.85, ex0.cadera[2], 0.18], [ex0.pieD[0], 0.05, ex0.pieD[2], 0.12]];
        }
      };
    });
    // lo que se dibuja encima en cada linea
    LINEAS[1].encima = function (T, u, pr, b) {
      var fr = T / 0.55 % 1,
        flash = u > 0.08 && u < 0.78 ? Math.max(0, 1 - fr / 0.22) * 0.55 : 0;
      var n = Math.min(40, Math.max(1, Math.floor(40 * Math.pow(clamp((u - 0.12) / (TM.sube - 0.19), 0, 1), 1.5))));
      return [Etiq(T, b, 1, NOMBRE[1]), u < TM.sube ? Grande(T, b, 1, n + ' FOTOS', 'amarillo', 0.12, TM.sube) : Grande(T, b, 1, 'SUBE 1', 'verde', TM.sube, 0.98), flash > 0.01 ? /*#__PURE__*/React.createElement("div", {
        key: "flash",
        style: {
          position: 'absolute',
          inset: 0,
          background: '#ffffff',
          opacity: flash
        }
      }) : null];
    };
    LINEAS[2].encima = function (T, u, pr, b) {
      var m = Math.min(20, 1 + Math.floor(19 * clamp((u - 0.2) / (TM.min - 0.2), 0, 1)));
      return [Etiq(T, b, 2, NOMBRE[2]), Grande(T, b, 2, m + ' MIN', m >= 20 ? 'rojo' : 'amarillo', 0.2, 0.98)];
    };
    LINEAS[3].encima = function (T, u, pr, b) {
      return [Etiq(T, b, 3, NOMBRE[3]), Grande(T, b, 3, '5 KG', 'amarillo', 0.3, 0.98, 150)];
    };
    LINEAS[3].lienzo = function (T, u, pr) {
      return /*#__PURE__*/React.createElement(V.Ondas, {
        T: T,
        c: pr('cabeza'),
        v: 0.5 + 0.5 * Math.sin(T * 5),
        r: 90
      });
    };
    LINEAS[4].encima = function (T, u, pr, b) {
      return [Etiq(T, b, 4, NOMBRE[4]), u < TM.sentadillas ? Grande(T, b, 4, 'CONSEJO GRATIS', 'amarillo', 0.18, TM.sentadillas, 80) : Grande(T, b, 4, '0 SENTADILLAS', 'rojo', TM.sentadillas, 0.98, 80)];
    };
    LINEAS[5].encima = function (T, u, pr, b) {
      return [Etiq(T, b, 5, NOMBRE[5]), u < TM.nube ? Grande(T, b, 5, '1 DE ENERO', 'amarillo', 0.18, TM.nube, 100) : Grande(T, b, 5, 'FEBRERO', 'rojo', TM.nube + 0.02, 0.98, 120)];
    };
    LINEAS[5].lienzo = function (T, u, pr, b) {
      return /*#__PURE__*/React.createElement(V.Polvo, {
        T: T,
        cuando: b.f(5, TM.nube),
        c: pr(punto(5, [0, 1.1, 0])),
        n: 50,
        fuerza: 520
      });
    };
    LINEAS[6].encima = function (T, u, pr, b) {
      return [Etiq(T, b, 6, NOMBRE[6]), Grande(T, b, 6, '0 SERIES', 'rojo', TM.series, 0.98, 120)];
    };
    LINEAS[6].lienzo = function (T, u, pr) {
      return /*#__PURE__*/React.createElement(Notas, {
        T: T,
        c: pr('cabeza')
      });
    };
    LINEAS[7].encima = function (T, u, pr, b) {
      return [Etiq(T, b, 7, NOMBRE[7]), Grande(T, b, 7, '¿NOMBRE?', 'gris', TM.nombre, 0.9, 120)];
    };
    LINEAS[8].encima = function (T, u, pr, b) {
      return [Etiq(T, b, 8, NOMBRE[8]), Grande(T, b, 8, 'SÍ, TÚ', 'amarillo', TM.situ, 0.98, 130)];
    };
    LINEAS[9].encima = function (T, u, pr, b) {
      return [Grande(T, b, 9, '¿CUÁL ERES?', 'amarillo', 0.12, 0.98, 104)];
    };

    /* ---- la camara: en el gancho da la vuelta entera desde el medio; despues va de estacion en estacion ---- */
    function llave(k, extra) {
      var q = centro(k);
      return Object.assign({
        az: mira(k),
        el: 6,
        dist: 4.6,
        y: 1.05,
        dx: q[0],
        dz: q[1]
      }, extra || {});
    }
    var CAM = [];
    for (var s = 0; s < 8; s++) {
      var kk = s + 1; // 1, 2, ..., 8 (el az baja): la vuelta pasa por todos y vuelve al fotografo
      CAM.push([[0, s / 8 * 0.96], llave(kk, {
        az: mira(1) + 360 - s * 45,
        dist: 7.2,
        y: 1.0,
        el: 5
      })]);
    }
    var OFF = {
      1: -14,
      2: 12,
      3: -10,
      4: 16,
      5: -6,
      6: 10,
      7: -8
    }; // el fotografo y el que si entrena: el neon de la pared queda fuera del numero grande
    for (var j2 = 1; j2 <= 7; j2++) {
      var alto = j2 === 1 || j2 === 7 ? {
        el: 17
      } : {}; // el fotografo y el que si entrena: la camara mas alta deja el neon de la pared arriba del numero grande
      CAM.push([[j2, 0.1], llave(j2, Object.assign({
        az: mira(j2) + OFF[j2]
      }, alto))]);
      CAM.push([[j2, 0.88], llave(j2, Object.assign({
        az: mira(j2) + OFF[j2] * 0.4,
        dist: 4.3
      }, alto))]);
    }
    CAM.push([[8, 0.12], llave(8, {
      az: mira(8) - 10,
      dist: 4.1,
      y: 0.92
    })]);
    CAM.push([[8, 0.9], llave(8, {
      az: mira(8) - 2,
      dist: 3.5,
      y: 0.98
    })]);
    CAM.push([[9, 0.3], llave(8, {
      az: mira(8) + 4,
      dist: 3.9,
      y: 1.3
    })]);
    CAM.push([[9, 1], llave(8, {
      az: mira(8),
      dist: 3.6,
      y: 1.36
    })]);
    var ZONA_P = {
      cuerpo: [70, 495, 1010, 1840],
      medio: [-40, 495, 1120, 2450]
    };
    global.PT.concepto(Object.assign({
      id: 'siete-tipos',
      titulo: '7 tipos en el gimnasio',
      escenario: 'gym',
      rotulo: '7 TIPOS DE *PERSONAS*',
      claves: {
        siete: 'amarillo',
        cuarenta: 'amarillo',
        veinte: 'amarillo',
        cinco: 'amarillo',
        febrero: 'rojo',
        bonus: 'amarillo',
        ti: 'amarillo',
        identificas: 'amarillo',
        comentarios: 'amarillo'
      },
      lineas: LINEAS,
      camara: CAM,
      libre: [[[0, 0], [1, 0.04]]],
      zona: function (T, b) {
        return b.entre(T, [1, 0], [9, 0]) ? [70, 500, 1010, 1330] : b.entre(T, [9, 0], [10, 0]) ? [70, 580, 1010, 1380] : null;
      },
      golpes: [[3, 0.3], [3, 0.55], [3, 0.8]],
      accion: {
        dur: 4.2,
        pregunta: '¿CUÁL ERES TÚ?',
        vo: ''
      }
    }, o.pulido ? {
      id: o.id,
      titulo: o.titulo,
      voz: o.voz,
      // una camara quieta por toma (el empuje lento y el golpe de zoom del corte los pone PS.video)
      camara: function (T, b) {
        return Object.assign({}, TOMAS[tomaEn(T, b)].cam);
      },
      cortes: TOMAS.slice(1).map(function (q) {
        return q.en;
      }),
      empujeToma: 0.05,
      golpeZoom: 0.07,
      libre: [],
      suave: false,
      zona: function (T, b) {
        return ZONA_P[TOMAS[tomaEn(T, b)].zona || 'cuerpo'];
      }
    } : {}));
  }
  global.SIETE_TIPOS = {
    armar: armar,
    mira: mira,
    llave: function (k, extra) {
      var q = centro(k);
      return Object.assign({
        az: mira(k),
        el: 6,
        dist: 4.6,
        y: 1.05,
        dx: q[0],
        dz: q[1]
      }, extra || {});
    }
  };
  armar({});
})(window);
