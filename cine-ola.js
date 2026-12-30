/* GENERADO por compilar.js desde cine-ola.jsx — no editar a mano. */
/* ============================================================
   CINE-OLA — la ola gigante y el surf de remolque (se suma a window.CINE y CINE.G). Va despues de cine-agua.js.
     El lugar lleva gig: function (u, t) → los datos de la ola en ese instante (ver C.datosOla). La malla se deforma en la tarjeta
     (perfil concavo, labio que se lanza, espuma que cae) y C.enOla(d, x, s) da el mismo punto en JS para lo que va encima.
     La ola va hacia +z y rompe del lado de +x. Se piensa desde quien surfea: la ola esta quieta y el agua corre (fx, fz) y sube por la pared.
     d: { H alto, zc donde esta la cresta, xb donde rompe, curl 0..1 labio, hombro: metros en que baja, base: alto del hombro, fx, fz: el agua que ya paso, picada, rastro: [x, arco, dx, da, fuerza] }
     C.olaDe(d) → { p(x, s), n(x, s), arco(x, s), tx, ts } · C.rociaOla(e, u, d, o) la bruma de la cresta y de la rompiente
     cosas: G.tablaOla(ob, id, M, colores) · G.motoAgua(ob, id, M, colores, o) con su camilla · G.cuerda(ob, id, a, b, cae)
            G.nazare(ob, o) el morro, el fuerte con el faro rojo y la gente · C.altoNazare(x, z)
     poses: C.surfea(t, d, o) sobre la ola · C.enMoto(t, M, o) manejando (o de copiloto) · C.enCamilla(t, M)
   El fuerte y el faro son dibujo propio; sin logos ni patrocinadores.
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
    LUZ = C.LUZ,
    G = C.G,
    P = C.pieza,
    G2R = C.G2R,
    PI2 = Math.PI * 2;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    mez = ve.mez,
    norma = ve.norma,
    cruz = ve.cruz,
    caja = P.caja,
    cil = P.cil,
    bola = P.bola,
    torno = P.torno,
    blando = P.blando,
    pon = P.pon,
    U = [0, 1, 0],
    L0 = {
      linea: 0,
      sombra: false
    },
    DOS = [['L', 1], ['R', -1]],
    col = C.colorL;

  /* ---------------- el perfil: el mismo en GLSL y en JS ---------------- */
  // la malla se abre hacia los lados: gS es cuanto mide ahi el cuadro, y lo que sea mas fino que eso se apaga (si no, la ola lejana sale arrugada)
  var LARGOS = [17.0, 9.4, 5.3, 3.1, 1.9],
    iO = 0,
    OLA_FINA = C.GLSL_OLA.replace(/y \+= /g, function () {
      return 'y += (1.0 - smoothstep(0.16, 0.34, gS / ' + LARGOS[iO++].toFixed(1) + ')) * ';
    });
  var GLSL_GIG = 'float gS = 0.0; uniform vec4 uGe; ' + OLA_FINA + [
  // uGe: escala de la malla, escala de la espuma, ancho del rompiente, labio
  'float sq(float x) { return x * x; } uniform vec4 uGa, uGb, uGc; uniform sampler2D uRuido;',
  // uGa: H, zc, xb, curl · uGb: fx, fz, hombro, base · uGc: picada, tiempo de la espuma, centro de la malla en x, altura del mar
  'float alturaG(float x) { return uGa.x * mix(uGb.w, 1.0, smoothstep(-uGb.z, 0.0, x - uGa.z)) * (1.0 - smoothstep(260.0, 560.0, abs(x))) * (1.0 + 0.05 * sin(x * 0.061 + 1.3) + 0.03 * sin(x * 0.143)); }', 'float verdeG(float t, float s, float F) { return (s < 0.0 ? exp(-sq(s / (2.4 * F))) : exp(-pow(max(t, 0.0) / 0.40, 1.5))) - 0.06 * exp(-sq((t - 1.25) / 0.45)); }',
  // q: x: rota 0..1, y: alto relativo, z: labio, w: arco
  'vec3 perfilG(float x, float s, out vec4 q) { float Hx = max(alturaG(x), 0.02), F = 1.05 * Hx, t = s / F, y = verdeG(t, s, F), dx = x - uGa.z, c = uGa.w * uGe.w * smoothstep(-0.85 * uGa.x, 0.0, dx), l2 = smoothstep(0.55, 1.0, c), g = exp(-sq((t - 0.07) / 0.055)) * l2;', '  float a = s > 0.0 ? s + (1.0 - y) * Hx * 0.72 : s - (1.0 - y) * Hx * 0.10; vec2 m = vec2(x + uGb.x, a + uGb.y);', '  vec3 p = vec3(x, Hx * y - Hx * 0.17 * g * g, s + c * Hx * 0.42 * pow(max(y, 0.0), 2.2) + Hx * 0.30 * g);', '  float lo = log2(max(gS, 0.10) * 512.0 * uGe.y) + 1.6; vec4 n1 = textureLod(uRuido, vec2(x + uGb.x * 0.35, a - uGc.y * 6.0) * 0.016 * uGe.y, max(0.0, lo - 5.97)), n2 = textureLod(uRuido, vec2(x + uGb.x * 0.35, a - uGc.y * 9.0) * 0.047 * uGe.y + 0.3, max(0.0, lo - 4.41)); float bu = (n1.r - 0.5) * 1.6 + (n2.g - 0.5) * 0.8;', '  float b = uGa.w > 0.0 ? smoothstep(0.0, 1.0, (dx - 0.05 * uGa.x - bu * 0.22 * uGa.x) / (uGe.z * uGa.x)) : 0.0; float yb = 0.66 * (s < 0.0 ? exp(-sq(s / (2.0 * F))) : pow(max(0.0, 1.0 - pow(clamp(t / 1.15, 0.0, 1.0), 2.6)), 0.8)); float ev = smoothstep(-0.9, -0.1, t) * smoothstep(1.32, 1.02, t);', '  vec3 r = vec3(x, Hx * (yb + 0.17 * bu * ev), s + Hx * 0.16 * bu * ev * smoothstep(0.0, 0.8, t));', '  p = mix(p, r, b); p.y += ola(m) * uGc.x * (1.0 - 0.45 * clamp(y, 0.0, 1.0)); p.z += uGa.y; q = vec4(b * smoothstep(-2.6, -0.7, t) * smoothstep(1.95, 1.20, t + bu * 0.35), clamp(y, 0.0, 1.0), max(g, l2 * smoothstep(0.80, 1.0, y) * 0.8) * (1.0 - b), a); return p; }'].join('\n');
  var VERT_GIG = 'varying vec3 vW, vN; varying vec4 vQ; varying vec2 vM; ' + GLSL_GIG + ['void main() { vec4 q, z; gS = position.y * uGe.x; float e = max(0.12, gS), gx = position.x * uGe.x + uGc.z, gz = position.z * uGe.x; vec3 p = perfilG(gx, gz, q), px = perfilG(gx + e, gz, z) - p, ps = perfilG(gx, gz + e, z) - p; p.y += uGc.w; vW = p; vN = normalize(cross(ps, px)); vQ = q; vM = vec2(gx + uGb.x, q.w + uGb.y); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }'].join('\n');
  var FRAG_GIG = C.GLSL_LUZ + '\n' + ['varying vec3 vW, vN; varying vec4 vQ; varying vec2 vM; uniform sampler2D uRuido; uniform vec3 uAgua, uAgua2; uniform vec4 uGa, uGb, uGc, uGr; uniform float uGk, uT; uniform vec4 uGe;', 'float sq2(float x) { return x * x; } float veta(float a) { return 1.0 - abs(2.0 * a - 1.0) * 5.0; }', 'void main() { vec3 v = uOjo - vW; float dist = length(v); v /= dist; vec3 n = normalize(vN); vec2 p = vM; float ce = smoothstep(110.0, 6.0, dist), h = vQ.y, cara = smoothstep(0.96, 0.55, n.y);',
  // la piel del agua: rizos cortos; en la pared se estiran hacia arriba
  '  vec2 ps = p * mix(vec2(1.0), vec2(1.0, 0.42), cara); vec4 r1 = texture2D(uRuido, ps * 0.085 + uT * vec2(0.010, 0.006)), r2 = texture2D(uRuido, ps * 0.29 - uT * vec2(0.014, 0.010)), r3 = texture2D(uRuido, ps * 0.97 + uT * vec2(0.03, 0.02)); float al = step(uGe.y, 0.5), lr = al * smoothstep(35.0, 110.0, dist) * (1.0 - cara); vec2 pr = vec2(p.x * 0.87 - p.y * 0.49, p.x * 0.49 + p.y * 0.87); vec4 l1 = texture2D(uRuido, pr * 0.0071 + 0.4), l2 = texture2D(uRuido, pr.yx * 0.0233); r1 = mix(r1, l1 * 0.5 + l2 * 0.5, lr * 0.85); r2 = mix(r2, l2, lr * 0.7); vec2 ri = (r1.rg - 0.5) * 0.62 + (r2.rg - 0.5) * 0.44 + (r3.rg - 0.5) * 0.26 * ce;', '  vec3 T = normalize(vec3(1.0, 0.0, 0.0) - n * n.x), B = cross(T, n); vec3 np = normalize(n + (T * ri.x + B * ri.y) * mix(0.55, 1.0, ce) * 0.95);', '  float nv = max(0.0, dot(np, v)), fr = 0.03 + 0.97 * pow(1.0 - nv, 5.0); vec3 r = reflect(-v, np); vec3 ci = mix(uHoriz * 1.30, uCielo * 1.15, smoothstep(0.02, 0.55, r.y)); ci = mix(uAgua * (uCielo + uHoriz) * 0.8, ci, smoothstep(-0.22, 0.06, r.y));', '  float so = sombra(vW + n * 0.03, n), dif = max(0.0, dot(np, uSol)), con = sq2(max(0.0, dot(-v, uSol))), fino = smoothstep(0.40, 1.0, h) * (0.45 + 0.55 * vQ.z);', '  vec3 ag = mix(uAgua, uAgua2, clamp(0.06 + 0.62 * h * h + 0.55 * vQ.z + (r1.b - 0.5) * 0.30 + (r2.b - 0.5) * 0.16, 0.0, 1.0)); ag *= 0.52 * uCielo + 0.34 * uHoriz + uSolC * (0.14 + 0.52 * dif + 0.55 * fino + 0.9 * con * fino) * mix(0.55, 1.0, so);', '  vec3 c = mix(ag, ci, clamp(fr, 0.0, 0.88)); float g = pow(max(0.0, dot(r, uSol)), 110.0); float cq = mix(0.05 + 0.95 * ce * ce, 0.04 + 0.96 * smoothstep(42.0, 12.0, dist), al); c += uSolC * so * g * 1.15 * cq + uSolC * so * pow(max(0.0, dot(r, uSol)), 14.0) * 0.10;',
  // la espuma: vetas que suben por la pared, manchas en el llano, el labio y la rompiente
  '  vec2 pv = p + (r1.rg - 0.5) * 3.2; vec4 e1 = texture2D(uRuido, pv * vec2(0.052, 0.015)), e2 = texture2D(uRuido, pv * vec2(0.148, 0.040) + 0.37), e3 = texture2D(uRuido, pv * vec2(0.62, 0.30)), e4 = texture2D(uRuido, p * 2.1);', '  float le = smoothstep(18.0, 70.0, dist); vec2 pg = vec2(p.x * 0.83 - p.y * 0.56, p.x * 0.56 + p.y * 0.83) * uGe.y, ph = vec2(p.x * 0.38 + p.y * 0.92, p.y * 0.38 - p.x * 0.92) * uGe.y; float fg = texture2D(uRuido, pg * 0.041, 1.0).g * 0.50 + texture2D(uRuido, ph * 0.113, 1.0).r * 0.50; float fz = mix(e3.g * 0.55 + e4.r * 0.45, fg, le), zona = smoothstep(0.42, 0.66, texture2D(uRuido, p * 0.0085 + 0.2).g); float ve1 = smoothstep(0.55, 1.0, veta(e1.r)) , ve2 = smoothstep(0.62, 1.0, veta(e2.g)); float es = (ve1 * 0.85 + ve2 * 0.55) * smoothstep(0.30, 0.62, fz + 0.12 * ve1) * (0.22 + 0.60 * zona) * (0.45 + 0.75 * h);', '  es += smoothstep(0.10, 0.75, vQ.z + (fz - 0.5) * mix(0.9, 0.55, le)) * smoothstep(0.02, 0.25, vQ.z); float b = vQ.x; vec4 i1 = texture2D(uRuido, pg * 0.031), i2 = texture2D(uRuido, ph * 0.083 + 0.21), i3 = texture2D(uRuido, pg * 0.27 + 0.6); float tur = mix(e1.g * 0.45 + e2.r * 0.35 + fz * 0.35, i1.g * 0.55 + i2.r * 0.35 + i3.g * 0.20, smoothstep(0.1, 0.5, b));', '  es += smoothstep(0.10, 0.62, b + (fz - 0.5) * 0.7) * (0.72 + 0.28 * smoothstep(0.38, 0.62, tur)); es += b * smoothstep(0.44, 0.66, tur) * 0.5;',
  // el rastro de la tabla (uGr: x, arco, direccion; uGk: fuerza)
  '  if (uGk > 0.0) { vec2 q = vec2(p.x - uGb.x, p.y - uGb.y) - uGr.xy; float al = dot(q, uGr.zw), la = abs(q.x * uGr.w - q.y * uGr.z); if (al > -0.6) { float w = 0.16 + 0.085 * max(al, 0.0); float k = smoothstep(w, w * 0.15, la + (fz - 0.5) * w * 0.9) * smoothstep(-0.6, 0.4, al) * exp(-max(al, 0.0) * 0.045); es += uGk * k * (0.55 + 0.6 * fz); } }', '  es = clamp(es, 0.0, 1.0); vec3 nf = normalize(n + T * ((i2.r - 0.5) * 0.9 + (i3.r - 0.5) * 0.45) + B * ((i2.g - 0.5) * 0.9 + (i3.g - 0.5) * 0.45) + (T * (e3.r - 0.5) + B * (e3.g - 0.5)) * 0.8 * ce); float df = clamp(0.30 + 0.80 * dot(nf, uSol), 0.05, 1.1), oc = mix(1.0, smoothstep(0.16, 0.62, tur), b * 0.55);', '  vec3 fo = vec3(0.94, 0.975, 0.985) * (uCielo * 0.52 + uHoriz * 0.34 + uSolC * 0.60 * df * so) * mix(0.62, 1.0, oc); c = mix(c, fo, es * 0.95); gl_FragColor = vec4(niebla(c, vW), 1.0); }'].join('\n');
  function malla() {
    // apretada cerca de la pared y cada vez mas suelta hacia el horizonte
    var T = global.THREE,
      nx = 320,
      ns = 320,
      Pp = new Float32Array(nx * ns * 3),
      I = new Uint32Array((nx - 1) * (ns - 1) * 6),
      i,
      j,
      k = 0,
      paso = function (t, a, b) {
        return 2 * (a + 5 * b * t * t * t * t);
      },
      f = function (t, a, b, c) {
        return c + a * t + b * Math.pow(Math.abs(t), 5) * (t < 0 ? -1 : 1);
      };
    for (j = 0; j < ns; j++) for (i = 0; i < nx; i++) {
      var q = (j * nx + i) * 3;
      Pp[q] = f(i / (nx - 1) * 2 - 1, 58, 1100, 4);
      Pp[q + 2] = f(j / (ns - 1) * 2 - 1, 44, 1300, 11);
      Pp[q + 1] = Math.max(paso(i / (nx - 1) * 2 - 1, 58, 1100) / nx, paso(j / (ns - 1) * 2 - 1, 44, 1300) / ns);
    }
    for (j = 0; j < ns - 1; j++) for (i = 0; i < nx - 1; i++) {
      var a = j * nx + i;
      I[k++] = a;
      I[k++] = a + nx;
      I[k++] = a + nx + 1;
      I[k++] = a;
      I[k++] = a + nx + 1;
      I[k++] = a + 1;
    }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(Pp, 3));
    g.setIndex(new T.BufferAttribute(I, 1));
    return g;
  }
  var UG = null,
    VIVA = null;
  C.gigante = {
    poner: function (Gg, L) {
      var T = global.THREE;
      if (!L.gig) {
        if (Gg.oGig) Gg.oGig.visible = false;
        return;
      }
      if (!Gg.oGig) {
        var v4 = function () {
          return {
            value: new T.Vector4()
          };
        };
        UG = Object.assign({}, Gg.uPiso, {
          uGa: v4(),
          uGb: v4(),
          uGc: v4(),
          uGr: v4(),
          uGk: {
            value: 0
          },
          uGe: v4(),
          uAgua: {
            value: new T.Vector3()
          },
          uAgua2: {
            value: new T.Vector3()
          },
          uMar: {
            value: 1
          }
        });
        Gg.oGig = new T.Mesh(malla(), Gg.mat(VERT_GIG, FRAG_GIG, UG, {
          side: T.DoubleSide
        }));
        Gg.oGig.frustumCulled = false;
        Gg.oGig.renderOrder = 5;
        Gg.escena.add(Gg.oGig);
      }
      Gg.oGig.visible = true;
      UG.uAgua.value.copy(C.lin(L.agua || 0x0B3E50));
      UG.uAgua2.value.copy(C.lin(L.agua2 || 0x2FA39A));
    },
    mover: function (Gg, d) {
      d = C.datosOla(d);
      VIVA = d;
      UG.uGa.value.set(d.H, d.zc, d.xb, d.curl);
      UG.uGb.value.set(d.fx, d.fz, d.hombro, d.base);
      UG.uGc.value.set(d.picada, d.tb, d.cx, d.y0);
      UG.uGe.value.set(d.malla, d.grano, d.rompe, d.labio);
      var r = d.rastro;
      UG.uGk.value = r ? r[4] == null ? 1 : r[4] : 0;
      if (r) {
        var l = Math.hypot(r[2], r[3]) || 1;
        UG.uGr.value.set(r[0], r[1], r[2] / l, r[3] / l);
      }
    }
  };
  C.datosOla = function (d) {
    return d._ok ? d : Object.assign({
      H: 20,
      zc: 0,
      xb: 10,
      curl: 1,
      hombro: 70,
      base: 0.35,
      fx: 0,
      fz: 0,
      picada: 0.8,
      tb: 0,
      t: 0,
      cx: 0,
      y0: 0,
      malla: 1,
      grano: 1,
      rompe: 0.38,
      labio: 1,
      rastro: null,
      _ok: true
    }, d);
  };
  var sm = function (a, b, x) {
    x = clamp((x - a) / (b - a), 0, 1);
    return x * x * (3 - 2 * x);
  };
  C.olaDe = function (d) {
    d = C.datosOla(d);
    var alt = function (x) {
      return d.H * lerp(d.base, 1, sm(-d.hombro, 0, x - d.xb)) * (1 - sm(260, 560, Math.abs(x))) * (1 + 0.05 * Math.sin(x * 0.061 + 1.3) + 0.03 * Math.sin(x * 0.143));
    };
    var yv = function (t, s, F) {
      return (s < 0 ? Math.exp(-Math.pow(-s / (2.4 * F), 2)) : Math.exp(-Math.pow(t / 0.40, 1.5))) - 0.06 * Math.exp(-Math.pow((t - 1.25) / 0.45, 2));
    };
    var arco = function (x, s) {
      var H = Math.max(alt(x), 0.02),
        y = yv(s / (1.05 * H), s, 1.05 * H);
      return s > 0 ? s + (1 - y) * H * 0.72 : s - (1 - y) * H * 0.10;
    };
    var p = function (x, s, liso) {
      var H = Math.max(alt(x), 0.02),
        F = 1.05 * H,
        t = s / F,
        y = yv(t, s, F),
        dx = x - d.xb,
        c = d.curl * d.labio * sm(-0.85 * d.H, 0, dx),
        l2 = sm(0.55, 1, c),
        g = Math.exp(-Math.pow((t - 0.07) / 0.055, 2)) * l2,
        a = arco(x, s);
      var r = [x, H * y - H * 0.17 * g * g, s + c * H * 0.42 * Math.pow(Math.max(y, 0), 2.2) + H * 0.30 * g],
        b = d.curl > 0 ? sm(0, 1, (dx - 0.05 * d.H) / (d.rompe * d.H)) : 0,
        yb = 0.66 * (s < 0 ? Math.exp(-Math.pow(-s / (2 * F), 2)) : Math.pow(Math.max(0, 1 - Math.pow(Math.min(t / 1.15, 1), 2.6)), 0.8));
      r = mez(r, [x, H * yb, s], b);
      if (!liso) r[1] += C.ola(x + d.fx, a + d.fz, d.t, d.picada) * (1 - 0.45 * clamp(y, 0, 1));
      r[1] += d.y0;
      r[2] += d.zc;
      return r;
    };
    var tx = function (x, s) {
        return norma(sub(p(x + 0.3, s, 1), p(x - 0.3, s, 1)));
      },
      ts = function (x, s) {
        return norma(sub(p(x, s + 0.3, 1), p(x, s - 0.3, 1)));
      };
    return {
      d: d,
      alto: alt,
      arco: arco,
      p: p,
      tx: tx,
      ts: ts,
      n: function (x, s) {
        return norma(cruz(ts(x, s), tx(x, s)));
      }
    };
  };

  /* ---------------- la bruma: la cresta que vuela para atras y la rompiente que levanta nubes ---------------- */
  C.rociaOla = function (e, u, d, o) {
    o = Object.assign({
      n: 150,
      viento: 9,
      k: 1,
      golpe: 1,
      desde: -1.0,
      hasta: 2.6,
      sem: 1,
      tam: 1
    }, o || {});
    var O = C.olaDe(d),
      i,
      H = O.d.H,
      xb = O.d.xb;
    for (i = 0; i < o.n; i++) {
      var s = i * 3.7 + o.sem * 31,
        vi = 1.1 + 1.1 * azar(s),
        te = (u / vi + azar(s + 1)) % 1,
        q = s + Math.floor(u / vi + azar(s + 1)) * 5.3,
        x = xb + H * lerp(o.desde, o.hasta, Math.pow(azar(q), 0.8)),
        w = sm(xb - H * 1.0, xb - 0.1 * H, x),
        c = O.p(x, 0.05 * H * w);
      if (w < 0.03) continue;
      var T = te * vi;
      e(c[0] + (azar(q + 2) - 0.5) * 3 + T * 1.2, c[1] + 0.2 + T * (1.5 + 3.5 * azar(q + 3)) - 0.5 * T * T, c[2] - T * o.viento * (0.5 + 0.8 * azar(q + 4)), H * (0.045 + 0.085 * te + 0.05 * azar(q + 5)) * o.tam, azar(q) * 6, 1.5, 0, azar(q + 6) * 9, 0.97, 0.985, 1, 0.34 * o.k * w * Math.sin(Math.PI * Math.pow(te, 0.6)));
    }
    for (i = 0; i < o.n * o.golpe; i++) {
      s = i * 4.1 + o.sem * 57;
      vi = 0.9 + 0.8 * azar(s);
      te = (u / vi + azar(s + 1)) % 1;
      q = s + Math.floor(u / vi + azar(s + 1)) * 7.1;
      x = xb + H * lerp(0.02, o.hasta, azar(q));
      var fr = lerp(0.55, 1.18, Math.pow(azar(q + 1), 0.5)),
        y = H * 0.66 * Math.pow(Math.max(0, 1 - Math.pow(Math.min(fr / 1.15, 1), 2.6)), 0.8),
        zz = O.d.zc + fr * 1.05 * H;
      T = te * vi;
      e(x + (azar(q + 2) - 0.5) * 4, O.d.y0 + y + 0.3 + T * H * (0.10 + 0.22 * azar(q + 3)) - 2.2 * T * T, zz + T * H * 0.10 * azar(q + 4), H * (0.05 + 0.10 * te + 0.05 * azar(q + 5)) * o.tam, azar(q) * 6, 1.1, 0, azar(q + 6) * 9, 0.97, 0.985, 1, 0.42 * o.k * Math.sin(Math.PI * Math.pow(te, 0.55)));
    }
    // gotas sueltas del labio
    for (i = 0; i < o.n * 0.8; i++) {
      s = i * 2.9 + o.sem * 77;
      vi = 0.8;
      te = (u / vi + azar(s)) % 1;
      q = s + Math.floor(u / vi + azar(s)) * 3.3;
      x = xb + H * lerp(-0.4, 1.0, azar(q));
      c = O.p(x, 0.09 * H);
      T = te * vi;
      e(c[0] + (azar(q + 1) - 0.5) * 3, c[1] + azar(q + 2) * 3.4 * T - 4.9 * T * T, c[2] + (azar(q + 3) - 0.35) * 4 * T, 0.03 + 0.05 * azar(q + 4), 0, 1, 1, 0, 0.93, 0.98, 1, 0.85 * (1 - te));
    }
  };
  // el rocio que levanta la tabla: sale del canto y se queda atras (V: velocidad del agua en la imagen)
  C.rociaTabla = function (e, u, pos, V, o) {
    o = Object.assign({
      n: 150,
      alto: 1,
      k: 1
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var s = i * 2.7,
        d = Math.pow(azar(s), 1.4) * 0.9,
        a = pos(u - d),
        l = azar(s + 1) - 0.5;
      e(a[0] + V[0] * d + l * (0.3 + 1.6 * d), a[1] + V[1] * d + 0.05 + (1.2 + 2.8 * azar(s + 2)) * o.alto * d - 4.0 * d * d, a[2] + V[2] * d + (azar(s + 3) - 0.5) * (0.3 + 1.4 * d), i % 3 ? 0.012 + 0.030 * azar(s + 4) : 0.10 + 0.55 * d, i, 1, i % 3 ? 1 : 0, i * 1.3, 0.96, 0.985, 1, (i % 3 ? 0.9 : 0.42) * o.k * (1 - d / 0.9));
    }
  };
  C.rociaMoto = function (e, u, M, v, o) {
    o = Object.assign({
      n: 230,
      k: 1,
      chorro: 1
    }, o || {});
    var m = M.elements,
      w = function (x, y, z) {
        return [m[12] + m[0] * x + m[4] * y + m[8] * z, m[13] + m[1] * x + m[5] * y + m[9] * z, m[14] + m[2] * x + m[6] * y + m[10] * z];
      },
      f = [m[8], m[9], m[10]],
      g = [m[0], m[1], m[2]];
    for (var i = 0; i < o.n; i++) {
      var s = i * 2.9,
        vi = 0.55 + 0.35 * azar(s),
        te = (u / vi + azar(s + 1)) % 1,
        q = s + Math.floor(u / vi + azar(s + 1)) * 6.7,
        T = te * vi,
        ch = i % 3 === 0 && o.chorro,
        l = i % 2 ? 1 : -1,
        a = ch ? w((azar(q) - 0.5) * 0.12, 0.10, -1.55) : w(l * (0.30 + 0.18 * azar(q)), 0.02, lerp(1.0, -1.2, azar(q + 1))),
        at = ch ? v * (0.55 + 0.3 * azar(q + 2)) : v * (0.75 + 0.2 * azar(q + 2)),
        la = ch ? (azar(q + 3) - 0.5) * 1.6 : l * (1.2 + 2.6 * azar(q + 3)),
        up = ch ? 3.4 + 2.4 * azar(q + 4) : 1.0 + 2.0 * azar(q + 4),
        bru = i % 4 === 0;
      e(a[0] - f[0] * at * T + g[0] * la * T, a[1] - f[1] * at * T + up * T - 4.6 * T * T, a[2] - f[2] * at * T + g[2] * la * T, bru ? 0.16 + 0.55 * te : 0.014 + 0.030 * azar(q + 5), i, 1, bru ? 0 : 1, i * 1.1, 0.96, 0.985, 1, (bru ? 0.20 : 0.85) * o.k * Math.sin(Math.PI * Math.pow(te, 0.45)));
    }
  };

  /* ---------------- la tabla, la moto y la cuerda ---------------- */
  // 1.90 m a lo largo de X (punta en +x), con sus correas; arriba dice TOR
  G.tablaOla = function (ob, id, M, cs) {
    cs = cs || [0xFFC800, 0x24262B, 0xE03A2F];
    pon(ob, id, function () {
      var m = new C.Malla(),
        L = 0.95,
        W = 0.235,
        nx = 56,
        nz = 12,
        i,
        j,
        l,
        c1 = col(cs[0]),
        c2 = col(cs[1]),
        c3 = col(cs[2]),
        bl = col(0xF4F1EA),
        fi = [[], []];
      var an = function (x) {
          var a = x / L;
          return W * (a > 0 ? Math.pow(Math.max(0.0005, 1 - Math.pow(a, 2.3)), 0.85) : 1 - 0.52 * Math.pow(-a, 2.4)) * (a < -0.985 ? 0.86 : 1);
        },
        al = function (x) {
          var a = x / L;
          return a > 0 ? 0.13 * Math.pow(a, 2.8) : 0.035 * Math.pow(-a, 2.2);
        },
        gr = function (x) {
          var a = Math.abs(x / L);
          return 0.030 * (1 - 0.72 * Math.pow(a, 3));
        };
      for (l = 0; l < 2; l++) for (i = 0; i <= nx; i++) {
        var x = (i / nx * 2 - 1) * L,
          f = [];
        for (j = 0; j <= nz; j++) {
          var v = j / nz * 2 - 1,
            z = v * an(x),
            cc = l ? Math.abs(v) > 0.8 ? c2 : bl : x > 0.70 ? c3 : x > 0.66 ? bl : Math.abs(v) < 0.10 ? c2 : c1;
          f.push(m.v([x, al(x) + (l ? -1 : 1) * gr(x) * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(v), 3))), z], norma([0, l ? -1 : 1, v * Math.pow(Math.abs(v), 3) * 1.6]), cc, 12));
        }
        fi[l].push(f);
      }
      for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) {
        m.cuad(fi[0][i][j], fi[0][i][j + 1], fi[0][i + 1][j + 1], fi[0][i + 1][j]);
        m.cuad(fi[1][i][j], fi[1][i + 1][j], fi[1][i + 1][j + 1], fi[1][i][j + 1]);
      }
      var pl = function (a, b) {
          m.viga([a[0], 0.0315, a[1]], [b[0], 0.0315, b[1]], 0.016, 0.0022, c2, 0, [0, 1, 0]);
        },
        h = 0.060,
        X0 = 0.405; // TOR, de costado: se lee desde la punta
      pl([X0, -h - 0.085], [X0, -h + 0.02]);
      pl([X0, -h - 0.033], [X0 + 0.12, -h - 0.033]);
      [-1, 1].forEach(function (s) {
        var x = s * 0.255;
        m.viga([x, 0.034, -0.12], [x, 0.034, 0.12], 0.085, 0.004, c2, 0);
        var q = [];
        for (var g = 0; g <= 9; g++) {
          var a = g / 9 * Math.PI;
          q.push([x - 0.01, 0.036 + Math.sin(a) * 0.112, 0.02 + Math.cos(a) * 0.098]);
        }
        m.tubo(q, 0.0125, c3, 0, 8);
      });
      [-1, 0, 1].forEach(function (s) {
        C.lamina(m, 6, 7, function (a, b) {
          return [-0.70 - (s ? 0 : 0.11) + 0.10 * (0.5 - b) * (1 - 0.6 * a) - 0.06 * a * a, -0.02 - 0.13 * a, s * 0.10 * (1 + 0.15 * a)];
        }, cs[1], 12, 0.008);
      });
      return m.geo();
    }, M, {
      g: id + cs.join(),
      linea: 0.0013
    });
  };
  // la moto de agua: 3.2 m, la proa hacia +z, el agua en y = 0. o.camilla: el trineo amarillo de rescate atras
  G.motoAgua = function (ob, id, M, cs, o) {
    cs = cs || [0x2B6FC4, 0x24262B, 0xF4F1EA];
    o = o || {};
    pon(ob, id, function () {
      var m = new C.Malla(),
        c1 = col(cs[0]),
        c2 = col(cs[1]),
        c3 = col(cs[2]),
        i,
        j,
        n = 30,
        k = 18,
        sec = function (u, v) {
          // casco: u 0 popa .. 1 proa; v 0 borda izquierda .. 1 borda derecha, por abajo
          var z = lerp(-1.45, 1.75, u),
            w = 0.52 * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, (u - 0.42) / 0.58), 2.4)), 0.75) + 0.012,
            a = v * 2 - 1,
            yb = lerp(-0.18, 0.40, Math.pow(Math.max(0, (u - 0.45) / 0.55), 1.9)),
            yt = 0.30 + 0.20 * Math.pow(u, 2.2);
          return [a * w * (0.55 + 0.45 * Math.min(1, Math.abs(a) * 1.7)), lerp(yb, yt, Math.pow(Math.abs(a), 1.9)), z];
        };
      C.lamina(m, n, k, function (u, v) {
        return sec(u, v);
      }, function (u, v) {
        var a = Math.abs(v * 2 - 1);
        return a > 0.86 ? cs[2] : a > 0.62 ? cs[1] : cs[0];
      }, 12, 0.03);
      // cubierta: el lomo, con los pozos de los pies
      C.lamina(m, n, 22, function (u, v) {
        var a = v * 2 - 1,
          q = sec(u, 0),
          w = Math.abs(q[0]),
          b = Math.abs(a),
          lom = Math.exp(-Math.pow(b * w / 0.21, 4)),
          pr = suave(0.52, 0.66, u) * (1 - Math.pow(Math.max(0, (u - 0.66) / 0.34), 1.6)),
          po = 1 - suave(0.86, 1, b),
          y = q[1] + po * (-0.10 * (1 - lom) * (1 - suave(0.50, 0.62, u)) + lom * 0.10 + pr * 0.34 * Math.sqrt(Math.max(0, 1 - Math.pow(b, 2.2))));
        return [a * w, y, q[2]];
      }, function (u, v) {
        var a = Math.abs(v * 2 - 1);
        return u > 0.60 ? a < 0.16 ? cs[2] : a > 0.62 && a < 0.76 ? cs[1] : cs[0] : a > 0.5 ? cs[1] : cs[0];
      }, 12, 0.02);
      var g = C.juntar([{
        geo: m.geo(),
        propio: true,
        color: 0,
        tipo: 0
      }, blando([0, 0.62, -0.52], [0.155, 0.16, 0.66], 0.08, cs[1], 2, 0.03), blando([0, 0.74, -0.98], [0.150, 0.05, 0.24], 0.05, cs[0], 2, 0.03), blando([0, 0.86, 0.24], [0.17, 0.12, 0.20], 0.07, cs[1], 12, 0.03), caja(0.26, 0.15, 0.02, 0x9FC4D8, 13, [0, 1.02, 0.36], [-34, 0, 0]), cil(0.020, 0.020, 0.74, cs[1], 3, [0, 1.00, 0.16], [0, 0, 90], 12), cil(0.027, 0.027, 0.13, 0x17130F, 0, [0.325, 1.00, 0.16], [0, 0, 90], 12), cil(0.027, 0.027, 0.13, 0x17130F, 0, [-0.325, 1.00, 0.16], [0, 0, 90], 12), cil(0.06, 0.06, 0.10, cs[1], 3, [0, 0.93, 0.17], null, 16), cil(0.030, 0.030, 0.30, 0xB9BEC4, 3, [0, 0.66, -1.36], null, 12), bola(0.045, 0xB9BEC4, 3, [0, 0.82, -1.36]), cil(0.09, 0.075, 0.18, 0x17130F, 0, [0, 0.05, -1.50], [90, 0, 0], 18)]);
      return g;
    }, M, {
      g: 'moto' + cs.join(),
      linea: 0.0014
    });
    if (o.camilla) pon(ob, id + 'k', function () {
      var Q = [blando([0, 0.13, -2.62], [0.46, 0.055, 1.05], 0.05, 0xFFC800, 12, 0.03), blando([0, 0.205, -2.62], [0.38, 0.025, 0.95], 0.02, 0x24262B, 2, 0.03)];
      var m = new C.Malla();
      [-1, 1].forEach(function (s) {
        for (var i = 0; i < 4; i++) {
          var z = -3.3 + i * 0.46;
          m.tubo([[s * 0.40, 0.19, z], [s * 0.43, 0.30, z + 0.06], [s * 0.43, 0.30, z + 0.22], [s * 0.40, 0.19, z + 0.28]], 0.020, col(0x24262B), 0, 8);
        }
        m.tubo([[s * 0.30, 0.18, -1.62], [s * 0.20, 0.26, -1.42]], 0.018, col(0xF4F1EA), 0, 8);
      });
      Q.push({
        geo: m.geo(),
        propio: true,
        color: 0,
        tipo: 0
      });
      return C.juntar(Q);
    }, M, {
      g: 'camilla',
      linea: 0.0013
    });
  };
  G.cuerda = function (ob, id, a, b, cae, c) {
    var d = sub(b, a),
      l = Math.sqrt(ve.dot(d, d)),
      Y = mul(d, 1 / l),
      X = norma(cruz(Y, [0, 1, 0.01])),
      Z2 = cruz(X, Y);
    pon(ob, id, function () {
      var m = new C.Malla(),
        L = [],
        i;
      for (i = 0; i <= 26; i++) {
        var t = i / 26;
        L.push([0, t, 4 * t * (1 - t)]);
      }
      m.tubo(L, 0.012, col(c || 0xF4F1EA), 0, 6);
      return m.geo();
    }, C.Me(a, X, mul(Y, l), mul(Z2, Z2[1] > 0 ? -(cae || 0.01) : cae || 0.01)), {
      g: 'cuerda',
      linea: 0.0011,
      sombra: false
    });
  };

  /* ---------------- el morro de Nazare: el fuerte bajito, el faro rojo y la gente ---------------- */
  // en coordenadas del morro: la punta hacia -z, la tierra hacia +z; arriba queda en y = 34
  var YR = 34;
  C.altoNazare = function (x, z) {
    var u = clamp((z + 46) / 150, 0, 1),
      an = 6 + 24 * Math.pow(u, 0.55) + 2.5 * Math.sin(z * 0.16) + 1.5 * Math.sin(z * 0.41),
      d = Math.max(0, Math.abs(x) - an),
      pu = Math.max(0, -40 - z);
    var q = Math.max(d, pu * 1.2);
    return YR + 7 * suave(26, 100, z) - q * 4.4 * (1 - 0.25 * clamp(q / 16, 0, 1)) - 0.5 * suave(0, 1.6, q);
  };
  G.nazare = function (ob, o) {
    o = Object.assign({
      M: null,
      gente: true,
      sem: 1
    }, o || {});
    var id = o.id || 'nz';
    pon(ob, id + 'r', function () {
      var m = new C.Malla(),
        nz = 96,
        nj = 58,
        i,
        j,
        A = [],
        T = [0xC9A26C, 0xB98A54, 0xD6B684, 0xA97C4C, 0xC49A66];
      for (i = 0; i <= nz; i++) for (j = 0; j <= nj; j++) {
        var z = -62 + 172 * i / nz,
          a = j / nj * 2 - 1,
          an = 6 + 24 * Math.pow(clamp((z + 46) / 150, 0, 1), 0.55) + 2.5 * Math.sin(z * 0.16) + 1.5 * Math.sin(z * 0.41),
          ab = Math.abs(a),
          x = (a < 0 ? -1 : 1) * (ab < 0.42 ? an * ab / 0.42 : an + 17 * (ab - 0.42) / 0.58),
          y = C.altoNazare(x, z),
          r = ab > 0.42 ? 1 : 0,
          nn = C.fbm(z / 6 + 3, y / 5 + (a < 0 ? 9 : 0), 3) - 0.5;
        if (r || z < -40) {
          x += (a < 0 ? -1 : 1) * nn * 5.0 * r;
          y += nn * 1.5;
        }
        y = Math.max(y, -6);
        var c = T[Math.floor(clamp((y + 6 + 3 * (C.fbm(z / 16, 3, 2) - 0.5)) / 46, 0, 0.999) * 11) % 5];
        A.push([[x, y, z], r || z < -40 ? c : 0xB9A070]);
      }
      var W = nj + 1,
        at = function (i, j) {
          return A[clamp(i, 0, nz) * W + clamp(j, 0, nj)][0];
        },
        V = A.map(function (q, k) {
          var i = Math.floor(k / W),
            j = k % W,
            n = norma(cruz(sub(at(i + 1, j), at(i - 1, j)), sub(at(i, j + 1), at(i, j - 1))));
          return m.v(q[0], n, C.tonoL(q[1], 0.80 + 0.40 * C.fbm(q[0][2] / 7 + 5, q[0][1] / 2.2, 3)), q[1] === 0xB9A070 ? 0 : 9, 1);
        });
      for (i = 0; i < nz; i++) for (j = 0; j < nj; j++) {
        var e = i * W + j;
        m.cuad(V[e], V[e + W], V[e + W + 1], V[e + 1]);
      }
      return m.geo();
    }, o.M, {
      linea: 0,
      sombra: false
    });
    pon(ob, id + 'f', function () {
      var Q = [],
        m = new C.Malla(),
        pi = 0xE4D3AE,
        pd = 0xCBB68C,
        w = 7.5,
        l = 11,
        h = 5.4,
        i,
        z0 = -17,
        y0 = YR - 0.6,
        mu = function (a, b, n) {
          C.cara4(m, [a[0] * 1.07, y0, z0 + a[1] * 1.05], [b[0] * 1.07, y0, z0 + b[1] * 1.05], [b[0], y0 + h, z0 + b[1]], [a[0], y0 + h, z0 + a[1]], col(pi), 0, n);
        };
      mu([-w, l], [w, l], [0, 0, 1]);
      mu([w, l], [w, -l], [1, 0, 0]);
      mu([w, -l], [-w, -l], [0, 0, -1]);
      mu([-w, -l], [-w, l], [-1, 0, 0]);
      C.cara4(m, [-w, y0 + h - 0.6, z0 + l], [w, y0 + h - 0.6, z0 + l], [w, y0 + h - 0.6, z0 - l], [-w, y0 + h - 0.6, z0 - l], col(pd), 0, U);
      Q.push({
        geo: m.geo(),
        propio: true,
        color: 0,
        tipo: 0
      });
      [[0, l, 2 * w, 0.5], [0, -l, 2 * w, 0.5], [w, 0, 0.5, 2 * l], [-w, 0, 0.5, 2 * l]].forEach(function (q) {
        Q.push(caja(q[2] + 0.3, 0.28, q[3] + 0.3, pd, 0, [q[0], y0 + h - 0.35, z0 + q[1]]), caja(q[2] + 0.1, 0.75, q[3], pi, 0, [q[0], y0 + h + 0.25, z0 + q[1]]));
      });
      Q.push(caja(1.5, 2.5, 0.2, 0x6A4326, 0, [0, y0 + 1.3, z0 + l * 1.05]), caja(2.2, 0.3, 0.3, pd, 0, [0, y0 + 2.75, z0 + l * 1.045]));
      [-4.6, 4.6].forEach(function (x) {
        Q.push(caja(0.8, 1.0, 0.2, 0x4A3A2A, 0, [x, y0 + 3.0, z0 + l * 1.03]));
      });
      [-7, -2.4, 2.4, 7].forEach(function (z) {
        [-1, 1].forEach(function (s) {
          Q.push(caja(0.2, 1.0, 0.8, 0x4A3A2A, 0, [s * w * 1.035, y0 + 3.0, z0 + z]));
        });
      });
      // el faro: una torre roja, cortita, con su balcon y su linterna
      var fx = -2.6,
        fz = z0 - 6.2,
        fy = y0 + h - 0.6,
        RO = 0xC8322A;
      Q.push(cil(1.30, 1.42, 3.4, RO, 12, [fx, fy + 1.7, fz], null, 26), cil(1.85, 1.65, 0.28, RO, 12, [fx, fy + 3.5, fz], null, 26), cil(0.92, 0.92, 1.35, 0xBFD8E0, 13, [fx, fy + 4.3, fz], null, 18), cil(0.35, 0.35, 0.9, 0xFFE9A8, 7, [fx, fy + 4.3, fz], null, 14), torno([[1.12, 0], [1.05, 0.30], [0.55, 0.85], [0.16, 1.05], [0.10, 1.45], [0, 1.5]], RO, 12, [fx, fy + 5.0, fz], null, 26));
      for (i = 0; i < 10; i++) {
        var a = i / 10 * PI2;
        Q.push(cil(0.035, 0.035, 0.75, RO, 0, [fx + Math.cos(a) * 1.75, fy + 4.0, fz + Math.sin(a) * 1.75], null, 6), cil(0.05, 0.05, 1.35, RO, 0, [fx + Math.cos(a) * 0.94, fy + 4.3, fz + Math.sin(a) * 0.94], null, 6));
      }
      Q.push(cil(1.78, 1.78, 0.05, RO, 0, [fx, fy + 4.38, fz], null, 26));
      return C.juntar(Q);
    }, o.M, {
      linea: 0.0012,
      sombra: false
    });
    if (o.gente) {
      pon(ob, id + 'g' + (o.sin ? 'sin' : ''), function () {
        var L = [],
          i,
          s;
        for (i = 0; i < 150; i++) {
          s = i * 2.3 + o.sem;
          var z = lerp(-4, 70, Math.pow(azar(s), 1.2)),
            an = 6 + 24 * Math.pow(clamp((z + 46) / 150, 0, 1), 0.55) + 2.5 * Math.sin(z * 0.16) + 1.5 * Math.sin(z * 0.41);
          var gx = -an + 1.1 + 5.5 * Math.pow(azar(s + 1), 1.6);
          if (!o.sin || !o.sin(gx, z)) L.push([gx, z, -90 + 40 * (azar(s + 2) - 0.5), i]);
        }
        return C.publico(L, C.altoNazare, {
          sem: 5
        });
      }, o.M, L0);
      pon(ob, id + 'a', function () {
        var L = [],
          i;
        for (i = 0; i < 34; i++) {
          var s = i * 3.1;
          L.push([lerp(-6.6, 6.6, azar(s)), -17 + lerp(-10, 10, azar(s + 1)), -100 + 60 * (azar(s + 2) - 0.5), i, YR + 4.2]);
        }
        return C.publico(L, null, {
          sem: 9
        });
      }, o.M, L0);
    }
    pon(ob, id + 'b', function () {
      var Q = [],
        i;
      [[-7.2, -27.4, 0xFFC800], [7.2, -27.4, 0x16A06A], [-7.2, -6.6, 0xE03A2F], [7.2, -6.6, 0xFFC800]].forEach(function (q) {
        Q.push(cil(0.06, 0.06, 4.2, 0xD8DEE2, 3, [q[0], YR + 7.2, q[1]], null, 10));
        var m = new C.Malla();
        C.lamina(m, 14, 6, function (a, b) {
          return [q[0] - 2.4 * a, YR + 9.2 - 1.4 * b + 0.10 * Math.sin(a * 7), q[1] + 0.28 * a * Math.sin(a * 8 + q[1])];
        }, q[2], 2, 0.03);
        Q.push({
          geo: m.geo(),
          propio: true,
          color: 0,
          tipo: 0
        });
      });
      return C.juntar(Q);
    }, o.M, {
      linea: 0.0011,
      sombra: false
    });
  };

  // el pueblo arriba del acantilado: casas blancas con teja naranja a los dos lados de la calle que baja al fuerte (mismas coordenadas que el morro)
  G.puebloNazare = function (ob, M) {
    pon(ob, 'nz-pueblo', function () {
      var Q = [],
        m = new C.Malla(),
        TE = [0xC9602F, 0xD4703A, 0xB9532A],
        BO = [0x2B6FC4, 0xFFC800, 0x9AA0A6],
        i,
        l,
        f;
      for (i = 0; i < 26; i++) {
        var zc = 4 + i * 3.2,
          ya = C.altoNazare(0, zc - 1.7) + 0.07,
          yb = C.altoNazare(0, zc + 1.7) + 0.07;
        C.cara4(m, [-2.6, yb, zc + 1.7], [2.6, yb, zc + 1.7], [2.6, ya, zc - 1.7], [-2.6, ya, zc - 1.7], col(0x9C968B), 0, U);
      }
      for (f = 0; f < 6; f++) [-1, 1].forEach(function (s) {
        for (l = 0; l < (f < 2 ? 1 : 2); l++) {
          var k = f * 7.3 + l * 3.1 + s,
            z = 26 + f * 9.4 + 1.2 * azar(k),
            x = s * (7.4 + l * 8.6 + 0.8 * azar(k + 1)),
            w = 5.6 + 1.2 * azar(k + 2),
            d = 6.2 + 1.2 * azar(k + 3),
            h = azar(k + 4) > 0.55 ? 5.4 : 3.6,
            y = C.altoNazare(x, z) - 0.6,
            t = y + h,
            a = 0.35,
            z0 = z - d / 2 - a,
            z1 = z + d / 2 + a,
            x0 = x - w / 2 - a,
            x1 = x + w / 2 + a,
            ri = t + 1.7,
            c = col(TE[(f + l + (s > 0 ? 1 : 0)) % 3]),
            b = BO[(f * 2 + l + (s > 0 ? 1 : 0)) % 3],
            c0 = x - s * w / 2;
          Q.push(caja(w, h, d, 0xF6F3EC, 0, [x, y + h / 2, z]), caja(w + 0.06, 1.1, d + 0.06, b, 0, [x, y + 0.75, z]), caja(0.5, 1.5, 0.5, 0xF6F3EC, 0, [x + w * 0.22, ri - 0.1, z + d * 0.2]));
          C.cara4(m, [x0, t, z0], [x0, t, z1], [x, ri, z1 - 2.2], [x, ri, z0 + 2.2], c, 0, norma([-1.7, w / 2, 0]));
          C.cara4(m, [x1, t, z1], [x1, t, z0], [x, ri, z0 + 2.2], [x, ri, z1 - 2.2], c, 0, norma([1.7, w / 2, 0]));
          C.cara4(m, [x0, t, z1], [x1, t, z1], [x, ri, z1 - 2.2], [x, ri, z1 - 2.2], c, 0, norma([0, 2.2, 1.7]));
          C.cara4(m, [x1, t, z0], [x0, t, z0], [x, ri, z0 + 2.2], [x, ri, z0 + 2.2], c, 0, norma([0, 2.2, -1.7]));
          for (i = 0; i < (h > 5 ? 2 : 1); i++) [-1, 1].forEach(function (q) {
            Q.push(caja(0.10, 1.1, 0.9, 0x3E4C5A, 0, [c0, y + 2.4 + i * 1.9, z + q * d * 0.27]), caja(0.95, 1.1, 0.10, 0x3E4C5A, 0, [x + q * w * 0.24, y + 2.4 + i * 1.9, z + d / 2]));
          });
          Q.push(caja(0.12, 2.1, 1.0, 0x6A4326, 0, [c0, y + 1.65, z]));
        }
      });
      Q.push({
        geo: m.geo(),
        propio: true,
        color: 0,
        tipo: 0
      });
      return C.juntar(Q);
    }, M, {
      linea: 0.0011
    });
  };

  /* ---------------- las poses ---------------- */
  // sobre la ola: x, s donde esta; cae 0..1: 1 baja derecho por la pared, 0 corre de costado hacia -x; echa: el canto
  C.surfea = function (t, d, o) {
    o = Object.assign({
      x: 0,
      s: 8,
      cae: 0.5,
      echa: 0,
      agacha: 0.5,
      para: 0.45,
      lado: -1,
      manos: null,
      gc: 0,
      frente: 1,
      viento: 0.8,
      alza: 0.02
    }, o || {});
    var O = C.olaDe(d),
      p = O.p(o.x, o.s),
      n = O.n(o.x, o.s),
      tx = O.tx(o.x, o.s),
      ts = O.ts(o.x, o.s),
      X = norma(add(mul(tx, -Math.cos(o.cae * Math.PI / 2)), mul(ts, Math.sin(o.cae * Math.PI / 2)))),
      Y = norma(mez(n, U, o.para));
    Y = norma(sub(Y, mul(X, ve.dot(Y, X))));
    var Zz = cruz(X, Y);
    Y = C.giraV(Y, X, o.echa * G2R);
    Zz = C.giraV(Zz, X, o.echa * G2R);
    var E = o.lado < 0 ? {
      X: mul(X, -1),
      Y: Y,
      Z: mul(Zz, -1)
    } : {
      X: X,
      Y: Y,
      Z: Zz
    };
    var q = C.enTabla(t, {
        p: [0, 0, 0],
        E: E,
        agacha: o.agacha,
        frente: o.lado < 0 ? -1 : 1,
        gc: o.gc,
        viento: o.viento,
        manos: o.manos,
        f: o.f || 0,
        tuerce: o.tuerce == null ? 1 : o.tuerce
      }),
      e = q.M.elements,
      mv = add(sub(p, [e[12], e[13], e[14]]), mul(Y, 0.045 + o.alza));
    var r = C.mueve(q, mv, O, o),
      b = r.M.elements;
    if (o.lado < 0) for (var i = 0; i < 3; i++) {
      b[i] *= -1;
      b[8 + i] *= -1;
    }
    return r;
  };
  // corre una pose entera (y su tabla) de lugar
  C.mueve = function (q, v, O, o) {
    var r = {},
      k;
    for (k in q) r[k] = q[k];
    r.o = add(q.o, v);
    ['pieL', 'pieR', 'brazoL', 'brazoR'].forEach(function (n) {
      if (q[n] && q[n].p) r[n] = Object.assign({}, q[n], {
        p: add(q[n].p, v)
      });
    });
    r.M = q.M.clone();
    var e = r.M.elements;
    e[12] += v[0];
    e[13] += v[1];
    e[14] += v[2];
    r.loc = function (x, y, z) {
      return add(q.loc(x, y, z), v);
    };
    r.dir = q.dir;
    r.O = O;
    return r;
  };
  // la matriz de algo de largo l y ancho w que va por el agua en (x, z) con ese rumbo; pica: grados con la proa arriba; echa: ladeado
  C.enAgua = function (d, x, z, rumbo, o) {
    o = Object.assign({
      l: 1.3,
      w: 0.45,
      pica: 0,
      echa: 0,
      alza: 0,
      salta: 0.7
    }, o || {});
    var O = C.olaDe(d),
      s = z - O.d.zc,
      a = (rumbo || 0) * G2R,
      f = [Math.sin(a), 0, Math.cos(a)],
      g = [Math.cos(a), 0, -Math.sin(a)],
      h = function (u, v) {
        var X = x + f[0] * u + g[0] * v,
          S = s + f[2] * u + g[2] * v,
          l = O.p(X, S, 1),
          q = O.p(X, S);
        return mez(l, q, o.salta);
      },
      A = h(o.l, 0),
      B = h(-o.l, 0),
      L = h(0, o.w),
      R = h(0, -o.w),
      Zz = norma(sub(A, B)),
      X = norma(sub(L, R)),
      Y = norma(cruz(Zz, X));
    X = cruz(Y, Zz);
    Y = C.giraV(Y, X, -o.pica * G2R);
    Zz = C.giraV(Zz, X, -o.pica * G2R);
    X = C.giraV(X, Zz, o.echa * G2R);
    Y = C.giraV(Y, Zz, o.echa * G2R);
    return C.Me(add(mul(add(add(A, B), add(L, R)), 0.25), [0, o.alza, 0]), X, Y, Zz);
  };
  // en la moto: M es la matriz de la moto; atras: true es el copiloto; mira: a donde gira la cabeza
  C.enMoto = function (t, M, o) {
    o = Object.assign({
      atras: false,
      mira: 0,
      sacude: 1,
      pica: 0
    }, o || {});
    var e = M.elements,
      X = [e[0], e[1], e[2]],
      Y = [e[4], e[5], e[6]],
      Zz = [e[8], e[9], e[10]],
      O0 = [e[12], e[13], e[14]],
      w = function (x, y, z) {
        return add(O0, add(add(mul(X, x), mul(Y, y)), mul(Zz, z)));
      },
      d = function (x, y, z) {
        return norma(add(add(mul(X, x), mul(Y, y)), mul(Zz, z)));
      },
      b = o.sacude * 0.018 * Math.sin(t * 11),
      z0 = o.atras ? -0.93 : -0.36,
      y0 = o.atras ? 0.92 : 0.90;
    var q = {
      o: w(0, y0 + b, z0),
      ejes: {
        X: X,
        Y: Y,
        Z: Zz
      },
      pelvis: [4, 0, 0],
      abdomen: [7, 0, 0],
      torax: [8 + 1.2 * Math.sin(t * 6), o.mira * 0.18, 0],
      cuello: [-6, o.mira * 0.4, 0],
      cabeza: [-8, o.mira * 0.55, 0],
      choca: false
    };
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: w(s * (o.atras ? 0.34 : 0.33), 0.37, z0 + (o.atras ? 0.22 : 0.36)),
        gira: s * 8,
        polo: d(s * 0.75, 0.55, 1)
      };
      if (o.atras) C.lleva(q, n[0], w(s * 0.205, 1.13 + b, z0 + 0.36), 1, {
        polo: d(s, -0.5, -0.2),
        dedos: d(-s * 0.45, 0, 1),
        pulgar: d(-s * 0.2, 1, 0)
      });else C.lleva(q, n[0], w(s * 0.325, 1.035, 0.105), 1, {
        polo: d(s, -0.35, -0.4),
        dedos: d(0, -0.45, 1),
        pulgar: d(-s, 0.15, 0)
      });
    });
    return q;
  };
  // boca abajo en la camilla de rescate, agarrado de las manijas
  C.enCamilla = function (t, M, o) {
    o = Object.assign({
      mira: 0
    }, o || {});
    var e = M.elements,
      X = [e[0], e[1], e[2]],
      Y = [e[4], e[5], e[6]],
      Zz = [e[8], e[9], e[10]],
      O0 = [e[12], e[13], e[14]],
      w = function (x, y, z) {
        return add(O0, add(add(mul(X, x), mul(Y, y)), mul(Zz, z)));
      },
      d = function (x, y, z) {
        return norma(add(add(mul(X, x), mul(Y, y)), mul(Zz, z)));
      },
      b = 0.012 * Math.sin(t * 9);
    var q = {
      o: w(0, 0.355 + b, -2.95),
      ejes: {
        X: X,
        Y: Zz,
        Z: mul(Y, -1)
      },
      pelvis: [0, 0, 0],
      abdomen: [-10, 0, 0],
      torax: [-14, 0, 0],
      cuello: [-26, o.mira * 0.4, 0],
      cabeza: [-32, o.mira * 0.6, 0],
      choca: false
    };
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: w(s * 0.16, 0.34 + 0.05 * Math.sin(t * 5 + s), -3.70),
        cab: 70,
        polo: d(s * 0.3, -1, 0.2)
      };
      C.lleva(q, n[0], w(s * 0.43, 0.335 + b, -2.10), 1, {
        polo: d(s, 0.25, -0.35),
        dedos: d(-s * 0.35, -0.9, 0.35),
        pulgar: d(-s * 0.2, 0.2, 1)
      });
    });
    return q;
  };

  /* ---------------- las luces de Nazare: manana fria con sol de frente a la pared ---------------- */
  LUZ.nazare = {
    sol: [-0.46, 0.46, 0.62],
    solC: 0xFFF0D2,
    solK: 1.75,
    amb: 0x9CC4E6,
    ambK: 0.60,
    hor: 0xD4E4EA,
    horK: 0.62,
    reb: 0x8FB0A8,
    rebK: 0.42,
    niebla: 0xCFE0E6,
    nieblaSol: 0xFFF2D6,
    dens: 0.0021,
    blando: 0.014,
    cielo: {
      alto: 0x3A86C6,
      medio: 0x9CC8E2,
      bajo: 0xE2ECEC,
      halo: 0xFFF2D2,
      haloK: 0.9,
      nubes: 0.75,
      nube: 0xFFFFFF,
      tam: 1.4
    }
  };
  LUZ.nazareOro = Object.assign({}, LUZ.nazare, {
    sol: [-0.70, 0.22, -0.48],
    solC: 0xFFC890,
    solK: 1.9,
    amb: 0x88A8D0,
    hor: 0xF6D2AC,
    niebla: 0xE8C8A8,
    nieblaSol: 0xFFDCA0,
    cielo: {
      alto: 0x4A78B4,
      medio: 0xD8B8A4,
      bajo: 0xF8D8A8,
      halo: 0xFFD898,
      haloK: 1.4,
      nubes: 0.8,
      nube: 0xFFE4C8,
      tam: 1.8
    }
  });
  LUZ.nazareAlba = Object.assign({}, LUZ.nazare, {
    sol: [0.30, 0.10, 0.92],
    solC: 0xFFB888,
    solK: 1.35,
    amb: 0x7E98CC,
    hor: 0xF0B8A0,
    niebla: 0xD8B4AC,
    nieblaSol: 0xFFC8A0,
    cielo: {
      alto: 0x40609C,
      medio: 0xB89CB4,
      bajo: 0xF8C0A0,
      halo: 0xFFC090,
      haloK: 1.2,
      nubes: 0.7,
      nube: 0xFFD0C0,
      tam: 1.8
    }
  });
  // el lugar: la ola gigante; gig(u, t) da sus datos
  C.SITIO.ola = function (gig, o) {
    return Object.assign({
      alto: function () {
        return -40;
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-40, 40],
      ancho: [-40, 40],
      paso: 20,
      lejos: 900,
      suelo: 'pasto',
      arena: 0x0C3A46,
      arena2: 0x0C3A46,
      propia: false,
      gig: gig
    }, o || {});
  };
})(window);
