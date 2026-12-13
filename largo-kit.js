/* GENERADO por compilar.js desde largo-kit.jsx — no editar a mano. */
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
    var h = w * 2.04;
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
        width: w,
        height: h,
        borderRadius: radio,
        background: INK,
        padding: bisel,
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
      style: {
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
      w = props.pip ? 1130 : 1480,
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
    EscFinal: EscFinal
  };
})(window);
