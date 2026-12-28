/* GENERADO por compilar.js desde cine-mundo.jsx — no editar a mano. */
/* ============================================================
   CINE-MUNDO — agrega a window.CINE lo que rodea a Tor: telas y cosas con fisica, polvo, dunas, montañas,
   utileria del desierto, luces del dia a la noche y poses sueltas. Va despues de cine-luz.jsx.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    azar = C.azar,
    curva = C.curva,
    G2R = C.G2R;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    dot = ve.dot,
    cruz = ve.cruz,
    norma = ve.norma,
    largo = ve.largo,
    mez = ve.mez;

  /* ============================================================
     VESTIR: a una pose que corre en el tiempo le agrega lo que cuelga y rebota.
     vestir(pose(t), t0, t1, { nuca, mochila, medalla, viento: [x, y, z], color }) ->
       { F(t) los marcos, objetos(t) las telas listas, pose(t) }
     La fisica se integra una vez (1/120 s) y queda guardada.
     ============================================================ */
  var DT = 1 / 120,
    NU = 13,
    NV = 8,
    serie = 0;
  function vestir(poseFn, t0, t1, o) {
    o = Object.assign({
      nuca: true,
      mochila: true,
      medalla: false,
      viento: [0.5, 0, 0.2],
      color: K.COL.rojo
    }, o || {});
    var id = 'v' + serie++,
      S = null,
      tl = null,
      ci = null,
      dis = null,
      T0 = t0 - 1.2,
      n = Math.ceil((t1 - T0) / DT) + 3;
    function pre() {
      if (S) return;
      S = {
        mo: [],
        nu: [],
        me: [],
        F: []
      };
      var mo = [0, 0, 0, 0],
        mv = [0, 0, 0, 0],
        ya = null,
        va = null,
        P = null,
        Q = null,
        R = null,
        m = null,
        m0 = null,
        i,
        j,
        k;
      for (var q = 0; q < n; q++) {
        var t = T0 + q * DT,
          p = poseFn(t),
          F0 = C.esqueleto(p),
          tx = F0.torax.o,
          vel = ya ? mul(sub(tx, ya), 1 / DT) : [0, 0, 0],
          ac = va ? mul(sub(vel, va), 1 / DT) : [0, 0, 0];
        ya = tx;
        va = vel;
        if (q < 3) ac = [0, 0, 0];
        // la mochila: masa con resorte (sube y baja, cabecea y se ladea)
        var al = C.aLocal(F0.torax, ac),
          y1 = clamp(al[1], -40, 40),
          x1 = clamp(al[0], -20, 20),
          z1 = clamp(al[2], -20, 20);
        var paso = function (a, w, z, f, lim) {
          mv[a] += (-w * w * mo[a] - 2 * z * w * mv[a] - f) * DT;
          mo[a] = clamp(mo[a] + mv[a] * DT, -lim, lim);
        };
        paso(0, 21, 0.3, y1 * 0.42, 0.028);
        paso(1, 17, 0.28, y1 * 13 + z1 * 9, 6);
        paso(2, 15, 0.3, x1 * 20, 6);
        S.mo.push([mo[0], mo[1], mo[2]]);
        if (o.nuca) {
          var F = F0,
            rad = function (j) {
              return 1.0 + 0.016 * j;
            };
          if (!P) {
            P = new Float32Array(NU * NV * 3);
            for (j = 0; j < NV; j++) for (i = 0; i < NU; i++) {
              var w = C.pegado(F, 'cabeza', reposo(i, j));
              P.set(w, (j * NU + i) * 3);
            }
            Q = P.slice();
            for (i = 0; i < NU * NV; i++) for (j = 0; j < 3; j++) Q[i * 3 + j] -= vel[j] * DT / 2;
            R = [];
            for (j = 0; j < NV; j++) for (i = 0; i < NU; i++) {
              [[1, 0], [0, 1], [1, 1], [-1, 1], [0, 2], [2, 0]].forEach(function (d) {
                var a = i + d[0],
                  b = j + d[1];
                if (a < 0 || a >= NU || b >= NV) return;
                R.push([j * NU + i, b * NU + a, largo(sub(reposo(i, j), reposo(a, b))), d[0] === 0 && d[1] === 1 ? 1 : d[1] === 2 || d[0] === 2 ? 0.25 : 0.7]);
              });
            }
          }
          var vi = o.viento,
            ra = 0.8 + 0.5 * Math.sin(t * 3.1) + 0.4 * Math.sin(t * 7.7 + 1),
            hC = F.cabeza,
            col = [[0, 1.655, -0.004, 0.106, 0.135, 0.12, 'cabeza'], [0, 1.5, -0.03, 0.07, 0.12, 0.068, 'cuello'], [0, 1.41, -0.04, 0.19, 0.075, 0.1, 'torax'], [0.112, 1.652, -0.004, 0.026, 0.046, 0.034, 'cabeza'], [-0.112, 1.652, -0.004, 0.026, 0.046, 0.034, 'cabeza']];
          for (var ss = 0; ss < 2; ss++) {
            var h = DT / 2;
            for (k = NU; k < NU * NV; k++) {
              var a = k * 3,
                vx = (P[a] - Q[a]) / h,
                vy = (P[a + 1] - Q[a + 1]) / h,
                vz = (P[a + 2] - Q[a + 2]) / h,
                fl = 2.2 * Math.sin(t * 17 + k % NU * 0.9 + Math.floor(k / NU) * 0.7) + 1.4 * Math.sin(t * 29 + k % NU * 1.7),
                dr = 2.1;
              Q[a] = P[a];
              Q[a + 1] = P[a + 1];
              Q[a + 2] = P[a + 2];
              P[a] += (vx * 0.996 + (dr * (vi[0] * ra - vx) + fl * 0.5) * h) * h;
              P[a + 1] += (vy * 0.996 + (dr * (vi[1] - vy) * 0.7 - 9.8 + fl * 0.6) * h) * h;
              P[a + 2] += (vz * 0.996 + (dr * (vi[2] * ra - vz) + fl * 0.4) * h) * h;
            }
            for (i = 0; i < NU; i++) P.set(C.pegado(F, 'cabeza', reposo(i, 0)), i * 3);
            for (var it = 0; it < 7; it++) {
              for (k = 0; k < R.length; k++) {
                var r = R[k],
                  a1 = r[0] * 3,
                  b1 = r[1] * 3,
                  dx = P[b1] - P[a1],
                  dy = P[b1 + 1] - P[a1 + 1],
                  dz = P[b1 + 2] - P[a1 + 2],
                  l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6,
                  e = (l - r[2]) / l * r[3],
                  wa = r[0] < NU ? 0 : r[1] < NU ? 1 : 0.5,
                  wb = r[1] < NU ? 0 : r[0] < NU ? 1 : 0.5;
                P[a1] += dx * e * wa;
                P[a1 + 1] += dy * e * wa;
                P[a1 + 2] += dz * e * wa;
                P[b1] -= dx * e * wb;
                P[b1 + 1] -= dy * e * wb;
                P[b1 + 2] -= dz * e * wb;
              }
              if (it % 2 === 0) for (k = NU; k < NU * NV; k++) for (var c = 0; c < 5; c++) {
                var cc = col[c],
                  fr = F[cc[6]],
                  b0 = K.BIND[cc[6]].o,
                  w2 = [P[k * 3], P[k * 3 + 1], P[k * 3 + 2]],
                  lo = sub(add(C.aLocal(fr, sub(w2, fr.o)), b0), [cc[0], cc[1], cc[2]]),
                  u = Math.sqrt(lo[0] * lo[0] / (cc[3] * cc[3]) + lo[1] * lo[1] / (cc[4] * cc[4]) + lo[2] * lo[2] / (cc[5] * cc[5]));
                if (c === 0) {
                  var te = 1.716 + 0.14 * (lo[2] + cc[2]) - 0.35 * 0.0245 * Math.floor(k / NU);
                  if (lo[1] + cc[1] > te) {
                    lo[1] = te - cc[1];
                    u = Math.min(u, 0.9999);
                    if (u >= 0.9999 || true) {
                      var n0 = add(fr.o, C.aMundo(fr, sub(add(lo, [cc[0], cc[1], cc[2]]), b0)));
                      P[k * 3] = n0[0];
                      P[k * 3 + 1] = n0[1];
                      P[k * 3 + 2] = n0[2];
                      u = Math.sqrt(lo[0] * lo[0] / (cc[3] * cc[3]) + lo[1] * lo[1] / (cc[4] * cc[4]) + lo[2] * lo[2] / (cc[5] * cc[5]));
                    }
                  }
                }
                if (u < 1) {
                  lo = mul(lo, 1 / Math.max(u, 0.2));
                  var nw = add(fr.o, C.aMundo(fr, sub(add(lo, [cc[0], cc[1], cc[2]]), b0)));
                  P[k * 3] = nw[0];
                  P[k * 3 + 1] = nw[1];
                  P[k * 3 + 2] = nw[2];
                }
              }
            }
          }
          S.nu.push(P.slice());
        }
        if (o.medalla) {
          // una pesa colgada de dos puntos del cuello, apoyada en el pecho
          var LM = 0.245,
            an = C.pegado(F0, 'torax', [0, 1.475, 0.055]);
          if (!m) {
            m = C.pegado(F0, 'torax', [0, 1.225, 0.13]);
            m0 = m;
          }
          var v2 = mul(sub(m, m0), 1 / DT);
          v2 = add(vel, mul(sub(v2, vel), 0.985));
          m0 = m;
          m = add(m, mul(add(v2, [0, -9.8 * DT, 0]), DT));
          for (it = 0; it < 4; it++) {
            var dd = sub(m, an),
              ld = largo(dd);
            if (ld > LM) m = add(an, mul(dd, LM / ld));
            var lt = add(C.aLocal(F0.torax, sub(m, F0.torax.o)), K.BIND.torax.o),
              zp = Math.max(pecho(lt[0], lt[1]), pecho(lt[0], lt[1] - 0.05)) + 0.011,
              fu = lt[2] < zp || lt[1] > 1.29 || lt[2] > zp + 0.09 || Math.abs(lt[0]) > 0.07;
            if (fu) {
              lt[0] = clamp(lt[0], -0.07, 0.07);
              lt[1] = Math.min(lt[1], 1.29);
              lt[2] = clamp(lt[2], zp, zp + 0.09);
              m = add(F0.torax.o, C.aMundo(F0.torax, sub(lt, K.BIND.torax.o)));
            }
          }
          S.me.push(add(C.aLocal(F0.torax, sub(m, F0.torax.o)), K.BIND.torax.o));
        }
      }
    }
    function en(L, t, f) {
      var x = clamp((t - T0) / DT, 0, L.length - 1.001),
        i = Math.floor(x);
      return f(L[i], L[i + 1], x - i);
    }
    function pose(t) {
      var p = poseFn(t);
      if (o.mochila) {
        pre();
        var m = en(S.mo, t, mez);
        p.mochila = [0, m[0], 0, m[1], m[2]];
      }
      return p;
    }
    return {
      pose: pose,
      F: function (t) {
        return C.esqueleto(pose(t));
      },
      objetos: function (t, F) {
        var r = [];
        pre();
        F = F || C.esqueleto(pose(t));
        if (o.nuca) {
          if (!tl) tl = C.tela(NU, NV, o.color, 2, 0.006, function (u, v) {
            return v > 0.86 ? 0xF4F1EA : o.color;
          });
          r.push({
            id: id + 'n',
            tela: tl,
            pts: en(S.nu, t, function (a, b, k) {
              var q = new Float32Array(a.length);
              for (var i = 0; i < q.length; i++) q[i] = a[i] + (b[i] - a[i]) * k;
              return q;
            })
          });
        }
        if (o.medalla) {
          if (!ci) {
            ci = [C.tela(3, 12, 0xFFC800, 2, 0.004, function (u) {
              return u > 0.8 ? 0xF4F1EA : 0xD9362B;
            }), C.tela(3, 12, 0xFFC800, 2, 0.004, function (u) {
              return u > 0.8 ? 0xF4F1EA : 0xD9362B;
            })];
            dis = medalla();
          }
          var ml = en(S.me, t, mez),
            aM = function (q) {
              return add(F.torax.o, C.aMundo(F.torax, sub(q, K.BIND.torax.o)));
            };
          [-1, 1].forEach(function (s, q) {
            var pts = new Float32Array(3 * 12 * 3),
              a = [s * 0.062, 1.492, -0.02],
              b = add(ml, [0, 0.012, 0]);
            for (var j = 0; j < 12; j++) {
              var u = j / 11,
                c = mez(a, b, u);
              c[0] += s * 0.012 * Math.sin(u * Math.PI);
              c[2] = Math.max(c[2], pecho(c[0], c[1]) + (c[1] > 1.45 ? 0.011 : 0.006));
              for (var i = 0; i < 3; i++) {
                var w = aM([c[0] + (i - 1) * 0.0115, c[1] - (i - 1) * s * 0.004, Math.max(c[2], pecho(c[0] + (i - 1) * 0.0115, c[1]) + 0.006)]);
                pts.set(w, (j * 3 + i) * 3);
              }
            }
            r.push({
              id: id + 'c' + q,
              tela: ci[q],
              pts: pts
            });
          });
          var M = new global.THREE.Matrix4(),
            X = F.torax.X,
            Y = F.torax.Y,
            Z = F.torax.Z,
            oo = aM(ml),
            gi = Math.sin(t * 5.3) * 0.12,
            X2 = add(mul(X, Math.cos(gi)), mul(Z, Math.sin(gi))),
            Z2 = cruz(X2, Y);
          M.set(X2[0], Y[0], Z2[0], oo[0], X2[1], Y[1], Z2[1], oo[1], X2[2], Y[2], Z2[2], oo[2], 0, 0, 0, 1);
          r.push({
            id: id + 'd',
            geo: dis,
            M: M
          });
        }
        return r;
      }
    };
  }
  function reposo(i, j) {
    var f = (i / (NU - 1) * 2 - 1) * 1.68,
      r = 1.0 + 0.032 * j + 0.012 * Math.cos(i * Math.PI) * Math.min(1, j / 3),
      z = -0.012 - 0.1235 * Math.cos(f) * r;
    return [0.1085 * Math.sin(f) * r, 1.724 + 0.14 * z - 0.0245 * j, z];
  }
  function pecho(x, y) {
    return K.frente(x, y);
  }
  var _med = null;
  function medalla() {
    if (_med) return _med;
    var T = global.THREE,
      d = new T.CylinderGeometry(0.043, 0.043, 0.008, 40),
      a = new T.TorusGeometry(0.041, 0.0052, 10, 40),
      s = estrella(0.027, 0.0125, 0.005);
    return _med = C.juntar([{
      geo: d,
      color: 0xF0B429,
      tipo: 3,
      r: [90, 0, 0],
      p: [0, -0.045, 0]
    }, {
      geo: a,
      color: 0xFFD24D,
      tipo: 3,
      p: [0, -0.045, 0]
    }, {
      geo: s,
      color: 0xFFF0B0,
      tipo: 3,
      p: [0, -0.045, 0.004]
    }, {
      geo: new T.TorusGeometry(0.008, 0.0025, 8, 16),
      color: 0xD8D4CC,
      tipo: 3,
      p: [0, 0.004, 0]
    }]);
  }
  function estrella(r1, r2, g) {
    var T = global.THREE,
      s = new T.Shape();
    for (var i = 0; i < 10; i++) {
      var r = i % 2 ? r2 : r1,
        a = i * Math.PI / 5;
      s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r);
    }
    s.closePath();
    return new T.ExtrudeGeometry(s, {
      depth: g,
      bevelEnabled: false
    });
  }

  /* ============================================================
     POLVO: cada pisada levanta una nube baja y granos que caen; todo sale de T
     ============================================================ */
  var ARE = [0.86, 0.64, 0.42];
  function polvoPisadas(emit, A, t, o) {
    o = Object.assign({
      k: 1,
      vida: 1.0,
      granos: 1,
      viento: [0.5, 0, 0.2]
    }, o || {});
    var ps = C.pisadas(A, t - 1.6, t),
      gl = 9.8;
    ps.forEach(function (q) {
      var a = q.rumbo * G2R,
        dx = Math.sin(a),
        dz = Math.cos(a),
        s0 = q.k * 91 + (A.fase * 1000 | 0);
      [[q.t + 0.015, 0], [q.t1 - 0.05, 1]].forEach(function (e) {
        var te = t - e[0];
        if (te < 0) return;
        var des = e[1],
          n = Math.round((des ? 13 : 9) * o.k),
          i;
        if (te < o.vida * 1.4) for (i = 0; i < n; i++) {
          var s = s0 + i * 7.7 + des * 333,
            vi = o.vida * (0.6 + 0.8 * azar(s)),
            u = te / vi;
          if (u >= 1) continue;
          var an = azar(s + 1) * 6.283,
            v = 0.35 + 0.75 * azar(s + 2),
            fr = (1 - Math.exp(-te * 4.5)) / 4.5,
            px = des ? -0.55 - 0.9 * azar(s + 3) : 0.12,
            base = des ? 0.12 : -0.02;
          var x = q.p[0] + dx * base + (Math.cos(an) * v * 0.55 + dx * px * 1.6) * fr + o.viento[0] * te * 0.35,
            z = q.p[2] + dz * base + (Math.sin(an) * v * 0.55 + dz * px * 1.6) * fr + o.viento[2] * te * 0.35,
            y = q.p[1] + 0.015 + (0.3 + 0.75 * azar(s + 4)) * fr * (des ? 1.25 : 0.7);
          emit(x, y, z, 0.035 + (0.15 + 0.13 * azar(s + 5)) * Math.pow(u, 0.55), an, 1, 0, azar(s + 6) * 9, ARE[0], ARE[1], ARE[2], 0.30 * Math.min(1.3, o.k) * Math.pow(1 - u, 1.6) * suave(0, 0.05, u));
        }
        if (o.granos && te < 0.75) {
          n = Math.round((des ? 34 : 14) * o.granos);
          for (i = 0; i < n; i++) {
            s = s0 + 5000 + i * 3.3 + des * 777;
            an = azar(s) * 6.283;
            var ab = 0.25 + 0.6 * azar(s + 1),
              v1 = des ? 1.2 + 1.9 * azar(s + 2) : 0.5 + 0.9 * azar(s + 2),
              vy = v1 * (0.55 + 0.75 * azar(s + 3)),
              vx = Math.cos(an) * v1 * ab * 0.5 + (des ? -dx * v1 * 0.62 : dx * 0.2),
              vz = Math.sin(an) * v1 * ab * 0.5 + (des ? -dz * v1 * 0.62 : dz * 0.2);
            y = vy * te - gl / 2 * te * te;
            if (y < -0.03) continue;
            x = q.p[0] + dx * (des ? 0.13 : 0) + vx * te;
            z = q.p[2] + dz * (des ? 0.13 : 0) + vz * te;
            emit(x, q.p[1] + 0.01 + y, z, 0.0018 + 0.0034 * azar(s + 4) * azar(s + 5), 0, 1, 1, 0, ARE[0] * 0.95, ARE[1] * 0.9, ARE[2] * 0.8, 1);
          }
        }
      });
    });
  }
  // un estallido de arena en un punto (la pisada del gancho, un derrape, una caida)
  function estallido(emit, p, te, o) {
    if (te < 0) return;
    o = Object.assign({
      n: 120,
      nubes: 26,
      v: 3.2,
      sem: 1,
      dir: [0, 0, 0],
      tam: 1,
      vida: 1.3,
      abre: 1
    }, o || {});
    var i, s, an, x, y, z;
    for (i = 0; i < o.nubes; i++) {
      s = o.sem * 77 + i * 5.1;
      var vi = o.vida * (0.6 + 0.7 * azar(s)),
        u = te / vi;
      if (u >= 1) continue;
      an = azar(s + 1) * 6.283;
      var v = o.v * (0.25 + 0.5 * azar(s + 2)),
        fr = (1 - Math.exp(-te * 3.4)) / 3.4;
      x = p[0] + (Math.cos(an) * v * o.abre + o.dir[0] * v) * fr;
      z = p[2] + (Math.sin(an) * v * o.abre + o.dir[2] * v) * fr;
      y = p[1] + 0.03 + (0.25 + 0.7 * azar(s + 3)) * v * fr * (1 + o.dir[1]);
      emit(x, y, z, (0.06 + 0.42 * Math.pow(u, 0.55) * (0.6 + 0.6 * azar(s + 4))) * o.tam, an, 1, 0, azar(s + 5) * 9, ARE[0], ARE[1], ARE[2], 0.55 * Math.pow(1 - u, 1.5) * suave(0, 0.04, u));
    }
    for (i = 0; i < o.n; i++) {
      s = o.sem * 131 + 9000 + i * 2.7;
      an = azar(s) * 6.283;
      var v1 = o.v * (0.3 + 0.9 * Math.pow(azar(s + 1), 1.4)),
        el = 0.35 + 0.95 * azar(s + 2),
        vx = Math.cos(an) * Math.cos(el) * v1 * o.abre + o.dir[0] * v1,
        vz = Math.sin(an) * Math.cos(el) * v1 * o.abre + o.dir[2] * v1,
        vy = Math.sin(el) * v1 * (1 + o.dir[1]);
      y = vy * te - 4.9 * te * te;
      if (y < -0.05) continue;
      emit(p[0] + vx * te, p[1] + 0.01 + y, p[2] + vz * te, (0.0016 + 0.0052 * azar(s + 3) * azar(s + 4)) * o.tam, 0, 1, 1, 0, ARE[0] * 0.95, ARE[1] * 0.9, ARE[2] * 0.8, 1);
    }
  }
  // la arena que arrastra el viento, baja y estirada; c: centro que sigue a la camara
  function brisa(emit, t, c, alto, o) {
    o = Object.assign({
      n: 40,
      radio: 14,
      vel: 3.2,
      dir: [0.94, 0.34],
      alfa: 0.10,
      sube: 0.5,
      tam: 1
    }, o || {});
    var R = o.radio;
    for (var i = 0; i < o.n; i++) {
      var x0 = azar(i * 3.1) * 2 * R,
        z0 = azar(i * 5.3 + 1) * 2 * R,
        v = o.vel * (0.6 + 0.8 * azar(i * 7.7)),
        x = x0 + o.dir[0] * v * t,
        z = z0 + o.dir[1] * v * t;
      x = c[0] + ((x - c[0]) % (2 * R) + 2 * R) % (2 * R) - R;
      z = c[1] + ((z - c[1]) % (2 * R) + 2 * R) % (2 * R) - R;
      var b = Math.min(1, (R - Math.max(Math.abs(x - c[0]), Math.abs(z - c[1]))) / (R * 0.25));
      emit(x, alto(x, z) + 0.05 + 0.3 * (0.35 + 0.6 * azar(i * 13.1)) * o.tam + o.sube * azar(i * 11.3) * (0.6 + 0.4 * Math.sin(t * 1.3 + i)), z, (0.35 + 0.6 * azar(i * 13.1)) * o.tam, 0.05 * Math.sin(i), 2.6, 0, i * 0.37 + t * 0.05, ARE[0] * 1.05, ARE[1] * 1.05, ARE[2] * 1.05, o.alfa * b);
    }
    for (i = 0; i < o.n * 5; i++) {
      x = azar(i * 2.1 + 50) * 2 * R + o.dir[0] * o.vel * 1.9 * t;
      z = azar(i * 4.3 + 51) * 2 * R + o.dir[1] * o.vel * 1.9 * t;
      x = c[0] + ((x - c[0]) % (2 * R) + 2 * R) % (2 * R) - R;
      z = c[1] + ((z - c[1]) % (2 * R) + 2 * R) % (2 * R) - R;
      emit(x, alto(x, z) + 0.02 + o.sube * 1.3 * azar(i * 6.1) * Math.abs(Math.sin(t * 2.3 + i * 1.7)), z, 0.0045, 0, 2.2, 1, 0, ARE[0], ARE[1], ARE[2], 0.55);
    }
  }
  var PAP = [[1, 0.6, 0], [0.75, 0.05, 0.03], [0.02, 0.36, 0.15], [0.95, 0.93, 0.88], [0.02, 0.02, 0.02]];
  function papelitos(emit, t, c, o) {
    o = Object.assign({
      n: 260,
      radio: 5,
      alto: 6,
      desde: 0
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var te = t - o.desde - azar(i * 1.7) * 0.5;
      if (te < 0) continue;
      var q = PAP[i % 5],
        an = azar(i * 2.3) * 6.283,
        r = o.radio * Math.sqrt(azar(i * 3.7)),
        vy = 3 + 5 * azar(i * 4.1),
        fr = (1 - Math.exp(-te * 1.6)) / 1.6,
        y = 1.2 + vy * fr * 1.7 - 0.75 * te * te * 0.5 - 0.55 * te;
      if (y < 0) continue;
      emit(c[0] + Math.cos(an) * r * (0.35 + 0.65 * fr / 0.6) + 0.25 * Math.sin(te * 4 + i), c[1] + y, c[2] + Math.sin(an) * r * (0.35 + 0.65 * fr / 0.6) + 0.2 * Math.cos(te * 3 + i), 0.034, te * (2 + 5 * azar(i * 5.9)) + i, Math.max(0.12, Math.abs(Math.cos(te * (4 + 5 * azar(i * 7.3)) + i))) * 0.7, 2, 0, q[0], q[1], q[2], 1);
    }
  }
  function chispas(emit, t, p, o) {
    o = Object.assign({
      n: 40,
      k: 1
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var vi = 1.1 + 1.6 * azar(i * 1.9),
        u = (t + azar(i) * 9) % vi / vi,
        te = u * vi,
        s = i + Math.floor((t + azar(i) * 9) / vi) * 17;
      emit(p[0] + (azar(s) - 0.5) * 0.35 + 0.18 * Math.sin(te * 3 + s), p[1] + 0.15 + te * (0.8 + 0.9 * azar(s + 2)), p[2] + (azar(s + 1) - 0.5) * 0.35 + 0.18 * Math.cos(te * 2.4 + s), 0.009 + 0.006 * azar(s + 3), 0, 1, 3, 0, 7 * o.k, 2.6 * o.k, 0.5 * o.k, 1 - u);
    }
  }
  function fuego(emit, t, p, o) {
    o = Object.assign({
      k: 1,
      tam: 1
    }, o || {});
    for (var i = 0; i < 26; i++) {
      var vi = 0.55 + 0.35 * azar(i * 2.7),
        u = (t + azar(i) * 5) % vi / vi,
        s = i + Math.floor((t + azar(i) * 5) / vi) * 13,
        r = 0.13 * (1 - u * 0.75) * o.tam;
      emit(p[0] + (azar(s) - 0.5) * 2 * r + 0.03 * Math.sin(t * 9 + i), p[1] + 0.05 + u * 0.55 * o.tam * (0.7 + 0.6 * azar(s + 4)), p[2] + (azar(s + 1) - 0.5) * 2 * r, (0.15 * (1 - u) + 0.03) * o.tam, 0, 0.8, 3, 0, 2.3 * o.k, (1.15 - 0.75 * u) * o.k, 0.22 * (1 - u) * o.k, 0.75 * Math.sin(Math.PI * Math.min(1, u * 1.15 + 0.08)));
    }
  }

  /* ============================================================
     EL TERRENO: piezas para armar alto(x, z)
     ============================================================ */
  function perfil(u) {
    u -= Math.floor(u);
    return u < 0.72 ? Math.pow(Math.sin(u / 0.72 * Math.PI / 2), 1.7) : 1 - suaveC((u - 0.72) / 0.28);
  }
  function suaveC(k) {
    return k < 0.86 ? k * 1.06 : lerp(k * 1.06, 1, suave(0.86, 1, k));
  }
  // un mar de dunas: crestas afiladas y onduladas que avanzan en la direccion a (grados)
  function dunas(x, z, o) {
    var a = (o.a || 0) * G2R,
      u = x * Math.cos(a) + z * Math.sin(a),
      v = -x * Math.sin(a) + z * Math.cos(a),
      L = o.L,
      s = o.sem || 0;
    var w = (C.ruido(u / (L * 3.1) + s, v / (L * 1.25) + s * 1.7) - 0.5) * 1.5 + (C.ruido(u / (L * 2.3) + 31 + s, v / (L * 0.5)) - 0.5) * 0.2,
      am = 0.5 + 0.75 * C.ruido(u / (L * 2.6) + 7.7 + s, v / (L * 1.6) + 3.1);
    return o.H * am * perfil(u / L + w);
  }
  // una cresta filosa que sigue x0(z): suave de un lado, empinada del otro
  function cresta(x, z, o) {
    var d = (x - o.x0(z)) * (o.lado || 1),
      r = 0.1,
      q = Math.sqrt(d * d + r * r) - r;
    return o.H * Math.exp(-q / (d < 0 ? o.suave : o.duro));
  }
  function manchas(x, z, L, H, sem) {
    return (C.fbm(x / L + (sem || 0), z / L + (sem || 0) * 1.3, 3) - 0.5) * 2 * H;
  }
  function terrazas(h, paso, dureza) {
    var t = h / paso,
      f = Math.floor(t),
      u = t - f;
    return (f + lerp(u, suave(0.5 - 0.5 / dureza, 0.5 + 0.5 / dureza, u), 0.85)) * paso;
  }

  /* ---------------- montañas lejanas, piedras ---------------- */
  // un cordon de montañas alrededor: capas de roca; o: { dist, alto, sem, desde, hasta (grados), tonos, meseta }
  function montanas(o) {
    var T = global.THREE,
      n = o.n || 420,
      m = 16,
      P = [],
      Co = [],
      D = [],
      I = [],
      a0 = o.desde * G2R,
      a1 = o.hasta * G2R,
      c1 = new T.Color(o.tonos[0]).convertSRGBToLinear(),
      c2 = new T.Color(o.tonos[1]).convertSRGBToLinear(),
      c = new T.Color();
    for (var j = 0; j < m; j++) for (var i = 0; i < n; i++) {
      var u = i / (n - 1),
        a = lerp(a0, a1, u),
        s = o.sem,
        q = u * (o.fr || 9),
        cu = Math.pow(C.fbm(q + s, s * 2.1, 5), 1.15) * 1.25;
      if (o.meseta) cu = Math.min(cu, o.meseta + 0.06 * C.fbm(q * 6 + s, 5, 3));
      var h = o.alto * cu * suave(0, 0.05, u) * suave(1, 0.95, u);
      var k = j / (m - 1),
        sal = 1 + (1 - k) * -0.10 + (C.fbm(q * 5 + s, k * 3 + s, 4) - 0.5) * 0.085,
        r = o.dist * sal,
        esc = k + 0.05 * Math.sin(k * 25 + C.ruido(q * 3, s) * 6);
      P.push(Math.sin(a) * r, h * clamp(esc, 0, 1) - (o.hunde || 0), Math.cos(a) * r);
      var ba = C.fbm(q * 0.6, k * 9 * cu + s, 3);
      c.copy(c1).lerp(c2, suave(0.38, 0.62, ba));
      var os = 0.75 + 0.5 * C.fbm(q * 9 + s, k * 4, 3);
      Co.push(c.r * os, c.g * os, c.b * os);
      D.push(0, 1);
    }
    for (j = 0; j < m - 1; j++) for (i = 0; i < n - 1; i++) {
      var p = j * n + i;
      I.push(p, p + n + 1, p + 1, p, p + n, p + n + 1);
    }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3));
    g.setAttribute('color', new T.BufferAttribute(new Float32Array(Co), 3));
    g.setAttribute('dato', new T.BufferAttribute(new Float32Array(D), 2));
    g.setIndex(I);
    g.computeVertexNormals();
    return g;
  }
  function piedra(tam, sem, plana) {
    // una piedra de radio 1; el detalle sale de su tamaño
    var T = global.THREE;
    // un canto rodado partido: planos de corte suavizados, bultos y mellas; las normales se juntan para que no se vean los triangulos
    var g = new T.IcosahedronGeometry(1, tam > 0.22 ? 11 : tam > 0.09 ? 6 : 4),
      a = g.attributes.position,
      s = sem * 13.7,
      i,
      x,
      y,
      z,
      cortes = [];
    for (i = 0; i < 9; i++) {
      var th = azar(s + i * 2.3) * 6.283,
        ph = azar(s + i * 5.1 + 2) * 1.7 - 0.55,
        cp = Math.cos(ph);
      cortes.push([Math.cos(th) * cp, Math.sin(ph), Math.sin(th) * cp, 0.60 + 0.26 * azar(s + i * 1.9 + 7)]);
    }
    for (i = 0; i < a.count; i++) {
      x = a.getX(i);
      y = a.getY(i);
      z = a.getZ(i);
      var n = 1 + (C.fbm(x * 1.2 + s, y * 1.2 + z * 0.9 + s, 3) - 0.5) * 0.8,
        suma = 0;
      cortes.forEach(function (c) {
        var d = x * c[0] + y * c[1] + z * c[2];
        if (d > 0.05) suma += Math.pow(d / c[3], 14);
      });
      var tope = suma > 0 ? Math.pow(suma, -1 / 14) : 9,
        h = clamp(0.5 + (tope - n) / 0.10, 0, 1);
      n = lerp(tope, n, h) - 0.05 * h * (1 - h);
      n += (C.fbm(x * 4.1 + s, y * 4.1 - z * 3.3 + s, 3) - 0.5) * 0.09 - 0.05 * suave(0.60, 0.74, C.fbm(x * 2.6 - s, z * 2.6 + y * 1.8, 2));
      y *= n * 0.74;
      if (plana && y > plana - 0.1) y = plana - 0.1 + 0.1 * (1 - Math.exp((plana - 0.1 - y) / 0.1)) + 0.25 * (n - 1) * 0.1;
      a.setXYZ(i, x * n, y, z * n * 0.92);
    }
    g.deleteAttribute('uv');
    g.deleteAttribute('normal');
    g.computeVertexNormals();
    var no = g.attributes.normal,
      su = {},
      cl = [];
    for (i = 0; i < a.count; i++) {
      var kk = Math.round(a.getX(i) * 4e3) + ',' + Math.round(a.getY(i) * 4e3) + ',' + Math.round(a.getZ(i) * 4e3),
        v = su[kk] || (su[kk] = [0, 0, 0]);
      cl.push(v);
      v[0] += no.getX(i);
      v[1] += no.getY(i);
      v[2] += no.getZ(i);
    }
    for (i = 0; i < a.count; i++) {
      var w = cl[i],
        l = Math.hypot(w[0], w[1], w[2]) || 1;
      no.setXYZ(i, w[0] / l, w[1] / l, w[2] / l);
    }
    return g;
  }
  function piedras(L, alto, o) {
    // L: [[x, z, tamaño, semilla]]; o.plana: la altura (en tamaños) a la que se corta arriba, para apoyar algo
    var T = global.THREE;
    o = o || {};
    return C.juntar(L.map(function (q) {
      var g = piedra(q[2], q[3], o.plana),
        s = q[3] * 13.7;
      return {
        geo: g,
        tipo: 9,
        color: (o.tonos || [0xB98B6A, 0x9A6E54, 0xC79A72])[Math.floor(azar(s) * (o.tonos || [1, 1, 1]).length)],
        p: [q[0], alto(q[0], q[1]) + q[2] * (o.hunde == null ? 0.18 : o.hunde), q[1]],
        r: [azar(s + 1) * 30 - 15, azar(s + 2) * 360, azar(s + 3) * 24 - 12],
        s: q[2],
        ao: function (x, y, z) {
          return clamp(0.5 + (y - alto(q[0], q[1])) / q[2] * 0.8, 0.4, 1);
        }
      };
    }));
  }
  function regar(n, sem, x0, x1, z0, z1, t0, t1, evita) {
    var r = [];
    for (var i = 0; r.length < n && i < n * 6; i++) {
      var x = lerp(x0, x1, azar(sem + i * 1.31)),
        z = lerp(z0, z1, azar(sem + i * 2.17 + 5));
      if (evita && evita(x, z)) continue;
      r.push([x, z, lerp(t0, t1, Math.pow(azar(sem + i * 3.7 + 9), 2.4)), i + sem]);
    }
    return r;
  }

  /* ============================================================
     UTILERIA
     ============================================================ */
  // banderin de ruta: palo y tela que flamea
  var _palo = null;
  function banderin(id, p, t, o) {
    o = Object.assign({
      alto: 2.4,
      w: 0.5,
      h: 0.95,
      color: 0xFFC800,
      color2: 0x14110F,
      dir: [0.94, 0.34],
      fuerza: 1
    }, o || {});
    var T = global.THREE;
    if (!_palo) _palo = C.juntar([{
      geo: new T.CylinderGeometry(0.013, 0.017, 1, 10),
      color: 0x2A2625,
      tipo: 3,
      p: [0, 0.5, 0]
    }, {
      geo: new T.SphereGeometry(0.026, 12, 8),
      color: 0xFFC800,
      tipo: 3,
      p: [0, 1, 0],
      s: [1, 0.42, 1]
    }]);
    var tl = C.banderas || (C.banderas = {});
    if (!tl[id]) tl[id] = C.tela(12, 10, o.color, 2, 0.006, function (u, v) {
      return v > 0.8 || v < 0.0 ? o.color2 : o.color;
    });
    var pts = new Float32Array(12 * 10 * 3),
      f = azar(p[0] * 3.1 + p[2]) * 9;
    for (var j = 0; j < 10; j++) for (var i = 0; i < 12; i++) {
      var u = i / 11,
        v = j / 9,
        ph = t * 9.5 * o.fuerza - u * 5.4 + v * 1.3 + f,
        am = u * 0.095,
        lat = am * Math.sin(ph) + am * 0.45 * Math.sin(ph * 1.7 + 1),
        cae = (1 - o.fuerza) * u * 0.25,
        x = u * o.w * 0.96;
      pts.set([p[0] + o.dir[0] * x - o.dir[1] * lat, p[1] + o.alto - 0.06 - v * o.h - cae - u * 0.04 + 0.02 * u * Math.sin(ph * 0.8), p[2] + o.dir[1] * x + o.dir[0] * lat], (j * 12 + i) * 3);
    }
    var M = new T.Matrix4().makeScale(1, o.alto, 1);
    M.setPosition(p[0], p[1], p[2]);
    return [{
      id: 'bp' + id,
      geo: _palo,
      M: M
    }, {
      id: 'bt' + id,
      tela: tl[id],
      pts: pts
    }];
  }
  function cartel(w, h, pinta) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    var t = new global.THREE.CanvasTexture(c);
    t.minFilter = global.THREE.LinearMipmapLinearFilter;
    C.conLetras(t, function () {
      pinta(c.getContext('2d'), w, h);
    });
    return t;
  }
  var _arco = {};
  function arco(texto, color) {
    // arco inflable de salida o de meta: { geo, cartel, cartelA }
    if (_arco[texto]) return _arco[texto];
    var k = K.prim,
      R = 0.42,
      col = color || 0xFFC800,
      w = 3.1,
      h = 4.3;
    var tubo = [k.cono([-w, 0, 0], [-w + 0.12, h - 0.8, 0], R, R * 0.96, 'libre', 0.12), k.cono([w, 0, 0], [w - 0.12, h - 0.8, 0], R, R * 0.96, 'libre', 0.12), k.cono([-w + 0.12, h - 0.8, 0], [-w + 1, h, 0], R * 0.96, R, 'libre', 0.12), k.cono([w - 0.12, h - 0.8, 0], [w - 1, h, 0], R * 0.96, R, 'libre', 0.12), k.cono([-w + 1, h, 0], [w - 1, h, 0], R, R, 'libre', 0.12)],
      an = [];
    [-1, 1].forEach(function (s) {
      [0.8, 1.9, 3].forEach(function (y) {
        an.push(k.toro([s * (w - 0.03 * y), y, 0], R * 0.985, 0.035, [0, 1, 0], 'libre', 0.01));
      });
    });
    var g = C.juntar([{
      prims: tubo,
      color: col,
      tipo: 3,
      res: 0.055
    }, {
      prims: an,
      color: 0x14110F,
      tipo: 2,
      res: 0.03
    }, {
      geo: new global.THREE.BoxGeometry(4.7, 0.86, 0.1),
      color: 0x14110F,
      tipo: 8,
      p: [0, h + 0.02, 0.43]
    }, {
      geo: new global.THREE.BoxGeometry(4.7, 0.86, 0.1),
      color: 0x14110F,
      tipo: 8,
      p: [0, h + 0.02, -0.43]
    }]);
    var tx = cartel(1024, 188, function (c, W, H) {
      c.fillStyle = '#14110F';
      c.fillRect(0, 0, W, H);
      c.fillStyle = '#FFD400';
      c.fillRect(0, 0, W, 12);
      c.fillRect(0, H - 12, W, 12);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '122px "Archivo Black", Arial Black, Arial';
      c.fillStyle = '#fff';
      c.fillText(texto, W / 2, H / 2 + 8);
      for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++) {
        c.fillStyle = (i + j) % 2 ? '#fff' : '#14110F';
        c.fillRect(i * 28, 24 + j * 35, 28, 35);
        c.fillRect(W - 140 + i * 28, 24 + j * 35, 28, 35);
      }
    });
    return _arco[texto] = {
      geo: g,
      cartel: tx,
      cartelA: [-2.35, h - 0.41, 4.7, 0.86]
    };
  }
  // la jaima del campamento: una tela oscura, baja y abierta, sostenida con palos
  function jaima(o) {
    o = o || {};
    var T = global.THREE,
      nu = 25,
      nv = 17,
      w = 4.6,
      d = 3.4,
      tl = C.tela(nu, nv, 0x3A2A22, 2, 0.03, function (u, v) {
        return Math.floor(u * 12) % 4 === 0 ? 0x7A3B24 : Math.floor(u * 12) % 4 === 2 ? 0x2E211B : 0x3F2E25;
      }),
      pts = new Float32Array(nu * nv * 3),
      al = function (u, v) {
        var x = (u - 0.5) * 2,
          z = (v - 0.5) * 2,
          h = 0.55 + 1.35 * Math.pow(Math.max(0, 1 - Math.abs(x) * 0.62), 1.1) * Math.pow(Math.max(0, 1 - Math.abs(z) * 0.75), 0.8),
          col = 0.10 * Math.cos(x * 9.4) * (1 - Math.abs(x));
        return h + (v > 0.94 ? 0.34 : 0) * (1 - Math.abs(x) * 0.6) + col * 0.5 - (v < 0.06 ? 0.42 : 0);
      };
    for (var j = 0; j < nv; j++) for (var i = 0; i < nu; i++) {
      var u = i / (nu - 1),
        v = j / (nv - 1);
      pts.set([(u - 0.5) * w, al(u, v), (v - 0.5) * d], (j * nu + i) * 3);
    }
    tl.poner(pts);
    var L = [],
      pal = function (x, z, h, r) {
        L.push({
          geo: new T.CylinderGeometry(0.022, 0.028, h, 8),
          color: 0x8A6A48,
          p: [x, h / 2, z],
          r: r || [0, 0, 0]
        });
      };
    pal(0, 0, 1.92);
    pal(-1.25, d * 0.47, 1.32, [6, 0, 5]);
    pal(1.25, d * 0.47, 1.32, [6, 0, -5]);
    pal(-w * 0.47, 0.2, 0.85, [0, 0, 8]);
    pal(w * 0.47, 0.2, 0.85, [0, 0, -8]);
    L.push({
      geo: new T.BoxGeometry(w * 0.86, 0.035, d * 0.78),
      color: 0xA8321F,
      tipo: 2,
      p: [0, 0.03, -0.1]
    }, {
      geo: new T.BoxGeometry(w * 0.86, 0.037, 0.16),
      color: 0xE8B030,
      tipo: 2,
      p: [0, 0.03, 1.02]
    }, {
      geo: new T.BoxGeometry(w * 0.86, 0.037, 0.16),
      color: 0xE8B030,
      tipo: 2,
      p: [0, 0.03, -1.2]
    });
    [[-1.4, -0.2, 0xFFC800], [-0.45, -0.35, 0x14905F], [0.7, -0.25, 0xD9362B]].forEach(function (q) {
      L.push({
        geo: new T.CapsuleGeometry(0.17, 1.3, 6, 14),
        color: q[2],
        tipo: 2,
        p: [q[0], 0.13, q[1]],
        r: [90, 0, 0],
        s: [1.25, 1, 0.62]
      });
    });
    var g = C.juntar(L);
    return {
      tela: tl.geo,
      palos: g
    };
  }
  function fogata() {
    var T = global.THREE,
      L = [];
    for (var i = 0; i < 9; i++) {
      var a = i / 9 * 6.283;
      L.push({
        geo: piedra(0.15, i + 3),
        tipo: 9,
        color: 0x8A6E5E,
        p: [Math.cos(a) * 0.3, 0.03, Math.sin(a) * 0.3],
        s: [0.1, 0.085, 0.08],
        r: [0, i * 50, 0]
      });
    }
    for (i = 0; i < 5; i++) L.push({
      geo: new T.CylinderGeometry(0.026, 0.032, 0.5, 8),
      color: 0x3A251A,
      p: [Math.cos(i * 1.257) * 0.09, 0.14, Math.sin(i * 1.257) * 0.09],
      r: [0, -i * 72 + 90, 0].map(function (v, k) {
        return k === 2 ? 42 : v;
      })
    });
    return C.juntar(L);
  }
  // la comida, el agua y el equipo que entran en la mochila
  function cosas() {
    var T = global.THREE,
      bolsa = function (c, c2) {
        return C.juntar([{
          prims: [K.prim.cajaR([0, 0, 0], [0.075, 0.1, 0.022], 0.02, 'libre', 0.01), K.prim.elip([0, -0.02, 0], [0.066, 0.075, 0.036], 'libre', 0.03)],
          color: c,
          tipo: 3,
          res: 0.007
        }, {
          geo: new T.BoxGeometry(0.15, 0.02, 0.012),
          color: c2,
          tipo: 2,
          p: [0, 0.1, 0]
        }, {
          geo: new T.BoxGeometry(0.09, 0.05, 0.004),
          color: 0xF4F1EA,
          p: [0, -0.01, 0.036]
        }]);
      };
    return {
      comida: bolsa(0xD9362B, 0x8E1F16),
      comida2: bolsa(0x14905F, 0x0B5C3B),
      comida3: bolsa(0xFFC800, 0xB98A00),
      agua: C.juntar([{
        prims: [K.prim.cono([0, -0.1, 0], [0, 0.06, 0], 0.045, 0.045, 'libre', 0.01), K.prim.cono([0, 0.09, 0], [0, 0.125, 0], 0.03, 0.018, 'libre', 0.03)],
        color: 0x7FD0DE,
        tipo: 3,
        res: 0.007
      }, {
        geo: new T.CylinderGeometry(0.02, 0.02, 0.028, 18),
        color: 0x2B3550,
        tipo: 3,
        p: [0, 0.152, 0]
      }, {
        geo: new T.CylinderGeometry(0.0458, 0.0458, 0.06, 24, 1, true),
        color: 0xF4F1EA,
        p: [0, -0.02, 0]
      }]),
      brujula: C.juntar([{
        geo: new T.CylinderGeometry(0.05, 0.052, 0.018, 36),
        color: 0x2A2625,
        tipo: 3
      }, {
        geo: new T.CylinderGeometry(0.043, 0.043, 0.0195, 36),
        color: 0xF4F1EA
      }, {
        geo: new T.TorusGeometry(0.0465, 0.004, 8, 40),
        color: 0xFFC800,
        tipo: 3,
        r: [90, 0, 0],
        p: [0, 0.01, 0]
      }].concat([0, 1, 2, 3].map(function (i) {
        return {
          geo: new T.BoxGeometry(0.004, 0.002, 0.01),
          color: 0x14110F,
          p: [Math.sin(i * 1.5708) * 0.035, 0.0103, Math.cos(i * 1.5708) * 0.035],
          r: [0, i * 90, 0]
        };
      }))),
      aguja: C.juntar([{
        geo: new T.ConeGeometry(0.007, 0.034, 4),
        color: 0xD9362B,
        p: [0, 0.013, 0.017],
        r: [90, 0, 0],
        s: [1, 1, 0.4]
      }, {
        geo: new T.ConeGeometry(0.007, 0.034, 4),
        color: 0x14110F,
        p: [0, 0.013, -0.017],
        r: [-90, 0, 0],
        s: [1, 1, 0.4]
      }]),
      cocina: C.juntar([{
        geo: new T.CylinderGeometry(0.06, 0.055, 0.075, 28),
        color: 0xB9B4AA,
        tipo: 3
      }, {
        geo: new T.TorusGeometry(0.06, 0.004, 8, 30),
        color: 0xE4E0D8,
        tipo: 3,
        r: [90, 0, 0],
        p: [0, 0.038, 0]
      }, {
        geo: new T.CylinderGeometry(0.063, 0.063, 0.008, 28),
        color: 0xE4E0D8,
        tipo: 3,
        p: [0, 0.043, 0]
      }, {
        geo: new T.SphereGeometry(0.01, 12, 8),
        color: 0x14110F,
        tipo: 3,
        p: [0, 0.055, 0]
      }, {
        geo: new T.TorusGeometry(0.03, 0.005, 8, 20, 3.14),
        color: 0x2A2625,
        p: [0.06, 0, 0],
        r: [0, 0, -90]
      }]),
      saco: C.juntar([{
        prims: [K.prim.cono([-0.11, 0, 0], [0.11, 0, 0], 0.062, 0.062, 'libre', 0.01)],
        color: 0xD9362B,
        tipo: 2,
        res: 0.011
      }, {
        prims: [K.prim.toro([-0.07, 0, 0], 0.0625, 0.0055, [1, 0, 0], 'libre', 0.004), K.prim.toro([0.07, 0, 0], 0.0625, 0.0055, [1, 0, 0], 'libre', 0.004)],
        color: 0x14110F,
        tipo: 2,
        res: 0.006
      }]),
      linterna: C.juntar([{
        prims: [K.prim.cajaR([0, 0, 0], [0.035, 0.024, 0.02], 0.01, 'libre', 0.01)],
        color: 0x3A3533,
        tipo: 3,
        res: 0.005
      }, {
        geo: new T.CylinderGeometry(0.014, 0.014, 0.006, 20),
        color: 0xFFF6D8,
        tipo: 7,
        p: [0, 0, 0.021],
        r: [90, 0, 0]
      }, {
        geo: new T.TorusGeometry(0.075, 0.006, 8, 36),
        color: 0xFFC800,
        tipo: 2,
        p: [0, 0, -0.075],
        r: [90, 0, 0],
        s: [1, 1, 1.4]
      }])
    };
  }
  // la mochila sola (sin Tor): la misma malla del cuerpo, apoyada en el suelo
  var _mo = null;
  function mochilaSola() {
    if (_mo) return _mo;
    return _mo = C.juntar(K.piezasMochila().map(function (q) {
      return {
        prims: q.prims,
        color: q.color,
        tipo: q.tipo,
        res: q.res
      };
    }));
  }

  /* ============================================================
     LUCES DEL DIA
     ============================================================ */
  var LUZ = {
    amanecer: {
      sol: [-0.86, 0.2, 0.48],
      solC: 0xFFC58A,
      solK: 2.05,
      amb: 0x9FB4E6,
      ambK: 0.5,
      hor: 0xF2B48A,
      horK: 0.52,
      reb: 0xD98A5E,
      rebK: 0.4,
      niebla: 0xF0BE9A,
      nieblaSol: 0xFFDCA8,
      dens: 0.0052,
      blando: 0.022,
      cielo: {
        alto: 0x5A86C4,
        medio: 0xD9B9B4,
        bajo: 0xFBC796,
        halo: 0xFFC98A,
        nubes: 0.75,
        nube: 0xFFD9BE,
        tam: 2.2,
        disco: 0xFFE0B0,
        discoK: 9
      }
    },
    dia: {
      sol: [-0.55, 0.52, 0.36],
      solC: 0xFFE2B6,
      solK: 1.72,
      amb: 0x8FB6EC,
      ambK: 0.52,
      hor: 0xF1C692,
      horK: 0.5,
      reb: 0xDE955E,
      rebK: 0.44,
      niebla: 0xEFCBA0,
      nieblaSol: 0xFFE6BC,
      dens: 0.0036,
      blando: 0.014,
      cielo: {
        alto: 0x3F86CE,
        medio: 0x9CC6E2,
        bajo: 0xF2D6AE,
        halo: 0xFFE2B0,
        nubes: 0.6,
        nube: 0xFFF2E2,
        tam: 1.5
      }
    },
    calor: {
      sol: [0.16, 0.6, 0.78],
      solC: 0xFFE2B4,
      solK: 1.85,
      amb: 0xA2B8D6,
      ambK: 0.46,
      hor: 0xF6C588,
      horK: 0.55,
      reb: 0xE09358,
      rebK: 0.48,
      niebla: 0xF4C48A,
      nieblaSol: 0xFFEBC0,
      dens: 0.0085,
      blando: 0.014,
      cielo: {
        alto: 0x5D9CC9,
        medio: 0xBFCFC8,
        bajo: 0xF9CC8E,
        halo: 0xFFE0A0,
        haloK: 1.2,
        nubes: 0.25,
        nube: 0xFFF2E2,
        tam: 1.7
      }
    },
    dorada: {
      sol: [-0.9, 0.26, -0.34],
      solC: 0xFFC384,
      solK: 2.25,
      amb: 0x93A8D6,
      ambK: 0.46,
      hor: 0xF1B181,
      horK: 0.5,
      reb: 0xDB7F45,
      rebK: 0.42,
      niebla: 0xF3B07A,
      nieblaSol: 0xFFD08A,
      dens: 0.0055,
      blando: 0.022,
      cielo: {
        alto: 0x4E7FBE,
        medio: 0xDDB9A2,
        bajo: 0xFFC78A,
        halo: 0xFFC27A,
        nubes: 0.75,
        nube: 0xFFD3AC,
        tam: 2.4,
        disco: 0xFFE6B0,
        discoK: 10
      }
    },
    ocaso: {
      sol: [-0.55, 0.115, -0.83],
      solC: 0xFF8A48,
      solK: 1.9,
      amb: 0x7680C0,
      ambK: 0.42,
      hor: 0xE8845A,
      horK: 0.46,
      reb: 0xB85E3E,
      rebK: 0.36,
      niebla: 0xE08C62,
      nieblaSol: 0xFFB468,
      dens: 0.0062,
      blando: 0.03,
      cielo: {
        alto: 0x33467E,
        medio: 0xB0708A,
        bajo: 0xFF9A58,
        halo: 0xFF9A50,
        nubes: 0.95,
        nube: 0xFF9E78,
        tam: 3.2,
        disco: 0xFFD08A,
        discoK: 7
      }
    },
    noche: {
      sol: [0.42, 0.62, -0.5],
      solC: 0xA9C0FF,
      solK: 0.42,
      amb: 0x31467E,
      ambK: 0.3,
      hor: 0x32406E,
      horK: 0.26,
      reb: 0x2C3050,
      rebK: 0.2,
      niebla: 0x1B2746,
      nieblaSol: 0x33456E,
      nieblaSolK: 1,
      dens: 0.0065,
      blando: 0.02,
      cielo: {
        alto: 0x070B1C,
        medio: 0x101A38,
        bajo: 0x25345E,
        halo: 0x5B78B8,
        haloK: 0.35,
        nubes: 0.12,
        nube: 0x2A3860,
        tam: 1.9,
        disco: 0xF4F1E6,
        discoK: 2.6,
        luna: true,
        estrellas: 1
      }
    }
  };
  function mezclaLuz(a, b, k) {
    // de una luz a otra (para el dia que se vuelve noche)
    var T = global.THREE,
      m = function (x, y) {
        if (typeof x === 'number' && typeof y === 'number') return x + (y - x) * k;
        return k < 0.5 ? x : y;
      },
      col = function (x, y) {
        return new T.Color(x == null ? y : x).lerp(new T.Color(y == null ? x : y), k).getHex();
      },
      r = {},
      CO = {
        solC: 1,
        amb: 1,
        hor: 1,
        reb: 1,
        niebla: 1,
        nieblaSol: 1,
        alto: 1,
        medio: 1,
        bajo: 1,
        halo: 1,
        nube: 1,
        disco: 1
      };
    for (var n in b) {
      if (n === 'cielo') {
        r.cielo = {};
        for (var q in b.cielo) r.cielo[q] = CO[q] ? col(a.cielo[q], b.cielo[q]) : m(a.cielo[q] == null ? q === 'estrellas' || q === 'nubes' ? 0 : q === 'haloK' ? 1 : b.cielo[q] : a.cielo[q], b.cielo[q]);
      } else if (n === 'sol') r.sol = norma(mez(norma(a.sol), norma(b.sol), k));else r[n] = CO[n] ? col(a[n], b[n]) : m(a[n] == null ? b[n] : a[n], b[n]);
    }
    return r;
  }

  /* ============================================================
     POSES SUELTAS: parado, habla, señala, salta, festeja
     ============================================================ */
  // parado con peso: respira, cambia el apoyo y no se queda duro. o: { p: [x,y,z], rumbo, ancho, peso (-1..1), suelo }
  function parado(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      ancho: 0.12,
      agacha: 0.012,
      resp: 0.28,
      adelanta: 0
    }, o || {});
    var a = o.rumbo * G2R,
      X = [Math.cos(a), 0, -Math.sin(a)],
      Z = [Math.sin(a), 0, Math.cos(a)],
      su = o.suelo || function () {
        return o.p[1];
      },
      r = Math.sin(t * 6.283 * o.resp),
      pe = o.peso == null ? 0.35 * Math.sin(t * 0.9) : o.peso,
      pie = function (s) {
        var q = add(o.p, add(mul(X, s * o.ancho), mul(Z, s * o.adelanta)));
        return [q[0], su(q[0], q[2]) + 0.088 - 0.012, q[2]];
      },
      yL = pie(1),
      yR = pie(-1),
      y = Math.min(yL[1], yR[1]);
    return {
      o: add([o.p[0], y - 0.076 + 0.943 - o.agacha - 0.012 * Math.abs(pe), o.p[2]], mul(X, pe * 0.035)),
      rumbo: o.rumbo,
      pelvis: [2, 3 * pe, -2.6 * pe],
      abdomen: [1, -2 * pe, 1.6 * pe],
      torax: [-1.5 - 1.3 * r, -1.5 * pe, 1.6 * pe],
      cuello: [2, 0, -0.4 * pe],
      cabeza: [-2 + 0.6 * r, 0, -0.6 * pe],
      pieL: {
        p: yL,
        gira: 10
      },
      pieR: {
        p: yR,
        gira: -10
      },
      brazoL: {
        flex: 3 + r,
        abre: 13 + r,
        codo: 20,
        giro: 12
      },
      brazoR: {
        flex: 3 - r,
        abre: 13 + r,
        codo: 20,
        giro: 12
      },
      hombroL: 1.2 * r,
      hombroR: 1.2 * r
    };
  }
  // de una orientacion a otra por el camino corto (de parado a acostado en el aire, sin saltos)
  function giraEjes(a, b, k) {
    var T = global.THREE,
      V = function (q) {
        return new T.Vector3(q[0], q[1], q[2]);
      },
      E = function (p) {
        var g = (p.rumbo || 0) * G2R;
        return p.ejes || {
          X: [Math.cos(g), 0, -Math.sin(g)],
          Y: [0, 1, 0],
          Z: [Math.sin(g), 0, Math.cos(g)]
        };
      },
      Q = function (e) {
        return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(e.X), V(e.Y), V(e.Z)));
      };
    var m = new T.Matrix4().makeRotationFromQuaternion(Q(E(a)).slerp(Q(E(b)), k)).elements;
    return {
      X: [m[0], m[1], m[2]],
      Y: [m[4], m[5], m[6]],
      Z: [m[8], m[9], m[10]]
    };
  }
  // mezcla de dos poses (los pies y manos en su lugar del mundo)
  function mezclaPose(a, b, k) {
    if (k <= 0) return a;
    if (k >= 1) return b;
    var r = {},
      f = function (x, y) {
        if (x == null) return y;
        if (y == null) return x;
        if (typeof x === 'number') return x + (y - x) * k;
        if (Array.isArray(x)) return x.map(function (v, i) {
          return f(v, y[i]);
        });
        if (typeof x === 'object') {
          var q = {};
          for (var n in x) q[n] = f(x[n], y[n]);
          for (n in y) if (!(n in q)) q[n] = y[n];
          return q;
        }
        return k < 0.5 ? x : y;
      };
    var eje = a.ejes || b.ejes,
      frente = function (p) {
        var g = (p.rumbo || 0) * G2R;
        return p.ejes ? p.ejes.Z : [Math.sin(g), 0, Math.cos(g)];
      },
      pie = function (x, p) {
        return x && x.p ? Object.assign({
          cab: 0,
          gira: 0,
          ladea: 0,
          punta: 0
        }, eje ? {
          polo: frente(p)
        } : {}, x) : x;
      };
    for (var n in a) r[n] = n === 'pies' ? a[n] : /^pie[LR]$/.test(n) ? f(pie(a[n], a), pie(b[n], b)) : f(a[n], b[n]);
    for (n in b) if (!(n in r)) r[n] = b[n];
    if (a.ejes || b.ejes) r.ejes = giraEjes(a, b, k);
    return r;
  }
  function brazoA(p, s, mano, polo, dedos, pulgar) {
    p['brazo' + s] = {
      p: mano,
      polo: polo,
      dedos: dedos,
      pulgar: pulgar
    };
    return p;
  }
  // el parpadeo: cada tanto, corto
  function parpado(t, sem) {
    var c = t * 0.42 + (sem || 0),
      k = Math.floor(c),
      u = (c - k) / 0.42 - azar(k + 3) * 1.6;
    return u > 0 && u < 0.16 ? Math.sin(u / 0.16 * Math.PI) : 0;
  }
  Object.assign(C, {
    vestir: vestir,
    medalla: medalla,
    polvoPisadas: polvoPisadas,
    estallido: estallido,
    brisa: brisa,
    papelitos: papelitos,
    chispas: chispas,
    fuego: fuego,
    perfil: perfil,
    dunas: dunas,
    cresta: cresta,
    manchas: manchas,
    terrazas: terrazas,
    montanas: montanas,
    piedras: piedras,
    regar: regar,
    banderin: banderin,
    cartel: cartel,
    arco: arco,
    jaima: jaima,
    fogata: fogata,
    cosas: cosas,
    mochilaSola: mochilaSola,
    LUZ: LUZ,
    mezclaLuz: mezclaLuz,
    parado: parado,
    mezclaPose: mezclaPose,
    brazoA: brazoA,
    parpado: parpado,
    ARE: ARE
  });
})(window);
