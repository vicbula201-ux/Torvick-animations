/* GENERADO por compilar.js desde cine-tomas.jsx — no editar a mano. */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ============================================================
   CINE-TOMAS — window.CINE.taller(id): la mesa de trabajo de un video del estilo cine (diciembre de 2026).
   Junta lo que se repite en todos: las tomas, la camara en mano, la boca con la voz, los rotulos, el sonido,
   el reloj que estira las tomas con la voz y el registro en REELS. Lo usan formula-1, ultraman y red-bull-400
   (marathon-sables.jsx, el primero, tiene lo suyo adentro). Va despues de cine-mundo.js y cine-hud.js.

     var Z = C.taller('mi-video-3d', { baja: { nombre: pixeles } });
     Z.escena(de, a, 'nombre', { luz, lugar, figuras: [{ modelo, pose(u, to), cara(t, u), ropa }], cam(q, t, u, Fs, to), ... });
     Z.pista(de, a, 'nombre', { corr: { v, f, ... }, cam(g, q, t, F, to, u), ... });     // alguien que corre o camina
     Z.habla(de, a, 'nombre', { pose(p, T, v), cam(q, T, y), ... });                     // le habla a la camara
     Z.registrar({ titulo, escenas, rotulos, etapas, fichas, claves, suena, ... });
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    curva = C.curva,
    azar = C.azar,
    COL = K.COL;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    mez = ve.mez,
    largo = ve.largo;

  // la camara en mano: un temblor chico y suave, distinto en cada toma
  function mano(t, k, s) {
    s = s || 0;
    return [k * (Math.sin(t * 2.1 + s) * 0.6 + Math.sin(t * 5.3 + s * 2) * 0.28 + Math.sin(t * 9.7 + s) * 0.1), k * (Math.sin(t * 2.7 + 1 + s) * 0.5 + Math.sin(t * 6.1 + s) * 0.3 + Math.sin(t * 11.3) * 0.1), k * (Math.sin(t * 1.7 + 2 + s) * 0.6 + Math.sin(t * 4.9) * 0.2)];
  }
  // [ [segundo del video, segundo de la accion], ... ]: camara lenta y rapida sin saltos
  function ritmo(P) {
    return function (t) {
      return curva(P, t);
    };
  }
  function arribaDe(alto, p, m) {
    var y = alto(p[0], p[2]) + (m == null ? 0.25 : m);
    return p[1] < y ? [p[0], y, p[2]] : p;
  }
  function pisado(n, ruta, s0, s1, ancho, sem) {
    var r = [];
    for (var i = 0; i < n; i++) {
      var s = lerp(s0, s1, azar(sem + i * 1.37)),
        p = ruta(s),
        q = ruta(s + 0.2),
        a = Math.atan2(q[0] - p[0], q[1] - p[1]),
        l = (azar(sem + i * 2.9) + azar(sem + i * 4.3) - 1) * ancho;
      r.push({
        p: [p[0] + Math.cos(a) * l, 0, p[1] - Math.sin(a) * l],
        rumbo: a / C.G2R + (azar(sem + i) - 0.5) * 24,
        lado: i % 2 ? 1 : -1,
        k: 0.35 + 0.4 * azar(sem + i * 5.1)
      });
    }
    return r;
  }
  function sobre(alto, H) {
    H.forEach(function (h) {
      if (!h.p[1]) h.p[1] = alto(h.p[0], h.p[2]);
    });
    return H;
  }
  function huellas(cs, t, atras) {
    var r = [];
    cs.forEach(function (c) {
      C.pisadas(c.A, t - (atras || 14), t).forEach(function (q) {
        r.push({
          p: q.p,
          rumbo: q.rumbo,
          lado: q.lado,
          k: suave(0, 0.09, t - q.t)
        });
      });
    });
    return r;
  }
  // una matriz: en o, girada ry grados, escala k; o con ejes propios
  function Mt(o, ry, k) {
    var T = global.THREE,
      M = new T.Matrix4().makeRotationY((ry || 0) * C.G2R);
    if (k != null) M.scale(k.length ? new T.Vector3(k[0], k[1], k[2]) : new T.Vector3(k, k, k));
    M.setPosition(o[0], o[1], o[2]);
    return M;
  }
  function Me(o, X, Y, Z) {
    var M = new global.THREE.Matrix4();
    M.set(X[0], Y[0], Z[0], o[0], X[1], Y[1], Z[1], o[1], X[2], Y[2], Z[2], o[2], 0, 0, 0, 1);
    return M;
  }
  // cabeceo rx, rumbo ry y ladeo rz (grados), en ese orden de afuera hacia adentro: Y, X, Z
  function Mr(o, rx, ry, rz) {
    var T = global.THREE,
      M = new T.Matrix4().makeRotationFromEuler(new T.Euler((rx || 0) * C.G2R, (ry || 0) * C.G2R, (rz || 0) * C.G2R, 'YXZ'));
    M.setPosition(o[0], o[1], o[2]);
    return M;
  }
  // lleva una mano a un punto (k 0..1), sin perder la pose que traia
  // lleva la mano S a un punto (k 0..1). Tres cosas para que el brazo no pegue un salto a mitad de camino: la mano rodea
  // el hombro (si pasa por encima, el brazo se da vuelta), el codo gira alrededor del brazo y la mano gira como un cuadro
  // entero; mezclar direcciones casi opuestas pasa por cero y da un tiron de un cuadro
  function lleva(p, S, w, k, o) {
    if (k <= 0) return p;
    o = o || {};
    var F = C.esqueleto(p),
      h = F['mano' + S],
      b = F['brazo' + S],
      c = F['codo' + S],
      s = S === 'L' ? 1 : -1,
      q = mez(h.o, w, k);
    var fz = F.torax.Z,
      d = sub(w, h.o),
      k0 = clamp(-ve.dot(sub(h.o, b.o), d) / Math.max(1e-6, ve.dot(d, d)), 0, 1),
      v = add(sub(h.o, b.o), mul(d, k0)),
      a = ve.dot(v, fz),
      pe = largo(sub(v, mul(fz, a)));
    q = add(q, mul(fz, clamp(0.36 - a, 0, 0.42) * (1 - suave(0.18, 0.36, pe)) * suave(0.02, 0.2, k0) * (1 - suave(0.8, 0.98, k0)) * Math.sin(Math.PI * k)));
    var eje = norma(sub(q, b.o)),
      pl = function (x) {
        return norma(sub(x, mul(eje, ve.dot(x, eje))));
      },
      p0 = pl(sub(c.o, mez(b.o, h.o, 0.5))),
      p1 = pl(o.polo || [s * 0.75, -0.65, -0.1]),
      an = Math.atan2(ve.dot(ve.cruz(p0, p1), eje), ve.dot(p0, p1)) * k;
    var M0 = K.marco(q, mul(h.Y, -1), h.Z),
      M1 = K.marco(q, norma(o.dedos || [0, 0, 1]), norma(o.pulgar || [-s * 0.5, 0.85, 0])),
      M = k >= 1 ? M1 : C.medio(M0, M1, k, q);
    p['brazo' + S] = {
      p: q,
      polo: add(mul(p0, Math.cos(an)), mul(ve.cruz(eje, p0), Math.sin(an))),
      dedos: mul(M.Y, -1),
      pulgar: M.Z
    };
    return p;
  }
  function apunta(p, k, adonde, dedos, pulgar, polo) {
    if (k <= 0) return p;
    var F = C.esqueleto(p);
    return lleva(p, 'R', add(F.brazoR.o, adonde), k, {
      dedos: dedos,
      pulgar: pulgar,
      polo: polo || [-0.8, -0.6, -0.1]
    });
  }
  // los brazos arriba que festejan
  function festeja(p, t, k, o) {
    o = o || {};
    var w = Math.sin(t * (o.vel || 9));
    ['L', 'R'].forEach(function (S, i) {
      var b = p['brazo' + S] || {},
        s = i ? -1 : 1,
        q = {
          flex: 150 + 10 * w * s,
          abre: 24 + 6 * w,
          codo: 24 - 10 * w * s,
          adentro: 0.2,
          giro: 0,
          muneca: [0, 0]
        };
      if (b.p) {
        if (k >= 0.5) p['brazo' + S] = q;
        return;
      }
      p['brazo' + S] = {
        flex: lerp(b.flex || 0, q.flex, k),
        abre: lerp(b.abre == null ? 10 : b.abre, q.abre, k),
        codo: lerp(b.codo || 0, q.codo, k),
        adentro: lerp(b.adentro == null ? 0.3 : b.adentro, 0.2, k),
        giro: lerp(b.giro || 0, 0, k),
        muneca: [0, 0]
      };
      p['hombro' + S] = lerp(p['hombro' + S] || 0, 14, k);
    });
    return p;
  }
  function sudor(e, t, F, n) {
    for (var i = 0; i < (n || 6); i++) {
      var v = 0.75 + 0.35 * azar(i * 3.3),
        k = Math.floor(t / v + azar(i)),
        te = (t / v + azar(i) - k) * v,
        s = k * 7.7 + i * 3.1,
        l = azar(s) < 0.5 ? 1 : -1,
        p = C.pegado(F, 'cabeza', [l * (0.075 + 0.02 * azar(s + 1)), 1.62 + 0.08 * azar(s + 2), 0.05 + 0.04 * azar(s + 3)]),
        vx = F.cabeza.X[0] * l * (0.25 + 0.3 * azar(s + 4)),
        y = p[1] + 0.35 * te - 4.9 * te * te;
      if (te < 0.55) e(p[0] + vx * te, y, p[2] + 0.12 * te, 0.0042, 0, 1.4, 1, 0, 0.85, 0.93, 0.98, 0.9);
    }
  }
  // el parche del pecho (el dorsal): arriba una palabra, abajo el numero; a la derecha, el dibujo de la gorra
  function parche(o) {
    var t = null;
    return function () {
      if (t) return t;
      var c = document.createElement('canvas'),
        g = c.getContext('2d');
      c.width = 1024;
      c.height = 352;
      t = new global.THREE.CanvasTexture(c);
      t.minFilter = global.THREE.LinearMipmapLinearFilter;
      C.conLetras(t, function () {
        g.clearRect(0, 0, 1024, 352);
        g.fillStyle = '#FBF8F1';
        g.fillRect(0, 0, 512, 352);
        g.fillStyle = o.banda || '#FFC800';
        g.fillRect(0, 0, 512, 74);
        g.fillStyle = '#14110F';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '700 ' + (o.pxA || 50) + 'px "Barlow Semi Condensed", Arial';
        g.fillText(o.arriba, 256, 40);
        g.font = (o.px || 176) + 'px "Archivo Black", Arial Black, Arial';
        g.fillText(o.num, 256, 206);
        g.fillStyle = o.pie || '#D9362B';
        g.fillRect(0, 316, 512, 36);
        g.fillStyle = '#14110F';
        [[24, 98], [488, 98], [24, 292], [488, 292]].forEach(function (p) {
          g.beginPath();
          g.arc(p[0], p[1], 9, 0, 7);
          g.fill();
        });
        g.fillStyle = '#FBF8F1';
        g.font = '250px "Archivo Black", Arial Black, Arial';
        g.fillText('T', 768, 190);
      });
      return t;
    };
  }
  function taller(ID, cfg) {
    cfg = cfg || {};
    var TOMAS = [],
      VIDEO = {
        id: ID,
        tomas: TOMAS,
        revelado: cfg.revelado || {}
      },
      BAJA = cfg.baja || {},
      TOR = cfg.tor || {
        gorra: true,
        manoL: 'puno',
        manoR: 'puno'
      },
      OTROS = cfg.otros || [],
      ESC = [],
      INICIO = [],
      PECHOS = cfg.parches || (cfg.parche ? [cfg.parche] : []);
    var pecho = function (id) {
      return id && PECHOS.length ? PECHOS[(+String(id).replace(/\D/g, '') || 0) % PECHOS.length] : cfg.parche;
    }; // el dorsal de cada uno
    var voz = function (T) {
      return global.PS && global.VOCES && global.VOCES[ID] ? global.PS.volumen(global.VOCES[ID], T) : 0;
    };
    // cuanto abre la boca: la voz casi siempre va llena, asi que se le suma el vaiven de las silabas
    var labios = function (T) {
      var v = voz(T);
      return Math.pow(v, 1.4) * (0.70 + 0.30 * Math.sin(T * 33) * Math.sin(T * 12.3 + 1));
    };
    function corredor(o) {
      var A = C.actor(o.base || C.CORRE, Object.assign({
          suelo: o.alto
        }, o)),
        V = C.vestir(function (t) {
          var p = C.locomocion(t, A);
          return o.retoca ? o.retoca(p, t, A) : p;
        }, o.t0, o.t1, {
          viento: o.viento || [0.6, 0, 0.2],
          nuca: !!o.nuca,
          mochila: !!o.mochila,
          medalla: !!o.medalla,
          color: o.modelo && o.modelo.colores && o.modelo.colores.gorra || COL.rojo
        });
      return {
        A: A,
        V: V,
        modelo: o.modelo || TOR,
        F: V.F,
        en: function (t, ac, ob, cara, mas) {
          var F = V.F(t);
          ac.push(Object.assign({
            modelo: o.modelo || TOR,
            F: F,
            cara: cara || {},
            caraId: o.caraId,
            sudor: o.sudor || 0,
            parche: o.parche || pecho(o.caraId)
          }, mas || {}));
          if (o.nuca || o.medalla) V.objetos(t, F).forEach(function (q) {
            ob.push(q);
          });
          return F;
        }
      };
    }
    function toma(de, a, o) {
      var es = o.estado;
      TOMAS.push(Object.assign({
        de: de,
        a: a
      }, o, {
        estado: function (t, to) {
          var E = es(t, to);
          if (E.cam.baja == null) E.cam.baja = BAJA[o.nombre] || 0;
          return E;
        }
      }));
    }

    /* figuras: [{ modelo, pose(u, to) -> pose, cara(t, u), caraId, ropa: opciones de vestir (tela de la nuca, medalla), sudor, parche }]
       desde / tau(t): el segundo de la accion; objetos(u, t, ob, Fs, to, q); cam(q, t, u, Fs, to); polvo(e, u, t, Fs, to, k); sombra(Fs, to, u) */
    function escena(de, a, nombre, o) {
      toma(de, a, Object.assign({}, o, {
        nombre: nombre,
        prepara: function (to) {
          var d0 = o.desde || 0;
          to.tau = o.tau || function (t) {
            return t - de + d0;
          };
          if (o.arma) o.arma(to);
          var t0 = to.tau(de) - 0.05,
            t1 = to.tau(a) + 0.1;
          to.figs = (o.figuras || []).map(function (f) {
            var p = function (t) {
              return f.pose(t, to);
            };
            return {
              f: f,
              V: f.ropa ? C.vestir(p, t0, t1, Object.assign({
                nuca: false,
                mochila: false
              }, f.ropa)) : null,
              p: p
            };
          });
        },
        estado: function (t, to) {
          var u = to.tau(t),
            q = clamp((t - de) / (a - de), 0, 1),
            ac = [],
            ob = [],
            Fs = to.figs.map(function (g) {
              var F = g.V ? g.V.F(u) : C.esqueleto(g.p(u)),
                f = g.f;
              if (f.ve && !f.ve(t, u, to)) return F;
              ac.push(Object.assign({
                modelo: f.modelo || TOR,
                F: F,
                cara: f.cara ? f.cara(t, u) : {
                  boca: 'seria',
                  cejas: 0.3,
                  parpado: C.parpado(t, 0.3)
                },
                caraId: f.caraId,
                sudor: f.sudor || 0,
                parche: f.parche || pecho(f.caraId),
                linea: f.linea,
                sombra: f.sombra
              }, f.mas || {}));
              if (g.V) g.V.objetos(u, F).forEach(function (x) {
                ob.push(x);
              });
              return F;
            });
          if (o.objetos) o.objetos(u, t, ob, Fs, to, q, ac);
          var g0 = Fs[0] ? Fs[0].pelvis.o : [0, 0, 0],
            cam = o.cam(q, t, u, Fs, to);
          if (!cam.libre && to.lugar.alto) cam.p = arribaDe(to.lugar.alto, cam.p, cam.piso);
          return Object.assign({
            cam: cam,
            actores: ac,
            objetos: ob,
            tiempo: u,
            animo: o.animo,
            estela: o.estela ? o.estela(Fs, u, to) : null,
            sombra: o.sombra ? o.sombra(Fs, to, u) : [g0[0], g0[1], g0[2], o.sombraR || 2.4],
            huellas: [],
            areaHuellas: [g0[0], g0[2], 6],
            polvo: o.polvo ? function (e, k) {
              o.polvo(e, u, t, Fs, to, k);
            } : null
          }, o.luces ? {
            focos: o.luces(Fs, to, u, t)
          } : {}, o.reve ? {
            revelado: o.reve(t, q)
          } : {}, o.cielo ? {
            cieloT: o.cielo(t)
          } : {}, o.corre ? {
            corre: o.corre(u, t)
          } : {});
        }
      }));
    }
    // alguien que corre o camina: el pie clavado, su polvo y su camara
    function pista(de, a, nombre, o) {
      toma(de, a, Object.assign({}, o, {
        nombre: nombre,
        prepara: function (to) {
          var al = to.lugar.alto,
            d0 = o.desde == null ? 1 : o.desde;
          to.tau = o.tau || function (t) {
            return t - de + d0;
          };
          var t0 = to.tau(de) - 0.05,
            t1 = to.tau(a) + 0.1;
          to.c = corredor(Object.assign({
            alto: al,
            t0: t0,
            t1: t1
          }, o.corr));
          to.otros = (o.otros || []).map(function (q, i) {
            return corredor(Object.assign({
              alto: al,
              t0: t0,
              t1: t1,
              modelo: OTROS[i % OTROS.length],
              caraId: 'otro' + i % 3
            }, q));
          });
          to.viejas = o.viejas ? sobre(al, o.viejas(to)) : [];
          if (o.arma) o.arma(to);
        },
        estado: function (t, to) {
          var u = to.tau(t),
            q = clamp((t - de) / (a - de), 0, 1),
            ac = [],
            ob = [],
            F = to.c.en(u, ac, ob, o.cara ? o.cara(t, u) : {
              boca: 'seria',
              cejas: 0.4,
              parpado: C.parpado(t, 0.3)
            }, o.actor),
            g = F.pelvis.o;
          to.otros.forEach(function (c, i) {
            c.en(u, ac, ob, {
              boca: ['seria', 'dientes', 'sonrisa'][i % 3],
              cejas: 0.3,
              parpado: C.parpado(t, i)
            }, o.actorOtros);
          });
          if (o.objetos) o.objetos(u, t, ob, F, to, q, ac);
          var cam = o.cam(g, q, t, F, to, u);
          if (cam.libre !== true) cam.p = arribaDe(to.lugar.alto, cam.p, cam.piso);
          return Object.assign({
            cam: cam,
            actores: ac,
            objetos: ob,
            tiempo: u,
            animo: o.animo,
            sombra: o.sombra ? o.sombra(F, to, u) : [g[0], g[1], g[2], o.sombraR || 2.4],
            huellas: o.conHuellas ? huellas([to.c].concat(to.otros), u, o.atras).concat(to.viejas) : [],
            areaHuellas: [g[0], g[2], o.area || 12],
            hunde: o.hunde || 0,
            polvo: function (e, k) {
              if (o.pol) {
                C.polvoPisadas(e, to.c.A, u, o.pol);
                to.otros.forEach(function (c) {
                  C.polvoPisadas(e, c.A, u, Object.assign({}, o.pol, {
                    granos: 0
                  }));
                });
              }
              if (o.emite) o.emite(e, to, u, t, F, k);
            }
          }, o.luces ? {
            focos: o.luces(F, to, u, t)
          } : {}, o.cielo ? {
            cieloT: o.cielo(t)
          } : {}, o.reve ? {
            revelado: o.reve(t, q)
          } : {});
        }
      }));
    }
    // le habla a la camara, parado
    function habla(de, a, nombre, o) {
      escena(de, a, nombre, Object.assign({}, o, {
        tau: function (t) {
          return t;
        },
        figuras: [{
          modelo: Object.assign({}, o.modelo || TOR, {
            fino: true,
            manoL: o.manoL || 'puno',
            manoR: o.mano || 'senala'
          }),
          ropa: o.ropa,
          parche: o.parche || pecho(),
          sudor: o.sudor,
          pose: function (T) {
            return o.pose(C.parado(T, {
              suelo: o.lugar.alto,
              ancho: o.ancho || 0.14,
              rumbo: o.vuelta || 0,
              p: o.p || [0, 0, 0]
            }), T, voz(T));
          },
          cara: function (T) {
            var v = voz(T);
            return Object.assign({
              boca: v > 0.06 ? 'abierta' : 'sonrisa',
              abre: 0.10 + labios(T) * 1.05,
              feliz: false,
              parpado: C.parpado(T, 0.35),
              cejas: 0.1
            }, o.cara ? o.cara(T, v) : {});
          }
        }].concat(o.mas || []),
        cam: function (q, T) {
          var p = o.p || [0, 0, 0];
          return o.cam(q, T, o.lugar.alto(p[0], p[2]));
        }
      }));
    }

    /* ---------------- el reloj, los rotulos y el sonido ---------------- */
    function reloj(lim, durs) {
      var n = ESC.length;
      return {
        ida: function (T) {
          var i = 0;
          while (i < n - 1 && T >= lim[i + 1]) i++;
          return INICIO[i] + (T - lim[i]) / (T > lim[i] + durs[i] ? 1 : durs[i] / ESC[i].dur);
        },
        vuelta: function (t) {
          var i = 0;
          while (i < n - 1 && t >= INICIO[i + 1]) i++;
          return lim[i] + (t - INICIO[i]) * durs[i] / ESC[i].dur;
        }
      };
    }
    // las pisadas de una toma: mas suaves cuanto mas lejos esta la camara
    function pasosDe(to, tipo) {
      if (to._pasos) return to._pasos;
      var r = to._pasos = [],
        A = to.c && to.c.A;
      if (!to.tau || to.sinPasos) return r;
      // los que trepan (G) o nadan (N): cada mano y cada pie que se apoya, cada brazo que entra al agua
      if (!A) {
        (to.figs || []).slice(0, 3).forEach(function (g, i) {
          var f = g.f,
            L = f.G ? C.apoyosDe(f.G, to.tau(to.de), to.tau(to.a)) : f.N ? C.brazadas(f.N, to.tau(to.de), to.tau(to.a)) : [];
          var u0 = to.tau(to.de);
          for (var t = to.de; t < to.a && L.length; t += 1 / 60) {
            var u1 = to.tau(t);
            L.forEach(function (p) {
              if (p.t > u0 && p.t <= u1) {
                var d = largo(sub(to.estado(t, to).cam.p, p.p));
                r.push([to.paso || (f.N ? 'brazada' : tipo), t, clamp(2.2 / Math.max(1.6, d), 0.05, 1) * (i ? 0.5 : 0.9) * (to.pasoK || 1)]);
              }
            });
            u0 = u1;
          }
        });
        return r;
      }
      var P = C.pisadas(A, to.tau(to.de), to.tau(to.a)),
        dt = 1 / 120,
        u0 = to.tau(to.de);
      for (var t = to.de + dt; t < to.a; t += dt) {
        var u1 = to.tau(t);
        P.forEach(function (p) {
          if (p.t > u0 && p.t <= u1) {
            var d = largo(sub(to.estado(t, to).cam.p, p.p));
            r.push([to.paso || tipo, t, clamp(2.6 / Math.max(1.6, d), 0.05, 1) * (A.v > 2 ? 1 : 0.75) * (to.pasoK || 1)]);
          }
        });
        u0 = u1;
      }
      return r;
    }
    function registrar(o) {
      ESC = o.escenas;
      VIDEO.hud = o;
      var s = 0;
      INICIO.length = 0;
      ESC.forEach(function (e) {
        INICIO.push(s);
        s += e.dur;
      });
      TOMAS.sort(function (a, b) {
        return a.de - b.de;
      });
      function Rotulos(p) {
        var t = p.t,
          H = C.HUD,
          r = [],
          to = C.tomaDe(VIDEO, t),
          de = o.etapasDe || (o.etapas || []).length;
        (o.rotulos || []).forEach(function (q, i) {
          if (t >= q[0] && (q[1] == null || t < q[1])) r.push(/*#__PURE__*/React.createElement(H.Rot, {
            key: 'r' + i,
            T: t,
            text: q[2],
            s: q[3],
            cuando: q[0],
            hasta: q[1]
          }));
        });
        (o.etapas || []).forEach(function (e, i) {
          if (t >= e[0] && t < e[1]) r.push(/*#__PURE__*/React.createElement(H.Etapa, {
            key: 'e' + i,
            T: t,
            pre: o.etapaPre,
            num: e[2],
            nombre: e[3],
            px: e[4],
            de: de,
            k: (t - e[0]) / ((e[5] || e[1]) - e[0]),
            cuando: e[0],
            hasta: e[1]
          }));
        });
        (o.fichas || []).forEach(function (q, i) {
          if (t >= q[0] && t < q[1]) r.push(/*#__PURE__*/React.createElement(H.Ficha, {
            key: 'f' + i,
            T: t,
            text: q[2],
            color: q[3],
            y: q[4] || 418,
            px: q[5],
            cuando: q[0],
            hasta: q[1]
          }));
        });
        (o.contadores || []).forEach(function (q, i) {
          if (t >= q.cuando && t < q.hasta) r.push(/*#__PURE__*/React.createElement(H.Contador, _extends({
            key: 'c' + i,
            T: t
          }, q)));
        });
        if (o.capas) o.capas(t, to, r, H);
        return /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            inset: 0
          }
        }, r);
      }
      function suena(t, rel) {
        var S = global.REELS && global.REELS.ayudas.sonido,
          to = C.tomaDe(VIDEO, t);
        if (!S || !/\/render/.test(global.location.hash)) return;
        (o.suena || []).concat(pasosDe(to, o.paso || 'arena')).forEach(function (q) {
          if (q[1] >= to.de - 0.6 && q[1] < to.a) S(q[0], Math.max(0, rel.vuelta(q[1])), (q[2] == null ? 1 : q[2]) * (NV[q[0]] == null ? NV['*'] : NV[q[0]]));
        });
      }
      // los efectos van unos 15 dB debajo de la voz; nivel: { '*': 0.5, publico: 0.2 } los baja por tipo
      var NV = Object.assign({
        '*': 0.7,
        publico: 0.25
      }, o.nivel);
      function Escena(p) {
        var rel = reloj(p.limites, p.durs),
          t = Math.max(0, rel.ida(p.T));
        suena(t, rel);
        return /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            inset: 0,
            background: '#14110F'
          }
        }, /*#__PURE__*/React.createElement(C.Lienzo, {
          video: VIDEO,
          T: t
        }), global.CAPAS_FUERA ? null : /*#__PURE__*/React.createElement(Rotulos, {
          t: t
        }), /*#__PURE__*/React.createElement(global.PS.Subtitulos, {
          T: t,
          voz: global.VOCES && global.VOCES[ID],
          claves: o.claves || {},
          y: 1460
        }));
      }
      (global.CINE_VIDEOS = global.CINE_VIDEOS || {})[ID] = VIDEO;
      if (global.REELS && C.HUD) global.REELS.registrar({
        id: ID,
        titulo: o.titulo,
        estilo: 2,
        escenas: ESC.map(function (e, i) {
          var v = global.VOCES && global.VOCES[ID];
          return {
            nombre: e.nombre,
            vo: e.vo,
            dur: v && v.durs ? v.durs[i] : e.dur,
            C: Escena,
            continua: true
          };
        }),
        accion: {
          dur: o.accion || 2.16,
          pregunta: '¿QUIERES VER MÁS?',
          vo: '¿Quieres ver más videos similares?'
        },
        cierreVo: 'Sígueme para más contenido.'
      });
    }
    return {
      ID: ID,
      VIDEO: VIDEO,
      TOMAS: TOMAS,
      TOR: TOR,
      OTROS: OTROS,
      voz: voz,
      labios: labios,
      corredor: corredor,
      toma: toma,
      escena: escena,
      pista: pista,
      habla: habla,
      registrar: registrar
    };
  }
  Object.assign(C, {
    taller: taller,
    mano: mano,
    ritmo: ritmo,
    arribaDe: arribaDe,
    pisado: pisado,
    sobre: sobre,
    huellasDe: huellas,
    Mt: Mt,
    Me: Me,
    Mr: Mr,
    lleva: lleva,
    apunta: apunta,
    festeja: festeja,
    sudor: sudor,
    parche: parche
  });
})(window);
