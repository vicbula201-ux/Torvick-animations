/* GENERADO por compilar.js desde tor-hoja.jsx — no editar a mano. */
/* ============================================================
   HOJA DE MODELO DE TOR (tor-hoja.html): las tres vistas clave del
   personaje en 1920x1080, para comparar acabados y como referencia para
   animar: de frente (neutro), 3/4 en press inclinado y de perfil sacando
   biceps. Se dibuja con el mismo Tor 3D de los reels (TOR3D).
     tor-hoja.html?acabado=plano|cel|arcilla&short=gris|caqui
     tor-hoja.html?quien=emmanuel   la hoja de un colaborador (el Dr. Emmanuel: de frente,
                                    explicando, de perfil y con Tor)
   El acabado se elige antes de cargar tor3d.js (window.TOR3D_ACABADO).
   Exportar: node herramientas/tor-hoja.js  (deja los PNG en identidad/)
             node herramientas/tor-hoja.js plano --quien emmanuel --salida <carpeta>
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React,
    E3 = global.E3,
    TOR3D = global.TOR3D,
    V = global.V;
  var params = new URLSearchParams(location.search);
  var ACABADO = global.TOR3D_ACABADO || 'plano';
  var SHORT = params.get('short') || 'gris';
  var QUIEN = params.get('quien') || 'tor';
  var NOMBRES = {
    plano: 'Plano (el de los reels)',
    cel: 'Cel: dibujo 2D pro',
    arcilla: 'Arcilla: 3D de estudio'
  };
  var ESC = 0.4; // cada lienzo 1080x1920 achicado a 432x768
  var ZONA = [190, 70, 890, 1860]; // donde entra el cuerpo (con aire a los lados para la sombra del piso)

  function lado(p, s, mano, codo) {
    var L = s < 0 ? 'I' : 'D';
    p['mano' + L] = mano;
    p['codo' + L] = codo;
  }
  function poseNeutra() {
    var p = E3.poseFlex(0, {
      cabeza: [2, 0, 0]
    });
    lado(p, -1, [-0.36, 0.86, 0.04], [0.4, 0.1, -1]);
    lado(p, 1, [0.36, 0.86, 0.04], [0.4, 0.1, -1]);
    return p;
  }
  // el press inclinado con las mancuernas arriba (como en pecho-top3-3d)
  function posePress() {
    var p = {
      cadera: [0, 0.64, 0.09],
      tronco: [-60, 0, 0],
      pieI: [-0.32, 0.115, 0.78],
      pieD: [0.32, 0.115, 0.78],
      cabeza: [-4, 0, 0]
    };
    [-1, 1].forEach(function (s) {
      lado(p, s, [s * 0.27, 1.62, -0.14], [0.7, 0, -1]);
    });
    return p;
  }
  // de perfil: el brazo cercano saca biceps adelante, el otro abajo
  function poseBiceps() {
    var p = E3.poseFlex(0, {
      cabeza: [4, 10, 0]
    });
    lado(p, 1, [0.36, 1.9, 0.5], [0.2, -1, 0.15]);
    lado(p, -1, [-0.36, 0.86, 0.06], [0.4, 0.1, -1]);
    return p;
  }
  var ropa = {
    short: SHORT
  };
  // el colaborador explicando: la mano D sube al frente, palma arriba
  function poseExplica() {
    var p = E3.poseFlex(0, {
      cabeza: [3, -8, 0],
      tronco: [0, 6, 0]
    });
    lado(p, -1, [-0.36, 0.86, 0.06], [0.4, 0.1, -1]);
    lado(p, 1, [0.3, 1.2, 0.4], [0.6, -0.6, -0.3]);
    return p;
  }
  // con Tor: Tor se agarra la rodilla (doblado, con las dos manos) y el doctor explica al lado
  function poseRodilla() {
    var p = {
      cadera: [-0.5, 0.93, -0.02],
      tronco: [28, 12, 0],
      cabeza: [-8, 6, 0],
      pieI: [-0.72, 0.115, -0.04],
      pieD: [-0.32, 0.115, 0.14],
      rodillaD: [0.1, 0, 1]
    };
    lado(p, -1, [-0.42, 0.6, 0.3], [0.8, 0.2, -0.3]);
    lado(p, 1, [-0.24, 0.58, 0.3], [0.8, 0.2, -0.3]);
    return p;
  }
  function poseExplicaJunto() {
    var p = E3.poseFlex(0, {
      cadera: [0.4, 1.0, 0.05],
      pieI: [0.21, 0.115, 0.07],
      pieD: [0.59, 0.115, 0.07],
      cabeza: [2, -6, 0],
      tronco: [0, -10, 0]
    });
    lado(p, -1, [0.12, 1.2, 0.42], [0.6, -0.6, -0.3]);
    lado(p, 1, [0.74, 0.86, 0.11], [0.4, 0.1, -1]);
    return p;
  }
  var EMMANUEL = [{
    titulo: 'Frente',
    sub: 'Pijama médica negra',
    camara: {
      az: 0,
      el: 3,
      dist: 5.4,
      y: 1.05
    },
    figura: {
      quien: 'emmanuel',
      pose: poseNeutra(),
      cara: {
        boca: 'sonrisa'
      }
    }
  }, {
    titulo: '3/4',
    sub: 'Explicando',
    camara: {
      az: 34,
      el: 6,
      dist: 5.4,
      y: 1.08
    },
    figura: {
      quien: 'emmanuel',
      pose: poseExplica(),
      cara: {
        boca: 'sonrisa'
      }
    }
  }, {
    titulo: 'Perfil',
    sub: 'Gafas, reloj y estetoscopio',
    camara: {
      az: 84,
      el: 4,
      dist: 5.4,
      y: 1.1
    },
    figura: {
      quien: 'emmanuel',
      pose: poseNeutra(),
      cara: {
        boca: 'sonrisa'
      }
    }
  }, {
    titulo: 'Con Tor',
    sub: '¿Qué le pasó a esa rodilla?',
    camara: {
      az: 10,
      el: 6,
      dist: 7,
      y: 1.0
    },
    figuras: [{
      quien: 'tor',
      pose: poseRodilla(),
      cara: {
        ojos: 'llanto',
        boca: 'o',
        cejas: 'triste'
      }
    }, {
      quien: 'emmanuel',
      pose: poseExplicaJunto(),
      cara: {
        boca: 'sonrisa'
      }
    }],
    zona: [90, 400, 990, 1800],
    dolor: 'rodillaD'
  }];
  var PANELES = QUIEN === 'emmanuel' ? EMMANUEL : [{
    titulo: 'Frente',
    sub: 'Neutro, de pie',
    camara: {
      az: 0,
      el: 3,
      dist: 5.4,
      y: 1.05
    },
    figura: {
      quien: 'tor',
      pose: poseNeutra(),
      cara: {
        boca: 'sonrisa'
      },
      ropa: ropa
    }
  }, {
    titulo: '3/4',
    sub: 'Press inclinado con mancuernas',
    camara: {
      az: 42,
      el: 12,
      dist: 5.6,
      y: 1.0
    },
    figura: {
      quien: 'tor',
      pose: posePress(),
      pesas: 'prono',
      musc: {
        pecho: true,
        deltoides: 'claro'
      },
      cara: {
        boca: 'dientes',
        cejas: 'enojo'
      },
      ropa: ropa
    },
    objetos: [{
      tipo: 'banco',
      p: [0, 0, 0.2],
      largo: 0.45,
      alto: 0.45,
      respaldo: {
        ang: 30,
        largo: 1.15
      }
    }],
    brillo: ['m:pecho:0', 'm:pecho:1'],
    zona: [40, 380, 1040, 1660]
  }, {
    titulo: 'Perfil',
    sub: 'Sacando bíceps',
    camara: {
      az: 84,
      el: 4,
      dist: 5.4,
      y: 1.1
    },
    figura: {
      quien: 'tor',
      pose: poseBiceps(),
      musc: {
        biceps: true
      },
      cara: {
        boca: 'sonrisa'
      },
      ropa: ropa
    },
    brillo: ['m:biceps:1']
  }];
  PANELES.forEach(function (pn) {
    var vt = {
      figuras: pn.figuras || [pn.figura],
      objetos: pn.objetos || [],
      camara: pn.camara
    };
    vt.camara = TOR3D.encuadrar(vt, pn.zona || ZONA, pn.camara);
    pn.vista = vt;
  });
  function Panel(props) {
    var pn = props.pn,
      vt = pn.vista;
    var pr = function (q) {
      return TOR3D.proyectar(vt, q);
    };
    return /*#__PURE__*/React.createElement("figure", {
      className: "panel"
    }, /*#__PURE__*/React.createElement("div", {
      className: "lienzo",
      style: {
        width: 1080 * ESC,
        height: 1920 * ESC
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1080,
        height: 1920,
        transform: 'scale(' + ESC + ')',
        transformOrigin: '0 0'
      }
    }, /*#__PURE__*/React.createElement(TOR3D.Lienzo, {
      vista: vt
    }), /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, pn.brillo ? E3.brilla(1.35, pr, pn.brillo, 1, true, 95) : null, pn.dolor ? function () {
      // el dolor: un estallido rojo en la rodilla
      var q = pr(pn.dolor),
        pts = [];
      for (var i = 0; i < 16; i++) {
        var a = i / 16 * Math.PI * 2,
          r = i % 2 ? 26 : 58;
        pts.push((q[0] + 62 + Math.cos(a) * r).toFixed(1) + ',' + (q[1] - 40 + Math.sin(a) * r).toFixed(1));
      }
      return /*#__PURE__*/React.createElement("polygon", {
        points: pts.join(' '),
        fill: "#E03A2F",
        stroke: "#14110F",
        strokeWidth: 9,
        strokeLinejoin: "round"
      });
    }() : null))), /*#__PURE__*/React.createElement("figcaption", null, /*#__PURE__*/React.createElement("b", null, pn.titulo), /*#__PURE__*/React.createElement("span", null, pn.sub)));
  }
  var MUESTRAS = QUIEN === 'emmanuel' ? [['#14110F', 'Trazo'], ['#FFFFFF', 'Piel'], ['#2B2623', 'Pijama negra'], ['#C9C3B8', 'Estetoscopio'], ['#E03A2F', 'Pin de la cruz']] : [['#14110F', 'Trazo'], ['#FFFFFF', 'Cuerpo'], ['#FFD400', 'Músculo que trabaja'], [SHORT === 'caqui' ? '#BCAD86' : '#C9C3B8', 'Short ' + SHORT], ['#E03A2F', 'Error']];
  function Hoja() {
    return /*#__PURE__*/React.createElement("div", {
      className: "hoja"
    }, /*#__PURE__*/React.createElement("header", null, QUIEN === 'emmanuel' ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "DR. EMMANUEL"), /*#__PURE__*/React.createElement("p", null, "Hoja de modelo \xB7 colaboraci\xF3n con Entrena con Tor")) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "TOR"), /*#__PURE__*/React.createElement("p", null, "Hoja de modelo \xB7 Entrena con Tor")), /*#__PURE__*/React.createElement("div", {
      className: "acabado"
    }, /*#__PURE__*/React.createElement("span", null, QUIEN === 'emmanuel' ? 'Propuesta' : 'Acabado'), /*#__PURE__*/React.createElement("b", null, QUIEN === 'emmanuel' ? 'Sin bata, como siempre anda' : NOMBRES[ACABADO] || ACABADO))), /*#__PURE__*/React.createElement("div", {
      className: "paneles"
    }, PANELES.map(function (pn, i) {
      return /*#__PURE__*/React.createElement(Panel, {
        key: i,
        pn: pn
      });
    })), /*#__PURE__*/React.createElement("footer", null, MUESTRAS.map(function (m, i) {
      return /*#__PURE__*/React.createElement("span", {
        key: i,
        className: "muestra"
      }, /*#__PURE__*/React.createElement("i", {
        style: {
          background: m[0]
        }
      }), m[1]);
    }), /*#__PURE__*/React.createElement("span", {
      className: "nota"
    }, QUIEN === 'emmanuel' ? 'El mismo trazo de Tor · pelo corto oscuro, gafas de marco grueso y barba corta · cuello en V, bolsillo y reloj en la muñeca izquierda' : 'Cabeza calva de huevo, ojos de punto, sonrisa chica · contorno negro grueso · el músculo que trabaja en amarillo, con su brillo')));
  }
  ReactDOM.createRoot(document.getElementById('raiz')).render(/*#__PURE__*/React.createElement(Hoja, null));
  setTimeout(function () {
    global.HOJA_LISTA = true;
  }, 600);
})(window);
