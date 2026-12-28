/* GENERADO por compilar.js desde largo-vertical.jsx — no editar a mano. */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ============================================================
   LARGO-VERTICAL — window.LARGOS.Vertical: clips 9:16 (1080x1920) sacados
   de un video largo, con las MISMAS animaciones rearmadas para el vertical
   (pedido del autor: "redimensionarlas en formato vertical").

   Un clip es uno o varios tramos del corte (segundos del corte, en el orden
   en que se quieren) y lee el plan del largo tal cual:

     escenas   (p.escena, p.lista; pip, divididas o a pantalla completa) se
               dibujan en un PANEL arriba: la escena entera en su caja de
               1920x1080, achicada y recortada a la parte que tiene contenido,
               y el panel baja como una cortina. Dos escenas pegadas se funden.
     camara    abajo (o el cuadro entero si no hay escena): la cara centrada
               con el seguimiento de herramientas/seguir-cara.py
               (largos/<id>/cara.js), con los empujes, golpes de zoom y el
               cambio de plano en cada salto del corte que ya tiene el plan.
     textos    los titulares, cajas y etiquetas van centrados arriba (o
               debajo del panel si hay escena); las frases clave ("linea") se
               reemplazan por subtitulos palabra por palabra (la palabra que
               suena en amarillo; las marcadas, en su caja).

   Los clips se registran en largos/<id>/verticales.jsx:

     LARGOS.vertical({
       id: 'rumbo', n: 1, nombre: 'zona-de-confort', titulo: 'Zona de confort',
       tramos: [[a, b], ...],          // segundos del corte, en orden
       gancho: { txt, marcadas, hasta }, // titular de arriba al empezar (hasta: segundo del clip)
       regiones: [{ en, caja: [x0, y0, x1, y1], alto, props }],  // la parte de una escena que entra en el panel
                                                     // (props: lo que cambia de la escena en vertical)
       claves: { palabra: 'amarillo' | 'rojo' | 'verde' },  // palabras que llevan caja en los subtitulos
       reemplazos: { 'mil 173': '1.173' }, // como se escribe en los subtitulos lo que dice
       extra: [p.caja(...)],           // textos solo para el vertical
       sin: function (beat) { ... }    // beats del largo que no van
       propias: [{ ini, fin, C, props }], // escenas hechas para el vertical (1080 de ancho, a pantalla llena), en
                                       // segundos del CLIP: reemplazan a las del plan (ver L.relojVertical)
       textos: [...],                  // titulares sobre la camara, tambien en segundos del clip
       cierre: { dur, C },             // la ultima pantalla (invita al video completo)
       sello: true, flash: false,      // la firma arriba a la izquierda; sin destello blanco en las uniones
       vozPareja: true,                // la voz solo con una ganancia igual para todo (nada de compresor)
       yTitular, tamTitular            // altura y tamano de los titulares
     })

   L.relojVertical(tramos) da la funcion segundo del corte -> segundo del clip.
   Con mirada.js cargado avisa en la consola si se lo ve sin mirar a la camara
   (un aviso de 0.2 s suele ser un parpadeo: mirar el cuadro).

   Pagina: largo.html#<id>/vertical/<n> (vista previa) y .../render (grabar con
   herramientas/grabar-vertical.js).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useRef = React.useRef;
  var Easing = global.Easing,
    clamp = global.clamp;
  var L = global.LARGOS,
    E = L.E,
    mov = L.mov,
    I = L.interno;
  var INK = '#14110F',
    YEL = '#FFD400',
    RED = '#E03A2F',
    GRN = '#16A06A',
    BLANCO = '#FFFFFF';
  var COLOR = {
    amarillo: YEL,
    rojo: RED,
    verde: GRN,
    blanco: BLANCO,
    negro: INK
  };
  var F = L.F;
  var VW = 1080,
    VH = 1920; // el clip
  var FW = 1920,
    FH = 1080; // el cuadro de la camara, en las unidades del plan
  var ARRIBA = 150; // el contenido del panel empieza debajo de la barra de la app
  var PANEL_MAX = 960; // el panel de la escena llega hasta aca; debajo, la cara
  var BANDA = [0.2, 0.75]; // la franja del cuadro que puede verse (el grabador manda solo esa)
  var ABRE = 0.42,
    CIERRA = 0.4; // la cortina del panel

  var VERTICALES = [];
  function vertical(v) {
    VERTICALES.push(v);
  }
  function verticales(id) {
    return VERTICALES.filter(function (v) {
      return v.id === id;
    });
  }
  function lerp(a, b, k) {
    return a + (b - a) * k;
  }
  var eio = Easing.easeInOutCubic;
  var CRUZA = 0.5; // dos escenas propias pegadas: una empuja a la otra

  // los bordes caen en un cuadro exacto (30 fps): camara, voz y capas cortan juntas
  function enCuadro(x) {
    return Math.round(x * 30) / 30;
  }

  // el reloj de un clip: u(segundo del corte) -> segundo del clip. Las escenas y los textos propios de un
  // clip vertical (v.propias, v.textos) se escriben con el, asi cruzan la union de dos tramos sin saltar.
  function reloj(tramos) {
    var segs = [],
      acc = 0;
    tramos.forEach(function (r) {
      var a = enCuadro(r[0]),
        b = enCuadro(r[1]);
      segs.push({
        a: a,
        b: b,
        t0: acc
      });
      acc += b - a;
    });
    var u = function (T) {
      var mejor = null,
        falta = 1e9;
      segs.forEach(function (s) {
        var d = T < s.a ? s.a - T : T > s.b ? T - s.b : 0;
        if (d < falta) {
          falta = d;
          mejor = s;
        }
      });
      if (falta > 0.6 && global.console) console.warn('vertical: ese momento no esta en el clip', T.toFixed(2));
      return mejor.t0 + (T - mejor.a);
    };
    u.fin = acc;
    return u;
  }

  /* =========================================================
     PREPARAR: tramos, escenas, textos, subtitulos y efectos del clip
     ========================================================= */

  function preparar(v, def) {
    var q = enCuadro;
    var segs = [],
      acc = 0;
    (v.tramos || []).forEach(function (r) {
      var a = q(r[0]),
        b = q(r[1]);
      segs.push({
        a: a,
        b: b,
        t0: acc
      });
      acc += b - a;
    });
    var durVoz = acc,
      cierre = v.cierre || null,
      dur = acc + (cierre ? enCuadro(cierre.dur) : 0);
    // segundo del clip -> segundo del corte
    function aT(tt) {
      for (var i = 0; i < segs.length; i++) {
        var s = segs[i];
        if (tt < s.t0 + (s.b - s.a) || i === segs.length - 1) return s.a + clamp(tt - s.t0, 0, s.b - s.a);
      }
      return 0;
    }
    function segDe(T) {
      for (var i = 0; i < segs.length; i++) if (T >= segs[i].a - 1e-6 && T <= segs[i].b + 1e-6) return segs[i];
      return null;
    }
    // segundo del corte -> segundo del clip (null si ese momento no esta en el clip)
    function aTau(T) {
      var s = segDe(T);
      return s ? s.t0 + (T - s.a) : null;
    }
    function dentro(a, b) {
      return segs.some(function (s) {
        return a < s.b && b > s.a;
      });
    }
    var sin = v.sin || function () {
      return false;
    };

    // ---------- escenas: la parte con contenido de cada una, achicada al panel ----------
    // v.propias: escenas pensadas para el vertical (1080 de ancho y el alto del panel en ese momento), en segundos
    // del CLIP: { ini, fin, C, props, alto, entra }. alto: numero, 'llena' (tapa la camara) o [[segundo, alto], ...]
    var propias = !!v.propias;
    var escenas = propias ? v.propias.filter(Boolean).map(function (b) {
      var altos = Array.isArray(b.alto) ? b.alto : [[-1e9, b.alto || PANEL_MAX]];
      return {
        b: b,
        propia: true,
        ini: b.ini,
        fin: b.fin,
        entra: b.entra || 'desliza',
        altos: altos.map(function (h) {
          return [h[0], h[1] === 'llena' ? VH : h[1]];
        }),
        abierta: b.ini < 0.05
      };
    }) : def.pantallas.filter(function (b) {
      return !b.capitulo && dentro(b.ini - 0.4, b.fin + 0.3) && !sin(b);
    }).map(function (b) {
      var capa = I.capaDe(b);
      var izq = typeof b.camara === 'string' && b.camara.indexOf('izq') >= 0;
      var caja = capa === 'dividida' ? izq ? [800, 30, 1900, 1060] : [20, 30, 1120, 1060] : capa === 'pip' ? [0, 0, 1460, 1080] : [0, 0, 1920, 1080];
      var reg = (v.regiones || []).filter(function (r) {
        return r.en >= b.ini - 0.6 && r.en <= b.fin;
      })[0] || {};
      if (reg.caja) caja = reg.caja;
      var w = caja[2] - caja[0],
        h = caja[3] - caja[1];
      var maxAlto = reg.alto || v.altoPanel || PANEL_MAX;
      var sc = reg.escala || Math.min(1040 / w, (maxAlto - ARRIBA - 25) / h);
      var e = {
        b: b,
        capa: capa,
        izq: izq,
        caja: caja,
        sc: sc,
        alto: ARRIBA + h * sc + 25,
        ini: b.ini,
        fin: b.fin,
        props: reg.props
      };
      // en el borde de un tramo: la cortina ya esta abajo al empezar, y sube antes del corte
      segs.forEach(function (s) {
        if (e.ini - s.a > -0.6 && e.ini - s.a < 0.6 && e.ini < s.b) e.abierta = true;
        if (s.b - e.fin > -1.2 && s.b - e.fin < 0.6 && e.fin > s.a) e.fin = Math.min(e.fin, s.b - 0.35);
      });
      return e;
    });
    escenas.forEach(function (e) {
      e.vino = escenas.some(function (o) {
        return o !== e && Math.abs(o.fin - e.ini) < 0.12;
      });
      e.sigue = escenas.some(function (o) {
        return o !== e && Math.abs(o.ini - e.fin) < 0.12;
      });
    });

    // ---------- textos encima (titular, caja, etiqueta) ----------
    var encima = propias ? (v.textos || []).filter(Boolean) : def.encima.filter(function (b) {
      return b.tipo === 'texto' && b.estilo && b.estilo !== 'linea' && dentro(b.ini, b.fin);
    }).concat((v.extra || []).filter(Boolean)).filter(function (b) {
      return !sin(b);
    }).map(function (b) {
      var s = segDe(b.ini) || segs[0];
      return Object.assign({}, b, {
        fin: Math.min(b.fin, s.b - 0.3)
      });
    }).filter(function (b) {
      return b.fin - b.ini >= 0.4;
    });
    // lo que el vertical todavia no sabe rearmar: avisa (no sale)
    def.encima.concat(def.detras).forEach(function (b) {
      if (propias || !dentro(b.ini, b.fin)) return;
      if (b.tipo === 'texto') return;
      if (global.console) console.warn('vertical: no rearmo', b.tipo, b.ini.toFixed(2));
    });

    // ---------- subtitulos ----------
    var marcas = [];
    if (!propias) def.encima.forEach(function (b) {
      if (b.tipo !== 'texto' || (b.estilo || 'linea') !== 'linea' || !dentro(b.ini, b.fin)) return;
      (b.marcadas || []).forEach(function (m) {
        var pz = String(m).split(':');
        marcas.push([b.ini - 0.3, b.fin + 0.3, I.norm(pz[0]), pz[1] || 'amarillo']);
      });
    });
    var claves = {};
    Object.keys(v.claves || {}).forEach(function (k) {
      claves[I.norm(k)] = v.claves[k];
    });
    var reemplazos = Object.keys(v.reemplazos || {}).map(function (k) {
      return {
        q: k.split(/\s+/).map(I.norm),
        txt: v.reemplazos[k]
      };
    });
    var claveDe = function (w) {
      var k = I.norm(w.p);
      if (claves[k]) return claves[k];
      for (var i = 0; i < marcas.length; i++) if (w.ini >= marcas[i][0] && w.ini <= marcas[i][1] && marcas[i][2] === k) return marcas[i][3];
      return null;
    };
    var limpiar = function (p) {
      return String(p).replace(/^[.,;:…"']+/, '').replace(/[.,;:…"']+$/, '').toLocaleUpperCase('es');
    };
    var tr = I.transcripcion(def.id);
    var bloques = [];
    segs.forEach(function (s) {
      var ws = tr.palabras.filter(function (w) {
        // con tramos ajustados al silencio: solo la palabra que se oye (no la que quedo cortada en la union)
        if (propias) return Math.min(w.fin, s.b) - Math.max(w.ini, s.a) >= (w.ini < s.a ? 0.7 : 0.4) * (w.fin - w.ini);
        return w.ini >= s.a - 0.05 && w.ini < s.b - 0.02;
      });
      // el reconocedor a veces anota dos veces la misma palabra
      if (propias) ws = ws.filter(function (w, i) {
        return !i || w.p !== ws[i - 1].p || w.ini - ws[i - 1].ini > 0.1;
      });
      // reemplazos de secuencias ('mil 173' -> '1.173')
      var pal = [];
      for (var i = 0; i < ws.length; i++) {
        var hecho = false;
        for (var r = 0; r < reemplazos.length && !hecho; r++) {
          var q = reemplazos[r].q,
            ok = i + q.length <= ws.length;
          for (var j = 0; ok && j < q.length; j++) if (I.norm(ws[i + j].p) !== q[j]) ok = false;
          if (ok) {
            var ult = ws[i + q.length - 1];
            pal.push({
              p: reemplazos[r].txt + (/[.,?!]$/.test(ult.p) ? ult.p.slice(-1) : ''),
              ini: ws[i].ini,
              fin: ult.fin,
              fijo: reemplazos[r].txt
            });
            i += q.length - 1;
            hecho = true;
          }
        }
        if (!hecho) pal.push(ws[i]);
      }
      var act = [];
      var largo = function () {
        return act.reduce(function (n, x) {
          return n + x.txt.length + 1;
        }, 0);
      };
      var cerrar = function () {
        if (act.length) bloques.push({
          ws: act,
          ini: act[0].ini,
          fin: act[act.length - 1].fin,
          seg: s
        });
        act = [];
      };
      pal.forEach(function (w) {
        var txt = w.fijo || limpiar(w.p);
        if (!txt) return;
        var prev = act[act.length - 1];
        if (prev && (w.ini - prev.fin > 0.32 || act.length >= 3 || largo() + txt.length > 17)) cerrar();
        act.push({
          txt: txt,
          ini: Math.max(w.ini, s.a),
          fin: Math.min(w.fin, s.b),
          clave: claveDe(w)
        });
        if (/[.?!,]$/.test(w.p)) cerrar();
      });
      cerrar();
    });
    bloques.forEach(function (bl, i) {
      var sig = bloques[i + 1];
      var hasta = bl.fin + 0.6;
      if (sig && sig.seg === bl.seg) hasta = Math.min(hasta, sig.ini - 0.04);
      bl.hasta = Math.max(Math.min(hasta, bl.seg.b), bl.fin);
      bl.medio = aTau((bl.ini + bl.fin) / 2);
    });

    // ---------- la cara ----------
    var CARA = (global.CARAS || {})[def.id];
    var saltos = ((global.CORTES || {})[def.id] || {}).saltos || [];
    function cara(T) {
      if (!CARA) return v.cara || [0.5, 0.46, 0.33];
      var n = CARA.x.length - 1;
      var u = T / CARA.paso,
        i0 = clamp(Math.floor(u), 0, n),
        i1 = Math.min(n, i0 + 1);
      var k = clamp(u - i0, 0, 1);
      // en un salto del corte el encuadre cambia de golpe (no se desliza)
      for (var j = 0; j < saltos.length; j++) {
        var sj = saltos[j];
        if (sj > i0 * CARA.paso && sj <= i1 * CARA.paso) {
          k = T >= sj ? 1 : 0;
          break;
        }
      }
      var dx = v.dxCara || 0,
        dy = v.dyCara || 0;
      return [lerp(CARA.x[i0], CARA.x[i1], k) + dx, lerp(CARA.y[i0], CARA.y[i1], k) + dy, lerp(CARA.h[i0], CARA.h[i1], k)];
    }

    // ---------- efectos fijos (los de las escenas se suman al dibujarlas) ----------
    var cuesFijas = [];
    var cue = function (tipo, T, g, mano) {
      var tt = propias && !mano ? T : aTau(T);
      if (tt == null || tt < 0 || tt > dur) return;
      var c = {
        tipo: tipo,
        t: Math.round(tt * 1000) / 1000,
        g: g
      };
      if (mano) c.mano = true;
      cuesFijas.push(c);
    };
    escenas.forEach(function (e) {
      if (!e.vino && !e.abierta) cue('whoosh', e.ini - ABRE, 0.3);
      if (!e.sigue) cue('whoosh', e.fin - 0.05, 0.16);
    });
    encima.forEach(function (b) {
      if (b.sfx === false) return;
      if (b.estilo === 'titular') cue('whoosh', b.ini - 0.05, 0.25);else if (b.estilo === 'caja') cue('pop', b.ini, 0.4);else if (b.estilo === 'etiqueta') cue('click', b.ini, 0.3);
    });
    def.camaras.forEach(function (c) {
      var g = propias ? aTau(c.ini) : c.ini;
      if (c.mov === 'golpe' && g != null) cue('golpe', g, 0.4);
    });
    if (cierre) cue('whoosh', propias ? durVoz - ABRE : 1e9, 0.35);
    (def.cuesFijos || []).forEach(function (c) {
      if (c.mano) cue(c.tipo, c.t, c.g, true);
    });
    if (v.gancho) cuesFijas.push({
      tipo: 'whoosh',
      t: 0.02,
      g: 0.28
    });
    var P = {
      v: v,
      def: def,
      segs: segs,
      dur: dur,
      durVoz: durVoz,
      cierre: cierre,
      propias: propias,
      aT: aT,
      aTau: aTau,
      segDe: segDe,
      escenas: escenas,
      encima: encima,
      bloques: bloques,
      cara: cara,
      cuesFijas: cuesFijas,
      uniones: segs.slice(1).map(function (s) {
        return s.t0;
      }),
      banda: v.banda || BANDA
    };
    if (propias) P.avisosMirada = revisarMirada(P);
    return P;
  }

  // la regla del autor: si no esta mirando a la camara, no sale. Lista los ratos (segundos del clip) en que la
  // camara se ve y el mira a otro lado (ventanas de largos/<id>/mirada.js)
  function revisarMirada(P) {
    var vent = (global.MIRADA || {})[P.def.id],
      out = [],
      act = null;
    if (!vent) return out;
    for (var i = 0; i <= Math.round(P.durVoz * 30); i++) {
      var tau = i / 30,
        T = P.aT(tau + 0.001),
        est = estadoPanel(P, tau);
      var mal = VH - est.hp > 420 && !vent.some(function (w) {
        return T >= w[0] && T <= w[1];
      });
      if (mal) {
        if (!act) {
          act = [tau, tau];
          out.push(act);
        }
        act[1] = tau;
      } else act = null;
    }
    out = out.filter(function (m) {
      return m[1] - m[0] > 0.12;
    });
    out.forEach(function (m) {
      if (global.console) console.warn('vertical ' + P.v.n + ': se ve y no mira a la camara', m[0].toFixed(2) + '-' + m[1].toFixed(2));
    });
    return out;
  }

  /* =========================================================
     EL PANEL DE LA ESCENA (arriba) y la cortina
     ========================================================= */

  // el alto de una escena propia en ese segundo: pasa de un alto al siguiente en 0,55 s
  function altoDe(e, T) {
    var h = e.altos[0][1];
    for (var i = 1; i < e.altos.length; i++) h = lerp(h, e.altos[i][1], Easing.easeInOutQuart(clamp((T - e.altos[i][0]) / 0.55, 0, 1)));
    return h;
  }
  function estadoPanel(P, T) {
    var act = [];
    P.escenas.forEach(function (e) {
      if (e.propia) {
        // pegada a otra: la que entra empuja a la que sale; sola: la cortina
        var m = CRUZA / 2,
          i0 = e.vino ? e.ini - m : e.ini - ABRE,
          i1 = e.sigue ? e.fin + m : e.fin + 0.3;
        if (e.abierta) i0 = -1;
        if (T < i0 || T > i1) return;
        var ka = e.vino || e.abierta ? 1 : eio(clamp((T - (e.ini - ABRE)) / ABRE, 0, 1));
        var kc = e.sigue ? 1 : eio(clamp((e.fin + 0.3 - T) / CIERRA, 0, 1));
        var en = e.vino ? 1 - Easing.easeInOutQuart(clamp((T - (e.ini - m)) / CRUZA, 0, 1)) : 0;
        var sa = e.sigue ? Easing.easeInOutQuart(clamp((T - (e.fin - m)) / CRUZA, 0, 1)) : 0;
        act.push({
          e: e,
          k: Math.min(ka, kc),
          op: 1,
          h: altoDe(e, T),
          en: en,
          sa: sa,
          peso: (1 - en) * (1 - sa)
        });
        return;
      }
      var a0 = e.vino || e.abierta ? e.ini - (e.abierta ? 0.6 : 0) : e.ini - ABRE;
      var b1 = e.sigue ? e.fin : e.fin + 0.3;
      if (T < a0 || T > b1) return;
      var kAbre = e.vino || e.abierta ? 1 : eio(clamp((T - (e.ini - ABRE)) / ABRE, 0, 1));
      var kCierra = e.sigue ? 1 : eio(clamp((e.fin + 0.3 - T) / CIERRA, 0, 1));
      var op = 1;
      if (e.vino) op = Easing.easeOutCubic(clamp((T - e.ini) / 0.25, 0, 1));
      op = Math.min(op, e.sigue ? 1 - Easing.easeInCubic(clamp((T - (e.fin - 0.2)) / 0.2, 0, 1)) : 1 - Easing.easeInCubic(clamp((T - (e.fin - 0.15)) / 0.25, 0, 1)));
      act.push({
        e: e,
        k: Math.min(kAbre, kCierra),
        op: op
      });
    });
    var k = 0,
      suma = 0,
      alto = 0;
    act.forEach(function (a) {
      var w = a.e.propia ? a.peso + 1e-4 : a.op;
      k = Math.max(k, a.k);
      suma += w;
      alto += (a.e.propia ? a.h : a.e.alto) * w;
    });
    var H = suma > 0.001 ? alto / suma : act[0] ? act[0].e.alto : 0;
    return {
      act: act,
      k: k,
      alto: H,
      hp: H * k
    };
  }
  function Panel(props) {
    var T = props.T,
      est = props.est,
      hp = est.hp;
    if (hp < 1) return null;
    var capas = est.act.map(function (a, i) {
      if (a.op <= 0.002) return null;
      var e = a.e,
        b = e.b;
      var Cmp = b.C;
      if (e.propia) {
        var sig = est.act.filter(function (o) {
          return o !== a && Math.abs(o.e.ini - e.fin) < 0.12;
        })[0];
        var dirSale = sig ? sig.e.entra : 'desliza';
        var dx = (e.entra === 'desliza' ? a.en : 0) * VW - (dirSale === 'desliza' ? a.sa : 0) * VW;
        var dy = (e.entra === 'sube' ? a.en : 0) * est.alto - (dirSale === 'sube' ? a.sa : 0) * est.alto;
        var corre = Math.max(a.en > 0 && a.en < 1 ? 1 - Math.abs(2 * a.en - 1) : 0, a.sa > 0 && a.sa < 1 ? 1 - Math.abs(2 * a.sa - 1) : 0);
        return /*#__PURE__*/React.createElement("div", {
          key: 'p' + e.ini,
          style: {
            position: 'absolute',
            left: 0,
            top: hp - est.alto,
            width: VW,
            height: est.alto,
            overflow: 'hidden',
            transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)',
            filter: corre > 0.15 ? 'blur(' + (corre * 7).toFixed(1) + 'px)' : undefined
          }
        }, /*#__PURE__*/React.createElement(Cmp, _extends({
          T: T,
          at: b.ini,
          dur: b.fin - b.ini,
          alto: est.alto
        }, b.props || {})));
      }
      var w = e.caja[2] - e.caja[0];
      var x = (VW - w * e.sc) / 2,
        y = ARRIBA + (hp - e.alto);
      var extra = e.capa === 'pip' ? {
        pip: e.izq ? 'izq' : 'der'
      } : e.capa === 'dividida' ? {
        dividida: true,
        lado: e.izq ? 'izq' : 'der'
      } : {};
      var bl = (1 - a.op) * 8;
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'absolute',
          left: x - e.caja[0] * e.sc,
          top: y - e.caja[1] * e.sc,
          width: FW,
          height: FH,
          transformOrigin: '0 0',
          transform: 'scale(' + e.sc.toFixed(5) + ')',
          opacity: a.op,
          filter: bl > 0.2 ? 'blur(' + bl.toFixed(1) + 'px)' : undefined
        }
      }, /*#__PURE__*/React.createElement(Cmp, _extends({
        T: T,
        at: b.ini,
        dur: b.fin - b.ini
      }, b.props || {}, extra, e.props || {})));
    });
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: VW,
        height: hp,
        overflow: 'hidden',
        background: 'radial-gradient(ellipse 95% 85% at 50% 52%, #FFFFFF 0%, ' + I.PAPEL + ' 58%, #E2DED7 100%)'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: VW,
      height: VH,
      style: {
        position: 'absolute',
        left: 0,
        top: hp - VH
      }
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("pattern", {
      id: "v-puntos",
      width: "40",
      height: "40",
      patternUnits: "userSpaceOnUse"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "20",
      r: "1.5",
      fill: "rgba(20,17,15,0.09)"
    }))), /*#__PURE__*/React.createElement("rect", {
      width: VW,
      height: VH,
      fill: "url(#v-puntos)"
    })), capas), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: hp,
        width: VW,
        height: 46,
        pointerEvents: 'none',
        display: hp > VH - 2 ? 'none' : undefined,
        background: 'linear-gradient(180deg, rgba(12,10,9,0.42) 0%, rgba(12,10,9,0) 100%)',
        opacity: est.k
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: hp - 4,
        width: VW,
        height: 8,
        background: INK,
        display: hp > VH - 2 ? 'none' : undefined
      }
    }));
  }

  /* =========================================================
     LA CAMARA: la cara, centrada y seguida
     ========================================================= */

  function golpeUnion(P, tau) {
    var g = 0;
    P.uniones.forEach(function (u) {
      if (tau >= u && tau < u + 0.8) g = Math.max(g, 0.07 * Math.exp(-(tau - u) / 0.16));
    });
    return g;
  }
  function geometriaCamara(P, T, tau, hp, kp, banda) {
    var st = I.estadoCamara(T, P.def);
    var c = P.cara(T);
    var Ry = hp,
      Rh = VH - hp;
    var z = 1 + (Math.max(1, st.zoom) - 1) * (1 - 0.5 * kp);
    z *= 1 + golpeUnion(P, tau);
    // 1,78 llena el alto del clip; con el panel abierto, la cara un poco mas chica (entra el pecho)
    var s = VH / FH * lerp(1, P.v.escalaCaraPanel || 0.8, kp) * z;
    s = Math.max(s, Rh / FH, VW / ((banda[1] - banda[0]) * FW));
    // la nariz en el 44 % del alto (sola) o en el 40 % de lo que queda debajo del panel
    var objY = lerp(0.44 * VH, Ry + 0.4 * Rh, kp);
    var ty = objY - c[1] * FH * s;
    ty = clamp(ty, Ry + Rh - FH * s, Ry);
    var tx = VW / 2 - c[0] * FW * s;
    tx = clamp(tx, VW - banda[1] * FW * s, -banda[0] * FW * s);
    return {
      s: s,
      tx: tx + st.dx,
      ty: ty + st.dy,
      Ry: Ry,
      Rh: Rh,
      st: st
    };
  }
  function CamaraV(props) {
    var g = props.g,
      banda = props.banda;
    var estilo = props.render ? {
      position: 'absolute',
      left: banda[0] * FW,
      top: 0,
      width: (banda[1] - banda[0]) * FW,
      height: FH,
      display: 'block'
    } : {
      position: 'absolute',
      left: 0,
      top: 0,
      width: FW,
      height: FH,
      objectFit: 'cover',
      display: 'block'
    };
    var filtro = g.st.bn > 0 ? 'grayscale(' + g.st.bn.toFixed(2) + ')' : undefined;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: g.Ry,
        width: VW,
        height: g.Rh,
        overflow: 'hidden',
        background: INK
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: FW,
        height: FH,
        transformOrigin: '0 0',
        filter: filtro,
        transform: 'translate(' + g.tx.toFixed(2) + 'px,' + (g.ty - g.Ry).toFixed(2) + 'px) scale(' + g.s.toFixed(5) + ')'
      }
    }, props.render ? /*#__PURE__*/React.createElement("img", {
      ref: props.medioRef,
      style: estilo,
      alt: ""
    }) : /*#__PURE__*/React.createElement("video", {
      ref: props.medioRef,
      src: props.video,
      style: estilo,
      playsInline: true,
      preload: "auto",
      muted: false
    })));
  }

  /* =========================================================
     TEXTOS: titulares, cajas, etiquetas y el gancho
     ========================================================= */

  // velo oscuro arriba: el blanco se lee sobre la pared y la tele
  function VeloArriba(props) {
    if (props.k <= 0.002) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: VW,
        height: 900,
        opacity: props.k,
        pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(12,10,9,0.62) 0%, rgba(12,10,9,0.38) 34%, rgba(12,10,9,0) 74%)'
      }
    });
  }
  function kVelo(T, ini, fin) {
    return Math.min(clamp((T - ini + 0.1) / 0.35, 0, 1), 1 - clamp((T - fin) / 0.3, 0, 1));
  }
  function TitularV(props) {
    var T = props.T,
      b = props.b;
    var lineas = String(b.txt).split('\n');
    var largo = Math.max.apply(null, lineas.map(function (l) {
      return l.length;
    }));
    var fs = Math.min(124 * (b.tam || 1) * (props.tam || 1), 960 / (largo * 0.6));
    return /*#__PURE__*/React.createElement(React.Fragment, null, props.velo === false ? null : /*#__PURE__*/React.createElement(VeloArriba, {
      k: kVelo(T, b.ini, b.fin)
    }), /*#__PURE__*/React.createElement(E.Pos, {
      x: VW / 2,
      y: props.y,
      e: mov.sale(T, b.fin),
      dy: mov.deriva(T, mov.hash(b.txt), 2)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(E.Palabras, {
      T: T,
      txt: b.txt,
      tiempos: b.tiempos,
      c: b.ini,
      escalonado: 0.08,
      fs: fs,
      color: b.color || 'blanco',
      marcadas: b.marcadas,
      acento: b.acento || 'caja',
      peso: 900,
      alinear: "centro",
      sombra: true,
      mayus: b.mayus,
      interlinea: -0.02
    }), b.sub ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: fs * 0.14
      }
    }, /*#__PURE__*/React.createElement(E.Palabras, {
      T: T,
      txt: b.sub,
      c: b.cSub || b.ini + 0.35,
      escalonado: 0.05,
      fs: Math.max(40, fs * 0.36),
      color: "blanco",
      peso: 600,
      alinear: "centro",
      sombra: true,
      tracking: "0.06em",
      mayus: true
    })) : null)));
  }
  function partirCaja(txt, fs) {
    txt = String(txt);
    if (txt.indexOf('\n') >= 0 || txt.length * 0.62 * fs <= 940) return txt;
    var dp = txt.indexOf(': ');
    if (dp > 0) return txt.slice(0, dp + 1) + '\n' + txt.slice(dp + 2);
    var mitad = txt.length / 2,
      mejor = -1;
    for (var i = 0; i < txt.length; i++) if (txt[i] === ' ' && (mejor < 0 || Math.abs(i - mitad) < Math.abs(mejor - mitad))) mejor = i;
    return mejor > 0 ? txt.slice(0, mejor) + '\n' + txt.slice(mejor + 1) : txt;
  }
  function CajaV(props) {
    var T = props.T,
      b = props.b;
    var fs = 90 * (b.tam || 1);
    var txt = partirCaja(b.txt, fs);
    var largo = Math.max.apply(null, txt.split('\n').map(function (l) {
      return l.length;
    }));
    fs = Math.min(fs, 940 / (largo * 0.62));
    var pc = mov.prog(T, b.ini, 0.5, Easing.easeOutQuart);
    var e = mov.junta(mov.entra(T, b.ini, {
      dy: 24,
      blur: 8,
      desde: 0.04
    }), mov.sale(T, b.fin));
    return /*#__PURE__*/React.createElement(E.Pos, {
      x: VW / 2,
      y: props.y,
      e: e,
      dy: mov.deriva(T, mov.hash(b.txt), 2),
      rot: b.rot || 0
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        padding: fs * 0.16 + 'px ' + fs * 0.34 + 'px ' + fs * 0.2 + 'px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: COLOR[b.fondo] || b.fondo || YEL,
        borderRadius: fs * 0.14,
        transformOrigin: '0 50%',
        transform: 'scaleX(' + pc.toFixed(4) + ')',
        boxShadow: '0 16px 40px rgba(0,0,0,0.3)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement(E.Palabras, {
      T: T,
      txt: txt,
      c: b.ini + 0.12,
      escalonado: 0.05,
      fs: fs,
      color: b.color || 'negro',
      peso: 900,
      mayus: b.mayus,
      acento: "ninguno"
    }))));
  }
  function EncimaV(props) {
    var T = props.T,
      P = props.P,
      hp = props.hp;
    // sin escena: arriba, sobre la pared; con escena: debajo del panel
    var y = function (base) {
      return hp > 40 ? hp + 150 : base;
    };
    return P.encima.map(function (b, i) {
      if (T < b.ini - 0.05 || T > b.fin + 0.4) return null;
      if (b.estilo === 'etiqueta') {
        return /*#__PURE__*/React.createElement(E.Rot, {
          key: i,
          T: T,
          x: VW / 2,
          y: y(300),
          c: b.ini,
          s: b.fin,
          tam: 1.3,
          dir: "ninguna",
          fondo: b.fondo,
          ancla: "centro",
          sombra: true,
          mudo: true
        }, b.txt);
      }
      if (b.estilo === 'caja') return /*#__PURE__*/React.createElement(CajaV, {
        key: i,
        T: T,
        b: b,
        y: y(b.y || 400)
      });
      if (b.estilo === 'titular') return /*#__PURE__*/React.createElement(TitularV, {
        key: i,
        T: T,
        b: b,
        y: y(b.y || P.v.yTitular || 380),
        tam: P.v.tamTitular,
        velo: hp < 40
      });
      return null;
    });
  }

  /* =========================================================
     SUBTITULOS palabra por palabra
     ========================================================= */

  function Subtitulos(props) {
    var T = props.T,
      P = props.P;
    var bl = null;
    for (var i = 0; i < P.bloques.length; i++) {
      var b = P.bloques[i];
      if (T >= b.ini - 0.06 && T < b.hasta) {
        bl = b;
        break;
      }
    }
    if (!bl) return null;
    // con escenas propias cada bloque se queda quieto en su sitio: no cruza la cara mientras baja el panel
    var y = props.y;
    if (P.propias) {
      var es = estadoPanel(P, bl.medio == null ? 0 : bl.medio);
      y = es.k > 0.5 && es.alto > 400 ? Math.min(es.hp + 80, P.v.ySubLlena || 1420) : P.v.ySubtitulos || 1330;
      if (es.k > 0.5 && es.k < 1) y = Math.min(es.alto + 80, P.v.ySubLlena || 1420);
    }
    // si el panel ya se fue a otro lado, el bloque se apaga (nunca se queda tapandole la boca)
    var hp = props.hp,
      ve = 1;
    if (P.propias) ve = y < 1300 ? 1 - clamp((Math.abs(y - 80 - hp) - 130) / 110, 0, 1) : 1 - clamp((hp - 420) / 180, 0, 1) * (1 - clamp((hp - 1230) / 160, 0, 1));
    if (ve <= 0) return null;
    var fs = P.v.tamSubtitulos || 80;
    var fuente = {
      fontFamily: F,
      fontWeight: 900,
      fontSize: fs,
      lineHeight: 1.08,
      letterSpacing: '-0.012em',
      whiteSpace: 'nowrap'
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 30,
        right: 30,
        top: y,
        transform: 'translateY(-50%)',
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        columnGap: fs * 0.27,
        rowGap: fs * 0.06,
        pointerEvents: 'none',
        opacity: ve
      }
    }, bl.ws.map(function (w, j) {
      var p = clamp((T - (w.ini - 0.05)) / 0.17, 0, 1);
      var sig = bl.ws[j + 1];
      var suena = T >= w.ini - 0.05 && T < (sig ? sig.ini - 0.05 : bl.hasta);
      var caja = w.clave ? COLOR[w.clave] || w.clave : null;
      var pb = caja ? mov.prog(T, w.ini + 0.02, 0.3, Easing.easeOutQuart) : 0;
      var color = caja && pb > 0.35 ? caja === YEL ? INK : BLANCO : suena ? YEL : BLANCO;
      var esc = 0.72 + 0.28 * Easing.easeOutBack(p);
      return /*#__PURE__*/React.createElement("span", {
        key: j,
        style: {
          position: 'relative',
          display: 'inline-block',
          opacity: p > 0 ? 1 : 0,
          transform: 'translateY(' + ((1 - Easing.easeOutCubic(p)) * 16).toFixed(1) + 'px) scale(' + esc.toFixed(4) + ')'
        }
      }, caja ? /*#__PURE__*/React.createElement("span", {
        style: {
          position: 'absolute',
          left: -fs * 0.13,
          right: -fs * 0.13,
          top: fs * 0.02,
          bottom: -fs * 0.03,
          background: caja,
          borderRadius: fs * 0.14,
          transformOrigin: '0 50%',
          transform: 'scaleX(' + pb.toFixed(4) + ')',
          boxShadow: '0 0 0 ' + (fs * 0.06).toFixed(1) + 'px ' + INK + ', 0 10px 26px rgba(0,0,0,0.35)'
        }
      }) : null, /*#__PURE__*/React.createElement("span", {
        style: Object.assign({
          position: 'absolute',
          left: 0,
          top: 0,
          color: INK,
          WebkitTextStroke: (fs * 0.19).toFixed(1) + 'px ' + INK,
          opacity: caja && pb > 0.35 ? 0 : 1
        }, fuente)
      }, w.txt), /*#__PURE__*/React.createElement("span", {
        style: Object.assign({
          position: 'relative',
          color: color,
          textShadow: caja && pb > 0.35 ? 'none' : '0 8px 22px rgba(0,0,0,0.38)'
        }, fuente)
      }, w.txt));
    }));
  }

  /* =========================================================
     EL CLIP: todas las capas para un segundo del clip
     ========================================================= */

  function LienzoV(props) {
    var P = props.P,
      tau = props.tau;
    var T = P.aT(tau);
    var Tp = P.propias ? tau : T; // las escenas propias viven en segundos del clip
    var est = estadoPanel(P, Tp);
    var kp = est.k;
    var g = geometriaCamara(P, T, tau, est.hp, kp, props.render ? P.banda : [0, 1]);
    var ySub = lerp(P.v.ySubtitulos || 1330, Math.min(est.hp + 80, P.v.ySubLlena || 1420), kp);
    var kCierre = P.cierre ? eio(clamp((tau - (P.durVoz - ABRE)) / ABRE, 0, 1)) : 0,
      Cierre = P.cierre && P.cierre.C;
    var gancho = P.v.gancho;
    var flash = 0;
    if (P.v.flash !== false) P.uniones.forEach(function (u) {
      if (tau >= u && tau < u + 0.2) flash = Math.max(flash, 0.55 * (1 - (tau - u) / 0.2));
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: VW,
        height: VH,
        overflow: 'hidden',
        background: INK
      }
    }, /*#__PURE__*/React.createElement(CamaraV, {
      g: g,
      banda: P.banda,
      render: props.render,
      medioRef: props.medioRef,
      video: P.def.video
    }), /*#__PURE__*/React.createElement(EncimaV, {
      T: Tp,
      P: P,
      hp: est.hp
    }), gancho && tau < gancho.hasta + 0.4 ? /*#__PURE__*/React.createElement(TitularV, {
      T: tau,
      b: {
        txt: gancho.txt,
        marcadas: gancho.marcadas,
        ini: gancho.c || 0.05,
        fin: gancho.hasta,
        tam: gancho.tam,
        sub: gancho.sub,
        cSub: gancho.cSub
      },
      y: gancho.y || P.v.yTitular || 380,
      tam: P.v.tamTitular,
      velo: est.hp < 40
    }) : null, /*#__PURE__*/React.createElement(Panel, {
      T: Tp,
      est: est
    }), P.v.sello && global.MARCA ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 40,
        top: 148
      }
    }, /*#__PURE__*/React.createElement(global.MARCA.Esquina, {
      s: 0.8
    })) : null, tau < P.durVoz ? /*#__PURE__*/React.createElement(Subtitulos, {
      T: T,
      P: P,
      y: ySub,
      hp: est.hp
    }) : null, kCierre > 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: VW,
        height: VH * kCierre,
        overflow: 'hidden',
        borderBottom: kCierre < 1 ? '8px solid ' + INK : undefined,
        boxSizing: 'border-box',
        background: 'radial-gradient(ellipse 95% 85% at 50% 52%, #FFFFFF 0%, ' + I.PAPEL + ' 58%, #E2DED7 100%)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: VH * (kCierre - 1),
        width: VW,
        height: VH
      }
    }, /*#__PURE__*/React.createElement(Cierre, _extends({
      T: tau,
      at: P.durVoz - ABRE,
      dur: P.dur - P.durVoz + ABRE,
      alto: VH
    }, P.cierre.props || {})))) : null, flash > 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: BLANCO,
        opacity: flash
      }
    }) : null);
  }
  var preparados = {};
  function clipDe(def, n) {
    var lista = verticales(def.id);
    var v = lista.filter(function (x) {
      return x.n === n;
    })[0] || lista[0];
    if (!v) return null;
    var k = def.id + ':' + v.n;
    return preparados[k] || (preparados[k] = preparar(v, def));
  }

  /* =========================================================
     PAGINA: vista previa y modo render
     ========================================================= */

  function Vertical(props) {
    var def = props.def,
      render = props.render;
    // el papel de las escenas lo pone el panel (sin la vineta de cada escena)
    I.fondoPlano(true);
    useEffect(function () {
      return function () {
        I.fondoPlano(false);
      };
    }, []);
    var P = clipDe(def, props.n);
    var _t = useState(0);
    var tau = _t[0],
      setTau = _t[1];
    var _p = useState(false);
    var playing = _p[0],
      setPlaying = _p[1];
    var medioRef = useRef(null);
    useEffect(function () {
      if (!render || !P) return;
      global.LARGO = {
        vertical: true,
        total: P.dur,
        video: def.video,
        ancho: VW,
        alto: VH,
        banda: P.banda,
        id: def.id,
        n: P.v.n,
        nombre: P.v.nombre,
        titulo: P.v.titulo,
        tramos: P.segs.map(function (s) {
          return [s.a, s.b];
        }),
        vozPareja: !!P.v.vozPareja,
        avisosMirada: P.avisosMirada || [],
        aT: function (tt) {
          return P.aT(tt);
        },
        subtitulos: P.bloques.map(function (b) {
          return [+P.aTau(b.ini).toFixed(2), b.ws.map(function (w) {
            return w.txt;
          }).join(' ')];
        }),
        seek: function (tt) {
          I.PENDIENTES.length = 0;
          setTau(tt);
          return I.cuadroListo().then(function () {
            return document.fonts && document.fonts.ready ? document.fonts.ready : null;
          }).then(function () {
            var imgs = Array.prototype.slice.call(document.images).filter(function (im) {
              return im.src && !im.complete;
            });
            return Promise.all(imgs.map(function (im) {
              return im.decode ? im.decode().catch(function () {}) : null;
            }));
          }).then(function () {
            return Promise.all(I.PENDIENTES.slice());
          }).then(I.cuadroListo).then(I.cuadroListo);
        },
        cuadro: function (url) {
          var img = medioRef.current;
          if (!img) return Promise.resolve();
          img.src = url;
          return img.decode ? img.decode().catch(function () {}) : Promise.resolve();
        },
        precargar: function () {
          var srcs = [I.PERFIL];
          P.escenas.forEach(function (e) {
            var pr = e.b.props || {};
            if (pr.src) srcs.push(pr.src);
            if (pr.foto) srcs.push(pr.foto);
          });
          return Promise.all(srcs.map(function (s) {
            var im = new Image();
            im.src = s;
            return im.decode ? im.decode().catch(function () {
              console.warn('no carga la imagen', s);
            }) : Promise.resolve();
          }));
        },
        // dibuja cada escena unas veces para que marquen sus efectos
        recolectar: function () {
          var ts = [];
          P.escenas.forEach(function (e) {
            var n = P.propias ? Math.ceil((e.fin - e.ini) / 0.5) : 4;
            for (var k = 0; k <= n; k++) {
              var x = e.ini + (e.fin - e.ini) * k / n,
                tt = P.propias ? x : P.aTau(x);
              if (tt != null) ts.push(tt);
            }
          });
          if (P.cierre) for (var j = 0; j <= 6; j++) ts.push(P.durVoz + (P.dur - P.durVoz) * j / 6 - 0.01);
          var i = 0;
          return new Promise(function (res) {
            var paso = function () {
              if (i >= ts.length) {
                setTau(0);
                res(true);
                return;
              }
              setTau(ts[i++]);
              requestAnimationFrame(function () {
                requestAnimationFrame(paso);
              });
            };
            paso();
          });
        },
        cues: function () {
          var deEscenas = [];
          I.listaCues().forEach(function (c) {
            var ok = P.escenas.some(function (e) {
              return c.t >= e.ini - 0.5 && c.t <= e.fin + 0.35;
            });
            var tt = P.propias ? c.t : P.aTau(c.t);
            if (P.cierre && P.propias && c.t >= P.durVoz - 0.5) ok = true;
            if (ok && tt != null) deEscenas.push({
              tipo: c.tipo,
              t: Math.round(tt * 1000) / 1000,
              g: c.g
            });
          });
          return I.ralear(P.cuesFijas.concat(deEscenas));
        }
      };
    }, [render, P]);

    // vista previa: el video del corte es el reloj, y salta de tramo en tramo
    useEffect(function () {
      if (render || !P) return;
      var raf = 0;
      var paso = function () {
        var vid = medioRef.current;
        if (vid && !isNaN(vid.currentTime)) {
          var tt = P.aTau(vid.currentTime);
          if (tt == null || !vid.paused && tt >= P.dur - 0.02) {
            // fuera de los tramos: al siguiente (o vuelve al principio)
            var sig = P.segs.filter(function (s) {
              return s.a > vid.currentTime;
            })[0];
            if (!sig || tt != null) {
              vid.pause();
              setPlaying(false);
              vid.currentTime = P.segs[0].a;
              tt = 0;
            } else {
              vid.currentTime = sig.a;
              tt = sig.t0;
            }
          }
          setTau(tt);
        }
        raf = requestAnimationFrame(paso);
      };
      raf = requestAnimationFrame(paso);
      return function () {
        cancelAnimationFrame(raf);
      };
    }, [render, P]);
    if (!P) return /*#__PURE__*/React.createElement("p", {
      style: {
        padding: 24
      }
    }, "Este video no tiene clips verticales.");
    var lienzo = /*#__PURE__*/React.createElement(LienzoV, {
      P: P,
      tau: tau,
      render: render,
      medioRef: medioRef
    });
    if (render) return /*#__PURE__*/React.createElement("div", {
      style: {
        width: VW,
        height: VH,
        position: 'relative',
        overflow: 'hidden'
      }
    }, lienzo);
    var escala = 0.42;
    var ir = function (tt) {
      tt = clamp(tt, 0, P.dur - 0.01);
      var vid = medioRef.current;
      if (vid) vid.currentTime = P.aT(tt);
      setTau(tt);
    };
    var alternar = function () {
      var vid = medioRef.current;
      if (!vid) return;
      if (vid.paused) {
        vid.play();
        setPlaying(true);
      } else {
        vid.pause();
        setPlaying(false);
      }
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "largo",
      style: {
        maxWidth: 980
      }
    }, /*#__PURE__*/React.createElement("header", {
      className: "largo-cabecera"
    }, /*#__PURE__*/React.createElement("div", {
      className: "marca"
    }, def.titulo, " \xB7 9:16"), /*#__PURE__*/React.createElement("nav", {
      className: "videos"
    }, /*#__PURE__*/React.createElement("a", {
      href: '#' + def.id
    }, "16:9"), verticales(def.id).map(function (x) {
      return /*#__PURE__*/React.createElement("a", {
        key: x.n,
        href: '#' + def.id + '/vertical/' + x.n,
        className: x.n === P.v.n ? 'actual' : ''
      }, x.n + ' · ' + x.titulo);
    })), /*#__PURE__*/React.createElement("div", {
      className: "sub"
    }, "clip vertical 1080\xD71920 \xB7 ", P.segs.length, " tramo", P.segs.length > 1 ? 's' : '', " del corte \xB7 ", I.fmt(P.dur))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 24,
        alignItems: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "largo-marco",
      style: {
        position: 'relative',
        width: VW * escala,
        height: VH * escala,
        overflow: 'hidden',
        flex: 'none'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: VW,
        height: VH,
        transformOrigin: '0 0',
        transform: 'scale(' + escala + ')'
      }
    }, lienzo)), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "largo-controles"
    }, /*#__PURE__*/React.createElement("button", {
      className: "largo-play",
      onClick: alternar
    }, playing ? '❚❚' : '▶'), /*#__PURE__*/React.createElement("div", {
      className: "largo-linea",
      onClick: function (ev) {
        var r = ev.currentTarget.getBoundingClientRect();
        ir(P.dur * (ev.clientX - r.left) / r.width);
      }
    }, P.uniones.map(function (u, i) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        className: "marca cap",
        style: {
          left: 100 * u / P.dur + '%',
          width: '0.4%'
        }
      });
    }), /*#__PURE__*/React.createElement("div", {
      className: "cursor",
      style: {
        left: 100 * tau / P.dur + '%'
      }
    })), /*#__PURE__*/React.createElement("span", {
      className: "largo-tiempo"
    }, I.fmt(tau), " / ", I.fmt(P.dur))), /*#__PURE__*/React.createElement("div", {
      className: "largo-dice"
    }, P.segs.map(function (s, i) {
      return /*#__PURE__*/React.createElement("div", {
        key: i
      }, 'tramo ' + (i + 1) + ': ' + I.fmt(s.a) + ' – ' + I.fmt(s.b) + ' del corte');
    })))));
  }
  Object.assign(L, {
    vertical: vertical,
    verticales: verticales,
    relojVertical: reloj,
    Vertical: Vertical,
    VERTICAL: {
      VW: VW,
      VH: VH,
      BANDA: BANDA
    }
  });
})(window);
