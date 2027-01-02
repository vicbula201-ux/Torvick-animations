/* GENERADO por compilar.js desde cine3d.jsx — no editar a mano. */
/* ============================================================
   CINE3D — window.CINE: el motor de cine (diciembre de 2026)
   Pedido del autor: "mejorar la fluidez, la animacion, el realismo, el enganche". Todo sale de T, sin
   librerias de animacion; three.js (r149) solo dibuja. Lo que cambia contra tor3d.jsx:

   - CUADRO POR ACUMULACION: cada cuadro es el promedio de varias muestras (8 a 16) repartidas en el tiempo
     en que el obturador esta abierto, con la camara corrida una fraccion de pixel y el lente corrido dentro
     de su apertura: desenfoque de movimiento, bordes limpios, sombras blandas y profundidad de campo salen
     del mismo promedio, como en una camara de verdad.
   - LUZ: un sol con mapa de sombras, cielo que llena las sombras, rebote de la arena desde abajo, contraluz,
     niebla con el color del sol, resplandor y revelado (tono, contraste, viñeta y grano).
   - TOR (cine-tor.jsx): un cuerpo continuo con esqueleto; contorno de tinta fino.
   - LOCOMOCION: el pie se apoya en un punto del mundo y no patina; talon, planta, bola y punta; la pelvis
     baja en el apoyo, gira y cae de lado; el tronco gira al reves; la cabeza se estabiliza; brazos con retraso.
   - FISICA: la mochila rebota, la tela de la nuca, las cintas y la medalla caen y vuelan (integradas una vez
     por toma y guardadas: se puede saltar a cualquier T y da siempre lo mismo).
   - ARENA: dunas con cresta afilada y sombra propia, ondas del viento, huellas que quedan y polvo en cada pisada.

     CINE.dibujar(canvas, escena, T)     escena(t) -> { cam, luz, lugar, actores, objetos, efectos } (ver abajo)
     CINE.Lienzo                          el componente React
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React,
    K = global.CINET,
    ve = K.vec;
  var sub = ve.sub,
    add = ve.add,
    mul = ve.mul,
    dot = ve.dot,
    cruz = ve.cruz,
    largo = ve.largo,
    norma = ve.norma,
    mez = ve.mez;
  var W = 1080,
    H = 1920,
    G2R = Math.PI / 180,
    NH = K.HUESOS.length;
  var clamp = function (x, a, b) {
      return x < a ? a : x > b ? b : x;
    },
    lerp = function (a, b, k) {
      return a + (b - a) * k;
    };
  var suave = function (a, b, x) {
    var u = clamp((x - a) / (b - a), 0, 1);
    return u * u * (3 - 2 * u);
  };
  function lin(hex, k) {
    var c = new global.THREE.Color(hex).convertSRGBToLinear();
    k = k == null ? 1 : k;
    return new global.THREE.Vector3(c.r * k, c.g * k, c.b * k);
  }

  /* ---------------- azar y ruido (siempre iguales) ---------------- */
  function azar(n) {
    var x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }
  function azar2(x, y) {
    var h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0;
    h = Math.imul(h ^ h >>> 13, 1274126177);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  }
  function ruido(x, y) {
    var ix = Math.floor(x),
      iy = Math.floor(y),
      fx = x - ix,
      fy = y - iy,
      u = fx * fx * fx * (fx * (fx * 6 - 15) + 10),
      v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
    var a = azar2(ix, iy),
      b = azar2(ix + 1, iy),
      c = azar2(ix, iy + 1),
      d = azar2(ix + 1, iy + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y, n) {
    var s = 0,
      a = 0.5,
      t = 0;
    for (var i = 0; i < (n || 4); i++) {
      s += a * ruido(x, y);
      t += a;
      a *= 0.5;
      x = x * 2.03 + 17.1;
      y = y * 2.03 + 9.2;
    }
    return s / t;
  }
  // curva por puntos [[x, y], ...] con tangentes suaves (Catmull-Rom); ciclica si se pide
  function curva(pts, x, ciclica) {
    var n = pts.length,
      i = 0,
      P = function (j) {
        if (!ciclica) return pts[clamp(j, 0, n - 1)];
        var k = Math.floor(j / n),
          q = pts[j - k * n];
        return [q[0] + k, q[1]];
      };
    if (ciclica) x -= Math.floor(x);else if (x <= pts[0][0]) return pts[0][1];else if (x >= pts[n - 1][0]) return pts[n - 1][1];
    for (i = ciclica ? -1 : 0; i < n; i++) if (x < P(i + 1)[0]) break;
    var a = P(i - 1),
      b = P(i),
      c = P(i + 1),
      d = P(i + 2),
      h = c[0] - b[0] || 1e-6,
      u = (x - b[0]) / h;
    var m1 = c[0] - a[0] ? (c[1] - a[1]) / (c[0] - a[0]) * h : 0,
      m2 = d[0] - b[0] ? (d[1] - b[1]) / (d[0] - b[0]) * h : 0,
      u2 = u * u,
      u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * b[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * c[1] + (u3 - u2) * m2;
  }

  /* ---------------- marcos: { o, X, Y, Z } ---------------- */
  function girar3(p, ax, ay, az) {
    // grados: x (cabecea: + mira hacia abajo/adelante), y (gira), z (ladea)
    var cx = Math.cos(ax * G2R),
      sx = Math.sin(ax * G2R),
      cy = Math.cos(ay * G2R),
      sy = Math.sin(ay * G2R),
      cz = Math.cos(az * G2R),
      sz = Math.sin(az * G2R);
    var x = p[0] * cz - p[1] * sz,
      y = p[0] * sz + p[1] * cz,
      z = p[2],
      y2 = y * cx - z * sx,
      z2 = y * sx + z * cx;
    return [x * cy + z2 * sy, y2, -x * sy + z2 * cy];
  }
  function aMundo(F, p) {
    return [F.X[0] * p[0] + F.Y[0] * p[1] + F.Z[0] * p[2], F.X[1] * p[0] + F.Y[1] * p[1] + F.Z[1] * p[2], F.X[2] * p[0] + F.Y[2] * p[1] + F.Z[2] * p[2]];
  }
  function aLocal(F, p) {
    return [dot(F.X, p), dot(F.Y, p), dot(F.Z, p)];
  }
  function hijo(F, off, rot) {
    // marco hijo: corrido off y girado rot (en el marco del padre)
    var r = rot || [0, 0, 0];
    return {
      o: add(F.o, aMundo(F, off)),
      X: aMundo(F, girar3([1, 0, 0], r[0], r[1], r[2])),
      Y: aMundo(F, girar3([0, 1, 0], r[0], r[1], r[2])),
      Z: aMundo(F, girar3([0, 0, 1], r[0], r[1], r[2]))
    };
  }
  function q4(F) {
    var m = new global.THREE.Matrix4();
    m.set(F.X[0], F.Y[0], F.Z[0], 0, F.X[1], F.Y[1], F.Z[1], 0, F.X[2], F.Y[2], F.Z[2], 0, 0, 0, 0, 1);
    return new global.THREE.Quaternion().setFromRotationMatrix(m);
  }
  function deQ(q, o) {
    var m = new global.THREE.Matrix4().makeRotationFromQuaternion(q),
      e = m.elements;
    return {
      o: o,
      X: [e[0], e[1], e[2]],
      Y: [e[4], e[5], e[6]],
      Z: [e[8], e[9], e[10]]
    };
  }
  function medio(A, B, k, o) {
    return deQ(q4(A).slerp(q4(B), k), o);
  }
  // la rotacion del hueso b (en reposo) llevada por el marco de su padre
  function llevado(padre, bindPadre, bind, o) {
    var g = function (v) {
      return aMundo(padre, aLocal(bindPadre, v));
    };
    return {
      o: o,
      X: g(bind.X),
      Y: g(bind.Y),
      Z: g(bind.Z)
    };
  }
  function giraEn(v, e, a) {
    var c = Math.cos(a),
      s = Math.sin(a),
      d = dot(v, e) * (1 - c),
      x = cruz(e, v);
    return [v[0] * c + x[0] * s + e[0] * d, v[1] * c + x[1] * s + e[1] * d, v[2] * c + x[2] * s + e[2] * d];
  } // v girado a radianes alrededor de e
  // dos huesos: de a hacia t, con la articulacion hacia polo
  function ik(a, t, l1, l2, polo) {
    // casi estirada, la articulacion se cierra de a poco (sin el chasquido de la rodilla recta)
    var d = sub(t, a),
      L = largo(d),
      l = l1 + l2,
      d0 = l * 0.945,
      d1 = l * 0.99,
      m = L < d0 ? L : d0 + (d1 - d0) * (1 - Math.exp(-(L - d0) / (d1 - d0))),
      dir = mul(d, 1 / (L || 1));
    m = Math.max(m, Math.abs(l1 - l2) + 0.01);
    var c = (l1 * l1 + m * m - l2 * l2) / (2 * l1 * m),
      s = Math.sqrt(Math.max(0, 1 - c * c)),
      p = sub(polo, mul(dir, dot(polo, dir)));
    p = norma(p);
    var j = add(a, add(mul(dir, l1 * c), mul(p, l1 * s)));
    return {
      j: j,
      f: add(a, mul(dir, m)),
      polo: p
    };
  }

  /* ============================================================
     EL ESQUELETO: de una pose a los marcos de los huesos
     pose = {
       o: [x, y, z] la pelvis, rumbo (grados: 0 mira a +z), pelvis / abdomen / torax / cuello / cabeza: [cabecea, gira, ladea],
       pieL / pieR: { p: tobillo, cab: punta abajo +, gira, ladea, punta: dobla los dedos +, polo, sigue: 0..1 el pie va con la espinilla, empeine: grados de punta estirada },
       brazoL / brazoR: { flex, abre, codo, adentro, giro, muneca: [cabecea, ladea] } o { p: mano, polo, dedos: dir, pulgar: dir },
       hombroL / hombroR: cuanto sube el hombro (grados), mochila: [dx, dy, dz, cab, lad]
     }
     ============================================================ */
  var B = K.BIND,
    R0 = K.REP;
  /* el volumen del cuerpo, para que los brazos no lo atraviesen: elipsoides pegados a sus huesos y los muslos como capsulas */
  var VOL = [['pelvis', [0, 0.97, -0.003], [0.162, 0.12, 0.114]], ['abdomen', [0, 1.09, 0], [0.146, 0.13, 0.108]], ['torax', [0, 1.275, -0.01], [0.178, 0.175, 0.125]], ['torax', [0, 1.345, 0.035], [0.160, 0.075, 0.090]], ['cabeza', [0, 1.655, -0.004], [0.098, 0.150, 0.114]]];
  function cuerpos(F) {
    var r = VOL.map(function (q) {
      var f = F[q[0]];
      return {
        f: f,
        c: add(f.o, aMundo(f, aLocal(B[q[0]], sub(q[1], B[q[0]].o)))),
        r: q[2],
        m: Math.max(q[2][0], q[2][1], q[2][2])
      };
    });
    ['L', 'R'].forEach(function (s) {
      var a = F['muslo' + s].o,
        b = F['rodilla' + s].o;
      r.push({
        a: a,
        d: sub(b, a),
        ra: 0.100,
        rb: 0.062,
        fu: mul(F.pelvis.X, (s === 'L' ? 1 : -1) * 0.05)
      });
    });
    return r;
  }
  // cuanto entra una bola (q, rad) en un cuerpo y hacia donde sale
  function entra(V, q, rad, out) {
    if (V.a) {
      var w = sub(q, V.a),
        u = clamp(dot(w, V.d) / dot(V.d, V.d), 0, 1),
        e = sub(w, mul(V.d, u)),
        l = largo(e) || 1e-6,
        pen = V.ra + (V.rb - V.ra) * u + rad - l;
      out.n = norma(add(e, V.fu));
      return pen;
    } // sale mas bien hacia afuera: si la mano pasa por el medio del muslo no cambia de lado de golpe
    var v = sub(q, V.c);
    if (largo(v) > V.m + rad) return -1;
    var L = aLocal(V.f, v),
      R = V.r,
      x = L[0] / R[0],
      y = L[1] / R[1],
      z = L[2] / R[2],
      k0 = Math.sqrt(x * x + y * y + z * z) || 1e-6,
      gx = x / R[0],
      gy = y / R[1],
      gz = z / R[2],
      k1 = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1e-6;
    out.n = aMundo(V.f, [gx / k1, gy / k1, gz / k1]);
    return rad - k0 * (k0 - 1) / k1;
  }
  function llevaDir(v, a, b) {
    var e = cruz(a, b),
      s = largo(e);
    return s < 1e-6 ? v : giraEn(v, mul(e, 1 / s), Math.atan2(s, dot(a, b)));
  }
  // bolas a lo largo del antebrazo y la mano: [parte del antebrazo (o metros mano afuera), radio]
  var BOLAS = [[0, 0.040, 0], [0.33, 0.041, 0], [0.66, 0.035, 0], [0.95, 0.029, 0], [1, 0.032, 0.05], [1, 0.027, 0.095]];
  function apoya(CU, hom, codo, mano, hd, fija) {
    var toco = false,
      o = {},
      c = codo,
      m = mano;
    for (var it = 0; it < 10; it++) {
      var algo = false;
      BOLAS.forEach(function (b) {
        CU.forEach(function (V, iv) {
          if (iv === 3 && b[0] < 0.5) return;
          var q = add(add(c, mul(sub(m, c), b[0])), mul(hd, b[2])),
            pen = entra(V, q, b[1], o) - 0.002;
          if (pen <= 0) return;
          algo = true;
          var u = b[0],
            w = 1 / (u * u + (1 - u) * (1 - u));
          if (fija && u < 0.9) {
            c = add(c, mul(o.n, pen));
            return;
          }
          c = add(c, mul(o.n, pen * (1 - u) * w));
          m = add(m, mul(o.n, pen * u * w));
        });
      });
      if (!algo) break;
      toco = true;
      if (fija && it < 7) m = mez(m, fija, 0.35);
      c = add(hom, mul(norma(sub(c, hom)), K.L_BRAZO));
      m = add(c, mul(norma(sub(m, c)), K.L_ANTE));
      if (fija) {
        c = add(m, mul(norma(sub(c, m)), K.L_ANTE));
        c = add(hom, mul(norma(sub(c, hom)), K.L_BRAZO));
        m = add(c, mul(norma(sub(m, c)), K.L_ANTE));
      }
    }
    return toco ? {
      codo: c,
      mano: m
    } : null;
  }
  function esqueleto(p) {
    var F = {},
      base = {
        o: p.o,
        X: girar3([1, 0, 0], 0, p.rumbo || 0, 0),
        Y: [0, 1, 0],
        Z: girar3([0, 0, 1], 0, p.rumbo || 0, 0)
      };
    if (p.ejes) base = {
      o: p.o,
      X: p.ejes.X,
      Y: p.ejes.Y,
      Z: p.ejes.Z
    }; // el cuerpo entero en otros ejes (nadar, acostado)
    F.mundo = base;
    F.pelvis = hijo(base, [0, 0, 0], p.pelvis);
    F.abdomen = hijo(F.pelvis, sub(R0.abdomen, R0.pelvis), p.abdomen);
    F.torax = hijo(F.abdomen, sub(R0.torax, R0.abdomen), p.torax);
    F.cuello = hijo(F.torax, sub(R0.cuello, R0.torax), p.cuello);
    F.cabeza = hijo(F.cuello, sub(R0.cabeza, R0.cuello), p.cabeza);
    ['L', 'R'].forEach(function (s) {
      var k = s === 'L' ? 1 : -1,
        g = function (v) {
          return [v[0] * k, v[1], v[2]];
        };
      // pierna
      var pi = p['pie' + s] || {},
        cad = add(F.pelvis.o, aMundo(F.pelvis, sub(g(R0.cadera), R0.pelvis)));
      var q = ik(cad, pi.p || add(cad, [0, -0.83, 0]), K.L_MUSLO, K.L_PIERNA, pi.polo || add(aMundo(F.pelvis, [k * 0.12, 0, 0]), F.mundo.Z));
      var dm = norma(sub(q.j, cad)),
        dp = norma(sub(q.f, q.j)),
        zM = q.polo;
      var fmu = K.marco(cad, dm, zM),
        fpi = K.marco(q.j, dp, zM);
      F['muslo' + s] = fmu;
      F['pierna' + s] = fpi;
      F['cadera' + s] = medio(llevado(F.pelvis, B.pelvis, B['muslo' + s], cad), fmu, 0.5, cad);
      F['rodilla' + s] = medio(fmu, fpi, 0.5, q.j);
      var pie = hijo({
        o: q.f,
        X: base.X,
        Y: base.Y,
        Z: base.Z
      }, [0, 0, 0], [pi.cab || 0, pi.gira || 0, pi.ladea || 0]);
      // sigue (0..1): en el aire el pie va con la espinilla y no con el piso; empeine: cuanto estira la punta (60 = casi en linea con la pierna)
      if (pi.sigue) {
        var pw = hijo({
          o: q.f,
          X: fpi.X,
          Y: fpi.Y,
          Z: fpi.Z
        }, [0, 0, 0], [pi.empeine || 0, 0, 0]);
        pie = pi.sigue >= 1 ? pw : medio(pie, pw, pi.sigue, q.f);
      }
      F['pie' + s] = pie;
      F['punta' + s] = hijo(pie, sub(g(R0.bola), g(R0.tobillo)), [-(pi.punta || 0), 0, 0]);
    });
    var CU = p.choca === false ? null : cuerpos(F);
    ['L', 'R'].forEach(function (s) {
      var k = s === 'L' ? 1 : -1,
        g = function (v) {
          return [v[0] * k, v[1], v[2]];
        };
      // brazo
      var a = p['brazo' + s] || {},
        sube = p['hombro' + s] || 0;
      var clav = hijo(F.torax, sub(g(R0.clav), R0.torax), [0, 0, k * sube]);
      F['clav' + s] = clav;
      var hom = add(clav.o, aMundo(clav, sub(g(R0.hombro), g(R0.clav)))),
        dir,
        codo,
        mano,
        zB,
        zA,
        dirA;
      if (a.p) {
        var r = ik(hom, a.p, K.L_BRAZO, K.L_ANTE, a.polo || aMundo(F.torax, [k * 0.4, -0.5, -1]));
        codo = r.j;
        mano = r.f;
        dir = norma(sub(codo, hom));
        dirA = norma(sub(mano, codo));
        zB = mul(r.polo, -1);
        zA = zB;
      } else {
        var th = (a.flex || 0) * G2R,
          al = (a.abre == null ? 10 : a.abre) * G2R,
          dl = [k * Math.sin(al), -Math.cos(al) * Math.cos(th), Math.cos(al) * Math.sin(th)];
        var fr = norma([-k * (a.adentro == null ? 0.3 : a.adentro), Math.sin(th) * Math.cos(al), Math.cos(th)]);
        fr = norma(sub(fr, mul(dl, dot(fr, dl))));
        dir = aMundo(F.torax, dl);
        zB = aMundo(F.torax, fr);
        codo = add(hom, mul(dir, K.L_BRAZO));
        var c = (a.codo || 0) * G2R;
        dirA = add(mul(dir, Math.cos(c)), mul(zB, Math.sin(c)));
        zA = add(mul(zB, Math.cos(c)), mul(dir, -Math.sin(c)));
        mano = add(codo, mul(dirA, K.L_ANTE));
      }
      if (CU) {
        // el brazo no se mete en el cuerpo: se apoya
        var hd = a.dedos ? norma(a.dedos) : aMundo(hijo(K.marco(mano, dirA, zA), [0, 0, 0], [(a.muneca || [0, 0])[0], k * (a.giro || 0), k * (a.muneca || [0, 0])[1]]), [0, -1, 0]),
          ap = apoya(CU, hom, codo, mano, hd, a.p);
        if (ap) {
          var d1 = norma(sub(ap.codo, hom)),
            d2 = norma(sub(ap.mano, ap.codo));
          zB = llevaDir(zB, dir, d1);
          zA = llevaDir(zA, dirA, d2);
          dir = d1;
          dirA = d2;
          codo = ap.codo;
          mano = ap.mano;
        }
      }
      var fb = K.marco(hom, dir, zB),
        fa = K.marco(codo, dirA, zA);
      // en codos muy estirados el frente del antebrazo sigue al del brazo
      F['brazo' + s] = fb;
      F['hombro' + s] = medio(llevado(clav, B['clav' + s], B['brazo' + s], hom), fb, 0.55, hom);
      F['codo' + s] = medio(fb, fa, 0.5, codo);
      var fm;
      if (a.dedos) {
        fm = K.marco(mano, norma(a.dedos), norma(a.pulgar || zA));
        F['ante' + s] = fa;
      } else {
        var gi = a.giro || 0;
        fm = hijo({
          o: mano,
          X: fa.X,
          Y: fa.Y,
          Z: fa.Z
        }, [0, 0, 0], [(a.muneca || [0, 0])[0], k * gi, k * (a.muneca || [0, 0])[1]]);
        F['ante' + s] = fa;
      }
      // el giro de la mano se reparte por el antebrazo: nada en el codo, casi todo en la muneca
      var pz = sub(fm.Z, mul(dirA, dot(fm.Z, dirA))),
        firme = clamp((largo(pz) - 0.05) / 0.2, 0, 1);
      pz = norma(pz);
      var gz = Math.atan2(dot(cruz(fa.Z, pz), dirA), dot(fa.Z, pz)) / G2R,
        ga = Math.abs(gz),
        ef = gz * firme * (ga > 150 ? (180 - ga) / 30 : 1); // cerca de media vuelta se apaga: si no, cambia de lado de golpe
      var gir = function (k) {
        var v = function (x) {
          return giraEn(x, dirA, ef * k * G2R);
        };
        return {
          o: codo,
          X: v(fa.X),
          Y: fa.Y,
          Z: v(fa.Z)
        };
      };
      F['ante2' + s] = gir(0.42);
      F['ante3' + s] = gir(0.85);
      F['muneca' + s] = medio({
        o: mano,
        X: gir(0.92).X,
        Y: fa.Y,
        Z: gir(0.92).Z
      }, fm, 0.5, mano);
      F['giro' + s] = gz;
      F['mano' + s] = fm;
    });
    var mo = p.mochila || [0, 0, 0, 0, 0],
      tb = {
        o: add(F.torax.o, aMundo(F.torax, sub(B.mochila.o, R0.torax))),
        X: F.torax.X,
        Y: F.torax.Y,
        Z: F.torax.Z
      };
    F.mochila = hijo(tb, [mo[0], mo[1], mo[2]], [mo[3], 0, mo[4]]);
    F.rollo = hijo(F.mochila, add(sub(B.rollo.o, B.mochila.o), [0, mo[1] * 0.5, 0]), [mo[3] * 0.8, 0, mo[4] * 0.6]);
    F.libre = B.libre;
    return F;
  }
  function matrices(F, out) {
    for (var i = 0; i < NH; i++) {
      var n = K.HUESOS[i],
        f = F[n],
        b = B[n],
        j = i * 16;
      for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) out[j + c * 4 + r] = f.X[r] * b.X[c] + f.Y[r] * b.Y[c] + f.Z[r] * b.Z[c];
      for (r = 0; r < 3; r++) out[j + 12 + r] = f.o[r] - (out[j + r] * b.o[0] + out[j + 4 + r] * b.o[1] + out[j + 8 + r] * b.o[2]);
      out[j + 3] = out[j + 7] = out[j + 11] = 0;
      out[j + 15] = 1;
    }
    return out;
  }
  // un punto pegado a un hueso (dado en las coordenadas de reposo) -> mundo
  function pegado(F, hueso, p) {
    return add(F[hueso].o, aMundo(F[hueso], aLocal(B[hueso], sub(p, B[hueso].o))));
  }

  /* ============================================================
     LOCOMOCION: correr y caminar con el pie clavado en el suelo
     A = { v (m/s), f (ciclos por segundo; un ciclo = dos pasos), d (parte del ciclo con el pie apoyado), fase, x, z, rumbo, ancho,
           suelo(x, z) -> altura, sueloPie(x, z): los escalones (el pie va plano), alza (cuanto sube el pie), hombros, codo, brazo (amplitud), incl (inclina el tronco), cansa 0..1, hunde }
     locomocion(t, A) -> pose (del esqueleto) con .pisa: las pisadas (para huellas y polvo)
     ============================================================ */
  var CORRE = {
    v: 3.1,
    f: 1.4,
    d: 0.36,
    alza: 0.33,
    incl: 8,
    brazo: 36,
    codo: 96,
    osc: 0.042,
    giroP: 8,
    giroT: 13,
    cae: 4.5,
    ancho: 0.05,
    bajo: 0.052,
    talon: 13,
    despega: 58,
    abre: 13,
    hunde: 0.018,
    adelanta: -0.075
  };
  var CAMINA = {
    v: 1.45,
    f: 0.92,
    d: 0.62,
    alza: 0.115,
    incl: 5,
    brazo: 20,
    codo: 42,
    osc: -0.02,
    giroP: 6,
    giroT: 7,
    cae: 3.5,
    ancho: 0.075,
    bajo: 0.022,
    talon: 20,
    despega: 46,
    abre: 11,
    hunde: 0.015,
    adelanta: -0.03
  };
  function pasoK(A, o, k) {
    return (k + A.d / 2 - A.fase - o) / A.f;
  } // el segundo en que el pie o (0 izq, 0.5 der) esta a mitad de su apoyo k
  function actor(base, o) {
    return Object.assign({
      x: 0,
      z: 0,
      rumbo: 0,
      fase: 0,
      cansa: 0,
      suelo: function () {
        return 0;
      },
      adelanta: 0
    }, base, o);
  }
  // A.ruta(s) -> [x, z] si el camino tiene curvas (una cresta); si no, va derecho
  function rumboEn(A, s) {
    if (!A.ruta) return A.rumbo;
    var p = A.ruta(s - 0.12),
      q = A.ruta(s + 0.12);
    return Math.atan2(q[0] - p[0], q[1] - p[1]) / G2R;
  }
  function lugarEn(A, s, lado) {
    var a = rumboEn(A, s) * G2R,
      dx = Math.sin(a),
      dz = Math.cos(a),
      o = A.ruta ? A.ruta(s) : [A.x + dx * s, A.z + dz * s],
      x = o[0] + dz * lado,
      z = o[1] - dx * lado;
    return [x, A.suelo(x, z), z];
  }
  // el tobillo durante el apoyo (u 0..1): entra de talon, planta, se levanta sobre la bola del pie
  function apoyo(A, k, o, u) {
    var lado = (o === 0 ? 1 : -1) * A.ancho,
      s = A.v * pasoK(A, o, k) + A.adelanta,
      p = lugarEn(A, s, lado),
      q = lugarEn(A, s + 0.2, lado),
      pend = A.sueloPie ? 0 : Math.atan2(q[1] - p[1], 0.2) / G2R;
    if (A.sueloPie) p[1] = A.sueloPie(p[0], p[2]);
    var cab = curva([[0, -A.talon], [0.16, -1], [0.26, 0], [0.5, 1], [0.72, 16], [0.88, 38], [1, A.despega]], u),
      rb = rumboEn(A, s),
      a = rb * G2R,
      dir = [Math.sin(a), 0, Math.cos(a)];
    var hz = 0.075,
      hy = 0.088,
      bz = 0.13,
      by = 0.062,
      c,
      off;
    if (cab < 0) {
      c = -cab * G2R;
      off = [-hz + hz * Math.cos(c) - 0 * hy, hy * Math.cos(c) + hz * Math.sin(c)];
      off[0] = -hz + (hz * Math.cos(c) - hy * Math.sin(c));
    } else {
      c = cab * G2R;
      off = [bz - bz * Math.cos(c) + by * Math.sin(c), hy - by + by * Math.cos(c) + bz * Math.sin(c)];
    }
    // off: [adelante, arriba] del tobillo respecto del punto de apoyo, en la pendiente
    var cp = Math.cos(pend * G2R),
      sp = Math.sin(pend * G2R),
      ad = off[0] * cp - off[1] * sp,
      ar = off[0] * sp + off[1] * cp;
    return {
      p: [p[0] + dir[0] * ad, p[1] + ar - A.hunde, p[2] + dir[2] * ad],
      cab: cab - pend,
      punta: Math.max(0, cab),
      base: p,
      pend: pend,
      rumbo: rb
    };
  }
  // la altura de la pelvis: el rebote del paso menos lo que tiene que bajar para que cada pierna llegue a su apoyo.
  // Fuera del apoyo lo que falta se va soltando (el cuerpo empieza a bajar antes del contacto): asi nunca da un tiron
  function alturaLibre(t, A) {
    var s = A.v * t,
      cs = A.cansa || 0;
    return (lugarEn(A, s - 0.25, 0)[1] + lugarEn(A, s, 0)[1] + lugarEn(A, s + 0.25, 0)[1]) / 3 + 0.955 - A.bajo - 0.02 * cs - A.osc * Math.cos(Math.PI * 4 * (A.f * t + A.fase - A.d / 2));
  }
  function alturaPelvis(t, A) {
    var c0 = A.f * t + A.fase,
      falta = 0;
    [0, 0.5].forEach(function (o) {
      var k0 = Math.floor(c0 + o);
      [k0, k0 + 1].forEach(function (k) {
        var f = c0 + o - k,
          fuera = Math.max(0, -f, f - A.d);
        if (fuera > 0.28) return;
        var u = clamp(f / A.d, 0, 1),
          tE = (k - o - A.fase + u * A.d) / A.f,
          cen = lugarEn(A, A.v * tE, 0),
          q = apoyo(A, k, o, u).p,
          dx = Math.hypot(q[0] - cen[0], q[2] - cen[2]);
        var d = alturaLibre(tE, A) - (q[1] + Math.sqrt(Math.max(0.05, 0.812 * 0.812 - dx * dx)) + 0.03),
          g = 1 - fuera / 0.28;
        d *= g * g * (3 - 2 * g);
        var e = 0.02,
          h = clamp(0.5 + 0.5 * (d - falta) / e, 0, 1);
        falta = lerp(falta, d, h) + e * h * (1 - h);
      });
    });
    return alturaLibre(t, A) - falta;
  }
  function locomocion(t, A) {
    var c0 = A.f * t + A.fase,
      s = A.v * t,
      cs = A.cansa || 0,
      pies = {},
      dos = Math.PI * 2;
    [0, 0.5].forEach(function (o) {
      var c = c0 + o,
        k = Math.floor(c),
        f = c - k,
        L = o === 0 ? 'L' : 'R',
        r;
      if (f < A.d) {
        r = apoyo(A, k, o, f / A.d);
        r.apoyado = true;
      } else {
        var u = (f - A.d) / (1 - A.d),
          a = apoyo(A, k, o, 1),
          b = apoyo(A, k + 1, o, 0),
          h = lerp(u * u * (3 - 2 * u), u, 0.22);
        var alza = A.alza * (1 - 0.35 * cs) * curva([[0, 0], [0.12, 0.36], [0.3, 0.93], [0.42, 1], [0.6, 0.74], [0.8, 0.27], [0.93, 0.06], [1, 0]], u);
        var p = mez(a.p, b.p, h);
        p[1] = lerp(a.p[1], b.p[1], suave(0, 1, u)) + alza;
        var sueloM = A.suelo(p[0], p[2]) + 0.1;
        if (p[1] < sueloM) p[1] = lerp(p[1], sueloM, 0.8);
        r = {
          p: p,
          cab: curva([[0, a.cab], [0.16, a.cab + (A.alza > 0.2 ? 26 : 8)], [0.42, A.alza > 0.2 ? 40 : 12], [0.7, 4], [0.88, b.cab - 3], [1, b.cab]], u),
          punta: a.punta * (1 - suave(0, 0.35, u)),
          rumbo: a.rumbo + (b.rumbo - a.rumbo) * suave(0.1, 0.9, u)
        };
      }
      r.f = f;
      r.k = k;
      pies[L] = r;
    });
    // el centro del cuerpo: avance parejo (frena un poco al apoyar), altura con la pendiente suavizada
    var fr = Math.cos(dos * 2 * (c0 - A.d / 2)),
      sF = s + 0.012 * Math.sin(dos * 2 * (c0 - A.d / 2) + 0.6);
    var lado = -Math.cos(dos * (c0 - A.d / 2)) * -1 * (A.osc < 0 ? 0.022 : 0.012) * (1 + cs),
      cen = lugarEn(A, sF, lado);
    // la altura se promedia en una ventana corta: que la pierna alcance el apoyo no puede sacudir el cuerpo
    var y = 0,
      pw = 0;
    for (var w = -7; w <= 7; w++) {
      var wg = Math.exp(-w * w / 18);
      pw += wg;
      y += wg * alturaPelvis(t + w * 0.012 * (A.blando || 1) / A.f, A);
    }
    y /= pw;
    var cC = Math.cos(dos * c0),
      sC = Math.sin(dos * c0),
      ret = function (r, m) {
        return Math.cos(dos * (c0 - r) * (m || 1));
      };
    var pend = (lugarEn(A, s + 0.5, 0)[1] - lugarEn(A, s - 0.5, 0)[1]) / 1,
      incl = A.incl + clamp(pend, -0.5, 0.6) * 30 + 5 * cs;
    var cae = -A.cae * Math.cos(dos * (c0 - A.d / 2)) * -1,
      giroP = A.giroP * ret(0.02);
    var pose = {
      o: [cen[0], y, cen[2]],
      rumbo: rumboEn(A, s),
      pelvis: [incl * 0.55 + 1.5 * ret(0.08, 2), -giroP, -cae],
      abdomen: [incl * 0.2, giroP * 0.55 + A.giroT * 0.25 * ret(0.05), cae * 0.75],
      torax: [incl * 0.3 + 1.6 * ret(0.14, 2) + 6 * cs, giroP * 0.45 + A.giroT * 0.75 * ret(0.06), cae * 0.5 + 1.5 * cs * sC],
      pieL: {
        p: pies.L.p,
        cab: pies.L.cab,
        punta: pies.L.punta,
        gira: 5 + pies.L.rumbo - rumboEn(A, s)
      },
      pieR: {
        p: pies.R.p,
        cab: pies.R.cab,
        punta: pies.R.punta,
        gira: -5 + pies.R.rumbo - rumboEn(A, s)
      },
      pies: pies,
      fase: c0,
      s: s
    };
    // la cabeza deshace casi todo el movimiento del tronco: mira al frente
    var gT = pose.abdomen[1] + pose.torax[1] + pose.pelvis[1],
      iT = pose.pelvis[0] + pose.abdomen[0] + pose.torax[0],
      lT = pose.pelvis[2] + pose.abdomen[2] + pose.torax[2],
      mi = A.mira || [0, 0];
    pose.cuello = [-iT * 0.42 + 8 * cs + 0.4 * mi[0], -gT * 0.5 + mi[1] * 0.4, -lT * 0.45];
    pose.cabeza = [-iT * 0.42 + 2.5 * ret(0.2, 2) + 0.6 * mi[0], -gT * 0.45 + mi[1] * 0.6, -lT * 0.4];
    // brazos: contrarios a las piernas; el codo se cierra al ir adelante y se abre atras, con retraso
    [['L', -1], ['R', 1]].forEach(function (q) {
      var w = q[1] * ret(0.015),
        w2 = q[1] * ret(0.07),
        amp = A.brazo * (1 - 0.25 * cs),
        fl = -6 + amp * w * (w > 0 ? 0.9 : 1.1);
      pose['brazo' + q[0]] = {
        flex: fl,
        abre: A.abre + 5 * -w + 4 * cs,
        codo: A.codo + (A.codo > 70 ? 14 : 16) * w2 - 12 * cs,
        adentro: (A.adentro == null ? 0.34 : A.adentro) + 0.2 * w,
        muneca: [-6 * q[1] * ret(0.12), 4],
        giro: 8
      };
      pose['hombro' + q[0]] = 1.5 + 2.5 * w - 0.8 * fr;
    });
    return pose;
  }
  // las pisadas entre t0 y t1: [{ t (contacto), t1 (despegue), p, rumbo, lado, pend, k }]
  function pisadas(A, t0, t1) {
    var r = [];
    [0, 0.5].forEach(function (o) {
      for (var k = Math.floor(A.f * t0 + A.fase + o) - 1; k <= Math.ceil(A.f * t1 + A.fase + o); k++) {
        var tc = (k - A.fase - o) / A.f,
          q = apoyo(A, k, o, 0.4);
        if (tc > t1 || tc + A.d / A.f < t0) continue;
        r.push({
          t: tc,
          t1: tc + A.d / A.f,
          p: q.base,
          rumbo: q.rumbo + (o === 0 ? 5 : -5),
          lado: o === 0 ? 1 : -1,
          pend: q.pend,
          k: k * 2 + (o ? 1 : 0)
        });
      }
    });
    return r.sort(function (a, b) {
      return a.t - b.t;
    });
  }
  global.CINE = {
    clamp: clamp,
    lerp: lerp,
    suave: suave,
    azar: azar,
    ruido: ruido,
    fbm: fbm,
    curva: curva,
    lin: lin,
    girar3: girar3,
    hijo: hijo,
    aMundo: aMundo,
    aLocal: aLocal,
    ik: ik,
    esqueleto: esqueleto,
    matrices: matrices,
    pegado: pegado,
    q4: q4,
    deQ: deQ,
    medio: medio,
    CORRE: CORRE,
    CAMINA: CAMINA,
    actor: actor,
    locomocion: locomocion,
    pisadas: pisadas,
    lugarEn: lugarEn,
    rumboEn: rumboEn,
    W: W,
    H: H,
    NH: NH,
    G2R: G2R
  };
})(window);
