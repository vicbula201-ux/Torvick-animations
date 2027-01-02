/* GENERADO por compilar.js desde cambio.jsx — no editar a mano. */
/* ============================================================
   CAMBIO — window.CAMBIOS: videos verticales con la persona a camara
   (P4 · serie "Cambio Fisico"; sirve para cualquier video 9:16 hablado)

   El autor manda su video ya cortado (9:16) y encima se apilan capas que se
   calculan desde un unico T = segundo del video (la voz manda el tiempo):

     subtitulos   siempre: 1 a 3 palabras, la que suena en caja amarilla
     camara       el video con golpes de zoom, empuje, blanco y negro, y
                  metido en un marco sobre amarillo (capitulos)
     detras       palabras y numeros gigantes DETRAS de la persona
                  (mascara de herramientas/recortar.py), el "DIA 12" de la serie
     encima       titulos, numeros que cuentan, tarjetas, listas que se
                  arman mientras habla, emojis 3D, fotos, etiquetas, CTA
     firma        al final: YouTube · Instagram · TikTok · @eltorvick

   El estilo sale de los 5 reels de referencia (CAMBIO.md): blanco, amarillo y
   negro; Archivo Black para lo gigante, Inter Tight para subtitulos y
   tarjetas, Permanent Marker para las notas a mano. Las entradas son rapidas
   (0,1-0,3 s, con desenfoque o con rebote corto) y todo lo que queda en
   pantalla deriva.

   Un video = una carpeta cambios/<id>/ con plan.jsx (beats con CAMBIOS.plan)
   y transcripcion.* (herramientas/transcribir.py).
   Pagina: cambio.html#<id> (vista previa) · #<id>/render (grabar).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useLayoutEffect = React.useLayoutEffect;
  var useRef = React.useRef;
  var M = global.M;
  var Easing = global.Easing,
    clamp = global.clamp;
  var ANCHO = 1080,
    ALTO = 1920,
    FPS = 30;
  var NEGRO = '#14110F',
    AMARILLO = '#FFD400',
    BLANCO = '#FFFFFF';
  var ROJO = '#E03A2F',
    VERDE = '#16A06A',
    GRIS = '#C9C3B8';
  var COLOR = {
    amarillo: AMARILLO,
    blanco: BLANCO,
    negro: NEGRO,
    rojo: ROJO,
    verde: VERDE,
    gris: GRIS
  };
  var F = "'Inter Tight', 'Inter', 'Helvetica Neue', Arial, sans-serif";
  var F_IMPACTO = "'Archivo Black', 'Inter Tight', Arial, sans-serif";
  var F_MANO = "'Permanent Marker', 'Inter Tight', cursive";
  var F_MONO = "'IBM Plex Mono', 'Courier Prime', monospace";
  // texto blanco sobre la camara: sombra dura corta (pegatina) + una blanda
  var SOMBRA_TX = '0 3px 0 rgba(20,17,15,0.88), 0 6px 22px rgba(0,0,0,0.42)';
  var SOMBRA_GIGANTE = '0 8px 0 rgba(20,17,15,0.30), 0 18px 60px rgba(0,0,0,0.35)';
  var SOMBRA_TARJETA = '0 2px 4px rgba(20,17,15,0.16), 0 18px 48px rgba(20,17,15,0.34)';
  var FOTO = 'marca/torvick.jpg';
  function col(c, def) {
    return COLOR[c] || c || def;
  }
  function lerp(a, b, k) {
    return a + (b - a) * k;
  }
  function k01(T, a, d) {
    return clamp((T - a) / (d || 0.0001), 0, 1);
  }
  // easeOutBack con sobreimpulso regulable (s = 1.7 es el clasico)
  function back(p, s) {
    s = s == null ? 1.5 : s;
    var u = p - 1;
    return u * u * ((s + 1) * u + s) + 1;
  }
  function hash(s) {
    var h = 2166136261;
    s = String(s);
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) / 4294967295;
  }
  function norm(p) {
    return String(p).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ%]/g, '');
  }

  // ancho de un texto (las fuentes ya cargadas: si no, no se guarda en cache)
  var lienzoMedir = null,
    cacheMedir = {};
  function medir(texto, fuente, espaciado) {
    // la fuente puede no estar pedida todavia aunque document.fonts diga 'loaded': se mira esa fuente
    // (si no, el primer cuadro mide con la de reemplazo y esa medida quedaba guardada)
    var listo = false;
    try {
      listo = !!(global.document && document.fonts && document.fonts.check(fuente));
    } catch (e) {
      listo = false;
    }
    if (!listo && global.document && document.fonts && document.fonts.load) {
      try {
        document.fonts.load(fuente);
      } catch (e) {/* sigue */}
    }
    var clave = fuente + '|' + texto;
    if (listo && cacheMedir[clave] != null) return cacheMedir[clave];
    if (!lienzoMedir) lienzoMedir = document.createElement('canvas').getContext('2d');
    lienzoMedir.font = fuente;
    var w = lienzoMedir.measureText(texto).width + (espaciado || 0) * Math.max(0, String(texto).length - 1);
    if (listo) cacheMedir[clave] = w;
    return w;
  }
  // tamano de letra para que un texto entre en un ancho (con tope)
  function ajustar(texto, familia, peso, ancho, tope, esp) {
    var w100 = medir(texto, peso + ' 100px ' + familia, (esp || 0) * 100);
    return Math.min(tope, Math.floor(100 * ancho / Math.max(1, w100)));
  }

  /* =========================================================
     MOVIMIENTO: entradas cortas (como en las referencias: 0,1-0,3 s)
       pop      crece desde chico con un rebote corto (tarjetas, emojis)
       enfoque  llega desenfocado y un poco grande (palabras gigantes)
       sube     sube unos px y aparece (textos chicos)
     Salidas de 0,2 s. Lo que queda en pantalla deriva (M.life).
     ========================================================= */

  function entra(T, c, tipo, dur) {
    tipo = tipo || 'pop';
    if (tipo === 'pop') {
      dur = dur || 0.3;
      var p = k01(T, c, dur);
      return {
        p: p,
        op: clamp(p * 3.2, 0, 1),
        esc: p <= 0 ? 0.3 : 0.3 + 0.7 * back(p, 1.6),
        blur: 0,
        dy: 0
      };
    }
    if (tipo === 'tapa') {
      dur = dur || 0.16;
      var pt = k01(T, c, dur);
      return {
        p: pt,
        op: T >= c ? 1 : 0,
        esc: 0.9 + 0.1 * back(pt, 1.6),
        blur: 0,
        dy: 0
      };
    }
    if (tipo === 'enfoque') {
      dur = dur || 0.28;
      var q = Easing.easeOutExpo(k01(T, c, dur));
      return {
        p: q,
        op: clamp((T - c) / (dur * 0.45), 0, 1),
        esc: 1 + 0.16 * (1 - q),
        blur: 26 * (1 - q),
        dy: 0
      };
    }
    dur = dur || 0.24;
    var r = Easing.easeOutExpo(k01(T, c, dur));
    return {
      p: r,
      op: clamp((T - c) / (dur * 0.5), 0, 1),
      esc: 1,
      blur: 8 * (1 - r),
      dy: 26 * (1 - r)
    };
  }
  function sale(T, s, dur) {
    if (s == null) return {
      p: 0,
      op: 1,
      esc: 1,
      blur: 0,
      dy: 0
    };
    var p = Easing.easeInCubic(k01(T, s, dur || 0.2));
    return {
      p: p,
      op: 1 - p,
      esc: 1 - 0.07 * p,
      blur: 10 * p,
      dy: -10 * p
    };
  }
  function junta(a, b) {
    return {
      p: a.p,
      op: a.op * b.op,
      esc: a.esc * b.esc,
      blur: a.blur + b.blur,
      dy: a.dy + b.dy
    };
  }
  function deriva(T, fase, amp) {
    return M.life(T, 4.6, amp == null ? 4 : amp, fase || 0);
  }

  /* =========================================================
     POSICIONES (lienzo 1080x1920)
     Zonas que tapan las apps: arriba hasta y 230 (pestanas), abajo desde
     y 1560 (texto y musica), y a la derecha de x 900 entre y 1000 y 1700
     (botones). Los subtitulos van en y 1230 (el pecho): lo de "abajo" queda
     entre ellos y la zona tapada.
     ========================================================= */

  var POS = {
    'arriba': [540, 470, 'c'],
    'arriba-izq': [60, 470, 'i'],
    'arriba-der': [1020, 470, 'd'],
    'izq': [60, 820, 'i'],
    'der': [1020, 820, 'd'],
    'centro': [540, 860, 'c'],
    'abajo': [540, 1420, 'c'],
    'abajo-izq': [60, 1420, 'i']
  };
  // [x, y, ancla horizontal c|i|d, ancla vertical m (medio) | s (arriba: crece hacia abajo)]
  function posicion(pos, def) {
    if (Array.isArray(pos)) return [pos[0], pos[1], pos[2] || 'c', pos[3] || 'm'];
    if (pos && typeof pos === 'object') return [pos.x == null ? 540 : pos.x, pos.y == null ? 860 : pos.y, pos.ancla || 'c', pos.vertical || 'm'];
    return (POS[pos] || POS[def || 'abajo']).concat(['m']);
  }

  // caja absoluta anclada por un punto (centro | izq | der) con su entrada/salida
  function Caja(props) {
    var e = props.e || {
      op: 1,
      esc: 1,
      blur: 0,
      dy: 0
    };
    if (e.op <= 0.003) return null;
    var p = props.p;
    var vy = p[3] === 's' ? '0' : '-50%';
    var ancla = p[2] === 'i' ? 'translate(0,' + vy + ')' : p[2] === 'd' ? 'translate(-100%,' + vy + ')' : 'translate(-50%,' + vy + ')';
    var oy = p[3] === 's' ? '0%' : '50%';
    var origen = (p[2] === 'i' ? '0% ' : p[2] === 'd' ? '100% ' : '50% ') + oy;
    var dy = (e.dy || 0) + (props.dy || 0),
      dx = props.dx || 0;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: p[0],
        top: p[1],
        zIndex: props.z || 'auto',
        opacity: e.op,
        pointerEvents: 'none',
        transform: ancla + ' translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px) rotate(' + (props.rot || 0).toFixed(2) + 'deg) scale(' + (e.esc * (props.esc || 1)).toFixed(4) + ')',
        transformOrigin: origen,
        filter: e.blur > 0.2 ? 'blur(' + e.blur.toFixed(2) + 'px)' : undefined,
        width: props.w
      }
    }, props.children);
  }

  /* =========================================================
     SONIDOS: cada beat marca sus efectos (los mezcla herramientas/audio.py
     debajo de la voz). Tipos: pop, whoosh, click, ding, error, golpe,
     subida, campana, siu, publico.
     ========================================================= */

  /* =========================================================
     EMOJIS 3D (Fluent Emoji de Microsoft, licencia MIT: cambio/emoji/LICENSE).
     Por nombre en espanol ('pollo') o pegando el emoji ('🍗').
     ========================================================= */

  var EMOJI_LISTA = 'aceituna:🫒|adn:🧬|agenda:🗓️|agotado:😩|agua:💧|aguacate:🥑|aguanta:🥹|aliviado:😌|angel:😇|antojo:🤤|aplauso:👏|arepa:🫓|arroz:🍚|asombro:😲|audifonos:🎧|avena:🥣|baja:📉|balanza:⚖️|banano:🍌|barras:📊|batata:🍠|bateria:🔋|bateria-baja:🪫|biceps:💪|bici:🚴|bien:👍|billete:💵|bolsas:🛍️|bomba:💣|bombillo:💡|bostezo:🥱|brillo:✨|brocoli:🥦|brote:🌱|burrito:🌯|cafe:☕|calavera:💀|calendario:📅|calor:🥵|cama:🛏️|camara:📸|camaron:🍤|caminar:🚶|campana:🔔|candado:🔒|cansado:😫|carcajada:🤣|carne:🥩|carrito:🛒|carro:🚗|casa:🏠|celebra:🥳|celular:📱|cerebro:🧠|cerveza:🍺|check:✅|chocolate:🍫|choque:💥|cien:💯|coco:🥥|coctel:🍹|cohete:🚀|compu:💻|confeti:🎊|corazon:❤️|corazon-real:🫀|corazon-roto:💔|correr:🏃|cronometro:⏱️|cubiertos:🍴|cuidado:⚠️|curita:🩹|derretido:🫠|despertador:⏰|diablito:😈|diana:🎯|dinamita:🧨|dona:🍩|dormido:😴|dulce:🍬|enamorado:😍|enfermo:🤒|enojado:😠|ensalada:🥗|equis:❌|espejo:🪞|estetoscopio:🩺|estrella:⭐|exclamacion:❗|explota:🤯|facepalm:🤦|factura:🧾|feliz:😀|fiesta:🎉|fresa:🍓|frijoles:🫘|frio:🥶|fuego:🔥|furioso:😡|galleta:🍪|gaseosa:🥤|gracias:🙏|grito:😱|guino:😉|hamburguesa:🍔|helado:🍦|hola:👋|hueso:🦴|huevo:🥚|huevo-frito:🍳|jeringa:💉|leche:🥛|lechuga:🥬|lentes:😎|libreta:📝|limon:🍋|lista:📋|llave:🔑|llorando:😭|lluvia:🌧️|luna:🌙|lupa:🔍|maiz:🌽|mal:👎|mani:🥜|mantequilla:🧈|manzana:🍎|mareado:😵‍💫|medalla:🥇|megafono:📣|meta:🏁|microscopio:🔬|miedo:😨|miel:🍯|mono:🙈|montana:⛰️|mueca:😬|muleta:🩼|nadar:🏊|naranja:🍊|nauseas:🤢|nerd:🤓|neutral:😐|no-se:🤷|ojos:👀|ojos-arriba:🙄|ok:👌|pan:🍞|papa:🥔|papas-fritas:🍟|pasta:🍝|pastel:🍰|pastilla:💊|payaso:🤡|pensando:🤔|pepino:🥒|perro-caliente:🌭|pesas:🏋️|pescado:🐟|pie:🦶|pierna:🦵|pina:🍍|pizza:🍕|plata:💰|plato:🍽️|pollo:🍗|pregunta:❓|prohibido:🚫|pulmones:🫁|puno:👊|queso:🧀|rayo:⚡|regalo:🎁|regla:📏|reloj-arena:⏳|resoplido:😤|risa:😂|sal:🧂|saludo-militar:🫡|sandia:🍉|sandwich:🥪|sangre:🩸|semaforo:🚦|senala:👉|silencio:🤫|silla:🪑|sol:☀️|sonrisa:😊|sonrisa-lagrima:🥲|sonrojado:😳|sorpresa:😮|sube:📈|sudando:😅|sudor:💦|suplica:🥺|taco:🌮|te:🍵|termometro:🌡️|tocino:🥓|tomate:🍅|torta:🎂|triste:😢|trofeo:🏆|tubo:🧪|uvas:🍇|vino:🍷|vomito:🤮|wow-estrellas:🤩|zanahoria:🥕|zapatilla:👟|zzz:💤';
  var EMOJI = {},
    EMOJI_POR_CARACTER = {};
  EMOJI_LISTA.split('|').forEach(function (par) {
    var i = par.indexOf(':');
    var nom = par.slice(0, i),
      ch = par.slice(i + 1);
    EMOJI[nom] = ch;
    EMOJI_POR_CARACTER[ch.replace(/️/g, '')] = nom;
  });
  function rutaEmoji(n) {
    var nom = EMOJI[n] ? n : EMOJI_POR_CARACTER[String(n).replace(/️/g, '')];
    if (!nom) {
      if (global.console) console.warn('no tengo ese emoji:', n, '(lista: CAMBIOS.EMOJI)');
      return null;
    }
    return 'cambio/emoji/' + nom + '.webp';
  }
  function Emoji(props) {
    var src = rutaEmoji(props.n);
    var t = props.tam || 120;
    if (!src) return /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: t * 0.8,
        lineHeight: 1
      }
    }, props.n);
    return /*#__PURE__*/React.createElement("img", {
      src: src,
      alt: "",
      width: t,
      height: t,
      draggable: false,
      style: Object.assign({
        display: 'block',
        width: t,
        height: t,
        objectFit: 'contain'
      }, props.estilo || {})
    });
  }

  /* =========================================================
     TRANSCRIPCION: el segundo en que se dice cada cosa
     ========================================================= */

  function transcripcion(id) {
    return (global.TRANSCRIPCIONES || {})[id] || {
      dur: 0,
      palabras: [],
      frases: []
    };
  }

  // t(frase, desde) -> segundo en que empieza la frase; t.fin(frase, desde) -> en que termina
  function buscador(id) {
    var tr = transcripcion(id);
    var ws = tr.palabras.map(function (w) {
      return norm(w.p);
    });
    function hallar(frase, desde, quieto) {
      var q = String(frase).split(/\s+/).map(norm).filter(Boolean);
      desde = desde || 0;
      for (var i = 0; i < ws.length; i++) {
        if (tr.palabras[i].ini < desde - 0.01) continue;
        var ok = true;
        for (var j = 0; j < q.length; j++) {
          if (ws[i + j] !== q[j]) {
            ok = false;
            break;
          }
        }
        if (ok) return [i, i + q.length - 1];
      }
      if (global.console && !quieto) console.warn('no encuentro en la transcripcion:', frase, 'desde', desde);
      return null;
    }
    var t = function (frase, desde) {
      var r = hallar(frase, desde);
      return r ? tr.palabras[r[0]].ini : desde || 0;
    };
    t.fin = function (frase, desde) {
      var r = hallar(frase, desde);
      return r ? tr.palabras[r[1]].fin : desde || 0;
    };
    // t.alguna(['nueve', '9'], desde): la primera forma que aparezca (la transcripcion a veces escribe los numeros con cifras)
    t.alguna = function (frases, desde) {
      for (var i = 0; i < frases.length; i++) {
        var r = hallar(frases[i], desde, true);
        if (r) return tr.palabras[r[0]].ini;
      }
      if (global.console) console.warn('no encuentro en la transcripcion ninguna de:', frases.join(' | '), 'desde', desde);
      return desde || 0;
    };
    t.palabras = tr.palabras;
    t.dur = tr.dur;
    // los cambios de imagen del corte (montar.py los anota): t.corte(s) -> el primero despues de s
    t.cortes = tr.cortes || [];
    t.corte = function (desde) {
      for (var i = 0; i < t.cortes.length; i++) if (t.cortes[i] > (desde || 0) + 0.01) return t.cortes[i];
      return tr.dur;
    };
    return t;
  }

  // segundo en que se dice cada texto de una lista (en orden, entre ini y fin);
  // lo que no se encuentra se reparte entre los vecinos
  function tiemposDe(id, textos, ini, fin) {
    var tr = transcripcion(id);
    var cand = tr.palabras.filter(function (w) {
      return w.ini >= ini - 0.3 && w.ini <= fin;
    });
    var out = [],
      j = 0;
    textos.forEach(function (txt) {
      var q = String(txt).split(/\s+/).map(norm).filter(Boolean);
      var hall = null;
      for (var k = j; k < cand.length && q.length; k++) {
        // vale la primera palabra con contenido del texto (o su plural/singular)
        var a = norm(cand[k].p),
          b = q[0];
        if (a === b || a === b + 's' || a + 's' === b || a === b + 'es' || a + 'es' === b) {
          hall = cand[k];
          j = k + 1;
          break;
        }
      }
      out.push(hall ? Math.max(ini, hall.ini) : null);
    });
    for (var i = 0; i < out.length; i++) {
      if (out[i] != null) continue;
      var a = i > 0 ? out[i - 1] : ini;
      var b = null;
      for (var k = i + 1; k < out.length; k++) if (out[k] != null) {
        b = out[k];
        break;
      }
      if (b == null) b = Math.min(fin - 0.3, a + 0.6 * (out.length - i));
      out[i] = i === 0 && a === ini ? ini : a + (b - a) / 2;
    }
    return out;
  }

  /* =========================================================
     SUBTITULOS: de 1 a 3 palabras, una sola linea, a la altura del pecho.
     El bloque entra entero; la palabra que suena va en caja amarilla con
     letra negra; los numeros y las marcadas quedan en amarillo.
     ========================================================= */

  var DEBILES = {};
  'de del la el los las lo un una unos unas y e o u a al en con por para que se me te mi tu su mis tus sus le les nos ni pero si sin'.split(' ').forEach(function (w) {
    DEBILES[w] = true;
  });
  function limpiar(p) {
    return String(p).replace(/[.,;:…"“”«»()]/g, '').trim();
  }
  function largoBloque(ws) {
    return ws.reduce(function (s, x) {
      return s + x.txt.length;
    }, 0) + Math.max(0, ws.length - 1);
  }
  function armarBloques(palabras, o) {
    var max = o.palabras || 3,
      maxCar = o.caracteres || 18;
    var bloques = [],
      act = [];
    var cerrar = function () {
      if (act.length) bloques.push(act);
      act = [];
    };
    var corregir = {};
    Object.keys(o.corregir || {}).forEach(function (k) {
      corregir[norm(k)] = o.corregir[k];
    });
    palabras.forEach(function (w) {
      var txt = limpiar(w.p);
      if (!txt) return;
      // palabras que la transcripcion escribe mal ('cloud' -> 'Claude'), conservando los signos
      var c = corregir[norm(txt)];
      if (c != null) txt = txt.replace(/[^¿¡?!]+/, c);
      var prev = act[act.length - 1];
      var largo = largoBloque(act) + txt.length + 1;
      if (act.length && (act.length >= max || largo > maxCar || prev && w.ini - prev.fin > 0.32)) cerrar();
      act.push({
        txt: txt,
        ini: w.ini,
        fin: w.fin,
        crudo: w.p
      });
      if (/[.;:?!…]$/.test(w.p) || /,$/.test(w.p) && act.length > 1) cerrar();
    });
    cerrar();
    // una palabra debil al final de un bloque pasa al siguiente si cabe ("pasarme | 5 horas")
    for (var b = 0; b < bloques.length - 1; b++) {
      var bl = bloques[b],
        sig = bloques[b + 1];
      var ult = bl[bl.length - 1];
      if (bl.length >= 2 && DEBILES[norm(ult.txt)] && !/[.,;:?!]$/.test(ult.crudo) && sig[0].ini - ult.fin < 0.3 && sig.length < max && largoBloque(sig) + ult.txt.length + 1 <= maxCar) {
        sig.unshift(bl.pop());
      }
    }
    // un bloque que quedo con una sola palabra debil se une al siguiente
    var out = [];
    for (var i = 0; i < bloques.length; i++) {
      var x = bloques[i];
      if (!x.length) continue;
      var y = bloques[i + 1];
      if (x.length === 1 && DEBILES[norm(x[0].txt)] && y && y[0].ini - x[0].fin < 0.3 && largoBloque(y) + x[0].txt.length + 1 <= maxCar + 4) {
        y.unshift(x[0]);
        continue;
      }
      out.push(x);
    }
    return out.map(function (ws, i) {
      var sig = out[i + 1];
      var fin = ws[ws.length - 1].fin;
      return {
        ws: ws,
        ini: ws[0].ini,
        desde: ws[0].ini - 0.05,
        fin: fin,
        hasta: sig ? Math.min(sig[0].ini - 0.05, fin + 0.7) : fin + 0.7
      };
    });
  }

  // indice del bloque que se ve en T (-1: ninguno)
  function bloqueEn(bloques, T) {
    var lo = 0,
      hi = bloques.length - 1,
      r = -1;
    while (lo <= hi) {
      var mid = lo + hi >> 1;
      if (bloques[mid].desde <= T) {
        r = mid;
        lo = mid + 1;
      } else hi = mid - 1;
    }
    if (r < 0) return -1;
    return T < bloques[r].hasta ? r : -1;
  }

  // REEDICION: subtitulos viejos quemados en el video (subs.tapar = [[ini, fin, x0, x1], ...] en px
  // del lienzo). Mientras hay uno viejo a la vista siempre se ve un bloque nuevo (se estira el
  // anterior o se adelanta el siguiente) y la barra negra se ensancha hasta taparlo.
  function taparViejos(bloques, tapar) {
    if (!tapar || !tapar.length || !bloques.length) return;
    var paso = 1 / 30;
    tapar.forEach(function (r) {
      for (var t = r[0]; t < r[1]; t += paso) {
        var ib = bloqueEn(bloques, t);
        if (ib >= 0) continue;
        var prev = -1;
        for (var i = 0; i < bloques.length; i++) if (bloques[i].hasta <= t + 1e-6) prev = i;
        var sig = prev + 1 < bloques.length ? prev + 1 : -1;
        if (prev >= 0 && t - bloques[prev].hasta < 1.6) {
          bloques[prev].hasta = Math.min(sig >= 0 ? bloques[sig].desde : 1e9, Math.max(bloques[prev].hasta, r[1] + 0.04));
        } else if (sig >= 0) {
          bloques[sig].desde = Math.min(bloques[sig].desde, t);
        }
      }
    });
    bloques.forEach(function (b) {
      var x0 = 1e9,
        x1 = -1e9;
      tapar.forEach(function (r) {
        if (r[1] > b.desde && r[0] < b.hasta) {
          x0 = Math.min(x0, r[2]);
          x1 = Math.max(x1, r[3]);
        }
      });
      if (x1 > x0) b.cubre = [x0, x1];
    });
  }
  function esMarcada(txt, def) {
    if (/\d/.test(txt)) return def.subs.numeros !== false;
    return !!def.marcadas[norm(txt)];
  }
  function Subtitulos(props) {
    var T = props.T,
      def = props.def,
      o = def.subs;
    if (o.ocultar && o.ocultar.some(function (r) {
      return T >= r[0] && T < r[1];
    })) return null;
    var ib = bloqueEn(def.bloques, T);
    if (ib < 0) return null;
    var bl = def.bloques[ib],
      prev = def.bloques[ib - 1];
    var e = Easing.easeOutCubic(k01(T, bl.desde, 0.1));
    // pegado al bloque anterior: cambia en seco (como en las referencias), sin un cuadro vacio en el medio
    var seguido = !!prev && prev.hasta >= bl.desde - 0.08;
    // con barra (o tapando subtitulos viejos) el bloque esta entero desde el primer cuadro
    var fijo = !!o.fondo || !!bl.cubre;
    if (fijo) e = 1;
    var op = seguido ? 0.85 + 0.15 * e : e;
    var activo = -1;
    bl.ws.forEach(function (w, i) {
      if (T >= w.ini - 0.03) activo = i;
    });
    // subs.sinCaja = [[ini, fin], ...]: ahi la palabra que suena va en amarillo, sin la caja (las preguntas
    // del entrevistador; las respuestas llevan la caja)
    var sinCaja = (o.sinCaja || []).some(function (r) {
      return bl.ini >= r[0] - 0.05 && bl.ini < r[1];
    });
    var fs = o.tam;
    var ancho = medir(bl.ws.map(function (w) {
      return w.txt;
    }).join(''), '800 ' + fs + 'px ' + F) + bl.ws.length * fs * 0.42;
    if (ancho > o.ancho) {
      fs = Math.floor(fs * o.ancho / ancho);
      ancho = o.ancho;
    }
    var y = typeof o.y === 'function' ? o.y(T) : o.y;
    var barra = null;
    if (fijo) {
      var bx0 = 540 - ancho / 2 - 30,
        bx1 = 540 + ancho / 2 + 30;
      if (bl.cubre) {
        bx0 = Math.min(bx0, bl.cubre[0] - 30);
        bx1 = Math.max(bx1, bl.cubre[1] + 30);
      }
      bx0 = Math.max(8, bx0);
      bx1 = Math.min(ANCHO - 8, bx1);
      var alto = Math.max(fs * 1.36, o.altoBarra || 0);
      barra = /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: bx0,
          top: y - alto / 2,
          width: bx1 - bx0,
          height: alto,
          background: NEGRO,
          borderRadius: Math.min(34, alto / 2),
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          zIndex: 39
        }
      });
    }
    return /*#__PURE__*/React.createElement(React.Fragment, null, barra, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: y,
        width: ANCHO,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transform: 'translateY(-50%) translateY(' + ((1 - e) * (seguido ? 6 : 12)).toFixed(1) + 'px)',
        opacity: op,
        zIndex: 40,
        filter: e < 0.98 && !seguido ? 'blur(' + ((1 - e) * 5).toFixed(1) + 'px)' : undefined
      }
    }, bl.ws.map(function (w, i) {
      var act = i === activo;
      var pp = act ? k01(T, w.ini - 0.03, 0.11) : 0;
      return /*#__PURE__*/React.createElement("span", {
        key: i,
        style: {
          position: 'relative',
          display: 'inline-block',
          padding: '0.02em 0.14em 0.08em',
          margin: '0 0.06em',
          fontFamily: F,
          fontWeight: 800,
          fontSize: fs,
          lineHeight: 1.12
        }
      }, act && !sinCaja ? /*#__PURE__*/React.createElement("span", {
        style: {
          position: 'absolute',
          left: 0,
          right: 0,
          top: '0.06em',
          bottom: '0.02em',
          background: AMARILLO,
          borderRadius: '0.2em',
          boxShadow: '0 0.05em 0 rgba(20,17,15,0.9)',
          transform: 'scale(' + (0.8 + 0.2 * back(pp, 2)).toFixed(3) + ') rotate(' + (-1.2 + 2.4 * hash(w.txt + w.ini)).toFixed(2) + 'deg)',
          opacity: clamp(pp * 3, 0, 1)
        }
      }) : null, /*#__PURE__*/React.createElement("span", {
        style: {
          position: 'relative',
          letterSpacing: '-0.025em',
          // la letra pasa a negro cuando la caja amarilla ya esta (sobre la barra negra no se perderia)
          color: sinCaja ? act ? AMARILLO : BLANCO : act && pp * 3 >= 0.5 ? NEGRO : esMarcada(w.txt, def) ? AMARILLO : BLANCO,
          textShadow: act && !sinCaja || fijo ? 'none' : SOMBRA_TX,
          whiteSpace: 'pre'
        }
      }, w.txt));
    })));
  }

  /* =========================================================
     CAMARA: el video con encuadres, filtros y el marco de los capitulos
     ========================================================= */

  // encuadre en T: zoom y foco (0..1 del cuadro) + blanco y negro, oscuro, desenfoque
  function estadoCamara(T, def) {
    var en = def.encuadre;
    var z = en.zoom || 1,
      fx = en.foco[0],
      fy = en.foco[1];
    var bn = 0,
      oscuro = 0,
      desenf = 0;
    // mira: donde queda el foco en pantalla (0..1); sin mira, el foco se queda donde esta
    var mx = null,
      my = null;
    def.camaras.forEach(function (b) {
      if (T < b.ini - 0.001) return;
      var mov = b.mov || 'golpe';
      var pin;
      if (mov === 'corte') pin = 1;else if (mov === 'golpe') pin = back(k01(T, b.ini, 0.16), 1.2);else if (mov === 'empuje') pin = Easing.easeInOutSine(k01(T, b.ini, Math.max(0.6, b.fin - b.ini)));else pin = Easing.easeInOutCubic(k01(T, b.ini, 0.45));
      var salida = b.sale || (mov === 'golpe' || mov === 'corte' ? 'corte' : 'suave');
      var pout = salida === 'corte' ? T >= b.fin ? 1 : 0 : Easing.easeInOutCubic(k01(T, b.fin, 0.4));
      var k = pin * (1 - pout);
      if (k <= 0) return;
      var bz = b.zoom || (mov === 'empuje' ? 1.12 : 1.22),
        bf = b.foco || [fx, fy];
      z = lerp(z, bz, k);
      fx = lerp(fx, bf[0], k);
      fy = lerp(fy, bf[1], k);
      if (b.mira) {
        mx = lerp(mx == null ? fx : mx, b.mira[0], k);
        my = lerp(my == null ? fy : my, b.mira[1], k);
      } else if (mx != null) {
        mx = lerp(mx, fx, k);
        my = lerp(my, fy, k);
      }
      if (b.bn) bn = Math.max(bn, clamp(k, 0, 1));
      if (b.oscuro) oscuro = Math.max(oscuro, b.oscuro * clamp(k, 0, 1));
      if (b.desenfoque) desenf = Math.max(desenf, b.desenfoque * clamp(k, 0, 1));
    });
    z = Math.max(1, z);
    // corrimiento para llevar el foco a la mira, sin que se vea fuera del cuadro (en fracciones del cuadro)
    var tx = 0,
      ty = 0;
    if (mx != null) {
      tx = clamp(mx - fx, -(1 - fx) * (z - 1), fx * (z - 1));
      ty = clamp(my - fy, -(1 - fy) * (z - 1), fy * (z - 1));
    }
    return {
      z: z,
      fx: fx,
      fy: fy,
      tx: tx,
      ty: ty,
      bn: bn,
      oscuro: oscuro,
      desenf: desenf
    };
  }

  // sacudidas y flashes
  function extras(T, def) {
    var dx = 0,
      dy = 0,
      flash = 0;
    def.sacudidas.forEach(function (s) {
      var u = (T - s.t) / 0.42;
      if (u < 0 || u > 1) return;
      var a = (s.fuerza || 14) * (1 - u) * (1 - u);
      dx += a * Math.sin(T * 91 + s.t * 7);
      dy += a * Math.cos(T * 73 + s.t * 3);
    });
    def.flashes.forEach(function (f) {
      var u = (T - f.t) / 0.28;
      if (u >= 0 && u <= 1) flash = Math.max(flash, 1 - u);
    });
    return {
      dx: dx,
      dy: dy,
      flash: flash
    };
  }

  // el marco de los capitulos: la camara se achica a una tarjeta sobre amarillo
  var MARCO = {
    w: 660,
    h: 1173,
    x: 210,
    y: 600,
    r: 46
  };
  var T_MARCO = 0.42;
  function kMarco(T, def) {
    var k = 0;
    def.capitulos.forEach(function (b) {
      var a = Easing.easeInOutCubic(k01(T, b.ini - T_MARCO * 0.5, T_MARCO));
      var s = Easing.easeInOutCubic(k01(T, b.fin - T_MARCO * 0.5, T_MARCO));
      k = Math.max(k, a * (1 - s));
    });
    return k;
  }
  function rectCamara(k) {
    return {
      x: lerp(0, MARCO.x, k),
      y: lerp(0, MARCO.y, k),
      w: lerp(ANCHO, MARCO.w, k),
      h: lerp(ALTO, MARCO.h, k),
      r: lerp(0, MARCO.r, k),
      k: k
    };
  }

  // recorte "cover": que parte de la fuente (sw x sh) cubre un destino (dw x dh)
  function cubrir(sw, sh, dw, dh) {
    if (!sw || !sh) return [0, 0, sw, sh];
    var rs = sw / sh,
      rd = dw / dh;
    if (rs > rd) {
      var w = sh * rd;
      return [(sw - w) / 2, 0, w, sh];
    }
    var h = sw / rd;
    return [0, (sh - h) / 2, sw, h];
  }
  function filtroCamara(st, atenuar) {
    var f = [];
    if (st.bn > 0.01) f.push('grayscale(' + st.bn.toFixed(3) + ')');
    var luz = (1 - st.oscuro) * (1 - 0.24 * (atenuar || 0));
    if (luz < 0.995) f.push('brightness(' + luz.toFixed(3) + ')');
    if (st.bn > 0.01) f.push('contrast(' + (1 + 0.12 * st.bn).toFixed(3) + ')');
    if (st.desenf > 0.1) f.push('blur(' + st.desenf.toFixed(2) + 'px)');
    return f.length ? f.join(' ') : undefined;
  }

  // caja de la camara (rect del marco) con el zoom y la sacudida adentro
  function MarcoCamara(props) {
    var R = props.R,
      st = props.st,
      ex = props.ex;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: R.x,
        top: R.y,
        width: R.w,
        height: R.h,
        overflow: 'hidden',
        borderRadius: R.r,
        zIndex: props.z || 'auto'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: R.w,
        height: R.h,
        transform: 'translate(' + (ex.dx + (st.tx || 0) * R.w).toFixed(2) + 'px,' + (ex.dy + (st.ty || 0) * R.h).toFixed(2) + 'px) scale(' + st.z.toFixed(4) + ')',
        transformOrigin: (st.fx * 100).toFixed(2) + '% ' + (st.fy * 100).toFixed(2) + '%',
        filter: props.filtro
      }
    }, props.children));
  }
  function Camara(props) {
    var def = props.def,
      R = props.R;
    var estilo = {
      position: 'absolute',
      left: 0,
      top: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    };
    return /*#__PURE__*/React.createElement(MarcoCamara, {
      R: R,
      st: props.st,
      ex: props.ex,
      filtro: filtroCamara(props.st, props.atenuar)
    }, props.render ? /*#__PURE__*/React.createElement("img", {
      ref: props.medioRef,
      alt: "",
      style: estilo
    }) : /*#__PURE__*/React.createElement("video", {
      ref: props.medioRef,
      src: def.video,
      style: estilo,
      playsInline: true,
      preload: "auto"
    }));
  }

  // borde blanco y sombra del marco (encima de todo lo de la camara)
  function BordeMarco(props) {
    var R = props.R;
    if (R.k <= 0.001) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: R.x - 12 * R.k,
        top: R.y - 12 * R.k,
        width: R.w + 24 * R.k,
        height: R.h + 24 * R.k,
        borderRadius: R.r + 12 * R.k,
        border: (12 * R.k).toFixed(1) + 'px solid ' + BLANCO,
        boxSizing: 'border-box',
        boxShadow: '0 30px 80px rgba(20,17,15,' + (0.35 * R.k).toFixed(3) + ')',
        pointerEvents: 'none',
        zIndex: 5
      }
    });
  }

  /* =========================================================
     DETRAS: la persona recortada encima de las palabras gigantes.
     Mascaras (PNG en grises, una por cuadro a 30 fps) de
     herramientas/recortar.py en cambios/<id>/media/recorte/.
     ========================================================= */

  var PENDIENTES = [];
  var cacheMascaras = {},
    ordenCache = [];
  function mascara(url) {
    if (cacheMascaras[url]) return cacheMascaras[url];
    var im = new Image();
    var prom = new Promise(function (res) {
      im.onload = function () {
        res(im);
      };
      im.onerror = function () {
        res(null);
      };
    });
    im.src = url;
    cacheMascaras[url] = prom;
    ordenCache.push(url);
    if (ordenCache.length > 150) delete cacheMascaras[ordenCache.shift()];
    return prom;
  }
  function FiltroMascara() {
    return /*#__PURE__*/React.createElement("svg", {
      width: "0",
      height: "0",
      style: {
        position: 'absolute'
      }
    }, /*#__PURE__*/React.createElement("filter", {
      id: "cambio-luz-a-alfa",
      colorInterpolationFilters: "sRGB"
    }, /*#__PURE__*/React.createElement("feColorMatrix", {
      type: "luminanceToAlpha"
    })));
  }
  function Frente(props) {
    var ref = useRef(null);
    var T = props.T,
      def = props.def,
      R = props.R;
    var idx = Math.round(T * FPS);
    var url = 'cambios/' + def.id + '/media/recorte/' + String(idx).padStart(6, '0') + '.png';
    var dpr = global.devicePixelRatio || 1;
    var cw = Math.round(R.w * dpr),
      ch = Math.round(R.h * dpr);
    useLayoutEffect(function () {
      var cv = ref.current,
        fuente = props.medioRef.current;
      if (!cv || !fuente) return;
      var hecho = mascara(url).then(function (m) {
        var ctx = cv.getContext('2d');
        ctx.globalCompositeOperation = 'source-over';
        ctx.filter = 'none';
        ctx.clearRect(0, 0, cv.width, cv.height);
        var fw = fuente.videoWidth || fuente.naturalWidth,
          fh = fuente.videoHeight || fuente.naturalHeight;
        if (!m || !fw || !fh) return;
        try {
          var sm = cubrir(m.naturalWidth, m.naturalHeight, cv.width, cv.height);
          ctx.filter = 'url(#cambio-luz-a-alfa)';
          ctx.drawImage(m, sm[0], sm[1], sm[2], sm[3], 0, 0, cv.width, cv.height);
          ctx.filter = 'none';
          ctx.globalCompositeOperation = 'source-in';
          var sf = cubrir(fw, fh, cv.width, cv.height);
          ctx.drawImage(fuente, sf[0], sf[1], sf[2], sf[3], 0, 0, cv.width, cv.height);
        } catch (e) {
          // el cuadro todavia no esta: mejor sin recorte que con la silueta
          ctx.globalCompositeOperation = 'source-over';
          ctx.clearRect(0, 0, cv.width, cv.height);
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.filter = 'none';
      });
      PENDIENTES.push(Promise.race([hecho, new Promise(function (r) {
        setTimeout(r, 4000);
      })]));
    });
    return /*#__PURE__*/React.createElement(MarcoCamara, {
      R: R,
      st: props.st,
      ex: props.ex,
      filtro: filtroCamara(props.st, 0),
      z: 12
    }, /*#__PURE__*/React.createElement(FiltroMascara, null), /*#__PURE__*/React.createElement("canvas", {
      ref: ref,
      width: cw,
      height: ch,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: '100%',
        height: '100%'
      }
    }));
  }

  // PARCHE: un rectangulo del video, borroneado. En la reedicion de un video que ya traia memes o
  // textos quemados va debajo de lo que los tapa: si algo asoma (la entrada, una esquina), asoma
  // borroso. r = [x0, y0, x1, y1] en px del lienzo (se dibuja dentro de la camara: sigue al zoom).
  function Parche(props) {
    var ref = useRef(null);
    var R = props.R,
      r = props.r,
      m = 40;
    var kx = R.w / ANCHO,
      ky = R.h / ALTO;
    var x = (r[0] - m) * kx,
      y = (r[1] - m) * ky,
      w = (r[2] - r[0] + 2 * m) * kx,
      h = (r[3] - r[1] + 2 * m) * ky;
    var dpr = global.devicePixelRatio || 1;
    var cw = Math.max(1, Math.round(w * dpr)),
      ch = Math.max(1, Math.round(h * dpr));
    useLayoutEffect(function () {
      var cv = ref.current,
        fuente = props.medioRef.current;
      if (!cv || !fuente) return;
      var ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, cv.width, cv.height);
      var fw = fuente.videoWidth || fuente.naturalWidth,
        fh = fuente.videoHeight || fuente.naturalHeight;
      if (!fw || !fh) return;
      var sf = cubrir(fw, fh, R.w, R.h);
      var k = sf[2] / R.w;
      try {
        ctx.filter = 'blur(' + Math.round(16 * dpr * Math.max(kx, 0.3)) + 'px) brightness(0.92)';
        ctx.drawImage(fuente, sf[0] + x * k, sf[1] + y * k, w * k, h * k, 0, 0, cv.width, cv.height);
        ctx.filter = 'none';
      } catch (e) {/* el cuadro todavia no esta */}
    });
    return /*#__PURE__*/React.createElement("canvas", {
      ref: ref,
      width: cw,
      height: ch,
      style: {
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        clipPath: 'inset(' + (m * ky).toFixed(1) + 'px ' + (m * kx).toFixed(1) + 'px round ' + (22 * kx).toFixed(1) + 'px)'
      }
    });
  }
  function Parches(props) {
    var T = props.T,
      def = props.def;
    var activos = def.parches.filter(function (b) {
      return T >= b.ini - 0.001 && T < b.fin;
    });
    if (!activos.length) return null;
    return /*#__PURE__*/React.createElement(MarcoCamara, {
      R: props.R,
      st: props.st,
      ex: props.ex,
      filtro: filtroCamara(props.st, 0),
      z: 2
    }, activos.map(function (b, i) {
      return /*#__PURE__*/React.createElement(Parche, {
        key: i,
        r: b.r,
        R: props.R,
        medioRef: props.medioRef
      });
    }));
  }

  // vida de un beat: entrada, salida y si se dibuja
  function vivo(T, b, margen) {
    return T >= b.ini - 0.06 && T <= b.fin + (margen == null ? 0.3 : margen);
  }

  // borde oscuro parejo (para un titulo sobre el cielo blanco, donde el amarillo solo se pierde)
  function bordeOscuro(r) {
    var out = [];
    for (var i = 0; i < 20; i++) out.push((r * Math.cos(i * Math.PI / 10)).toFixed(1) + 'px ' + (r * Math.sin(i * Math.PI / 10)).toFixed(1) + 'px 0 ' + P.C.INK);
    return out.join(', ') + ', 0 14px 34px rgba(0,0,0,0.38)';
  }

  // linea de texto gigante (Archivo Black) que entra enfocandose
  function LineaGigante(props) {
    var fs = props.fs;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_IMPACTO,
        fontSize: fs,
        lineHeight: 0.86,
        letterSpacing: '-0.02em',
        color: props.color,
        whiteSpace: 'pre',
        textAlign: 'center',
        textShadow: props.sombra === false ? undefined : props.borde ? bordeOscuro(props.borde) : SOMBRA_GIGANTE
      }
    }, props.children);
  }

  // palabra (o dos lineas) gigante detras de la persona
  function DetrasBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.3)) return null;
    var lineas = String(b.txt).toUpperCase().split('\n');
    var fs = b.tam || Math.min(420, Math.min.apply(null, lineas.map(function (l) {
      return ajustar(l, F_IMPACTO, 400, 1000, 460, -0.02);
    })));
    var e = junta(entra(T, b.ini, 'enfoque', 0.3), sale(T, b.fin, 0.26));
    var empuje = 1 + 0.035 * k01(T, b.ini, Math.max(1, b.fin - b.ini));
    var cSub = b.cSub == null ? b.ini : b.cSub;
    var es = junta(entra(T, cSub, 'sube', 0.26), sale(T, b.fin, 0.2));
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Caja, {
      p: [b.x == null ? 540 : b.x, b.y == null ? 560 : b.y, 'c'],
      e: e,
      esc: empuje,
      z: 8
    }, lineas.map(function (l, i) {
      return /*#__PURE__*/React.createElement(LineaGigante, {
        key: i,
        fs: fs,
        color: col(b.color, BLANCO)
      }, l);
    })), b.arriba ? /*#__PURE__*/React.createElement(Caja, {
      p: [b.x == null ? 540 : b.x, (b.y == null ? 560 : b.y) - fs * lineas.length * 0.43 - 40, 'c'],
      e: es,
      z: 8
    }, /*#__PURE__*/React.createElement(TextoChico, {
      txt: b.arriba,
      marcadas: b.marcadas
    })) : null, b.abajo ? /*#__PURE__*/React.createElement(Caja, {
      p: [b.x == null ? 540 : b.x, (b.y == null ? 560 : b.y) + fs * lineas.length * 0.43 + 46, 'c'],
      e: es,
      z: 8
    }, /*#__PURE__*/React.createElement(TextoChico, {
      txt: b.abajo,
      marcadas: b.marcadas
    })) : null);
  }

  // texto mediano blanco con las marcadas en amarillo (sobre la camara)
  function TextoChico(props) {
    var marc = {};
    (props.marcadas || []).forEach(function (m) {
      marc[norm(m)] = true;
    });
    var fs = props.tam || 66;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: props.fuente || F,
        fontWeight: 800,
        fontSize: fs,
        letterSpacing: '-0.02em',
        lineHeight: 1.05,
        color: col(props.color, BLANCO),
        textShadow: props.color === 'negro' ? 'none' : SOMBRA_TX,
        whiteSpace: 'pre',
        textAlign: props.alinear || 'center'
      }
    }, String(props.txt).split(' ').map(function (w, i, arr) {
      var m = marc[norm(w)] || /\d/.test(w) && props.numeros !== false;
      return /*#__PURE__*/React.createElement("span", {
        key: i,
        style: {
          color: m ? AMARILLO : undefined
        }
      }, w + (i < arr.length - 1 ? ' ' : ''));
    }));
  }

  // la apertura de la serie: DIA (pastilla amarilla) + el numero gigante detras + lo de abajo
  function DiaBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.3)) return null;
    var y = b.y == null ? 540 : b.y;
    var txt = String(b.n);
    var fs = b.tam || Math.min(560, ajustar(txt, F_IMPACTO, 400, 940, 700, -0.02));
    var e = junta(entra(T, b.ini + 0.08, 'enfoque', 0.32), sale(T, b.fin, 0.26));
    var empuje = 1 + 0.04 * k01(T, b.ini, Math.max(1, b.fin - b.ini));
    var ep = junta(entra(T, b.ini, 'pop', 0.28), sale(T, b.fin, 0.2));
    var es = junta(entra(T, b.ini + 0.3, 'sube', 0.28), sale(T, b.fin, 0.2));
    var alto = fs * 0.72;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Caja, {
      p: [540, y, 'c'],
      e: e,
      esc: empuje,
      z: 8
    }, /*#__PURE__*/React.createElement(LineaGigante, {
      fs: fs,
      color: col(b.color, BLANCO)
    }, txt)), /*#__PURE__*/React.createElement(Caja, {
      p: [540, y - alto / 2 - 70, 'c'],
      e: ep,
      rot: -3,
      z: 30
    }, /*#__PURE__*/React.createElement(Pastilla, {
      txt: b.arriba || 'DÍA',
      estilo: "amarillo",
      tam: 64
    })), b.abajo !== false ? /*#__PURE__*/React.createElement(Caja, {
      p: [540, y + alto / 2 + 52, 'c'],
      e: es,
      rot: 2,
      z: 30
    }, /*#__PURE__*/React.createElement(Pastilla, {
      txt: b.abajo || 'de cambio físico',
      estilo: "negro",
      tam: b.tamAbajo || 46
    })) : null);
  }

  /* =========================================================
     ENCIMA
     ========================================================= */

  // pastilla: amarillo (tinta sobre amarillo), negro (amarillo sobre tinta), blanco
  function Pastilla(props) {
    var estilo = props.estilo || 'amarillo';
    var fondo = estilo === 'negro' ? NEGRO : estilo === 'blanco' ? BLANCO : estilo === 'rojo' ? ROJO : estilo === 'verde' ? VERDE : AMARILLO;
    var tinta = estilo === 'negro' ? AMARILLO : estilo === 'rojo' || estilo === 'verde' ? BLANCO : NEGRO;
    var fs = props.tam || 44;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: fs * 0.3,
        background: fondo,
        color: tinta,
        borderRadius: fs * 0.32,
        padding: fs * 0.16 + 'px ' + fs * 0.42 + 'px ' + fs * 0.2 + 'px',
        boxShadow: '0 ' + (fs * 0.09).toFixed(1) + 'px 0 rgba(20,17,15,0.85), 0 10px 30px rgba(0,0,0,0.25)',
        fontFamily: props.fuente || F_IMPACTO,
        fontSize: fs,
        lineHeight: 1,
        letterSpacing: props.fuente === F ? '-0.015em' : '0.01em',
        whiteSpace: 'pre',
        textTransform: props.minus ? 'none' : 'uppercase',
        fontWeight: props.fuente === F ? 800 : undefined
      }
    }, props.emoji ? /*#__PURE__*/React.createElement(Emoji, {
      n: props.emoji,
      tam: fs * 1.25
    }) : null, props.icono ? /*#__PURE__*/React.createElement(IconoPastilla, {
      icono: props.icono,
      tam: fs * 1.12,
      p: props.pIcono
    }) : null, /*#__PURE__*/React.createElement("span", null, props.txt));
  }

  // icono de una pastilla: check (verde, se dibuja), equis (roja) o aviso (! en amarillo)
  function IconoPastilla(props) {
    var t = props.tam,
      p = props.p == null ? 1 : props.p;
    if (props.icono === 'aviso') {
      var s = 0.6 + 0.4 * back(clamp(p * 1.4, 0, 1), 2);
      return /*#__PURE__*/React.createElement("svg", {
        width: t,
        height: t,
        viewBox: "0 0 100 100",
        style: {
          display: 'block',
          flex: 'none',
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement("circle", {
        cx: 50,
        cy: 50,
        r: 46 * s,
        fill: AMARILLO
      }), /*#__PURE__*/React.createElement("path", {
        d: "M 50 26 L 50 58",
        stroke: NEGRO,
        strokeWidth: 12,
        strokeLinecap: "round"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: 50,
        cy: 76,
        r: 7,
        fill: NEGRO
      }));
    }
    return /*#__PURE__*/React.createElement(Signo, {
      tam: t,
      p: p,
      bien: props.icono !== 'equis'
    });
  }

  // titulo arriba: linea chica + linea grande (Archivo Black). Las lineas entran cuando se dicen.
  function TituloBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.3)) return null;
    var p = posicion(b.pos || 'arriba');
    var lineas = String(b.txt).toUpperCase().split('\n');
    var fs = b.tam || Math.min(170, Math.min.apply(null, lineas.map(function (l) {
      return ajustar(l, F_IMPACTO, 400, 980, 180, -0.02);
    })));
    var t0 = b.tiempos ? b.tiempos : [b.ini, b.ini + 0.35];
    var cArr = b.arriba ? t0[0] : null;
    var cGr = b.arriba ? Math.max(t0[1] || b.ini, b.ini) : b.ini;
    var ea = junta(entra(T, cArr == null ? b.ini : cArr, 'sube', 0.24), sale(T, b.fin, 0.2));
    var eg = junta(entra(T, cGr, 'enfoque', 0.3), sale(T, b.fin, 0.22));
    var alto = fs * 0.86 * lineas.length;
    var dy = deriva(T, hash(b.txt) * 6, 3);
    return /*#__PURE__*/React.createElement(React.Fragment, null, b.arriba ? /*#__PURE__*/React.createElement(Caja, {
      p: [p[0], p[1] - alto / 2 - 44, p[2]],
      e: ea,
      z: b.detras ? 8 : 30,
      dy: dy
    }, /*#__PURE__*/React.createElement(TextoChico, {
      txt: b.arriba,
      tam: b.tamArriba || 62,
      fuente: b.mano ? F_MANO : F,
      color: b.colorArriba
    })) : null, /*#__PURE__*/React.createElement(Caja, {
      p: p,
      e: eg,
      z: b.detras ? 8 : 30,
      dy: dy
    }, lineas.map(function (l, i) {
      return /*#__PURE__*/React.createElement(LineaGigante, {
        key: i,
        fs: fs,
        color: col(b.color, AMARILLO),
        borde: b.borde === true ? 7 : b.borde
      }, l);
    })));
  }
  function formato(v, dec, miles) {
    var s = Number(v).toFixed(dec || 0);
    var partes = s.split('.');
    if (miles !== false) partes[0] = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return partes[0] + (partes[1] ? ',' + partes[1] : '');
  }

  // numero gigante que cuenta (5 HORAS, 84,2 KG, 2.500 KCAL), con lo de antes tachado
  function NumeroBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.3)) return null;
    var p = posicion(b.pos || 'arriba');
    var cuenta = b.desde == null ? 1 : Easing.easeOutExpo(k01(T, b.ini, b.cuenta || 0.9));
    var v = b.desde == null ? b.valor : lerp(b.desde, b.valor, cuenta);
    var txt = (b.signo && b.valor > 0 ? '+' : '') + formato(v, b.dec, b.miles);
    var fs = b.tam || Math.min(330, ajustar(formato(b.valor, b.dec, b.miles) + (b.unidad ? 'XX' : ''), F_IMPACTO, 400, 900, 340, -0.02));
    var e = junta(entra(T, b.ini, 'enfoque', 0.28), sale(T, b.fin, 0.22));
    var eu = junta(entra(T, b.ini + 0.12, 'sube', 0.24), sale(T, b.fin, 0.2));
    var color = col(b.color, AMARILLO);
    var dy = deriva(T, hash(txt) * 5, 3);
    var tach = b.antes != null ? Easing.easeInOutCubic(k01(T, b.ini + (b.cAntes || 0.5), 0.3)) : 0;
    return /*#__PURE__*/React.createElement(React.Fragment, null, b.etiqueta ? /*#__PURE__*/React.createElement(Caja, {
      p: [p[0], p[1] - fs * 0.5 - 50, p[2]],
      e: eu,
      dy: dy,
      z: b.detras ? 8 : 30
    }, /*#__PURE__*/React.createElement(TextoChico, {
      txt: b.etiqueta,
      tam: 56,
      fuente: b.mano ? F_MANO : F,
      color: b.colorEtiqueta
    })) : null, /*#__PURE__*/React.createElement(Caja, {
      p: p,
      e: e,
      dy: dy,
      z: b.detras ? 8 : 30
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'baseline',
        gap: fs * 0.06
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F_IMPACTO,
        fontSize: fs,
        lineHeight: 0.9,
        color: color,
        letterSpacing: '-0.03em',
        textShadow: SOMBRA_GIGANTE
      }
    }, txt), b.unidad ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F_IMPACTO,
        fontSize: fs * 0.36,
        lineHeight: 1,
        color: BLANCO,
        textShadow: SOMBRA_TX,
        opacity: eu.op
      }
    }, String(b.unidad).toUpperCase()) : null)), b.antes != null ? /*#__PURE__*/React.createElement(Caja, {
      p: [p[0], p[1] + fs * 0.5 + 54, p[2]],
      e: eu,
      dy: dy,
      z: 30
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        display: 'inline-block',
        padding: '0 10px'
      }
    }, /*#__PURE__*/React.createElement(TextoChico, {
      txt: (b.textoAntes || 'antes:') + ' ' + b.antes,
      tam: 58
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: '54%',
        height: 9,
        width: (100 * tach).toFixed(1) + '%',
        background: ROJO,
        borderRadius: 5,
        transform: 'rotate(-3deg)',
        boxShadow: '0 2px 0 rgba(20,17,15,0.7)'
      }
    }))) : null);
  }

  // circulo con check o con equis (se dibuja)
  function Signo(props) {
    var t = props.tam || 64,
      p = clamp(props.p == null ? 1 : props.p, 0, 1);
    var bien = props.bien !== false;
    var fondo = props.fondo || (bien ? VERDE : ROJO);
    var largo = 60;
    return /*#__PURE__*/React.createElement("svg", {
      width: t,
      height: t,
      viewBox: "0 0 100 100",
      style: {
        display: 'block',
        overflow: 'visible',
        flex: 'none'
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 50,
      cy: 50,
      r: 46 * (0.6 + 0.4 * back(Math.min(1, p * 1.6), 2)),
      fill: fondo
    }), bien ? /*#__PURE__*/React.createElement("path", {
      d: "M 29 52 L 44 66 L 72 35",
      fill: "none",
      stroke: props.tinta || BLANCO,
      strokeWidth: 11,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeDasharray: largo,
      strokeDashoffset: largo * (1 - clamp(p * 1.6 - 0.5, 0, 1))
    }) : /*#__PURE__*/React.createElement("g", {
      stroke: props.tinta || BLANCO,
      strokeWidth: 11,
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 33 33 L 67 67",
      strokeDasharray: 50,
      strokeDashoffset: 50 * (1 - clamp(p * 1.6 - 0.5, 0, 1))
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 67 33 L 33 67",
      strokeDasharray: 50,
      strokeDashoffset: 50 * (1 - clamp(p * 1.6 - 0.8, 0, 1))
    })));
  }

  // texto con resaltador amarillo detras de las marcadas (en tarjetas blancas)
  function TextoTinta(props) {
    var marc = {};
    (props.marcadas || []).forEach(function (m) {
      marc[norm(m)] = true;
    });
    var p = props.p == null ? 1 : props.p;
    return /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F,
        fontWeight: 800,
        fontSize: props.tam || 50,
        letterSpacing: '-0.02em',
        lineHeight: 1.1,
        color: props.color || NEGRO,
        textAlign: props.alinear
      }
    }, String(props.txt).split(' ').map(function (w, i, arr) {
      var m = marc[norm(w)];
      return /*#__PURE__*/React.createElement("span", {
        key: i,
        style: {
          position: 'relative',
          whiteSpace: 'pre'
        }
      }, m ? /*#__PURE__*/React.createElement("span", {
        style: {
          position: 'absolute',
          left: '-0.08em',
          right: '-0.08em',
          top: '0.42em',
          bottom: '0.02em',
          background: AMARILLO,
          borderRadius: '0.12em',
          transformOrigin: '0 50%',
          transform: 'scaleX(' + clamp(p, 0, 1).toFixed(3) + ')'
        }
      }) : null, /*#__PURE__*/React.createElement("span", {
        style: {
          position: 'relative',
          color: m && props.color ? NEGRO : undefined
        }
      }, w), i < arr.length - 1 ? ' ' : '');
    }));
  }

  // la caja que cubre un rectangulo [x0, y0, x1, y1] con margen: { p, ancho, alto }
  function cajaTapa(r, margen) {
    var m = margen == null ? 34 : margen;
    return {
      p: [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 'c'],
      ancho: r[2] - r[0] + 2 * m,
      alto: r[3] - r[1] + 2 * m
    };
  }

  // tarjeta blanca (o negra): emoji, signo o logo + titulo / numero grande / texto (+ linea chica).
  // o.tapa = [x0, y0, x1, y1]: se para encima de eso (reedicion de un video que ya traia memes)
  function TarjetaBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.25)) return null;
    var p = posicion(b.pos || 'abajo');
    var ancho = b.ancho,
      alto = b.alto;
    if (b.tapa) {
      var ct = cajaTapa(b.tapa, b.margen);
      p = ct.p;
      ancho = ancho || ct.ancho;
      alto = alto || ct.alto;
    }
    var e = junta(entra(T, b.ini, b.tapa ? 'tapa' : 'pop', b.tapa ? 0.16 : 0.3), sale(T, b.fin, 0.2));
    var pi = k01(T, b.ini + 0.12, 0.4);
    var dy = b.tapa ? 0 : deriva(T, hash(b.texto || b.titulo || b.grande) * 6, 4);
    var negra = b.estilo === 'negro';
    var vertical = !!b.vertical;
    var lado = vertical && ancho && alto ? Math.min(ancho * 0.6, alto * 0.48) : 96;
    var tamIcono = b.tamIcono || (vertical ? lado : 96);
    var crece = 0.4 + 0.6 * back(k01(T, b.ini + 0.06, 0.3), 2);
    var icono = b.icono === 'check' || b.icono === 'bien' ? /*#__PURE__*/React.createElement(Signo, {
      tam: tamIcono * 0.88,
      p: pi,
      bien: true
    }) : b.icono === 'equis' || b.icono === 'mal' ? /*#__PURE__*/React.createElement(Signo, {
      tam: tamIcono * 0.88,
      p: pi,
      bien: false
    }) : b.logo ? /*#__PURE__*/React.createElement("div", {
      style: {
        transform: 'scale(' + crece.toFixed(3) + ')'
      }
    }, /*#__PURE__*/React.createElement(Logo, {
      red: b.logo,
      r: tamIcono / 2
    })) : b.emoji ? /*#__PURE__*/React.createElement("div", {
      style: {
        transform: 'scale(' + crece.toFixed(3) + ') rotate(' + M.life(T, 2.4, 5, hash(b.emoji) * 6).toFixed(2) + 'deg)'
      }
    }, /*#__PURE__*/React.createElement(Emoji, {
      n: b.emoji,
      tam: tamIcono
    })) : null;
    var tinta = negra ? BLANCO : NEGRO;
    var tenue = negra ? 'rgba(255,255,255,0.62)' : 'rgba(20,17,15,0.55)';
    var anchoTexto = (ancho || 820) - (vertical ? 60 : 160);
    var fsTitulo = b.titulo ? Math.min.apply(null, [b.tamTitulo || 84].concat(String(b.titulo).toUpperCase().split('\n').map(function (l) {
      return ajustar(l, F_IMPACTO, 400, anchoTexto, 120, 0);
    }))) : 0;
    var fsGrande = b.grande != null ? Math.min(b.tamGrande || 190, ajustar(String(b.grande), F_IMPACTO, 400, anchoTexto, 220, -0.02)) : 0;
    return /*#__PURE__*/React.createElement(Caja, {
      p: p,
      e: e,
      dy: dy,
      rot: b.rot || 0,
      z: 30
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: vertical ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: vertical ? 14 : 26,
        background: negra ? NEGRO : BLANCO,
        borderRadius: b.radio || 40,
        padding: vertical ? '22px 28px' : icono ? '24px 40px 24px 26px' : '26px 40px',
        boxSizing: 'border-box',
        boxShadow: SOMBRA_TARJETA,
        width: ancho,
        height: alto,
        maxWidth: ancho ? undefined : 820,
        minWidth: b.minimo || 0,
        textAlign: vertical ? 'center' : 'left'
      }
    }, icono, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        alignItems: vertical ? 'center' : 'flex-start'
      }
    }, b.etiqueta ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 28,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: tenue
      }
    }, b.etiqueta) : null, b.grande != null ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F_IMPACTO,
        fontSize: fsGrande,
        lineHeight: 0.92,
        letterSpacing: '-0.02em',
        color: negra ? AMARILLO : NEGRO
      }
    }, b.grande) : null, b.titulo ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F_IMPACTO,
        fontSize: fsTitulo,
        lineHeight: 0.95,
        color: tinta,
        whiteSpace: 'pre'
      }
    }, String(b.titulo).toUpperCase()) : null, b.texto ? /*#__PURE__*/React.createElement(TextoTinta, {
      txt: b.texto,
      tam: b.tam || 52,
      marcadas: b.marcadas,
      color: negra ? BLANCO : null,
      alinear: vertical ? 'center' : null,
      p: k01(T, b.ini + 0.25, 0.35)
    }) : null, b.sub ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F,
        fontWeight: 600,
        fontSize: 34,
        color: tenue,
        lineHeight: 1.15
      }
    }, b.sub) : null)));
  }

  // contador de repeticiones: la placa amarilla con el numero (cuenta sola con o.tiempos) y el nombre debajo
  function ContadorBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.25)) return null;
    var p = posicion(b.pos || [540, 245]);
    var e = junta(entra(T, b.ini, 'tapa', 0.16), sale(T, b.fin, 0.2));
    var n = 0,
      ult = -1e9;
    b.tiempos.forEach(function (t) {
      if (T >= t) {
        n++;
        ult = t;
      }
    });
    var txt = b.final != null && T >= b.cFinal ? String(b.final) : String(n + (b.desde || 0));
    if (b.final != null && T >= b.cFinal) ult = b.cFinal;
    var salto = 1 + 0.2 * Math.sin(Math.PI * k01(T, ult, 0.24));
    var w = b.ancho || 300,
      h = b.alto || 270;
    var fs = Math.min(176, ajustar(txt, F_IMPACTO, 400, w - 44, 190, -0.03));
    var en = junta(entra(T, b.ini + 0.1, 'pop', 0.28), sale(T, b.fin, 0.2));
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Caja, {
      p: p,
      e: e,
      z: 31
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: w,
        height: h,
        background: AMARILLO,
        borderRadius: 48,
        boxShadow: '0 6px 0 rgba(20,17,15,0.9), 0 18px 44px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 26,
        letterSpacing: '0.14em',
        color: 'rgba(20,17,15,0.7)',
        marginBottom: -4
      }
    }, b.etiqueta || 'REPS'), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F_IMPACTO,
        fontSize: fs,
        lineHeight: 1,
        color: NEGRO,
        letterSpacing: '-0.03em',
        transform: 'scale(' + salto.toFixed(3) + ')'
      }
    }, txt))), b.nombre ? /*#__PURE__*/React.createElement(Caja, {
      p: [p[0], p[1] + h / 2 + 46, 'c'],
      e: en,
      rot: -2,
      z: 31
    }, /*#__PURE__*/React.createElement(Pastilla, {
      txt: b.nombre,
      estilo: "negro",
      tam: 42,
      emoji: b.emoji
    })) : null);
  }

  // suscribete en el estilo P4: foto + nombre + YouTube + el boton que el cursor aprieta (SUSCRITO) y la campana
  function SuscribeteBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.25)) return null;
    var p = posicion(b.pos || [540, 1350]);
    var w = b.ancho || 980,
      h = b.alto || 210;
    if (b.tapa) {
      var ct = cajaTapa(b.tapa, b.margen == null ? 22 : b.margen);
      p = ct.p;
      w = ct.ancho;
      h = ct.alto;
    }
    var e = junta(entra(T, b.ini, b.tapa ? 'tapa' : 'pop', b.tapa ? 0.16 : 0.3), sale(T, b.fin, 0.2));
    var clic = b.clic == null ? b.ini + Math.min(0.8, (b.fin - b.ini) * 0.5) : b.clic;
    var hecho = T >= clic;
    var apriete = 1 - 0.08 * Math.sin(Math.PI * k01(T, clic - 0.06, 0.16));
    var foto = h - 44;
    // el cursor entra desde abajo a la derecha y llega al boton justo en el clic
    var kc = Easing.easeInOutCubic(k01(T, clic - 0.45, 0.42));
    var bx = w - 300,
      by = h / 2;
    var cx = lerp(w + 60, bx + 80, kc),
      cy = lerp(h + 140, by + 26, kc);
    var campana = hecho ? Math.sin((T - clic) * 34) * 18 * (1 - k01(T, clic, 0.6)) : 0;
    return /*#__PURE__*/React.createElement(Caja, {
      p: p,
      e: e,
      z: 33
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: w,
        height: h,
        background: BLANCO,
        borderRadius: h / 2,
        boxShadow: SOMBRA_TARJETA,
        display: 'flex',
        alignItems: 'center',
        padding: '0 26px 0 22px',
        boxSizing: 'border-box',
        gap: 22
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: foto,
        height: foto,
        borderRadius: '50%',
        overflow: 'hidden',
        flex: 'none',
        background: GRIS,
        border: '5px solid ' + AMARILLO,
        boxSizing: 'border-box'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: FOTO,
      alt: "",
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F_IMPACTO,
        fontSize: 50,
        color: NEGRO,
        lineHeight: 1
      }
    }, "TORVICK"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F,
        fontWeight: 700,
        fontSize: 30,
        color: 'rgba(20,17,15,0.55)',
        marginTop: 6
      }
    }, "@eltorvick")), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 'none',
        height: 92,
        borderRadius: 46,
        padding: '0 34px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        background: hecho ? '#EDEAE4' : '#FF0000',
        transform: 'scale(' + apriete.toFixed(3) + ')',
        fontFamily: F_IMPACTO,
        fontSize: 36,
        color: hecho ? NEGRO : BLANCO,
        letterSpacing: '0.01em'
      }
    }, hecho ? /*#__PURE__*/React.createElement(Signo, {
      tam: 44,
      p: k01(T, clic, 0.3),
      fondo: NEGRO,
      tinta: AMARILLO
    }) : null, /*#__PURE__*/React.createElement("span", null, hecho ? 'SUSCRITO' : 'SUSCRÍBETE')), /*#__PURE__*/React.createElement("svg", {
      width: 70,
      height: 70,
      viewBox: "-35 -35 70 70",
      style: {
        flex: 'none',
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("g", {
      transform: 'rotate(' + campana.toFixed(2) + ' 0 -24)',
      fill: hecho ? AMARILLO : 'none',
      stroke: NEGRO,
      strokeWidth: 5,
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M -18 12 C -18 -6 -16 -22 0 -24 C 16 -22 18 -6 18 12 L 24 18 L -24 18 Z"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: 24,
      r: 5,
      fill: NEGRO,
      stroke: "none"
    }))), T < clic + 0.5 ? /*#__PURE__*/React.createElement("svg", {
      width: 64,
      height: 78,
      viewBox: "0 0 32 39",
      style: {
        position: 'absolute',
        left: cx,
        top: cy,
        overflow: 'visible',
        transform: 'scale(' + (T >= clic - 0.06 && T < clic + 0.12 ? 0.86 : 1) + ')',
        opacity: 1 - k01(T, clic + 0.25, 0.25)
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 2 2 L 2 30 L 9 23 L 14 35 L 19 33 L 14 21 L 24 21 Z",
      fill: BLANCO,
      stroke: NEGRO,
      strokeWidth: 2.6,
      strokeLinejoin: "round"
    })) : null));
  }

  // lista que se arma mientras se nombra cada cosa (pastillas blancas con check)
  function ListaBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.3)) return null;
    var p = posicion(b.pos || 'arriba-izq');
    if (!b.pos || typeof b.pos === 'string') {
      p[3] = 's';
      p[1] -= 90;
    }
    var sal = sale(T, b.fin, 0.22);
    var fs = b.tam || 46;
    var izq = p[2] === 'i',
      der = p[2] === 'd';
    var items = b.items.map(function (it, i) {
      var c = b.tiempos[i];
      var e = junta(entra(T, c, 'pop', 0.28), sal);
      if (e.op <= 0.003) return null;
      var pi = k01(T, c + 0.1, 0.35);
      var dy = deriva(T, i * 1.7 + hash(it.texto), 3);
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          opacity: e.op,
          transform: 'translateY(' + dy.toFixed(2) + 'px) scale(' + e.esc.toFixed(4) + ')',
          transformOrigin: izq ? '0 50%' : der ? '100% 50%' : '50% 50%'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          background: BLANCO,
          borderRadius: 999,
          padding: b.sinSigno ? '12px 34px 14px 34px' : '10px 30px 12px 12px',
          boxShadow: SOMBRA_TARJETA
        }
      }, b.sinSigno ? null : it.emoji ? /*#__PURE__*/React.createElement(Emoji, {
        n: it.emoji,
        tam: fs * 1.45
      }) : /*#__PURE__*/React.createElement(Signo, {
        tam: fs * 1.3,
        p: pi,
        bien: !it.mal,
        fondo: it.mal ? ROJO : NEGRO,
        tinta: it.mal ? BLANCO : AMARILLO
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          position: 'relative',
          fontFamily: F,
          fontWeight: 800,
          fontSize: fs,
          letterSpacing: '-0.02em',
          color: it.mal ? 'rgba(20,17,15,0.55)' : NEGRO,
          whiteSpace: 'pre'
        }
      }, it.texto, it.mal ? /*#__PURE__*/React.createElement("span", {
        style: {
          position: 'absolute',
          left: -4,
          top: '52%',
          height: 6,
          width: (104 * clamp(pi * 1.4 - 0.3, 0, 1)).toFixed(1) + '%',
          background: ROJO,
          borderRadius: 3
        }
      }) : null)));
    });
    var et = b.titulo ? junta(entra(T, b.ini, 'sube', 0.24), sal) : null;
    return /*#__PURE__*/React.createElement(Caja, {
      p: p,
      z: 30
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: izq ? 'flex-start' : der ? 'flex-end' : 'center',
        gap: 14
      }
    }, b.titulo && et.op > 0.003 ? /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: et.op,
        transform: 'translateY(' + et.dy.toFixed(1) + 'px)',
        marginBottom: 4
      }
    }, /*#__PURE__*/React.createElement(Pastilla, {
      txt: b.titulo,
      estilo: b.estilo || 'amarillo',
      tam: 40
    })) : null, items));
  }

  // emoji 3D suelto: entra con rebote y flota
  function EmojiBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.25)) return null;
    var p = posicion(b.pos || 'der');
    var e = junta(entra(T, b.ini, 'pop', 0.34), sale(T, b.fin, 0.2));
    var giro = (b.rot == null ? hash(b.n + b.ini) * 16 - 8 : b.rot) + (1 - k01(T, b.ini, 0.3)) * -22 + M.life(T, 3.1, 4, hash(b.n) * 6);
    var dy = M.life(T, 2.7, 10, hash(b.n + 'y') * 6);
    var t = b.tam || 230;
    return /*#__PURE__*/React.createElement(Caja, {
      p: p,
      e: e,
      dy: dy,
      rot: giro,
      z: b.detras ? 8 : 32
    }, /*#__PURE__*/React.createElement(Emoji, {
      n: b.n,
      tam: t,
      estilo: {
        filter: 'drop-shadow(0 ' + (t * 0.07).toFixed(1) + 'px ' + (t * 0.08).toFixed(1) + 'px rgba(0,0,0,0.38))'
      }
    }));
  }

  // foto propia como polaroid
  function ImagenBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.25)) return null;
    var p = posicion(b.pos || [540, 640]);
    var e = junta(entra(T, b.ini, 'pop', 0.34), sale(T, b.fin, 0.2));
    var w = b.ancho || 500,
      h = b.alto || Math.round(w * 1.1);
    var giro = (b.rot == null ? -4 : b.rot) + (1 - k01(T, b.ini, 0.32)) * 10;
    var dy = deriva(T, hash(b.src) * 6, 5);
    return /*#__PURE__*/React.createElement(Caja, {
      p: p,
      e: e,
      dy: dy,
      rot: giro,
      z: 30
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: BLANCO,
        padding: '16px 16px ' + (b.pie ? 18 : 16) + 'px',
        borderRadius: 18,
        boxShadow: SOMBRA_TARJETA
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: w,
        height: h,
        borderRadius: 8,
        overflow: 'hidden',
        background: GRIS
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: b.src,
      alt: "",
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
        objectPosition: b.foco || '50% 50%'
      }
    })), b.pie ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MANO,
        fontSize: 46,
        color: NEGRO,
        textAlign: 'center',
        paddingTop: 10,
        lineHeight: 1
      }
    }, b.pie) : null));
  }

  // etiqueta: pastilla, o nota a mano (estilo 'mano'); con tachado opcional
  function EtiquetaBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.25)) return null;
    var p = posicion(b.pos || 'arriba');
    var e = junta(entra(T, b.ini, b.estilo === 'mano' ? 'sube' : 'pop', 0.26), sale(T, b.fin, 0.2));
    var dy = deriva(T, hash(b.txt) * 6, 3);
    var tach = b.tachado ? Easing.easeInOutCubic(k01(T, b.cTachado == null ? b.ini + 0.45 : b.cTachado, 0.28)) : 0;
    var rot = b.rot == null ? b.estilo === 'mano' ? -4 : -2 : b.rot;
    var cuerpo = b.estilo === 'mano' ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MANO,
        fontSize: b.tam || 64,
        color: col(b.color, BLANCO),
        textShadow: SOMBRA_TX,
        whiteSpace: 'pre',
        lineHeight: 1.05
      }
    }, b.txt) : /*#__PURE__*/React.createElement(Pastilla, {
      txt: b.txt,
      estilo: b.estilo || 'amarillo',
      tam: b.tam || 44,
      emoji: b.emoji,
      minus: b.minus,
      icono: b.icono,
      pIcono: k01(T, b.ini + 0.1, 0.4),
      fuente: b.letra === 'texto' ? F : undefined
    });
    return /*#__PURE__*/React.createElement(Caja, {
      p: p,
      e: e,
      dy: dy,
      rot: rot,
      z: 34
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        display: 'inline-block'
      }
    }, cuerpo, b.tachado ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: -10,
        top: '50%',
        height: 10,
        width: 'calc(' + (100 * tach).toFixed(1) + '% + 20px)',
        background: ROJO,
        borderRadius: 5,
        transform: 'rotate(-4deg)',
        boxShadow: '0 2px 0 rgba(20,17,15,0.7)'
      }
    }) : null));
  }

  // barra de progreso en tarjeta (DIA 12 DE 90, PROTEINA 120/180 G)
  function ProgresoBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.25)) return null;
    var p = posicion(b.pos || 'abajo');
    var e = junta(entra(T, b.ini, 'pop', 0.3), sale(T, b.fin, 0.2));
    var k = Easing.easeOutExpo(k01(T, b.ini + 0.2, b.cuenta || 1.1));
    var max = b.max || 100;
    var v = lerp(b.desde || 0, b.valor, k);
    var frac = clamp(v / max, 0, 1);
    var dy = deriva(T, hash(b.etiqueta || 'p') * 6, 4);
    var w = b.ancho || 760;
    return /*#__PURE__*/React.createElement(Caja, {
      p: p,
      e: e,
      dy: dy,
      z: 30
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: w,
        background: BLANCO,
        borderRadius: 34,
        padding: '26px 34px 30px',
        boxShadow: SOMBRA_TARJETA,
        boxSizing: 'border-box'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 28,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'rgba(20,17,15,0.6)'
      }
    }, b.etiqueta), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F_IMPACTO,
        fontSize: 56,
        color: NEGRO,
        lineHeight: 1
      }
    }, formato(v, b.dec), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 30,
        color: 'rgba(20,17,15,0.5)'
      }
    }, ' / ' + formato(max, b.dec) + (b.unidad ? ' ' + b.unidad : '')))), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 34,
        borderRadius: 17,
        background: '#EDEAE4',
        overflow: 'hidden',
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: (100 * frac).toFixed(2) + '%',
        background: col(b.color, AMARILLO),
        borderRadius: 17,
        boxShadow: 'inset 0 -5px 0 rgba(20,17,15,0.12)'
      }
    }))));
  }

  // pedir un comentario: "comenta" + la palabra grande + la caja de texto que se escribe sola
  function CtaBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.3)) return null;
    var y = b.y == null ? 400 : b.y;
    var palabra = String(b.palabra).toUpperCase();
    // o.pregunta: la pregunta en grande (sin comillas, '\n' para dos lineas) y la caja escribe o.respuesta
    var lineas = b.pregunta ? palabra.split('\n') : ['“' + palabra + '”'];
    var fs = Math.min(b.pregunta ? 124 : 150, Math.min.apply(null, lineas.map(function (l) {
      return ajustar(l, F_IMPACTO, 400, 940, 150, -0.02);
    })));
    var altoG = fs * 0.86 * lineas.length;
    var escribe = b.pregunta ? String(b.respuesta || '') : palabra;
    var e1 = junta(entra(T, b.ini, 'sube', 0.24), sale(T, b.fin, 0.2));
    var e2 = junta(entra(T, b.ini + 0.12, 'enfoque', 0.3), sale(T, b.fin, 0.22));
    var e3 = junta(entra(T, b.ini + 0.3, 'pop', 0.3), sale(T, b.fin, 0.2));
    var cEsc = b.ini + 0.6;
    var n = Math.floor(clamp((T - cEsc) / 0.07, 0, escribe.length));
    var cursor = Math.floor(T * 2.4) % 2 === 0;
    var dy = deriva(T, 2.2, 3);
    var enviado = escribe.length > 0 && T >= cEsc + escribe.length * 0.07 + 0.35;
    var pb = escribe.length ? k01(T, cEsc + escribe.length * 0.07 + 0.35, 0.25) : 0;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Caja, {
      p: [540, y - altoG * 0.5 - 40, 'c'],
      e: e1,
      dy: dy,
      z: 34
    }, /*#__PURE__*/React.createElement(TextoChico, {
      txt: b.texto || 'comenta',
      tam: 64,
      fuente: F_MANO
    })), /*#__PURE__*/React.createElement(Caja, {
      p: [540, y, 'c'],
      e: e2,
      dy: dy,
      z: 34
    }, lineas.map(function (l, i) {
      return /*#__PURE__*/React.createElement(LineaGigante, {
        key: i,
        fs: fs,
        color: AMARILLO
      }, l);
    })), /*#__PURE__*/React.createElement(Caja, {
      p: [540, y + altoG * 0.5 + 90, 'c'],
      e: e3,
      dy: dy,
      z: 34
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 820,
        height: 112,
        background: BLANCO,
        borderRadius: 56,
        boxShadow: SOMBRA_TARJETA,
        display: 'flex',
        alignItems: 'center',
        padding: '0 18px 0 22px',
        boxSizing: 'border-box',
        gap: 20
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 70,
        height: 70,
        borderRadius: 35,
        background: AMARILLO,
        flex: 'none'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        fontFamily: F,
        fontWeight: 800,
        fontSize: 46,
        color: NEGRO,
        letterSpacing: '0.01em',
        whiteSpace: 'pre',
        overflow: 'hidden'
      }
    }, escribe.length ? escribe.slice(0, n) : /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'rgba(20,17,15,0.38)',
        fontWeight: 700
      }
    }, b.vacio || 'Añade un comentario…'), escribe.length ? /*#__PURE__*/React.createElement("span", {
      style: {
        opacity: cursor && !enviado ? 1 : 0,
        color: NEGRO
      }
    }, "|") : null), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 78,
        height: 78,
        borderRadius: 39,
        background: NEGRO,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: 'scale(' + (1 + 0.18 * Math.sin(Math.PI * pb)).toFixed(3) + ')'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: 40,
      height: 40,
      viewBox: "0 0 40 40"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 20 31 L 20 10 M 11 18 L 20 9 L 29 18",
      fill: "none",
      stroke: AMARILLO,
      strokeWidth: 5.5,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))))));
  }

  /* =========================================================
     CAPITULOS (marco) y COMPARAR (antes / ahora)
     ========================================================= */

  // fondo amarillo con puntos que derivan
  function FondoPuntos(props) {
    var T = props.T,
      op = props.op;
    if (op <= 0.001) return null;
    var paso = 46,
      mov = T * 14 % paso;
    var fondo = props.oscuro ? NEGRO : AMARILLO;
    var punto = props.oscuro ? 'rgba(255,212,0,0.22)' : 'rgba(20,17,15,0.16)';
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: ANCHO,
        height: ALTO,
        background: fondo,
        opacity: op,
        overflow: 'hidden',
        zIndex: props.z || 0
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: ANCHO + paso,
      height: ALTO + paso,
      style: {
        position: 'absolute',
        left: -mov,
        top: -mov
      }
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("pattern", {
      id: 'cambio-puntos-' + (props.oscuro ? 'n' : 'a'),
      width: paso,
      height: paso,
      patternUnits: "userSpaceOnUse"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: paso / 2,
      cy: paso / 2,
      r: 4.2,
      fill: punto
    }))), /*#__PURE__*/React.createElement("rect", {
      width: ANCHO + paso,
      height: ALTO + paso,
      fill: 'url(#cambio-puntos-' + (props.oscuro ? 'n' : 'a') + ')'
    })));
  }

  // titulo del capitulo arriba del marco (linea a mano + titulo grande) y el #n pegado en la esquina del marco
  function CapituloTitulo(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, T_MARCO)) return null;
    var sal = sale(T, b.fin - T_MARCO * 0.5, 0.2);
    var tinta = b.oscuro ? BLANCO : NEGRO;
    var lineas = String(b.titulo || '').toUpperCase().split('\n');
    var fsT = b.tamTitulo || Math.min(124, Math.min.apply(null, lineas.map(function (l) {
      return ajustar(l, F_IMPACTO, 400, 940, 130, -0.02);
    })));
    var e1 = junta(entra(T, b.ini + 0.18, 'pop', 0.3), sal);
    var e2 = junta(entra(T, b.ini - 0.02, 'enfoque', 0.3), sal);
    var e3 = junta(entra(T, b.ini + 0.1, 'sube', 0.26), sal);
    var dy = deriva(T, hash(b.titulo) * 4, 3);
    var altoT = fsT * 0.92 * lineas.length;
    var yT = MARCO.y - 44 - altoT / 2;
    return /*#__PURE__*/React.createElement(React.Fragment, null, b.sub ? /*#__PURE__*/React.createElement(Caja, {
      p: [540, yT - altoT / 2 - 46, 'c'],
      e: e3,
      dy: dy,
      rot: -2,
      z: 20
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MANO,
        fontSize: 54,
        color: tinta,
        whiteSpace: 'pre',
        lineHeight: 1
      }
    }, b.sub)) : null, /*#__PURE__*/React.createElement(Caja, {
      p: [540, yT, 'c'],
      e: e2,
      dy: dy,
      z: 20
    }, lineas.map(function (l, i) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          fontFamily: F_IMPACTO,
          fontSize: fsT,
          lineHeight: 0.92,
          color: tinta,
          letterSpacing: '-0.02em',
          whiteSpace: 'pre',
          textAlign: 'center'
        }
      }, l);
    })), b.n != null ? /*#__PURE__*/React.createElement(Caja, {
      p: [MARCO.x + 30, MARCO.y + 6, 'c'],
      e: e1,
      rot: -8,
      z: 22
    }, /*#__PURE__*/React.createElement(Pastilla, {
      txt: '#' + b.n,
      estilo: b.oscuro ? 'amarillo' : 'negro',
      tam: 64
    })) : null);
  }

  // pantalla completa: dos fotos lado a lado (ANTES / AHORA) sobre amarillo
  function CompararBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.3)) return null;
    var op = Easing.easeOutCubic(k01(T, b.ini - 0.15, 0.25)) * (1 - Easing.easeInCubic(k01(T, b.fin, 0.25)));
    var etq = b.etiquetas || ['ANTES', 'AHORA'];
    var fotos = [b.antes, b.ahora];
    var w = 452,
      h = 680;
    var flecha = Easing.easeInOutCubic(k01(T, b.ini + 0.45, 0.35));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: ANCHO,
        height: ALTO,
        zIndex: 36,
        opacity: op
      }
    }, /*#__PURE__*/React.createElement(FondoPuntos, {
      T: T,
      op: 1,
      oscuro: b.oscuro
    }), b.titulo ? /*#__PURE__*/React.createElement(Caja, {
      p: [540, 420, 'c'],
      e: entra(T, b.ini, 'enfoque', 0.3),
      z: 2
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_IMPACTO,
        fontSize: b.tamTitulo || 110,
        lineHeight: 0.92,
        color: b.oscuro ? BLANCO : NEGRO,
        textAlign: 'center',
        whiteSpace: 'pre'
      }
    }, String(b.titulo).toUpperCase())) : null, fotos.map(function (src, i) {
      var c = b.ini + 0.1 + i * 0.22;
      var e = entra(T, c, 'pop', 0.34);
      var x = i === 0 ? 290 : 790,
        rot = i === 0 ? -3.5 : 3.5;
      var dy = deriva(T, i * 2.1, 5);
      return /*#__PURE__*/React.createElement(Caja, {
        key: i,
        p: [x, 1010, 'c'],
        e: e,
        dy: dy,
        rot: rot + (1 - k01(T, c, 0.3)) * (i ? 12 : -12),
        z: 3
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'relative',
          background: BLANCO,
          padding: 14,
          borderRadius: 22,
          boxShadow: SOMBRA_TARJETA
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: w,
          height: h,
          borderRadius: 12,
          overflow: 'hidden',
          background: GRIS
        }
      }, src ? /*#__PURE__*/React.createElement("img", {
        src: src,
        alt: "",
        style: {
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block'
        }
      }) : null), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: '50%',
          top: -34,
          transform: 'translateX(-50%) rotate(' + -rot + 'deg)'
        }
      }, /*#__PURE__*/React.createElement(Pastilla, {
        txt: etq[i],
        estilo: i === 0 ? 'blanco' : 'negro',
        tam: 48
      }))));
    }), /*#__PURE__*/React.createElement("svg", {
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        zIndex: 4
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 470 1430 C 520 1500, 580 1500, 628 1440",
      fill: "none",
      stroke: b.oscuro ? BLANCO : NEGRO,
      strokeWidth: 12,
      strokeLinecap: "round",
      strokeDasharray: 260,
      strokeDashoffset: 260 * (1 - flecha)
    }), flecha > 0.95 ? /*#__PURE__*/React.createElement("path", {
      d: "M 600 1430 L 630 1438 L 626 1468",
      fill: "none",
      stroke: b.oscuro ? BLANCO : NEGRO,
      strokeWidth: 12,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }) : null));
  }

  /* =========================================================
     SERIE y FIRMA
     ========================================================= */

  // sello chico de la serie arriba a la izquierda: DIA 12 · CAMBIO FISICO
  function Sello(props) {
    var T = props.T,
      def = props.def,
      s = def.serie;
    if (!s || s.sello === false) return null;
    var ini = s.selloDesde != null ? s.selloDesde : def.finApertura;
    var fin = def.iniFirma;
    if (T < ini - 0.05 || T > fin + 0.3) return null;
    var e = junta(entra(T, ini, 'sube', 0.3), sale(T, fin, 0.25));
    var tapa = 0;
    def.tapanSello.forEach(function (r) {
      tapa = Math.max(tapa, Math.min(k01(T, r[0] - 0.22, 0.2), 1 - k01(T, r[1] + 0.05, 0.25)));
    });
    e.op *= 1 - tapa;
    e.dy -= 14 * tapa;
    return /*#__PURE__*/React.createElement(Caja, {
      p: [56, 268, 'i'],
      e: e,
      z: 38
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 14,
        background: 'rgba(20,17,15,0.86)',
        borderRadius: 999,
        padding: '10px 26px 11px 14px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.25)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: AMARILLO,
        color: NEGRO,
        fontFamily: F_IMPACTO,
        fontSize: 30,
        lineHeight: 1,
        borderRadius: 999,
        padding: '7px 16px 8px'
      }
    }, 'DÍA ' + s.dia), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F,
        fontWeight: 800,
        fontSize: 28,
        color: BLANCO,
        letterSpacing: '0.08em'
      }
    }, String(s.nombre || 'CAMBIO FÍSICO').toUpperCase())));
  }

  // logos limpios en discos blancos (como el cierre de los shorts)
  function Logo(props) {
    var r = props.r || 40;
    var red = props.red;
    return /*#__PURE__*/React.createElement("svg", {
      width: 2 * r,
      height: 2 * r,
      viewBox: "-50 -50 100 100",
      style: {
        display: 'block'
      }
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: "cambio-ig",
      x1: "0",
      y1: "1",
      x2: "1",
      y2: "0"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0",
      stopColor: "#FEDA75"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "0.35",
      stopColor: "#FA7E1E"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "0.65",
      stopColor: "#D62976"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "1",
      stopColor: "#962FBF"
    }))), /*#__PURE__*/React.createElement("circle", {
      r: 50,
      fill: BLANCO
    }), red === 'youtube' ? /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: -27,
      y: -19,
      width: 54,
      height: 38,
      rx: 11,
      fill: "#FF0000"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M-7 -10 L11 0 L-7 10 Z",
      fill: BLANCO,
      stroke: BLANCO,
      strokeWidth: 2,
      strokeLinejoin: "round"
    })) : red === 'instagram' ? /*#__PURE__*/React.createElement("g", {
      fill: "none",
      stroke: "url(#cambio-ig)",
      strokeLinecap: "round"
    }, /*#__PURE__*/React.createElement("rect", {
      x: -23,
      y: -23,
      width: 46,
      height: 46,
      rx: 14,
      strokeWidth: 6
    }), /*#__PURE__*/React.createElement("circle", {
      r: 10.5,
      strokeWidth: 6
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 12.5,
      cy: -12.5,
      r: 2.6,
      fill: "#D62976",
      stroke: "none"
    })) : /*#__PURE__*/React.createElement("g", null, [[-2.5, -2, '#25F4EE'], [2.5, 2, '#FE2C55'], [0, 0, NEGRO]].map(function (n, i) {
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        transform: 'translate(' + n[0] + ' ' + n[1] + ')',
        fill: "none",
        stroke: n[2],
        strokeWidth: 7.5,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M3 -22 V9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 -22 C5 -13 11 -9 18 -9"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: -6,
        cy: 10,
        r: 8.5
      }));
    })));
  }

  // al final de todos los videos: las redes con @eltorvick y el "sigueme"
  function Firma(props) {
    var T = props.T,
      def = props.def,
      f = def.firma;
    if (!f) return null;
    var ini = def.iniFirma;
    if (T < ini - 0.05) return null;
    if (f.estilo === 'grande' && f.sigueme != null) return /*#__PURE__*/React.createElement(FirmaHablada, {
      T: T,
      f: f,
      ini: ini
    });
    if (f.estilo === 'grande') return /*#__PURE__*/React.createElement(FirmaGrande, {
      T: T,
      f: f,
      ini: ini
    });
    var y = f.y == null ? 330 : f.y;
    var e = entra(T, ini, 'pop', 0.3);
    var e2 = entra(T, ini + 0.35, 'pop', 0.3);
    var dy = deriva(T, 1.3, 3);
    var redes = ['youtube', 'instagram', 'tiktok'];
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Caja, {
      p: [540, y, 'c'],
      e: e,
      dy: dy,
      z: 45
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 14,
        background: NEGRO,
        borderRadius: 999,
        padding: '14px 36px 14px 16px',
        boxShadow: '0 12px 36px rgba(0,0,0,0.35)'
      }
    }, redes.map(function (r, i) {
      var si = back(k01(T, ini + 0.12 + i * 0.07, 0.26), 2) * (1 + 0.14 * Math.max(0, Math.sin(Math.PI * k01(T, ini + 1.1 + i * 0.1, 0.3))));
      return /*#__PURE__*/React.createElement("div", {
        key: r,
        style: {
          transform: 'scale(' + Math.max(0, si).toFixed(3) + ') translateY(' + M.life(T, 1.8, 2.5, i * 1.4).toFixed(2) + 'px)'
        }
      }, /*#__PURE__*/React.createElement(Logo, {
        red: r,
        r: 40
      }));
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F,
        fontWeight: 800,
        fontSize: 52,
        color: BLANCO,
        marginLeft: 10,
        letterSpacing: '-0.01em'
      }
    }, "@eltorvick"))), /*#__PURE__*/React.createElement(Caja, {
      p: [540, y + 118, 'c'],
      e: e2,
      dy: dy,
      rot: -2,
      z: 45
    }, /*#__PURE__*/React.createElement(Pastilla, {
      txt: f.texto || 'SÍGUEME PARA MÁS',
      estilo: "amarillo",
      tam: 50
    })));
  }

  // cierre grande (P5): la pregunta a mano, SIGUEME gigante, los tres logos que saltan uno tras
  // otro, @eltorvick y la pastilla; la camara se oscurece y se desenfoca debajo (preparar)
  function FirmaGrande(props) {
    var T = props.T,
      f = props.f,
      ini = props.ini;
    var y = f.y == null ? 780 : f.y;
    var dy = deriva(T, 1.3, 3);
    var redes = ['youtube', 'instagram', 'tiktok'];
    return /*#__PURE__*/React.createElement(React.Fragment, null, f.arriba !== false ? /*#__PURE__*/React.createElement(Caja, {
      p: [540, y - 268, 'c'],
      e: entra(T, ini, 'sube', 0.28),
      dy: dy,
      rot: -3,
      z: 45
    }, /*#__PURE__*/React.createElement(TextoChico, {
      txt: f.arriba || '¿quieres ver más videos así?',
      tam: 64,
      fuente: F_MANO
    })) : null, /*#__PURE__*/React.createElement(Caja, {
      p: [540, y - 128, 'c'],
      e: entra(T, ini + 0.12, 'enfoque', 0.3),
      dy: dy,
      z: 45
    }, /*#__PURE__*/React.createElement(LineaGigante, {
      fs: f.tam || 196,
      color: AMARILLO
    }, f.grande || 'SÍGUEME')), /*#__PURE__*/React.createElement(Caja, {
      p: [540, y + 62, 'c'],
      dy: dy,
      z: 45
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 36
      }
    }, redes.map(function (r, i) {
      var c = ini + 0.3 + i * 0.1;
      var si = back(k01(T, c, 0.32), 2.2);
      var latido = 1 + 0.1 * Math.max(0, Math.sin(Math.PI * k01(T, ini + 1.35 + i * 0.12, 0.32)));
      var giro = (1 - k01(T, c, 0.32)) * (i - 1) * 24;
      return /*#__PURE__*/React.createElement("div", {
        key: r,
        style: {
          opacity: clamp(k01(T, c, 0.1), 0, 1),
          transform: 'translateY(' + M.life(T, 1.9, 5, i * 1.3).toFixed(2) + 'px) rotate(' + giro.toFixed(1) + 'deg) scale(' + Math.max(0, si * latido).toFixed(3) + ')',
          filter: 'drop-shadow(0 10px 22px rgba(0,0,0,0.35))'
        }
      }, /*#__PURE__*/React.createElement(Logo, {
        red: r,
        r: 80
      }));
    }))), /*#__PURE__*/React.createElement(Caja, {
      p: [540, y + 222, 'c'],
      e: entra(T, ini + 0.62, 'sube', 0.3),
      dy: dy,
      z: 45
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: 94,
        color: BLANCO,
        letterSpacing: '-0.02em',
        textShadow: SOMBRA_TX,
        whiteSpace: 'pre'
      }
    }, "@eltorvick")), /*#__PURE__*/React.createElement(Caja, {
      p: [540, y + 340, 'c'],
      e: entra(T, ini + 0.82, 'pop', 0.3),
      dy: dy,
      rot: -2,
      z: 45
    }, /*#__PURE__*/React.createElement(Pastilla, {
      txt: f.texto || 'para más contenido así',
      estilo: "amarillo",
      tam: 50
    })));
  }

  // segundos en que salta cada red del cierre dicho: f.redes, o repartidas en la pregunta (de ini a sigueme)
  function tiemposRedes(f, ini) {
    if (f.redes && f.redes.length === 3) return f.redes;
    var paso = clamp((f.sigueme - ini - 0.5) / 2, 0.12, 0.7);
    return [0, 1, 2].map(function (i) {
      return ini + 0.25 + i * paso;
    });
  }

  // cierre grande DICHO por el autor (firma: { estilo: 'grande', ini, sigueme }): mientras pregunta
  // «¿quieres ver más videos…?» arriba se arma la pastilla negra (@eltorvick y las tres redes, que entran
  // una tras otra y la van agrandando); en «sígueme», SÍGUEME gigante abajo y la pastilla con lo que sigue
  // diciendo. La camara queda nitida (es el que habla) y se acerca despacio (preparar).
  function FirmaHablada(props) {
    var T = props.T,
      f = props.f,
      ini = props.ini;
    var sig = f.sigueme;
    var redes = ['youtube', 'instagram', 'tiktok'];
    var tr = tiemposRedes(f, ini);
    var yA = f.yArriba == null ? 318 : f.yArriba;
    var y = f.y == null ? 1010 : f.y;
    var dy = deriva(T, 1.3, 3);
    var r = 54;
    var k0 = Easing.easeOutCubic(k01(T, tr[0], 0.24));
    var fsS = f.tam || ajustar(f.grande || 'SÍGUEME', F_IMPACTO, 400, 780, 190, -0.02);
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Caja, {
      p: [540, yA, 'c'],
      e: entra(T, ini, 'pop', 0.3),
      dy: dy,
      z: 45
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        background: NEGRO,
        borderRadius: 999,
        padding: '14px 42px 14px ' + lerp(42, 16, k0).toFixed(1) + 'px',
        boxShadow: '0 12px 36px rgba(0,0,0,0.35)'
      }
    }, redes.map(function (rd, i) {
      var c = tr[i];
      // el hueco se abre y el logo salta adentro: la pastilla crece con cada red
      var hueco = Easing.easeOutCubic(k01(T, c, 0.24));
      var si = back(k01(T, c, 0.32), 2.2);
      var latido = 1 + 0.16 * Math.max(0, Math.sin(Math.PI * k01(T, sig + 0.12 + i * 0.09, 0.3)));
      var giro = (1 - k01(T, c, 0.32)) * -28;
      return /*#__PURE__*/React.createElement("div", {
        key: rd,
        style: {
          width: ((2 * r + 14) * hueco).toFixed(1) + 'px',
          height: 2 * r,
          flex: 'none'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 2 * r,
          opacity: clamp(k01(T, c, 0.1), 0, 1),
          transformOrigin: '50% 50%',
          transform: 'translateY(' + M.life(T, 1.9, 2.5, i * 1.3).toFixed(2) + 'px) rotate(' + giro.toFixed(1) + 'deg) scale(' + Math.max(0, si * latido).toFixed(3) + ')'
        }
      }, /*#__PURE__*/React.createElement(Logo, {
        red: rd,
        r: r
      })));
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: F,
        fontWeight: 900,
        fontSize: f.tamArroba || 66,
        color: BLANCO,
        letterSpacing: '-0.02em',
        marginLeft: 6,
        whiteSpace: 'pre'
      }
    }, "@eltorvick"))), /*#__PURE__*/React.createElement(Caja, {
      p: [540, y, 'c'],
      e: entra(T, sig, 'enfoque', 0.3),
      dy: dy,
      esc: 1 + 0.03 * k01(T, sig, 3),
      z: 45
    }, /*#__PURE__*/React.createElement(LineaGigante, {
      fs: fsS,
      color: AMARILLO
    }, f.grande || 'SÍGUEME')), /*#__PURE__*/React.createElement(Caja, {
      p: [540, f.yTexto == null ? y + fsS * 0.43 + 76 : f.yTexto, 'c'],
      e: entra(T, f.cTexto == null ? sig + 0.38 : f.cTexto, 'pop', 0.3),
      dy: dy,
      rot: -2,
      z: 45
    }, /*#__PURE__*/React.createElement(Pastilla, {
      txt: f.texto || 'para más contenido',
      estilo: "blanco",
      tam: 54,
      fuente: F,
      minus: true
    })));
  }
  function Flash(props) {
    if (props.ex.flash <= 0.001) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: ANCHO,
        height: ALTO,
        background: BLANCO,
        opacity: 0.85 * props.ex.flash,
        zIndex: 60
      }
    });
  }

  /* =========================================================
     REVIEWS (P5): rotulos pegados a los objetos, tabla nutricional,
     barras de comparacion y el sello del veredicto (p5/estilo.md)
     ========================================================= */

  // sombra de los rotulos sobre los objetos: borde oscuro fino + sombra blanda (como las referencias)
  var SOMBRA_ROTULO = '0 0 2px rgba(20,17,15,0.6), 0 2px 3px rgba(20,17,15,0.45), 0 6px 22px rgba(0,0,0,0.38)';

  // caja del objeto seguido (herramientas/seguir.py) en T, en px del lienzo; vis 0..1 (perdido o fuera de cuadro = 0).
  // Antes y despues del tramo seguido se queda en la primera / ultima posicion.
  var avisados = {};
  function cajaSeguida(def, nombre, T) {
    var s = ((global.SEGUIMIENTOS || {})[def.id] || {})[nombre];
    if (!s) {
      if (global.console && !avisados[nombre]) {
        avisados[nombre] = 1;
        console.warn('no hay seguimiento:', nombre, '(herramientas/seguir.py)');
      }
      return null;
    }
    var n = s.cajas.length;
    var f = clamp((T - s.ini) * s.fps, 0, n - 1);
    var i = Math.floor(f),
      j = Math.min(n - 1, i + 1),
      u = f - i;
    var a = s.cajas[i],
      b = s.cajas[j];
    var vis = 0;
    for (var k = -4; k <= 4; k++) {
      var q = s.cajas[clamp(i + k, 0, n - 1)];
      vis += q[4] == null ? 1 : q[4];
    }
    return {
      cx: lerp(a[0], b[0], u) * ANCHO,
      cy: lerp(a[1], b[1], u) * ALTO,
      w: lerp(a[2], b[2], u) * ANCHO,
      h: lerp(a[3], b[3], u) * ALTO,
      vis: vis / 9
    };
  }

  // letras que entran una tras otra (suben y aparecen)
  function Cascada(props) {
    var T = props.T,
      c = props.c,
      paso = props.paso || 0.022;
    return Array.from(String(props.txt)).map(function (ch, i) {
      var p = Easing.easeOutCubic(k01(T, c + i * paso, 0.24));
      return /*#__PURE__*/React.createElement("span", {
        key: i,
        style: {
          display: 'inline-block',
          whiteSpace: 'pre',
          opacity: clamp(p * 1.7, 0, 1),
          transform: 'translateY(' + ((1 - p) * 0.32).toFixed(3) + 'em)'
        }
      }, ch);
    });
  }

  // ROTULO: el nombre de la cosa justo encima de la cosa (texto blanco limpio, sin caja).
  // Va dentro de la camara: sigue al zoom y, con o.sigue, al objeto que se mueve.
  function RotuloBeat(props) {
    var T = props.T,
      b = props.b,
      R = props.R;
    if (!vivo(T, b, 0.25)) return null;
    var kx = R.w / ANCHO,
      ky = R.h / ALTO;
    var fs = b.tam || 78;
    var ancho = medir(b.txt, '800 ' + fs + 'px ' + F) * 1.04 + (b.estilo === 'pastilla' ? fs * 0.9 : 0);
    var x,
      y,
      ancla = 'c',
      vis = 1;
    if (b.sigue) {
      var c = cajaSeguida(props.def, b.sigue, T);
      if (!c) return null;
      vis = clamp((c.vis - 0.25) / 0.5, 0, 1);
      var sep = b.sep == null ? 16 : b.sep;
      var lado = b.lado || 'arriba';
      x = c.cx;
      y = c.cy;
      if (lado === 'arriba') y = c.cy - c.h / 2 - sep - fs * 0.5;else if (lado === 'abajo') y = c.cy + c.h / 2 + sep + fs * 0.5;else if (lado === 'izq') {
        x = c.cx - c.w / 2 - sep;
        ancla = 'd';
      } else if (lado === 'der') {
        x = c.cx + c.w / 2 + sep;
        ancla = 'i';
      }
      x += b.dx || 0;
      y += b.dy || 0;
    } else {
      var en = b.en || [540, 760];
      x = en[0];
      y = en[1];
    }
    // que no se salga por los costados
    if (ancla === 'c') x = clamp(x, 34 + ancho / 2, ANCHO - 34 - ancho / 2);else if (ancla === 'd') x = Math.max(x, 34 + ancho);else x = Math.min(x, ANCHO - 34 - ancho);
    var ent = Easing.easeOutCubic(k01(T, b.ini, 0.3));
    var e = junta({
      p: ent,
      op: clamp(ent * 3, 0, 1) * vis,
      esc: 0.9 + 0.1 * back(k01(T, b.ini, 0.32), 1.8),
      blur: 0,
      dy: 0
    }, sale(T, b.fin, 0.2));
    var cuerpo = b.estilo === 'pastilla' ? /*#__PURE__*/React.createElement(Pastilla, {
      txt: b.txt,
      estilo: b.color === 'negro' ? 'negro' : 'blanco',
      tam: fs * 0.7,
      minus: true,
      fuente: F
    }) : /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 800,
        fontSize: fs,
        letterSpacing: '-0.025em',
        lineHeight: 1,
        color: col(b.color, BLANCO),
        textShadow: SOMBRA_ROTULO,
        whiteSpace: 'pre'
      }
    }, /*#__PURE__*/React.createElement(Cascada, {
      T: T,
      c: b.ini,
      txt: b.txt
    }));
    return /*#__PURE__*/React.createElement(Caja, {
      p: [x * kx, y * ky, ancla],
      e: e,
      esc: kx,
      dy: deriva(T, hash(b.txt) * 6, 2) * ky,
      z: 2
    }, cuerpo);
  }

  // entrada y salida de una tarjeta grande: desde abajo (por defecto) o desde la derecha; sale hacia abajo o a la izquierda
  function movTarjeta(T, b) {
    var ke = Easing.easeOutExpo(k01(T, b.ini, 0.5));
    var ks = Easing.easeInCubic(k01(T, b.fin, 0.34));
    var dx = 0,
      dy = 0,
      esc = 1,
      rot = 0,
      op = clamp(k01(T, b.ini - 0.02, 0.16), 0, 1);
    if (b.entra === 'derecha') {
      dx += (1 - ke) * 1000;
      rot += (1 - ke) * 5;
    } else {
      dy += (1 - ke) * 170;
      esc *= 0.93 + 0.07 * back(k01(T, b.ini, 0.45), 1.4);
    }
    if (b.sale === 'izquierda') {
      dx -= ks * 1050;
      rot -= ks * 5;
    } else {
      dy += ks * 70;
      op *= 1 - ks;
      esc *= 1 - 0.04 * ks;
    }
    return {
      e: {
        p: ke,
        op: op,
        esc: esc,
        blur: 0,
        dy: dy + deriva(T, hash(b.titulo) * 5, 3)
      },
      dx: dx,
      rot: rot
    };
  }

  // TABLA: informacion nutricional (o cualquier lista de valores). La tarjeta llega con las filas
  // apagadas; cada fila se enciende, cuenta su numero y se resalta cuando se dice.
  function TablaBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.4)) return null;
    var p = posicion(b.pos || [540, 760]);
    var W = b.ancho || 930;
    var mv = movTarjeta(T, b);
    var raya = Easing.easeInOutCubic(k01(T, b.ini + 0.12, 0.45));
    var tiempos = b.tiempos;
    var fsTit = Math.min(b.tamTitulo || 104, ajustar(String(b.titulo || '').toUpperCase(), F_IMPACTO, 400, W - 110, 110, -0.02));
    var filas = b.filas.map(function (f, i) {
      var c = tiempos[i];
      var sig = i + 1 < tiempos.length ? tiempos[i + 1] : b.fin;
      var on = k01(T, c, 0.2);
      var cuenta = Easing.easeOutExpo(k01(T, c + 0.03, 0.75));
      var hi = Easing.easeOutCubic(k01(T, c, 0.3)) * (1 - Easing.easeInOutCubic(k01(T, sig - 0.04, 0.3)));
      var alto = f.grande ? 116 : f.sub ? 84 : 96;
      var fsN = f.grande ? 60 : f.sub ? 46 : 54;
      var fsV = f.grande ? 72 : f.sub ? 50 : 60;
      var salto = 1 + 0.06 * Math.sin(Math.PI * k01(T, c, 0.3));
      var valor = T < c ? '—' : formato(f.valor * cuenta, f.dec || 0);
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          position: 'relative',
          height: alto,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingLeft: f.sub ? 48 : 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: -22,
          right: -22,
          top: 7,
          bottom: 7,
          borderRadius: 18,
          background: AMARILLO,
          opacity: hi,
          transformOrigin: '0 50%',
          transform: 'scaleX(' + Easing.easeOutExpo(k01(T, c, 0.32)).toFixed(3) + ')'
        }
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          position: 'relative',
          fontFamily: F,
          fontWeight: f.sub ? 700 : 800,
          fontSize: fsN,
          letterSpacing: '-0.02em',
          color: NEGRO,
          opacity: 0.28 + 0.72 * on,
          whiteSpace: 'pre'
        }
      }, f.sub ? /*#__PURE__*/React.createElement("span", {
        style: {
          color: 'rgba(20,17,15,0.45)'
        }
      }, '↳ ') : null, f.nombre), /*#__PURE__*/React.createElement("span", {
        style: {
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'baseline',
          gap: 8,
          transform: 'scale(' + salto.toFixed(3) + ')',
          transformOrigin: '100% 50%',
          opacity: 0.28 + 0.72 * on
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: F_IMPACTO,
          fontSize: fsV,
          color: NEGRO,
          letterSpacing: '-0.02em',
          lineHeight: 1
        }
      }, valor), f.unidad ? /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: F,
          fontWeight: 800,
          fontSize: fsV * 0.62,
          color: 'rgba(20,17,15,0.6)'
        }
      }, f.unidad) : null), i < b.filas.length - 1 && !(b.filas[i + 1] || {}).sub ? /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 3,
          background: '#DDD8CF',
          transformOrigin: '0 50%',
          transform: 'scaleX(' + raya.toFixed(3) + ')'
        }
      }) : null);
    });
    return /*#__PURE__*/React.createElement(Caja, {
      p: p,
      e: mv.e,
      dx: mv.dx,
      rot: mv.rot,
      z: 30
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: W,
        background: BLANCO,
        borderRadius: 46,
        padding: '40px 54px 30px',
        boxSizing: 'border-box',
        boxShadow: SOMBRA_TARJETA
      }
    }, b.encabezado !== false ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 30,
        letterSpacing: '0.12em',
        color: 'rgba(20,17,15,0.5)',
        textTransform: 'uppercase'
      }
    }, b.encabezado || 'Información nutricional') : null, b.titulo ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_IMPACTO,
        fontSize: fsTit,
        lineHeight: 0.95,
        letterSpacing: '-0.02em',
        color: NEGRO,
        marginTop: 6
      }
    }, String(b.titulo).toUpperCase()) : null, b.sub ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 700,
        fontSize: 36,
        color: 'rgba(20,17,15,0.55)',
        marginTop: 8
      }
    }, b.sub) : null, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 16,
        background: NEGRO,
        borderRadius: 3,
        margin: '20px 0 6px',
        transformOrigin: '0 50%',
        transform: 'scaleX(' + raya.toFixed(3) + ')'
      }
    }), filas, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 16,
        background: NEGRO,
        borderRadius: 3,
        margin: '6px 0 0',
        transformOrigin: '0 50%',
        transform: 'scaleX(' + raya.toFixed(3) + ')'
      }
    }), b.pie ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 25,
        color: 'rgba(20,17,15,0.5)',
        marginTop: 16,
        letterSpacing: '0.02em'
      }
    }, b.pie) : null));
  }

  // BARRAS: comparar como se reparte algo (las grasas del aguacate contra las del aceite de oliva)
  function BarrasBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.4)) return null;
    var p = posicion(b.pos || [540, 740]);
    var W = b.ancho || 920,
      anchoBarra = W - 104;
    var mv = movTarjeta(T, b);
    var compacta = !!b.compacta;
    var unidad = b.unidad == null ? ' %' : b.unidad;
    var colores = (b.colores || ['amarillo', 'gris', 'negro']).map(function (c) {
      return col(c);
    });
    var tintas = colores.map(function (c) {
      return c === NEGRO ? BLANCO : NEGRO;
    });
    var filas = b.filas.map(function (f, i) {
      var c = b.tiempos[i];
      var on = Easing.easeOutCubic(k01(T, c, 0.25));
      var total = f.partes.reduce(function (s, v) {
        return s + v;
      }, 0);
      var x = 0;
      var segs = f.partes.map(function (v, k) {
        var crece = Easing.easeOutExpo(k01(T, c + 0.1 + k * 0.16, 0.6));
        var w = anchoBarra * v / total;
        var el = /*#__PURE__*/React.createElement("div", {
          key: k,
          style: {
            position: 'absolute',
            left: x,
            top: 0,
            height: '100%',
            width: w * crece,
            background: colores[k],
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
          }
        }, w > (compacta ? 70 : 100) && (!b.soloPrimera || k === 0) ? /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: F_IMPACTO,
            fontSize: compacta ? 30 : k === 0 ? 44 : 30,
            color: tintas[k],
            whiteSpace: 'pre',
            opacity: clamp((crece - 0.6) / 0.4, 0, 1)
          }
        }, Math.round(v * Easing.easeOutExpo(k01(T, c + 0.1 + k * 0.16, 0.8))) + unidad) : null);
        x += w;
        return el;
      });
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          opacity: 0.4 + 0.6 * on,
          marginTop: i ? compacta ? 14 : 30 : 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: F,
          fontWeight: 800,
          fontSize: compacta ? 36 : 46,
          letterSpacing: '-0.02em',
          color: NEGRO,
          marginBottom: compacta ? 6 : 12
        }
      }, f.nombre), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'relative',
          width: anchoBarra,
          height: compacta ? 48 : 84,
          borderRadius: compacta ? 14 : 22,
          overflow: 'hidden',
          background: '#EDEAE4'
        }
      }, segs));
    });
    var cRem = b.cRemate == null ? b.fin - 1 : b.cRemate;
    var er = junta(entra(T, cRem, 'pop', 0.3), sale(T, b.fin, 0.2));
    return /*#__PURE__*/React.createElement(Caja, {
      p: p,
      e: mv.e,
      dx: mv.dx,
      rot: mv.rot,
      z: 30
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: W,
        background: BLANCO,
        borderRadius: compacta ? 36 : 46,
        padding: compacta ? '30px 44px 30px' : '40px 52px 36px',
        boxSizing: 'border-box',
        boxShadow: SOMBRA_TARJETA
      }
    }, b.titulo ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_IMPACTO,
        fontSize: b.tamTitulo || (compacta ? 46 : 62),
        lineHeight: 0.95,
        color: NEGRO,
        letterSpacing: '-0.02em'
      }
    }, String(b.titulo).toUpperCase()) : null, b.sub ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F,
        fontWeight: 700,
        fontSize: 34,
        color: 'rgba(20,17,15,0.55)',
        margin: '8px 0 26px'
      }
    }, b.sub) : /*#__PURE__*/React.createElement("div", {
      style: {
        height: compacta ? 16 : 22
      }
    }), filas, b.leyenda ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 28,
        marginTop: 28,
        flexWrap: 'wrap'
      }
    }, b.leyenda.map(function (l, k) {
      return /*#__PURE__*/React.createElement("span", {
        key: k,
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          fontFamily: F,
          fontWeight: 700,
          fontSize: 30,
          color: 'rgba(20,17,15,0.7)'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 26,
          height: 26,
          borderRadius: 8,
          background: colores[k],
          boxShadow: colores[k] === BLANCO ? 'inset 0 0 0 2px #CCC' : undefined
        }
      }), l);
    })) : null, b.pie ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 500,
        fontSize: 23,
        color: 'rgba(20,17,15,0.48)',
        marginTop: 16
      }
    }, b.pie) : null, b.remate && er.op > 0.003 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        right: -26,
        top: -40,
        opacity: er.op,
        transform: 'scale(' + er.esc.toFixed(3) + ') rotate(4deg)',
        transformOrigin: '100% 0'
      }
    }, /*#__PURE__*/React.createElement(Pastilla, {
      txt: b.remate,
      estilo: "negro",
      tam: 46,
      icono: "check",
      pIcono: k01(T, cRem + 0.1, 0.4)
    })) : null));
  }

  // el borde ondulado de un sello (roseta)
  function rutaSello(r, ondas, amp) {
    var d = '';
    for (var i = 0; i <= 360; i++) {
      var a = i / 360 * Math.PI * 2;
      var rr = r + amp * Math.cos(ondas * a);
      d += (i ? 'L' : 'M') + (rr * Math.cos(a)).toFixed(2) + ' ' + (rr * Math.sin(a)).toFixed(2);
    }
    return d + 'Z';
  }

  // VEREDICTO: el sello de Torvick con la nota. Cae como un sello en el centro (golpe + sacudida),
  // cuenta la nota con el anillo, aparecen las palabras cuando se dicen y, con o.encoger, se achica
  // a una esquina y se queda mientras sigue hablando.
  function VeredictoBeat(props) {
    var T = props.T,
      b = props.b;
    if (!vivo(T, b, 0.35)) return null;
    var D = b.tam || 540;
    var impacto = b.ini + 0.24;
    var kin = k01(T, b.ini, 0.24);
    var esc = lerp(1.9, 1, Easing.easeInQuad(kin)) * (T >= impacto ? 1 - 0.07 * Math.sin(Math.PI * k01(T, impacto, 0.2)) : 1);
    var rot = lerp(-24, -6, Easing.easeInQuad(kin));
    var kc = b.encoger != null ? Easing.easeInOutCubic(k01(T, b.encoger, 0.5)) : 0;
    var p0 = posicion(b.pos || [540, 640]),
      p1 = posicion(b.esquina || [210, 400]);
    var x = lerp(p0[0], p1[0], kc),
      y = lerp(p0[1], p1[1], kc);
    esc *= lerp(1, (b.tamFinal || 260) / D, kc);
    rot = lerp(rot, -10, kc);
    var s = sale(T, b.fin, 0.25);
    var op = clamp(kin * 4, 0, 1) * s.op;
    var cuenta = Easing.easeOutCubic(k01(T, impacto + 0.08, 0.95));
    var de = b.de || 10,
      nota = b.nota;
    var arco = nota / de * cuenta;
    var txtNota = Number.isInteger(nota) ? String(Math.round(nota * cuenta)) : formato(nota * cuenta, 1);
    var giro = (T - b.ini) * 8;
    var rc = 52,
      largo = 2 * Math.PI * rc;
    var finCuenta = impacto + 1.05;
    var pulso = k01(T, finCuenta, 0.6);
    var idAnillo = 'cambio-anillo-' + Math.round(hash(b.ini + ':' + nota) * 1e6);
    var anillo = (b.texto || (b.titulo || 'VEREDICTO') + ' · ' + (b.firma || 'TORVICK') + ' · ').toUpperCase();
    var palabras = (b.palabras || []).map(function (w, i) {
      var c = b.tiempos[i];
      var e = junta(entra(T, c, 'pop', 0.3), sale(T, b.encoger != null ? b.encoger : b.fin, 0.2));
      if (e.op <= 0.003) return null;
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          opacity: e.op,
          transform: 'scale(' + e.esc.toFixed(3) + ') rotate(' + (i % 2 ? 2 : -2) + 'deg)'
        }
      }, /*#__PURE__*/React.createElement(Pastilla, {
        txt: w.texto,
        estilo: "blanco",
        tam: 42,
        icono: "check",
        pIcono: k01(T, c + 0.08, 0.4),
        minus: true,
        fuente: F
      }));
    });
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Caja, {
      p: [x, y, 'c'],
      e: {
        op: op,
        esc: esc * s.esc,
        blur: s.blur,
        dy: s.dy + deriva(T, 3.3, 3)
      },
      rot: rot,
      z: 35
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: D,
        height: D
      }
    }, pulso > 0 && pulso < 1 ? /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: D,
        height: D,
        borderRadius: '50%',
        border: '10px solid ' + AMARILLO,
        boxSizing: 'border-box',
        opacity: 0.7 * (1 - pulso),
        transform: 'scale(' + (1 + 0.4 * Easing.easeOutCubic(pulso)).toFixed(3) + ')'
      }
    }) : null, /*#__PURE__*/React.createElement("svg", {
      width: D,
      height: D,
      viewBox: "-100 -100 200 200",
      style: {
        display: 'block',
        overflow: 'visible',
        filter: 'drop-shadow(0 14px 30px rgba(0,0,0,0.4))'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: rutaSello(92, 26, 3.6),
      fill: AMARILLO,
      stroke: NEGRO,
      strokeWidth: 4,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      r: 79,
      fill: NEGRO
    }), /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("path", {
      id: idAnillo,
      d: "M 0 -66 A 66 66 0 1 1 0 66 A 66 66 0 1 1 0 -66"
    })), /*#__PURE__*/React.createElement("g", {
      transform: 'rotate(' + giro.toFixed(2) + ')'
    }, /*#__PURE__*/React.createElement("text", {
      fill: BLANCO,
      style: {
        fontFamily: F,
        fontWeight: 800,
        fontSize: 12.5,
        letterSpacing: 2.6
      }
    }, /*#__PURE__*/React.createElement("textPath", {
      href: '#' + idAnillo
    }, anillo + anillo))), /*#__PURE__*/React.createElement("circle", {
      r: rc - 4,
      fill: "none",
      stroke: "rgba(255,255,255,0.14)",
      strokeWidth: 8
    }), /*#__PURE__*/React.createElement("circle", {
      r: rc - 4,
      fill: "none",
      stroke: AMARILLO,
      strokeWidth: 8,
      strokeLinecap: "round",
      transform: "rotate(-90)",
      strokeDasharray: (2 * Math.PI * (rc - 4)).toFixed(2),
      strokeDashoffset: (2 * Math.PI * (rc - 4) * (1 - arco)).toFixed(2)
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 19,
      textAnchor: "middle",
      style: {
        fontFamily: F_IMPACTO
      }
    }, /*#__PURE__*/React.createElement("tspan", {
      fontSize: 58,
      fill: AMARILLO,
      fillOpacity: clamp(k01(T, impacto + 0.08, 0.18), 0, 1)
    }, txtNota), /*#__PURE__*/React.createElement("tspan", {
      fontSize: 20,
      fill: BLANCO,
      dx: 2
    }, '/' + de))))), palabras.length ? /*#__PURE__*/React.createElement(Caja, {
      p: [p0[0], p0[1] + D / 2 + 78, 'c'],
      z: 35
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 14,
        justifyContent: 'center',
        flexWrap: 'nowrap'
      }
    }, palabras)) : null, b.criterio ? /*#__PURE__*/React.createElement(Caja, {
      p: [p0[0], p0[1] + D / 2 + 164, 'c'],
      e: junta(entra(T, b.tiempos.length ? b.tiempos[b.tiempos.length - 1] + 0.3 : impacto + 1, 'sube', 0.3), sale(T, b.encoger != null ? b.encoger : b.fin, 0.2)),
      z: 35
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: F_MONO,
        fontWeight: 600,
        fontSize: 28,
        letterSpacing: '0.05em',
        color: BLANCO,
        textShadow: SOMBRA_TX,
        whiteSpace: 'pre'
      }
    }, b.criterio)) : null);
  }

  /* =========================================================
     EL PLAN: beats con tiempos de la voz (t('frase'))
     ========================================================= */

  var plan = {
    // apertura de la serie: DIA + el numero gigante detras de la persona
    dia: function (ini, fin, o) {
      return Object.assign({
        tipo: 'dia',
        ini: ini,
        fin: fin
      }, o || {});
    },
    // palabra gigante detras de la persona ('\n' para dos lineas); o: color, y, tam, arriba, abajo, marcadas
    detras: function (ini, fin, txt, o) {
      return Object.assign({
        tipo: 'detras',
        ini: ini,
        fin: fin,
        txt: txt
      }, o || {});
    },
    // titulo arriba: o.arriba (linea chica), color, pos, detras, mano
    titulo: function (ini, fin, txt, o) {
      return Object.assign({
        tipo: 'titulo',
        ini: ini,
        fin: fin,
        txt: txt
      }, o || {});
    },
    // numero que cuenta: { valor, desde, dec, unidad, etiqueta, antes, color, pos, detras, signo }
    numero: function (ini, fin, o) {
      return Object.assign({
        tipo: 'numero',
        ini: ini,
        fin: fin
      }, o || {});
    },
    // tarjeta blanca: { texto, emoji | icono: 'check'|'equis', sub, etiqueta, marcadas, pos }
    tarjeta: function (ini, fin, o) {
      return Object.assign({
        tipo: 'tarjeta',
        ini: ini,
        fin: fin
      }, o || {});
    },
    // lista que se arma: { titulo, items: ['pollo', { texto, emoji, mal, t }], pos }
    lista: function (ini, fin, o) {
      return Object.assign({
        tipo: 'lista',
        ini: ini,
        fin: fin
      }, o || {});
    },
    // emoji 3D: nombre ('pollo') o el emoji ('🍗'); o: pos, tam, rot
    emoji: function (ini, fin, n, o) {
      return Object.assign({
        tipo: 'emoji',
        ini: ini,
        fin: fin,
        n: n
      }, o || {});
    },
    imagen: function (ini, fin, src, o) {
      return Object.assign({
        tipo: 'imagen',
        ini: ini,
        fin: fin,
        src: src
      }, o || {});
    },
    // pastilla o nota a mano: o.estilo amarillo|negro|blanco|rojo|verde|mano, tachado, pos, rot, emoji
    etiqueta: function (ini, fin, txt, o) {
      return Object.assign({
        tipo: 'etiqueta',
        ini: ini,
        fin: fin,
        txt: txt
      }, o || {});
    },
    progreso: function (ini, fin, o) {
      return Object.assign({
        tipo: 'progreso',
        ini: ini,
        fin: fin
      }, o || {});
    },
    cta: function (ini, fin, palabra, o) {
      return Object.assign({
        tipo: 'cta',
        ini: ini,
        fin: fin,
        palabra: palabra
      }, o || {});
    },
    // la camara se mete en un marco sobre amarillo: { n, titulo, sub, oscuro }
    capitulo: function (ini, fin, o) {
      return Object.assign({
        tipo: 'capitulo',
        ini: ini,
        fin: fin
      }, o || {});
    },
    comparar: function (ini, fin, o) {
      return Object.assign({
        tipo: 'comparar',
        ini: ini,
        fin: fin
      }, o || {});
    },
    // encuadre: { zoom, foco: [x, y] 0..1, mov: golpe|suave|empuje|corte, bn, oscuro, desenfoque, sale }
    camara: function (ini, fin, o) {
      return Object.assign({
        tipo: 'camara',
        ini: ini,
        fin: fin
      }, o || {});
    },
    // contador de repeticiones: { tiempos: [segundo de cada rep], nombre, pos, final, cFinal, etiqueta }
    contador: function (ini, fin, o) {
      return Object.assign({
        tipo: 'contador',
        ini: ini,
        fin: fin
      }, o || {});
    },
    // suscribete en el estilo P4 (foto, YouTube, el boton que se aprieta): { clic, pos, tapa }
    suscribete: function (ini, fin, o) {
      return Object.assign({
        tipo: 'suscribete',
        ini: ini,
        fin: fin
      }, o || {});
    },
    // reedicion: borronea un rectangulo [x0, y0, x1, y1] del video (lo viejo que asoma)
    parche: function (ini, fin, r) {
      return {
        tipo: 'parche',
        ini: ini,
        fin: fin,
        r: r
      };
    },
    // REVIEWS (P5) ----
    // rotulo sobre un objeto (texto blanco limpio, sin caja): o.en [x, y] fijo, o o.sigue 'nombre' (herramientas/seguir.py)
    // con o.lado arriba|abajo|izq|der, sep, dx, dy; tam, color, estilo: 'pastilla'
    rotulo: function (ini, fin, txt, o) {
      return Object.assign({
        tipo: 'rotulo',
        ini: ini,
        fin: fin,
        txt: txt
      }, o || {});
    },
    // tabla de valores (informacion nutricional): { titulo, sub, encabezado, pie, pos, ancho, entra: 'derecha', sale: 'izquierda',
    //   filas: [{ nombre, valor, dec, unidad, busca, t, sub, grande }] } (cada fila se enciende cuando se dice)
    tabla: function (ini, fin, o) {
      return Object.assign({
        tipo: 'tabla',
        ini: ini,
        fin: fin
      }, o || {});
    },
    // barras apiladas para comparar: { titulo, sub, filas: [{ nombre, partes: [71, 13, 16], busca, t }], leyenda, colores, remate, cRemate, pie,
    //   unidad (' %' por defecto; '' o ' kcal'), soloPrimera (solo el numero del primer tramo), compacta (mas chica, para ir arriba) }
    barras: function (ini, fin, o) {
      return Object.assign({
        tipo: 'barras',
        ini: ini,
        fin: fin
      }, o || {});
    },
    // sello del veredicto: { nota, de, palabras: ['nutritivo', { texto, busca, t }], criterio, pos, tam, encoger, esquina, tamFinal }
    veredicto: function (ini, fin, o) {
      return Object.assign({
        tipo: 'veredicto',
        ini: ini,
        fin: fin
      }, o || {});
    },
    sonido: function (t, tipo, g) {
      return {
        tipo: 'sonido',
        ini: t,
        fin: t,
        sfx: tipo,
        g: g
      };
    },
    flash: function (t) {
      return {
        tipo: 'flash',
        ini: t,
        fin: t + 0.28
      };
    },
    sacudida: function (t, fuerza) {
      return {
        tipo: 'sacudida',
        ini: t,
        fin: t + 0.42,
        fuerza: fuerza
      };
    }
  };
  var DETRAS = ['detras', 'dia'];
  var ENCIMA = ['titulo', 'numero', 'tarjeta', 'lista', 'emoji', 'imagen', 'etiqueta', 'progreso', 'cta', 'contador', 'suscribete', 'tabla', 'barras', 'veredicto'];
  // lo que tapa la camara con una tarjeta grande: detras, la camara se desenfoca y se oscurece
  var CON_FONDO = ['tabla', 'barras', 'veredicto'];

  // tiempos de los items de una pieza: o.t de cada uno, o el segundo en que se dice (o.busca o el texto);
  // nunca antes de que la pieza este entrando y siempre en orden
  function tiemposItems(id, items, b, campo) {
    var auto = tiemposDe(id, items.map(function (it) {
      return it.busca || it[campo];
    }), b.ini, b.fin);
    var ult = b.ini + 0.3;
    return items.map(function (it, i) {
      var c = it.t != null ? it.t : auto[i];
      c = Math.max(c == null ? ult : c, b.ini + 0.3 + i * 0.05, ult);
      ult = c;
      return c;
    });
  }

  /* RITMO (P5, `lectura: 2` en el registro). Pedido del autor: «aparece muy rápido y se va muy rápido,
     no se alcanza a leer» y «se nota muy saturado». Con lectura:
       - una tarjeta con datos (tabla, barras, lista, el sello) se queda `lectura` s despues de su ultimo
         dato; lo chico (pastillas, titulos, numeros, rotulos, la palabra detras), 1,5 s
       - mientras hay una tarjeta grande (la camara desenfocada detras) no entra nada mas: lo que tocaba
         espera a que se vaya y, si tendria que esperar mas de 1,5 s, no sale (aviso en la consola); los
         golpes de zoom de ese rato se quitan
       - dos cosas que se tapan no estan juntas: la de antes se va antes de que entre la nueva (si ya se
         pudo leer) o la nueva espera
     Una tarjeta nunca se quita: si espera, las filas que ya se dijeron se encienden una tras otra al entrar. */
  var TARJETAS = ['tabla', 'barras', 'lista', 'veredicto'];
  var CAMPOS_T = ['cTachado', 'cSub', 'cRemate', 'cFinal', 'clic', 'cTexto'];
  function exclusiva(b) {
    return CON_FONDO.indexOf(b.tipo) >= 0 && b.fondo !== false || b.tipo === 'cta' && !!b.pregunta;
  }
  function finExclusiva(b) {
    return b.tipo === 'veredicto' && b.encoger != null ? b.encoger + 0.5 : b.fin;
  }
  // franja vertical que ocupa una pieza (aproximada), para saber si dos se tapan
  function franja(b) {
    if (b.tipo === 'rotulo') return null;
    if (b.tipo === 'detras' || b.tipo === 'dia') {
      var yd = b.y == null ? 560 : b.y;
      return [yd - 280, yd + 280];
    }
    var y = b.tipo === 'cta' && b.y != null ? b.y : posicion(b.pos || (b.tipo === 'titulo' || b.tipo === 'numero' || b.tipo === 'imagen' || b.tipo === 'cta' ? 'arriba' : b.tipo === 'lista' ? 'arriba-izq' : 'abajo'))[1];
    var h = b.tipo === 'etiqueta' ? 70 : b.tipo === 'titulo' ? 180 : b.tipo === 'barras' && b.compacta ? 200 : 260;
    return [y - h, y + h];
  }
  // los items de una pieza que entra tarde: nunca antes de que este entrando y separados (los ya dichos, uno tras otro)
  function apretar(b) {
    if (!b.tiempos || b.tipo === 'titulo') return;
    var ult = b.ini + 0.3;
    b.tiempos = b.tiempos.map(function (c, i) {
      c = Math.max(c == null ? ult : c, b.ini + 0.3 + i * 0.05, i ? ult + 0.22 : ult);
      ult = c;
      return c;
    });
  }
  // segundo en que la pieza termina de armarse
  function armada(b) {
    var u = b.tiempos && b.tiempos.length && b.tipo !== 'titulo' ? b.tiempos[b.tiempos.length - 1] : b.ini + 0.3;
    if (b.tipo === 'titulo' && b.tiempos) u = Math.max(b.ini, b.tiempos[1] || b.ini) + 0.3;
    if (b.tipo === 'barras' && b.remate && b.cRemate != null) u = Math.max(u, b.cRemate);
    if (b.tipo === 'etiqueta' && b.tachado && b.cTachado != null) u = Math.max(u, b.cTachado + 0.3);
    return u;
  }
  function ritmo(d, L) {
    var Lc = Math.min(1.5, L);
    var visibles = d.encima.concat(d.detras, d.rotulos).filter(function (b) {
      return !b.tapa;
    });
    var leida = function (b) {
      return armada(b) + (TARJETAS.indexOf(b.tipo) >= 0 ? L : Lc);
    };
    var alargar = function (b) {
      if (b.tipo === 'barras' && b.remate && b.cRemate == null) b.cRemate = Math.max(b.tiempos[b.tiempos.length - 1] + 0.5, b.fin - 1);
      if (b.tipo === 'veredicto' && b.encoger != null) {
        b.encoger = Math.max(b.encoger, leida(b));
        b.fin = Math.max(b.fin, b.encoger + 1);
      } else b.fin = Math.max(b.fin, leida(b));
    };
    var mover = function (b, t) {
      if (t <= b.ini) return;
      var dt = t - b.ini;
      if (TARJETAS.indexOf(b.tipo) >= 0 || exclusiva(b)) {
        b.ini = t;
        if (b.tipo === 'barras' && b.cRemate != null) b.cRemate = Math.max(b.cRemate, t + 0.3 + 0.22 * b.filas.length);
        apretar(b);
      } else {
        b.ini += dt;
        b.fin += dt;
        CAMPOS_T.forEach(function (k) {
          if (b[k] != null) b[k] += dt;
        });
        if (b.tipo === 'titulo' && b.tiempos) b.tiempos = b.tiempos.map(function (x) {
          return x + dt;
        });
      }
      alargar(b);
    };
    var puestos = [],
      quitar = [];
    visibles.sort(function (x, y) {
      return x.ini - y.ini;
    }).forEach(function (b) {
      var ini0 = b.ini;
      alargar(b);
      for (var vuelta = 0; vuelta < 6; vuelta++) {
        var movio = false;
        for (var k = 0; k < puestos.length; k++) {
          var a = puestos[k];
          var fa = exclusiva(a) ? finExclusiva(a) : a.fin;
          if (fa <= b.ini - 0.25) continue;
          var choca = exclusiva(a) || exclusiva(b);
          if (!choca) {
            var ja = franja(a),
              jb = franja(b);
            choca = !!(ja && jb && ja[0] < jb[1] && jb[0] < ja[1]);
          }
          if (!choca) continue;
          if (exclusiva(a)) {
            // espera a que se vaya la tarjeta (en carrusel, entra justo cuando la otra sale)
            var carrusel = exclusiva(b) && a.sale === 'izquierda' && b.entra === 'derecha';
            if (fa + (carrusel ? 0 : 0.2) > b.ini + 0.01) {
              mover(b, fa + (carrusel ? 0 : 0.2));
              movio = true;
            }
          } else if (leida(a) <= b.ini - 0.25) {
            a.fin = Math.min(a.fin, b.ini - 0.25);
          } else {
            mover(b, leida(a) + 0.25);
            a.fin = Math.min(a.fin, b.ini - 0.25);
            movio = true;
          }
        }
        if (!movio) break;
      }
      // lo chico que tendria que esperar demasiado ya no tiene sentido: no sale
      if (TARJETAS.indexOf(b.tipo) < 0 && !exclusiva(b) && b.ini - ini0 > 1.5) {
        quitar.push(b);
        if (global.console) console.warn('ritmo: no sale (esperaria ' + (b.ini - ini0).toFixed(1) + ' s):', b.tipo, b.txt || b.titulo || '');
        return;
      }
      puestos.push(b);
    });
    // una tarjeta grande no cruza un cambio de imagen: termina de irse (con el desenfoque de atras) justo
    // antes del primer corte que viene despues de su ultimo dato (pedido del autor: transiciones precisas)
    if (d.cortes && d.cortes.length) {
      puestos.filter(exclusiva).forEach(function (b) {
        if (b.tipo === 'veredicto' && b.encoger != null) return;
        var margen = b.fondo === false ? 0.24 : 0.42;
        var desde = Math.max(armada(b) + 0.5, b.ini + 0.9);
        for (var i = 0; i < d.cortes.length; i++) {
          var c = d.cortes[i];
          if (c <= desde) continue;
          if (c < b.fin + margen) b.fin = Math.max(b.ini + 0.6, c - margen);
          break;
        }
      });
    }
    quitar.forEach(function (b) {
      b.quitado = true;
    });
    var fuera = function (b) {
      return !b.quitado;
    };
    d.encima = d.encima.filter(fuera);
    d.detras = d.detras.filter(fuera);
    d.rotulos = d.rotulos.filter(fuera);
    // los golpes de zoom que caen debajo de una tarjeta grande no se ven: fuera
    var excl = puestos.filter(exclusiva);
    d.camaras = d.camaras.filter(function (c) {
      if ((c.mov || 'golpe') !== 'golpe') return true;
      var tapado = excl.some(function (a) {
        return c.ini > a.ini - 0.3 && c.ini < finExclusiva(a);
      });
      if (tapado) c.quitado = true;
      return !tapado;
    });
  }
  function zonaDe(b) {
    // lo que tapa algo del video viejo no se acorta nunca (ni las tarjetas grandes de las reviews)
    if (b.tipo === 'emoji' || b.tipo === 'etiqueta' || b.tipo === 'contador' || b.tapa || CON_FONDO.indexOf(b.tipo) >= 0) return null;
    var p = posicion(b.pos || (b.tipo === 'titulo' || b.tipo === 'numero' || b.tipo === 'imagen' ? 'arriba' : b.tipo === 'lista' ? 'arriba-izq' : b.tipo === 'cta' ? 'arriba' : 'abajo'));
    return Math.round(p[0] / 120) + ':' + Math.round(p[1] / 200);
  }
  function preparar(crudo) {
    var tr = transcripcion(crudo.id);
    var d = Object.assign({}, crudo);
    d.encuadre = Object.assign({
      zoom: 1,
      foco: [0.5, 0.4]
    }, crudo.encuadre || {});
    d.subs = Object.assign({
      y: 1230,
      tam: 76,
      ancho: 980,
      palabras: 3,
      caracteres: 18
    }, crudo.subs || {});
    d.marcadas = {};
    (d.subs.marcadas || []).forEach(function (m) {
      d.marcadas[norm(m)] = true;
    });
    d.dur = crudo.dur || tr.dur || 30;
    d.cortes = tr.cortes || [];
    d.bloques = armarBloques(tr.palabras, d.subs);
    // el subtitulo de la frase que termino no pasa a la toma siguiente: se va justo en el cambio de imagen
    d.cortes.forEach(function (c) {
      d.bloques.forEach(function (bl) {
        if (bl.fin <= c + 0.02 && bl.hasta > c) bl.hasta = c;
      });
    });
    taparViejos(d.bloques, d.subs.tapar);
    var beats = (crudo.plan || []).filter(Boolean).map(function (b) {
      return Object.assign({}, b);
    });
    d.camaras = beats.filter(function (b) {
      return b.tipo === 'camara';
    });
    d.capitulos = beats.filter(function (b) {
      return b.tipo === 'capitulo';
    });
    d.comparar = beats.filter(function (b) {
      return b.tipo === 'comparar';
    });
    d.detras = beats.filter(function (b) {
      return DETRAS.indexOf(b.tipo) >= 0 || b.detras && ENCIMA.indexOf(b.tipo) >= 0;
    });
    d.encima = beats.filter(function (b) {
      return ENCIMA.indexOf(b.tipo) >= 0 && !b.detras;
    });
    d.sacudidas = beats.filter(function (b) {
      return b.tipo === 'sacudida';
    }).map(function (b) {
      return {
        t: b.ini,
        fuerza: b.fuerza
      };
    });
    // parches: los sueltos y uno debajo de cada cosa que tapa (o.tapa), mientras esta
    d.parches = beats.filter(function (b) {
      return b.tipo === 'parche';
    });
    beats.forEach(function (b) {
      if (b.tapa && b.parche !== false) d.parches.push({
        tipo: 'parche',
        ini: b.ini,
        fin: b.finTapa == null ? b.fin + 0.2 : b.finTapa,
        r: b.tapa
      });
    });
    d.flashes = beats.filter(function (b) {
      return b.tipo === 'flash';
    }).map(function (b) {
      return {
        t: b.ini
      };
    });
    d.rotulos = beats.filter(function (b) {
      return b.tipo === 'rotulo';
    });
    // tiempos de la voz: los items de las listas y las lineas de los titulos
    beats.forEach(function (b) {
      if (b.tipo === 'tabla' || b.tipo === 'barras') b.tiempos = tiemposItems(d.id, b.filas, b, 'nombre');
      if (b.tipo === 'veredicto') {
        b.palabras = (b.palabras || []).map(function (w) {
          return typeof w === 'string' ? {
            texto: w
          } : w;
        });
        b.tiempos = tiemposItems(d.id, b.palabras, b, 'texto');
      }
      if (b.tipo === 'lista') {
        b.items = b.items.map(function (it) {
          return typeof it === 'string' ? {
            texto: it
          } : it;
        });
        var auto = tiemposDe(d.id, b.items.map(function (it) {
          return it.busca || it.texto;
        }), b.ini, b.fin);
        b.tiempos = b.items.map(function (it, i) {
          return it.t != null ? it.t : auto[i];
        });
      }
      if (b.tipo === 'titulo' && b.arriba && b.voz !== false && !b.tiempos) {
        var pal = String(b.txt).split(/\s+/)[0];
        b.tiempos = [b.ini, tiemposDe(d.id, [b.arriba.split(/\s+/)[0], pal], b.ini - 0.2, b.fin)[1]];
      }
    });
    // el ritmo (P5): cada pieza se queda hasta poder leerla y entra una cosa a la vez
    if (crudo.lectura) ritmo(d, crudo.lectura);
    beats.forEach(function (b) {
      if (b.quitado) return;
      if (b.tipo === 'veredicto' && b.sacudida !== false) d.sacudidas.push({
        t: b.ini + 0.24,
        fuerza: 16
      });
      // detras de una tarjeta grande la camara se desenfoca y se oscurece (o.fondo: false lo apaga)
      if ((CON_FONDO.indexOf(b.tipo) >= 0 || b.tipo === 'cta' && b.pregunta) && b.fondo !== false) {
        var hasta = b.tipo === 'veredicto' && b.encoger != null ? b.encoger + 0.1 : b.fin;
        d.camaras.push({
          tipo: 'camara',
          ini: b.ini - 0.12,
          fin: hasta,
          mov: 'suave',
          zoom: 1.05,
          desenfoque: 16,
          oscuro: 0.32,
          sfx: false
        });
      }
    });
    // dos cosas en la misma zona no se pisan: la anterior se va antes
    var ultimo = {};
    d.encima.slice().sort(function (x, y) {
      return x.ini - y.ini;
    }).forEach(function (b) {
      var k = zonaDe(b);
      if (!k) return;
      var prev = ultimo[k];
      if (prev && b.ini < prev.fin + 0.1) prev.fin = Math.max(prev.ini + 0.3, b.ini - 0.16);
      ultimo[k] = b;
    });
    // lo de encima que empezo antes de un capitulo (o de un antes/ahora) termina de irse antes de la transicion
    d.capitulos.concat(d.comparar).forEach(function (c) {
      var corte = c.ini - (c.tipo === 'capitulo' ? T_MARCO * 0.5 : 0.15) - 0.24;
      d.encima.forEach(function (b) {
        if (b.ini < corte && b.fin > corte) b.fin = Math.max(b.ini + 0.3, corte);
      });
    });
    // la serie: el sello aparece cuando termina la apertura; la firma al final
    var dia = beats.filter(function (b) {
      return b.tipo === 'dia';
    })[0];
    d.finApertura = dia ? dia.fin + 0.2 : 0.4;
    d.firma = crudo.firma === false ? null : Object.assign({
      dur: crudo.firma && crudo.firma.estilo === 'grande' ? 3.2 : 2.8
    }, crudo.firma || {});
    if (d.firma && crudo.serie && !d.firma.texto && crudo.serie.dia != null) d.firma.texto = 'SÍGUEME PARA EL DÍA ' + (Number(crudo.serie.dia) + 1);
    // el cierre dicho por el autor (firma.sigueme): sin ini, empieza un poco antes del «sígueme»
    var hablada = !!(d.firma && d.firma.estilo === 'grande' && d.firma.sigueme != null);
    d.iniFirma = d.firma ? d.firma.ini != null ? d.firma.ini : hablada ? d.firma.sigueme - 0.6 : Math.max(0, d.dur - d.firma.dur) : d.dur + 1;
    if (hablada) {
      // el que habla se sigue viendo: la camara se acerca despacio y se oscurece apenas; los subtitulos
      // se van en «sígueme» (desde ahi lo que dice ya esta escrito en grande)
      d.camaras.push({
        tipo: 'camara',
        ini: d.iniFirma - 0.15,
        fin: d.dur + 1,
        mov: 'empuje',
        zoom: d.firma.zoom || 1.1,
        foco: d.firma.foco,
        oscuro: 0.16,
        sfx: false
      });
      d.subs.ocultar = (d.subs.ocultar || []).concat([[d.firma.sigueme - 0.05, d.dur + 1]]);
    } else if (d.firma && d.firma.estilo === 'grande') {
      // el cierre grande (callado) oscurece y desenfoca la ultima toma
      d.camaras.push({
        tipo: 'camara',
        ini: d.iniFirma - 0.15,
        fin: d.dur + 1,
        mov: 'suave',
        zoom: 1.06,
        desenfoque: 12,
        oscuro: 0.48,
        sfx: false
      });
    }
    d.serie = crudo.serie || null;
    // lo que ocupa la parte de arriba esconde el sello de la serie mientras esta
    d.tapanSello = [];
    beats.forEach(function (b) {
      var arriba = b.tipo === 'dia' || b.tipo === 'detras' || b.tipo === 'capitulo' || b.tipo === 'comparar' || b.tipo === 'cta' || b.tipo === 'contador' || ENCIMA.indexOf(b.tipo) >= 0 && b.tipo !== 'emoji' && posicion(b.pos || (b.tipo === 'tarjeta' || b.tipo === 'progreso' ? 'abajo' : b.tipo === 'lista' ? 'arriba-izq' : 'arriba'))[1] < 760;
      if (arriba) d.tapanSello.push([b.ini - (b.tipo === 'capitulo' ? T_MARCO : 0), b.fin + (b.tipo === 'capitulo' ? T_MARCO * 0.5 : 0.2)]);
    });
    // nada de lo de arriba se cruza con la firma (la firma va en y 330-450); en el cierre dicho, lo de
    // abajo tampoco se cruza con el SÍGUEME
    d.encima.concat(d.detras).forEach(function (b) {
      if (b.tapa) return;
      var y = b.tipo === 'dia' || b.tipo === 'detras' ? 0 : posicion(b.pos || (b.tipo === 'tarjeta' || b.tipo === 'progreso' || b.tipo === 'suscribete' ? 'abajo' : 'arriba'))[1];
      if (b.tipo === 'cta' && b.y != null) y = b.y;
      var corte = y < 900 ? d.iniFirma : hablada ? d.firma.sigueme : null;
      if (corte != null && b.ini < corte && b.fin > corte - 0.1) b.fin = Math.max(b.ini + 0.3, corte - 0.12);
    });

    // efectos
    d.cues = [];
    var cue = function (tipo, t, g) {
      if (t >= 0 && t < d.dur) d.cues.push({
        tipo: tipo,
        t: Math.round(t * 1000) / 1000,
        g: g == null ? 1 : g
      });
    };
    beats.forEach(function (b) {
      if (b.sfx === false || b.quitado) return;
      if (b.tipo === 'dia') {
        cue('whoosh', b.ini - 0.05, 0.4);
        cue('golpe', b.ini + 0.1, 0.5);
      } else if (b.tipo === 'detras') cue('golpe', b.ini, 0.45);else if (b.tipo === 'titulo') cue('whoosh', (b.tiempos ? b.tiempos[1] : b.ini) - 0.05, 0.35);else if (b.tipo === 'numero') {
        cue('golpe', b.ini, 0.4);
        if (b.desde != null) cue('subida', b.ini + 0.05, 0.3);
        if (b.antes != null) cue('error', b.ini + (b.cAntes || 0.5), 0.35);
      } else if (b.tipo === 'tarjeta') {
        cue('pop', b.ini, 0.5);
        if (b.icono === 'check' || b.icono === 'bien') cue('ding', b.ini + 0.18, 0.45);
        if (b.icono === 'equis' || b.icono === 'mal') cue('error', b.ini + 0.18, 0.4);
      } else if (b.tipo === 'lista') b.tiempos.forEach(function (t, i) {
        cue('pop', t, 0.4);
        cue(b.items[i].mal ? 'error' : 'ding', t + 0.12, 0.3);
      });else if (b.tipo === 'emoji') cue('pop', b.ini, 0.45);else if (b.tipo === 'imagen') cue('whoosh', b.ini - 0.05, 0.4);else if (b.tipo === 'etiqueta') {
        cue('click', b.ini, 0.45);
        if (b.tachado) cue('error', b.cTachado == null ? b.ini + 0.45 : b.cTachado, 0.35);
      } else if (b.tipo === 'progreso') {
        cue('pop', b.ini, 0.45);
        cue('subida', b.ini + 0.2, 0.3);
      } else if (b.tipo === 'contador') {
        cue('pop', b.ini, 0.35);
        b.tiempos.forEach(function (t) {
          if (t > b.ini + 0.05 && t < b.fin) cue('ding', t, 0.3);
        });
        if (b.final != null) cue('golpe', b.cFinal, 0.4);
      } else if (b.tipo === 'suscribete') {
        var clic = b.clic == null ? b.ini + Math.min(0.8, (b.fin - b.ini) * 0.5) : b.clic;
        cue('whoosh', b.ini - 0.05, 0.35);
        cue('click', clic, 0.8);
        cue('campana', clic + 0.12, 0.45);
      } else if (b.tipo === 'cta') {
        cue('whoosh', b.ini, 0.4);
        var escrito = b.pregunta ? String(b.respuesta || '') : String(b.palabra);
        var paso = b.pregunta ? 0.07 : 0.09;
        for (var i = 0; i < escrito.length; i++) if (escrito[i] !== ' ') cue('click', b.ini + 0.6 + i * paso, 0.2);
        if (escrito.length) cue('pop', b.ini + 0.6 + escrito.length * paso + 0.35, 0.4);
      } else if (b.tipo === 'rotulo') cue('pop', b.ini, 0.3);else if (b.tipo === 'tabla') {
        cue('whoosh', b.ini - 0.05, 0.42);
        b.tiempos.forEach(function (t) {
          cue('pop', t, 0.3);
          cue('subida', t + 0.04, 0.16);
        });
        if (b.sale === 'izquierda') cue('whoosh', b.fin, 0.3);
      } else if (b.tipo === 'barras') {
        cue('whoosh', b.ini - 0.05, 0.42);
        b.tiempos.forEach(function (t) {
          cue('pop', t, 0.28);
          cue('subida', t + 0.12, 0.22);
        });
        if (b.remate) {
          cue('pop', b.cRemate == null ? b.fin - 1 : b.cRemate, 0.4);
          cue('ding', (b.cRemate == null ? b.fin - 1 : b.cRemate) + 0.12, 0.42);
        }
      } else if (b.tipo === 'veredicto') {
        cue('whoosh', b.ini - 0.1, 0.38);
        cue('golpe', b.ini + 0.24, 0.75);
        cue('subida', b.ini + 0.32, 0.3);
        cue('campana', b.ini + 1.3, 0.5);
        b.tiempos.forEach(function (t) {
          cue('pop', t, 0.32);
          cue('ding', t + 0.1, 0.32);
        });
        if (b.encoger != null) cue('whoosh', b.encoger, 0.32);
      } else if (b.tipo === 'capitulo') {
        cue('whoosh', b.ini - T_MARCO * 0.5, 0.6);
        cue('pop', b.ini + 0.1, 0.4);
        cue('whoosh', b.fin - T_MARCO * 0.5, 0.45);
      } else if (b.tipo === 'comparar') {
        cue('whoosh', b.ini - 0.15, 0.6);
        cue('pop', b.ini + 0.1, 0.4);
        cue('pop', b.ini + 0.32, 0.4);
      } else if (b.tipo === 'camara' && (b.mov || 'golpe') === 'golpe') cue('golpe', b.ini, 0.35);else if (b.tipo === 'sonido') cue(b.sfx, b.ini, b.g);else if (b.tipo === 'flash') cue('whoosh', b.ini - 0.1, 0.5);else if (b.tipo === 'sacudida') cue('golpe', b.ini, 0.5);
    });
    if (hablada) {
      cue('pop', d.iniFirma, 0.3);
      tiemposRedes(d.firma, d.iniFirma).forEach(function (t) {
        cue('pop', t, 0.34);
      });
      cue('whoosh', d.firma.sigueme - 0.05, 0.3);
      cue('golpe', d.firma.sigueme, 0.42);
      cue('pop', d.firma.cTexto == null ? d.firma.sigueme + 0.38 : d.firma.cTexto, 0.3);
    } else if (d.firma && d.firma.estilo === 'grande') {
      cue('whoosh', d.iniFirma - 0.05, 0.45);
      cue('golpe', d.iniFirma + 0.12, 0.4);
      [0, 1, 2].forEach(function (i) {
        cue('pop', d.iniFirma + 0.3 + i * 0.1, 0.36);
      });
      cue('pop', d.iniFirma + 0.82, 0.3);
    } else if (d.firma) {
      cue('whoosh', d.iniFirma - 0.05, 0.45);
      [0, 1, 2].forEach(function (i) {
        cue('pop', d.iniFirma + 0.12 + i * 0.07, 0.3);
      });
    }
    // sonidos: false en el registro (las entrevistas minimalistas): sin efectos
    if (crudo.sonidos === false) d.cues = [];
    d.cues.sort(function (a, b) {
      return a.t - b.t;
    });
    return d;
  }
  var REGISTRO = [];
  function registrar(def) {
    REGISTRO.push(def);
  }
  function buscar(id) {
    for (var i = 0; i < REGISTRO.length; i++) if (REGISTRO[i].id === id) return REGISTRO[i];
    return REGISTRO[0];
  }

  /* =========================================================
     LIENZO: todas las capas para un T
     ========================================================= */

  function Lienzo(props) {
    var T = props.T,
      def = props.def;
    var st = estadoCamara(T, def);
    var ex = extras(T, def);
    var km = kMarco(T, def);
    var R = rectCamara(km);
    var detras = def.detras.filter(function (b) {
      return vivo(T, b, 0.35);
    });
    var atenuar = detras.reduce(function (m, b) {
      return Math.max(m, Math.min(k01(T, b.ini - 0.05, 0.3), 1 - k01(T, b.fin, 0.35)));
    }, 0);
    var dibujar = function (b, i) {
      if (b.tipo === 'detras') return /*#__PURE__*/React.createElement(DetrasBeat, {
        key: 'd' + i,
        T: T,
        b: b
      });
      if (b.tipo === 'dia') return /*#__PURE__*/React.createElement(DiaBeat, {
        key: 'd' + i,
        T: T,
        b: b
      });
      if (b.tipo === 'titulo') return /*#__PURE__*/React.createElement(TituloBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'numero') return /*#__PURE__*/React.createElement(NumeroBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'tarjeta') return /*#__PURE__*/React.createElement(TarjetaBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'lista') return /*#__PURE__*/React.createElement(ListaBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'emoji') return /*#__PURE__*/React.createElement(EmojiBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'imagen') return /*#__PURE__*/React.createElement(ImagenBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'etiqueta') return /*#__PURE__*/React.createElement(EtiquetaBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'progreso') return /*#__PURE__*/React.createElement(ProgresoBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'cta') return /*#__PURE__*/React.createElement(CtaBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'contador') return /*#__PURE__*/React.createElement(ContadorBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'suscribete') return /*#__PURE__*/React.createElement(SuscribeteBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'tabla') return /*#__PURE__*/React.createElement(TablaBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'barras') return /*#__PURE__*/React.createElement(BarrasBeat, {
        key: i,
        T: T,
        b: b
      });
      if (b.tipo === 'veredicto') return /*#__PURE__*/React.createElement(VeredictoBeat, {
        key: i,
        T: T,
        b: b
      });
      return null;
    };
    var rotulos = def.rotulos.filter(function (b) {
      return vivo(T, b, 0.3);
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: ANCHO,
        height: ALTO,
        overflow: 'hidden',
        background: NEGRO
      }
    }, /*#__PURE__*/React.createElement(FondoPuntos, {
      T: T,
      op: km > 0.001 ? 1 : 0,
      oscuro: def.capitulos.some(function (b) {
        return b.oscuro && vivo(T, b, T_MARCO);
      })
    }), def.capitulos.map(function (b, i) {
      return /*#__PURE__*/React.createElement(CapituloTitulo, {
        key: 'c' + i,
        T: T,
        b: b
      });
    }), /*#__PURE__*/React.createElement(Camara, {
      T: T,
      def: def,
      R: R,
      st: st,
      ex: ex,
      atenuar: atenuar,
      render: props.render,
      medioRef: props.medioRef
    }), /*#__PURE__*/React.createElement(Parches, {
      T: T,
      def: def,
      R: R,
      st: st,
      ex: ex,
      medioRef: props.medioRef
    }), detras.length ? /*#__PURE__*/React.createElement(React.Fragment, null, detras.map(dibujar), /*#__PURE__*/React.createElement(Frente, {
      T: T,
      def: def,
      R: R,
      st: st,
      ex: ex,
      medioRef: props.medioRef
    })) : null, rotulos.length ? /*#__PURE__*/React.createElement(MarcoCamara, {
      R: R,
      st: st,
      ex: ex,
      z: 14
    }, rotulos.map(function (b, i) {
      return /*#__PURE__*/React.createElement(RotuloBeat, {
        key: 'r' + i,
        T: T,
        b: b,
        def: def,
        R: R
      });
    })) : null, /*#__PURE__*/React.createElement(BordeMarco, {
      R: R
    }), def.encima.map(dibujar), def.comparar.map(function (b, i) {
      return /*#__PURE__*/React.createElement(CompararBeat, {
        key: 'k' + i,
        T: T,
        b: b
      });
    }), /*#__PURE__*/React.createElement(Sello, {
      T: T,
      def: def
    }), /*#__PURE__*/React.createElement(Firma, {
      T: T,
      def: def
    }), /*#__PURE__*/React.createElement(Subtitulos, {
      T: T,
      def: def
    }), /*#__PURE__*/React.createElement(Flash, {
      ex: ex
    }), props.zonas ? /*#__PURE__*/React.createElement(Zonas, null) : null);
  }

  // las zonas que tapan Instagram / TikTok / Shorts (solo en la vista previa)
  function Zonas() {
    var z = {
      position: 'absolute',
      background: 'rgba(224,58,47,0.28)',
      zIndex: 90,
      border: '2px dashed rgba(224,58,47,0.8)',
      boxSizing: 'border-box'
    };
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: Object.assign({
        left: 0,
        top: 0,
        width: ANCHO,
        height: 230
      }, z)
    }), /*#__PURE__*/React.createElement("div", {
      style: Object.assign({
        left: 0,
        top: 1560,
        width: ANCHO,
        height: ALTO - 1560
      }, z)
    }), /*#__PURE__*/React.createElement("div", {
      style: Object.assign({
        left: 900,
        top: 1000,
        width: ANCHO - 900,
        height: 560
      }, z)
    }));
  }

  /* =========================================================
     PAGINA: vista previa (el video es el reloj) o modo render
     ========================================================= */

  function fmt(s) {
    var m = Math.floor(s / 60),
      r = s - 60 * m;
    return m + ':' + (r < 10 ? '0' : '') + r.toFixed(1);
  }
  function useEscala(ref) {
    var _e = useState(0.3);
    var esc = _e[0],
      setEsc = _e[1];
    useEffect(function () {
      var el = ref.current;
      if (!el) return;
      var medir = function () {
        if (el.clientWidth > 0) setEsc(el.clientWidth / ANCHO);
      };
      medir();
      var ro = new ResizeObserver(medir);
      ro.observe(el);
      return function () {
        ro.disconnect();
      };
    }, []);
    return esc;
  }
  function cuadroListo() {
    return new Promise(function (r) {
      requestAnimationFrame(function () {
        r();
      });
    });
  }
  function Vista(props) {
    var def = props.def,
      render = props.render;
    var _t = useState(0);
    var T = _t[0],
      setT = _t[1];
    var _n = useState(0);
    var setVuelta = _n[1];
    var _p = useState(false);
    var playing = _p[0],
      setPlaying = _p[1];
    var _z = useState(false);
    var zonas = _z[0],
      setZonas = _z[1];
    var medioRef = useRef(null);
    var marcoRef = useRef(null);
    var escala = useEscala(marcoRef);
    useEffect(function () {
      if (!render) return;
      global.CAMBIO = {
        total: def.dur,
        video: def.video,
        seek: function (t) {
          PENDIENTES.length = 0;
          setT(t);
          setVuelta(function (v) {
            return v + 1;
          });
          return cuadroListo().then(function () {
            var imgs = Array.prototype.slice.call(document.images).filter(function (im) {
              return im.src && !im.complete;
            });
            return Promise.all(imgs.map(function (im) {
              return im.decode ? im.decode().catch(function () {}) : null;
            }));
          }).then(function () {
            return Promise.all(PENDIENTES.slice());
          }).then(cuadroListo).then(cuadroListo);
        },
        cuadro: function (url) {
          var img = medioRef.current;
          if (!img) return Promise.resolve();
          img.src = url;
          return img.decode ? img.decode().catch(function () {}) : Promise.resolve();
        },
        // el horario final de lo que sale encima (despues del ritmo), para revisar: grabar-cambio.js --plan
        piezas: function () {
          var nombre = function (b) {
            return String(b.txt || b.titulo || b.palabra || b.n || b.nota || '').replace(/\n/g, ' ');
          };
          return def.encima.concat(def.detras, def.rotulos, def.camaras.filter(function (c) {
            return (c.mov || 'golpe') === 'golpe';
          })).map(function (b) {
            return {
              tipo: b.tipo === 'camara' ? 'golpe' : b.tipo,
              txt: nombre(b),
              ini: Math.round(b.ini * 100) / 100,
              fin: Math.round(b.fin * 100) / 100,
              encoger: b.encoger
            };
          }).sort(function (x, y) {
            return x.ini - y.ini;
          });
        },
        precargar: function () {
          var srcs = [FOTO];
          def.encima.concat(def.detras).forEach(function (b) {
            if (b.tipo === 'emoji') srcs.push(rutaEmoji(b.n));
            if (b.emoji) srcs.push(rutaEmoji(b.emoji));
            if (b.src) srcs.push(b.src);
            if (b.items) b.items.forEach(function (it) {
              if (it.emoji) srcs.push(rutaEmoji(it.emoji));
            });
          });
          def.comparar.forEach(function (b) {
            srcs.push(b.antes, b.ahora);
          });
          return Promise.all(srcs.filter(Boolean).map(function (s) {
            var im = new Image();
            im.src = s;
            return im.decode ? im.decode().catch(function () {
              console.warn('no carga la imagen', s);
            }) : Promise.resolve();
          }));
        },
        cues: function () {
          return def.cues.slice();
        },
        tramos: function () {
          return {
            recorte: def.detras.map(function (b) {
              return [Math.max(0, b.ini - 0.1), Math.min(def.dur, b.fin + 0.4)];
            })
          };
        },
        bloques: function () {
          return def.bloques.map(function (b) {
            return [b.ini, b.hasta, b.ws.map(function (w) {
              return w.txt;
            }).join(' ')];
          });
        }
      };
    }, [render, def]);
    useEffect(function () {
      if (render) return;
      var raf = 0;
      var paso = function () {
        var v = medioRef.current;
        if (v && !isNaN(v.currentTime)) setT(v.currentTime);
        raf = requestAnimationFrame(paso);
      };
      raf = requestAnimationFrame(paso);
      return function () {
        cancelAnimationFrame(raf);
      };
    }, [render]);
    var lienzo = /*#__PURE__*/React.createElement(Lienzo, {
      T: T,
      def: def,
      render: render,
      medioRef: medioRef,
      zonas: zonas
    });
    if (render) return /*#__PURE__*/React.createElement("div", {
      style: {
        width: ANCHO,
        height: ALTO,
        position: 'relative',
        overflow: 'hidden'
      }
    }, lienzo);
    var tr = transcripcion(def.id);
    var frase = null;
    tr.frases.forEach(function (fr) {
      if (T >= fr.ini - 0.05 && T <= fr.fin + 0.3) frase = fr;
    });
    var alternar = function () {
      var v = medioRef.current;
      if (!v) return;
      if (v.paused) {
        v.play();
        setPlaying(true);
      } else {
        v.pause();
        setPlaying(false);
      }
    };
    var ir = function (t) {
      var v = medioRef.current;
      if (v) v.currentTime = clamp(t, 0, def.dur);
      setT(t);
    };
    var marcas = def.encima.concat(def.detras, def.capitulos, def.comparar, def.rotulos).map(function (b, i) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        title: b.tipo,
        className: 'marca' + (b.tipo === 'capitulo' || b.tipo === 'dia' ? ' cap' : ''),
        style: {
          left: 100 * b.ini / def.dur + '%',
          width: Math.max(0.3, 100 * (b.fin - b.ini) / def.dur) + '%'
        }
      });
    });
    return /*#__PURE__*/React.createElement("div", {
      className: "cambio-mesa"
    }, /*#__PURE__*/React.createElement("div", {
      ref: marcoRef,
      className: "cambio-marco",
      style: {
        position: 'relative',
        aspectRatio: '9 / 16',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: ANCHO,
        height: ALTO,
        transformOrigin: '0 0',
        transform: 'scale(' + escala + ')'
      }
    }, lienzo)), /*#__PURE__*/React.createElement("div", {
      className: "cambio-lado"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cambio-controles"
    }, /*#__PURE__*/React.createElement("button", {
      className: "cambio-play",
      onClick: alternar
    }, playing ? '❚❚' : '▶'), /*#__PURE__*/React.createElement("span", {
      className: "cambio-tiempo"
    }, fmt(T), " / ", fmt(def.dur)), /*#__PURE__*/React.createElement("label", {
      className: "cambio-zonas"
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: zonas,
      onChange: function () {
        setZonas(!zonas);
      }
    }), " zonas que tapan las apps")), /*#__PURE__*/React.createElement("div", {
      className: "cambio-linea",
      onClick: function (ev) {
        var r = ev.currentTarget.getBoundingClientRect();
        ir(def.dur * (ev.clientX - r.left) / r.width);
      }
    }, marcas, /*#__PURE__*/React.createElement("div", {
      className: "cursor",
      style: {
        left: 100 * T / def.dur + '%'
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: "cambio-dice"
    }, frase ? frase.texto : '—'), /*#__PURE__*/React.createElement("ol", {
      className: "cambio-beats"
    }, def.encima.concat(def.detras, def.capitulos, def.comparar, def.rotulos).slice().sort(function (a, b) {
      return a.ini - b.ini;
    }).map(function (b, i) {
      var on = T >= b.ini && T <= b.fin;
      return /*#__PURE__*/React.createElement("li", {
        key: i,
        className: on ? 'on' : '',
        onClick: function () {
          ir(Math.max(0, b.ini - 0.3));
        }
      }, /*#__PURE__*/React.createElement("span", {
        className: "t"
      }, fmt(b.ini)), " ", /*#__PURE__*/React.createElement("b", null, b.tipo), " ", b.txt || b.texto || b.titulo || b.grande || b.nombre || b.n || b.palabra || (b.items ? b.items.map(function (x) {
        return x.texto;
      }).join(', ') : '') || (b.valor != null ? b.valor + ' ' + (b.unidad || '') : '') || (b.nota != null ? b.nota + '/' + (b.de || 10) : ''));
    }))));
  }
  function leerHash() {
    var h = String(global.location.hash || '').replace(/^#/, '');
    var partes = h.split('/');
    return {
      id: partes[0] || REGISTRO[0] && REGISTRO[0].id,
      render: partes[1] === 'render'
    };
  }
  var preparados = {};
  function App() {
    var _h = useState(leerHash);
    var ruta = _h[0],
      setRuta = _h[1];
    useEffect(function () {
      var cambio = function () {
        setRuta(leerHash());
      };
      global.addEventListener('hashchange', cambio);
      return function () {
        global.removeEventListener('hashchange', cambio);
      };
    }, []);
    var crudo = buscar(ruta.id);
    if (!crudo) return /*#__PURE__*/React.createElement("p", {
      style: {
        padding: 24
      }
    }, "No hay videos: falta cambios/", ruta.id || '<id>', "/plan.js (node compilar.js) o el #id en la direcci\xF3n.");
    var def = preparados[crudo.id] || (preparados[crudo.id] = preparar(crudo));
    if (ruta.render) return /*#__PURE__*/React.createElement(Vista, {
      key: def.id + ':r',
      def: def,
      render: true
    });
    return /*#__PURE__*/React.createElement("div", {
      className: "cambio"
    }, /*#__PURE__*/React.createElement("header", {
      className: "cambio-cabecera"
    }, /*#__PURE__*/React.createElement("div", {
      className: "marca"
    }, def.titulo), /*#__PURE__*/React.createElement("nav", {
      className: "videos"
    }, (global.CAMBIOS_LISTA || REGISTRO).map(function (d) {
      return /*#__PURE__*/React.createElement("a", {
        key: d.id,
        href: '#' + d.id,
        className: d.id === def.id ? 'actual' : ''
      }, d.titulo || d.id);
    })), /*#__PURE__*/React.createElement("div", {
      className: "sub"
    }, "vertical 1080\xD71920 \xB7 el video manda el tiempo \xB7 amarillo = lo que entra encima, rojo = apertura y cap\xEDtulos")), /*#__PURE__*/React.createElement(Vista, {
      key: def.id,
      def: def
    }));
  }
  function montar() {
    ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
  }
  global.CAMBIOS = {
    ANCHO: ANCHO,
    ALTO: ALTO,
    FPS: FPS,
    COLOR: COLOR,
    F: F,
    F_IMPACTO: F_IMPACTO,
    F_MANO: F_MANO,
    POS: POS,
    EMOJI: EMOJI,
    rutaEmoji: rutaEmoji,
    registrar: registrar,
    buscar: buscar,
    montar: montar,
    lista: function () {
      return REGISTRO.slice();
    },
    plan: plan,
    buscador: buscador,
    preparar: preparar,
    armarBloques: armarBloques,
    E: {
      Caja: Caja,
      Emoji: Emoji,
      Pastilla: Pastilla,
      Signo: Signo,
      TextoChico: TextoChico,
      TextoTinta: TextoTinta,
      LineaGigante: LineaGigante,
      Logo: Logo
    },
    mov: {
      entra: entra,
      sale: sale,
      junta: junta,
      deriva: deriva,
      back: back,
      k01: k01,
      hash: hash,
      norm: norm
    }
  };
})(window);
