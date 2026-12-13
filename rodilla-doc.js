/* GENERADO por compilar.js desde rodilla-doc.jsx — no editar a mano. */
/* ============================================================
   TOR x DR. EMMANUEL — ¿Te tronó la rodilla? (el ligamento cruzado anterior)
   Colaboración con un médico general (experiencia en trauma deportivo y urgencias). Plano secuencia
   (PS) con dos personajes y dos voces, en la cancha del parque.

   El gancho arranca con la acción: Tor viene con el balón, frena para driblar,
   ¡pop!, y cae agarrándose la rodilla (la voz llega después: `antes`). El doctor
   entra pidiendo el VAR: la jugada se rebobina y se repite en cámara lenta (el
   pie clavado, la rodilla hacia adentro y el giro), con la cámara girando
   alrededor de la jugada congelada. Después: el ligamento que se rompe, por qué
   pasa sin que nadie te toque, cómo sospecharlo, qué hacer en ese momento y
   cómo prevenirlo (Tor de la próxima temporada saltando y cayendo bien).

   Evidencia (cada dato con su estudio):
   - Koga H y col. Mechanisms for noncontact anterior cruciate ligament injuries:
     knee joint kinematics in 10 injury situations from female team handball and
     basketball. Am J Sports Med. 2010;38(11):2218-25 (valgo y rotación en ~40 ms).
   - Boden BP, Dean GS, Feagin JA, Garrett WE. Mechanisms of anterior cruciate
     ligament injury. Orthopedics. 2000;23(6):573-8 (100 rodillas: 72 % sin contacto).
   - Cimino F, Volk BS, Setter D. Anterior cruciate ligament injury: diagnosis,
     management, and prevention. Am Fam Physician. 2010;82(8):917-22 (el pop, la
     hinchazón rápida y la rodilla que falla; con hemartrosis, 77 % tenía el cruzado roto).
     La hinchazón rápida es sangre dentro de la rodilla: ~80 % se hincha en las
     primeras ~3 horas (GPnotebook, desgarro del LCA).
   - Mayo Clinic, lesión del LCA (diagnóstico y tratamiento): hielo, compresión,
     elevación, descargar el peso (muletas) y la resonancia para confirmarlo.
   - Webster KE, Hewett TE. Meta-analysis of meta-analyses of anterior cruciate
     ligament injury reduction training programs. J Orthop Res. 2018;36(10):2696-708
     (saltos, aterrizaje y fuerza: ~50 % menos roturas).
   - Maniar N y col. Muscle force contributions to anterior cruciate ligament loading.
     Sports Med. 2022;52(8):1737-50 (los isquios y el glúteo medio descargan el cruzado).

   Voces: las reales de Víctor (Tor) y del Dr. Emmanuel, grabadas por separado y
   sincronizadas (sincronizar.py + dialogo.py). El doctor reescribió sus líneas: el `vo`
   de cada escena es lo que dice cada uno, palabra por palabra (los subtítulos son literales).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var M = global.M,
    V = global.V,
    E3 = global.E3,
    PS = global.PS,
    P = global.P,
    TOR3D = global.TOR3D,
    A = global.REELS.ayudas;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C,
    FUENTE = "'Barlow Semi Condensed', sans-serif";
  var X0 = -0.2,
    Z0 = 0; // donde se tuerce la rodilla (y donde queda sentado)
  var XD = 1.0,
    ZD = 0.3; // donde se planta el doctor
  var XC = -1.55,
    ZC = -0.35; // Tor de la proxima temporada (el clon que salta)
  var ZONA_GANCHO = [70, 450, 1010, 1330],
    ZONA_TARJETA = [70, 720, 1010, 1340],
    ZONA_BAJA = [70, 830, 1010, 1340];
  var ESCENAS = [{
    nombre: 'Gancho',
    habla: 'tor',
    dur: 6.0,
    antes: 1.25,
    vo: '¡Ay! ¡Mi rodilla! ¡Ay! Creo que sonó como un pop.'
  }, {
    nombre: 'VAR',
    habla: 'emmanuel',
    dur: 2.9,
    vo: '¡Quieto! Antes de pararte, revisemos el VAR.'
  }, {
    nombre: 'Cámara lenta',
    habla: 'emmanuel',
    dur: 6.2,
    vo: 'Mira: frenas de golpe para cambiar de dirección. El pie se queda clavado y la rodilla colapsa hacia adentro mientras el fémur gira.'
  }, {
    nombre: 'El ligamento',
    habla: 'emmanuel',
    dur: 3.6,
    vo: 'Ese combo de tensión rompe el cruzado anterior en cuarenta milisegundos.'
  }, {
    nombre: 'Nadie me tocó',
    habla: 'tor',
    dur: 3.0,
    vo: '¿Pero cómo así? Si nadie me tocó.'
  }, {
    nombre: 'Sin contacto',
    habla: 'emmanuel',
    dur: 3.7,
    vo: 'Justo por eso: siete de cada diez roturas pasan sin que nadie te toque.'
  }, {
    nombre: '¿Cómo sé?',
    habla: 'tor',
    dur: 2.6,
    vo: 'Doc, ¿y cómo sé si me lo rompí?'
  }, {
    nombre: 'Las señales',
    habla: 'emmanuel',
    dur: 13.1,
    vo: 'Si sentiste un pop claro, la rodilla se inflama rápido en las primeras dos a cuatro horas, porque el ligamento sangra por dentro. Y si sientes que se te sale o falla al apoyar, es alerta roja de cruzado. Ojo: aunque el dolor baje un poco, no te confíes.'
  }, {
    nombre: '¿Qué hago?',
    habla: 'tor',
    dur: 1.8,
    vo: '¿Y ahora qué hago?'
  }, {
    nombre: 'Primeros pasos',
    habla: 'emmanuel',
    dur: 9.5,
    vo: 'Sal de la cancha de inmediato. No intentes probar si aguanta. Ponle hielo, pierna en alto, vendaje compresivo y descarga el peso hasta que un médico te evalúe y pide una resonancia.'
  }, {
    nombre: '¿Se evita?',
    habla: 'tor',
    dur: 2.2,
    vo: 'Doc, ¿y cómo se puede evitar esto?'
  }, {
    nombre: 'Prevención',
    habla: 'emmanuel',
    dur: 9.5,
    vo: 'Calienta con saltos y cambios de ritmo. Aprende a aterrizar suave evitando que las rodillas se junten hacia adentro, y fortalece glúteos e isquiotibiales: son el freno natural que protege tu cruzado.'
  }, {
    nombre: 'Debate',
    habla: 'tor',
    dur: 4.3,
    vo: '¿Te ha tronado alguna vez la rodilla? Comenta tu experiencia en los comentarios.'
  }];

  /* ---------------- la jugada (u = segundos de la jugada real) ---------------- */
  var U_PLANTA = 1.0,
    U_GIRO = 1.2,
    U_PISO = 2.1;
  // corre hacia la camara con el balon (z de -1.7 a 0 en un segundo)
  function corriendo(u) {
    return TOR3D.correr(u * 2.4, {
      x: X0,
      z: Z0 - 1.7 + 1.7 * Math.min(u, 1),
      largo: 0.32,
      alto: 0.2
    });
  }
  // el frenazo: el pie izquierdo clavado; k 0..1 la rodilla se va hacia adentro y el cuerpo gira
  function planta(k) {
    var kv = Easing.easeInOutSine(clamp(k, 0, 1));
    return {
      cadera: [X0 - 0.02 + 0.12 * kv, 0.93 - 0.11 * kv, Z0 + 0.08 + 0.05 * kv],
      tronco: [9 + 8 * kv, 34 * kv, 12 * kv],
      cabeza: [-6 + 10 * kv, 16 * kv, 6 * kv],
      pieI: [X0 - 0.17, 0.115, Z0 + 0.36],
      pieD: [X0 + 0.18 + 0.2 * kv, 0.2 + 0.06 * kv, Z0 - 0.24 + 0.14 * kv],
      rodillaI: E3.lerp3([0, 0, 1], [-1.15, -0.05, 0.4], kv),
      rodillaD: [0.1, 0, 1],
      pies: [0, 24],
      manoI: [X0 - 0.46, 1.08 + 0.1 * kv, Z0 + 0.02],
      manoD: [X0 + 0.42 + 0.12 * kv, 1.18 + 0.08 * kv, Z0 + 0.28],
      codoI: [0.6, -0.4, -0.4],
      codoD: [0.6, -0.4, -0.4]
    };
  }
  // en el piso, agarrandose la rodilla izquierda (se mece del dolor)
  function sentado(T, mece) {
    var w = Math.sin(T * 2.6) * (mece == null ? 1 : mece);
    return {
      cadera: [X0 + 0.05, 0.16, Z0 + 0.02],
      tronco: [-4 + 6 * w, 14, 2 * w],
      cabeza: [12 + 4 * w, 8, 0],
      hombros: {
        sube: 0.25
      },
      pieI: [X0 - 0.15, 0.11, Z0 + 0.5],
      rodillaI: [0, 1, 0.35],
      pieD: [X0 + 0.34, 0.11, Z0 + 0.84],
      rodillaD: [0.3, 1, 0.1],
      manoI: [X0 - 0.3, 0.44 + 0.02 * w, Z0 + 0.36],
      manoD: [X0 + 0.02, 0.48 + 0.02 * w, Z0 + 0.42],
      codoI: [0.7, 0, -0.5],
      codoD: [0.7, 0, -0.5]
    };
  }
  function jugada(u, T) {
    if (u < 0.9) return corriendo(u);
    if (u < U_PLANTA) return PS.mezclar(corriendo(u), planta(0), Easing.easeInOutSine((u - 0.9) / 0.1));
    if (u < U_GIRO) return planta((u - U_PLANTA) / (U_GIRO - U_PLANTA));
    if (u < U_PISO) {
      var k = (u - U_GIRO) / (U_PISO - U_GIRO),
        c = k < 0.75 ? Easing.easeInQuad(k / 0.75) * 0.97 : 0.97 + 0.03 * Math.sin(Math.PI * (k - 0.75) / 0.25 * 0.5);
      return PS.mezclar(planta(1), sentado(T, 0), clamp(c, 0, 1));
    }
    return sentado(T, clamp((u - U_PISO) / 0.6, 0, 1));
  }
  // el balon: delante de los pies mientras corre; despues del frenazo sigue rodando solo
  function balon(u) {
    var r = 0.11;
    if (u < U_PLANTA) {
      var z = Z0 - 1.7 + 1.7 * u + 0.5 + 0.05 * Math.sin(u * 2.4 * Math.PI * 2);
      return {
        p: [X0 + 0.04, r, z],
        giro: 0,
        inclina: z / r * 57.3
      };
    }
    var d = 1.9 * (1 - Math.exp(-(u - U_PLANTA) * 1.3)),
      dir = [0.55, 0.84];
    var z0 = Z0 + 0.5 + 0.05 * Math.sin(2.4 * Math.PI * 2);
    return {
      p: [X0 + 0.04 + dir[0] * d, r, z0 + dir[1] * d],
      giro: 33,
      inclina: (z0 + d) / r * 57.3
    };
  }

  /* ---------------- el tiempo de la jugada en el video (el VAR la rebobina y la repite lenta) ---------------- */
  // escena 2: la camara lenta, con las palabras: frenas de golpe (~10 %), clavado (~45 %), colapsa hacia adentro (~65-78 %), gira (~90 %)
  var LENTA = [[0, 0.74], [0.3, 0.95], [0.45, 1.0], [0.6, 1.03], [0.8, 1.12], [0.95, U_GIRO], [1, U_GIRO]];
  function lerpTabla(tab, x) {
    if (x <= tab[0][0]) return tab[0][1];
    for (var i = 1; i < tab.length; i++) if (x <= tab[i][0]) {
      var a = tab[i - 1],
        c = tab[i];
      return a[1] + (c[1] - a[1]) * Easing.easeInOutSine((x - a[0]) / (c[0] - a[0]));
    }
    return tab[tab.length - 1][1];
  }
  function tiempoJugada(T, b) {
    if (T < b.f(1, 0.42)) return T; // en vivo
    var enVivo = b.f(1, 0.42),
      rebobina = b.k(T, [1, 0.42], [1, 0.78], Easing.easeInOutCubic);
    if (T < b.f(2, 0)) return enVivo + (0.78 - enVivo) * rebobina; // rebobina hasta antes del frenazo
    if (T < b.f(4, 0)) return lerpTabla(LENTA, b.k(T, [2, 0.02], [2, 1])); // camara lenta y congelada
    var adelanta = b.k(T, [4, 0], [4, 0.22], Easing.easeInOutCubic); // vuelve al vivo
    return T < b.f(4, 0.22) ? U_GIRO + (U_PISO + 0.6 - U_GIRO) * adelanta : U_PISO + 0.6 + (T - b.f(4, 0.22));
  }
  function enRepeticion(T, b) {
    return b.entre(T, [1, 0.42], [4, 0.22]);
  }

  // la escena en que habla cada uno (para los gestos)
  function habla(b, T, quien) {
    for (var i = 0; i < ESCENAS.length; i++) if (ESCENAS[i].habla === quien && b.entre(T, [i, 0], [i, 1])) return b.k(T, [i, 0.03], [i, 0.28], Easing.easeInOutSine) * (1 - b.k(T, [i, 0.8], [i, 1], Easing.easeInOutSine));
    return 0;
  }

  /* ---------------- piezas 2D ---------------- */
  // la rodilla de frente: femur, tibia, los dos cruzados; el anterior (amarillo) se rompe con rompe 0..1
  function Rodilla(props) {
    var T = props.T,
      rompe = clamp(props.rompe, 0, 1),
      x = props.x,
      y = props.y,
      s = props.s || 1;
    var sep = 26 * rompe,
      vib = rompe > 0 && rompe < 1 ? M.vibra(T, 40, 3) : 0;
    var lig = rompe > 0 ? C.RED : C.YEL;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (x + vib) + ' ' + y + ') scale(' + s + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: "M -52 -170 L -50 -70 Q -110 -60 -112 -12 Q -110 22 -70 24 Q -40 24 -24 6 L 24 6 Q 40 24 70 24 Q 110 22 112 -12 Q 110 -60 50 -70 L 52 -170 Z",
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 9,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -104 60 Q -106 44 -86 42 L 86 42 Q 106 44 104 60 L 96 84 Q 60 96 46 118 L 44 210 L -44 210 L -46 118 Q -60 96 -96 84 Z",
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 9,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -30 0 L 22 50",
      stroke: C.GRY,
      strokeWidth: 16,
      strokeLinecap: "round"
    }), rompe <= 0 ? /*#__PURE__*/React.createElement("path", {
      d: "M 34 -2 L -20 50",
      stroke: C.INK,
      strokeWidth: 24,
      strokeLinecap: "round"
    }) : null, rompe <= 0 ? /*#__PURE__*/React.createElement("path", {
      d: "M 34 -2 L -20 50",
      stroke: lig,
      strokeWidth: 14,
      strokeLinecap: "round"
    }) : null, rompe > 0 ? /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: 'M 34 -2 L ' + (14 + sep * 0.2) + ' ' + (16 - sep * 0.5) + ' L 18 ' + (22 - sep * 0.5) + ' L ' + (8 + sep * 0.2) + ' ' + (22 - sep * 0.5),
      stroke: C.INK,
      strokeWidth: 22,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none"
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M 34 -2 L ' + (14 + sep * 0.2) + ' ' + (16 - sep * 0.5) + ' L 18 ' + (22 - sep * 0.5) + ' L ' + (8 + sep * 0.2) + ' ' + (22 - sep * 0.5),
      stroke: lig,
      strokeWidth: 12,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none"
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M -20 50 L ' + (2 - sep * 0.2) + ' ' + (30 + sep * 0.5) + ' L -2 ' + (26 + sep * 0.5) + ' L ' + (8 - sep * 0.2) + ' ' + (24 + sep * 0.5),
      stroke: C.INK,
      strokeWidth: 22,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none"
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M -20 50 L ' + (2 - sep * 0.2) + ' ' + (30 + sep * 0.5) + ' L -2 ' + (26 + sep * 0.5) + ' L ' + (8 - sep * 0.2) + ' ' + (24 + sep * 0.5),
      stroke: lig,
      strokeWidth: 12,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none"
    })) : null, rompe > 0 && rompe < 1 ? /*#__PURE__*/React.createElement("g", {
      opacity: 1 - rompe,
      transform: 'translate(8 24) scale(' + (0.6 + rompe) + ')'
    }, [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
      var a = i * Math.PI / 4;
      return /*#__PURE__*/React.createElement("path", {
        key: i,
        d: 'M ' + Math.cos(a) * 30 + ' ' + Math.sin(a) * 30 + ' L ' + Math.cos(a) * 58 + ' ' + Math.sin(a) * 58,
        stroke: C.RED,
        strokeWidth: 8,
        strokeLinecap: "round"
      });
    })) : null);
  }
  // el cronometro de los 40 ms
  function Crono(props) {
    var T = props.T,
      ms = Math.round(clamp(props.p, 0, 1) * 40),
      x = props.x,
      y = props.y;
    var a = clamp(props.p, 0, 1) * Math.PI * 2 * 0.4 - Math.PI / 2;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + x + ' ' + (y + M.life(T, 2.6, 3)) + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: -14,
      y: -118,
      width: 28,
      height: 22,
      rx: 6,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: 0,
      r: 92,
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 9
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M 0 0 L 0 -92 A 92 92 0 0 1 ' + (Math.cos(a) * 92).toFixed(1) + ' ' + (Math.sin(a) * 92).toFixed(1) + ' Z',
      fill: C.YEL,
      opacity: props.p > 0 ? 1 : 0
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: 0,
      r: 92,
      fill: "none",
      stroke: C.INK,
      strokeWidth: 9
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 22,
      textAnchor: "middle",
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 60,
      fill: C.INK
    }, ms), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 66,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 34,
      fill: C.INK
    }, "MS"));
  }
  // una persona chiquita (los 7 de cada 10)
  function Persona(props) {
    var col = props.on ? C.RED : C.GRY;
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ') scale(' + props.s + ')'
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: -34,
      r: 18,
      fill: col,
      stroke: C.INK,
      strokeWidth: 6
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -26 30 Q -26 -8 0 -8 Q 26 -8 26 30 Z",
      fill: col,
      stroke: C.INK,
      strokeWidth: 6,
      strokeLinejoin: "round"
    }));
  }
  // una fila con su icono: el pop, la hinchazon, la rodilla que se va
  function Senal(props) {
    var T = props.T,
      e = M.pop(T, props.cuando, 0.4);
    if (e.opacity < 0.01) return null;
    var ic = null;
    if (props.tipo === 'pop') ic = /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("polygon", {
      points: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) {
        var a = i * Math.PI / 7,
          r = i % 2 ? 18 : 36;
        return (Math.cos(a) * r).toFixed(1) + ',' + (Math.sin(a) * r).toFixed(1);
      }).join(' '),
      fill: C.RED,
      stroke: C.INK,
      strokeWidth: 6,
      strokeLinejoin: "round"
    }));
    if (props.tipo === 'hincha') {
      var hs = 1 + 0.18 * Math.max(0, Math.sin(T * 3));
      ic = /*#__PURE__*/React.createElement("ellipse", {
        cx: 0,
        cy: 0,
        rx: 24 * hs,
        ry: 28 * hs,
        fill: C.RED,
        stroke: C.INK,
        strokeWidth: 6
      });
    }
    if (props.tipo === 'ojo') ic = /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M 0 -26 L 0 6",
      stroke: C.RED,
      strokeWidth: 12,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: 24,
      r: 7,
      fill: C.RED
    }));
    if (props.tipo === 'falla') ic = /*#__PURE__*/React.createElement("path", {
      d: 'M -30 -34 L -6 -6 L -26 10 L 4 34',
      transform: 'rotate(' + (8 * Math.sin(T * 9)).toFixed(1) + ')',
      fill: "none",
      stroke: C.RED,
      strokeWidth: 12,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    });
    return /*#__PURE__*/React.createElement("g", {
      opacity: e.opacity,
      transform: 'translate(' + props.x + ' ' + props.y + ')'
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(46 0) scale(' + e.scale.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: 0,
      r: 46,
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 6
    }), ic), /*#__PURE__*/React.createElement("text", {
      x: 118,
      y: 16,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: props.px || 48,
      fill: props.tipo === 'ojo' ? C.RED : C.INK
    }, props.text), props.sub ? function () {
      var e2 = M.pop(T, props.cuandoSub, 0.4);
      return /*#__PURE__*/React.createElement("text", {
        x: 118,
        y: 56,
        opacity: e2.opacity,
        fontFamily: FUENTE,
        fontWeight: 700,
        fontSize: 30,
        fill: "#5a534b"
      }, props.sub);
    }() : null);
  }
  // una fila con su visto o su X (lo que se hace y lo que no)
  function Paso(props) {
    var T = props.T,
      e = M.pop(T, props.cuando, 0.4);
    if (e.opacity < 0.01) return null;
    var bien = props.bien,
      col = bien ? C.GRN : C.RED;
    A.sonido(bien ? 'bien' : 'error', props.cuando);
    return /*#__PURE__*/React.createElement("g", {
      opacity: e.opacity,
      transform: 'translate(' + props.x + ' ' + props.y + ')'
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'translate(40 0) scale(' + e.scale.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: 0,
      r: 38,
      fill: col,
      stroke: C.INK,
      strokeWidth: 6
    }), bien ? /*#__PURE__*/React.createElement("path", {
      d: "M -17 1 L -5 14 L 19 -13",
      fill: "none",
      stroke: "#ffffff",
      strokeWidth: 9,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }) : /*#__PURE__*/React.createElement("path", {
      d: "M -14 -14 L 14 14 M 14 -14 L -14 14",
      stroke: "#ffffff",
      strokeWidth: 9,
      strokeLinecap: "round"
    })), /*#__PURE__*/React.createElement("text", {
      x: 104,
      y: 17,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 50,
      fill: bien ? C.INK : C.RED,
      textDecoration: bien ? 'none' : 'line-through'
    }, props.text));
  }
  // el estudio al pie de una tarjeta (el dato siempre con su estudio, sin tapar a nadie)
  function Fuente(props) {
    var e = M.pop(props.T, props.cuando, 0.4);
    if (e.opacity < 0.01) return null;
    return /*#__PURE__*/React.createElement("g", {
      opacity: e.opacity,
      transform: 'translate(0 ' + props.y + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: 'M 30 -28 L ' + (props.w - 30) + ' -28',
      stroke: C.GRY,
      strokeWidth: 4,
      strokeDasharray: "2 12",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 22,
      text: props.etiqueta || 'ESTUDIO',
      px: 24
    }), /*#__PURE__*/React.createElement("text", {
      x: props.etiqueta ? 154 : 164,
      y: 30,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 31,
      fill: C.INK
    }, props.autor, /*#__PURE__*/React.createElement("tspan", {
      fontWeight: 600,
      fill: "#5a534b"
    }, '  ·  ' + props.detalle)));
  }
  // el marco del VAR: esquinas, la pastilla y la franja de "REVISION"
  function MarcoVAR(props) {
    var T = props.T,
      k = props.k;
    if (k <= 0.01) return null;
    var g = 1 - k,
      L = 120,
      m = 46 + 40 * g,
      parp = Math.sin(T * 6) > 0 ? 1 : 0.35;
    var esq = function (x, y, sx, sy, key) {
      return /*#__PURE__*/React.createElement("path", {
        key: key,
        d: 'M ' + x + ' ' + (y + sy * L) + ' L ' + x + ' ' + y + ' L ' + (x + sx * L) + ' ' + y,
        fill: "none",
        stroke: "#ffffff",
        strokeWidth: 12,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      });
    };
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        pointerEvents: 'none'
      }
    }, /*#__PURE__*/React.createElement("g", {
      opacity: k
    }, /*#__PURE__*/React.createElement("rect", {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      fill: C.INK,
      opacity: 0.12
    }), esq(m, 250 + m, 1, 1, 'a'), esq(1080 - m, 250 + m, -1, 1, 'b'), esq(m, 1560 - m, 1, -1, 'c'), esq(1080 - m, 1560 - m, -1, -1, 'd'), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (1080 - m - 330) + ' ' + (1560 - m - 220) + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: 6,
      y: 6,
      width: 280,
      height: 70,
      rx: 35,
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 5
    }), /*#__PURE__*/React.createElement("rect", {
      x: 0,
      y: 0,
      width: 280,
      height: 70,
      rx: 35,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 38,
      cy: 35,
      r: 13,
      fill: C.RED,
      opacity: parp
    }), /*#__PURE__*/React.createElement("text", {
      x: 62,
      y: 50,
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 40,
      fill: "#ffffff"
    }, "VAR"), /*#__PURE__*/React.createElement("text", {
      x: 164,
      y: 47,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 28,
      fill: C.YEL,
      letterSpacing: 1
    }, props.lenta ? 'x0,1' : 'REPLAY'))));
  }
  // una flecha 2D gruesa de a hasta c (con su punta), para el pie clavado, la rodilla y el giro
  function Flecha2(props) {
    var a = props.a,
      c = props.c,
      p = clamp(props.p, 0, 1);
    if (!a || !c || p <= 0) return null;
    var x = a[0] + (c[0] - a[0]) * p,
      y = a[1] + (c[1] - a[1]) * p,
      ang = Math.atan2(c[1] - a[1], c[0] - a[0]);
    var punta = function (w) {
      return 'M ' + (x + Math.cos(ang) * 8) + ' ' + (y + Math.sin(ang) * 8) + ' L ' + (x + Math.cos(ang + 2.5) * w) + ' ' + (y + Math.sin(ang + 2.5) * w) + ' L ' + (x + Math.cos(ang - 2.5) * w) + ' ' + (y + Math.sin(ang - 2.5) * w) + ' Z';
    };
    var col = props.color || C.RED;
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + a[0] + ' ' + a[1] + ' L ' + x + ' ' + y,
      stroke: C.INK,
      strokeWidth: 26,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M ' + a[0] + ' ' + a[1] + ' L ' + x + ' ' + y,
      stroke: col,
      strokeWidth: 14,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: punta(40),
      fill: col,
      stroke: C.INK,
      strokeWidth: 7,
      strokeLinejoin: "round"
    }));
  }
  // el estallido rojo en la rodilla (el pop)
  function Estallido(props) {
    var c = props.c,
      k = props.k;
    if (!c || k <= 0) return null;
    var pts = [],
      r0 = 26 + 50 * Easing.easeOutBack(clamp(k * 1.6, 0, 1));
    for (var i = 0; i < 16; i++) {
      var a = i / 16 * Math.PI * 2,
        r = i % 2 ? r0 * 0.48 : r0;
      pts.push((c[0] + Math.cos(a) * r).toFixed(1) + ',' + (c[1] + Math.sin(a) * r).toFixed(1));
    }
    return /*#__PURE__*/React.createElement("polygon", {
      points: pts.join(' '),
      fill: C.RED,
      stroke: C.INK,
      strokeWidth: 9,
      strokeLinejoin: "round",
      opacity: clamp(1.4 - k, 0, 1)
    });
  }

  /* ---------------- el video ---------------- */
  PS.video({
    id: 'rodilla-doc',
    titulo: 'Tor x Dr. Emmanuel: ¿te tronó la rodilla? (colaboración)',
    escenas: ESCENAS,
    hablantes: {
      tor: {
        nombre: 'TOR',
        color: 'amarillo'
      },
      emmanuel: {
        nombre: 'DR. EMMANUEL',
        color: 'verde'
      }
    },
    claves: {
      pop: 'rojo',
      var: 'amarillo',
      golpe: 'rojo',
      clavado: 'rojo',
      colapsa: 'rojo',
      adentro: 'rojo',
      gira: 'rojo',
      cruzado: 'amarillo',
      anterior: 'amarillo',
      milisegundos: 'amarillo',
      cuarenta: 'amarillo',
      siete: 'rojo',
      toque: 'rojo',
      inflama: 'rojo',
      sangra: 'rojo',
      sale: 'rojo',
      falla: 'rojo',
      roja: 'rojo',
      confies: 'rojo',
      cancha: 'verde',
      aguanta: 'rojo',
      hielo: 'verde',
      alto: 'verde',
      compresivo: 'verde',
      peso: 'verde',
      medico: 'verde',
      resonancia: 'verde',
      saltos: 'verde',
      ritmo: 'verde',
      suave: 'verde',
      gluteos: 'verde',
      isquiotibiales: 'verde',
      freno: 'verde'
    },
    camara: [[[0, 0], {
      az: 30,
      el: 6,
      dist: 4.6,
      y: 1.0,
      dx: 0
    }], [[0, 0.45], {
      az: 22,
      el: 8,
      dist: 4.2,
      y: 0.95,
      dx: 0
    }], [[0, 0.95], {
      az: 16,
      el: 8,
      dist: 4.6,
      y: 0.9,
      dx: 0.2
    }], [[1, 0.4], {
      az: 8,
      el: 8,
      dist: 5.4,
      y: 1.0,
      dx: 0.35
    }], [[1, 0.9], {
      az: 0,
      el: 10,
      dist: 4.4,
      y: 0.85,
      dx: -0.1
    }], [[2, 0.5], {
      az: -26,
      el: 12,
      dist: 3.7,
      y: 0.72,
      dx: -0.1
    }], [[2, 1], {
      az: -48,
      el: 14,
      dist: 3.7,
      y: 0.7,
      dx: 0
    }], [[3, 0.6], {
      az: -66,
      el: 12,
      dist: 4.0,
      y: 0.75,
      dx: 0
    }], [[3, 1], {
      az: -36,
      el: 10,
      dist: 4.4,
      y: 0.85,
      dx: 0.1
    }], [[4, 0.5], {
      az: 14,
      el: 8,
      dist: 4.8,
      y: 0.9,
      dx: 0.3
    }], [[5, 0.9], {
      az: -10,
      el: 8,
      dist: 5.0,
      y: 0.95,
      dx: 0.3
    }], [[6, 0.8], {
      az: 12,
      el: 6,
      dist: 4.6,
      y: 0.85,
      dx: 0.1
    }], [[7, 0.35], {
      az: 18,
      el: 10,
      dist: 4.8,
      y: 0.85,
      dx: 0.0
    }], [[7, 0.7], {
      az: -6,
      el: 8,
      dist: 5.0,
      y: 0.9,
      dx: 0.2
    }], [[7, 0.95], {
      az: -18,
      el: 8,
      dist: 5.0,
      y: 0.95,
      dx: 0.3
    }], [[8, 0.8], {
      az: 16,
      el: 10,
      dist: 4.4,
      y: 0.8,
      dx: 0.1
    }], [[9, 0.45], {
      az: 22,
      el: 12,
      dist: 4.6,
      y: 0.8,
      dx: 0.0
    }], [[9, 0.95], {
      az: -10,
      el: 12,
      dist: 4.8,
      y: 0.85,
      dx: 0.25
    }], [[10, 0.8], {
      az: 10,
      el: 8,
      dist: 5.0,
      y: 0.9,
      dx: 0
    }], [[11, 0.2], {
      az: 10,
      el: 8,
      dist: 6.0,
      y: 1.0,
      dx: -0.1
    }], [[11, 0.5], {
      az: -4,
      el: 8,
      dist: 6.2,
      y: 1.0,
      dx: -0.2
    }], [[11, 1], {
      az: 6,
      el: 8,
      dist: 6.0,
      y: 1.0,
      dx: -0.1
    }], [[12, 1], {
      az: 0,
      el: 6,
      dist: 4.4,
      y: 0.95,
      dx: 0.2
    }]],
    golpes: [[0, 0.19], [3, 0.32]],
    zona: function (T, b) {
      return T < b.f(2, 0.9) ? ZONA_GANCHO : b.entre(T, [7, 0], [8, 0.2]) || b.entre(T, [9, 0], [10, 0.15]) ? ZONA_BAJA : ZONA_TARJETA;
    },
    vista: function (T, b, cam, ex) {
      var abreT = ex && ex.abreDe ? ex.abreDe('tor') : 0,
        abreD = ex && ex.abreDe ? ex.abreDe('emmanuel') : 0;
      var u = tiempoJugada(T, b),
        rep = enRepeticion(T, b),
        figs = [],
        objs = [];
      // ---- Tor: la jugada (en vivo, rebobinada o lenta) y despues en el piso
      var t = jugada(u, T),
        caraT = PS.boca(abreT, 'triste'),
        musT = null,
        miraT = 0;
      var dolor = u > U_PLANTA + 0.08;
      if (u < U_PLANTA) caraT = {
        boca: 'sonrisa',
        cejas: 'alzadas'
      };else if (dolor) {
        caraT = abreT > 0.05 ? {
          ojos: 'llanto',
          boca: 'habla',
          abre: abreT,
          cerrada: 'o',
          cejas: 'triste'
        } : {
          ojos: 'llanto',
          boca: 'o',
          cejas: 'triste'
        };
      }
      if (rep && u < U_GIRO + 0.01) caraT = {
        boca: u > U_PLANTA ? 'o' : 'sonrisa',
        ojos: u > U_PLANTA + 0.1 ? 'grandes' : undefined,
        cejas: u > U_PLANTA ? 'alzadas' : undefined
      };
      if (u > U_PLANTA - 0.02 && u < U_PISO + 0.3) musT = {
        cuadriceps: 'rojo'
      };
      if (!rep && T >= b.f(4, 0.22)) {
        // en vivo otra vez: sentado; cuando habla mira a la camara, cuando habla el doctor lo mira a el
        var h = habla(b, T, 'tor');
        caraT = h > 0 || abreT > 0.05 ? {
          boca: 'habla',
          abre: abreT,
          cerrada: 'triste',
          cejas: 'alzadas'
        } : {
          boca: 'triste',
          cejas: 'triste'
        };
        miraT = h > 0 ? 0.8 : 0;
        if (!(h > 0)) t.cabeza = [6, -32, 0];
        if (b.entre(T, [4, 0], [5, 0])) {
          // "¿si nadie me toco?": suelta la rodilla y abre las manos
          var ab = b.k(T, [4, 0.25], [4, 0.45], Easing.easeOutBack) * (1 - b.k(T, [4, 0.85], [5, 0.05]));
          t.manoI = E3.lerp3(t.manoI, [X0 - 0.42, 0.78, Z0 + 0.3], ab);
          t.manoD = E3.lerp3(t.manoD, [X0 + 0.34, 0.8, Z0 + 0.34], ab);
          t.codoI = [1, -0.2, -0.3];
          t.codoD = [1, -0.2, -0.3];
          t.hombros = {
            sube: 0.6 * ab
          };
        }
        if (b.entre(T, [7, 0.74], [8, 0.3])) {
          // "aunque el dolor baje un poco, no te confies": intenta pararse y el doctor lo frena
          var lv = b.k(T, [7, 0.76], [7, 0.86], Easing.easeInOutSine) * (1 - b.k(T, [7, 0.95], [8, 0.25], Easing.easeInOutSine));
          var tiembla = M.vibra(T, 9, 0.012) * lv;
          var medio = {
            cadera: [X0 + 0.02, 0.5 + tiembla, Z0 + 0.1],
            tronco: [38, 10, 0],
            cabeza: [-10, 8, 0],
            hombros: {
              sube: 0.2
            },
            pieI: [X0 - 0.17, 0.11, Z0 + 0.5],
            rodillaI: [-0.15, 0, 1],
            pieD: [X0 + 0.3, 0.11, Z0 + 0.3],
            rodillaD: [0.2, 0, 1],
            manoI: [X0 - 0.22, 0.6, Z0 + 0.46],
            manoD: [X0 + 0.32, 0.48, Z0 + 0.42],
            codoI: [0.6, -0.4, -0.4],
            codoD: [0.6, -0.4, -0.4]
          };
          t = PS.mezclar(t, medio, lv);
          caraT = {
            ojos: lv > 0.5 ? 'llanto' : undefined,
            boca: 'dientes',
            cejas: 'triste'
          };
        }
        if (T >= b.f(9, 0.44) && T < b.f(12, 0)) {
          // pierna en alto (sobre el balon), apoyado en los codos
          var pa = b.k(T, [9, 0.44], [9, 0.56], Easing.easeInOutSine);
          var arriba = {
            cadera: [X0 + 0.02, 0.15, Z0 - 0.02],
            tronco: [-34, 10, 0],
            cabeza: [26, 6, 0],
            hombros: {
              sube: 0.3
            },
            pieI: [X0 - 0.14, 0.3, Z0 + 0.86],
            rodillaI: [0, 1, 0.2],
            pieD: [X0 + 0.3, 0.11, Z0 + 0.72],
            rodillaD: [0.3, 1, 0.2],
            manoI: [X0 - 0.3, 0.05, Z0 - 0.3],
            manoD: [X0 + 0.32, 0.05, Z0 - 0.28],
            codoI: [0.4, 0, -1],
            codoD: [0.4, 0, -1],
            _libre: true
          };
          t = PS.mezclar(t, arriba, pa);
          if (h > 0) PS.mirarCamara(t, cam, 0.6);
        }
      }
      if (b.entre(T, [12, 0], [13, 0])) {
        // el debate: senala a la camara
        PS.senalar(t, cam, b.k(T, [12, 0.1], [12, 0.3]) * (1 - b.k(T, [12, 0.7], [12, 0.9])), 1);
      }
      if (miraT) PS.mirarCamara(t, cam, miraT);
      figs.push({
        quien: 'tor',
        pose: t,
        musc: musT,
        cara: caraT
      });

      // ---- el doctor: entra caminando, pide el VAR, explica junto a la jugada
      var en = b.k(T, [1, 0.0], [1, 0.3]);
      var d;
      if (T < b.f(1, 0)) d = {
        oculto: true,
        pose: PS.depie(T, {
          x: 3,
          z: ZD
        })
      };else if (en < 1) d = {
        pose: PS.caminar(T, [2.1, -0.9], [XD, ZD], Easing.easeOutQuad(en))
      };else {
        var p = PS.girar(PS.depie(T + 1.3, {
          gesto: habla(b, T, 'emmanuel'),
          lado: -1
        }), -18, XD, ZD);
        var miraD = habla(b, T, 'emmanuel') > 0 ? 0.85 : 0;
        if (b.entre(T, [1, 0.3], [1, 0.64])) {
          // el rectangulo de la tele con los dedos (la senal del VAR)
          var q = b.k(T, [1, 0.32], [1, 0.62]),
            hx,
            hy;
          if (q < 0.33) {
            hx = 0.06 + 0.3 * (q / 0.33);
            hy = 1.55;
          } else if (q < 0.66) {
            hx = 0.36;
            hy = 1.55 - 0.36 * ((q - 0.33) / 0.33);
          } else {
            hx = 0.36 - 0.3 * ((q - 0.66) / 0.34);
            hy = 1.19;
          }
          var sube = b.k(T, [1, 0.28], [1, 0.33]) * (1 - b.k(T, [1, 0.62], [1, 0.7]));
          p.manoI = E3.lerp3(p.manoI, [XD - hx, hy, ZD + 0.42], sube);
          p.manoD = E3.lerp3(p.manoD, [XD + hx, hy, ZD + 0.42], sube);
          p.codoI = [0.7, -0.5, -0.2];
          p.codoD = [0.7, -0.5, -0.2];
          miraD = 1;
        } else if (b.entre(T, [2, 0], [4, 0])) {
          // senala la rodilla de la jugada
          var se = b.k(T, [2, 0.05], [2, 0.2]) * (1 - b.k(T, [3, 0.85], [4, 0]));
          p.manoI = E3.lerp3(p.manoI, [XD - 0.5, 1.22, ZD + 0.36], se);
          p.codoI = [0.3, -0.9, -0.2];
          p.cabeza = [10 * se, -30 * se * (1 - b.k(T, [3, 0.1], [3, 0.3])), 0];
          miraD = b.k(T, [3, 0.1], [3, 0.3]) * 0.9;
        } else if (b.entre(T, [7, 0.74], [8, 0.3])) {
          // la palma hacia Tor: quieto, no te confies
          var pm = b.k(T, [7, 0.78], [7, 0.86], Easing.easeOutBack) * (1 - b.k(T, [7, 0.97], [8, 0.25]));
          p.manoI = E3.lerp3(p.manoI, [XD - 0.6, 1.3, ZD + 0.3], pm);
          p.codoI = [0.4, -0.6, -0.3];
          p.cabeza = [14 * pm, -36 * pm, 0];
          miraD = 0;
        } else if (b.entre(T, [9, 0], [10, 0])) {
          // "sal de la cancha": el brazo hacia afuera; despues senala la pierna en alto
          var fu = b.k(T, [9, 0.02], [9, 0.08], Easing.easeOutBack) * (1 - b.k(T, [9, 0.16], [9, 0.22]));
          var se2 = b.k(T, [9, 0.46], [9, 0.56]) * (1 - b.k(T, [9, 0.9], [10, 0]));
          p.manoD = E3.lerp3(p.manoD, [XD + 0.75, 1.45, ZD + 0.2], fu);
          if (fu > 0.01) p.codoD = [0.8, -0.2, 0];
          p.manoI = E3.lerp3(p.manoI, [XD - 0.5, 1.0, ZD + 0.4], se2);
          p.codoI = [0.3, -0.9, -0.2];
        } else if (b.entre(T, [12, 0], [13, 0])) {
          // el debate: brazos cruzados, mirando a la camara
          var cr = b.k(T, [12, 0.05], [12, 0.25]);
          p.manoI = E3.lerp3(p.manoI, [XD + 0.14, 1.2, ZD + 0.26], cr);
          p.manoD = E3.lerp3(p.manoD, [XD - 0.16, 1.16, ZD + 0.28], cr);
          p.codoI = [0.6, -0.4, -0.2];
          p.codoD = [0.6, -0.4, -0.2];
          miraD = 0.9;
        }
        if (habla(b, T, 'tor') > 0 && !b.entre(T, [12, 0], [13, 0])) {
          p.cabeza = [14, -40, 0];
          miraD = 0;
        }
        if (miraD) PS.mirarCamara(p, cam, miraD);
        d = {
          pose: p
        };
      }
      d.quien = 'emmanuel';
      d.cara = PS.boca(abreD, 'sonrisa');
      if (b.entre(T, [1, 0], [1, 0.4])) d.cara.cejas = 'alzadas';
      figs.push(d);

      // ---- Tor de la proxima temporada: aparece y salta (caer suave, rodillas alineadas)
      var cl = {
        quien: 'tor',
        oculto: !(T >= b.f(11, 0.1) && T < b.f(12, 0.05)),
        encuadre: T >= b.f(11, 0.1) && T < b.f(12, 0.05) ? true : false
      };
      var ciclo = b.k(T, [11, 0.22], [11, 0.98]) * 3.2,
        w = ciclo - Math.floor(ciclo),
        alto = 0,
        agacha = 0;
      if (ciclo > 0) {
        if (w < 0.3) agacha = Easing.easeInOutSine(w / 0.3);else if (w < 0.62) {
          agacha = 1 - Easing.easeOutQuad((w - 0.3) / 0.12);
          alto = Math.max(0, Math.sin(Math.PI * (w - 0.34) / 0.28)) * 0.28;
        } else agacha = Easing.easeOutQuad((w - 0.62) / 0.18) * (1 - Easing.easeInOutSine(clamp((w - 0.8) / 0.2, 0, 1)));
      }
      agacha = clamp(agacha, 0, 1);
      // la pose en su lugar (0, 0) y despues girada y llevada a (XC, ZC): PS.girar gira alrededor del origen
      cl.pose = {
        cadera: [0, 1.0 - 0.36 * agacha + alto, -0.08 * agacha],
        tronco: [6 + 30 * agacha, 0, 0],
        cabeza: [-10 * agacha, 0, 0],
        pieI: [-0.2, 0.115 + alto, 0.02],
        pieD: [0.2, 0.115 + alto, 0.02],
        rodillaI: [0.2, 0, 1],
        rodillaD: [0.2, 0, 1],
        manoI: [-0.32, 0.95 - 0.1 * agacha + alto + 0.5 * (alto > 0 ? 1 : 0), 0.18 + 0.2 * agacha],
        manoD: [0.32, 0.95 - 0.1 * agacha + alto + 0.5 * (alto > 0 ? 1 : 0), 0.18 + 0.2 * agacha],
        codoI: [0.3, -0.5, -0.6],
        codoD: [0.3, -0.5, -0.6]
      };
      var gl = b.k(T, [11, 0.58], [11, 0.66], Easing.easeInOutSine);
      cl.pose = PS.girar(cl.pose, 150 * gl, XC, ZC);
      cl.cara = {
        boca: 'sonrisa'
      };
      cl.musc = gl > 0.5 ? {
        gluteos: true,
        isquios: true,
        brillo: 0.7
      } : {
        cuadriceps: true,
        brillo: 0.4
      };
      cl.ropa = {
        camiseta: 'verde'
      };
      figs.push(cl);

      // ---- el balon (y el que va debajo del pie)
      var bl = balon(Math.min(u, 4)),
        fuera = 1 - b.k(T, [9, 0.42], [9, 0.5]);
      objs.push({
        tipo: 'balon',
        p: bl.p,
        giro: bl.giro,
        inclina: bl.inclina,
        s: Math.max(0.001, fuera)
      });
      var bajo = Easing.easeOutBack(b.k(T, [9, 0.46], [9, 0.58])) * (1 - b.k(T, [12, 0.05], [12, 0.2]));
      if (bajo > 0.001) objs.push({
        tipo: 'balon',
        p: [X0 - 0.14, 0.11, Z0 + 0.9],
        s: bajo
      });
      // los conos del dribling
      [[X0 + 0.5, Z0 - 0.9], [X0 - 0.6, Z0 - 0.5], [X0 + 0.9, Z0 + 1.1]].forEach(function (q) {
        objs.push({
          tipo: 'cono',
          p: [q[0], 0, q[1]]
        });
      });
      return {
        figuras: figs,
        objetos: objs,
        escenario: 'cancha'
      };
    },
    lienzo: function (T, b, pr) {
      var r = [],
        u = tiempoJugada(T, b);
      // el pop: estalla en la rodilla en vivo (y en la camara lenta, cuando la rodilla se va hacia adentro)
      // el pop: en la jugada en vivo (la rodilla se va hacia adentro a ~1,05 s de la jugada; la voz llega despues)
      if (b.entre(T, [0, 0.17], [0, 0.45])) r.push(/*#__PURE__*/React.createElement(Estallido, {
        key: "po",
        c: pr('rodillaI', 0),
        k: b.k(T, [0, 0.175], [0, 0.4])
      }));
      if (b.entre(T, [2, 0.58], [4, 0]) || b.entre(T, [7, 0.12], [7, 0.46])) {
        // la rodilla en rojo: anillos que laten (la rotura y la hinchazon)
        var rk = pr('rodillaI', 0),
          vk = b.entre(T, [7, 0], [8, 0]) ? b.k(T, [7, 0.12], [7, 0.18]) * (1 - b.k(T, [7, 0.4], [7, 0.46])) : b.k(T, [2, 0.58], [2, 0.7]) * (1 - b.k(T, [3, 0.9], [4, 0]));
        if (rk) [0, 1].forEach(function (i) {
          var w = (T * 1.4 + i * 0.5) % 1;
          r.push(/*#__PURE__*/React.createElement("circle", {
            key: 'an' + i,
            cx: rk[0],
            cy: rk[1],
            r: 30 + 70 * w,
            fill: "none",
            stroke: C.RED,
            strokeWidth: 10 * (1 - w),
            opacity: vk * (1 - w)
          }));
        });
      }
      // "frenas de golpe para cambiar de direccion": la ruta en el piso (viene derecho y quiebra)
      if (b.entre(T, [2, 0.02], [2, 0.5])) {
        var ra = pr([X0 + 0.04, 0.02, Z0 - 1.3], 0),
          rm = pr([X0 - 0.1, 0.02, Z0 + 0.36], 0),
          rc = pr([X0 + 0.85, 0.02, Z0 + 0.95], 0);
        var rp = b.k(T, [2, 0.04], [2, 0.3], Easing.easeInOutSine),
          ro = 1 - b.k(T, [2, 0.42], [2, 0.5]);
        if (ra && rm && rc) {
          var ruta = 'M ' + ra[0] + ' ' + ra[1] + ' L ' + rm[0] + ' ' + rm[1] + ' L ' + rc[0] + ' ' + rc[1];
          r.push(/*#__PURE__*/React.createElement("g", {
            key: "ru",
            opacity: ro
          }, /*#__PURE__*/React.createElement("path", {
            d: ruta,
            pathLength: 1,
            fill: "none",
            stroke: C.INK,
            strokeWidth: 22,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeDasharray: "1 1",
            strokeDashoffset: 1 - rp
          }), /*#__PURE__*/React.createElement("path", {
            d: ruta,
            pathLength: 1,
            fill: "none",
            stroke: C.YEL,
            strokeWidth: 11,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeDasharray: "1 1",
            strokeDashoffset: 1 - rp
          }), /*#__PURE__*/React.createElement("circle", {
            cx: rm[0],
            cy: rm[1],
            r: 22 * b.k(T, [2, 0.14], [2, 0.2], Easing.easeOutBack),
            fill: C.RED,
            stroke: C.INK,
            strokeWidth: 6
          })));
        }
      }
      // las flechas de la camara lenta: el pie clavado, la rodilla hacia adentro (valgo), el giro del femur
      if (b.entre(T, [2, 0.36], [3, 0.2])) {
        var pie = pr('tobilloI', 0),
          rod = pr('rodillaI', 0),
          cad = pr('cadera', 0),
          op = 1 - b.k(T, [3, 0.05], [3, 0.2]);
        if (pie) r.push(/*#__PURE__*/React.createElement("g", {
          key: "pc",
          opacity: op
        }, /*#__PURE__*/React.createElement("circle", {
          cx: pie[0],
          cy: pie[1] + 10,
          r: 34 + 6 * Math.sin(T * 8),
          fill: "none",
          stroke: C.RED,
          strokeWidth: 10
        }), /*#__PURE__*/React.createElement("circle", {
          cx: pie[0],
          cy: pie[1] + 10,
          r: 34 + 6 * Math.sin(T * 8),
          fill: "none",
          stroke: C.INK,
          strokeWidth: 3
        })));
        if (rod && b.entre(T, [2, 0.58], [3, 0.2])) {
          var dirx = rod[0] < (cad ? cad[0] : rod[0]) ? 1 : -1,
            ev = M.pop(T, b.f(2, 0.68), 0.4);
          r.push(/*#__PURE__*/React.createElement("g", {
            key: "fr",
            opacity: op
          }, /*#__PURE__*/React.createElement(Flecha2, {
            a: [rod[0] - dirx * 120, rod[1] - 20],
            c: [rod[0] - dirx * 30, rod[1]],
            p: b.k(T, [2, 0.6], [2, 0.74])
          }), /*#__PURE__*/React.createElement("g", {
            opacity: ev.opacity,
            transform: 'translate(' + (rod[0] - dirx * 150 - (dirx > 0 ? 150 : 0)) + ' ' + (rod[1] - 80) + ')'
          }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
            x: 0,
            y: 0,
            text: "VALGO",
            fondo: C.RED,
            color: "#ffffff",
            px: 34
          }))));
        }
        if (cad && b.entre(T, [2, 0.8], [3, 0.2])) {
          var gp = b.k(T, [2, 0.82], [2, 0.96]),
            R = 110,
            a0 = Math.PI * 0.15,
            a1 = a0 + Math.PI * 1.1 * gp;
          var x1 = cad[0] + Math.cos(a1) * R,
            y1 = cad[1] + 40 + Math.sin(a1) * R * 0.35;
          var arco = 'M ' + (cad[0] + Math.cos(a0) * R) + ' ' + (cad[1] + 40 + Math.sin(a0) * R * 0.35) + ' A ' + R + ' ' + R * 0.35 + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + x1 + ' ' + y1;
          r.push(/*#__PURE__*/React.createElement("g", {
            key: "gi",
            opacity: op
          }, /*#__PURE__*/React.createElement("path", {
            d: arco,
            fill: "none",
            stroke: C.INK,
            strokeWidth: 24,
            strokeLinecap: "round"
          }), /*#__PURE__*/React.createElement("path", {
            d: arco,
            fill: "none",
            stroke: C.RED,
            strokeWidth: 12,
            strokeLinecap: "round"
          })));
        }
      }
      // primeros pasos: el vendaje y la bolsa de hielo sobre la rodilla
      if (b.entre(T, [9, 0.4], [10, 0.2])) {
        var rh = pr('rodillaI', 0),
          sal = 1 - b.k(T, [10, 0.05], [10, 0.2]);
        var ven = M.pop(T, b.f(9, 0.57), 0.4),
          hie = M.pop(T, b.f(9, 0.42), 0.4);
        if (rh) {
          if (ven.opacity > 0.01) r.push(/*#__PURE__*/React.createElement("g", {
            key: "ve",
            opacity: ven.opacity * sal,
            transform: 'translate(' + rh[0] + ' ' + rh[1] + ') scale(' + ven.scale.toFixed(3) + ')'
          }, [-26, 0, 26].map(function (dy, i) {
            return /*#__PURE__*/React.createElement("path", {
              key: i,
              d: 'M -48 ' + (dy - 10) + ' L 48 ' + (dy + 10),
              stroke: C.INK,
              strokeWidth: 26,
              strokeLinecap: "round"
            });
          }), [-26, 0, 26].map(function (dy, i) {
            return /*#__PURE__*/React.createElement("path", {
              key: 'g' + i,
              d: 'M -48 ' + (dy - 10) + ' L 48 ' + (dy + 10),
              stroke: C.GRY,
              strokeWidth: 14,
              strokeLinecap: "round"
            });
          })));
          if (hie.opacity > 0.01) {
            var hy = M.life(T, 2.4, 4);
            r.push(/*#__PURE__*/React.createElement("g", {
              key: "hi",
              opacity: hie.opacity * sal,
              transform: 'translate(' + (rh[0] + 4) + ' ' + (rh[1] - 62 + hy) + ') scale(' + hie.scale.toFixed(3) + ')'
            }, /*#__PURE__*/React.createElement("rect", {
              x: -58,
              y: -40,
              width: 116,
              height: 80,
              rx: 22,
              fill: "#ffffff",
              stroke: C.INK,
              strokeWidth: 7
            }), /*#__PURE__*/React.createElement("rect", {
              x: -38,
              y: -20,
              width: 30,
              height: 30,
              rx: 6,
              fill: "#ffffff",
              stroke: C.GRY,
              strokeWidth: 6
            }), /*#__PURE__*/React.createElement("rect", {
              x: 6,
              y: -14,
              width: 30,
              height: 30,
              rx: 6,
              fill: "#ffffff",
              stroke: C.GRY,
              strokeWidth: 6,
              transform: "rotate(14 21 1)"
            }), /*#__PURE__*/React.createElement("path", {
              d: "M -50 -40 L -30 -58 L 30 -58 L 50 -40",
              fill: "#ffffff",
              stroke: C.INK,
              strokeWidth: 7,
              strokeLinejoin: "round"
            })));
          }
        }
      }
      // el Tor de la proxima temporada: rodillas alineadas al caer; despues, gluteos e isquios (el freno)
      if (b.entre(T, [11, 0.3], [11, 0.62])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "cl"
      }, E3.brilla(T, function (q) {
        return pr(q, 2);
      }, ['rodillaI', 'rodillaD'], b.k(T, [11, 0.3], [11, 0.4]) * (1 - b.k(T, [11, 0.54], [11, 0.62])), false, 60)));
      if (b.entre(T, [11, 0.62], [12, 0.05])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "cg"
      }, E3.brilla(T, function (q) {
        return pr(q, 2);
      }, ['m:gluteos', 'm:isquios'], b.k(T, [11, 0.64], [11, 0.72]) * (1 - b.k(T, [11, 0.97], [12, 0.05])), true, 80)));
      if (b.entre(T, [11, 0.08], [11, 0.4])) r.push(/*#__PURE__*/React.createElement(V.Polvo, {
        key: "pv",
        T: T,
        c: pr([XC, 0.4, ZC], 2),
        cuando: b.f(11, 0.1),
        n: 26,
        fuerza: 1.2,
        dura: 1.0
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [];
      // el gancho: el rotulo desde el primer cuadro y el ¡POP!
      var rot = 1 - b.k(T, [1, 0.3], [1, 0.42]);
      if (rot > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "r1",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: rot
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "\xBFTE *TRON\xD3* LA RODILLA?",
        y: 262,
        s: 1.05,
        cuando: -0.5,
        tono: "rojo"
      })));
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "pop",
        T: T,
        cuando: b.f(0, 0.18),
        hasta: b.f(0, 0.5),
        text: "\xA1POP!",
        color: "rojo",
        x: 810 + M.vibra(T, 30, 7),
        y: 640,
        px: 130
      }));
      A.sonido('golpe', b.f(0, 0.18));
      // titulo de la colaboracion
      var tit = b.k(T, [1, 0.8], [1, 0.86]) * (1 - b.k(T, [2, 0.32], [2, 0.42]));
      if (tit > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "tit",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: tit
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "TOR *\xD7* DR. EMMANUEL",
        y: 262,
        s: 1.0,
        cuando: b.f(1, 0.8)
      })));
      // la tarjeta de la rodilla: el cruzado anterior que se rompe, y los 40 ms
      var rompe = b.k(T, [3, 0.3], [3, 0.45]);
      if (b.entre(T, [3, 0.3], [3, 0.32])) A.sonido('golpe', b.f(3, 0.32));
      r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
        key: "ro",
        T: T,
        cuando: b.f(3, 0.02),
        hasta: b.f(4, 0.05),
        y: 262,
        w: 860,
        h: 450,
        sombra: "rojo"
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 30,
        y: 58,
        text: "LIGAMENTO CRUZADO ANTERIOR",
        fondo: C.YEL,
        color: C.INK
      }), /*#__PURE__*/React.createElement(Rodilla, {
        T: T,
        x: 250,
        y: 208,
        s: 0.72,
        rompe: rompe
      }), /*#__PURE__*/React.createElement(Crono, {
        T: T,
        x: 640,
        y: 200,
        p: b.k(T, [3, 0.32], [3, 0.5])
      }), /*#__PURE__*/React.createElement("text", {
        x: 640,
        y: 340,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 34,
        fill: C.INK
      }, b.k(T, [3, 0.76], [3, 0.8]) > 0.5 ? '< UN PARPADEO' : ''), /*#__PURE__*/React.createElement(Fuente, {
        T: T,
        cuando: b.f(3, 0.62),
        y: 398,
        w: 860,
        autor: "Koga y col., 2010",
        detalle: "10 roturas en video"
      })));
      // 7 de cada 10, sin contacto
      r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
        key: "sc",
        T: T,
        cuando: b.f(5, 0.18),
        hasta: b.f(6, 0.08),
        y: 262,
        w: 860,
        h: 450,
        sombra: "rojo"
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 30,
        y: 58,
        text: "7 DE CADA 10: SIN CONTACTO",
        fondo: C.RED,
        color: "#ffffff"
      }), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) {
        var on = b.k(T, [5, 0.4 + i * 0.04], [5, 0.44 + i * 0.04]) > 0.5 && i < 7;
        return /*#__PURE__*/React.createElement(Persona, {
          key: i,
          x: 110 + i % 5 * 160,
          y: 168 + Math.floor(i / 5) * 130,
          s: 1.3,
          on: on
        });
      }), /*#__PURE__*/React.createElement(Fuente, {
        T: T,
        cuando: b.f(5, 0.72),
        y: 398,
        w: 860,
        autor: "Boden y col., 2000",
        detalle: "72 de 100, sin contacto"
      })));
      // las senales (alerta roja de cruzado)
      var roja = M.pop(T, b.f(7, 0.65), 0.45);
      r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
        key: "se",
        T: T,
        cuando: b.f(7, 0.03),
        hasta: b.f(8, 0.12),
        y: 262,
        w: 860,
        h: 520,
        sombra: "rojo"
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 30,
        y: 58,
        text: "SOSPECHA DEL CRUZADO",
        fondo: C.YEL,
        color: C.INK
      }), /*#__PURE__*/React.createElement(Senal, {
        T: T,
        cuando: b.f(7, 0.06),
        x: 34,
        y: 140,
        tipo: "pop",
        text: "UN POP CLARO",
        px: 46
      }), /*#__PURE__*/React.createElement(Senal, {
        T: T,
        cuando: b.f(7, 0.17),
        x: 34,
        y: 240,
        tipo: "hincha",
        text: "SE HINCHA EN 2 A 4 HORAS",
        px: 46,
        sub: "el ligamento sangra por dentro",
        cuandoSub: b.f(7, 0.36)
      }), /*#__PURE__*/React.createElement(Senal, {
        T: T,
        cuando: b.f(7, 0.52),
        x: 34,
        y: 350,
        tipo: "falla",
        text: "SE SALE O FALLA AL APOYAR",
        px: 46
      }), /*#__PURE__*/React.createElement(Senal, {
        T: T,
        cuando: b.f(7, 0.78),
        x: 34,
        y: 448,
        tipo: "ojo",
        text: "EL DOLOR BAJA: NO TE CONF\xCDES",
        px: 42
      }), roja.opacity > 0.01 ? /*#__PURE__*/React.createElement("g", {
        opacity: roja.opacity,
        transform: 'translate(650 64) rotate(-5) scale(' + roja.scale.toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement("rect", {
        x: -160,
        y: -32,
        width: 320,
        height: 64,
        rx: 12,
        fill: C.RED,
        stroke: C.INK,
        strokeWidth: 6
      }), /*#__PURE__*/React.createElement("text", {
        x: 0,
        y: 12,
        textAnchor: "middle",
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 32,
        fill: "#ffffff"
      }, "ALERTA ROJA")) : null));
      // lo que se hace en ese momento
      r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
        key: "pa",
        T: T,
        cuando: b.f(9, 0.02),
        hasta: b.f(10, 0.1),
        y: 262,
        w: 860,
        h: 540,
        sombra: "verde"
      }, /*#__PURE__*/React.createElement(Paso, {
        T: T,
        cuando: b.f(9, 0.04),
        x: 40,
        y: 78,
        text: "SAL DE LA CANCHA",
        bien: true
      }), /*#__PURE__*/React.createElement(Paso, {
        T: T,
        cuando: b.f(9, 0.22),
        x: 40,
        y: 172,
        text: "PROBAR SI AGUANTA",
        bien: false
      }), [['HIELO', 0.41, 40, 262], ['PIERNA EN ALTO', 0.48, 490, 262], ['VENDAJE COMPRESIVO', 0.56, 40, 334], ['SIN APOYAR PESO', 0.66, 490, 334]].map(function (q, i) {
        var e = M.pop(T, b.f(9, q[1]), 0.4);
        return /*#__PURE__*/React.createElement("g", {
          key: 't' + i,
          opacity: e.opacity,
          transform: 'translate(' + q[2] + ' ' + q[3] + ')'
        }, /*#__PURE__*/React.createElement("g", {
          transform: 'translate(24 -12) scale(' + e.scale.toFixed(3) + ')'
        }, /*#__PURE__*/React.createElement("circle", {
          cx: 0,
          cy: 0,
          r: 22,
          fill: C.GRN,
          stroke: C.INK,
          strokeWidth: 5
        }), /*#__PURE__*/React.createElement("path", {
          d: "M -10 1 L -3 9 L 11 -8",
          fill: "none",
          stroke: "#ffffff",
          strokeWidth: 6,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })), /*#__PURE__*/React.createElement("text", {
          x: 60,
          y: 2,
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 36,
          fill: C.INK
        }, q[0]));
      }), /*#__PURE__*/React.createElement(Paso, {
        T: T,
        cuando: b.f(9, 0.8),
        x: 40,
        y: 430,
        text: "M\xC9DICO Y RESONANCIA",
        bien: true
      }), /*#__PURE__*/React.createElement(Fuente, {
        T: T,
        cuando: b.f(9, 0.9),
        y: 498,
        w: 860,
        etiqueta: "FUENTE",
        autor: "Mayo Clinic",
        detalle: "lesi\xF3n del ligamento cruzado anterior"
      })));
      // la prevencion
      r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
        key: "pr",
        T: T,
        cuando: b.f(11, 0.03),
        hasta: b.f(12, 0.05),
        y: 262,
        w: 860,
        h: 450,
        sombra: "verde"
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 30,
        y: 58,
        text: "PREVENCI\xD3N",
        fondo: C.GRN,
        color: "#ffffff"
      }), [['SALTOS Y CAMBIOS DE RITMO', 0.06], ['ATERRIZAR SUAVE', 0.27], ['RODILLAS SIN IRSE ADENTRO', 0.42], ['FUERTES: GLÚTEOS E ISQUIOS', 0.6]].map(function (q, i) {
        var e = M.pop(T, b.f(11, q[1]), 0.4);
        return /*#__PURE__*/React.createElement("g", {
          key: i,
          opacity: e.opacity,
          transform: 'translate(40 ' + (132 + i * 68) + ')'
        }, /*#__PURE__*/React.createElement("circle", {
          cx: 18,
          cy: -14,
          r: 14,
          fill: C.GRN,
          stroke: C.INK,
          strokeWidth: 5
        }), /*#__PURE__*/React.createElement("text", {
          x: 50,
          y: 2,
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 44,
          fill: C.INK
        }, q[0]));
      }), /*#__PURE__*/React.createElement(Fuente, {
        T: T,
        cuando: b.f(11, 0.82),
        y: 398,
        w: 860,
        autor: "Webster y Hewett, 2018",
        detalle: "Maniar y col., 2022"
      })));
      // el nombre del Tor del futuro
      if (b.entre(T, [11, 0.15], [12, 0.05])) {
        var cab = pr('tobilloI', 2),
          e2 = A.junta(M.pop(T, b.f(11, 0.18), 0.4), A.sale(T, b.f(11, 0.96)));
        if (cab && e2.opacity > 0.01) r.push(/*#__PURE__*/React.createElement("svg", {
          key: "ptx",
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
          opacity: e2.opacity,
          transform: 'translate(' + (cab[0] - 110) + ' ' + (cab[1] + 70) + ')'
        }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
          x: 0,
          y: 0,
          text: "PR\xD3XIMA TEMPORADA",
          fondo: C.GRN,
          color: "#ffffff",
          px: 28
        }))));
      }
      // "son el freno natural que protege tu cruzado"
      if (b.entre(T, [11, 0.78], [12, 0.05])) {
        var gc = pr('m:gluteos', 2),
          e3 = A.junta(M.pop(T, b.f(11, 0.8), 0.4), A.sale(T, b.f(11, 0.98)));
        if (gc && e3.opacity > 0.01) r.push(/*#__PURE__*/React.createElement("svg", {
          key: "fre",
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
          opacity: e3.opacity,
          transform: 'translate(' + (gc[0] + 40) + ' ' + (gc[1] - 130) + ') scale(' + (e3.scale || 1).toFixed(3) + ')'
        }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
          x: 0,
          y: 0,
          text: "EL FRENO NATURAL",
          fondo: C.YEL,
          color: C.INK,
          px: 32
        }))));
      }
      // el debate
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(12, 0.3),
        pregunta: "\xBFTE HA TRONADO LA RODILLA?",
        a: {
          text: 'SÍ, ME PASÓ',
          color: 'rojo'
        },
        b: {
          text: 'TODAVÍA NO',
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
      var r = [];
      // el VAR: rebobina, repite lento y vuelve al vivo
      r.push(/*#__PURE__*/React.createElement(PS.Rebobina, {
        key: "rb",
        T: T,
        desde: b.f(1, 0.42),
        hasta: b.f(1, 0.8)
      }));
      var vk = b.k(T, [1, 0.42], [1, 0.5]) * (1 - b.k(T, [4, 0.05], [4, 0.2]));
      r.push(/*#__PURE__*/React.createElement(MarcoVAR, {
        key: "mv",
        T: T,
        k: vk,
        lenta: b.entre(T, [2, 0], [4, 0])
      }));
      // la presentacion del doctor (abajo, como en la tele)
      var e = M.pop(T, b.f(1, 0.12), 0.45),
        sl = A.sale(T, b.f(2, 0.1));
      var op = e.opacity * sl.opacity;
      if (op > 0.01) r.push(/*#__PURE__*/React.createElement("svg", {
        key: "np",
        width: 1080,
        height: 1920,
        style: {
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement("g", {
        opacity: op,
        transform: 'translate(' + (60 + (1 - e.opacity) * -80) + ' 1125)'
      }, /*#__PURE__*/React.createElement("rect", {
        x: 10,
        y: 10,
        width: 560,
        height: 160,
        rx: 18,
        fill: C.GRN,
        stroke: C.INK,
        strokeWidth: 6
      }), /*#__PURE__*/React.createElement("rect", {
        x: 0,
        y: 0,
        width: 560,
        height: 160,
        rx: 18,
        fill: C.INK
      }), /*#__PURE__*/React.createElement("text", {
        x: 28,
        y: 58,
        fontFamily: "'Archivo Black', sans-serif",
        fontSize: 46,
        fill: "#ffffff"
      }, "DR. EMMANUEL"), /*#__PURE__*/React.createElement("text", {
        x: 28,
        y: 100,
        fontFamily: FUENTE,
        fontWeight: 700,
        fontSize: 32,
        fill: C.YEL
      }, "m\xE9dico general"), /*#__PURE__*/React.createElement("text", {
        x: 28,
        y: 140,
        fontFamily: FUENTE,
        fontWeight: 700,
        fontSize: 30,
        fill: "#ffffff"
      }, "experiencia en trauma deportivo"))));
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    accion: {
      dur: 4.2,
      pregunta: '¿A QUIÉN SE LO MANDAS?',
      habla: 'emmanuel',
      vo: 'Y mándale este video a ese amigo que juega fútbol todos los domingos.'
    },
    // colaboracion: el doctor en 2D en la accion y en el cierre (su arroba va cuando la apruebe)
    colabora: {
      titulo: ['DR.', 'EMMANUEL'],
      arroba: '',
      redes: ['instagram', 'tiktok'],
      Figura: global.TOR && global.TOR.Emmanuel
    },
    cierreVo: '¿Quieres ver más videos similares? Sígueme para más contenido.'
  });
})(window);
