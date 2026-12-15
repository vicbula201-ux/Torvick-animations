/* GENERADO por compilar.js desde largos/rumbo/plan.jsx — no editar a mano. */
/* ============================================================
   EL RUMBO DEL CANAL — plan de edicion

   Video sin guion (Torvick hablando con unos apuntes) sobre el rumbo del
   canal, el perfeccionismo y lo que viene en 2027. La grabacion cruda se corta
   con herramientas/cortar.py (largos/rumbo/cortes.json): todos los tiempos de
   aca son del CORTE y salen de la voz con t('frase', desde).

   Reglas de este video (ver STORYBOARD.md):
     - la cara manda: escenas cortas, y cuando la explicacion pide pantalla
       completa, la cara queda en una esquina (camara: 'pip');
     - los datos son SOLO los de los materiales: la curva de suscriptores es la
       captura de YouTube Studio del 11 dic 2026, digitalizada; las vistas y
       fechas salen de las capturas de YouTube; los clips son de sus videos;
     - en los momentos personales (inseguridad, presion, pasion) casi nada
       encima: un empuje lento de camara y, como mucho, una frase.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var L = global.LARGOS,
    E = L.E,
    K = L.K,
    p = L.plan,
    mov = L.mov;
  var t = L.buscador('rumbo');
  var CORTE = (global.CORTES || {}).rumbo || {
    saltos: [],
    dur: 1257.6
  };
  var FIN = CORTE.dur || 1257.6;
  var clip = function (n) {
    return K.clip('rumbo', n);
  };
  var MEDIA = 'largos/rumbo/media/';

  // la cara esta un poco a la izquierda del centro y arriba
  var CARA = [0.47, 0.4];
  var CAPS = 8;

  /* ---------- datos (de los materiales) ---------- */

  // YouTube Studio, "Crecimiento del canal", 12 dic 2025 - 11 dic 2026 (captura).
  // [dia desde el 1 ene 2026, suscriptores]
  var CURVA = [[-20, 585], [-2, 585], [10, 581], [30, 581], [45, 589], [60, 591], [75, 597], [85, 609], [95, 621], [110, 623], [125, 631], [138, 637], [143, 652], [150, 662], [153, 703], [158, 718], [163, 735], [168, 744], [172, 768], [176, 781], [180, 803], [182, 829], [186, 858], [190, 865], [200, 870], [212, 875], [225, 878], [232, 905], [238, 918], [244, 936], [258, 948], [268, 961], [272, 985], [282, 991], [292, 1007], [300, 1011], [306, 1016], [312, 1046], [320, 1068], [325, 1077], [334, 1101], [342, 1126], [350, 1150], [357, 1166], [364, 1173]];
  var FUENTE_CURVA = 'YouTube Studio · 11 dic 2026';
  var CURVA_BASE = {
    encabezado: 'Suscriptores en 2026',
    fuente: FUENTE_CURVA,
    datos: CURVA,
    dmin: -20,
    dmax: 364,
    vmin: 500,
    vmax: 1250,
    grilla: [600, 800, 1000, 1200]
  };
  var con = function (a, b) {
    return Object.assign({}, a, b);
  };

  // vistas de los videos largos (capturas de YouTube, diciembre de 2026)
  var VIDEOS = {
    masa: {
      img: MEDIA + 'miniaturas/masa.png',
      titulo: 'Masa muscular',
      vistas: 7200,
      txt: '7,2 K'
    },
    creatina: {
      img: MEDIA + 'miniaturas/creatina.png',
      titulo: 'Creatina',
      vistas: 11000,
      txt: '11 K'
    },
    disciplina: {
      img: MEDIA + 'miniaturas/disciplina.png',
      titulo: 'Disciplina',
      vistas: 121,
      txt: '121',
      color: 'rojo'
    },
    concentracion: {
      img: MEDIA + 'miniaturas/concentracion.png',
      titulo: 'Concentración',
      vistas: 46,
      txt: '46',
      color: 'rojo'
    }
  };
  var FUENTE_VISTAS = 'YouTube · dic 2026';

  /* ---------- atajos ---------- */

  // frase clave abajo, al ritmo de la voz (txt tiene que ser lo que dice)
  function dice(frase, desde, dur, o) {
    var a = t(frase, desde);
    return p.texto(a - 0.05, a + (dur || 2), frase, o);
  }
  // capitulo: la tarjeta "0n | TITULO" sobre las primeras palabras
  function cap(n, titulo, frase, desde, dur, o) {
    var a = t(frase, desde) - 0.15;
    return p.capitulo(a, a + (dur || 2.3), Object.assign({
      n: n,
      titulo: titulo,
      de: CAPS
    }, o || {}));
  }

  // movimientos de camara pedidos a mano: mandan sobre la alternancia de planos
  var CAMS = [];
  function cam(ini, fin, o) {
    var b = p.camara(ini, fin, o);
    CAMS.push(b);
    return b;
  }
  function golpe(a, b, zoom, foco) {
    return cam(a, b, {
      zoom: zoom || 1.2,
      foco: foco || CARA,
      mov: 'golpe'
    });
  }
  function suave(a, b, zoom, foco) {
    return cam(a, b, {
      zoom: zoom || 1.15,
      foco: foco || CARA,
      mov: 'suave'
    });
  }
  function empuje(a, b, cuanto) {
    return cam(a, b, {
      zoom: 1,
      mov: 'empuje',
      cuanto: cuanto || 0.08,
      foco: CARA
    });
  }

  /* ---------- encuadre: en cada salto de corte el plano alterna (se esconde el salto) ---------- */

  function encuadres(desde, hasta, reservados) {
    var out = [],
      cerca = false;
    var saltos = CORTE.saltos.filter(function (s) {
      return s > desde && s < hasta;
    });
    saltos.forEach(function (s, i) {
      cerca = !cerca;
      var fin = i + 1 < saltos.length ? saltos[i + 1] : hasta;
      if (!cerca) return;
      // si choca con un movimiento pedido a mano, ese plano queda abierto
      var choca = reservados.some(function (r) {
        return r.ini < fin && r.fin > s;
      });
      if (!choca) out.push(p.camara(s, fin, {
        zoom: 1.12,
        foco: [CARA[0], 0.42],
        mov: 'corte'
      }));
    });
    return out;
  }

  /* ---------- escenas propias de este video ---------- */

  // Tor en 2D (el dibujo de la tienda) y en 3D (su short de la primera dominada)
  function EscTor2D3D(props) {
    var T = props.T,
      at = props.at;
    var c2 = props.c2D,
      c3 = props.c3D;
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      fondo: "claro",
      dividida: props.dividida
    }, /*#__PURE__*/React.createElement(E.Pos, {
      x: 420,
      y: 470,
      e: mov.entra(T, c2, {
        dy: 60,
        blur: 10,
        dur: 0.7
      }),
      dy: mov.deriva(T, 0.2, 4)
    }, /*#__PURE__*/React.createElement("img", {
      src: "tienda/img/tor-flex.svg",
      alt: "",
      style: {
        display: 'block',
        width: 420
      }
    })), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 420,
      y: 830,
      c: c2 + 0.2,
      dir: "arriba",
      tam: 1.3
    }, "2D"), /*#__PURE__*/React.createElement(E.Flecha, {
      T: T,
      de: [700, 470],
      a: [960, 470],
      c: c3 - 0.35,
      curva: -50
    }), /*#__PURE__*/React.createElement(K.Telefono, {
      T: T,
      x: 1230,
      y: 500,
      w: 330,
      c: c3,
      clip: clip('tor-dominada'),
      bucle: true,
      giro: -12
    }), /*#__PURE__*/React.createElement(E.Rot, {
      T: T,
      x: 1230,
      y: 880,
      c: c3 + 0.35,
      dir: "arriba",
      tam: 1.3,
      fondo: "amarillo"
    }, "3D"));
  }

  // salir de la zona de confort: un monigote sale del circulo
  function EscZona(props) {
    var T = props.T,
      at = props.at;
    var cS = props.cSale;
    var k = mov.suave(global.clamp((T - cS) / 1.6, 0, 1));
    var x = 600 + k * 600;
    var pr = mov.prog(T, at + 0.1, 0.9, global.Easing.easeInOutCubic);
    return /*#__PURE__*/React.createElement(E.Escena, {
      T: T,
      at: at,
      dur: props.dur,
      fondo: "claro"
    }, /*#__PURE__*/React.createElement("svg", {
      width: 1920,
      height: 1080,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("ellipse", {
      cx: 600,
      cy: 700,
      rx: 330,
      ry: 110,
      fill: "#FFD400",
      opacity: "0.35"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: 600,
      cy: 700,
      rx: 330,
      ry: 110,
      fill: "none",
      stroke: "#14110F",
      strokeWidth: "6",
      strokeDasharray: "16 14",
      style: {
        opacity: pr
      }
    })), /*#__PURE__*/React.createElement(E.Texto, {
      T: T,
      x: 600,
      y: 870,
      c: at + 0.3,
      mono: true,
      tam: 0.9,
      mayus: true
    }, "zona de confort"), /*#__PURE__*/React.createElement(E.Figura, {
      T: T,
      x: x,
      y: 700,
      c: at + 0.2,
      tam: 330,
      pose: k > 0 && k < 1 ? 'camina' : 'depie',
      fase: (T - cS) * 1.6,
      grosor: 9
    }), T > cS + 1.4 ? /*#__PURE__*/React.createElement(E.Check, {
      T: T,
      x: 1330,
      y: 420,
      c: cS + 1.5,
      tam: 120
    }) : null);
  }

  /* =====================================================================
     EL PLAN
     ===================================================================== */

  var resto = [].concat(
  /* =====================================================
     GANCHO (0:00 - 0:16) — la frase que resume el video
     ===================================================== */
  empuje(0, t('en vez de pensar', 3), 0.06), p.texto(t('hacer que las cosas', 1.5) - 0.05, t('en vez de pensar', 3) - 0.1, 'hacer que las cosas sucedan', {
    marcadas: ['sucedan']
  }), p.texto(t('necesito hacer', 5) - 0.05, t('hay que hacer 100', 8) - 0.1, 'necesito hacer yo qué sé 10 vídeos buenos', {
    marcadas: ['10']
  }), golpe(t('hay que hacer 100', 8), t('la idea que tengo', 10), 1.22, [CARA[0] + 0.04, CARA[1]]), p.detras(t('100', 9) - 0.05, t('la idea que tengo', 10) - 0.05, '100', {
    color: 'amarillo',
    tam: 560,
    y: 360
  }), p.sonido(t('100', 9), 'golpe', 0.6),
  // titulo del video detras de el
  golpe(t('el rumbo del canal', 14) - 0.1, t('actualmente', 15), 1.12), p.detras(t('el rumbo del canal', 14) - 0.1, t('actualmente', 15) + 0.2, 'EL RUMBO\nDEL CANAL', {
    color: 'blanco',
    y: 330
  }), p.sonido(t('el rumbo del canal', 14), 'golpe', 0.55),
  /* =====================================================
     INTRO (0:16 - 1:09) — por que solo hubo Shorts
     ===================================================== */
  p.escena(t('solamente me he dedicado', 19) - 0.2, t('y no he subido', 26) - 0.1, K.EscTelefonos, {
    titulo: 'Solo Shorts de Entrena con Tor',
    marcadas: ['Shorts'],
    tamTitulo: 0.72,
    telefonos: [{
      clip: clip('tor-ironman'),
      bucle: true,
      c: t('a subir', 21.5) - 0.2
    }, {
      clip: clip('tor-dominada'),
      bucle: true,
      c: t('entrena con tor', 25) - 0.3
    }]
  }, {
    camara: 'pip',
    entra: 'zoom'
  }), dice('no he subido casi videos en formato largo', 26, 3.6, {
    marcadas: ['largo']
  }), p.titular(t('mi tiempo es finito', 35) - 0.05, t('yo trabajo normal', 37) + 0.4, 'Mi tiempo\nes finito', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['finito']
  }), p.etiqueta(t('trabajo de tiempo completo', 39) - 0.1, t('y claro todo', 48) - 0.2, 'TRABAJO DE TIEMPO COMPLETO', {
    pos: 'arribader',
    dir: 'der'
  }), dice('en mis tiempos libres', 42, 2.6, {
    marcadas: ['libres']
  }), p.lista(t('la edición de video', 50) - 0.3, t('pero también es cierto', 65) - 0.3, {
    titulo: 'Lo que toma tiempo',
    marcadas: ['tiempo'],
    camara: 'der',
    entra: 'barrido',
    items: [{
      texto: 'Edición',
      ico: 'laptop',
      t: t('edición de video', 50)
    }, {
      texto: 'Un buen guion',
      ico: 'lista',
      t: t('un buen guion', 52)
    }, {
      texto: 'Un buen tema',
      ico: 'bombillo',
      t: t('un buen tema', 53)
    }, {
      texto: 'Buen contenido',
      ico: 'capas',
      t: t('sacar un buen contenido', 54.5)
    }, {
      texto: 'Muchísimo tiempo',
      ico: 'reloj',
      t: t('muchísimo tiempo', 63.5)
    }]
  }),
  /* =====================================================
     1 · EL PERFECCIONISMO (1:09 - 2:05)
     ===================================================== */
  cap(1, 'El perfeccionismo', 'del perfeccionismo', 70), dice('sin guión fijo', 84, 2.4, {
    marcadas: ['guión']
  }), p.titular(t('es algo bueno y malo', 90) - 0.05, t('porque obviamente', 92.5) + 0.6, 'Bueno\ny malo', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['malo']
  }), dice('te preocupas por los detalles', 94, 2.6, {
    marcadas: ['detalles']
  }), golpe(t('excesivo y obsesivo', 103), t('pasa', 106), 1.2), p.detras(t('obsesivo', 104) - 0.05, t('pasa', 106) + 0.1, 'OBSESIVO', {
    color: 'amarillo'
  }), p.escena(t('vas pensando detalles', 107), t('hablo de esto', 120) - 0.15, K.EscBucle, {
    titulo: 'El bucle del perfeccionista',
    marcadas: ['perfeccionista'],
    nodos: ['Idea', 'Un detalle', 'Otro detalle', 'Antes de actuar…'],
    meta: 'ACCIÓN',
    cX: t('nunca tomas acción', 118)
  }, {
    entra: 'latigo',
    sale: 'latigo'
  }), suave(t('hablo de esto', 120), t('muchas ideas de cómo', 124), 1.16), dice('es mi caso', 121, 1.6, {
    marcadas: ['mi']
  }),
  /* =====================================================
     LOS NUMEROS (2:05 - 3:01)
     ===================================================== */
  // "ahora mismo estamos en mil 173 suscriptores a la hora que grabo este video"
  // el contador sube hasta 1.173 (captura de YouTube Studio); +588 desde el 1 ene 2026 (585 ese dia, en la misma captura)
  p.escena(t('ahora mismo estamos', 137) - 0.25, t('como empecé el año', 143) - 0.1, K.EscContador, {
    desde: 0,
    valor: 1173,
    cCuenta: t('mil 173', 138) - 0.15,
    durCuenta: 1.7,
    pip: true,
    foto: 'largos/perfil.jpg',
    nombre: 'Torvick',
    encabezado: 'Suscriptores del canal',
    fuente: FUENTE_CURVA,
    unidad: 'suscriptores',
    cEtiqueta: t('suscriptores', 140) - 0.1,
    fecha: 'HOY · 11 DIC 2026',
    cFecha: t('a la hora que grabo', 140.5),
    nota: '+588',
    nota2: 'desde el 1 de enero',
    cNota: t('lo cual pues', 142.5),
    xNota: 1250,
    yNota: 250
  }, {
    camara: 'pip',
    entra: 'zoom'
  }), p.escena(t('como empecé el año', 143) - 0.1, t('no de la manera', 150) - 0.1, K.EscCurva, con(CURVA_BASE, {
    titulo: 'Objetivo cumplido',
    marcadas: ['cumplido'],
    cTitulo: t('conseguí mi gran objetivo', 145),
    avance: [[t('como empecé el año', 143) + 0.2, -20], [t('llegar a mil', 147) + 0.6, 364]],
    meta: {
      v: 1000,
      txt: 'META 1.000',
      c: t('llegar a mil', 147) - 0.4
    }
  }), {
    camara: 'pip',
    entra: 'barrido'
  }), p.titular(t('gracias a los youtube shorts', 154) - 0.05, t('pero me hubiera', 157) + 0.8, 'Gracias a\nlos Shorts', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['Shorts']
  }), dice('más contenido largo', 159, 2.2, {
    marcadas: ['largo']
  }), p.texto(t('mi objetivo en el 2027', 163) - 0.05, t('llegar a 5000', 167) - 0.3, 'mi objetivo en el 2027', {
    marcadas: ['2027']
  }), p.escena(t('llegar a 5000', 167) - 0.25, t('estoy grabando esto', 170) - 0.05, K.EscRequisitos, {
    encabezado: 'Meta 2027',
    sub: 'a final de 2027',
    cSubs: t('5000 suscriptores', 167) - 0.2
  }, {
    camara: 'pip',
    entra: 'latigo'
  }), p.etiqueta(t('estoy grabando esto', 170) + 0.2, t('y que tendría', 175) - 0.1, '11 DE DICIEMBRE DE 2026', {
    pos: 'arribader',
    dir: 'der'
  }), dice('publicar más', 179.5, 1.6, {
    marcadas: ['más']
  }), p.texto(t('no es publicar por publicar', 181) - 0.05, t('y en mi cabeza', 184) + 0.3, 'no es publicar por publicar sino buen contenido', {
    marcadas: ['buen', 'contenido']
  }),
  /* =====================================================
     SOLO CONTRA EQUIPOS (3:01 - 3:46)
     ===================================================== */
  p.titular(t('superproducciones increíbles', 192) - 0.05, t('pero claro esa gente', 197) - 0.1, 'Super-\nproducciones', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['producciones']
  }), p.escena(t('pero claro esa gente', 197) - 0.1, t('tengo que armar', 209) - 0.15, K.EscEquipo, {
    cYo: t('soy yo solo', 204.5),
    pieYo: 'en el poco tiempo libre'
  }, {
    entra: 'barrido'
  }), p.lista(t('tengo que armar', 209) - 0.15, t('conclusión es que', 226) - 0.2, {
    titulo: 'Todo un proceso',
    marcadas: ['proceso'],
    camara: 'der',
    entra: 'latigo',
    items: [{
      texto: 'La idea',
      ico: 'bombillo',
      t: t('desde la idea', 211.5)
    }, {
      texto: 'El guion',
      ico: 'lista',
      t: t('el del guion', 212.5)
    }, {
      texto: 'Grabar',
      ico: 'celular',
      t: t('grabarlo', 217)
    }, {
      texto: 'Tomas de apoyo',
      ico: 'ojo',
      t: t('tomas de apoyo', 218)
    }, {
      texto: 'Todo, solo',
      ico: 'engranaje',
      t: t('bien, bien complejo', 222)
    }]
  }), golpe(t('tengo este dilema', 227.9), t('según mi tiempo', 229.4), 1.2), p.detras(t('tengo este dilema', 227.9) - 0.05, t('según mi tiempo', 229.4) + 0.1, 'DILEMA', {
    color: 'amarillo'
  }),
  /* =====================================================
     2 · CALIDAD O CANTIDAD (3:49 - 4:36)
     ===================================================== */
  cap(2, 'Calidad o cantidad', 'según mi tiempo', 229.4), p.escena(t('calidad o cantidad', 235) - 0.2, t('pero al mismo tiempo', 244) - 0.1, K.EscBalanza, {
    cCalidad: t('calidad o cantidad', 235),
    cCantidad: t('cantidad', 236),
    izq: 'Calidad',
    der: 'Cantidad'
  }, {
    camara: 'pip',
    entra: 'barrido'
  }), p.escena(t('simplemente tomar acción', 250) - 0.2, t('videos en mi caso', 255) - 0.1, K.EscBalanza, {
    cCalidad: t('simplemente tomar acción', 250) - 5,
    cCantidad: t('simplemente tomar acción', 250) - 4,
    cAccion: t('tomar acción constante', 251.5),
    txtAccion: 'acción constante'
  }, {
    camara: 'pip',
    entra: 'zoom'
  }), dice('vas descubriendo la fórmula', 257, 2.6, {
    marcadas: ['fórmula']
  }), p.titular(t('pero no al punto', 268.5) - 0.05, t('y ha sido mi problema', 273) - 0.1, 'Preparado,\nno perfecto', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['perfecto']
  }), golpe(t('y ha sido mi problema', 273), t('a lo largo de todo', 276), 1.18), p.caja(t('mi problema', 273.5) - 0.05, t('a lo largo de todo', 276) - 0.1, 'MI PROBLEMA'),
  /* =====================================================
     3 · MI 2026 (4:36 - 6:01)
     ===================================================== */
  cap(3, 'Mi 2026', 'a lo largo de todo este año', 276), p.escena(t('a principios de año', 280) - 0.2, t('del podcast que tenía', 299) + 0.9, K.EscLinea, {
    encabezado: 'Mi 2026',
    fuente: 'YouTube Studio',
    dmin: 0,
    dmax: 212,
    pip: true,
    avance: [[t('a principios de año', 280), 0], [t('a principios de año', 280) + 1.2, 31], [t('el podcast', 299), 31], [t('el podcast', 299) + 1.4, 102]],
    hitos: [{
      d0: 30,
      titulo: 'Operación de escoliosis: mi testimonio',
      sub: '31 ene 2026',
      clip: clip('escoliosis'),
      vertical: true,
      w: 250,
      c: t('empecé con un video', 282.5) - 0.2,
      alto: 60,
      tam: 30
    }, {
      d0: 57,
      d1: 102,
      titulo: 'Podcast: Aprendiendo a Ser Humano',
      sub: 'feb - abr 2026',
      clip: clip('podcast-2'),
      w: 470,
      c: t('el podcast', 299) + 0.1,
      alto: 110,
      x: 760,
      tam: 32
    }]
  }, {
    camara: 'pip',
    entra: 'barrido'
  }), dice('volví a tomar invitados', 305, 2.6, {
    marcadas: ['invitados']
  }), p.titular(t('grabo una hora', 312) - 0.1, t('pero', 317) + 0.6, 'Grabo 1 hora\ny saco clips', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['clips']
  }),
  // "el trabajo no era tan facil... mucha logistica, el celular, grabar, un buen lugar, buen sonido, los dos microfonos...
  // despues coger el video, cortarlo, exportarlo... era tambien un trabajo"
  p.escena(t('el trabajo no era tan', 319) - 0.2, t('y veía que bueno', 338) - 0.2, K.EscTareas, {
    ventana: {
      x: 430,
      y: 290,
      w: 600,
      c: t('el trabajo no era tan', 319),
      clip: clip('podcast-1'),
      titulo: 'Aprendiendo a Ser Humano · podcast'
    },
    nota: {
      txt: 'no era tan fácil…',
      c: t('no era tan', 320) - 0.1,
      x: 752,
      y: 150,
      tam: 1.0,
      flecha: [[900, 235], [770, 330]],
      curva: 50
    },
    tareas: [{
      txt: 'Logística',
      ico: 'lista',
      c: t('mucha logística', 323) + 0.2
    }, {
      txt: 'El celular',
      ico: 'celular',
      c: t('el celular', 324.5)
    }, {
      txt: 'Grabar',
      ico: 'grabar',
      c: t('grabar', 325.5) - 0.05
    }, {
      txt: 'Buen lugar',
      ico: 'casa',
      c: t('un buen lugar', 326) + 0.2
    }, {
      txt: 'Buen sonido',
      ico: 'auriculares',
      c: t('buen sonido', 327.5) - 0.05
    }, {
      txt: '2 micrófonos',
      ico: 'dosMicros',
      c: t('los dos micrófonos', 328.5) + 0.15
    }, {
      txt: 'Cortar',
      ico: 'tijeras',
      c: t('cortarlo', 334) - 0.05
    }, {
      txt: 'Exportar',
      ico: 'exportar',
      c: t('exportarlo', 335) - 0.05
    }],
    sello: {
      txt: 'UN TRABAJO',
      c: t('en un trabajo', 337.5) - 0.05,
      x: 880,
      y: 420,
      tam: 0.95
    }
  }, {
    camara: 'der',
    entra: 'latigo'
  }), p.texto(t('el resultado no era', 342) - 0.05, t('deje de hacer', 344) + 0.2, 'el resultado no era el que yo esperaba', {
    marcadas: ['esperaba']
  }), p.escena(t('en paralelo', 348) - 0.2, t('y medianamente bien', 356) - 0.1, K.EscTelefonos, {
    cx: 520,
    w: 380,
    telefonos: [{
      clip: clip('motivacional'),
      rotulo: 'Motivacionales',
      bucle: true,
      giro: 10
    }],
    extra: function (T) {
      return /*#__PURE__*/React.createElement(E.Texto, {
        T: T,
        x: 1000,
        y: 560,
        c: t('menos de un minuto', 354) - 0.1,
        mono: true,
        tam: 0.95,
        mayus: true
      }, "menos de un minuto");
    }
  }, {
    camara: 'der',
    entra: 'barrido'
  }), dice('no era la gran cosa', 358, 2.2, {
    marcadas: ['gran']
  }));
  var reto = [].concat(
  /* =====================================================
     EL RETO DE LAS FLEXIONES (6:01 - 7:33)
     ===================================================== */

  // "no llegaba al objetivo que queria de los mil suscriptores, o subia muy muy poquito"
  p.escena(t('no llegaba al objetivo', 363) + 0.25, t('y bueno, en instagram', 368) - 0.05, K.EscCurva, con(CURVA_BASE, {
    titulo: 'Subía muy, muy poquito',
    marcadas: ['poquito'],
    cTitulo: t('muy muy poquito', 366) - 0.6,
    avance: [[t('no llegaba al objetivo', 363) + 0.4, -20], [t('muy muy poquito', 366) + 0.6, 140]],
    meta: {
      v: 1000,
      txt: 'META 1.000',
      c: t('de los mil', 364)
    }
  }), {
    camara: 'pip'
  }),
  // "en Instagram, TikTok tambien muy muy poquito"
  dice('en Instagram, TikTok también muy muy poquito', 368, 3.2, {
    marcadas: ['poquito']
  }),
  // "hasta que se me ocurrio una idea a mitad de año"
  // (el foco va a la derecha de la cara: la cara queda a la izquierda y el titular no la toca)
  golpe(t('una idea', 374), t('no me acuerdo', 376), 1.2, [CARA[0] + 0.06, CARA[1]]), p.titular(t('una idea', 374) - 0.05, t('pero dije', 378) - 0.1, 'Una idea\na mitad\nde año', {
    lado: 'der',
    pos: [1830, 470],
    tam: 0.86,
    marcadas: ['idea']
  }),
  // "vamos a hacer algo absurdo... una idea buena y simple"
  p.detras(t('absurdo', 380) - 0.05, t('sin necesidad', 382) + 0.2, 'ABSURDO', {
    color: 'amarillo'
  }), dice('una idea buena y simple', 384, 2.3, {
    marcadas: ['simple']
  }),
  // "y comence a hacer una flexion, una flexion por cada nuevo suscriptor"
  p.escena(t('una flexión', 388) - 0.1, t('y así fue', 392) + 0.3, K.EscIgualdad, {
    titulo: '1 suscriptor = 1 flexión',
    marcadas: ['flexión'],
    cTitulo: t('una flexión', 388),
    cToques: t('por cada nuevo', 390),
    periodo: 1.0
  }, {
    entra: 'barrido'
  }),
  // "y asi fue, esa fue la serie que literalmente me catapulto"
  p.escena(t('y así fue', 392) + 0.3, t('creo que 500', 396) - 0.15, K.EscTelefonos, {
    titulo: 'La serie que me catapultó',
    marcadas: ['catapultó'],
    cTitulo: t('la serie', 393),
    telefonos: [{
      clip: clip('reto-premisa'),
      rotulo: 'Parte 1',
      bucle: true
    }, {
      clip: clip('reto-flexiones'),
      rotulo: 'Las flexiones',
      bucle: true
    }, {
      clip: clip('reto-meta-720'),
      rotulo: 'Parte 4',
      bucle: true
    }]
  }, {
    entra: 'corte'
  }),
  // "creo que 500 y tal ... a casi 900, llegando a los mil"
  p.escena(t('creo que 500', 396) - 0.15, t('y así hice', 402) - 0.1, K.EscCurva, con(CURVA_BASE, {
    titulo: 'El salto del reto',
    marcadas: ['reto'],
    cTitulo: t('creo que 500', 396) + 0.1,
    avance: [[t('creo que 500', 396), -20], [t('creo que 500', 396) + 0.9, 140], [t('a casi 900', 399) + 0.5, 200], [t('a los mil', 401) + 0.4, 300]],
    meta: {
      v: 1000,
      txt: 'META 1.000',
      c: t('creo que 500', 396)
    },
    banda: {
      d0: 143,
      d1: 190,
      c: t('creo que 500', 396) + 1.0,
      txt: 'EL RETO'
    }
  }), {
    camara: 'pip',
    entra: 'latigo'
  }),
  // "y asi hice como creo que casi 13, 14 videos"
  p.escena(t('y así hice', 402) - 0.1, t('y ahí subí', 407) - 0.15, K.EscSerie, {
    titulo: 'Vídeo tras vídeo',
    marcadas: ['tras'],
    n: 14,
    dudosas: 1,
    columnas: 7,
    cTitulo: t('y así hice', 402) + 0.1,
    cTarjetas: t('así hice', 402) + 0.3,
    paso: 0.17,
    pie: 'PARTE {n} · UNA FLEXIÓN POR SUSCRIPTOR'
  }, {
    entra: 'latigo',
    sale: 'latigo'
  }),
  // "y ahi subi los suscriptores haciendo puras flexiones"
  dice('subí los suscriptores haciendo puras flexiones', 407, 3.2, {
    marcadas: ['flexiones']
  }),
  // "videos que ni siquiera tenia microfono... con el audio del celular"
  p.escena(t('ni siquiera tenía', 411) - 0.2, t('pero bueno es como', 417) - 0.4, K.EscTelefonos, {
    cx: 380,
    w: 380,
    telefonos: [{
      clip: clip('reto-cuenta'),
      cClip: t('ni siquiera tenía', 411) - 0.2,
      giro: 10
    }],
    extra: function (T) {
      var c = t('micrófono', 412);
      return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Icono, {
        T: T,
        n: "sinMicrofono",
        x: 860,
        y: 420,
        c: c - 0.15,
        tam: 230
      }), /*#__PURE__*/React.createElement(E.Rot, {
        T: T,
        x: 860,
        y: 610,
        c: c + 0.25,
        dir: "arriba"
      }, "Sin micr\xF3fono"), /*#__PURE__*/React.createElement(E.Texto, {
        T: T,
        x: 860,
        y: 700,
        c: t('audio del celular', 413) - 0.05,
        mono: true,
        tam: 0.68
      }, "solo el audio del celular"));
    }
  }, {
    camara: 'der',
    focoCamara: [CARA[0], 0.42]
  }),
  // "es como un poco el choque..."
  suave(t('el choque', 418), t('yo tenía en mente', 420), 1.16),
  // "yo tenia en mente una lista de videos... con esta produccion. Pero la idea mas sencilla fue la que me catapulto"
  p.escena(t('como que una lista', 423) - 0.15, t('lo cual bueno', 437) - 0.25, K.EscIdea, {
    tituloPlan: 'La superproducción',
    marcadas: ['superproducción'],
    pasos: [{
      txt: 'Idea',
      ico: 'bombillo'
    }, {
      txt: 'Guion',
      ico: 'lista'
    }, {
      txt: 'Grabar',
      ico: 'grabar'
    }, {
      txt: 'Tomas',
      ico: 'capas'
    }, {
      txt: 'Edición',
      ico: 'tijeras'
    }, {
      txt: 'Miniatura',
      ico: 'tv'
    }],
    cPasos: t('lista de vídeos', 424) - 0.2,
    paso: 0.5,
    notas: [{
      txt: 'quiero hacer esto…',
      c: t('quiero hacer esto', 429),
      x: 960,
      y: 230,
      tam: 1.05,
      rot: -4
    }, {
      txt: '…y lo otro',
      c: t('quiero hacer lo otro', 429.8),
      x: 1200,
      y: 320,
      tam: 1.05,
      rot: 3
    }],
    cSimple: t('la idea más sencilla', 432),
    tituloSimple: 'LA IDEA SIMPLE',
    simple: '1 suscriptor\n= 1 flexión',
    subSimple: 'grabado con el celular',
    xSimple: 700,
    ySimple: 720,
    cCatapulta: t('me catapultó', 435) - 0.1,
    notaCatapulta: '¡me catapultó!',
    xNotaCat: 1120,
    yNotaCat: 230
  }, {
    camara: 'pip',
    entra: 'latigo'
  }),
  // "mi objetivo al final de este año si o si era llegar a los mil suscriptores"
  p.titular(t('mi objetivo al final', 439) - 0.05, t('lo cual ya', 443) - 0.15, 'Meta 2026', {
    lado: 'der',
    pos: [1830, 470],
    tam: 0.95,
    marcadas: ['2026'],
    sub: '1.000 suscriptores'
  }),
  // "lo cual ya lo logre y sobre cumplir, a ver, tengo mil 170"
  p.escena(t('lo cual ya', 443) - 0.1, t('y no se ha terminado', 448) - 0.05, K.EscMeta, {
    encabezado: 'Meta 2026',
    fuente: FUENTE_CURVA,
    meta: 1000,
    valor: 1173,
    tope: 1260,
    cBarra: t('lo cual ya', 443),
    cPasa: t('sobre cumplir', 445)
  }, {
    camara: 'pip'
  }),
  // "y no se ha terminado el año. Vamos bien."
  golpe(t('vamos bien', 450) - 0.05, t('vamos bien', 450) + 1.6, 1.2), p.caja(t('vamos bien', 450), t('vamos bien', 450) + 1.6, 'VAMOS BIEN'));
  var futuro = [].concat(
  /* =====================================================
     4 · EL FUTURO DEL CANAL (7:34 - 10:40)
     ===================================================== */
  cap(4, 'El futuro del canal', 'el futuro del canal', 454), p.escena(t('un vídeo semanal de youtube', 463) - 0.3, t('que sea perfecto', 468) - 0.1, K.EscSemanas, {
    titulo: '1 vídeo semanal',
    cLlena: t('un vídeo semanal de youtube', 463) + 0.4,
    paso: 0.045
  }, {
    camara: 'pip',
    entra: 'barrido'
  }), p.caja(t('sí o sí', 472) - 0.05, t('me gustaría hacer', 476) - 0.4, 'SÍ O SÍ: 1 POR SEMANA'),
  // "me gustaria hacer vlogs... en mi ciudad, Barranquilla, en otras ciudades, incluso mas relacionado con mi contenido deportivo"
  // la ciudad es un dibujo propio (sin fotos de terceros)
  p.escena(t('me gustaría hacer', 476.5) - 0.2, t('porque bueno yo', 486) - 0.1, K.EscCiudad, {
    titulo: 'Vlogs',
    marcadas: ['Vlogs'],
    cVlog: t('vlogs', 477.5) - 0.05,
    cCiudad: t('barranquilla', 481) - 0.2,
    txtPin: 'Barranquilla',
    cOtras: t('en otras ciudades', 482) - 0.05,
    txtOtras: 'y otras ciudades…',
    cDeporte: t('más relacionado', 484) - 0.1,
    txtDeporte: 'Contenido deportivo'
  }, {
    camara: 'izq',
    entra: 'barrido'
  }), dice('grabados desde hace mucho tiempo', 492, 2.6, {
    marcadas: ['mucho']
  }), p.escena(t('uno es el de cómo', 506) - 0.2, t('no le fue bien', 520) - 0.1, K.EscVistas, {
    fuente: FUENTE_VISTAS,
    encabezado: 'Vistas por vídeo',
    items: [con(VIDEOS.masa, {
      c: t('masa muscular', 516.5) - 0.2
    }), con(VIDEOS.creatina, {
      c: t('creatina', 517.5) - 0.2
    }), con(VIDEOS.disciplina, {
      c: t('uno es el de cómo', 506) + 0.3
    })]
  }, {
    camara: 'pip',
    entra: 'barrido'
  }), p.titular(t('youtube no entendió bien', 521) - 0.05, t('que si bien', 528) - 0.1, 'YouTube\nno entendió', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['entendió']
  }), dice('no es 100% el tema del canal', 530, 2.6, {
    marcadas: ['tema']
  }), p.escena(t('cómo tener tus mejores', 540) - 0.2, t('y comencé a editarlo', 548) - 0.1, K.EscVistas, {
    fuente: FUENTE_VISTAS,
    encabezado: 'Vistas por vídeo',
    items: [con(VIDEOS.masa, {
      c: t('cómo tener tus mejores', 540) - 0.1
    }), con(VIDEOS.creatina, {
      c: t('cómo tener tus mejores', 540)
    }), con(VIDEOS.disciplina, {
      c: t('cómo tener tus mejores', 540) + 0.1
    }), con(VIDEOS.concentracion, {
      c: t('mejorar tu concentración', 543)
    })]
  }, {
    camara: 'pip',
    entra: 'latigo'
  }), golpe(t('y efectivamente', 554.5), t('pero bueno', 556.5) + 0.4, 1.22), p.caja(t('y efectivamente', 554.5) + 0.1, t('pero bueno', 556.5) + 0.4, 'Y EFECTIVAMENTE…'), p.titular(t('hacia donde quiero llevar', 561) - 0.05, t('o sea digo', 563.5) - 0.1, '¿Hacia dónde\nva el canal?', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['canal?']
  }), p.escena(t('vídeos de mis animaciones', 567) - 0.2, t('también tengo instagram', 575) - 0.1, K.EscTelefonos, {
    titulo: 'Entrena con Tor',
    marcadas: ['Tor'],
    cx: 520,
    w: 320,
    tamTitulo: 0.7,
    tx: 520,
    ty: 120,
    telefonos: [{
      clip: clip('tor-ironman'),
      bucle: true
    }, {
      clip: clip('tor-dominada'),
      bucle: true
    }]
  }, {
    camara: 'der',
    entra: 'barrido'
  }),
  // "tambien tengo instagram y tiktok de estas animaciones" (capturas de los perfiles)
  p.escena(t('también tengo instagram', 575) - 0.1, t('pero la animación', 579) + 0.1, K.EscRedes, {
    items: [{
      src: MEDIA + 'capturas/c180707.png',
      alto: 831 / 1451,
      x: 545,
      y: 372,
      w: 820,
      c: t('también tengo instagram', 575) + 0.05,
      red: 'instagram',
      etiqueta: 'Instagram',
      arroba: '@entrenacontor',
      titulo: 'instagram.com/entrenacontor',
      rot: -1.5
    }, {
      src: MEDIA + 'capturas/c180814.png',
      alto: 733 / 1572,
      x: 575,
      y: 772,
      w: 820,
      c: t('y tiktok', 576.8) - 0.05,
      red: 'tiktok',
      etiqueta: 'TikTok',
      arroba: '@entrenacontor',
      titulo: 'tiktok.com/@entrenacontor',
      rot: 1
    }]
  }, {
    camara: 'der'
  }), p.escena(t('un avatar en 2D', 585) - 0.2, t('y las he subido aquí', 590) + 0.2, EscTor2D3D, {
    c2D: t('un avatar en 2D', 585) - 0.1,
    c3D: t('luego en 3D', 586.8)
  }, {
    camara: 'pip',
    entra: 'zoom'
  }), p.etiqueta(t('con IA', 593) - 0.1, t('también me ha hecho', 599) - 0.2, 'HECHO CON IA', {
    pos: 'arribader',
    dir: 'der'
  }), p.dato(t('de 2 a 3 suscriptores', 601.5) - 0.2, t('pero si me siento', 605) + 0.2, {
    lado: 'der',
    filas: [{
      etiqueta: 'Crecimiento modesto',
      valor: '2 - 3',
      unidad: 'suscriptores'
    }, {
      etiqueta: 'De a poco',
      valor: '1',
      unidad: 'vídeo diario'
    }]
  }), p.titular(t('un poquito estancado', 608) - 0.05, t('porque los videos', 613) - 0.2, 'Un poquito\nestancado', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['estancado']
  }),
  // "los videos de youtube tampoco me despegan con mucho mas de mil visitas, 2000" (captura de la grilla de Shorts)
  p.escena(t('porque los videos', 613) - 0.15, t('necesito hacer', 619.5) - 0.1, K.EscRedes, {
    items: [{
      src: MEDIA + 'capturas/c181107.png',
      alto: 503 / 865,
      x: 560,
      y: 560,
      w: 900,
      c: t('porque los videos', 613) + 0.1,
      red: 'youtube',
      etiqueta: 'YouTube',
      titulo: 'youtube.com/@Eltorvick · Shorts',
      rot: -1,
      // las vistas de 1.000 o mas, una tras otra
      resaltar: [[0, 0], [1, 0], [2, 0], [4, 0], [5, 0], [0, 1], [2, 1], [4, 1], [5, 1]].map(function (q, i) {
        return {
          x: (68 + 133 * q[0]) / 865 - 0.004,
          y: q[1] ? 0.962 : 0.469,
          w: 0.078,
          h: 0.032,
          c: t('mucho más de mil', 616) + 0.15 + i * 0.09
        };
      })
    }],
    notas: [{
      txt: '1.000 – 2.000 visitas',
      c: t('2000', 617.5) - 0.1,
      x: 560,
      y: 210,
      tam: 1.2,
      color: 'rojo',
      rot: -3
    }]
  }, {
    camara: 'der',
    entra: 'barrido'
  }), p.lista(t('volver quizás al tema', 621.5) - 0.2, t('porque como dije', 630) - 0.2, {
    titulo: 'Volver al origen',
    marcadas: ['origen'],
    camara: 'der',
    entra: 'barrido',
    items: [{
      texto: 'Nutrición',
      ico: 'plato',
      t: t('nutrición', 625)
    }, {
      texto: 'Entrenamiento',
      ico: 'mancuerna',
      t: t('entrenamiento', 626)
    }, {
      texto: 'Descanso',
      ico: 'cama',
      t: t('descanso', 627)
    }]
  }), p.caja(t('es llegar a los 5.000', 636) - 0.05, t('también', 640) + 0.2, 'META: 5.000 SUSCRIPTORES'),
  /* =====================================================
     5 · MI YO NATURAL (10:40 - 12:05)
     ===================================================== */
  cap(5, 'Cambiar el chip', 'es cambiar un poco el chip', 641), empuje(t('la libertad de expresarme', 652), t('porque cuando uno graba', 663.5), 0.07), dice('como yo soy', 656, 1.8, {
    marcadas: ['soy']
  }), dice('sobreexalta las cosas', 666.5, 2.2, {
    marcadas: ['sobreexalta']
  }),
  // la parodia del video "gritado"
  cam(t('estos son los tres pasos', 673.5) - 0.05, t('como que todo eso', 681), {
    zoom: 1.38,
    foco: [CARA[0], 0.42],
    mov: 'golpe'
  }), p.flash(t('estos son los tres pasos', 673.5) - 0.05), p.detras(t('estos son los tres pasos', 673.5) - 0.05, t('y si no lo haces', 678) - 0.05, '3 PASOS', {
    fondo: 'rayos',
    color: 'amarillo',
    contorno: true,
    fuente: 'cond',
    italica: true,
    y: 300,
    tam: 400
  }), p.sacudida(t('tres pasos', 674.5), 16), p.sonido(t('tres pasos', 674.5), 'golpe', 0.7), p.capa(t('tres pasos', 674.5) + 0.3, t('y si no lo haces', 678) - 0.1, K.CapaFlechas, {
    flechas: [{
      de: [250, 900],
      a: [600, 640],
      c: t('tres pasos', 674.5) + 0.35
    }, {
      de: [1670, 900],
      a: [1320, 640],
      c: t('tres pasos', 674.5) + 0.5
    }]
  }), p.caja(t('para bajar de peso', 676.5) - 0.15, t('y si no lo haces', 678) - 0.1, 'PARA BAJAR DE PESO', {
    fondo: 'blanco',
    rot: -3,
    pos: [960, 900]
  }), p.sacudida(t('y si no lo haces', 678), 14), p.detras(t('y si no lo haces', 678) - 0.05, t('como que todo eso', 681) - 0.05, '¡¡SI NO LO HACES!!', {
    fondo: 'rayos',
    alarma: t('y si no lo haces', 678) - 0.05,
    color: 'blanco',
    contorno: true,
    fuente: 'cond',
    italica: true,
    y: 165,
    tam: 200
  }), p.capa(t('las consecuencias', 680) - 0.15, t('como que todo eso', 681) - 0.05, K.CapaSello, {
    txt: '¡CONSECUENCIAS!',
    x: 960,
    y: 880,
    rot: -7,
    tam: 1.3
  }), p.sonido(t('como que todo eso', 681), 'whoosh', 0.5), p.titular(t('no es mi yo natural', 685.5) - 0.05, t('igual en los videos', 696) - 0.1, 'Mi yo natural', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['natural'],
    sub: 'reflexivo · pausado',
    cSub: t('reflexivo', 689)
  }), dice('sin guión ni nada hablando con unos apuntes', 702, 3.4, {
    marcadas: ['apuntes']
  }), p.escena(t('tanto en formato vertical', 709) - 0.2, t('siento que también la práctica', 713) + 0.6, K.EscTelefonos, {
    cx: 520,
    w: 300,
    telefonos: [{
      clip: clip('motivacional'),
      rotulo: 'Vertical',
      bucle: true,
      c: t('formato vertical', 709.5) - 0.2
    }],
    extra: function (T) {
      return /*#__PURE__*/React.createElement(K.Ventana, {
        T: T,
        x: 1060,
        y: 430,
        w: 700,
        c: t('formato así horizontal', 711) - 0.2,
        clip: clip('disciplina'),
        bucle: true,
        titulo: "youtube.com \xB7 Disciplina"
      });
    }
  }, {
    camara: 'pip',
    entra: 'barrido'
  }), p.titular(t('sentirme menos inseguro', 719) - 0.05, t('simplemente hay que', 725) - 0.2, 'Menos\ninseguro', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['inseguro']
  }),
  /* =====================================================
     100 VIDEOS (12:05 - 12:32)
     ===================================================== */
  p.escena(t('en vez de pensar', 728.5) - 0.2, t('y eventualmente', 739) - 0.1, K.EscCien, {
    c10: t('10 vídeos buenos', 732) - 0.2,
    c100: t('hay que hacer 100', 733.5),
    pie: 'NO IMPORTA SI SON BUENOS O MALOS'
  }, {
    camara: 'pip',
    entra: 'barrido'
  }), dice('la práctica y la repetición constante', 740, 2.8, {
    marcadas: ['repetición']
  }));
  var serio = [].concat(
  /* =====================================================
     6 · TOMARLO EN SERIO (12:32 - 14:14)
     ===================================================== */
  cap(6, 'Tomarlo en serio', 'claro en mi posición', 752), empuje(t('tengo como digo un trabajo normal', 755), t('a no ser que esto', 767), 0.07), p.titular(t('otra paradoja', 776.5) - 0.05, t('porque bueno obviamente', 784) - 0.1, 'La paradoja', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['paradoja'],
    sub: 'creer sin resultados todavía'
  }), p.texto(t('muy poco resultado de tanto esfuerzo', 793) - 0.05, t('pero en mi caso', 797.5) - 0.1, 'muy poco resultado de tanto esfuerzo', {
    marcadas: ['resultado', 'esfuerzo']
  }), dice('logré mi objetivo personal', 803, 2.6, {
    marcadas: ['logré']
  }), p.escena(t('para llegar a esos 5000', 810) - 0.2, t('cosa que también es', 823.5) - 0.1, K.EscRequisitos, {
    encabezado: 'Mi próximo objetivo',
    cSubs: t('para llegar a esos', 809.8) + 0.2,
    cHoras: t('4000 horas de reproducción', 815)
  }, {
    camara: 'pip',
    entra: 'latigo'
  }), p.caja(t('gran reto', 826.5) - 0.05, t('y eso hay que', 827.5) + 0.5, 'UN GRAN RETO'), dice('tomarse más en serio esto', 830.5, 2.4, {
    marcadas: ['serio']
  }), p.titular(t('como si fuese un trabajo más', 848) - 0.05, t('y tomárselo con la seriedad', 854) - 0.1, 'Como un\ntrabajo más', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['trabajo']
  }),
  /* =====================================================
     7 · SALIR DE MI ZONA DE CONFORT (14:14 - 16:57)
     momento personal: casi nada encima
     ===================================================== */
  empuje(t('y tomárselo con la seriedad', 854), t('he ido como que poco', 874), 0.08), p.caja(t('quitándome esa inseguridad', 876) - 0.05, t('ahora que estoy', 881) + 0.3, 'QUITÁNDOME LA INSEGURIDAD'), cap(7, 'Salir de mi zona de confort', 'aquí voy a tocar otro tema', 886), empuje(t('yo socialmente', 889), t('a qué me refiero', 894.5), 0.07), p.lista(t('soy un ultra ñoño', 902) - 0.2, t('pero salir a la calle', 914) - 0.2, {
    titulo: 'Ultra ñoño',
    marcadas: ['ñoño'],
    camara: 'der',
    entra: 'barrido',
    items: [{
      texto: 'Leer',
      ico: 'libro',
      t: t('le gusta leer', 904)
    }, {
      texto: 'Educarse',
      ico: 'bombillo',
      t: t('le gusta educarse', 905.5)
    }, {
      texto: 'La IA',
      ico: 'engranaje',
      t: t('le gusta la', 907) + 0.3
    }, {
      texto: 'YouTube en su cuarto',
      ico: 'laptop',
      t: t('su cuarto viendo youtube', 911.5)
    }]
  }), empuje(t('pero salir a la calle', 914), t('y claro en un trabajo', 929), 0.07), dice('hablar al público', 932, 2.2, {
    marcadas: ['público']
  }), empuje(t('hablarle a la gente', 947), t('supongo que más allá', 964), 0.07), p.escena(t('debo salir de mi zona', 977.5) - 0.2, t('y también hacer cosas', 985.5) - 0.1, EscZona, {
    cSale: t('salir de mi zona de confort', 978) + 0.2
  }, {
    camara: 'pip',
    entra: 'barrido'
  }), dice('no es llegar por llegar', 987.5, 2.2, {
    marcadas: ['llegar']
  }), golpe(t('arte no porque', 997.8), t('al fin y al cabo', 999), 1.18), p.detras(t('arte no porque', 997.8) - 0.05, t('al fin y al cabo', 999) + 0.2, 'ARTE', {
    color: 'amarillo'
  }), empuje(t('me apasiona es la', 1007), t('he tratado de quitarme', 1018), 0.09), p.caja(t('esto me apasiona', 1010.5) - 0.05, t('y ha sido todo', 1013) + 1.2, 'ESTO ME APASIONA'),
  /* =====================================================
     8 · SIN PRESION, CON DISCIPLINA (16:58 - 18:49)
     ===================================================== */
  cap(8, 'Menos presión, más disciplina', 'he tratado de quitarme', 1018), p.texto(t('esto tiene que pegar', 1034) - 0.05, t('esto tiene que irle', 1036) + 1.4, 'esto tiene que pegar, esto tiene que irle bien', {
    marcadas: ['pegar']
  }), empuje(t('le he ido bajando', 1047), t('quién sabe', 1063.5), 0.08), dice('disfrutar más el presente', 1050.8, 2.4, {
    marcadas: ['presente']
  }), p.caja(t('lento sí pero seguro', 1057.5) - 0.05, t('y quién sabe', 1062) + 0.4, 'LENTO, PERO SEGURO'), empuje(t('quién sabe', 1063.5), t('pero lo que sí siento', 1076), 0.06), p.titular(t('quiero tener disciplina', 1084) - 0.05, t('porque tengo la concepción', 1087.5) + 0.6, 'Más disciplina\nde la normal', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['disciplina']
  }), dice('siempre se puede ser mejor', 1103, 2.4, {
    marcadas: ['mejor']
  }),
  // "hay cosas en las que uno tiene ciertas resistencias mentales... tu mente te va a decir no lo hagas, pero hay que hacerlo,
  // ya esta, punto y final, y ahi esta el crecimiento, ahi esta el avance": el tira y afloja con la mente, la cuerda se corta
  // y llega a su cartel (progresar, avanzar, buen contenido)
  p.escena(t('ciertas resistencias', 1110) - 0.25, t('bueno', 1129.5) - 0.6, K.EscMente, {
    titulo: 'Resistencias mentales',
    marcadas: ['mentales'],
    cTitulo: t('ciertas resistencias', 1110),
    cCartel: t('no es más que hacer', 1112) + 0.2,
    carteles: [{
      txt: 'Progresar',
      c: t('el crecimiento', 1125) + 0.1
    }, {
      txt: 'Avanzar',
      c: t('el avance', 1126) + 0.2
    }, {
      txt: 'Buen contenido',
      c: t('el avance', 1126) + 0.75
    }],
    notas: [{
      txt: 'te va a costar…',
      c: t('te va a costar', 1117.5),
      s: t('tu mente', 1118.8) + 0.4,
      x: 560,
      y: 300,
      color: 'rojo',
      tam: 1.1,
      rot: -4
    }],
    cMente: t('tu mente', 1118.8),
    txtMente: 'TU MENTE',
    cNo: t('no lo hagas', 1119.8) - 0.15,
    no: '¡No lo hagas!',
    cHay: t('pero hay que hacerlo', 1121.4),
    si: '¡Hay que hacerlo!',
    cCorta: t('punto y final', 1123.3) - 0.05,
    sello: {
      txt: 'PUNTO Y FINAL',
      s: t('y ahí está el crecimiento', 1124.4) + 0.5,
      x: 560,
      y: 330
    },
    cCamina: t('y ahí está el crecimiento', 1124.4),
    cFin: t('el avance', 1126) + 0.8
  }, {
    camara: 'der',
    entra: 'barrido'
  }));
  var cierre = [].concat(
  /* =====================================================
     2027 (18:49 - 19:40)
     ===================================================== */
  p.titular(t('este año que comienza', 1142) - 0.05, t('que temática', 1146.5) - 0.2, 'Lo que viene\nen 2027', {
    lado: 'der',
    pos: [1830, 470],
    marcadas: ['2027']
  }), p.lista(t('que temática puede ver', 1146.5) - 0.2, t('lo he utilizado también', 1158) - 0.1, {
    titulo: 'En este canal',
    marcadas: ['canal'],
    camara: 'der',
    entra: 'barrido',
    items: [{
      texto: 'Nutrición',
      ico: 'plato',
      t: t('nutrición', 1149.5)
    }, {
      texto: 'Entrenamiento',
      ico: 'mancuerna',
      t: t('entrenamiento', 1151)
    }, {
      texto: 'Descanso',
      ico: 'cama',
      t: t('descanso', 1152)
    }, {
      texto: 'Cuidado del cuerpo',
      ico: 'corazon',
      t: t('cuidado del cuerpo', 1153)
    }, {
      texto: 'Inteligencia artificial',
      ico: 'engranaje',
      t: t('amante de la', 1156) + 0.6
    }]
  }), p.escena(t('lo he utilizado también', 1158) - 0.1, t('por ejemplo con las', 1172) - 0.1, K.EscTelefonos, {
    cx: 440,
    w: 330,
    telefonos: [{
      clip: clip('tor-ironman'),
      rotulo: 'Animaciones de Tor',
      bucle: true,
      giro: 10
    }],
    extra: function (T) {
      return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(E.Icono, {
        T: T,
        n: "engranaje",
        x: 880,
        y: 330,
        c: t('para tener sistemas', 1162.5),
        tam: 200
      }), /*#__PURE__*/React.createElement(E.Rot, {
        T: T,
        x: 880,
        y: 520,
        c: t('sistemas', 1163.5),
        dir: "arriba",
        tam: 1.1
      }, "Sistemas"), /*#__PURE__*/React.createElement(E.Texto, {
        T: T,
        x: 880,
        y: 620,
        c: t('más eficiente', 1168.4),
        mono: true,
        tam: 0.85,
        mayus: true
      }, "m\xE1s eficiente"));
    }
  }, {
    camara: 'der',
    entra: 'latigo'
  }),
  /* =====================================================
     LLAMADO (19:40 - 20:39) Y PANTALLA FINAL
     ===================================================== */
  p.texto(t('transparente honesto', 1189) - 0.05, t('sobre mis miedo', 1195.5), 'transparente, honesto, sin guión ni nada', {
    marcadas: ['honesto']
  }), p.suscribete(t('suscríbete a', 1204.8) - 0.6, t('me apoyarías', 1207) + 2.2), dice('la constancia y disciplina', 1223.5, 2.6, {
    marcadas: ['constancia', 'disciplina']
  }),
  // "dale like, compartelo con un amigo": el cursor da like, comparte y el avion de papel llega a un amigo
  p.capa(t('dale like', 1230) - 0.45, t('y estate atento', 1233) + 0.2, K.CapaLike, {
    cLike: t('like', 1230.4) + 0.02,
    cCompartir: t('compártelo', 1231) + 0.05,
    cAmigo: t('un amigo', 1232) + 0.15,
    amigo: 'un amigo'
  }), p.escena(t('contenido afina', 1239.4) - 0.1, FIN, K.EscFinal, {}, {
    camara: 'izq',
    entra: 'barrido',
    sale: 'corte'
  }));
  var manos = [].concat(resto, reto, futuro, serio, cierre);
  var plan = [].concat(encuadres(16, 1239, CAMS), manos);
  L.registrar({
    id: 'rumbo',
    titulo: 'El rumbo del canal',
    video: 'largos/rumbo/media/fuente.mp4',
    // el microfono va delante de los rayos de la parodia (el recorte de la persona no lo toma)
    recorteExtra: [[0.443, 0.635, 0.532, 1, 673.9, 682.1], [0.45, 0.88, 0.575, 1, 673.9, 682.1]],
    plan: plan
  });
})(window);
