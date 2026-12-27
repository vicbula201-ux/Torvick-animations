/* GENERADO por compilar.js desde largo-kit.jsx — no editar a mano. */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ============================================================
   LARGO-KIT — window.LARGOS.K: piezas y escenas para los videos
   largos documentales (clips de apoyo, datos reales, cara en una esquina)

   Nacio con "El rumbo del canal" (largos/rumbo/). Todo se calcula desde T
   (segundo del video) como el resto de LARGOS: nada de CSS animado.

   PIEZAS
     K.clip(id, nombre)   info de un clip de apoyo ya pasado a cuadros por
                          herramientas/clips.py (largos/<id>/clips.json)
     K.Clip               el clip sincronizado con T (cuadro = (T - c) * fps)
     K.Telefono           un telefono con un clip vertical adentro (entra
                          subiendo, flota y se inclina en 3D)
     K.Ventana            ventana de navegador/YouTube con una imagen o un clip
     K.Curva              curva de datos reales que se dibuja (con meta, banda
                          resaltada, marcas y la cabeza con el numero)
     K.Meta               barra hacia una meta que se pasa del 100 %
     K.Boton              el boton rojo de suscribirse (tocado, pasa a gris)
     K.POSES              arriba / abajo: el monigote haciendo flexiones

   ESCENAS (para p.escena(ini, fin, K.EscAlgo, props, { camara: 'pip' }))
     EscCurva      la curva a pantalla completa (va bien con la cara en pip)
     EscTelefonos  1 a 3 telefonos con sus clips y un titulo
     EscIgualdad   "1 suscriptor = 1 flexion": cada toque, una flexion
     EscPlan       la superproduccion que tenia en mente vs la idea simple
     EscMeta       la meta del ano y cuanto se paso
     EscSerie      la serie: tarjetas PARTE 1..n que se reparten
     EscCien       10 videos buenos contra 100 hechos (la grilla se llena)
     EscLinea      la linea del ano con hitos (miniatura o clip en cada uno)
     EscVistas     vistas por video: miniatura + barra (los datos de YouTube)
     EscEquipo     ellos con equipo (4 tareas, 4 personas) contra yo solo
     EscBalanza    calidad o cantidad: la balanza se inclina con la voz
     EscBucle      el bucle del perfeccionista que nunca llega a la accion
     EscRequisitos 5.000 suscriptores + 4.000 horas (meta 2027)
     EscSemanas    52 semanas de 2027 que se llenan: un video por semana
     EscFinal      pantalla final de YouTube con la camara al costado

   Los tiempos que reciben las escenas (c, cX) son segundos del video: salen
   de t('frase') en el plan.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var L = global.LARGOS,
    E = L.E,
    mov = L.mov;
  var Easing = global.Easing,
    clamp = global.clamp;
  var INK = '#14110F',
    YEL = '#FFD400',
    RED = '#E03A2F',
    GRN = '#16A06A',
    GRY = '#C9C3B8',
    BLANCO = '#FFFFFF';
  var F = L.F,
    F_MONO = L.F_MONO,
    SOMBRA = L.SOMBRA,
    SOMBRA_CHICA = L.SOMBRA_CHICA;
  var prog = mov.prog,
    entra = mov.entra,
    sale = mov.sale,
    junta = mov.junta,
    deriva = mov.deriva,
    hash = mov.hash,
    formato = mov.formato;
  var sonido = L.sonido;
  var ANCHO = 1920,
    ALTO = 1080;
  function lerp(a, b, k) {
    return a + (b - a) * k;
  }
  function pad5(n) {
    var s = String(n);
    while (s.length < 5) s = '0' + s;
    return s;
  }

  /* ---------------- clips ---------------- */

  function clip(id, nombre) {
    var info = ((global.CLIPS || {})[id] || {})[nombre];
    if (!info) {
      if (global.console) console.warn('falta el clip', id, nombre, '(herramientas/clips.py)');
      return {
        dir: '',
        cuadros: 1,
        fps: 30,
        w: 9,
        h: 16
      };
    }
    return info;
  }

  // el cuadro del clip que toca en T. c = cuando arranca; velocidad; bucle
  function Clip(props) {
    var T = props.T,
      info = props.clip;
    var i = Math.floor(Math.max(0, T - props.c) * info.fps * (props.velocidad || 1));
    if (props.bucle) i = i % info.cuadros;
    i = clamp(i, 0, info.cuadros - 1);
    return /*#__PURE__*/React.createElement("img", {
      src: info.dir + '/' + pad5(i + 1) + '.jpg',
      alt: "",
      style: {
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: props.ajuste || 'cover',
        objectPosition: props.foco || '50% 50%'
      }
    });
  }

  // telefono con un clip vertical: entra subiendo, flota, se inclina un poco
  function Telefono(props) {
    var T = props.T,
      w = props.w || 380;
    // horizontal: el celular acostado (w es siempre su lado corto), para mostrar una toma apaisada
    var acostado = !!props.horizontal,
      h = acostado ? w : w * 2.04,
      a = acostado ? w * 2.04 : w;
    var e = junta(entra(T, props.c, {
      dy: 140,
      blur: 14,
      desde: 0.08,
      dur: 0.85,
      ease: mov.suave
    }), sale(T, props.s, 0.3));
    if (e.opacity <= 0.002) return null;
    var giro = (props.giro == null ? -10 : props.giro) * (1 - e.p) + Math.sin((T + hash(props.x)) * 0.9) * 2.2;
    var bisel = w * 0.034,
      radio = w * 0.15;
    return /*#__PURE__*/React.createElement(E.Pos, {
      x: props.x,
      y: props.y,
      e: e,
      rot: props.rot || 0,
      dy: deriva(T, hash(props.x + 'tel'), 6)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        perspective: 1800
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: a,
        height: h,
        borderRadius: radio,
        background: INK,
        padding: bisel,
        boxSizing: 'border-box',
        position: 'relative',
        boxShadow: '0 3px 6px rgba(20,17,15,0.18), 0 40px 90px rgba(20,17,15,0.34)',
        transform: 'rotateY(' + giro.toFixed(2) + 'deg) rotateX(' + (6 * (1 - e.p)).toFixed(2) + 'deg)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%',
        height: '100%',
        borderRadius: radio - bisel,
        overflow: 'hidden',
        background: '#2A2522',
        position: 'relative'
      }
    }, props.clip ? /*#__PURE__*/React.createElement(Clip, {
      T: T,
      clip: props.clip,
      c: props.cClip == null ? props.c : props.cClip,
      bucle: props.bucle,
      velocidad: props.velocidad,
      foco: props.foco
    }) : null, props.children), /*#__PURE__*/React.createElement("div", {
      style: acostado ? {
        position: 'absolute',
        top: '50%',
        left: bisel + w * 0.03,
        width: w * 0.075,
        height: w * 0.28,
        marginTop: -w * 0.14,
        borderRadius: w * 0.04,
        background: INK
      } : {
        position: 'absolute',
        left: '50%',
        top: bisel + w * 0.03,
        width: w * 0.28,
        height: w * 0.075,
        marginLeft: -w * 0.14,
        borderRadius: w * 0.04,
        background: INK
      }
    }))), props.rotulo ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: '50%',
        top: h + 30,
        transform: 'translateX(-50%)'
      }
    }, /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 0,
      y: 0,
      c: props.cRotulo == null ? props.c + 0.5 : props.cRotulo,
      s: props.s,
      dir: "arriba",
      mudo: true
    }, props.rotulo)) : null);
  }

  // ventana de navegador (barra con tres puntos) con una imagen o un clip horizontal
  function Ventana(props) {
    var T = props.T,
      w = props.w || 1100;
    var e = junta(entra(T, props.c, {
      dy: 80,
      blur: 12,
      desde: 0.06,
      dur: 0.75,
      ease: mov.suave
    }), sale(T, props.s, 0.3));
    if (e.opacity <= 0.002) return null;
    var barra = 44;
    var h = props.h || w * 9 / 16 + barra;
    var p = e.p;
    return /*#__PURE__*/React.createElement(E.Pos, {
      x: props.x,
      y: props.y,
      e: e,
      rot: props.rot || 0,
      dy: deriva(T, hash(props.x + 'ven'), 4),
      ancla: props.ancla
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        perspective: 2000
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: w,
        height: h,
        borderRadius: 22,
        background: BLANCO,
        overflow: 'hidden',
        boxShadow: SOMBRA,
        transform: 'rotateX(' + (8 * (1 - p)).toFixed(2) + 'deg) rotateY(' + ((props.giroY == null ? -6 : props.giroY) * (1 - p)).toFixed(2) + 'deg)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: barra,
        background: '#EDEBE7',
        display: 'flex',
        alignItems: 'center',
        padding: '0 18px',
        gap: 10
      }
    }, [RED, YEL, GRY].map(function (c, i) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          width: 14,
          height: 14,
          borderRadius: 7,
          background: c
        }
      });
    }), props.titulo ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginLeft: 16,
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 18,
        color: 'rgba(20,17,15,0.55)',
        letterSpacing: '0.04em',
        whiteSpace: 'nowrap',
        overflow: 'hidden'
      }
    }, props.titulo) : null), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: w,
        height: h - barra,
        background: '#2A2522',
        overflow: 'hidden'
      }
    }, props.clip ? /*#__PURE__*/React.createElement(Clip, {
      T: T,
      clip: props.clip,
      c: props.cClip == null ? props.c : props.cClip,
      bucle: props.bucle
    }) : props.src ? /*#__PURE__*/React.createElement("img", {
      src: props.src,
      alt: "",
      style: {
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: props.ajuste || 'cover',
        objectPosition: props.foco || '50% 0%'
      }
    }) : null, props.children))));
  }

  /* ---------------- curva de datos ---------------- */

  // hasta que dia esta dibujada la curva en T: avance = [[t, dia], ...]
  function diaEn(T, avance) {
    if (!avance || !avance.length) return null;
    if (T < avance[0][0]) return null;
    for (var i = 1; i < avance.length; i++) {
      if (T < avance[i][0]) {
        var a = avance[i - 1],
          b = avance[i];
        return lerp(a[1], b[1], Easing.easeInOutCubic((T - a[0]) / Math.max(0.01, b[0] - a[0])));
      }
    }
    return avance[avance.length - 1][1];
  }
  function valorEn(datos, d) {
    if (d <= datos[0][0]) return datos[0][1];
    for (var i = 1; i < datos.length; i++) {
      if (datos[i][0] >= d) {
        var a = datos[i - 1],
          b = datos[i];
        return lerp(a[1], b[1], (d - a[0]) / Math.max(0.001, b[0] - a[0]));
      }
    }
    return datos[datos.length - 1][1];
  }
  var MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  var DIA_MES = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  function Curva(props) {
    var T = props.T,
      datos = props.datos;
    var x0 = props.x,
      y0 = props.y,
      w = props.w,
      h = props.h;
    var dmin = props.dmin == null ? datos[0][0] : props.dmin,
      dmax = props.dmax == null ? datos[datos.length - 1][0] : props.dmax;
    var vmin = props.vmin,
      vmax = props.vmax;
    var X = function (d) {
      return x0 + (d - dmin) / (dmax - dmin) * w;
    };
    var Y = function (v) {
      return y0 + h - (v - vmin) / (vmax - vmin) * h;
    };
    var pe = prog(T, props.c, 0.7, Easing.easeOutQuart);
    var dia = diaEn(T, props.avance);
    var pts = [];
    if (dia != null) {
      datos.forEach(function (q) {
        if (q[0] <= dia) pts.push([X(q[0]), Y(q[1])]);
      });
      pts.push([X(dia), Y(valorEn(datos, dia))]);
    }
    var linea = pts.length > 1 ? 'M ' + pts.map(function (q) {
      return q[0].toFixed(1) + ' ' + q[1].toFixed(1);
    }).join(' L ') : null;
    var area = linea ? linea + ' L ' + pts[pts.length - 1][0].toFixed(1) + ' ' + (y0 + h) + ' L ' + pts[0][0].toFixed(1) + ' ' + (y0 + h) + ' Z' : null;
    var cabeza = pts.length ? pts[pts.length - 1] : null;
    var vCab = dia != null ? valorEn(datos, dia) : 0;
    var meta = props.meta;
    var cruzo = meta && vCab >= meta.v;
    var gridV = props.grilla || [];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: pe
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, gridV.map(function (v, i) {
      return /*#__PURE__*/React.createElement("g", {
        key: 'g' + i
      }, /*#__PURE__*/React.createElement("line", {
        x1: x0,
        x2: x0 + w * pe,
        y1: Y(v),
        y2: Y(v),
        stroke: "rgba(20,17,15,0.10)",
        strokeWidth: "2"
      }), /*#__PURE__*/React.createElement("text", {
        x: x0 - 22,
        y: Y(v) + 9,
        textAnchor: "end",
        fontFamily: F_MONO,
        fontWeight: "500",
        fontSize: "30",
        fill: "rgba(20,17,15,0.55)"
      }, formato(v)));
    }), props.banda ? function () {
      var b = props.banda,
        pb = prog(T, b.c, 0.6, Easing.easeOutQuart);
      if (pb <= 0) return null;
      var bx = X(b.d0),
        bw = X(b.d1) - X(b.d0);
      return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
        x: bx,
        y: y0 - 20,
        width: bw,
        height: (h + 20) * pb,
        fill: YEL,
        opacity: "0.32",
        rx: "10"
      }), b.txt ? /*#__PURE__*/React.createElement("text", {
        x: bx + bw / 2,
        y: y0 - 34,
        textAnchor: "middle",
        fontFamily: F,
        fontWeight: "800",
        fontSize: "34",
        fill: INK,
        opacity: pb,
        letterSpacing: "-0.5"
      }, b.txt) : null);
    }() : null, /*#__PURE__*/React.createElement("line", {
      x1: x0,
      x2: x0 + w * pe,
      y1: y0 + h,
      y2: y0 + h,
      stroke: INK,
      strokeWidth: "4",
      strokeLinecap: "round"
    }), MESES.map(function (m, i) {
      var d = DIA_MES[i];
      if (d < dmin || d > dmax) return null;
      return /*#__PURE__*/React.createElement("g", {
        key: m,
        opacity: pe
      }, /*#__PURE__*/React.createElement("line", {
        x1: X(d),
        x2: X(d),
        y1: y0 + h,
        y2: y0 + h + 12,
        stroke: INK,
        strokeWidth: "3"
      }), /*#__PURE__*/React.createElement("text", {
        x: X(d) + 6,
        y: y0 + h + 48,
        fontFamily: F_MONO,
        fontWeight: "500",
        fontSize: "28",
        fill: "rgba(20,17,15,0.6)"
      }, m));
    }), meta ? function () {
      var pm = prog(T, meta.c, 0.8, Easing.easeInOutCubic);
      if (pm <= 0) return null;
      var color = cruzo ? GRN : INK;
      return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("line", {
        x1: x0,
        x2: x0 + w * pm,
        y1: Y(meta.v),
        y2: Y(meta.v),
        stroke: color,
        strokeWidth: "4",
        strokeDasharray: "14 12"
      }), /*#__PURE__*/React.createElement("text", {
        x: x0 + 12,
        y: Y(meta.v) - 16,
        fontFamily: F_MONO,
        fontWeight: "600",
        fontSize: "30",
        fill: color,
        opacity: pm,
        letterSpacing: "2"
      }, (meta.txt || 'META') + (cruzo ? '  ✓' : '')));
    }() : null, area ? /*#__PURE__*/React.createElement("path", {
      d: area,
      fill: YEL,
      opacity: "0.22"
    }) : null, linea ? /*#__PURE__*/React.createElement("path", {
      d: linea,
      fill: "none",
      stroke: INK,
      strokeWidth: "7",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }) : null, (props.marcas || []).map(function (m, i) {
      var pm = prog(T, m.c, 0.5, Easing.easeOutQuart);
      if (pm <= 0) return null;
      var mx = X(m.d),
        my = Y(valorEn(datos, m.d));
      return /*#__PURE__*/React.createElement("g", {
        key: 'm' + i,
        opacity: pm
      }, /*#__PURE__*/React.createElement("line", {
        x1: mx,
        x2: mx,
        y1: my - 18,
        y2: my - 18 - 90 * pm,
        stroke: INK,
        strokeWidth: "3"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: mx,
        cy: my,
        r: 11,
        fill: m.color === 'rojo' ? RED : YEL,
        stroke: INK,
        strokeWidth: "5"
      }));
    }), cabeza ? /*#__PURE__*/React.createElement("circle", {
      cx: cabeza[0],
      cy: cabeza[1],
      r: 15 + 2 * Math.sin(T * 5),
      fill: YEL,
      stroke: INK,
      strokeWidth: "6"
    }) : null), (props.marcas || []).map(function (m, i) {
      if (!m.txt) return null;
      var mx = X(m.d),
        my = Y(valorEn(datos, m.d));
      return /*#__PURE__*/React.createElement(E.Rot, {
        key: 'r' + i,
        T: T,
        x: mx,
        y: my - 130,
        c: m.c + 0.15,
        s: m.s,
        dir: "abajo",
        tam: 0.8,
        mudo: true
      }, m.txt);
    }), cabeza && props.numero !== false ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: cabeza[0] + 28,
        top: cabeza[1] - 44,
        fontFamily: F,
        fontWeight: 900,
        fontSize: 64,
        color: INK,
        letterSpacing: '-0.03em',
        background: BLANCO,
        padding: '2px 16px 8px',
        borderRadius: 12,
        boxShadow: SOMBRA_CHICA,
        fontVariantNumeric: 'tabular-nums',
        whiteSpace: 'nowrap'
      }
    }, formato(vCab)) : null);
  }

  /* ---------------- meta que se pasa ---------------- */

  // barra 0..tope: se llena hasta la meta (visto) y sigue en verde hasta el valor
  function Meta(props) {
    var T = props.T,
      w = props.w || 1200,
      h = props.h || 64;
    var tope = props.tope || props.valor * 1.08;
    var e = junta(entra(T, props.c, {
      dy: 30,
      blur: 8
    }), sale(T, props.s));
    if (e.opacity <= 0.002) return null;
    var k1 = Easing.easeInOutCubic(clamp((T - props.c - 0.2) / (props.dur1 || 1.4), 0, 1));
    var k2 = Easing.easeOutCubic(clamp((T - props.cPasa) / (props.dur2 || 1.0), 0, 1));
    var v = k2 > 0 ? lerp(props.meta, props.valor, k2) : props.meta * k1;
    var xm = w * props.meta / tope;
    var llegaT = props.c + 0.2 + (props.dur1 || 1.4);
    if (!props.mudo) {
      sonido('subida', props.c + 0.2, 0.4);
      sonido('ding', llegaT, 0.7);
      sonido('subida', props.cPasa, 0.45);
    }
    return /*#__PURE__*/React.createElement(E.Pos, {
      x: props.x,
      y: props.y,
      e: e,
      dy: deriva(T, 0.4, 2)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: w,
        height: h + 140
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 70,
        width: w,
        height: h,
        borderRadius: h / 2,
        background: 'rgba(20,17,15,0.09)',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: Math.min(v, props.meta) / tope * w,
        background: YEL
      }
    }), v > props.meta ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: xm,
        top: 0,
        bottom: 0,
        width: (v - props.meta) / tope * w,
        background: GRN
      }
    }) : null), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: xm - 3,
        top: 40,
        width: 6,
        height: h + 60,
        background: INK,
        borderRadius: 3
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: xm,
        top: 0,
        transform: 'translateX(-50%)',
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 28,
        letterSpacing: '0.08em',
        color: INK,
        whiteSpace: 'nowrap'
      }
    }, props.txtMeta || 'META ' + formato(props.meta)), T >= llegaT ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: xm,
        top: 70 + h / 2,
        transform: 'translate(-50%,-50%) scale(' + (0.6 + 0.4 * mov.suave(clamp((T - llegaT) / 0.4, 0, 1))).toFixed(3) + ')'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "88",
      height: "88",
      viewBox: "0 0 120 120"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "60",
      cy: "60",
      r: "54",
      fill: GRN,
      stroke: BLANCO,
      strokeWidth: "8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 34 62 L 52 80 L 88 42",
      fill: "none",
      stroke: BLANCO,
      strokeWidth: "13",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))) : null, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 70 + h + 26,
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 26,
        color: 'rgba(20,17,15,0.55)',
        letterSpacing: '0.06em'
      }
    }, "0"), k2 > 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: Math.min(v, tope) / tope * w,
        top: 70 + h + 18,
        transform: 'translateX(-50%)',
        fontFamily: F,
        fontWeight: 900,
        fontSize: 44,
        color: GRN,
        letterSpacing: '-0.03em',
        whiteSpace: 'nowrap',
        fontVariantNumeric: 'tabular-nums'
      }
    }, '+' + formato(v - props.meta)) : null));
  }

  /* ---------------- boton de suscribirse ---------------- */

  function Boton(props) {
    var tocado = props.tocado;
    var fs = 40 * (props.tam || 1);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: fs * 0.4,
        background: tocado ? '#E5E2DD' : RED,
        color: tocado ? INK : BLANCO,
        fontFamily: F,
        fontWeight: 800,
        fontSize: fs,
        letterSpacing: '0.01em',
        borderRadius: fs,
        padding: fs * 0.42 + 'px ' + fs * 0.9 + 'px',
        boxShadow: SOMBRA_CHICA,
        transform: 'scale(' + (props.escala || 1) + ')',
        whiteSpace: 'nowrap'
      }
    }, tocado ? /*#__PURE__*/React.createElement("svg", {
      width: fs * 0.9,
      height: fs * 0.9,
      viewBox: "0 0 40 40"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 20 6 C 12 6 10 12 10 18 L 10 26 L 6 30 L 34 30 L 30 26 L 30 18 C 30 12 28 6 20 6 Z M 16 32 C 16 36 24 36 24 32",
      fill: "none",
      stroke: INK,
      strokeWidth: "3.6",
      strokeLinejoin: "round",
      strokeLinecap: "round"
    })) : null, tocado ? 'Suscrito' : 'Suscribirse');
  }

  // flecha del mouse
  function Cursor(props) {
    var s = props.s || 1;
    return /*#__PURE__*/React.createElement("svg", {
      width: 54 * s,
      height: 70 * s,
      viewBox: "0 0 54 70",
      style: {
        display: 'block',
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 4 4 L 4 56 L 17 44 L 27 66 L 37 61 L 27 40 L 44 40 Z",
      fill: BLANCO,
      stroke: INK,
      strokeWidth: "5",
      strokeLinejoin: "round"
    }));
  }

  /* ---------------- el monigote haciendo flexiones (de perfil, mira a la izquierda) ---------------- */

  var POSES = {
    arriba: {
      cab: [38, 196],
      cue: [64, 214],
      cad: [140, 251],
      ci: [64, 251],
      mi: [64, 288],
      cd: [70, 251],
      md: [70, 288],
      ri: [180, 270],
      pi: [216, 288],
      rd: [182, 271],
      pd: [220, 288]
    },
    abajo: {
      cab: [34, 250],
      cue: [62, 262],
      cad: [140, 275],
      ci: [94, 250],
      mi: [66, 288],
      cd: [100, 252],
      md: [72, 288],
      ri: [180, 282],
      pi: [216, 288],
      rd: [182, 283],
      pd: [220, 288]
    }
  };
  // k de una flexion en curso (0 arriba, 1 abajo): baja lento, sube rapido
  function kFlexion(u) {
    u = u - Math.floor(u);
    return u < 0.55 ? Easing.easeInOutSine(u / 0.55) : 1 - Easing.easeOutCubic((u - 0.55) / 0.45);
  }

  /* ---------------- iconos que faltaban ---------------- */

  if (L.I) {
    L.I.microfono = [{
      r: [72, 18, 56, 98, 28],
      f: 'a'
    }, {
      d: 'M 50 86 C 50 122 72 138 100 138 C 128 138 150 122 150 86'
    }, {
      d: 'M 100 138 L 100 170'
    }, {
      d: 'M 70 172 L 130 172'
    }];
    L.I.sinMicrofono = L.I.microfono.concat([{
      d: 'M 36 30 L 166 168',
      k: 'rojo',
      w: 1.4
    }]);
    L.I.grabar = [{
      r: [22, 56, 130, 96, 14],
      f: 'b'
    }, {
      d: 'M 152 84 L 182 66 L 182 142 L 152 124 Z',
      f: 'b'
    }, {
      c: [70, 104, 24],
      f: 'n'
    }, {
      c: [124, 80, 8],
      f: 'r',
      s: 0
    }];
    L.I.tijeras = [{
      c: [64, 150, 26],
      f: 'b'
    }, {
      c: [136, 150, 26],
      f: 'b'
    }, {
      d: 'M 80 130 L 146 28',
      w: 1.2
    }, {
      d: 'M 120 130 L 54 28',
      w: 1.2
    }, {
      c: [100, 100, 5],
      f: 't',
      s: 0
    }];
    L.I.dosMicros = [{
      r: [30, 26, 46, 76, 23],
      f: 'a'
    }, {
      d: 'M 53 102 L 53 156 M 32 158 L 74 158'
    }, {
      r: [124, 26, 46, 76, 23],
      f: 'a'
    }, {
      d: 'M 147 102 L 147 156 M 126 158 L 168 158'
    }, {
      d: 'M 22 70 C 22 100 36 112 53 112 M 178 70 C 178 100 164 112 147 112',
      w: 0.8
    }];
    L.I.exportar = [{
      d: 'M 36 104 L 36 172 L 164 172 L 164 104',
      f: 'n'
    }, {
      d: 'M 100 138 L 100 28',
      w: 1.2
    }, {
      d: 'M 64 62 L 100 26 L 136 62',
      w: 1.2
    }];
    L.I.suscriptor = [{
      c: [100, 70, 34],
      f: 'b'
    }, {
      d: 'M 40 170 C 40 128 66 110 100 110 C 134 110 160 128 160 170 Z',
      f: 'b'
    }, {
      c: [152, 52, 26],
      f: 'a'
    }, {
      d: 'M 152 40 L 152 64 M 140 52 L 164 52',
      w: 0.8
    }];
  }

  /* =========================================================
     ESCENAS
     ========================================================= */

  function Marco(props) {
    var p = props.p;
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: p.T,
      at: p.at,
      dur: p.dur,
      fondo: p.fondo || props.fondo,
      dividida: p.dividida,
      empuje: p.empuje == null ? props.empuje : p.empuje
    }, props.children);
  }

  // rotulo chico arriba a la izquierda (contexto)
  function Encabezado(props) {
    var T = props.T;
    var pp = prog(T, props.c, 0.5, Easing.easeOutQuart);
    if (pp <= 0) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: props.x || 110,
        top: props.y || 92,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        clipPath: 'inset(0 ' + ((1 - pp) * 100).toFixed(1) + '% 0 0)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: YEL,
        color: INK,
        fontFamily: F,
        fontWeight: 800,
        fontSize: 30,
        letterSpacing: '0.06em',
        padding: '8px 18px 10px',
        borderRadius: 8,
        textTransform: 'uppercase',
        whiteSpace: 'nowrap'
      }
    }, props.txt), props.sub ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 24,
        color: props.oscuro ? 'rgba(255,255,255,0.6)' : 'rgba(20,17,15,0.55)',
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap'
      }
    }, props.sub) : null);
  }

  // curva a pantalla completa; con la cara en pip deja libre la esquina de abajo a la derecha
  function EscCurva(props) {
    var T = props.T,
      at = props.at;
    var hayT = !!props.titulo;
    var x = 230,
      y = hayT ? 380 : 260,
      w = props.w || (props.pip ? 1130 : 1480),
      h = hayT ? 480 : 580;
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement(Encabezado, {
      T: T,
      c: at + 0.05,
      txt: props.encabezado || 'Suscriptores',
      sub: props.fuente
    }), hayT ? /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 220,
      c: props.cTitulo || at + 0.15,
      tiempos: props.tiempos,
      ancla: "izq",
      tam: 1.0,
      marcadas: props.marcadas
    }, props.titulo) : null, /*#__PURE__*/React.createElement(Curva, {
      T: T,
      c: at,
      x: x,
      y: y,
      w: w,
      h: h,
      datos: props.datos,
      dmin: props.dmin,
      dmax: props.dmax,
      vmin: props.vmin,
      vmax: props.vmax,
      avance: props.avance,
      meta: props.meta,
      banda: props.banda,
      marcas: props.marcas,
      grilla: props.grilla
    }));
  }

  // 1 a 3 telefonos con sus clips
  function EscTelefonos(props) {
    var T = props.T,
      at = props.at,
      dur = props.dur;
    var tels = props.telefonos || [];
    var n = tels.length;
    var w = props.w || (n === 1 ? 400 : 340);
    var paso = n === 1 ? 0 : n === 2 ? 470 : 430;
    var cx = props.cx || (props.pip ? 860 : 960);
    var hayTitulo = !!props.titulo;
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, props.encabezado ? /*#__PURE__*/React.createElement(Encabezado, {
      T: T,
      c: at + 0.05,
      txt: props.encabezado,
      sub: props.sub
    }) : null, hayTitulo ? /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: props.tx || cx,
      y: props.ty || 140,
      c: props.cTitulo || at + 0.1,
      tam: props.tamTitulo || 0.8,
      marcadas: props.marcadas,
      ancla: props.anclaTitulo
    }, props.titulo) : null, tels.map(function (tl, i) {
      var x = cx + (i - (n - 1) / 2) * paso;
      var y = (hayTitulo ? 610 : 540) + (n > 1 && i !== (n - 1) / 2 ? 30 : 0);
      return /*#__PURE__*/React.createElement(Telefono, {
        key: i,
        T: T,
        x: x,
        y: y,
        w: w,
        c: tl.c == null ? at + 0.1 + i * 0.18 : tl.c,
        s: tl.s,
        clip: tl.clip,
        cClip: tl.cClip,
        bucle: tl.bucle,
        rot: tl.rot == null ? (i - (n - 1) / 2) * 4 : tl.rot,
        giro: tl.giro == null ? (i - (n - 1) / 2) * -14 : tl.giro,
        rotulo: tl.rotulo,
        cRotulo: tl.cRotulo
      }, tl.encima ? tl.encima(T) : null);
    }), props.extra ? props.extra(T) : null);
  }

  // "1 suscriptor = 1 flexion": cada toque al boton, una flexion y los dos contadores suben
  function EscIgualdad(props) {
    var T = props.T,
      at = props.at,
      dur = props.dur;
    var c0 = props.cToques == null ? at + dur * 0.35 : props.cToques;
    var per = props.periodo || 1.05;
    var n = T < c0 ? 0 : Math.floor((T - c0) / per) + 1;
    var u = (T - c0) / per;
    var kF = T < c0 ? 0 : kFlexion(u);
    // el cursor llega al boton y toca al principio de cada ciclo
    var fase = T < c0 ? 1 : u - Math.floor(u);
    var toque = fase < 0.18 ? Easing.easeOutCubic(1 - fase / 0.18) : 0;
    for (var i = 0; i < 6; i++) {
      sonido('click', c0 + i * per, 0.45);
    }
    var pe = prog(T, props.cFila == null ? at + 0.1 : props.cFila, 0.6, Easing.easeOutQuart);
    var cuentaEstilo = {
      fontFamily: F,
      fontWeight: 900,
      fontSize: 92,
      letterSpacing: '-0.04em',
      color: INK,
      fontVariantNumeric: 'tabular-nums'
    };
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 190,
      c: props.cTitulo == null ? at + 0.1 : props.cTitulo,
      tiempos: props.tiempos,
      tam: 1.05,
      marcadas: props.marcadas || ['flexión']
    }, props.titulo || '1 suscriptor = 1 flexión'), /*#__PURE__*/React.createElement(E.Pos, {
      x: 520,
      y: 560,
      e: entra(T, at + 0.25, {
        dy: 60,
        blur: 10
      }),
      dy: deriva(T, 0.1, 3)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 40
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement(Boton, {
      tam: 1.5,
      tocado: n > 0 && fase < 0.85,
      escala: 1 - 0.06 * toque
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: '62%',
        top: '58%',
        transform: 'translate(' + (fase < 0.18 ? 0 : 40 * Easing.easeInOutCubic(clamp((fase - 0.6) / 0.4, 0, 1))) + 'px,' + (fase < 0.18 ? 0 : 30 * Easing.easeInOutCubic(clamp((fase - 0.6) / 0.4, 0, 1))) + 'px)'
      }
    }, /*#__PURE__*/React.createElement(Cursor, {
      s: 1.3
    }))), /*#__PURE__*/React.createElement("div", {
      style: cuentaEstilo
    }, '+' + n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 30,
        letterSpacing: '0.1em',
        color: 'rgba(20,17,15,0.55)'
      }
    }, n === 1 ? 'SUSCRIPTOR NUEVO' : 'SUSCRIPTORES NUEVOS'))), /*#__PURE__*/React.createElement(E.Pos, {
      x: 960,
      y: 560,
      e: entra(T, at + 0.35, {
        dy: 0,
        blur: 8,
        desde: 0.3
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 170,
        color: INK,
        lineHeight: 1
      }
    }, "=")), /*#__PURE__*/React.createElement(E.Pos, {
      x: 1420,
      y: 540,
      e: entra(T, at + 0.45, {
        dy: 60,
        blur: 10
      }),
      dy: deriva(T, 0.5, 3)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 22
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 520,
        height: 230,
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 10,
        top: 222 - 288 * 1.9
      }
    }, /*#__PURE__*/React.createElement(L.E.Monigote, {
      tam: 300 * 1.9,
      pose: {
        de: POSES.arriba,
        a: POSES.abajo,
        k: kF
      },
      p: pe,
      grosor: 7
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 222,
        height: 9,
        borderRadius: 5,
        background: 'rgba(20,17,15,0.16)'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: cuentaEstilo
    }, n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 30,
        letterSpacing: '0.1em',
        color: 'rgba(20,17,15,0.55)'
      }
    }, n === 1 ? 'FLEXIÓN' : 'FLEXIONES'))));
  }

  // lo que tenia en mente (la superproduccion) contra la idea simple que funciono
  function EscPlan(props) {
    var T = props.T,
      at = props.at,
      dur = props.dur;
    var items = props.items || [];
    var cS = props.cSimple;
    var apaga = Easing.easeInOutCubic(clamp((T - cS) / 0.6, 0, 1));
    var cItems = props.cItems == null ? at + 0.4 : props.cItems;
    var pasoItems = props.pasoItems || 0.32;
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement(E.Pos, {
      x: 560,
      y: 560,
      e: entra(T, at + 0.1, {
        dy: 50,
        blur: 10,
        dur: 0.7
      }),
      dy: deriva(T, 0.2, 3),
      rot: -2
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 640,
        background: BLANCO,
        borderRadius: 30,
        boxShadow: SOMBRA,
        padding: '44px 52px 40px',
        opacity: 1 - 0.55 * apaga,
        filter: apaga > 0.01 ? 'grayscale(' + apaga.toFixed(2) + ')' : undefined,
        transform: 'scale(' + (1 - 0.06 * apaga).toFixed(3) + ')'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 26,
        letterSpacing: '0.12em',
        color: 'rgba(20,17,15,0.55)',
        marginBottom: 22
      }
    }, props.tituloPlan || 'LO QUE TENÍA EN MENTE'), items.map(function (it, i) {
      var c = cItems + i * pasoItems;
      var pi = prog(T, c, 0.45, Easing.easeOutQuart);
      sonido('pop', c, 0.22);
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          padding: '12px 0',
          borderTop: i ? '2px solid rgba(20,17,15,0.08)' : 'none',
          opacity: pi,
          transform: 'translateX(' + ((1 - pi) * 40).toFixed(1) + 'px)'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 34,
          height: 34,
          borderRadius: 8,
          border: '4px solid ' + INK,
          flex: 'none'
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 800,
          fontSize: 44,
          letterSpacing: '-0.02em',
          color: INK
        }
      }, it));
    }))), T >= cS - 0.05 ? /*#__PURE__*/React.createElement(E.Pos, {
      x: 1360,
      y: 540,
      e: entra(T, cS, {
        dy: 60,
        blur: 12,
        desde: 0.12,
        dur: 0.6,
        ease: mov.suave
      }),
      dy: deriva(T, 0.7, 4),
      rot: 2
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 600,
        background: YEL,
        borderRadius: 30,
        boxShadow: SOMBRA,
        padding: '48px 52px 54px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 26,
        letterSpacing: '0.12em',
        color: INK,
        marginBottom: 26
      }
    }, props.tituloSimple || 'LO QUE FUNCIONÓ'), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 84,
        lineHeight: 1,
        letterSpacing: '-0.04em',
        color: INK
      }
    }, props.simple), props.subSimple ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 700,
        fontSize: 36,
        color: INK,
        marginTop: 24,
        opacity: 0.8
      }
    }, props.subSimple) : null)) : null, T >= cS ? /*#__PURE__*/React.createElement(E.Check, {
      T: T,
      x: 1600,
      y: 300,
      c: cS + 0.35,
      tam: 120
    }) : null);
  }

  // la meta del ano: el numero y la barra que se pasa
  function EscMeta(props) {
    var T = props.T,
      at = props.at;
    var cB = props.cBarra == null ? at + 0.3 : props.cBarra;
    var cP = props.cPasa;
    var k2 = Easing.easeOutCubic(clamp((T - cP) / 1.0, 0, 1));
    var k1 = Easing.easeInOutCubic(clamp((T - cB - 0.2) / 1.4, 0, 1));
    var v = k2 > 0 ? lerp(props.meta, props.valor, k2) : props.meta * k1;
    var pct = Math.round(100 * v / props.meta);
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement(Encabezado, {
      T: T,
      c: at + 0.05,
      txt: props.encabezado || 'Meta del año',
      sub: props.fuente
    }), /*#__PURE__*/React.createElement(E.Pos, {
      x: 160,
      y: 470,
      e: entra(T, at + 0.15, {
        dy: 40,
        blur: 10
      }),
      ancla: "izq",
      dy: deriva(T, 0.3, 2)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'baseline',
        gap: 30
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 260,
        letterSpacing: '-0.05em',
        lineHeight: 0.9,
        color: INK,
        fontVariantNumeric: 'tabular-nums'
      }
    }, formato(v)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 800,
        fontSize: 64,
        letterSpacing: '-0.02em',
        color: INK
      }
    }, props.unidad || 'suscriptores'))), k2 > 0 ? /*#__PURE__*/React.createElement(E.Pos, {
      x: props.pip ? 1220 : 1560,
      y: 350,
      e: entra(T, cP + 0.6, {
        dy: 0,
        blur: 6,
        desde: 0.4,
        ease: mov.suave
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: GRN,
        color: BLANCO,
        fontFamily: F,
        fontWeight: 900,
        fontSize: 80,
        letterSpacing: '-0.03em',
        padding: '10px 30px 16px',
        borderRadius: 20,
        boxShadow: SOMBRA_CHICA,
        transform: 'rotate(-4deg)'
      }
    }, pct + ' %')) : null, /*#__PURE__*/React.createElement(Meta, {
      T: T,
      x: props.pip ? 760 : 960,
      y: 790,
      w: props.pip ? 1220 : 1500,
      c: cB,
      cPasa: cP,
      meta: props.meta,
      valor: props.valor,
      tope: props.tope,
      txtMeta: props.txtMeta,
      mudo: props.mudo
    }));
  }

  // la serie: tarjetas "PARTE n" que se reparten en una grilla
  function EscSerie(props) {
    var T = props.T,
      at = props.at,
      dur = props.dur;
    var n = props.n || 14;
    var cols = props.columnas || 7;
    var c0 = props.cTarjetas == null ? at + 0.3 : props.cTarjetas;
    var paso = props.paso || 0.12;
    var tw = 190,
      th = 250,
      gx = 26,
      gy = 30;
    var filas = Math.ceil(n / cols);
    var x0 = 960 - (cols * tw + (cols - 1) * gx) / 2;
    var y0 = 610 - (filas * th + (filas - 1) * gy) / 2;
    var cuenta = Math.min(n, Math.max(0, Math.floor((T - c0) / paso) + 1));
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 960,
      y: 150,
      c: props.cTitulo == null ? at + 0.1 : props.cTitulo,
      tam: 0.9,
      marcadas: props.marcadas
    }, props.titulo), Array.apply(null, Array(n)).map(function (_, i) {
      var c = c0 + i * paso;
      var pi = prog(T, c, 0.5, mov.suave);
      if (pi <= 0) return null;
      if (i < 10) sonido('pop', c, 0.16);
      var x = x0 + i % cols * (tw + gx),
        y = y0 + Math.floor(i / cols) * (th + gy);
      var dudosa = props.dudosas && i >= n - props.dudosas;
      var kF = kFlexion((T - c) * 0.9 + i * 0.37);
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: x,
          top: y,
          width: tw,
          height: th,
          opacity: pi,
          transform: 'translateY(' + ((1 - pi) * 60).toFixed(1) + 'px) scale(' + (0.85 + 0.15 * pi).toFixed(3) + ') rotate(' + ((hash('s' + i) - 0.5) * 5).toFixed(2) + 'deg)',
          background: dudosa ? 'transparent' : BLANCO,
          border: dudosa ? '4px dashed rgba(20,17,15,0.35)' : 'none',
          borderRadius: 20,
          boxShadow: dudosa ? 'none' : SOMBRA_CHICA,
          overflow: 'hidden'
        }
      }, dudosa ? null : /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: th - 64
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: 95 - 127 * 0.82,
          top: 128 - 288 * 0.82
        }
      }, /*#__PURE__*/React.createElement(L.E.Monigote, {
        tam: 300 * 0.82,
        pose: {
          de: POSES.arriba,
          a: POSES.abajo,
          k: kF
        },
        grosor: 11
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: 14,
          right: 14,
          top: 130,
          height: 5,
          borderRadius: 3,
          background: 'rgba(20,17,15,0.14)'
        }
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 64,
          background: dudosa ? 'transparent' : YEL,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: F,
          fontWeight: 900,
          fontSize: 30,
          letterSpacing: '0.02em',
          color: INK
        }
      }, 'PARTE ' + (i + 1)));
    }), /*#__PURE__*/React.createElement(E.Pos, {
      x: 960,
      y: 1010,
      e: entra(T, c0, {
        dy: 20,
        blur: 6
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 30,
        letterSpacing: '0.12em',
        color: 'rgba(20,17,15,0.6)'
      }
    }, (props.pie || '{n} VIDEOS').replace('{n}', String(cuenta)))));
  }

  /* ---------------- 10 buenos contra 100 hechos ---------------- */

  // "en vez de pensar en 10 videos buenos, hay que hacer 100": 10 casillas
  // amarillas; en c100 el "10 buenos" se tacha y la grilla se llena hasta 100
  function EscCien(props) {
    var T = props.T,
      at = props.at;
    var c10 = props.c10 == null ? at + 0.2 : props.c10,
      c100 = props.c100;
    var pip = !!props.pip;
    var lado = pip ? 52 : 62,
      gap = pip ? 10 : 12,
      n = 10;
    var gx = pip ? 770 : 1010,
      gy = 540 - (n * lado + (n - 1) * gap) / 2;
    var llenas = T < c100 ? 0 : Math.min(100, 10 + Math.floor((T - c100 - 0.25) / 0.014));
    var cuenta = T < c100 ? 10 : Math.max(10, llenas);
    if (!props.mudo) {
      sonido('subida', c100 + 0.2, 0.45);
      sonido('ding', c100 + 0.25 + 90 * 0.014, 0.5);
    }
    var celdas = [];
    for (var i = 0; i < 100; i++) {
      var fila = Math.floor(i / n),
        col = i % n;
      var x = gx + col * (lado + gap),
        y = gy + fila * (lado + gap);
      var buena = i < 10;
      var c = buena ? c10 + i * 0.06 : c100 + 0.25 + (i - 10) * 0.014;
      var pi = prog(T, c, 0.35, mov.suave);
      var vacia = !buena && T < c;
      var bg = buena ? YEL : hash('c' + i) > 0.72 ? YEL : BLANCO;
      celdas.push(/*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: x,
          top: y,
          width: lado,
          height: lado,
          borderRadius: 12,
          background: vacia ? 'transparent' : bg,
          border: vacia ? '3px dashed rgba(20,17,15,0.16)' : '4px solid ' + INK,
          boxSizing: 'border-box',
          opacity: vacia ? 1 : pi,
          transform: 'scale(' + (vacia ? 1 : 0.5 + 0.5 * pi).toFixed(3) + ')'
        }
      }));
    }
    var tacha = prog(T, c100, 0.35, Easing.easeOutQuart);
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, celdas, /*#__PURE__*/React.createElement(E.Pos, {
      x: 150,
      y: 420,
      e: entra(T, at + 0.1, {
        dy: 40,
        blur: 10
      }),
      ancla: "izq",
      dy: deriva(T, 0.2, 2)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: pip ? 250 : 300,
        letterSpacing: '-0.06em',
        lineHeight: 0.85,
        color: INK,
        fontVariantNumeric: 'tabular-nums'
      }
    }, cuenta)), /*#__PURE__*/React.createElement(E.Pos, {
      x: 160,
      y: 640,
      e: entra(T, at + 0.2, {
        dy: 30,
        blur: 8
      }),
      ancla: "izq"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        fontFamily: F,
        fontWeight: 900,
        fontSize: pip ? 70 : 84,
        letterSpacing: '-0.03em',
        color: INK,
        whiteSpace: 'nowrap'
      }
    }, T < c100 + 0.3 ? /*#__PURE__*/React.createElement("span", null, "v\xEDdeos ", /*#__PURE__*/React.createElement("span", {
      style: {
        background: YEL,
        padding: '0 14px',
        borderRadius: 10
      }
    }, "buenos")) : /*#__PURE__*/React.createElement("span", null, "v\xEDdeos ", /*#__PURE__*/React.createElement("span", {
      style: {
        background: YEL,
        padding: '0 14px',
        borderRadius: 10
      }
    }, "hechos")), T >= c100 && T < c100 + 0.3 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: -6,
        top: '52%',
        height: 14,
        borderRadius: 7,
        background: RED,
        width: 104 * tacha + '%',
        transform: 'rotate(-3deg)'
      }
    }) : null)), /*#__PURE__*/React.createElement(E.Pos, {
      x: 160,
      y: 760,
      e: entra(T, c100 + 0.5, {
        dy: 20,
        blur: 6
      }),
      ancla: "izq"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: pip ? 24 : 30,
        letterSpacing: '0.12em',
        color: 'rgba(20,17,15,0.55)',
        maxWidth: pip ? 560 : undefined
      }
    }, props.pie || 'BUENOS O MALOS')));
  }

  /* ---------------- la linea del ano ---------------- */

  // eje de meses con hitos: { d0, d1, titulo, sub, img | clip, c, arriba, vertical }
  // avance = [[t, dia]] hasta donde llega la linea; foco = el hito que manda
  function EscLinea(props) {
    var T = props.T,
      at = props.at;
    var dmin = props.dmin == null ? 0 : props.dmin,
      dmax = props.dmax == null ? 365 : props.dmax;
    var x0 = 170,
      x1 = props.pip ? 1370 : 1750,
      y = props.y || 830;
    var X = function (d) {
      return x0 + (d - dmin) / (dmax - dmin) * (x1 - x0);
    };
    var pe = prog(T, at, 0.7, Easing.easeOutQuart);
    var dia = diaEn(T, props.avance);
    var xa = dia == null ? x0 : X(Math.min(dia, dmax));
    var hitos = props.hitos || [];
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, props.titulo ? /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 140,
      c: props.cTitulo || at + 0.1,
      ancla: "izq",
      tam: 0.95,
      marcadas: props.marcadas
    }, props.titulo) : null, props.encabezado ? /*#__PURE__*/React.createElement(Encabezado, {
      T: T,
      c: at + 0.05,
      txt: props.encabezado,
      sub: props.fuente,
      y: 56
    }) : null, /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("line", {
      x1: x0,
      x2: x0 + (x1 - x0) * pe,
      y1: y,
      y2: y,
      stroke: "rgba(20,17,15,0.16)",
      strokeWidth: "8",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("line", {
      x1: x0,
      x2: xa,
      y1: y,
      y2: y,
      stroke: INK,
      strokeWidth: "8",
      strokeLinecap: "round"
    }), MESES.map(function (m, i) {
      var d = DIA_MES[i];
      if (d < dmin || d > dmax) return null;
      return /*#__PURE__*/React.createElement("g", {
        key: m,
        opacity: pe
      }, /*#__PURE__*/React.createElement("line", {
        x1: X(d),
        x2: X(d),
        y1: y - 12,
        y2: y + 12,
        stroke: INK,
        strokeWidth: "3",
        opacity: "0.5"
      }), /*#__PURE__*/React.createElement("text", {
        x: X(d) + 8,
        y: y + 52,
        fontFamily: F_MONO,
        fontWeight: "500",
        fontSize: "28",
        fill: "rgba(20,17,15,0.6)"
      }, m));
    }), hitos.map(function (h, i) {
      var ph = prog(T, h.c, 0.5, Easing.easeOutQuart);
      if (ph <= 0) return null;
      var a = X(h.d0),
        b = h.d1 == null ? a : X(h.d1);
      var apagado = props.foco != null && props.foco !== i;
      return /*#__PURE__*/React.createElement("g", {
        key: 'h' + i,
        opacity: apagado ? 0.35 : 1
      }, b > a + 2 ? /*#__PURE__*/React.createElement("rect", {
        x: a,
        y: y - 16,
        width: (b - a) * ph,
        height: 32,
        rx: 16,
        fill: h.color === 'rojo' ? RED : YEL,
        stroke: INK,
        strokeWidth: "4"
      }) : /*#__PURE__*/React.createElement("circle", {
        cx: a,
        cy: y,
        r: 16 * ph,
        fill: h.color === 'rojo' ? RED : YEL,
        stroke: INK,
        strokeWidth: "5"
      }), /*#__PURE__*/React.createElement("line", {
        x1: (a + b) / 2,
        x2: (a + b) / 2,
        y1: y - 22,
        y2: y - 22 - (h.alto || 90) * ph,
        stroke: INK,
        strokeWidth: "3",
        strokeDasharray: "6 8"
      }));
    }), dia != null ? /*#__PURE__*/React.createElement("circle", {
      cx: xa,
      cy: y,
      r: 13 + 2 * Math.sin(T * 5),
      fill: BLANCO,
      stroke: INK,
      strokeWidth: "6"
    }) : null), hitos.map(function (h, i) {
      var a = X(h.d0),
        b = h.d1 == null ? a : X(h.d1);
      var cx = h.x == null ? (a + b) / 2 : h.x;
      var apagado = props.foco != null && props.foco !== i;
      var e = junta(entra(T, h.c + 0.1, {
        dy: 50,
        blur: 10,
        desde: 0.1,
        dur: 0.7,
        ease: mov.suave
      }), sale(T, h.s));
      if (e.opacity <= 0.002) return null;
      var vertical = !!h.vertical;
      var w = h.w || (vertical ? 230 : 420),
        mh = vertical ? w * 16 / 9 : w * 9 / 16;
      return /*#__PURE__*/React.createElement(E.Pos, {
        key: 't' + i,
        x: cx,
        y: y - 22 - (h.alto || 90) - 20,
        e: e,
        ancla: "abajo",
        dy: deriva(T, hash('lt' + i), 3),
        rot: h.rot || 0
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          transform: 'scale(' + (apagado ? 0.9 : 1) + ')',
          transformOrigin: '50% 100%',
          opacity: apagado ? 0.45 : 1,
          filter: apagado ? 'grayscale(1)' : undefined
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: w,
          background: BLANCO,
          borderRadius: 22,
          padding: 12,
          boxShadow: SOMBRA
        }
      }, h.img || h.clip ? /*#__PURE__*/React.createElement("div", {
        style: {
          width: w - 24,
          height: mh - 24 * (vertical ? 16 / 9 : 9 / 16),
          borderRadius: 14,
          overflow: 'hidden',
          background: '#2A2522'
        }
      }, h.clip ? /*#__PURE__*/React.createElement(Clip, {
        T: T,
        clip: h.clip,
        c: h.cClip == null ? h.c : h.cClip,
        bucle: true
      }) : /*#__PURE__*/React.createElement("img", {
        src: h.img,
        alt: "",
        style: {
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: h.foco || '50% 50%'
        }
      })) : null, /*#__PURE__*/React.createElement("div", {
        style: {
          padding: '14px 8px 6px',
          fontFamily: F,
          fontWeight: 900,
          fontSize: h.tam || 36,
          lineHeight: 1.05,
          letterSpacing: '-0.02em',
          color: INK
        }
      }, h.titulo), h.sub ? /*#__PURE__*/React.createElement("div", {
        style: {
          padding: '2px 8px 6px',
          fontFamily: F_MONO,
          fontWeight: 500,
          fontSize: 22,
          letterSpacing: '0.06em',
          color: 'rgba(20,17,15,0.6)',
          textTransform: 'uppercase'
        }
      }, h.sub) : null)));
    }), props.extra ? props.extra(T) : null);
  }

  /* ---------------- vistas por video ---------------- */

  // barras horizontales con la miniatura: { img, titulo, vistas, txt, c, color }
  function EscVistas(props) {
    var T = props.T,
      at = props.at;
    var items = props.items || [];
    var max = props.max || Math.max.apply(null, items.map(function (it) {
      return it.vistas;
    }));
    var xb = 820,
      wb = props.pip ? 560 : 900;
    var alto = 190,
      y0 = 540 - (items.length - 1) * alto / 2 + 40;
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement(Encabezado, {
      T: T,
      c: at + 0.05,
      txt: props.encabezado || 'Vistas por vídeo',
      sub: props.fuente
    }), props.titulo ? /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 190,
      c: props.cTitulo || at + 0.15,
      ancla: "izq",
      tam: 0.9,
      marcadas: props.marcadas
    }, props.titulo) : null, items.map(function (it, i) {
      var y = y0 + i * alto;
      var e = entra(T, it.c, {
        dy: 0,
        dx: -60,
        blur: 10,
        dur: 0.6
      });
      var pb = prog(T, it.c + 0.3, 1.0, Easing.easeOutCubic);
      if (!props.mudo) sonido('pop', it.c, 0.25);
      var wv = Math.max(8, wb * it.vistas / max) * pb;
      var color = it.color === 'rojo' ? RED : it.color === 'gris' ? GRY : YEL;
      return /*#__PURE__*/React.createElement(E.Pos, {
        key: i,
        x: 110,
        y: y,
        e: e,
        ancla: "izq",
        dy: deriva(T, hash('v' + i), 2)
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 30
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 256,
          height: 144,
          borderRadius: 14,
          overflow: 'hidden',
          boxShadow: SOMBRA_CHICA,
          flex: 'none',
          background: '#2A2522'
        }
      }, /*#__PURE__*/React.createElement("img", {
        src: it.img,
        alt: "",
        style: {
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover'
        }
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          width: xb - 110 - 256 - 60,
          fontFamily: F,
          fontWeight: 800,
          fontSize: 38,
          lineHeight: 1.05,
          letterSpacing: '-0.02em',
          color: INK
        }
      }, it.titulo), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'relative',
          height: 64,
          width: wv,
          borderRadius: 14,
          background: color,
          border: '4px solid ' + INK,
          boxSizing: 'border-box',
          flex: 'none'
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 900,
          fontSize: 54,
          letterSpacing: '-0.03em',
          color: INK,
          opacity: clamp((pb - 0.2) / 0.3, 0, 1),
          whiteSpace: 'nowrap'
        }
      }, it.txt, /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: F_MONO,
          fontWeight: 500,
          fontSize: 24,
          letterSpacing: '0.08em',
          color: 'rgba(20,17,15,0.55)',
          marginLeft: 12
        }
      }, "VISTAS"))));
    }));
  }

  /* ---------------- ellos con equipo, yo solo ---------------- */

  var TAREAS = [['lista', 'Guion'], ['celular', 'Grabar'], ['laptop', 'Edición'], ['tv', 'Miniatura']];
  function EscEquipo(props) {
    var T = props.T,
      at = props.at;
    var cE = props.cEllos == null ? at + 0.2 : props.cEllos,
      cY = props.cYo;
    var pd = prog(T, cY - 0.1, 0.6, Easing.easeInOutCubic);
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 480,
      y: 170,
      c: cE,
      dir: "arriba",
      tam: 1.2
    }, props.ellos || 'Ellos'), TAREAS.map(function (tr, i) {
      var x = 150 + i * 220,
        c = cE + 0.2 + i * 0.16;
      return /*#__PURE__*/React.createElement(React.Fragment, {
        key: i
      }, /*#__PURE__*/React.createElement(E.Icono, {
        T: T,
        n: tr[0],
        x: x + 70,
        y: 420,
        c: c,
        tam: 120
      }), /*#__PURE__*/React.createElement(E.Figura, {
        T: T,
        x: x + 70,
        y: 760,
        c: c + 0.1,
        tam: 260,
        pose: "depie",
        grosor: 9
      }), /*#__PURE__*/React.createElement(E.Texto, {
        T: T,
        x: x + 70,
        y: 830,
        c: c + 0.2,
        mono: true,
        tam: 0.75,
        mayus: true
      }, tr[1]));
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 1040,
        top: 220,
        width: 7,
        height: 680 * pd,
        background: INK,
        borderRadius: 4,
        opacity: 0.85
      }
    }), T >= cY - 0.05 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1460,
      y: 170,
      c: cY,
      dir: "arriba",
      tam: 1.2,
      fondo: "amarillo"
    }, props.yo || 'Yo'), /*#__PURE__*/React.createElement(E.Figura, {
      T: T,
      x: 1460,
      y: 760,
      c: cY + 0.1,
      tam: 300,
      pose: "depie",
      grosor: 9
    }), TAREAS.map(function (tr, i) {
      var ang = -Math.PI / 2 + (i - 1.5) * 0.75 + Math.sin(T * 0.8 + i) * 0.05;
      var x = 1460 + Math.cos(ang) * 290,
        y = 560 + Math.sin(ang) * 250;
      return /*#__PURE__*/React.createElement(E.Icono, {
        key: 'y' + i,
        T: T,
        n: tr[0],
        x: x,
        y: y,
        c: cY + 0.3 + i * 0.14,
        tam: 110
      });
    }), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: 1460,
      y: 840,
      c: cY + 0.9,
      mono: true,
      tam: 0.75,
      mayus: true
    }, props.pieYo || 'todo, en el tiempo libre')) : null);
  }

  /* ---------------- calidad o cantidad ---------------- */

  function EscBalanza(props) {
    var T = props.T,
      at = props.at;
    var ang = 0;
    var kq = Easing.easeInOutCubic(clamp((T - props.cCalidad) / 0.7, 0, 1));
    var kc = Easing.easeInOutCubic(clamp((T - props.cCantidad) / 0.7, 0, 1));
    var ka = props.cAccion ? Easing.easeInOutCubic(clamp((T - props.cAccion) / 0.8, 0, 1)) : 0;
    ang = -9 * kq + 18 * kc - 9 * ka + Math.sin(T * 1.6) * 0.8;
    var pip = !!props.pip;
    var cx = pip ? 700 : 960,
      cy = 440,
      brazo = pip ? 430 : 520;
    var rad = ang * Math.PI / 180;
    var pL = [cx - Math.cos(rad) * brazo, cy - Math.sin(rad) * brazo],
      pR = [cx + Math.cos(rad) * brazo, cy + Math.sin(rad) * brazo];
    var pe = prog(T, at, 0.8, Easing.easeOutQuart);
    var plato = function (p, txt, ico, c, k) {
      return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
        width: ANCHO,
        height: ALTO,
        style: {
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement("path", {
        d: 'M ' + p[0] + ' ' + p[1] + ' L ' + (p[0] - 120) + ' ' + (p[1] + 170) + ' M ' + p[0] + ' ' + p[1] + ' L ' + (p[0] + 120) + ' ' + (p[1] + 170),
        stroke: INK,
        strokeWidth: "4",
        opacity: pe
      }), /*#__PURE__*/React.createElement("path", {
        d: 'M ' + (p[0] - 170) + ' ' + (p[1] + 170) + ' Q ' + p[0] + ' ' + (p[1] + 250) + ' ' + (p[0] + 170) + ' ' + (p[1] + 170) + ' Z',
        fill: k > 0.5 ? YEL : BLANCO,
        stroke: INK,
        strokeWidth: "7",
        strokeLinejoin: "round",
        opacity: pe
      })), /*#__PURE__*/React.createElement(E.Icono, {
        T: T,
        n: ico,
        x: p[0],
        y: p[1] + 90,
        c: c,
        tam: 130,
        quieto: true
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: p[0],
          top: p[1] + 250,
          transform: 'translateX(-50%)',
          fontFamily: F,
          fontWeight: 900,
          fontSize: 64,
          letterSpacing: '-0.02em',
          color: INK,
          opacity: pe,
          whiteSpace: 'nowrap'
        }
      }, txt));
    };
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + cx + ' ' + cy + ' L ' + cx + ' 900 M ' + (cx - 130) + ' 900 L ' + (cx + 130) + ' 900',
      stroke: INK,
      strokeWidth: "10",
      strokeLinecap: "round",
      opacity: pe
    }), /*#__PURE__*/React.createElement("line", {
      x1: pL[0],
      y1: pL[1],
      x2: pR[0],
      y2: pR[1],
      stroke: INK,
      strokeWidth: "12",
      strokeLinecap: "round",
      opacity: pe
    }), /*#__PURE__*/React.createElement("circle", {
      cx: cx,
      cy: cy,
      r: "22",
      fill: YEL,
      stroke: INK,
      strokeWidth: "7",
      opacity: pe
    })), plato(pL, props.izq || 'Calidad', 'trofeo', at + 0.2, kq * (1 - kc)), plato(pR, props.der || 'Cantidad', 'capas', at + 0.35, kc * (1 - ka)), props.cAccion ? /*#__PURE__*/React.createElement(E.Pos, {
      x: cx,
      y: 985,
      e: entra(T, props.cAccion + 0.3, {
        dy: 30,
        blur: 8
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: INK,
        color: BLANCO,
        fontFamily: F,
        fontWeight: 900,
        fontSize: 56,
        letterSpacing: '-0.02em',
        padding: '10px 30px 14px',
        borderRadius: 14
      }
    }, props.txtAccion || 'acción constante')) : null);
  }

  /* ---------------- el bucle del perfeccionista ---------------- */

  function EscBucle(props) {
    var T = props.T,
      at = props.at;
    var nodos = props.nodos || ['Idea', 'Un detalle', 'Otro detalle', 'Mejor mañana'];
    var cx = 700,
      cy = 590,
      r = 270;
    var pe = prog(T, at + 0.1, 0.9, Easing.easeInOutCubic);
    var vuelta = (T - at) * 0.55 % 1;
    var pts = nodos.map(function (_, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / nodos.length;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    });
    var aB = -Math.PI / 2 + vuelta * 2 * Math.PI;
    var cX = props.cX;
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, props.titulo ? /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 140,
      c: at + 0.1,
      ancla: "izq",
      tam: 0.95,
      marcadas: props.marcadas
    }, props.titulo) : null, /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: cx,
      cy: cy,
      r: r,
      fill: "none",
      stroke: INK,
      strokeWidth: "6",
      pathLength: 1,
      strokeDasharray: "1 1",
      strokeDashoffset: 1 - pe,
      opacity: "0.85"
    }), pe >= 1 ? /*#__PURE__*/React.createElement("circle", {
      cx: cx + Math.cos(aB) * r,
      cy: cy + Math.sin(aB) * r,
      r: "17",
      fill: YEL,
      stroke: INK,
      strokeWidth: "6"
    }) : null, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (cx + r + 40) + ' ' + cy + ' L 1360 ' + cy,
      stroke: INK,
      strokeWidth: "6",
      strokeDasharray: "4 18",
      strokeLinecap: "round",
      opacity: prog(T, at + 0.9, 0.5)
    })), nodos.map(function (n, i) {
      return /*#__PURE__*/React.createElement(E.Pos, {
        key: i,
        x: pts[i][0],
        y: pts[i][1],
        e: entra(T, at + 0.25 + i * 0.25, {
          dy: 20,
          blur: 8,
          desde: 0.3
        })
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          background: BLANCO,
          borderRadius: 16,
          boxShadow: SOMBRA_CHICA,
          padding: '10px 24px 14px',
          fontFamily: F,
          fontWeight: 800,
          fontSize: 44,
          letterSpacing: '-0.02em',
          color: INK,
          whiteSpace: 'nowrap',
          border: '4px solid ' + INK
        }
      }, n));
    }), /*#__PURE__*/React.createElement(E.Pos, {
      x: 1560,
      y: cy,
      e: entra(T, at + 0.8, {
        dy: 30,
        blur: 8
      }),
      dy: deriva(T, 0.4, 3)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: YEL,
        borderRadius: 22,
        padding: '22px 40px 28px',
        fontFamily: F,
        fontWeight: 900,
        fontSize: 78,
        letterSpacing: '-0.03em',
        color: INK,
        boxShadow: SOMBRA,
        opacity: cX && T > cX ? 0.55 : 1
      }
    }, props.meta || 'ACCIÓN')), cX ? /*#__PURE__*/React.createElement(E.Tacha, {
      T: T,
      x: 1360,
      y: cy,
      c: cX,
      tam: 120
    }) : null);
  }

  /* ---------------- lo que pide YouTube para monetizar ---------------- */

  function EscRequisitos(props) {
    var T = props.T,
      at = props.at;
    var c1 = props.cSubs == null ? at + 0.2 : props.cSubs,
      c2 = props.cHoras;
    var pip = !!props.pip,
      angosta = pip && !!c2;
    var xs = angosta ? [370, 1050, 710] : pip ? [700, 0, 0] : [560, 1360, 960];
    var tarjeta = function (x, c, num, txt, extra) {
      return /*#__PURE__*/React.createElement(E.Pos, {
        x: x,
        y: 520,
        e: entra(T, c, {
          dy: 60,
          blur: 12,
          dur: 0.7,
          ease: mov.suave
        }),
        dy: deriva(T, hash(txt), 4)
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: angosta ? 580 : 700,
          background: BLANCO,
          borderRadius: 30,
          boxShadow: SOMBRA,
          padding: angosta ? '40px 44px 44px' : '46px 54px 50px'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 900,
          fontSize: angosta ? 140 : 170,
          letterSpacing: '-0.05em',
          lineHeight: 0.9,
          color: INK
        }
      }, num), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 800,
          fontSize: angosta ? 44 : 52,
          letterSpacing: '-0.02em',
          color: INK,
          marginTop: 14
        }
      }, txt), extra));
    };
    var k = Easing.easeInOutCubic(clamp((T - c1 - 0.6) / 1.2, 0, 1));
    var hoy = props.hoy || 1173,
      meta = props.metaSubs || 5000;
    var barra = /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 36
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 34,
        borderRadius: 17,
        background: 'rgba(20,17,15,0.09)',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: '100%',
        width: (100 * hoy / meta * k).toFixed(2) + '%',
        background: YEL,
        borderRight: '4px solid ' + INK
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 26,
        letterSpacing: '0.08em',
        color: 'rgba(20,17,15,0.6)',
        marginTop: 16
      }
    }, 'HOY: ' + formato(Math.round(hoy * k))));
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement(Encabezado, {
      T: T,
      c: at + 0.05,
      txt: props.encabezado || 'Meta 2027',
      sub: props.sub
    }), tarjeta(xs[0], c1, formato(meta), 'suscriptores', barra), c2 ? tarjeta(xs[1], c2, '4.000', 'horas de reproducción', /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 26,
        letterSpacing: '0.08em',
        color: 'rgba(20,17,15,0.6)',
        marginTop: 36
      }
    }, props.pieHoras || 'PARA MONETIZAR')) : null, c2 ? /*#__PURE__*/React.createElement(E.Pos, {
      x: xs[2],
      y: 520,
      e: entra(T, c2 + 0.2, {
        dy: 0,
        blur: 6,
        desde: 0.3
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 120,
        color: INK
      }
    }, "+")) : null);
  }

  /* ---------------- un video por semana ---------------- */

  function EscSemanas(props) {
    var T = props.T,
      at = props.at;
    var c0 = props.cLlena == null ? at + 0.6 : props.cLlena;
    var paso = props.paso || 0.05;
    var pip = !!props.pip,
      cx = pip ? 720 : 960;
    var cols = 13,
      lado = pip ? 74 : 92,
      gap = pip ? 14 : 16;
    var x0 = cx - (cols * lado + (cols - 1) * gap) / 2,
      y0 = pip ? 380 : 360;
    var hechas = Math.max(0, Math.min(52, Math.floor((T - c0) / paso) + 1));
    if (!props.mudo) sonido('subida', c0, 0.4);
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: cx,
      y: 170,
      c: props.cTitulo || at + 0.1,
      tam: 1.05,
      marcadas: props.marcadas || ['semanal']
    }, props.titulo || '1 vídeo semanal'), Array.apply(null, Array(52)).map(function (_, i) {
      var x = x0 + i % cols * (lado + gap),
        y = y0 + Math.floor(i / cols) * (lado + gap);
      var on = i < hechas;
      var pi = on ? prog(T, c0 + i * paso, 0.3, mov.suave) : 0;
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: x,
          top: y,
          width: lado,
          height: lado,
          borderRadius: 18,
          boxSizing: 'border-box',
          border: on ? '5px solid ' + INK : '3px dashed rgba(20,17,15,0.2)',
          background: on ? YEL : 'transparent',
          transform: 'scale(' + (on ? 0.7 + 0.3 * pi : 1).toFixed(3) + ')',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: F_MONO,
          fontWeight: 600,
          fontSize: 22,
          color: on ? INK : 'rgba(20,17,15,0.3)'
        }
      }, i + 1);
    }), /*#__PURE__*/React.createElement(E.Pos, {
      x: cx,
      y: pip ? 820 : 900,
      e: entra(T, c0, {
        dy: 20,
        blur: 6
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 32,
        letterSpacing: '0.12em',
        color: 'rgba(20,17,15,0.6)'
      }
    }, (props.pie || '{n} DE 52 SEMANAS · 2027').replace('{n}', String(hechas)))));
  }

  /* ---------------- pantalla final con la camara al costado ---------------- */

  // para escena dividida (camara: 'izq'): dos huecos de video para la pantalla final de YouTube
  function EscFinal(props) {
    var T = props.T,
      at = props.at;
    var MARCA = global.MARCA;
    var hueco = function (y, c, txt) {
      return /*#__PURE__*/React.createElement(E.Pos, {
        x: 1360,
        y: y,
        e: entra(T, c, {
          dy: 40,
          blur: 10,
          dur: 0.6
        })
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 720,
          height: 405,
          borderRadius: 26,
          border: '5px dashed rgba(20,17,15,0.28)',
          background: 'rgba(20,17,15,0.04)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }
      }, /*#__PURE__*/React.createElement(E.Etiqueta, {
        tam: 0.9,
        dir: "ninguna"
      }, txt)));
    };
    sonido('marca', at + 0.05);
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, hueco(300, at + 0.2, props.txt1 || 'MIRA ESTE VÍDEO'), hueco(750, at + 0.35, props.txt2 || 'Y ESTE TAMBIÉN'), /*#__PURE__*/React.createElement(E.Pos, {
      x: 1360,
      y: 1020,
      e: entra(T, at + 0.5, {
        dy: 20
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 18
      }
    }, MARCA ? ['youtube', 'instagram', 'tiktok'].map(function (r) {
      return /*#__PURE__*/React.createElement(MARCA.Red, {
        key: r,
        red: r,
        s: 0.26
      });
    }) : null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 46,
        letterSpacing: '-0.03em',
        color: INK,
        marginLeft: 6
      }
    }, "@eltorvick"))));
  }

  /* =========================================================
     SEGUNDA PASADA (correcciones del autor a "El rumbo"): notas a mano,
     contador de suscriptores, pegatinas, redes enmarcadas, la mente que
     se resiste, like y compartir, la idea simple y la ciudad dibujada
     ========================================================= */

  var F_MANO = L.F_MANO || "'Caveat', cursive",
    F_COND = L.F_COND || "'Barlow Semi Condensed', sans-serif";
  function tono(c, def) {
    return L.COLOR && L.COLOR[c] || c || def;
  }

  // nota escrita a mano: cada renglon se escribe de izquierda a derecha y queda derivando
  function Nota(props) {
    var T = props.T,
      c = props.c;
    if (c == null || T < c) return null;
    var txt = String(props.children);
    var lineas = txt.split('\n');
    var largo = Math.max.apply(null, lineas.map(function (l) {
      return l.length;
    }));
    var dEsc = props.dur || clamp(largo * 0.05, 0.3, 0.85);
    var e = junta({
      p: 1,
      opacity: clamp((T - c) / 0.06, 0, 1),
      x: 0,
      y: 0,
      escala: 1,
      blur: 0
    }, sale(T, props.s));
    if (e.opacity <= 0.002) return null;
    var fs = 64 * (props.tam || 1);
    var color = tono(props.color, INK);
    return /*#__PURE__*/React.createElement(E.Pos, {
      x: props.x,
      y: props.y,
      e: e,
      rot: props.rot == null ? -4 : props.rot,
      ancla: props.ancla || 'izq',
      dy: deriva(T, hash(txt), 2)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: props.alinear === 'centro' ? 'center' : props.alinear === 'der' ? 'flex-end' : 'flex-start'
      }
    }, lineas.map(function (ln, i) {
      var pi = prog(T, c + i * dEsc * 0.85, dEsc, Easing.easeInOutSine);
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          clipPath: 'inset(0 ' + ((1 - pi) * 100).toFixed(1) + '% 0 0)',
          padding: '0.06em 0.12em 0.1em 0.04em'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F_MANO,
          fontWeight: 700,
          fontSize: fs,
          lineHeight: 0.92,
          color: color,
          whiteSpace: 'nowrap',
          textShadow: props.borde ? '0 0 10px ' + tono(props.borde, INK) + ', 0 2px 0 ' + tono(props.borde, INK) : undefined
        }
      }, ln));
    })));
  }

  // sello de goma: entra grande y se estampa (golpe suave)
  function Sello(props) {
    var T = props.T,
      c = props.c;
    if (c == null || T < c) return null;
    var k = clamp((T - c) / 0.2, 0, 1);
    var e = junta({
      p: k,
      opacity: k,
      x: 0,
      y: 0,
      escala: 1.8 - 0.8 * Easing.easeOutCubic(k),
      blur: (1 - k) * 8
    }, sale(T, props.s));
    if (!props.mudo) sonido('golpe', c + 0.18, 0.3);
    var color = tono(props.color, RED);
    var fs = 72 * (props.tam || 1);
    return /*#__PURE__*/React.createElement(E.Pos, {
      x: props.x,
      y: props.y,
      e: e,
      rot: props.rot == null ? -9 : props.rot,
      dx: M_vibra(T, c + 0.2)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        border: (fs * 0.12).toFixed(1) + 'px solid ' + color,
        borderRadius: fs * 0.24,
        padding: fs * 0.14 + 'px ' + fs * 0.4 + 'px ' + fs * 0.2 + 'px',
        color: props.relleno ? BLANCO : color,
        background: props.relleno ? color : 'rgba(255,255,255,0.9)',
        fontFamily: F_COND,
        fontWeight: 900,
        fontSize: fs,
        letterSpacing: '0.02em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        lineHeight: 1,
        boxShadow: SOMBRA_CHICA
      }
    }, props.children));
  }
  function M_vibra(T, c) {
    var a = clamp(1 - (T - c) / 0.3, 0, 1);
    return a > 0 ? Math.sin(T * 190) * 6 * a : 0;
  }

  /* ---------------- contador de suscriptores (rodillo) ---------------- */

  // cada cifra es una tira 0..9 que gira; las de arriba giran cuando la de abajo pasa de 9 a 0
  function Rodillo(props) {
    var v = Math.max(0, props.v),
      fs = props.fs,
      n = props.cifras || 4;
    var w = fs * 0.6,
      h = fs * 1.02;
    var mil = clamp(v - 999, 0, 1);
    var dPunto = fs * 0.22;
    var cols = [],
      oculto = (1 - mil) * dPunto;
    for (var i = n - 1; i >= 0; i--) {
      var p10 = Math.pow(10, i);
      var ent = Math.floor(v / p10);
      var resto = v - ent * p10;
      var frac = i === 0 ? resto : Math.max(0, resto - (p10 - 1));
      // sin ceros a la izquierda: la columna aparece cuando el numero llega a ella
      var vis = i === 0 ? 1 : clamp(v - (p10 - 1), 0, 1);
      oculto += (1 - vis) * w;
      cols.push({
        i: i,
        pos: ent % 10 + frac,
        vis: vis
      });
    }
    var digito = {
      height: h,
      lineHeight: h + 'px',
      textAlign: 'center'
    };
    var blur = Math.min(9, (props.vel || 0) * 0.012);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'flex-end',
        transform: 'translateX(' + (-oculto / 2).toFixed(1) + 'px)',
        fontFamily: F,
        fontWeight: 900,
        fontSize: fs,
        color: props.color || BLANCO,
        letterSpacing: 0,
        fontVariantNumeric: 'tabular-nums'
      }
    }, cols.map(function (cl, j) {
      var op = cl.vis;
      var tira = [];
      for (var d = 0; d <= 10; d++) tira.push(/*#__PURE__*/React.createElement("div", {
        key: d,
        style: digito
      }, d % 10));
      return /*#__PURE__*/React.createElement(React.Fragment, {
        key: j
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: w,
          height: h,
          overflow: 'hidden',
          position: 'relative',
          opacity: op
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          transform: 'translateY(' + (-cl.pos * h).toFixed(2) + 'px)',
          filter: cl.i <= 1 && blur > 0.3 ? 'blur(' + (blur * (cl.i === 0 ? 1 : 0.5)).toFixed(1) + 'px)' : undefined
        }
      }, tira)), cl.i === 3 ? /*#__PURE__*/React.createElement("div", {
        style: {
          width: dPunto,
          opacity: mil,
          height: h,
          lineHeight: h + 'px',
          textAlign: 'center'
        }
      }, ".") : null);
    }));
  }

  // el numero del canal que sube hasta hoy, con la nota a mano de cuanto crecio
  function EscContador(props) {
    var T = props.T,
      at = props.at;
    var c = props.cCuenta == null ? at + 0.5 : props.cCuenta,
      d = props.durCuenta || 1.3;
    var val = function (t) {
      return lerp(props.desde, props.valor, Easing.easeOutCubic(clamp((t - c) / d, 0, 1)));
    };
    var v = val(T),
      vel = Math.abs(val(T + 0.02) - val(T - 0.02)) / 0.04;
    if (!props.mudo) {
      sonido('subida', c, 0.28);
      sonido('ding', c + d, 0.45);
    }
    var cx = props.pip ? 790 : 960;
    var fin = c + d;
    var pr = prog(T, fin + 0.05, 0.45, Easing.easeInOutCubic);
    return /*#__PURE__*/React.createElement(Marco, {
      p: props,
      fondo: "oscuro"
    }, /*#__PURE__*/React.createElement(Encabezado, {
      T: T,
      c: at + 0.1,
      txt: props.encabezado || 'Suscriptores',
      sub: props.fuente,
      oscuro: true
    }), /*#__PURE__*/React.createElement(E.Pos, {
      x: cx,
      y: 232,
      e: entra(T, at + 0.15, {
        dy: 30,
        blur: 8
      }),
      dy: deriva(T, 0.3, 2)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 128,
        height: 128,
        borderRadius: '50%',
        overflow: 'hidden',
        boxShadow: '0 0 0 6px ' + BLANCO + ', 0 12px 40px rgba(0,0,0,0.45)'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: props.foto,
      alt: "",
      style: {
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 800,
        fontSize: 36,
        color: BLANCO
      }
    }, props.nombre || 'Torvick'))), /*#__PURE__*/React.createElement(E.Pos, {
      x: cx,
      y: 560,
      e: entra(T, c - 0.2, {
        dy: 40,
        blur: 12,
        dur: 0.5
      }),
      dy: deriva(T, 0.5, 2)
    }, /*#__PURE__*/React.createElement(Rodillo, {
      v: v,
      fs: 300,
      vel: vel
    })), pr > 0 ? /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (cx - 370) + ' 722 C ' + (cx - 150) + ' 708 ' + (cx + 120) + ' 730 ' + (cx + 380) + ' 712',
      fill: "none",
      stroke: YEL,
      strokeWidth: "16",
      strokeLinecap: "round",
      pathLength: 1,
      strokeDasharray: "1 1",
      strokeDashoffset: 1 - pr
    })) : null, /*#__PURE__*/React.createElement(E.Pos, {
      x: cx,
      y: 800,
      e: entra(T, props.cEtiqueta == null ? fin : props.cEtiqueta, {
        dy: 20,
        blur: 6
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 700,
        fontSize: 50,
        color: 'rgba(255,255,255,0.75)',
        letterSpacing: '0.01em'
      }
    }, props.unidad || 'suscriptores')), props.nota ? /*#__PURE__*/React.createElement(Nota, {
      T: T,
      c: props.cNota,
      x: props.xNota || 1235,
      y: props.yNota || 300,
      color: "amarillo",
      tam: 1.9,
      rot: -7
    }, props.nota) : null, props.nota2 ? /*#__PURE__*/React.createElement(Nota, {
      T: T,
      c: props.cNota + 0.3,
      x: (props.xNota || 1235) + 6,
      y: (props.yNota || 300) + 98,
      color: "amarillo",
      tam: 0.95,
      rot: -7
    }, props.nota2) : null, props.nota ? /*#__PURE__*/React.createElement(E.Flecha, {
      T: T,
      de: [(props.xNota || 1235) + 40, (props.yNota || 300) + 150],
      a: [cx + 400, 470],
      c: props.cNota + 0.55,
      curva: -40,
      color: "amarillo",
      grosor: 7
    }) : null, props.fecha ? /*#__PURE__*/React.createElement(E.Pos, {
      x: 110,
      y: 985,
      ancla: "izq",
      e: entra(T, props.cFecha, {
        dy: 16,
        blur: 6
      })
    }, /*#__PURE__*/React.createElement(E.Etiqueta, {
      tam: 0.85,
      dir: "ninguna",
      fondo: "amarillo"
    }, props.fecha)) : null);
  }

  /* ---------------- pegatinas: tareas que se acumulan ---------------- */

  function Pegatina(props) {
    var T = props.T,
      c = props.c;
    var k = clamp((T - c) / 0.42, 0, 1);
    if (k <= 0) return null;
    var kb = Easing.easeOutBack(k);
    var e = junta({
      p: k,
      opacity: clamp(k / 0.2, 0, 1),
      x: 0,
      y: (1 - kb) * -80,
      escala: 1 + 0.2 * (1 - Easing.easeOutCubic(k)),
      blur: (1 - clamp(k / 0.45, 0, 1)) * 6
    }, sale(T, props.s));
    if (!props.mudo) sonido('pop', c + 0.14, 0.16);
    var w = props.w || 210,
      h = props.h || 172;
    return /*#__PURE__*/React.createElement(E.Pos, {
      x: props.x,
      y: props.y,
      e: e,
      rot: props.rot,
      dy: deriva(T, hash(props.txt), 2)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: w,
        height: h,
        background: tono(props.fondo, YEL),
        borderRadius: 6,
        position: 'relative',
        boxShadow: '0 2px 3px rgba(20,17,15,0.18), 0 18px 34px rgba(20,17,15,0.24)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: '50%',
        top: -13,
        width: 86,
        height: 26,
        marginLeft: -43,
        background: 'rgba(255,255,255,0.62)',
        transform: 'rotate(' + (-(props.rot || 0) * 0.9).toFixed(1) + 'deg)',
        boxShadow: '0 1px 2px rgba(20,17,15,0.14)'
      }
    }), /*#__PURE__*/React.createElement(E.Ico, {
      n: props.ico,
      T: T,
      c: c + 0.12,
      tam: 88,
      grosor: 8,
      acento: BLANCO
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_COND,
        fontWeight: 800,
        fontSize: Math.min(31, (w - 24) / (String(props.txt).length * 0.5)),
        lineHeight: 1,
        color: INK,
        textTransform: 'uppercase',
        textAlign: 'center',
        padding: '0 10px',
        whiteSpace: 'nowrap'
      }
    }, props.txt)));
  }

  // la ventana del podcast, la nota a mano y las tareas que se pegan una tras otra
  function EscTareas(props) {
    var T = props.T;
    var tareas = props.tareas || [];
    var cols = props.columnas || 4;
    var w = 210,
      h = 172,
      gx = 30,
      gy = 44;
    var x0 = props.x0 || 112,
      y0 = props.y0 || 520;
    var ROT = [-4, 3, -2, 5, 2, -5, 4, -3];
    var vn = props.ventana,
      nt = props.nota;
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, vn ? /*#__PURE__*/React.createElement(Ventana, {
      T: T,
      x: vn.x,
      y: vn.y,
      w: vn.w,
      c: vn.c,
      clip: vn.clip,
      bucle: true,
      titulo: vn.titulo,
      rot: -1.5
    }) : null, nt ? /*#__PURE__*/React.createElement(Nota, {
      T: T,
      c: nt.c,
      x: nt.x,
      y: nt.y,
      tam: nt.tam || 1.35,
      rot: -5
    }, nt.txt) : null, nt && nt.flecha ? /*#__PURE__*/React.createElement(E.Flecha, {
      T: T,
      de: nt.flecha[0],
      a: nt.flecha[1],
      c: nt.c + 0.4,
      curva: nt.curva || 40,
      grosor: 6
    }) : null, tareas.map(function (tr, i) {
      var cl = i % cols,
        fila = Math.floor(i / cols);
      return /*#__PURE__*/React.createElement(Pegatina, {
        key: i,
        T: T,
        x: x0 + w / 2 + cl * (w + gx),
        y: y0 + h / 2 + fila * (h + gy),
        rot: ROT[i % ROT.length],
        c: tr.c,
        ico: tr.ico,
        txt: tr.txt
      });
    }), props.sello ? /*#__PURE__*/React.createElement(Sello, {
      T: T,
      c: props.sello.c,
      x: props.sello.x,
      y: props.sello.y,
      rot: -8,
      tam: props.sello.tam
    }, props.sello.txt) : null);
  }

  /* ---------------- capturas de redes, enteras dentro del cuadro ---------------- */

  // items: [{ src, alto (alto/ancho de la captura), x, y, w, c, red, etiqueta, arroba, titulo, resaltar: [{x,y,w,h,c}] }]
  function EscRedes(props) {
    var T = props.T;
    var items = props.items || [];
    var MARCA = global.MARCA;
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, items.map(function (it, i) {
      var atras = 0;
      items.forEach(function (o, j) {
        if (j > i) atras = Math.max(atras, Easing.easeInOutCubic(clamp((T - o.c) / 0.5, 0, 1)));
      });
      var hImg = it.w * it.alto,
        h = hImg + 44;
      var x0 = it.x - it.w / 2,
        y0 = it.y - h / 2;
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          inset: 0,
          transformOrigin: it.x + 'px ' + it.y + 'px',
          transform: 'translate(' + (-24 * atras).toFixed(1) + 'px,' + (-22 * atras).toFixed(1) + 'px) scale(' + (1 - 0.06 * atras).toFixed(4) + ')',
          filter: atras > 0.01 ? 'brightness(' + (1 - 0.12 * atras).toFixed(3) + ')' : undefined
        }
      }, /*#__PURE__*/React.createElement(Ventana, {
        T: T,
        x: it.x,
        y: it.y,
        w: it.w,
        h: h,
        c: it.c,
        src: it.src,
        titulo: it.titulo,
        rot: it.rot || 0,
        giroY: -4
      }, (it.resaltar || []).map(function (r, j) {
        var pr = prog(T, r.c, 0.35, Easing.easeOutQuart);
        if (pr <= 0) return null;
        return /*#__PURE__*/React.createElement("div", {
          key: j,
          style: {
            position: 'absolute',
            left: r.x * it.w - 4,
            top: r.y * hImg - 3,
            width: (r.w * it.w + 8) * pr,
            height: r.h * hImg + 6,
            background: YEL,
            mixBlendMode: 'multiply',
            borderRadius: 4
          }
        });
      })), /*#__PURE__*/React.createElement(E.Pos, {
        x: x0 - 14,
        y: y0 - 6,
        ancla: "izq",
        e: entra(T, it.c + 0.25, {
          dx: -30,
          dy: 0,
          blur: 6,
          dur: 0.5
        }),
        rot: -3
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          background: INK,
          borderRadius: 18,
          padding: '8px 24px 10px 12px',
          boxShadow: SOMBRA_CHICA
        }
      }, MARCA && it.red ? /*#__PURE__*/React.createElement(MARCA.Red, {
        red: it.red,
        s: 0.24
      }) : null, /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 900,
          fontSize: 38,
          color: BLANCO,
          letterSpacing: '0.03em',
          whiteSpace: 'nowrap'
        }
      }, it.etiqueta))), it.arroba ? /*#__PURE__*/React.createElement(Nota, {
        T: T,
        c: it.c + 0.5,
        x: it.xArroba == null ? x0 + it.w - 30 : it.xArroba,
        y: it.yArroba == null ? y0 - 18 : it.yArroba,
        ancla: "der",
        color: it.colorArroba || 'tinta',
        tam: 0.95,
        rot: -3
      }, it.arroba) : null);
    }), (props.notas || []).map(function (n, i) {
      return /*#__PURE__*/React.createElement(Nota, {
        key: i,
        T: T,
        c: n.c,
        x: n.x,
        y: n.y,
        tam: n.tam || 1.1,
        color: n.color,
        rot: n.rot,
        ancla: n.ancla
      }, n.txt);
    }));
  }

  /* ---------------- la mente que se resiste ---------------- */

  // el cerebro con cejas de enojo (x, y = centro)
  function Cerebro(props) {
    var s = props.s || 1;
    var e = props.enojo || 0;
    return /*#__PURE__*/React.createElement("svg", {
      width: 300 * s,
      height: 240 * s,
      viewBox: "-150 -120 300 240",
      style: {
        display: 'block',
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M -100 20 C -132 8 -126 -42 -95 -50 C -102 -86 -56 -102 -35 -80 C -24 -112 26 -112 36 -80 C 58 -102 102 -86 95 -50 C 126 -42 132 8 100 20 C 116 56 74 86 45 70 C 30 96 -30 96 -45 70 C -76 86 -116 56 -100 20 Z",
      fill: BLANCO,
      stroke: INK,
      strokeWidth: "7",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -62 -44 C -46 -32 -52 -12 -36 -2 M 0 -74 C -10 -48 10 -36 0 -14 M 58 -40 C 42 -24 52 -4 36 12 M -78 34 C -58 28 -48 48 -26 44 M 76 38 C 58 30 50 52 30 48",
      fill: "none",
      stroke: GRY,
      strokeWidth: "6",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M -50 ' + (-8 - 6 * e) + ' L -14 ' + (6 + 4 * e) + ' M 50 ' + (-8 - 6 * e) + ' L 14 ' + (6 + 4 * e),
      stroke: e > 0.5 ? RED : INK,
      strokeWidth: "8",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "-30",
      cy: "22",
      r: "8",
      fill: INK
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "30",
      cy: "22",
      r: "8",
      fill: INK
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M -22 ' + (52 + 4 * e) + ' Q 0 ' + (40 - 6 * e) + ' 22 ' + (52 + 4 * e),
      fill: "none",
      stroke: INK,
      strokeWidth: "7",
      strokeLinecap: "round"
    }));
  }

  // globo de dialogo con cola hacia abajo (izq o der)
  function Globo(props) {
    var T = props.T;
    var e = junta(entra(T, props.c, {
      dy: 18,
      desde: 0.2,
      blur: 6,
      dur: 0.4,
      ease: mov.suave
    }), sale(T, props.s));
    if (e.opacity <= 0.002) return null;
    if (!props.mudo) sonido('pop', props.c, 0.2);
    var fs = 46 * (props.tam || 1);
    var der = props.cola === 'der';
    return /*#__PURE__*/React.createElement(E.Pos, {
      x: props.x,
      y: props.y,
      e: e,
      dy: deriva(T, hash(props.children), 2),
      dx: props.tiembla ? Math.sin(T * 60) * 3 : 0
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: BLANCO,
        border: '6px solid ' + INK,
        borderRadius: fs * 0.55,
        padding: fs * 0.32 + 'px ' + fs * 0.5 + 'px ' + fs * 0.38 + 'px',
        fontFamily: F_COND,
        fontWeight: 900,
        fontSize: fs,
        color: tono(props.color, INK),
        whiteSpace: 'nowrap',
        lineHeight: 1,
        textTransform: 'uppercase',
        boxShadow: SOMBRA_CHICA
      }
    }, props.children), /*#__PURE__*/React.createElement("svg", {
      width: "56",
      height: "44",
      viewBox: "0 0 56 44",
      style: {
        position: 'absolute',
        bottom: -38,
        left: der ? undefined : '22%',
        right: der ? '22%' : undefined,
        transform: der ? 'scaleX(-1)' : undefined,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 2 0 L 46 0 L 6 40 Z",
      fill: BLANCO
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 2 -1 L 6 40 L 46 -1",
      fill: "none",
      stroke: INK,
      strokeWidth: "6",
      strokeLinejoin: "round"
    }))));
  }

  // monigote tirando de una cuerda hacia la derecha (manos atras, cuerpo hacia adelante)
  var POSE_TIRA = {
    cab: [134, 64],
    cue: [122, 94],
    cad: [96, 180],
    ci: [96, 126],
    mi: [58, 150],
    cd: [100, 132],
    md: [62, 158],
    ri: [128, 232],
    pi: [152, 288],
    rd: [78, 236],
    pd: [54, 288]
  };

  // la mente dice "no lo hagas", el tira, la cuerda se corta y llega a su cartel (progresar, avanzar, buen contenido)
  function EscMente(props) {
    var T = props.T,
      at = props.at;
    var cNo = props.cNo,
      cHay = props.cHay,
      cCorta = props.cCorta,
      cCamina = props.cCamina;
    var suelo = 800,
      tam = 330,
      s = tam / 300;
    var bx = 240,
      by = 600;
    // el tira y afloja: antes del "no lo hagas" casi quieto, con el "no" lo arrastra un poco, con el "hay que hacerlo" gana
    var lucha = T < cNo ? 0 : clamp((T - cNo) / 1.4, 0, 1);
    var gana = cHay != null ? Easing.easeOutCubic(clamp((T - cHay) / 0.9, 0, 1)) : 0;
    var corto = T >= cCorta;
    var paseo = Easing.easeInOutSine(clamp((T - cCamina) / 1.8, 0, 1));
    var mx = 650 - 46 * lucha * (1 - gana) + 40 * gana + 105 * paseo + (corto ? 0 : Math.sin(T * 11) * 5 * (0.4 + lucha));
    var anda = T > cCamina && paseo < 1;
    var festeja = props.cFin != null && T >= props.cFin;
    var pose = corto ? anda ? 'camina' : festeja ? 'brazos' : 'depie' : POSE_TIRA;
    var hx = mx + (60 - 100) * s,
      hy = suelo - tam + 154 * s;
    // cerebro: tiembla mientras tira y, cortada la cuerda, sale volando hacia atras
    var vuela = corto ? Easing.easeInCubic(clamp((T - cCorta) / 0.7, 0, 1)) : 0;
    var cbx = bx - 260 * vuela,
      cby = by - 120 * vuela + 300 * vuela * vuela;
    var cbRot = -50 * vuela;
    var ent = prog(T, at + 0.2, 0.6, Easing.easeOutQuart);
    var enojo = T < cNo - 0.3 ? 0.3 : 1;
    var cuerdaA = [bx + 105, by + 8];
    var tension = corto ? 0 : 1;
    var midX = (cuerdaA[0] + hx) / 2,
      midY = (cuerdaA[1] + hy) / 2 + 26 * (1 - lucha);
    var rec = corto ? Easing.easeOutCubic(clamp((T - cCorta) / 0.35, 0, 1)) : 0;
    var carteles = props.carteles || [];
    var px = 980;
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, props.titulo ? /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 175,
      c: props.cTitulo,
      ancla: "izq",
      tam: 0.72,
      marcadas: props.marcadas
    }, props.titulo) : null, /*#__PURE__*/React.createElement(E.Linea, {
      T: T,
      de: [90, suelo],
      a: [1075, suelo],
      c: at + 0.1,
      grosor: 6
    }), /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        opacity: prog(T, props.cCartel, 0.5)
      }
    }, /*#__PURE__*/React.createElement("line", {
      x1: px,
      x2: px,
      y1: suelo,
      y2: suelo - 430 * prog(T, props.cCartel, 0.6, Easing.easeOutQuart),
      stroke: INK,
      strokeWidth: "12",
      strokeLinecap: "round"
    })), carteles.map(function (ct, i) {
      var y = suelo - 380 + i * 84;
      var c = props.cCartel + 0.25 + i * 0.22;
      var on = ct.c != null && T >= ct.c;
      var kOn = on ? Easing.easeOutBack(clamp((T - ct.c) / 0.35, 0, 1)) : 0;
      if (on) sonido('ding', ct.c, 0.35);
      return /*#__PURE__*/React.createElement(E.Pos, {
        key: i,
        x: px,
        y: y,
        e: entra(T, c, {
          dy: 0,
          dx: 30,
          blur: 6,
          dur: 0.45
        }),
        rot: i % 2 ? 2 : -2,
        esc: 1 + 0.06 * kOn * (1 - clamp((T - ct.c - 0.35) / 0.3, 0, 1))
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 236,
          height: 64,
          borderRadius: 10,
          border: '6px solid ' + INK,
          background: on ? GRN : BLANCO,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          fontFamily: F_COND,
          fontWeight: 900,
          fontSize: 30,
          letterSpacing: '0.02em',
          color: on ? BLANCO : INK,
          textTransform: 'uppercase',
          boxShadow: SOMBRA_CHICA,
          whiteSpace: 'nowrap'
        }
      }, on ? /*#__PURE__*/React.createElement("svg", {
        width: "30",
        height: "30",
        viewBox: "0 0 120 120"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M 26 64 L 50 88 L 96 36",
        fill: "none",
        stroke: BLANCO,
        strokeWidth: "18",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pathLength: 1,
        strokeDasharray: "1 1",
        strokeDashoffset: 1 - clamp((T - ct.c) / 0.3, 0, 1)
      })) : null, ct.txt));
    }), /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        opacity: ent
      }
    }, !corto ? /*#__PURE__*/React.createElement("path", {
      d: 'M ' + cuerdaA[0] + ' ' + cuerdaA[1] + ' Q ' + midX + ' ' + midY + ' ' + hx + ' ' + hy,
      fill: "none",
      stroke: INK,
      strokeWidth: 7,
      strokeLinecap: "round",
      strokeDasharray: tension ? undefined : '1 0'
    }) : rec < 1 ? /*#__PURE__*/React.createElement("g", {
      opacity: 1 - rec
    }, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + cbx + ' ' + (cby + 8) + ' L ' + (cuerdaA[0] + (midX - cuerdaA[0]) * (1 - rec) - 260 * vuela) + ' ' + (midY + 60 * rec),
      stroke: INK,
      strokeWidth: "7",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M ' + hx + ' ' + hy + ' L ' + (hx - (hx - midX) * (1 - rec)) + ' ' + (midY + 70 * rec),
      stroke: INK,
      strokeWidth: "7",
      strokeLinecap: "round"
    })) : null, corto && T < cCorta + 0.5 ? function () {
      var u = clamp((T - cCorta) / 0.5, 0, 1);
      return [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
        var a = i / 8 * Math.PI * 2;
        return /*#__PURE__*/React.createElement("line", {
          key: i,
          x1: midX + Math.cos(a) * (20 + 60 * u),
          y1: midY + Math.sin(a) * (20 + 60 * u),
          x2: midX + Math.cos(a) * (40 + 90 * u),
          y2: midY + Math.sin(a) * (40 + 90 * u),
          stroke: YEL,
          strokeWidth: "8",
          strokeLinecap: "round",
          opacity: 1 - u
        });
      });
    }() : null), vuela < 1 ? /*#__PURE__*/React.createElement(E.Pos, {
      x: cbx,
      y: cby,
      e: junta(entra(T, at + 0.15, {
        dy: 30,
        blur: 8
      }), {
        p: 1,
        opacity: 1 - vuela,
        x: 0,
        y: 0,
        escala: 1 - 0.4 * vuela,
        blur: 0
      }),
      rot: cbRot,
      dx: !corto && T >= cNo ? Math.sin(T * 47) * 4 : 0
    }, /*#__PURE__*/React.createElement(Cerebro, {
      s: 0.82,
      enojo: enojo
    })) : null, props.cMente != null && !corto ? /*#__PURE__*/React.createElement(E.Pos, {
      x: bx,
      y: by + 128,
      e: entra(T, props.cMente, {
        dy: 14,
        blur: 4
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_COND,
        fontWeight: 800,
        fontSize: 32,
        letterSpacing: '0.08em',
        color: 'rgba(20,17,15,0.55)',
        whiteSpace: 'nowrap'
      }
    }, props.txtMente || 'TU MENTE')) : null, /*#__PURE__*/React.createElement(Globo, {
      T: T,
      c: cNo,
      s: cHay != null ? cHay - 0.1 : cCorta - 0.3,
      x: bx + 70,
      y: by - 190,
      color: "rojo",
      tiembla: true
    }, props.no || '¡No lo hagas!'), cHay != null ? /*#__PURE__*/React.createElement(Globo, {
      T: T,
      c: cHay,
      s: cCorta - 0.15,
      x: mx - 130,
      y: suelo - tam - 70,
      color: "verde",
      cola: "der"
    }, props.si || '¡Hay que hacerlo!') : null, /*#__PURE__*/React.createElement(E.Figura, {
      T: T,
      x: mx,
      y: suelo,
      c: at + 0.2,
      tam: tam,
      pose: pose,
      fase: (T - cCamina) * 1.7,
      grosor: 9
    }), props.sello ? /*#__PURE__*/React.createElement(Sello, {
      T: T,
      c: cCorta,
      s: props.sello.s,
      x: props.sello.x || 560,
      y: props.sello.y || 330,
      rot: -6,
      relleno: true,
      color: "negro",
      tam: 0.9
    }, props.sello.txt) : null, (props.notas || []).map(function (n, i) {
      return /*#__PURE__*/React.createElement(Nota, {
        key: i,
        T: T,
        c: n.c,
        s: n.s,
        x: n.x,
        y: n.y,
        tam: n.tam || 1,
        color: n.color || 'verde',
        rot: n.rot
      }, n.txt);
    }));
  }

  /* ---------------- like y compartir (encima de la camara, con p.capa) ---------------- */

  function Pulgar(props) {
    var lleno = props.lleno || 0;
    return /*#__PURE__*/React.createElement("svg", {
      width: props.tam,
      height: props.tam,
      viewBox: "0 0 200 200",
      style: {
        display: 'block',
        overflow: 'visible',
        transform: props.abajo ? 'scaleY(-1)' : undefined
      }
    }, /*#__PURE__*/React.createElement("rect", {
      x: "18",
      y: "92",
      width: "34",
      height: "82",
      rx: "6",
      fill: lleno > 0.5 ? INK : BLANCO,
      stroke: INK,
      strokeWidth: "12",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 52 96 L 84 34 C 98 30 106 42 102 58 L 96 84 L 156 84 C 172 84 178 98 170 110 L 154 160 C 150 170 142 174 132 174 L 52 174 Z",
      fill: lleno > 0.5 ? YEL : BLANCO,
      stroke: INK,
      strokeWidth: "12",
      strokeLinejoin: "round"
    }));
  }
  function Avion(props) {
    return /*#__PURE__*/React.createElement("svg", {
      width: props.tam,
      height: props.tam,
      viewBox: "0 0 200 200",
      style: {
        display: 'block',
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 16 96 L 186 22 L 128 184 L 98 122 Z",
      fill: BLANCO,
      stroke: INK,
      strokeWidth: "11",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 98 122 L 186 22",
      fill: "none",
      stroke: INK,
      strokeWidth: "9",
      strokeLinecap: "round"
    }));
  }
  function CabezaAmigo(props) {
    return /*#__PURE__*/React.createElement("svg", {
      width: props.tam,
      height: props.tam,
      viewBox: "0 0 120 120",
      style: {
        display: 'block',
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "60",
      cy: "60",
      r: "54",
      fill: props.on ? YEL : '#EDEBE7',
      stroke: INK,
      strokeWidth: "6"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "60",
      cy: "48",
      r: "17",
      fill: BLANCO,
      stroke: INK,
      strokeWidth: "6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 30 96 C 34 76 46 70 60 70 C 74 70 86 76 90 96",
      fill: BLANCO,
      stroke: INK,
      strokeWidth: "6",
      strokeLinejoin: "round"
    }));
  }

  // la barra de acciones de YouTube: el cursor da like y comparte; el avion de papel llega a un amigo
  function CapaLike(props) {
    var T = props.T,
      at = props.at,
      dur = props.dur;
    var cLike = props.cLike,
      cComp = props.cCompartir,
      cAmigo = props.cAmigo;
    var sal = sale(T, at + dur, 0.35);
    var e = junta(entra(T, at, {
      dy: 70,
      blur: 10,
      dur: 0.5,
      ease: mov.suave
    }), sal);
    if (e.opacity <= 0.002) return null;
    var bx = 960,
      by = 930;
    var pLike = [bx - 205, by],
      pComp = [bx + 150, by];
    // cursor: entra desde abajo a la derecha, va al like, toca, va a compartir, toca
    var cur;
    var mover = function (a, b, t0, t1) {
      var k = Easing.easeInOutCubic(clamp((T - t0) / (t1 - t0), 0, 1));
      return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
    };
    if (T < cLike) cur = mover([1500, 1150], [pLike[0] + 10, pLike[1] + 12], at + 0.1, cLike - 0.05);else cur = mover([pLike[0] + 10, pLike[1] + 12], [pComp[0] + 30, pComp[1] + 12], cLike + 0.3, cComp - 0.05);
    var toque = function (c) {
      var u = (T - c) / 0.18;
      return u >= 0 && u < 1 ? Math.sin(u * Math.PI) : 0;
    };
    var tq = Math.max(toque(cLike), toque(cComp));
    var liked = T >= cLike;
    var kL = liked ? Easing.easeOutBack(clamp((T - cLike) / 0.35, 0, 1)) : 0;
    var shared = T >= cComp;
    if (!props.mudo) {
      sonido('click', cLike, 0.5);
      sonido('pop', cLike + 0.03, 0.35);
      sonido('click', cComp, 0.5);
      sonido('whoosh', cComp + 0.25, 0.3);
      sonido('ding', cAmigo + 0.1, 0.4);
    }
    // hoja de compartir y el avion
    var eHoja = junta(entra(T, cComp + 0.08, {
      dy: 30,
      blur: 6,
      desde: 0.2,
      dur: 0.4,
      ease: mov.suave
    }), sal);
    var hx = 1300,
      hy = 700;
    var amigos = [[hx - 120, hy + 20], [hx, hy + 20], [hx + 120, hy + 20]];
    var vA = clamp((T - (cComp + 0.25)) / Math.max(0.3, cAmigo - cComp - 0.25), 0, 1);
    var kv = Easing.easeInOutCubic(vA);
    var p0 = [pComp[0] + 40, pComp[1] - 40],
      p2 = amigos[1],
      p1 = [lerp(p0[0], p2[0], 0.3) - 80, Math.min(p0[1], p2[1]) - 260];
    var av = [(1 - kv) * (1 - kv) * p0[0] + 2 * (1 - kv) * kv * p1[0] + kv * kv * p2[0], (1 - kv) * (1 - kv) * p0[1] + 2 * (1 - kv) * kv * p1[1] + kv * kv * p2[1]];
    var dx = 2 * (1 - kv) * (p1[0] - p0[0]) + 2 * kv * (p2[0] - p1[0]),
      dy = 2 * (1 - kv) * (p1[1] - p0[1]) + 2 * kv * (p2[1] - p1[1]);
    var angAv = Math.atan2(dy, dx) * 180 / Math.PI + 22;
    var llego = T >= cAmigo;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0
      }
    }, /*#__PURE__*/React.createElement(E.Pos, {
      x: bx,
      y: by,
      e: e,
      dy: deriva(T, 0.4, 2)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 0,
        background: BLANCO,
        borderRadius: 70,
        boxShadow: SOMBRA,
        padding: '18px 34px',
        fontFamily: F,
        fontWeight: 800,
        fontSize: 40,
        color: INK
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '0 26px 0 6px',
        transform: 'scale(' + (1 + 0.12 * kL * (1 - clamp((T - cLike - 0.35) / 0.3, 0, 1))).toFixed(3) + ')'
      }
    }, /*#__PURE__*/React.createElement(Pulgar, {
      tam: 70,
      lleno: liked ? 1 : 0
    }), /*#__PURE__*/React.createElement("span", null, liked ? 'Te gusta' : 'Me gusta')), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 3,
        height: 64,
        background: 'rgba(20,17,15,0.15)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 30px'
      }
    }, /*#__PURE__*/React.createElement(Pulgar, {
      tam: 70,
      abajo: true
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 3,
        height: 64,
        background: 'rgba(20,17,15,0.15)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '0 6px 0 26px',
        color: shared ? GRN : INK
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "66",
      height: "66",
      viewBox: "0 0 200 200",
      style: {
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 112 40 L 184 104 L 112 166 L 112 130 C 66 128 38 142 16 176 C 22 116 54 80 112 76 Z",
      fill: shared ? GRN : BLANCO,
      stroke: INK,
      strokeWidth: "12",
      strokeLinejoin: "round"
    })), /*#__PURE__*/React.createElement("span", null, "Compartir")))), liked && T < cLike + 0.6 ? function () {
      var u = clamp((T - cLike) / 0.6, 0, 1);
      return /*#__PURE__*/React.createElement("svg", {
        width: ANCHO,
        height: ALTO,
        style: {
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement("circle", {
        cx: pLike[0] - 30,
        cy: pLike[1] - 4,
        r: 30 + 70 * Easing.easeOutCubic(u),
        fill: "none",
        stroke: YEL,
        strokeWidth: 10 * (1 - u)
      }), [0, 1, 2, 3, 4, 5].map(function (i) {
        var a = -Math.PI / 2 + (i - 2.5) * 0.5;
        return /*#__PURE__*/React.createElement("circle", {
          key: i,
          cx: pLike[0] - 30 + Math.cos(a) * (50 + 80 * u),
          cy: pLike[1] - 4 + Math.sin(a) * (50 + 80 * u),
          r: 9 * (1 - u),
          fill: i % 2 ? RED : YEL
        });
      }));
    }() : null, shared ? /*#__PURE__*/React.createElement(E.Pos, {
      x: hx,
      y: hy,
      e: eHoja,
      dy: deriva(T, 0.8, 2)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 430,
        background: BLANCO,
        borderRadius: 26,
        boxShadow: SOMBRA,
        padding: '22px 26px 26px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 800,
        fontSize: 30,
        color: INK,
        marginBottom: 16
      }
    }, props.txtHoja || 'Compartir con…'), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '0 8px'
      }
    }, [0, 1, 2].map(function (i) {
      var on = llego && i === 1;
      var kOn = on ? Easing.easeOutBack(clamp((T - cAmigo) / 0.3, 0, 1)) : 0;
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          transform: 'scale(' + (1 + 0.15 * kOn) + ')'
        }
      }, /*#__PURE__*/React.createElement(CabezaAmigo, {
        tam: 96,
        on: on
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F_COND,
          fontWeight: 800,
          fontSize: 24,
          color: on ? INK : 'rgba(20,17,15,0.4)',
          letterSpacing: '0.04em',
          textTransform: 'uppercase'
        }
      }, i === 1 ? props.amigo || 'un amigo' : '·  ·  ·'));
    })))) : null, shared && vA > 0 && !llego ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: av[0],
        top: av[1],
        transform: 'translate(-50%,-50%) rotate(' + angAv.toFixed(1) + 'deg)'
      }
    }, /*#__PURE__*/React.createElement(Avion, {
      tam: 86
    })) : null, llego && T < cAmigo + 0.5 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: amigos[1][0] + 40,
        top: amigos[1][1] - 70,
        opacity: 1 - clamp((T - cAmigo) / 0.5, 0, 1)
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "70",
      height: "70",
      viewBox: "0 0 120 120"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "60",
      cy: "60",
      r: "54",
      fill: GRN
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 34 62 L 52 80 L 88 42",
      fill: "none",
      stroke: BLANCO,
      strokeWidth: "13",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))) : null, e.opacity > 0.05 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: cur[0],
        top: cur[1],
        opacity: e.opacity,
        transform: 'scale(' + (1 - 0.15 * tq).toFixed(3) + ')',
        transformOrigin: '4px 4px'
      }
    }, /*#__PURE__*/React.createElement(Cursor, {
      s: 1.35
    })) : null);
  }

  /* ---------------- la superproduccion contra la idea simple ---------------- */

  function EscIdea(props) {
    var T = props.T,
      at = props.at;
    var pasos = props.pasos || [];
    var cS = props.cSimple,
      cCat = props.cCatapulta;
    var apaga = Easing.easeInOutCubic(clamp((T - cS) / 0.6, 0, 1));
    var nodos = pasos.map(function (ps, i) {
      return [190 + i * 214, 455 + (i % 2 ? 70 : -10)];
    });
    var c0 = props.cPasos,
      paso = props.paso || 0.42;
    // el punto que recorre la linea: va lento y no llega
    var u = clamp((T - (c0 + 0.6)) / Math.max(1, cS - c0), 0, 1);
    var tramo = u * (pasos.length - 1) * 0.55;
    var iA = Math.floor(tramo),
      fA = tramo - iA;
    var bola = nodos.length > 1 ? [lerp(nodos[iA][0], nodos[Math.min(iA + 1, nodos.length - 1)][0], fA), lerp(nodos[iA][1], nodos[Math.min(iA + 1, nodos.length - 1)][1], fA)] : [0, 0];
    var catap = cCat != null ? Easing.easeOutBack(clamp((T - cCat) / 0.5, 0, 1)) : 0;
    if (cCat != null && !props.mudo) {
      sonido('subida', cCat - 0.1, 0.3);
      sonido('whoosh', cCat, 0.4);
    }
    var pf = Easing.easeInOutCubic(clamp((T - cS - 0.1) / 0.5, 0, 1));
    var kF = T > cS + 0.4 ? kFlexion((T - cS - 0.4) / 0.9) : 0;
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transformOrigin: '100px 120px',
        transform: 'scale(' + (1 - 0.28 * apaga).toFixed(4) + ')',
        opacity: 1 - 0.6 * apaga,
        filter: apaga > 0.01 ? 'grayscale(' + apaga.toFixed(2) + ')' : undefined
      }
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: 110,
      y: 190,
      c: at + 0.1,
      ancla: "izq",
      tam: 0.8,
      marcadas: props.marcadas
    }, props.tituloPlan || 'La superproducción'), /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, nodos.slice(1).map(function (q, i) {
      var a = nodos[i],
        pr = prog(T, c0 + (i + 0.6) * paso, paso, Easing.easeInOutCubic);
      if (pr <= 0) return null;
      return /*#__PURE__*/React.createElement("line", {
        key: i,
        x1: a[0],
        y1: a[1],
        x2: lerp(a[0], q[0], pr),
        y2: lerp(a[1], q[1], pr),
        stroke: INK,
        strokeWidth: "6",
        strokeDasharray: "4 16",
        strokeLinecap: "round"
      });
    })), pasos.map(function (ps, i) {
      var c = c0 + i * paso,
        q = nodos[i];
      return /*#__PURE__*/React.createElement(React.Fragment, {
        key: i
      }, /*#__PURE__*/React.createElement(E.Pos, {
        x: q[0],
        y: q[1],
        e: entra(T, c, {
          dy: 30,
          blur: 8,
          desde: 0.3,
          dur: 0.45,
          ease: mov.suave
        }),
        dy: deriva(T, i * 0.7, 3)
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 150,
          height: 150,
          borderRadius: '50%',
          background: BLANCO,
          border: '7px solid ' + INK,
          boxShadow: SOMBRA_CHICA,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }
      }, /*#__PURE__*/React.createElement(E.Ico, {
        n: ps.ico,
        T: T,
        c: c + 0.1,
        tam: 96,
        grosor: 8
      }))), /*#__PURE__*/React.createElement(E.Pos, {
        x: q[0],
        y: q[1] + 112,
        e: entra(T, c + 0.12, {
          dy: 14,
          blur: 4
        })
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F_COND,
          fontWeight: 800,
          fontSize: 32,
          textTransform: 'uppercase',
          color: INK,
          whiteSpace: 'nowrap',
          letterSpacing: '0.02em'
        }
      }, ps.txt)));
    }), T > c0 + 0.6 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: bola[0] - 20,
        top: bola[1] - 92,
        width: 40,
        height: 40,
        borderRadius: 20,
        background: YEL,
        border: '6px solid ' + INK,
        boxShadow: SOMBRA_CHICA
      }
    }) : null, (props.notas || []).map(function (n, i) {
      return /*#__PURE__*/React.createElement(Nota, {
        key: i,
        T: T,
        c: n.c,
        x: n.x,
        y: n.y,
        tam: n.tam || 1,
        rot: n.rot,
        color: n.color
      }, n.txt);
    })), T >= cS - 0.05 ? /*#__PURE__*/React.createElement(E.Pos, {
      x: props.xSimple || 760,
      y: (props.ySimple || 660) - 60 * catap,
      e: entra(T, cS, {
        dy: 120,
        blur: 12,
        desde: 0.1,
        dur: 0.6,
        ease: mov.suave
      }),
      dy: deriva(T, 0.7, 4),
      rot: -3 + 2 * catap
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 760,
        background: YEL,
        borderRadius: 30,
        boxShadow: SOMBRA,
        padding: '34px 44px 40px',
        display: 'flex',
        alignItems: 'center',
        gap: 34
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 230,
        height: 150,
        position: 'relative',
        flex: 'none'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: -6,
        top: 146 - 288 * 0.85
      }
    }, /*#__PURE__*/React.createElement(E.Monigote, {
      tam: 300 * 0.85,
      pose: {
        de: POSES.arriba,
        a: POSES.abajo,
        k: kF
      },
      p: pf,
      grosor: 8
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 146,
        height: 7,
        borderRadius: 4,
        background: 'rgba(20,17,15,0.3)'
      }
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 24,
        letterSpacing: '0.12em',
        color: INK,
        marginBottom: 12
      }
    }, props.tituloSimple || 'LA IDEA SIMPLE'), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 66,
        lineHeight: 1,
        letterSpacing: '-0.035em',
        color: INK,
        whiteSpace: 'pre'
      }
    }, props.simple), props.subSimple ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginTop: 16
      }
    }, /*#__PURE__*/React.createElement(E.Ico, {
      n: "celular",
      T: T,
      c: cS + 0.3,
      tam: 46,
      grosor: 9,
      acento: BLANCO
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 700,
        fontSize: 32,
        color: INK
      }
    }, props.subSimple)) : null))) : null, cCat != null && T >= cCat ? function () {
      var pr = prog(T, cCat, 0.5, Easing.easeOutQuart);
      var x = (props.xSimple || 760) + 430,
        y0 = (props.ySimple || 660) - 40;
      return /*#__PURE__*/React.createElement("svg", {
        width: ANCHO,
        height: ALTO,
        style: {
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement("path", {
        d: 'M ' + x + ' ' + y0 + ' C ' + (x + 20) + ' ' + (y0 - 160) + ' ' + (x + 90) + ' ' + (y0 - 260) + ' ' + (x + 170) + ' ' + (y0 - 330),
        fill: "none",
        stroke: GRN,
        strokeWidth: "16",
        strokeLinecap: "round",
        pathLength: 1,
        strokeDasharray: "1 1",
        strokeDashoffset: 1 - pr
      }), pr > 0.85 ? /*#__PURE__*/React.createElement("path", {
        d: 'M ' + (x + 110) + ' ' + (y0 - 330) + ' L ' + (x + 172) + ' ' + (y0 - 332) + ' L ' + (x + 160) + ' ' + (y0 - 270),
        fill: "none",
        stroke: GRN,
        strokeWidth: "16",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }) : null);
    }() : null, props.notaCatapulta ? /*#__PURE__*/React.createElement(Nota, {
      T: T,
      c: cCat + 0.25,
      x: props.xNotaCat || 1250,
      y: props.yNotaCat || 250,
      color: "verde",
      tam: 1.3,
      rot: -8
    }, props.notaCatapulta) : null);
  }

  /* ---------------- la ciudad dibujada (vlogs en Barranquilla) ---------------- */

  // dibujo de linea original: rio con olas, un puente atirantado, un monumento alto con
  // mosaico de triangulos, palmeras y un corredor por el malecon. x0 = borde izquierdo
  function Ciudad(props) {
    var T = props.T,
      c = props.c,
      x0 = props.x0 || 860;
    var pd = function (k, d) {
      return prog(T, c + k, d || 0.9, Easing.easeInOutCubic);
    };
    var trazo = function (k) {
      return {
        pathLength: 1,
        strokeDasharray: '1 1',
        strokeDashoffset: 1 - pd(k)
      };
    };
    var X = function (x) {
      return x0 + x;
    };
    var olas = [0, 1, 2].map(function (i) {
      var y = 790 + i * 46,
        d = '';
      for (var x = 0; x <= 960; x += 20) d += (x ? ' L ' : 'M ') + X(x) + ' ' + (y + Math.sin(x / 60 + T * 2 + i) * 7).toFixed(1);
      return /*#__PURE__*/React.createElement("path", {
        key: i,
        d: d,
        fill: "none",
        stroke: i ? GRY : INK,
        strokeWidth: i ? 5 : 6,
        strokeLinecap: "round",
        style: {
          opacity: pd(0.1 + i * 0.1, 0.5)
        }
      });
    });
    var tri = [];
    var cols = [YEL, RED, GRN, INK, YEL, GRN, RED];
    for (var j = 0; j < 7; j++) {
      var yy = 420 + j * 48;
      tri.push(/*#__PURE__*/React.createElement("path", {
        key: 'a' + j,
        d: 'M ' + X(150) + ' ' + yy + ' L ' + X(178) + ' ' + (yy + 24) + ' L ' + X(150) + ' ' + (yy + 48) + ' Z',
        fill: cols[j]
      }));
      tri.push(/*#__PURE__*/React.createElement("path", {
        key: 'b' + j,
        d: 'M ' + X(262) + ' ' + yy + ' L ' + X(234) + ' ' + (yy + 24) + ' L ' + X(262) + ' ' + (yy + 48) + ' Z',
        fill: cols[(j + 3) % 7]
      }));
    }
    var pm = pd(0.55, 0.6);
    var palmera = function (x, h, k) {
      var tope = [X(x) + 18, 770 - h];
      return /*#__PURE__*/React.createElement("g", {
        style: {
          opacity: pd(k, 0.4)
        }
      }, /*#__PURE__*/React.createElement("path", _extends({
        d: 'M ' + X(x) + ' 772 Q ' + (X(x) - 6) + ' ' + (772 - h / 2) + ' ' + tope[0] + ' ' + tope[1],
        fill: "none",
        stroke: INK,
        strokeWidth: "9",
        strokeLinecap: "round"
      }, trazo(k))), [-150, -110, -60, -20, 25].map(function (a, i) {
        var r = a * Math.PI / 180,
          L = 70 + i % 2 * 14 + Math.sin(T * 1.6 + i) * 3;
        return /*#__PURE__*/React.createElement("path", _extends({
          key: i,
          d: 'M ' + tope[0] + ' ' + tope[1] + ' Q ' + (tope[0] + Math.cos(r) * L * 0.6) + ' ' + (tope[1] + Math.sin(r) * L * 0.6 - 16) + ' ' + (tope[0] + Math.cos(r) * L) + ' ' + (tope[1] + Math.sin(r) * L + 18),
          fill: "none",
          stroke: GRN,
          strokeWidth: "10",
          strokeLinecap: "round"
        }, trazo(k + 0.25)));
      }));
    };
    return /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: X(860),
      cy: 235,
      r: 58 + 3 * Math.sin(T * 2),
      fill: YEL,
      stroke: INK,
      strokeWidth: "6",
      style: {
        opacity: pd(0, 0.5)
      }
    }), /*#__PURE__*/React.createElement("path", _extends({
      d: 'M ' + X(130) + ' 772 L ' + X(150) + ' 392 L ' + X(262) + ' 392 L ' + X(282) + ' 772',
      fill: "none",
      stroke: INK,
      strokeWidth: "8",
      strokeLinejoin: "round"
    }, trazo(0.15))), /*#__PURE__*/React.createElement("g", {
      style: {
        opacity: pm
      }
    }, tri), /*#__PURE__*/React.createElement("rect", {
      x: X(178),
      y: 430,
      width: 56,
      height: 260,
      rx: 6,
      fill: BLANCO,
      stroke: INK,
      strokeWidth: "6",
      style: {
        opacity: pm
      }
    }), /*#__PURE__*/React.createElement("path", _extends({
      d: 'M ' + X(380) + ' 742 L ' + X(960) + ' 742',
      fill: "none",
      stroke: INK,
      strokeWidth: "10",
      strokeLinecap: "round"
    }, trazo(0.3))), [560, 800].map(function (px, i) {
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("path", _extends({
        d: 'M ' + X(px) + ' 800 L ' + X(px) + ' 500',
        stroke: INK,
        strokeWidth: "12",
        strokeLinecap: "round"
      }, trazo(0.4 + i * 0.1))), [-1, 1].map(function (sg) {
        return [0, 1, 2, 3].map(function (k) {
          return /*#__PURE__*/React.createElement("path", _extends({
            key: sg + ':' + k,
            d: 'M ' + X(px) + ' ' + (515 + k * 22) + ' L ' + X(px + sg * (70 + k * 40)) + ' 742',
            stroke: INK,
            strokeWidth: "3.5"
          }, trazo(0.6 + k * 0.05 + i * 0.1)));
        });
      }));
    }), palmera(40, 240, 0.35), palmera(318, 190, 0.5), olas);
  }
  function EscCiudad(props) {
    var T = props.T,
      at = props.at;
    var x0 = props.x0 || 860;
    var cPin = props.cCiudad;
    var kPin = T >= cPin ? Easing.easeOutBounce ? Easing.easeOutBounce(clamp((T - cPin) / 0.5, 0, 1)) : Easing.easeOutBack(clamp((T - cPin) / 0.5, 0, 1)) : 0;
    var pinX = x0 + 206,
      pinY = 382;
    var corre = props.cDeporte != null ? clamp((T - props.cDeporte) / 2.6, 0, 1) : 0;
    if (!props.mudo && cPin != null) sonido('pop', cPin + 0.3, 0.3);
    return /*#__PURE__*/React.createElement(Marco, {
      p: props
    }, /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: x0,
      y: 165,
      ancla: "izq",
      tam: 0.8,
      tiempos: props.tiempos,
      c: at + 0.1,
      marcadas: props.marcadas
    }, props.titulo), props.cVlog != null ? /*#__PURE__*/React.createElement(E.Pos, {
      x: x0 + 250,
      y: 170,
      ancla: "izq",
      e: entra(T, props.cVlog, {
        dy: 16,
        blur: 6
      }),
      rot: -3
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        background: RED,
        color: BLANCO,
        borderRadius: 14,
        padding: '8px 20px 10px',
        fontFamily: F_COND,
        fontWeight: 900,
        fontSize: 34,
        letterSpacing: '0.06em'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 18,
        height: 18,
        borderRadius: 9,
        background: BLANCO,
        opacity: 0.5 + 0.5 * Math.abs(Math.sin(T * 4))
      }
    }), "REC \xB7 VLOG")) : null, /*#__PURE__*/React.createElement(Ciudad, {
      T: T,
      c: cPin - 0.3,
      x0: x0
    }), T >= cPin ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: pinX,
        top: pinY - 300 * (1 - kPin),
        transform: 'translate(-50%,-100%)'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "90",
      height: "120",
      viewBox: "0 0 90 120"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 45 116 C 45 116 6 66 6 42 C 6 20 24 4 45 4 C 66 4 84 20 84 42 C 84 66 45 116 45 116 Z",
      fill: RED,
      stroke: INK,
      strokeWidth: "6"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "45",
      cy: "42",
      r: "15",
      fill: BLANCO,
      stroke: INK,
      strokeWidth: "5"
    }))) : null, props.txtPin ? /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: pinX + 52,
      y: pinY - 70,
      c: cPin + 0.45,
      dir: "izq",
      ancla: "izq",
      tam: 0.95
    }, props.txtPin) : null, props.cOtras != null ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (pinX + 20) + ' ' + (pinY - 50) + ' C ' + (pinX + 260) + ' ' + (pinY - 160) + ' ' + (pinX + 520) + ' ' + (pinY - 120) + ' ' + (x0 + 780) + ' ' + (pinY - 30),
      fill: "none",
      stroke: INK,
      strokeWidth: "6",
      strokeDasharray: "2 18",
      strokeLinecap: "round",
      style: {
        clipPath: 'inset(0 ' + ((1 - prog(T, props.cOtras, 0.8, Easing.easeInOutCubic)) * 100).toFixed(1) + '% 0 0)'
      }
    }), [[x0 + 600, pinY - 112], [x0 + 780, pinY - 30]].map(function (q, i) {
      var k = prog(T, props.cOtras + 0.4 + i * 0.25, 0.35, Easing.easeOutBack);
      return k > 0 ? /*#__PURE__*/React.createElement("circle", {
        key: i,
        cx: q[0],
        cy: q[1],
        r: 14 * k,
        fill: YEL,
        stroke: INK,
        strokeWidth: "5"
      }) : null;
    })), /*#__PURE__*/React.createElement(Nota, {
      T: T,
      c: props.cOtras + 0.2,
      x: x0 + 450,
      y: pinY + 28,
      tam: 1.05,
      rot: -4
    }, props.txtOtras || 'y otras ciudades…')) : null, corre > 0 && corre < 1 ? /*#__PURE__*/React.createElement(E.Figura, {
      T: T,
      x: x0 + 40 + 880 * corre,
      y: 742,
      c: props.cDeporte - 0.4,
      tam: 150,
      pose: "corre",
      fase: (T - props.cDeporte) * 2.4,
      grosor: 6
    }) : null, props.txtDeporte ? /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: x0 + 480,
      y: 985,
      c: props.cDeporte,
      dir: "arriba",
      tam: 1.05,
      fondo: "amarillo"
    }, props.txtDeporte) : null);
  }

  /* ---------------- flechas gordas de miniatura (encima de la camara, con p.capa) ---------------- */

  function CapaFlechas(props) {
    var T = props.T,
      at = props.at,
      dur = props.dur;
    var sal = sale(T, at + dur, 0.25);
    if (sal.opacity <= 0.002) return null;
    return /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        opacity: sal.opacity
      }
    }, (props.flechas || []).map(function (f, i) {
      var c = f.c == null ? at : f.c;
      var pr = prog(T, c, 0.28, Easing.easeOutCubic);
      if (pr <= 0) return null;
      var a = f.de,
        b = f.a;
      var ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      var lat = Math.sin((T - c) * 11) * 10 * pr;
      var bx = b[0] - Math.cos(ang) * lat,
        by = b[1] - Math.sin(ang) * lat;
      var ex = lerp(a[0], bx, pr),
        ey = lerp(a[1], by, pr);
      var cab = 92;
      var h1 = [ex - cab * Math.cos(ang - 0.6), ey - cab * Math.sin(ang - 0.6)],
        h2 = [ex - cab * Math.cos(ang + 0.6), ey - cab * Math.sin(ang + 0.6)];
      var cuerpo = 'M ' + a[0] + ' ' + a[1] + ' L ' + (ex - Math.cos(ang) * 30) + ' ' + (ey - Math.sin(ang) * 30);
      var punta = 'M ' + ex + ' ' + ey + ' L ' + h1[0] + ' ' + h1[1] + ' L ' + h2[0] + ' ' + h2[1] + ' Z';
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("path", {
        d: cuerpo,
        stroke: INK,
        strokeWidth: "62",
        strokeLinecap: "round",
        fill: "none"
      }), /*#__PURE__*/React.createElement("path", {
        d: punta,
        fill: INK,
        stroke: INK,
        strokeWidth: "20",
        strokeLinejoin: "round"
      }), /*#__PURE__*/React.createElement("path", {
        d: cuerpo,
        stroke: tono(f.color, RED),
        strokeWidth: "40",
        strokeLinecap: "round",
        fill: "none"
      }), /*#__PURE__*/React.createElement("path", {
        d: punta,
        fill: tono(f.color, RED)
      }));
    }));
  }

  // un sello suelto encima de la camara (con p.capa)
  function CapaSello(props) {
    var T = props.T,
      at = props.at,
      dur = props.dur;
    return /*#__PURE__*/React.createElement(Sello, {
      T: T,
      c: at,
      s: at + dur,
      x: props.x,
      y: props.y,
      rot: props.rot,
      color: props.color,
      relleno: props.relleno,
      tam: props.tam
    }, props.txt);
  }

  /* =========================================================
     TERCERA PASADA ("8 habitos"): camara que viaja dentro de una escena, tomas
     de apoyo a pantalla completa y tarjetas de capitulo que nacen de una grilla
     ========================================================= */

  // camara dentro de la escena: el dibujo es un lienzo grande y el encuadre viaja por el, sin cortes.
  // tomas: [{ x, y, z }, { c, d, x, y, z }, ...] = desde c, en d segundos, se va a mirar (x, y) con zoom z.
  // Se puede cambiar de rumbo a mitad de camino: cada toma parte de donde este la anterior.
  function mirada(T, tomas) {
    var a = tomas[0],
      x = a.x == null ? 960 : a.x,
      y = a.y == null ? 540 : a.y,
      z = Math.log(a.z || 1);
    for (var i = 1; i < tomas.length; i++) {
      var q = tomas[i];
      var k = (q.ease || Easing.easeInOutCubic)(clamp((T - q.c) / (q.d || 1), 0, 1));
      if (k <= 0) continue;
      x = lerp(x, q.x == null ? 960 : q.x, k);
      y = lerp(y, q.y == null ? 540 : q.y, k);
      z = lerp(z, Math.log(q.z || 1), k);
    }
    return {
      x: x,
      y: y,
      z: Math.exp(z)
    };
  }
  function Viaje(props) {
    var T = props.T,
      m = mirada(T, props.tomas);
    // nunca del todo quieta: una deriva muy lenta
    var dx = props.quieta ? 0 : Math.sin(T * 0.41) * 5,
      dy = props.quieta ? 0 : Math.cos(T * 0.33) * 4;
    var tx = 960 - m.x * m.z + dx,
      ty = 540 - m.y * m.z + dy;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: ANCHO,
        height: ALTO,
        transformOrigin: '0 0',
        transform: 'translate(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px) scale(' + m.z.toFixed(5) + ')'
      }
    }, typeof props.children === 'function' ? props.children(m) : props.children);
  }

  // toma de apoyo a pantalla completa. tomas: [{ clip, c, foco, velocidad, origen, desde }]: cada una entra
  // en su c con un golpe de zoom corto; todas empujan despacio hacia adelante. rotulos: [{ txt, x, y, c, s, dir, fondo, tam }]
  function EscToma(props) {
    var T = props.T,
      at = props.at,
      dur = props.dur;
    var tomas = props.tomas || [];
    var i = 0;
    for (var k = 0; k < tomas.length; k++) if (T >= (k === 0 ? -1e9 : tomas[k].c)) i = k;
    var q = tomas[i],
      ini = i === 0 ? at - 0.35 : q.c,
      fin = i + 1 < tomas.length ? tomas[i + 1].c : at + dur + 0.35;
    var u = clamp((T - ini) / Math.max(0.3, fin - ini), 0, 1);
    var largo = q.clip.cuadros / q.clip.fps;
    var vel = q.velocidad || clamp(largo / Math.max(0.3, fin - ini), 0.5, 1);
    var golpe = i === 0 ? 0 : 0.07 * (1 - prog(T, ini, 0.45));
    var z0 = q.z || 1.03,
      z = z0 + (q.empuje == null ? 0.075 : q.empuje) * u + golpe;
    var velo = props.velo == null ? 1 : props.velo;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: INK
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: 'scale(' + z.toFixed(4) + ')',
        transformOrigin: q.origen || '50% 45%',
        filter: golpe > 0.004 ? 'blur(' + (golpe * 60).toFixed(1) + 'px)' : undefined
      }
    }, /*#__PURE__*/React.createElement(Clip, {
      T: T,
      clip: q.clip,
      c: ini - (q.desde || 0) / vel,
      velocidad: vel,
      foco: q.foco
    })), velo ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: velo,
        background: 'linear-gradient(0deg, rgba(12,10,9,0.55) 0%, rgba(12,10,9,0.18) 26%, rgba(12,10,9,0) 46%), linear-gradient(180deg, rgba(12,10,9,0.30) 0%, rgba(12,10,9,0) 24%)'
      }
    }) : null, (props.rotulos || []).map(function (r, j) {
      return /*#__PURE__*/React.createElement(E.Rot, {
        key: j,
        T: T,
        x: r.x,
        y: r.y,
        c: r.c,
        s: r.s,
        dir: r.dir || 'ninguna',
        fondo: r.fondo,
        tam: r.tam || 1.5,
        ancla: r.ancla,
        sombra: true
      }, r.txt);
    }), props.titulo ? /*#__PURE__*/React.createElement(E.Titulo, {
      T: T,
      x: props.titulo.x || 960,
      y: props.titulo.y || 900,
      c: props.titulo.c,
      s: props.titulo.s,
      tiempos: props.titulo.tiempos,
      tam: props.titulo.tam || 1.1,
      color: "blanco",
      marcadas: props.titulo.marcadas,
      ancla: props.titulo.ancla,
      sombra: true
    }, props.titulo.txt) : null, (props.notas || []).map(function (n, j) {
      return /*#__PURE__*/React.createElement(Nota, {
        key: 'n' + j,
        T: T,
        c: n.c,
        s: n.s,
        x: n.x,
        y: n.y,
        tam: n.tam || 1.3,
        rot: n.rot,
        color: n.color || 'blanco',
        borde: "tinta",
        ancla: n.ancla
      }, n.txt);
    }), props.extra ? props.extra(T) : null);
  }

  // la tarjeta de un capitulo dibujada en 1920x1080: en la grilla se ve chica y al acercarse ES el capitulo
  function TarjetaCap(props) {
    var T = props.T,
      n = props.n,
      it = props.it,
      listo = props.listo,
      activa = props.activa;
    var fondo = listo ? YEL : BLANCO;
    var txt = props.c == null ? 0 : 1;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: ANCHO,
        height: ALTO,
        borderRadius: 90 * (1 - (props.llena || 0)),
        overflow: 'hidden',
        background: activa ? 'radial-gradient(ellipse 78% 74% at 50% 46%, #FFFFFF 0%, #F6F4EF 55%, #DAD6CF 100%)' : fondo,
        boxShadow: '0 30px 160px rgba(20,17,15,0.30)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 150,
        top: 540,
        transform: 'translateY(-50%)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 380,
        lineHeight: 0.86,
        letterSpacing: '-0.06em',
        color: INK
      }
    }, '0' + n), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 30,
        width: 430,
        background: listo ? INK : YEL,
        marginTop: 34,
        borderRadius: 6
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: activa ? lerp(1010, 1500, props.llena || 0) : 1010,
        top: activa ? lerp(270, 90, props.llena || 0) : 270,
        transformOrigin: '0 0',
        transform: 'scale(' + (activa ? lerp(1, 0.52, props.llena || 0) : 1).toFixed(4) + ')'
      }
    }, /*#__PURE__*/React.createElement(E.Ico, {
      n: it.ico,
      p: 1,
      tam: 540,
      grosor: 9,
      acento: listo ? BLANCO : YEL
    })), txt ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 700,
        top: 540 - 230 * props.pl,
        width: 8,
        height: 460 * props.pl,
        background: INK,
        borderRadius: 4
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 780,
        top: props.sub ? 610 : 570,
        transform: 'translateY(-50%)',
        width: 1050
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 32,
        letterSpacing: '0.16em',
        color: L.TENUE,
        marginBottom: 24,
        opacity: clamp((T - props.c + 0.35) / 0.3, 0, 1)
      }
    }, 'CAPÍTULO ' + n + ' DE ' + props.de), /*#__PURE__*/React.createElement(E.Palabras, {
      T: T,
      txt: props.titulo.toUpperCase(),
      c: props.c,
      tiempos: props.tiempos,
      escalonado: 0.07,
      fs: props.fs || 104,
      peso: 900,
      alinear: "izq",
      ancho: 1050,
      marcadas: props.marcadas,
      tracking: "-0.03em"
    }), props.sub ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 34
      }
    }, /*#__PURE__*/React.createElement(Nota0, {
      T: T,
      c: props.cSub
    }, props.sub)) : null)) : null, listo ? /*#__PURE__*/React.createElement("svg", {
      width: 330,
      height: 330,
      viewBox: "0 0 120 120",
      style: {
        position: 'absolute',
        right: 70,
        top: 60
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "60",
      cy: "60",
      r: "54",
      fill: GRN
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 34 62 L 52 80 L 88 42",
      fill: "none",
      stroke: BLANCO,
      strokeWidth: "13",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      pathLength: 1,
      strokeDasharray: "1 1",
      strokeDashoffset: 1 - props.pCheck
    })) : null);
  }
  // renglon a mano sin posicion (dentro de otra pieza)
  function Nota0(props) {
    var pi = prog(props.T, props.c, 0.6, Easing.easeInOutSine);
    if (pi <= 0) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        clipPath: 'inset(-20% ' + ((1 - pi) * 100).toFixed(1) + '% -20% 0)',
        fontFamily: F_MANO,
        fontWeight: 700,
        fontSize: props.fs || 104,
        lineHeight: 0.95,
        color: INK,
        whiteSpace: 'nowrap',
        transform: 'rotate(-2deg)',
        transformOrigin: '0 50%'
      }
    }, props.children);
  }

  // capitulo: la grilla de los N habitos (los hechos en amarillo, con su visto) y la camara entra en el que sigue,
  // que crece hasta ser la pantalla. habitos: [{ ico }]; cTitulo: el segundo en que se dice el titulo
  function EscCapGrilla(props) {
    var T = props.T,
      at = props.at,
      n = props.n,
      hs = props.habitos;
    var esc = 0.2,
      cw = ANCHO * esc,
      ch = ALTO * esc,
      gx = 44,
      gy = 56;
    var x0 = 960 - (4 * cw + 3 * gx) / 2,
      y0 = 560 - (2 * ch + gy) / 2;
    var pos = function (i) {
      return [x0 + i % 4 * (cw + gx), y0 + Math.floor(i / 4) * (ch + gy)];
    };
    var cE = at + (props.espera == null ? 0.5 : props.espera),
      dE = 0.85;
    var act = pos(n - 1),
      centro = [act[0] + cw / 2, act[1] + ch / 2];
    var tomas = [{
      x: 960,
      y: 540,
      z: 1.0
    }, {
      c: at - 0.3,
      d: 1.2,
      x: lerp(960, centro[0], 0.08),
      y: lerp(540, centro[1], 0.08),
      z: 1.06,
      ease: Easing.easeOutCubic
    }, {
      c: cE,
      d: dE,
      x: centro[0],
      y: centro[1],
      z: 1 / esc,
      ease: Easing.easeInOutQuart
    }];
    var m = mirada(T, tomas);
    var llena = clamp((Math.log(m.z) - Math.log(2.2)) / (Math.log(5) - Math.log(2.2)), 0, 1);
    sonido('golpe', cE + dE * 0.72, 0.45);
    if (n > 1) sonido('ding', at + 0.12, 0.35);
    var orden = hs.map(function (h, i) {
      return i;
    }).filter(function (i) {
      return i !== n - 1;
    }).concat([n - 1]);
    var quieto = clamp((T - cE - dE) / Math.max(0.5, props.dur - 0.5 - dE), 0, 1);
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      empuje: 0
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: 'scale(' + (1 + 0.03 * Easing.easeInOutSine(quieto)).toFixed(4) + ')'
      }
    }, /*#__PURE__*/React.createElement(Viaje, {
      T: T,
      tomas: tomas,
      quieta: true
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: x0,
        top: y0 - 104,
        opacity: 1 - clamp((T - cE) / 0.35, 0, 1),
        fontFamily: F,
        fontWeight: 900,
        fontSize: 60,
        letterSpacing: '-0.03em',
        color: INK,
        whiteSpace: 'nowrap'
      }
    }, props.encabezado || hs.length + ' hábitos'), orden.map(function (i) {
      var p = pos(i),
        act = i === n - 1,
        listo = i < n - 1;
      var nuevo = i === n - 2; // el que se acaba de terminar se pinta ahora
      var pc = nuevo ? prog(T, at + 0.1, 0.4, Easing.easeInOutCubic) : 1;
      var bote = nuevo ? 1 + 0.08 * Math.sin(Math.PI * clamp((T - at - 0.05) / 0.4, 0, 1)) : act ? 1 + 0.05 * Easing.easeInOutCubic(clamp((T - at - 0.15) / 0.35, 0, 1)) * (1 - llena) : 1;
      if (!act && llena >= 1) return null;
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: p[0],
          top: p[1],
          width: ANCHO,
          height: ALTO,
          transformOrigin: '0 0',
          transform: 'scale(' + esc + ')',
          opacity: act ? 1 : listo ? 1 : 0.82
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: ANCHO,
          height: ALTO,
          position: 'relative',
          transform: 'scale(' + bote.toFixed(4) + ')'
        }
      }, /*#__PURE__*/React.createElement(TarjetaCap, {
        T: T,
        n: i + 1,
        it: hs[i],
        listo: listo && (!nuevo || pc > 0.02),
        pCheck: pc,
        activa: act,
        llena: act ? llena : 0,
        de: hs.length,
        c: act ? props.cTitulo : null,
        pl: prog(T, cE + dE * 0.75, 0.6, Easing.easeInOutCubic),
        titulo: props.titulo,
        tiempos: act ? props.tiempos : null,
        marcadas: props.marcadas,
        sub: props.sub,
        cSub: props.cSub,
        fs: props.fs
      })));
    }))));
  }

  // tarjeta de un estudio: revista, ano, autores y el titulo con el subrayado que sigue a la voz
  // resaltar: [{ txt (un pedazo exacto del titulo), c }]; datos: [{ txt, c }] abajo
  function Estudio(props) {
    var T = props.T,
      w = props.w || 980,
      c = props.c;
    var titulo = props.titulo,
      marcas = props.resaltar || [];
    var trozos = [{
      t: titulo
    }];
    marcas.forEach(function (m) {
      var out = [];
      trozos.forEach(function (tr) {
        var i = tr.c == null ? tr.t.indexOf(m.txt) : -1;
        if (i < 0) {
          out.push(tr);
          return;
        }
        if (i > 0) out.push({
          t: tr.t.slice(0, i)
        });
        out.push({
          t: m.txt,
          c: m.c
        });
        if (i + m.txt.length < tr.t.length) out.push({
          t: tr.t.slice(i + m.txt.length)
        });
      });
      trozos = out;
    });
    var fs = props.fs || 50;
    return /*#__PURE__*/React.createElement(E.Tarjeta, {
      T: T,
      x: props.x,
      y: props.y,
      w: w,
      radio: 26,
      c: c,
      s: props.s,
      rot: props.rot || 0,
      giroY: -10,
      relleno: '44px 54px 46px'
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        marginBottom: 26
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: INK,
        color: BLANCO,
        fontFamily: F,
        fontWeight: 800,
        fontSize: 25,
        letterSpacing: '0.04em',
        padding: '8px 16px 9px',
        borderRadius: 7,
        whiteSpace: 'nowrap'
      }
    }, props.revista), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 27,
        color: INK
      }
    }, props.ano), props.tipo ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 21,
        color: 'rgba(20,17,15,0.55)',
        marginLeft: 'auto',
        whiteSpace: 'nowrap',
        letterSpacing: '0.04em'
      }
    }, props.tipo) : null), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "Georgia, 'Times New Roman', serif",
        fontWeight: 700,
        fontSize: fs,
        lineHeight: 1.28,
        color: INK,
        letterSpacing: '-0.01em'
      }
    }, trozos.map(function (tr, i) {
      if (tr.c == null) return /*#__PURE__*/React.createElement("span", {
        key: i
      }, tr.t);
      var pm = prog(T, tr.c, 0.12 + 0.022 * tr.t.length, Easing.easeInOutSine);
      return /*#__PURE__*/React.createElement("span", {
        key: i,
        style: {
          backgroundImage: 'linear-gradient(' + YEL + ',' + YEL + ')',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: '0 88%',
          backgroundSize: (pm * 100).toFixed(1) + '% 58%',
          padding: '0 3px',
          margin: '0 -3px',
          WebkitBoxDecorationBreak: 'slice'
        }
      }, tr.t);
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 26,
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 23,
        color: 'rgba(20,17,15,0.6)'
      }
    }, props.autores), props.doi ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 20,
        color: 'rgba(20,17,15,0.42)'
      }
    }, 'doi.org/' + props.doi) : null);
  }
  global.LARGOS.K = {
    clip: clip,
    Clip: Clip,
    Telefono: Telefono,
    Ventana: Ventana,
    Curva: Curva,
    Meta: Meta,
    Boton: Boton,
    Cursor: Cursor,
    POSES: POSES,
    kFlexion: kFlexion,
    diaEn: diaEn,
    valorEn: valorEn,
    Encabezado: Encabezado,
    EscCurva: EscCurva,
    EscTelefonos: EscTelefonos,
    EscIgualdad: EscIgualdad,
    EscPlan: EscPlan,
    EscMeta: EscMeta,
    EscSerie: EscSerie,
    EscCien: EscCien,
    EscLinea: EscLinea,
    EscVistas: EscVistas,
    EscEquipo: EscEquipo,
    EscBalanza: EscBalanza,
    EscBucle: EscBucle,
    EscRequisitos: EscRequisitos,
    EscSemanas: EscSemanas,
    EscFinal: EscFinal,
    Nota: Nota,
    Sello: Sello,
    Rodillo: Rodillo,
    Pegatina: Pegatina,
    Cerebro: Cerebro,
    Globo: Globo,
    Pulgar: Pulgar,
    Avion: Avion,
    Ciudad: Ciudad,
    EscContador: EscContador,
    EscTareas: EscTareas,
    EscRedes: EscRedes,
    EscMente: EscMente,
    EscIdea: EscIdea,
    EscCiudad: EscCiudad,
    CapaLike: CapaLike,
    CapaFlechas: CapaFlechas,
    CapaSello: CapaSello,
    mirada: mirada,
    Viaje: Viaje,
    EscToma: EscToma,
    EscCapGrilla: EscCapGrilla,
    Estudio: Estudio,
    Nota0: Nota0
  };
})(window);
