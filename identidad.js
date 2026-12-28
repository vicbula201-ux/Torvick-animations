/* GENERADO por compilar.js desde identidad.jsx — no editar a mano. */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ============================================================
   IDENTIDAD — window.IDENTIDAD: imagenes fijas de la marca, en el mismo
   estilo pizarra que los reels (paleta de cinco, trazo INK grueso).

   <IDENTIDAD.Perfil variante="amarillo" | "negro" />   foto de perfil 1080x1080
       (Instagram y TikTok la recortan en circulo: todo va dentro del circulo)
   <IDENTIDAD.Destacada tipo alto />   portada de historia destacada
       tipo: 'entreno' (mancuerna) | 'nutricion' (manzana) | 'top3' (podio) | 'ciencia'
             (matraz: mitos) | 'calistenia' (colgado de la barra) | 'suplementos' (shaker)
             | 'habitos' (calendario con vistos) | 'ysi' (globo con ?) | 'biomecanica'
             (brazo con el angulo del codo) | 'descanso' (luna) | 'humor' (Tor muerto de risa)
             | 'zombis' (zombi: Apocalipsis Fit) | 'guias' (libro) | 'colabs'
             (Tor y un invitado); alto 1920 (historia) o 1080 (cuadrada). NOMBRES[tipo] es
             el nombre que va debajo en Instagram (el orden de ICONOS es el sugerido)
   <IDENTIDAD.Icono tipo s />   el icono suelto (viewBox 400x400)
   <IDENTIDAD.Pregunta />   historia 1080x1920: Tor señala el hueco (y 640-1060) de la caja de preguntas
   <IDENTIDAD.Maqueta />   vista previa de la cabecera del perfil con la bio y las destacadas

   identidad.html las muestra; herramientas/imagenes.js las exporta a PNG.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var P = global.P,
    TOR = global.TOR;
  var C = P.C;
  var BLANCO = '#ffffff';
  var TRAZO = {
    stroke: C.INK,
    strokeWidth: 22,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };

  /* ---------------- iconos (400x400) ---------------- */

  function Mancuerna() {
    return /*#__PURE__*/React.createElement("g", {
      transform: "rotate(-35 200 200)"
    }, /*#__PURE__*/React.createElement("rect", _extends({
      x: 86,
      y: 184,
      width: 228,
      height: 32,
      rx: 14,
      fill: BLANCO
    }, TRAZO)), /*#__PURE__*/React.createElement("rect", _extends({
      x: 56,
      y: 142,
      width: 40,
      height: 116,
      rx: 14,
      fill: C.GRY
    }, TRAZO)), /*#__PURE__*/React.createElement("rect", _extends({
      x: 304,
      y: 142,
      width: 40,
      height: 116,
      rx: 14,
      fill: C.GRY
    }, TRAZO)), /*#__PURE__*/React.createElement("rect", _extends({
      x: 98,
      y: 118,
      width: 52,
      height: 164,
      rx: 16,
      fill: C.YEL
    }, TRAZO)), /*#__PURE__*/React.createElement("rect", _extends({
      x: 250,
      y: 118,
      width: 52,
      height: 164,
      rx: 16,
      fill: C.YEL
    }, TRAZO)));
  }
  function Manzana() {
    var cuerpo = 'M 200 132 C 160 100 90 110 88 186 C 86 258 134 324 172 324 ' + 'C 186 324 192 314 200 314 C 208 314 214 324 228 324 C 266 324 314 258 312 186 ' + 'C 310 110 240 100 200 132 Z';
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
      d: cuerpo,
      fill: C.GRN
    }, TRAZO)), /*#__PURE__*/React.createElement("path", {
      d: "M 128 196 C 128 168 140 152 160 146",
      fill: "none",
      stroke: BLANCO,
      strokeWidth: 18,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 200 132 Q 194 104 210 76",
      fill: "none"
    }, TRAZO)), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 214 104 C 232 68 276 62 296 74 C 280 106 240 116 214 104 Z",
      fill: C.YEL
    }, TRAZO)));
  }
  function Luna() {
    var z = function (x, y, s) {
      return 'M ' + x + ' ' + y + ' L ' + (x + s) + ' ' + y + ' L ' + x + ' ' + (y + s) + ' L ' + (x + s) + ' ' + (y + s);
    };
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
      d: "M 214 84 A 128 128 0 1 0 324 262 A 104 104 0 1 1 214 84 Z",
      fill: C.YEL
    }, TRAZO)), /*#__PURE__*/React.createElement("path", _extends({
      d: z(262, 128, 52),
      fill: "none"
    }, TRAZO, {
      strokeWidth: 18
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: z(318, 72, 36),
      fill: "none"
    }, TRAZO, {
      strokeWidth: 16
    })));
  }
  function Shaker() {
    var izq = function (y) {
      return 132 + (y - 150) * 16 / 190;
    };
    var der = function (y) {
      return 268 - (y - 150) * 16 / 190;
    };
    var liquido = 'M ' + izq(236) + ' 236 L ' + der(236) + ' 236 L 252 326 Q 250 340 236 340 L 164 340 Q 150 340 148 326 Z';
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
      d: "M 132 150 L 268 150 L 252 326 Q 250 340 236 340 L 164 340 Q 150 340 148 326 Z",
      fill: BLANCO
    }, TRAZO)), /*#__PURE__*/React.createElement("path", {
      d: liquido,
      fill: C.YEL,
      stroke: "none"
    }), /*#__PURE__*/React.createElement("path", _extends({
      d: 'M ' + (izq(236) + 10) + ' 236 L ' + (der(236) - 10) + ' 236'
    }, TRAZO, {
      strokeWidth: 14
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 132 150 L 268 150 L 252 326 Q 250 340 236 340 L 164 340 Q 150 340 148 326 Z",
      fill: "none"
    }, TRAZO)), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 226 176 L 250 176 M 230 204 L 248 204",
      fill: "none"
    }, TRAZO, {
      strokeWidth: 14
    })), /*#__PURE__*/React.createElement("rect", _extends({
      x: 118,
      y: 110,
      width: 164,
      height: 44,
      rx: 14,
      fill: C.GRY
    }, TRAZO)), /*#__PURE__*/React.createElement("rect", _extends({
      x: 168,
      y: 68,
      width: 52,
      height: 46,
      rx: 12,
      fill: BLANCO
    }, TRAZO)), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 220 82 Q 260 82 260 112",
      fill: "none"
    }, TRAZO, {
      strokeWidth: 16
    })));
  }
  var NUM = "'Archivo Black', sans-serif";

  // estrella de cinco puntas centrada en (cx, cy)
  function estrella(cx, cy, r1, r2) {
    var d = '';
    for (var k = 0; k < 10; k++) {
      var a = (-90 + k * 36) * Math.PI / 180,
        r = k % 2 ? r2 : r1;
      d += (k ? ' L ' : 'M ') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1);
    }
    return d + ' Z';
  }

  // top 3: el podio con su estrella
  function Podio() {
    var num = {
      fontFamily: NUM,
      textAnchor: 'middle',
      fill: C.INK
    };
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
      d: estrella(200, 96, 48, 21),
      fill: C.YEL
    }, TRAZO, {
      strokeWidth: 16
    })), /*#__PURE__*/React.createElement("rect", _extends({
      x: 60,
      y: 222,
      width: 100,
      height: 114,
      rx: 10,
      fill: BLANCO
    }, TRAZO)), /*#__PURE__*/React.createElement("rect", _extends({
      x: 240,
      y: 254,
      width: 100,
      height: 82,
      rx: 10,
      fill: C.GRY
    }, TRAZO)), /*#__PURE__*/React.createElement("rect", _extends({
      x: 150,
      y: 166,
      width: 100,
      height: 170,
      rx: 10,
      fill: C.YEL
    }, TRAZO)), /*#__PURE__*/React.createElement("text", _extends({
      x: 200,
      y: 262,
      fontSize: 70
    }, num), "1"), /*#__PURE__*/React.createElement("text", _extends({
      x: 110,
      y: 300,
      fontSize: 56
    }, num), "2"), /*#__PURE__*/React.createElement("text", _extends({
      x: 290,
      y: 320,
      fontSize: 48
    }, num), "3"));
  }

  // ciencia / mitos: el matraz con burbujas
  function Matraz() {
    var cuerpo = 'M 172 150 L 172 100 L 228 100 L 228 150 L 306 300 Q 318 332 284 332 L 116 332 Q 82 332 94 300 Z';
    var liquido = 'M 127 236 L 273 236 L 306 300 Q 318 332 284 332 L 116 332 Q 82 332 94 300 Z';
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
      d: cuerpo,
      fill: BLANCO
    }, TRAZO)), /*#__PURE__*/React.createElement("path", {
      d: liquido,
      fill: C.YEL,
      stroke: "none"
    }), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 138 236 L 262 236"
    }, TRAZO, {
      strokeWidth: 14
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: cuerpo,
      fill: "none"
    }, TRAZO)), /*#__PURE__*/React.createElement("circle", _extends({
      cx: 172,
      cy: 288,
      r: 15,
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 12
    })), /*#__PURE__*/React.createElement("circle", _extends({
      cx: 228,
      cy: 304,
      r: 9,
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 10
    })), /*#__PURE__*/React.createElement("circle", _extends({
      cx: 214,
      cy: 198,
      r: 12,
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 11
    })), /*#__PURE__*/React.createElement("circle", _extends({
      cx: 190,
      cy: 164,
      r: 7,
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 9
    })), /*#__PURE__*/React.createElement("rect", _extends({
      x: 154,
      y: 70,
      width: 92,
      height: 34,
      rx: 12,
      fill: C.GRY
    }, TRAZO)));
  }

  // calistenia: alguien colgado de la barra
  function Barra() {
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
      d: "M 74 84 L 74 44 M 326 84 L 326 44"
    }, TRAZO)), /*#__PURE__*/React.createElement("rect", _extends({
      x: 52,
      y: 70,
      width: 296,
      height: 30,
      rx: 15,
      fill: BLANCO
    }, TRAZO)), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 146 98 L 168 210 M 254 98 L 232 210"
    }, TRAZO, {
      strokeWidth: 30
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 188 300 L 182 352 M 212 300 L 218 352"
    }, TRAZO, {
      strokeWidth: 28
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 156 206 L 244 206 L 226 290 L 174 290 Z",
      fill: C.YEL
    }, TRAZO, {
      strokeWidth: 18
    })), /*#__PURE__*/React.createElement("rect", _extends({
      x: 172,
      y: 280,
      width: 56,
      height: 34,
      rx: 9,
      fill: C.GRY
    }, TRAZO, {
      strokeWidth: 16
    })), /*#__PURE__*/React.createElement("circle", _extends({
      cx: 200,
      cy: 160,
      r: 36,
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 18
    })), /*#__PURE__*/React.createElement("circle", _extends({
      cx: 146,
      cy: 86,
      r: 20,
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 14
    })), /*#__PURE__*/React.createElement("circle", _extends({
      cx: 254,
      cy: 86,
      r: 20,
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 14
    })));
  }

  // habitos: el calendario con vistos y una X
  function Calendario() {
    var celdas = [['si', 0, 0], ['si', 1, 0], ['no', 2, 0], ['si', 0, 1], ['si', 1, 1], ['', 2, 1]];
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", _extends({
      x: 66,
      y: 96,
      width: 268,
      height: 240,
      rx: 24,
      fill: BLANCO
    }, TRAZO)), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 66 160 L 334 160 L 334 120 Q 334 96 310 96 L 90 96 Q 66 96 66 120 Z",
      fill: C.YEL
    }, TRAZO)), /*#__PURE__*/React.createElement("rect", _extends({
      x: 118,
      y: 64,
      width: 24,
      height: 56,
      rx: 10,
      fill: C.GRY
    }, TRAZO, {
      strokeWidth: 14
    })), /*#__PURE__*/React.createElement("rect", _extends({
      x: 258,
      y: 64,
      width: 24,
      height: 56,
      rx: 10,
      fill: C.GRY
    }, TRAZO, {
      strokeWidth: 14
    })), celdas.map(function (c, i) {
      var x = 92 + c[1] * 76,
        y = 180 + c[2] * 72,
        cx = x + 32,
        cy = y + 30;
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("rect", _extends({
        x: x,
        y: y,
        width: 64,
        height: 60,
        rx: 12,
        fill: BLANCO
      }, TRAZO, {
        strokeWidth: 10
      })), c[0] === 'si' ? /*#__PURE__*/React.createElement("path", {
        d: 'M ' + (cx - 16) + ' ' + (cy + 1) + ' L ' + (cx - 4) + ' ' + (cy + 13) + ' L ' + (cx + 17) + ' ' + (cy - 12),
        fill: "none",
        stroke: C.GRN,
        strokeWidth: 13,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }) : null, c[0] === 'no' ? /*#__PURE__*/React.createElement("path", {
        d: 'M ' + (cx - 13) + ' ' + (cy - 13) + ' L ' + (cx + 13) + ' ' + (cy + 13) + ' M ' + (cx + 13) + ' ' + (cy - 13) + ' L ' + (cx - 13) + ' ' + (cy + 13),
        fill: "none",
        stroke: C.RED,
        strokeWidth: 13,
        strokeLinecap: "round"
      }) : null);
    }));
  }

  // ¿y si...?: el globo con la pregunta
  function Pregunta() {
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
      d: "M 98 88 L 302 88 Q 336 88 336 122 L 336 250 Q 336 284 302 284 L 196 284 L 138 336 L 146 284 L 98 284 Q 64 284 64 250 L 64 122 Q 64 88 98 88 Z",
      fill: BLANCO
    }, TRAZO)), /*#__PURE__*/React.createElement("text", {
      x: 200,
      y: 256,
      textAnchor: "middle",
      fontFamily: NUM,
      fontSize: 186,
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 16,
      strokeLinejoin: "round",
      paintOrder: "stroke"
    }, "?"));
  }

  // guias: el libro abierto
  function Libro() {
    var lineas = [0, 1, 2, 3].map(function (k) {
      var d = k * 38;
      return 'M 108 ' + (150 + d) + ' Q 140 ' + (144 + d) + ' 176 ' + (158 + d) + ' M 224 ' + (158 + d) + ' Q 260 ' + (144 + d) + ' 292 ' + (150 + d);
    }).join(' ');
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
      d: "M 200 150 Q 136 116 56 128 L 56 322 Q 136 310 200 342 Q 264 310 344 322 L 344 128 Q 264 116 200 150 Z",
      fill: C.YEL
    }, TRAZO)), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 200 132 Q 144 94 80 104 L 80 298 Q 144 290 200 322 Z",
      fill: BLANCO
    }, TRAZO)), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 200 132 Q 256 94 320 104 L 320 298 Q 256 290 200 322 Z",
      fill: BLANCO
    }, TRAZO)), /*#__PURE__*/React.createElement("path", {
      d: lineas,
      fill: "none",
      stroke: C.GRY,
      strokeWidth: 12,
      strokeLinecap: "round"
    }));
  }

  // biomecanica: el brazo que sube una mancuerna, con el angulo del codo marcado
  function Brazo() {
    var hueso = 'M 112 96 L 146 276 L 284 190';
    // sector del angulo entre el brazo (hacia el hombro) y el antebrazo, radio 124
    var a1 = Math.atan2(96 - 276, 112 - 146),
      a2 = Math.atan2(190 - 276, 284 - 146),
      r = 124;
    var sector = 'M 146 276 L ' + (146 + r * Math.cos(a1)).toFixed(1) + ' ' + (276 + r * Math.sin(a1)).toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 1 ' + (146 + r * Math.cos(a2)).toFixed(1) + ' ' + (276 + r * Math.sin(a2)).toFixed(1) + ' Z';
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: sector,
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 12,
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: hueso,
      fill: "none",
      stroke: C.INK,
      strokeWidth: 78,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: hueso,
      fill: "none",
      stroke: BLANCO,
      strokeWidth: 50,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("g", {
      transform: "rotate(-32 296 182)"
    }, /*#__PURE__*/React.createElement("rect", _extends({
      x: 288,
      y: 112,
      width: 16,
      height: 140,
      rx: 6,
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 14
    })), /*#__PURE__*/React.createElement("rect", _extends({
      x: 270,
      y: 104,
      width: 52,
      height: 30,
      rx: 9,
      fill: C.GRY
    }, TRAZO, {
      strokeWidth: 14
    })), /*#__PURE__*/React.createElement("rect", _extends({
      x: 270,
      y: 230,
      width: 52,
      height: 30,
      rx: 9,
      fill: C.GRY
    }, TRAZO, {
      strokeWidth: 14
    }))), /*#__PURE__*/React.createElement("circle", _extends({
      cx: 292,
      cy: 186,
      r: 30,
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 18
    })), /*#__PURE__*/React.createElement("circle", {
      cx: 146,
      cy: 276,
      r: 13,
      fill: C.INK
    }));
  }

  // colabs: Tor y un invitado (con pelo), y un destello entre los dos
  function Colabs() {
    function cara(cx, pelo) {
      return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
        d: 'M ' + (cx - 64) + ' 222 Q ' + (cx - 76) + ' 226 ' + (cx - 72) + ' 244',
        fill: "none"
      }, TRAZO, {
        strokeWidth: 14
      })), /*#__PURE__*/React.createElement("path", _extends({
        d: 'M ' + (cx + 64) + ' 222 Q ' + (cx + 76) + ' 226 ' + (cx + 72) + ' 244',
        fill: "none"
      }, TRAZO, {
        strokeWidth: 14
      })), /*#__PURE__*/React.createElement("ellipse", _extends({
        cx: cx,
        cy: 226,
        rx: 62,
        ry: 78,
        fill: BLANCO
      }, TRAZO, {
        strokeWidth: 18
      })), pelo ? /*#__PURE__*/React.createElement("path", {
        d: 'M ' + (cx - 60) + ' 206 Q ' + (cx - 58) + ' 140 ' + cx + ' 144 Q ' + (cx + 58) + ' 140 ' + (cx + 60) + ' 206 Q ' + (cx + 24) + ' 176 ' + (cx - 60) + ' 206 Z',
        fill: C.INK,
        stroke: C.INK,
        strokeWidth: 10,
        strokeLinejoin: "round"
      }) : null, /*#__PURE__*/React.createElement("circle", {
        cx: cx - 22,
        cy: 226,
        r: 8,
        fill: C.INK
      }), /*#__PURE__*/React.createElement("circle", {
        cx: cx + 22,
        cy: 226,
        r: 8,
        fill: C.INK
      }), /*#__PURE__*/React.createElement("path", _extends({
        d: 'M ' + (cx - 20) + ' 258 Q ' + cx + ' 274 ' + (cx + 20) + ' 258',
        fill: "none"
      }, TRAZO, {
        strokeWidth: 10
      })));
    }
    return /*#__PURE__*/React.createElement("g", null, cara(124, false), cara(276, true), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 200 72 L 212 104 L 244 116 L 212 128 L 200 160 L 188 128 L 156 116 L 188 104 Z",
      fill: C.YEL
    }, TRAZO, {
      strokeWidth: 14
    })));
  }

  // humor: Tor muerto de risa (ojos cerrados, boca abierta y las lagrimas de risa)
  function Risa() {
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
      d: "M 96 196 Q 74 200 80 232",
      fill: "none"
    }, TRAZO, {
      strokeWidth: 16
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 304 196 Q 326 200 320 232",
      fill: "none"
    }, TRAZO, {
      strokeWidth: 16
    })), /*#__PURE__*/React.createElement("ellipse", _extends({
      cx: 200,
      cy: 206,
      rx: 108,
      ry: 132,
      fill: BLANCO
    }, TRAZO)), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 128 186 Q 150 140 172 186 M 228 186 Q 250 140 272 186",
      fill: "none"
    }, TRAZO, {
      strokeWidth: 18
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 136 226 Q 200 236 264 226 Q 258 304 200 306 Q 142 304 136 226 Z",
      fill: C.INK
    }, TRAZO, {
      strokeWidth: 16
    })), /*#__PURE__*/React.createElement("path", {
      d: "M 162 284 Q 200 262 238 284 Q 222 302 200 302 Q 178 302 162 284 Z",
      fill: C.RED
    }), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 62 170 Q 40 204 48 222 Q 64 234 74 214 Q 78 196 62 170 Z",
      fill: C.YEL
    }, TRAZO, {
      strokeWidth: 10
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 338 170 Q 360 204 352 222 Q 336 234 326 214 Q 322 196 338 170 Z",
      fill: C.YEL
    }, TRAZO, {
      strokeWidth: 10
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 318 92 L 350 66 M 70 92 L 38 66 M 200 52 L 200 18",
      fill: "none"
    }, TRAZO, {
      strokeWidth: 14
    })));
  }

  // apocalipsis: la cabeza de zombi de la serie (piel verde, un ojo grande y otro chico, dos dientes)
  function Zombi() {
    return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", _extends({
      d: "M 96 200 Q 74 204 80 236",
      fill: "none"
    }, TRAZO, {
      strokeWidth: 16
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 304 200 Q 326 204 320 236",
      fill: "none"
    }, TRAZO, {
      strokeWidth: 16
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 200 72 Q 304 74 308 190 Q 312 300 226 336 Q 200 344 174 336 Q 88 300 92 190 Q 96 74 200 72 Z",
      fill: C.GRN
    }, TRAZO)), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 124 120 L 150 104 L 168 124 L 190 102 L 206 120",
      fill: "none"
    }, TRAZO, {
      strokeWidth: 12
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 236 116 L 280 132 M 246 106 L 240 128 M 262 112 L 256 134",
      fill: "none"
    }, TRAZO, {
      strokeWidth: 10
    })), /*#__PURE__*/React.createElement("circle", _extends({
      cx: 152,
      cy: 196,
      r: 38,
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 16
    })), /*#__PURE__*/React.createElement("circle", {
      cx: 160,
      cy: 202,
      r: 12,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("circle", _extends({
      cx: 254,
      cy: 204,
      r: 20,
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 14
    })), /*#__PURE__*/React.createElement("circle", {
      cx: 256,
      cy: 206,
      r: 6,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 138 278 Q 180 256 214 272 Q 244 284 266 266",
      fill: "none"
    }, TRAZO, {
      strokeWidth: 16
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 172 266 L 176 292 L 194 268 Z M 222 274 L 228 298 L 242 272 Z",
      fill: BLANCO
    }, TRAZO, {
      strokeWidth: 10
    })));
  }

  // el orden es el sugerido para el perfil
  var ICONOS = {
    entreno: Mancuerna,
    nutricion: Manzana,
    top3: Podio,
    ciencia: Matraz,
    calistenia: Barra,
    suplementos: Shaker,
    habitos: Calendario,
    ysi: Pregunta,
    biomecanica: Brazo,
    descanso: Luna,
    humor: Risa,
    zombis: Zombi,
    guias: Libro,
    colabs: Colabs
  };
  // el nombre que va debajo de cada destacada en Instagram
  var NOMBRES = {
    entreno: 'Ejercicios',
    nutricion: 'Nutrición',
    top3: 'Top 3',
    ciencia: 'Mitos',
    calistenia: 'Calistenia',
    suplementos: 'Suplementos',
    habitos: 'Hábitos',
    ysi: '¿Y si...?',
    biomecanica: 'Biomecánica',
    descanso: 'Descanso',
    humor: 'Humor',
    zombis: 'Apocalipsis',
    guias: 'Guías',
    colabs: 'Colabs'
  };
  function Icono(props) {
    var Ic = ICONOS[props.tipo] || Mancuerna;
    var s = props.s == null ? 1 : props.s;
    return /*#__PURE__*/React.createElement("svg", {
      width: 400 * s,
      height: 400 * s,
      viewBox: "0 0 400 400",
      style: {
        display: 'block',
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement(Ic, null));
  }

  /* ---------------- portada de destacada ---------------- */

  function Destacada(props) {
    var alto = props.alto || 1920,
      cy = alto / 2;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: 1080,
        height: alto,
        background: C.YEL,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: alto,
      style: {
        position: 'absolute',
        left: 0,
        top: 0
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 540,
      cy: cy,
      r: 360,
      fill: BLANCO,
      stroke: C.INK,
      strokeWidth: 26
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 540 - 310,
        top: cy - 310
      }
    }, /*#__PURE__*/React.createElement(Icono, {
      tipo: props.tipo,
      s: 1.55
    })));
  }

  /* ---------------- foto de perfil ---------------- */

  // Tor sacando biceps, de la cabeza a la cintura; el foco (600, 590) del
  // viewBox de B.Frente cae en (540, 560) del cuadro
  var RETRATO = {
    s: 1.06,
    foco: [600, 590],
    en: [540, 560]
  };
  function Perfil(props) {
    var negro = props.variante === 'negro';
    var R = RETRATO;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: 1080,
        height: 1080,
        background: negro ? C.INK : C.YEL,
        overflow: 'hidden'
      }
    }, negro ? /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1080,
      style: {
        position: 'absolute',
        left: 0,
        top: 0
      }
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 540,
      cy: 560,
      r: 430,
      fill: C.YEL
    })) : null, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: R.en[0] - R.foco[0] * R.s,
        top: R.en[1] - R.foco[1] * R.s
      }
    }, /*#__PURE__*/React.createElement(TOR.Tor, {
      s: R.s,
      flex: 1,
      boca: "sonrisa",
      sinPiso: true,
      musc: {
        bic: 1
      }
    })));
  }

  /* ---------------- maqueta de la cabecera ---------------- */

  function Circulo(props) {
    var d = props.d;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: d,
        height: d,
        borderRadius: '50%',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: '0 0 0 ' + (props.borde || 4) + 'px #3A362F'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        transform: 'scale(' + d / props.lado + ')',
        transformOrigin: '0 0',
        position: 'absolute',
        left: 0,
        top: props.top || 0
      }
    }, props.children));
  }

  // la cabecera del perfil con la bio propuesta y las destacadas en el orden sugerido
  var BIO = ['¡Hola! Soy Tor 👋', 'Entrenamiento y nutrición con ciencia,', 'explicados fácil y sin mitos.', 'Creado por @eltorvick'];
  function Maqueta() {
    var txt = {
      fontFamily: "'Barlow Semi Condensed', sans-serif",
      color: '#F2EFE9'
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1080,
        background: '#171614',
        position: 'relative',
        padding: 56,
        boxSizing: 'border-box'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 56
      }
    }, /*#__PURE__*/React.createElement(Circulo, {
      d: 260,
      lado: 1080,
      borde: 6
    }, /*#__PURE__*/React.createElement(Perfil, {
      variante: "amarillo"
    })), /*#__PURE__*/React.createElement("div", {
      style: txt
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 58,
        fontWeight: 700
      }
    }, "entrenacontor"), BIO.map(function (l, i) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          fontSize: 34,
          fontWeight: 500,
          opacity: i === 3 ? 0.6 : 0.85,
          marginTop: i ? 4 : 12
        }
      }, l);
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: 34,
        rowGap: 40,
        marginTop: 70,
        paddingLeft: 6
      }
    }, Object.keys(ICONOS).map(function (t) {
      return /*#__PURE__*/React.createElement("div", {
        key: t,
        style: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          width: 140
        }
      }, /*#__PURE__*/React.createElement(Circulo, {
        d: 140,
        lado: 1080
      }, /*#__PURE__*/React.createElement(Destacada, {
        tipo: t,
        alto: 1080
      })), /*#__PURE__*/React.createElement("div", {
        style: Object.assign({
          fontSize: 27,
          fontWeight: 600,
          whiteSpace: 'nowrap'
        }, txt)
      }, NOMBRES[t]));
    })));
  }

  /* ---------------- historia: la caja de preguntas ---------------- */

  // mano que señala: el puño de frente con el indice estirado hacia `hacia` (grados, 0 = arriba)
  function ManoSenala(props) {
    var T = {
      stroke: C.INK,
      strokeWidth: 13,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    };
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ') rotate(' + (props.hacia || 0) + ')'
    }, /*#__PURE__*/React.createElement("path", _extends({
      d: "M -30 -16 L -30 -112 Q -30 -130 -13 -130 Q 4 -130 4 -112 L 4 -16 Z",
      fill: BLANCO
    }, T)), /*#__PURE__*/React.createElement("path", _extends({
      d: "M -38 -18 Q -38 -34 -20 -34 L 24 -34 Q 44 -32 44 -10 L 42 24 Q 36 46 6 46 L -14 46 Q -38 42 -40 16 Z",
      fill: BLANCO
    }, T)), /*#__PURE__*/React.createElement("path", _extends({
      d: "M 10 -32 L 10 -6 M 28 -30 L 28 -6",
      fill: "none"
    }, T, {
      strokeWidth: 9
    })), /*#__PURE__*/React.createElement("path", _extends({
      d: "M -40 14 Q -30 -8 -8 -4 L 14 2 Q 26 8 18 20 Q 12 26 0 22 L -14 20",
      fill: BLANCO
    }, T, {
      strokeWidth: 11
    })));
  }
  function Reto(props) {
    var T = {
      fill: 'none',
      stroke: C.INK,
      strokeWidth: 9,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    };
    var dibujo = {
      bici: /*#__PURE__*/React.createElement("g", T, /*#__PURE__*/React.createElement("circle", {
        cx: -34,
        cy: 18,
        r: 24
      }), /*#__PURE__*/React.createElement("circle", {
        cx: 34,
        cy: 18,
        r: 24
      }), /*#__PURE__*/React.createElement("path", {
        d: "M -34 18 L -14 -20 L 22 -20 L 2 18 Z M 2 18 L -18 -32 M -28 -32 L -8 -32 M 34 18 L 18 -36 L 32 -40"
      })),
      montana: /*#__PURE__*/React.createElement("g", T, /*#__PURE__*/React.createElement("path", {
        d: "M -58 40 L -14 -30 L 10 8 L 24 -12 L 58 40 Z",
        fill: BLANCO
      }), /*#__PURE__*/React.createElement("path", {
        d: "M -30 -4 L -16 6 L -4 -6"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M -14 -30 L -14 -62 L 14 -52 L -14 -42",
        fill: C.RED
      })),
      copa: /*#__PURE__*/React.createElement("g", T, /*#__PURE__*/React.createElement("path", {
        d: "M -28 -44 L 28 -44 Q 28 8 0 12 Q -28 8 -28 -44 Z",
        fill: C.YEL
      }), /*#__PURE__*/React.createElement("path", {
        d: "M -28 -34 Q -54 -34 -48 -12 Q -42 2 -22 0 M 28 -34 Q 54 -34 48 -12 Q 42 2 22 0 M 0 12 L 0 34 M -24 40 L 24 40"
      })),
      nado: /*#__PURE__*/React.createElement("g", T, /*#__PURE__*/React.createElement("circle", {
        cx: 22,
        cy: -20,
        r: 14,
        fill: C.RED
      }), /*#__PURE__*/React.createElement("path", {
        d: "M -46 2 L -16 -32 L 6 2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M -56 18 Q -42 4 -28 18 T 0 18 T 28 18 T 56 18 M -40 40 Q -26 26 -12 40 T 16 40 T 44 40"
      }))
    }[props.tipo];
    return /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + props.x + ' ' + props.y + ') rotate(' + (props.giro || 0) + ')'
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 7,
      cy: 9,
      r: 88,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("circle", {
      r: 88,
      fill: BLANCO,
      stroke: C.INK,
      strokeWidth: 11
    }), dibujo);
  }

  // historia 1080x1920: el hueco entre y 640 y 1060 queda libre para la caja de preguntas de Instagram
  function Pregunta() {
    var pose = TOR.pose({
      x: 600,
      piso: 1500
    });
    pose.der.codo = [936, 556];
    pose.der.mano = [868, 398];
    pose.izq.codo = [282, 756];
    pose.izq.mano = [452, 846];
    var s = 1.22,
      fuente = {
        fontFamily: NUM,
        textAnchor: 'middle',
        fill: C.INK
      };
    var pastilla = function (x, w, t) {
      return /*#__PURE__*/React.createElement("g", {
        key: t
      }, /*#__PURE__*/React.createElement("rect", {
        x: x + 6,
        y: 549,
        width: w,
        height: 70,
        rx: 35,
        fill: C.INK
      }), /*#__PURE__*/React.createElement("rect", {
        x: x,
        y: 542,
        width: w,
        height: 70,
        rx: 35,
        fill: BLANCO,
        stroke: C.INK,
        strokeWidth: 7
      }), /*#__PURE__*/React.createElement("text", {
        x: x + w / 2,
        y: 591,
        textAnchor: "middle",
        fill: C.INK,
        style: {
          font: "700 42px 'Barlow Semi Condensed', sans-serif"
        }
      }, t));
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: 1080,
        height: 1920,
        background: C.YEL,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      viewBox: "0 0 1080 1920",
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        display: 'block'
      }
    }, /*#__PURE__*/React.createElement("text", _extends({
      x: 540,
      y: 306,
      fontSize: 82
    }, fuente), "\xBFQU\xC9 QUIERES VER"), /*#__PURE__*/React.createElement("text", _extends({
      x: 540,
      y: 396,
      fontSize: 82
    }, fuente), "EN LOS PR\xD3XIMOS"), /*#__PURE__*/React.createElement("rect", {
      x: 312,
      y: 416,
      width: 456,
      height: 100,
      fill: C.INK,
      transform: "rotate(-1.5 540 466)"
    }), /*#__PURE__*/React.createElement("text", _extends({
      x: 540,
      y: 496,
      fontSize: 82
    }, fuente, {
      fill: C.YEL,
      transform: "rotate(-1.5 540 466)"
    }), "VIDEOS?"), pastilla(140, 190, 'Retos'), pastilla(356, 250, 'Deportes'), pastilla(632, 308, 'Competencias'), /*#__PURE__*/React.createElement(Reto, {
      tipo: "bici",
      x: 122,
      y: 1420,
      giro: -6
    }), /*#__PURE__*/React.createElement(Reto, {
      tipo: "montana",
      x: 116,
      y: 1196,
      giro: 5
    }), /*#__PURE__*/React.createElement(Reto, {
      tipo: "nado",
      x: 966,
      y: 1130,
      giro: 6
    }), /*#__PURE__*/React.createElement(Reto, {
      tipo: "copa",
      x: 326,
      y: 1150,
      giro: -5
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 540 - 600 * s,
        top: 780
      }
    }, /*#__PURE__*/React.createElement(TOR.Tor, {
      s: s,
      pose: pose,
      boca: "sonrisa",
      sinPiso: true,
      gesto: {
        cejas: 'alzadas'
      },
      extra: function () {
        return /*#__PURE__*/React.createElement(ManoSenala, {
          x: 868,
          y: 398,
          hacia: -24
        });
      }
    })));
  }
  global.IDENTIDAD = {
    Pregunta: Pregunta,
    Perfil: Perfil,
    Destacada: Destacada,
    Icono: Icono,
    Maqueta: Maqueta,
    ICONOS: Object.keys(ICONOS),
    NOMBRES: NOMBRES
  };
})(window);
