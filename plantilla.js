/* GENERADO por compilar.js desde plantilla.jsx — no editar a mano. */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ============================================================
   PLANTILLA DE CONCEPTO — window.PT (la fabrica de Tor: un video = datos)
   Pedido del autor (diciembre de 2026): "la fabrica de Tor", videos que salen en
   serie sin escribir cada escena a mano. PT.concepto arma un plano secuencia (PS)
   entero a partir de una lista de lineas: la camara, las poses, las tarjetas, las
   X y los vistos, el rotulo del gancho, los subtitulos y la boca salen solos.

     PT.concepto({
       id, titulo, escenario: 'gym',            // o 'parque', 'super', 'casa', 'cocina', 'calle'
       rotulo: '¿UN *MÚSCULO* POR DÍA?',        // el rotulo del gancho (la palabra entre asteriscos en amarillo)
       claves: { dos: 'verde', una: 'rojo' },   // palabras de los subtitulos con color
       lineas: [
         { vo: '¿...?', gesto: 'duda', cara: 'duda' },
         { vo: '...', tarjeta: { tipo: 'estudio', autor: 'Schoenfeld y col., 2016', detalle: '...' } },
         { vo: '...', tarjeta: { tipo: 'barras', titulo: 'MÚSCULO', items: [{ label, v, color, valor }] }, marca: 'visto' },
         { vo: '...', gesto: 'flex', musc: 'biceps' },
         { vo: '¿Y tú...? Te leo en los comentarios.', tarjeta: { tipo: 'encuesta', pregunta, a: { text, color }, b } }
       ],
       accion: { pregunta: '...' }, cierreVo
     })

   Cada linea: vo (lo que dice), dur (si todavia no hay voz; si no, se estima por
   las palabras), gesto ('explica' por defecto, 'duda', 'arriba' (senala la
   tarjeta), 'camara' (senala al que mira y toca la pantalla), 'flex', 'pesa'
   (hace repeticiones de curl), 'cansado', 'brazos' (cruzados de brazos)), cara
   ('feliz', 'triste', 'sorpresa', 'enojo', 'duda', 'cansado'), musc (el musculo
   que se enciende), marca ('x' o 'visto'), plano ('cerca', 'medio', 'lejos') y
   tarjeta ({ tipo: 'estudio' | 'barras' | 'grande' | 'encuesta' | 'paso', ... },
   con los mismos datos que PS.Estudio, PS.Barras, PS.Grande, PS.Encuesta y PS.Paso).
   La ultima linea con una pregunta es el debate: Tor senala a la camara y la toca.
   Los tiempos siguen siendo fracciones de cada linea (se estiran con la voz).

   Ganchos (para lo que la plantilla no hace sola, sin escribir el PS.video entero):
     linea.vista(T, u, r, c)   u = fraccion de la linea; r = { pose, pesas, pesaColor, musc, mira, cara,
                               figuras: [], objetos: [] } (se cambia en el lugar); c = { b, j, cam, ex, abre }
     linea.objetos             objetos 3D de esa linea (lista o funcion (T, u))
     linea.encima(T, u, pr, b) / linea.lienzo(T, u, pr, b)   capas propias de esa linea (HTML encima / SVG)
     linea.tarjeta = { tipo: 'propia', C: function (T, cuando, hasta) { ... } }
     linea.antes, linea.habla  (como en PS: silencio antes de la voz, quien habla)
     d.figura                  lo que se suma a la figura de Tor (quien, ropa, barba, panza...)
     d.x, d.z, d.giro          Tor en otro lugar del escenario (r.absoluta = true en una linea: la pose ya es del mundo)
     d.vista(T, b, cam, ex, r) despues de cada cuadro (figuras y objetos de todo el video)
     d.encima / d.lienzo / d.sobre (T, b, pr), d.zona(T, b), d.golpes, d.voces, d.hablantes, d.ySub
     d.suave = false           sin el fundido de poses de PS (objetos que siguen a las manos, como un shaker o una toalla)
     d.cortes, d.golpeZoom, d.empujeToma   cortes con golpe de zoom y empuje lento en cada toma (ver PS.video)
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var V = global.V,
    E3 = global.E3,
    PS = global.PS,
    A = global.REELS.ayudas,
    TOR3D = global.TOR3D;
  var Easing = global.Easing,
    clamp = global.clamp;
  var ZONA_TARJETA = [70, 700, 1010, 1330];
  var CARAS = {
    feliz: {
      boca: 'sonrisa'
    },
    triste: {
      boca: 'triste',
      cejas: 'triste'
    },
    sorpresa: {
      ojos: 'grandes',
      boca: 'o'
    },
    enojo: {
      cejas: 'enojo',
      boca: 'dientes'
    },
    duda: {
      cejas: 'alzadas'
    },
    cansado: {
      ojos: 'cerrados',
      boca: 'abierta'
    }
  };
  // los planos de camara (distancia y altura a la que mira)
  var PLANOS = {
    cerca: {
      dist: 3.6,
      y: 1.48,
      el: 4
    },
    medio: {
      dist: 4.7,
      y: 1.12,
      el: 6
    },
    lejos: {
      dist: 5.7,
      y: 1.0,
      el: 9
    }
  };

  // los musculos que van de a dos (el brillo va sobre cada uno, no en el medio)
  var PARES = {
    biceps: 1,
    triceps: 1,
    deltoides: 1,
    pecho: 1,
    dorsal: 1,
    cuadriceps: 1,
    isquios: 1,
    gemelos: 1,
    gluteos: 1,
    oblicuos: 1
  };
  function palabras(s) {
    return String(s || '').split(/\s+/).filter(Boolean).length;
  }
  function esDebate(l, j, n) {
    return j === n - 1 && /\?/.test(l.vo || '');
  }

  // el recorrido de camara: una llave a mitad de cada linea, de un lado y del otro
  function camara(lineas) {
    var n = lineas.length,
      keys = [],
      lados = [16, -14, 24, -20, 12, -24, 20, -12];
    lineas.forEach(function (l, j) {
      var plano = l.plano || (j === 0 ? 'cerca' : esDebate(l, j, n) ? 'cerca' : l.tarjeta ? 'medio' : j % 3 === 2 ? 'lejos' : 'medio');
      var q = PLANOS[plano] || PLANOS.medio,
        az = j === 0 ? 10 : esDebate(l, j, n) ? 4 : lados[j % lados.length];
      if (j === 0) keys.push([[0, 0], {
        az: az + 6,
        el: q.el,
        dist: q.dist,
        y: q.y
      }]);
      keys.push([[j, 0.55], {
        az: az,
        el: q.el,
        dist: q.dist,
        y: q.y
      }]);
    });
    var u = lineas[n - 1],
      qu = PLANOS[u.plano || 'cerca'] || PLANOS.cerca;
    keys.push([[n - 1, 1], {
      az: 0,
      el: qu.el,
      dist: qu.dist * 0.95,
      y: qu.y
    }]);
    return keys;
  }

  // la pose de Tor en una linea: de pie con vida y el gesto que corresponde
  function pose(T, b, l, j, n, cam, abre) {
    var u = b.en(T, j),
      g = l.gesto || (esDebate(l, j, n) ? 'camara' : 'explica');
    var habla = abre > 0.08 ? 1 : 0;
    var p = PS.depie(T, {
      gesto: g === 'explica' ? 0.45 + 0.55 * habla : 0
    });
    var r = {
      pose: p,
      pesas: null,
      musc: null,
      mira: 0.9
    };
    // al aparecer una tarjeta, la senala un momento (salvo que la linea pida otro gesto)
    var kArriba = 0;
    if (g === 'arriba' || l.tarjeta && !l.gesto) kArriba = clamp((u - 0.06) / 0.14, 0, 1) * (1 - clamp((u - 0.5) / 0.15, 0, 1));
    if (kArriba > 0) {
      var e = Easing.easeInOutSine(kArriba);
      p.manoD = E3.lerp3(p.manoD, [0.46, 1.98 + 0.03 * Math.sin(T * 3), 0.3], e);
      p.codoD = E3.lerp3(p.codoD, [0.7, -0.2, 0.2], e);
      p.cabeza = E3.lerp3(p.cabeza, [-16, 8, 0], e);
      r.mira = 0.9 * (1 - e);
    }
    if (g === 'duda') {
      var cd = E3.poseCharla(T, 'duda');
      p.manoD = cd.manoD;
      p.codoD = cd.codoD;
    } else if (g === 'cansado') {
      var cc = E3.poseCharla(T, 'cansado');
      p.cadera = [p.cadera[0], cc.cadera[1], cc.cadera[2]];
      p.tronco = cc.tronco;
      p.manoI = cc.manoI;
      p.manoD = cc.manoD;
      r.mira = 0.2;
    } else if (g === 'brazos') {
      p.manoI = [0.14, 1.3, 0.24];
      p.codoI = [-0.5, -0.4, 0.6];
      p.manoD = [-0.14, 1.26, 0.27];
      p.codoD = [-0.5, -0.4, 0.6];
    } else if (g === 'flex') {
      var fl = Easing.easeOutBack(clamp((u - 0.05) / 0.25, 0, 1));
      var pf = E3.poseFlex(fl);
      ['manoI', 'manoD', 'codoI', 'codoD'].forEach(function (k) {
        if (pf[k]) p[k] = pf[k];
      });
      r.musc = {
        biceps: true,
        brillo: 0.4 * fl
      };
    } else if (g === 'pesa') {
      var reps = Math.max(1, Math.round((b.durs[j] || 3) / 1.6)),
        k = u < 0.92 ? PS.rep(u / 0.92 * reps) : 0;
      PS.curl(p, k, 0, 0);
      r.pesas = {
        I: PS.ejeCurl(k),
        D: PS.ejeCurl(k)
      };
      r.musc = {
        biceps: true,
        brillo: 0.3 * k
      };
      r.mira = 0.4;
    } else if (g === 'camara') {
      PS.senalar(p, cam, clamp((u - 0.45) / 0.18, 0, 1) * (1 - clamp((u - 0.84) / 0.14, 0, 1)), -1);
      r.mira = 1;
    }
    if (l.musc) {
      var m = {};
      (Array.isArray(l.musc) ? l.musc : [l.musc]).forEach(function (q) {
        m[q] = true;
      });
      m.brillo = 0.35;
      r.musc = Object.assign(r.musc || {}, m);
    }
    return r;
  }
  function tarjeta(t, key, T, cuando, hasta) {
    var c = {
      key: key,
      T: T,
      cuando: cuando,
      hasta: hasta
    };
    if (t.tipo === 'estudio') return /*#__PURE__*/React.createElement(PS.Estudio, _extends({}, c, {
      autor: t.autor,
      detalle: t.detalle,
      etiqueta: t.etiqueta,
      sombra: t.sombra
    }));
    if (t.tipo === 'barras') return /*#__PURE__*/React.createElement(PS.Barras, _extends({}, c, {
      titulo: t.titulo,
      items: t.items,
      sombra: t.sombra
    }));
    if (t.tipo === 'grande') return /*#__PURE__*/React.createElement(PS.Grande, _extends({}, c, {
      text: t.texto,
      color: t.color,
      y: t.y || 520,
      px: t.px
    }));
    if (t.tipo === 'encuesta') return /*#__PURE__*/React.createElement(PS.Encuesta, _extends({}, c, {
      pregunta: t.pregunta,
      a: t.a,
      b: t.b
    }));
    if (t.tipo === 'paso') return /*#__PURE__*/React.createElement(PS.Paso, _extends({}, c, {
      n: t.n,
      titulo: t.titulo,
      sub: t.sub,
      color: t.color
    }));
    if (t.tipo === 'propia') return /*#__PURE__*/React.createElement(React.Fragment, {
      key: key
    }, t.C(T, cuando, hasta));
    return null;
  }
  function concepto(d) {
    var L = d.lineas,
      n = L.length;
    var escenas = L.map(function (l, j) {
      var e = {
        nombre: l.nombre || (j === 0 ? 'Gancho' : esDebate(l, j, n) ? 'Debate' : 'Línea ' + (j + 1)),
        vo: l.vo,
        dur: l.dur || Math.max(2.2, palabras(l.vo) / 2.9 + 0.5)
      };
      if (l.antes) e.antes = l.antes;
      if (l.habla) e.habla = l.habla;
      return e;
    });
    var conTarjeta = function (T, b) {
      for (var j = 0; j < n; j++) if (L[j].tarjeta && b.entre(T, [j, 0.08], [j, 1])) return true;
      return false;
    };
    PS.video({
      id: d.id,
      titulo: d.titulo,
      voz: d.voz,
      escenas: escenas,
      claves: d.claves,
      camara: d.camara || camara(L),
      libre: d.libre || [[[0, 0], [0, 0.8]]],
      golpes: L.map(function (l, j) {
        return l.marca === 'x' ? [j, 0.36] : null;
      }).filter(Boolean).concat(d.golpes || []),
      zona: function (T, b) {
        if (d.zona) {
          var z = d.zona(T, b);
          if (z) return z;
        }
        return conTarjeta(T, b) ? ZONA_TARJETA : PS.ZONA;
      },
      hablantes: d.hablantes,
      ySub: d.ySub,
      suave: d.suave,
      cortes: d.cortes,
      golpeZoom: d.golpeZoom,
      empujeToma: d.empujeToma,
      vista: function (T, b, cam, ex) {
        var abre = ex ? ex.abre : 0,
          j = 0;
        for (var i = 0; i < n; i++) if (T >= b.f(i, 0)) j = i;
        var l = L[j],
          r = pose(T, b, l, j, n, cam, abre);
        var cara = Object.assign({}, CARAS[l.cara] || {});
        if (!cara.boca) Object.assign(cara, PS.boca(abre));
        if (l.gesto === 'cansado' && !l.cara) cara = Object.assign(cara, CARAS.cansado);
        r.cara = cara;
        r.figuras = [];
        r.objetos = [];
        var u = b.en(T, j);
        if (l.objetos) r.objetos = r.objetos.concat(typeof l.objetos === 'function' ? l.objetos(T, u) : l.objetos);
        if (l.vista) l.vista(T, u, r, {
          b: b,
          j: j,
          cam: cam,
          ex: ex,
          abre: abre
        });
        // d.x, d.z, d.giro: Tor en otro lugar (la pose se arma en el origen y se lleva ahi); r.absoluta no la mueve
        if (!r.absoluta && (d.x || d.z || d.giro)) r.pose = PS.girar(r.pose, d.giro || 0, d.x || 0, d.z || 0);
        if (r.mira) PS.mirarCamara(r.pose, cam, r.mira);
        var fig = Object.assign({
          quien: 'tor'
        }, d.figura || {}, {
          pose: r.pose,
          cara: r.cara,
          musc: r.musc
        });
        if (r.pesas) {
          fig.pesas = r.pesas;
          fig.pesaColor = r.pesaColor || {
            I: 'amarillo',
            D: 'amarillo'
          };
        }
        if (d.ropa) fig.ropa = d.ropa;
        if (r.fig) Object.assign(fig, r.fig);
        var out = {
          figuras: [fig].concat(r.figuras),
          objetos: (d.objetos || []).concat(r.objetos),
          escenario: d.escenario || 'gym'
        };
        if (r.encuadreExtra) out.encuadreExtra = r.encuadreExtra;
        if (d.vista) d.vista(T, b, cam, ex, out, j, u);
        return out;
      },
      lienzo: function (T, b, pr) {
        var r = [];
        L.forEach(function (l, j) {
          if (!b.entre(T, [j, 0], [j, 1])) return;
          if (l.gesto === 'cansado') r.push(/*#__PURE__*/React.createElement(V.Gotas, {
            key: 'g' + j,
            T: T,
            c: pr('cabeza'),
            v: 1
          }));
          if (l.musc || l.gesto === 'flex') {
            var ms = l.musc ? Array.isArray(l.musc) ? l.musc : [l.musc] : ['biceps'];
            var pts = [];
            ms.forEach(function (m) {
              if (PARES[m]) pts.push('m:' + m + ':0', 'm:' + m + ':1');else pts.push('m:' + m);
            });
            r.push(/*#__PURE__*/React.createElement("g", {
              key: 'br' + j
            }, E3.brilla(T, pr, pts, b.k(T, [j, 0.05], [j, 0.3]), true, 70)));
          }
          if (l.lienzo) r.push(/*#__PURE__*/React.createElement("g", {
            key: 'lz' + j
          }, l.lienzo(T, b.en(T, j), pr, b)));
        });
        if (d.lienzo) r.push(/*#__PURE__*/React.createElement("g", {
          key: "dlz"
        }, d.lienzo(T, b, pr)));
        return /*#__PURE__*/React.createElement("g", null, r);
      },
      encima: function (T, b, pr) {
        var r = [];
        var tit = 1 - b.k(T, [0, 0.88], [1, 0.08]);
        if (d.rotulo && tit > 0.01 && !global.CAPAS_FUERA) r.push(/*#__PURE__*/React.createElement("div", {
          key: "tit",
          style: {
            position: 'absolute',
            inset: 0,
            opacity: tit
          }
        }, /*#__PURE__*/React.createElement(E3.Rot, {
          T: T,
          text: d.rotulo,
          y: 262,
          s: 1.15,
          cuando: b.f(0, 0.04),
          tono: d.tonoRotulo || 'amarillo'
        })));
        L.forEach(function (l, j) {
          if (l.tarjeta) r.push(tarjeta(l.tarjeta, 't' + j, T, b.f(j, 0.1), b.f(j, 0.985)));
          if (l.marca === 'x' && b.entre(T, [j, 0.3], [j, 1])) r.push(/*#__PURE__*/React.createElement(A.Mal, {
            key: 'x' + j,
            T: T,
            cuando: b.f(j, 0.36),
            hasta: b.f(j, 0.97),
            x: 860,
            y: l.tarjeta ? 1180 : 900,
            s: 0.55
          }));
          if (l.marca === 'visto' && b.entre(T, [j, 0.3], [j, 1])) r.push(/*#__PURE__*/React.createElement(A.Bien, {
            key: 'v' + j,
            T: T,
            cuando: b.f(j, 0.36),
            hasta: b.f(j, 0.97),
            x: 860,
            y: l.tarjeta ? 1180 : 900,
            s: 0.6,
            borde: true
          }));
          if (l.encima && b.entre(T, [j, 0], [j, 1])) r.push(/*#__PURE__*/React.createElement(React.Fragment, {
            key: 'en' + j
          }, l.encima(T, b.en(T, j), pr, b)));
        });
        if (d.encima) r.push(/*#__PURE__*/React.createElement(React.Fragment, {
          key: "den"
        }, d.encima(T, b, pr)));
        return /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            inset: 0
          }
        }, r);
      },
      sobre: function (T, b, pr) {
        if (d.sobre) {
          var so = d.sobre(T, b, pr);
          if (so !== undefined) return so;
        }
        var j = n - 1,
          l = L[j];
        if (!esDebate(l, j, n) || l.gesto) return null;
        if (!b.entre(T, [j, 0.6], [j + 1, 0])) return null;
        var c = pr('manoI');
        return /*#__PURE__*/React.createElement("svg", {
          width: 1080,
          height: 1920,
          style: {
            position: 'absolute',
            left: 0,
            top: 0,
            overflow: 'visible'
          }
        }, /*#__PURE__*/React.createElement(PS.Toque, {
          T: T,
          cuando: b.f(j, 0.66),
          x: c[0],
          y: c[1]
        }));
      },
      accion: d.accion || {
        dur: 4.2,
        pregunta: '¿ESTÁS DE ACUERDO?',
        vo: ''
      },
      cierreVo: d.cierreVo || '¿Quieres ver más videos similares? Sígueme para más contenido.',
      colabora: d.colabora
    });
  }
  global.PT = {
    concepto: concepto,
    PLANOS: PLANOS,
    CARAS: CARAS
  };
})(window);
