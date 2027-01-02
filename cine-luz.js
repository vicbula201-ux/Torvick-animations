/* GENERADO por compilar.js desde cine-luz.jsx — no editar a mano. */
/* ============================================================
   CINE-LUZ — agrega a window.CINE el dibujante (three.js r149): materiales, sombras, arena, cielo, polvo y
   revelado. Va despues de cine3d.jsx. El cuadro es la suma de varias muestras (ver la cabecera de cine3d.jsx).

     CINE.dibujar(video, T, n)     video = { tomas: [{ de, a, ... }] } (ver cine-tomas en cada video)
     CINE.Lienzo                   <CINE.Lienzo video={...} T={T} />
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React,
    C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    azar = C.azar,
    W = C.W,
    H = C.H,
    NH = C.NH;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    dot = ve.dot,
    cruz = ve.cruz,
    norma = ve.norma,
    largo = ve.largo,
    mez = ve.mez;
  var INK = 0x14110F,
    G = null;

  /* ---------------- texturas que se calculan una vez ---------------- */
  function texRuido() {
    // r, g: manchas suaves (repiten); b: grano; a: vetas
    var T = global.THREE,
      n = 512,
      d = new Uint8Array(n * n * 4);
    var per = function (x, y, p, s, p2) {
      p2 = p2 || p;
      var ix = Math.floor(x),
        iy = Math.floor(y),
        fx = x - ix,
        fy = y - iy,
        u = fx * fx * fx * (fx * (fx * 6 - 15) + 10),
        v = fy * fy * fy * (fy * (fy * 6 - 15) + 10),
        h = function (i, j) {
          i = (i % p + p) % p;
          j = (j % p2 + p2) % p2;
          var q = Math.imul(i + s * 57, 374761393) + Math.imul(j + s * 131, 668265263) | 0;
          q = Math.imul(q ^ q >>> 13, 1274126177);
          return ((q ^ q >>> 16) >>> 0) / 4294967296;
        };
      var a = h(ix, iy),
        b = h(ix + 1, iy),
        c = h(ix, iy + 1),
        e = h(ix + 1, iy + 1);
      return a + (b - a) * u + (c - a) * v + (a - b - c + e) * u * v;
    };
    var f = function (x, y, p, s, o) {
      var r = 0,
        a = 0.5,
        t = 0;
      for (var i = 0; i < o; i++) {
        r += a * per(x * p, y * p, p, s + i);
        t += a;
        a *= 0.5;
        p *= 2;
      }
      return r / t;
    };
    for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
      var x = i / n,
        y = j / n,
        k = (j * n + i) * 4;
      d[k] = clamp((f(x, y, 4, 1, 6) - 0.5) * 1.7 + 0.5, 0, 1) * 255;
      d[k + 1] = clamp((f(x, y, 4, 21, 6) - 0.5) * 1.7 + 0.5, 0, 1) * 255;
      d[k + 2] = azar(i * 1.37 + j * 911.3) * 255;
      d[k + 3] = clamp((f(x, y, 4, 41, 3) * 0.4 + per(x * 6, y * 64, 6, 7, 64) * 0.6 - 0.5) * 1.5 + 0.5, 0, 1) * 255;
    }
    return textura(d, n, T.RGBAFormat, T.UnsignedByteType);
  }
  function textura(d, n, f, t) {
    var T = global.THREE,
      x = new T.DataTexture(d, n, n, f, t);
    x.wrapS = x.wrapT = T.RepeatWrapping;
    x.minFilter = T.LinearMipmapLinearFilter;
    x.magFilter = T.LinearFilter;
    x.generateMipmaps = true;
    x.needsUpdate = true;
    return x;
  }
  function texOndas() {
    // las ondas del viento en la arena: 3,2 m por lado; rg normal, b altura, a grano
    var T = global.THREE,
      n = 1024,
      h = new Float32Array(n * n),
      d = new Uint8Array(n * n * 4),
      dos = Math.PI * 2;
    for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
      var x = i / n,
        y = j / n,
        wx = 0;
      wx += 0.62 * Math.sin(dos * (y * 2 + 0.13) + 1.7 * Math.sin(dos * x)) + 0.4 * Math.sin(dos * (y * 3 + x * 2 + 0.41)) + 0.27 * Math.sin(dos * (y * 7 - x * 3 + 0.77)) + 0.15 * Math.sin(dos * (y * 13 + x * 5));
      var am = 0.72 + 0.28 * Math.sin(dos * (x * 3 + y * 2) + 1.2 * Math.sin(dos * y * 2)),
        ph = x * 25 + wx * 0.95,
        u = ph - Math.floor(ph);
      var p = u < 0.66 ? Math.pow(Math.sin(u / 0.66 * Math.PI / 2), 1.25) : Math.pow(Math.cos((u - 0.66) / 0.34 * Math.PI / 2), 1.1);
      h[j * n + i] = p * am;
    }
    for (j = 0; j < n; j++) for (i = 0; i < n; i++) {
      var k = (j * n + i) * 4,
        dx = h[j * n + (i + 1) % n] - h[j * n + (i + n - 1) % n],
        dy = h[(j + 1) % n * n + i] - h[(j + n - 1) % n * n + i];
      d[k] = clamp(0.5 - dx * 1.9, 0, 1) * 255;
      d[k + 1] = clamp(0.5 - dy * 1.9, 0, 1) * 255;
      d[k + 2] = h[j * n + i] * 255;
      d[k + 3] = (0.5 + (azar(i * 3.1 + j * 517.7) - 0.5) * 0.9) * 255;
    }
    var t = textura(d, n, T.RGBAFormat, T.UnsignedByteType);
    return t;
  }

  /* ---------------- GLSL comun ---------------- */
  var LUZ = ['uniform vec3 uSol, uSolC, uCielo, uHoriz, uRebote, uNiebla, uNieblaSol, uOjo; uniform float uDens, uSuelo0;', 'uniform mat4 uSomM; uniform sampler2D uSom; uniform vec4 uSomJ; uniform float uSomK;', 'uniform vec4 uFoco[2]; uniform vec3 uFocoC[2]; uniform vec4 uFocoD[2];',
  // bajo el agua (LUZ.x.causticas: { k, e, y }, LUZ.x.rayos): la red de luz que baila sobre todo lo que mira al sol, y los rayos que entran por la superficie
  'uniform vec4 uCaus; uniform float uRayos;', 'float causticas(vec3 w) { if (uCaus.x <= 0.0 || w.y > uCaus.z) return 1.0; vec2 p = mod((w.xz - uSol.xz / max(uSol.y, 0.3) * (w.y - uCaus.z)) * uCaus.y * 6.2832, 6.2832) - 250.0, i = p; float c = 1.0, t = uCaus.w * 0.62 + 23.0; for (int n = 0; n < 4; n++) { float q = t * (1.0 - 3.5 / float(n + 1)); i = p + vec2(cos(q - i.x) + sin(q + i.y), sin(q - i.y) + cos(q + i.x)); c += 1.0 / length(vec2(p.x / (sin(i.x + q) / 0.005), p.y / (cos(i.y + q) / 0.005))); } c = pow(abs(1.17 - pow(c / 4.0, 1.4)), 8.0); return mix(1.0, 0.52 + 2.1 * min(c, 1.4), uCaus.x * exp((w.y - uCaus.z) * 0.05)); }', 'float rayos(vec3 w) { vec3 d = w - uOjo; float r = length(d), l = min(r, 15.0), h = fract(sin(dot(floor(gl_FragCoord.xy) + fract(uOjo.xy * 977.0) * 61.0, vec2(12.9898, 78.233))) * 43758.5453), s = 0.0, t = uCaus.w; d /= max(r, 1e-4); for (int i = 0; i < 5; i++) { vec3 p = uOjo + d * l * (float(i) + h) / 5.0; if (p.y > uCaus.z) continue; vec2 q = p.xz - uSol.xz / max(uSol.y, 0.3) * (p.y - uCaus.z); float a = sin(q.x * 1.25 + t * 0.33 + 1.7 * sin(q.y * 0.80 + t * 0.21)) * sin(q.y * 1.05 - t * 0.26 + 1.5 * sin(q.x * 0.62 - t * 0.17)); s += smoothstep(0.28, 0.92, a) * exp((p.y - uCaus.z) * 0.13); } return s * 0.2 * (1.0 - exp(-l * 0.16)); }', 'float sombra(vec3 w, vec3 n) {', '  vec4 q = uSomM * vec4(w + n * 0.014, 1.0); vec3 p = q.xyz * 0.5 + 0.5;', '  if (p.x < 0.003 || p.x > 0.997 || p.y < 0.003 || p.y > 0.997 || p.z > 1.0) return causticas(w);', '  float b = p.z - 0.0009, s = 0.0; vec2 a = uSomJ.xy, c = uSomJ.zw;', '  s += step(b, texture2D(uSom, p.xy + a).r); s += step(b, texture2D(uSom, p.xy + c).r);', '  return mix(1.0, s * 0.5, uSomK) * causticas(w); }', 'vec3 niebla(vec3 c, vec3 w) { vec3 d = w - uOjo; float r = length(d); vec3 v = d / max(r, 1e-4); float alto = exp(-max(0.0, (w.y - uSuelo0) * 0.5 + (uOjo.y - uSuelo0) * 0.5) * 0.012);', '  float f = 1.0 - exp(-pow(r * uDens, 1.15) * alto); float s = pow(max(0.0, dot(v, uSol)), 6.0); vec3 k = mix(c, mix(uNiebla, uNieblaSol, s), clamp(f, 0.0, 1.0)); return uRayos > 0.0 ? k + uNieblaSol * uRayos * rayos(w) : k; }',
  // luces chicas (linterna, fogata): xyz lugar, w alcance; D: xyz direccion, w coseno del cono (o -2)
  'vec3 focos(vec3 w, vec3 n) { vec3 r = vec3(0.0); for (int i = 0; i < 2; i++) { if (uFoco[i].w <= 0.0) continue; vec3 d = uFoco[i].xyz - w; float l = length(d); d /= l; float at = pow(clamp(1.0 - l / uFoco[i].w, 0.0, 1.0), 2.0) / (0.35 + l * l * 0.35); float co = uFocoD[i].w < -1.5 ? 1.0 : smoothstep(uFocoD[i].w, uFocoD[i].w + 0.13, dot(-d, uFocoD[i].xyz)); r += uFocoC[i] * at * co * clamp(dot(n, d) * 0.8 + 0.2, 0.0, 1.0); } return r; }'].join('\n');
  function vertCuerpo(piel, linea) {
    return [piel ? 'attribute vec4 huesos, pesos; uniform mat4 uH[' + NH + '];' : 'uniform mat4 uObj; uniform vec4 uNada;', 'attribute vec2 dato; attribute vec3 color; varying vec3 vW, vN, vC, vR; varying vec2 vD; varying vec3 vNr; uniform float uLinea, uTope, uT, uAnimo; uniform vec3 uSacude;', 'void main() {', piel ? '  mat4 m = uH[int(huesos.x)] * pesos.x + uH[int(huesos.y)] * pesos.y + uH[int(huesos.z)] * pesos.z + uH[int(huesos.w)] * pesos.w;' : '  mat4 m = uObj;',
    // uNada: lo que nada ondula de la cabeza a la cola (amplitud, largo, fase, z de la cabeza)
    piel ? '  vec3 po = position;' : '  vec3 po = position; if (uNada.x != 0.0) { float a = clamp((uNada.w - po.z) / uNada.y, 0.0, 1.3); po.x += uNada.x * (0.10 + 0.90 * a * a) * sin(4.6 * a - uNada.z); }', '  vec4 w = m * vec4(po, 1.0); vec3 n = normalize(mat3(m) * normal);', piel ? '' : '  if (dato.x > 9.5 && dato.x < 10.5) { float a = max(0.0, dato.y - 0.35); w.x += a * (0.035 * sin(uT * 2.3 + w.x * 1.1 + w.z * 0.7) + 0.02 * sin(uT * 5.1 + w.z * 2.3)) * uAnimo; w.z += a * 0.03 * sin(uT * 1.9 + w.x * 0.9) * uAnimo; } else if (dato.x > 10.5 && dato.x < 11.5) { float f = dato.y * 6.2832; w.y += uAnimo * (0.10 + 0.12 * fract(dato.y * 7.0)) * abs(sin(uT * (5.2 + 2.6 * fract(dato.y * 13.0)) + f)); w.x += uAnimo * 0.035 * sin(uT * 3.1 + f); }', '  vW = w.xyz; vN = n; vC = color; vD = dato; vR = position; vNr = normal;', linea ? '  vec4 c = viewMatrix * w; w.xyz += n * min(uLinea * -c.z, uTope) * (0.72 + 0.5 * clamp(dot(n, vec3(0.0, -0.6, 0.0)) + 0.3, 0.0, 1.0));' : '', '  gl_Position = projectionMatrix * viewMatrix * w;', linea ? '  gl_Position.z += 0.00004 * gl_Position.w;' : '', '}'].join('\n');
  }
  var FRAG_CUERPO = LUZ + '\n' + ['varying vec3 vW, vN, vC, vR, vNr; varying vec2 vD; uniform sampler2D uCara, uRuido, uParche, uCartel; uniform vec4 uCartelA; uniform float uSudor, uArruga, uBrillo; uniform vec3 uTinte;', 'void main() {', '  vec3 n = normalize(vN), v = normalize(uOjo - vW), base = vC * uTinte; float tipo = vD.x, ao = vD.y;', '  if (!gl_FrontFacing) n = -n;',
  // 14: vidrio que deja ver: cada muestra descarta otros puntos (la suma queda transparente); el borde se ve mas
  '  if (tipo > 13.5) { float al = 0.10 + 0.80 * pow(1.0 - abs(dot(n, v)), 2.0); if (fract(sin(dot(floor(gl_FragCoord.xy) + fract(uOjo.xy * 977.0) * 61.0, vec2(12.9898, 78.233))) * 43758.5453) > al) discard; }', '  float piel = (tipo > 0.5 && tipo < 1.5) || (tipo > 3.5 && tipo < 4.5) ? 1.0 : 0.0, tela = (tipo > 1.5 && tipo < 2.5) || (tipo > 5.5 && tipo < 6.5) ? 1.0 : 0.0, bri = tipo > 2.5 && tipo < 3.5 ? 1.0 : 0.0;', '  if (tela > 0.5) {', '    vec2 u = vec2(vR.x * 1.1 + vR.z * 0.9, vR.y * 0.62 + vR.x * 0.35); float e = 0.012, a = texture2D(uRuido, u + uArruga).r, b = texture2D(uRuido, u + vec2(e, 0.0) + uArruga).r, c = texture2D(uRuido, u + vec2(0.0, e) + uArruga).r;', '    n = normalize(n + (vec3(a - b, a - c, (a - b) * 0.5)) * 1.9); if (tipo > 2.36 && tipo < 2.5) { vec2 g = floor(vec2(vR.x + vR.z * 0.8, vR.y + vR.z * 0.12) * 72.0) / 72.0; float p1 = texture2D(uRuido, g * vec2(1.25, 1.9) + 0.13).r + 0.62 * (texture2D(uRuido, g * vec2(5.3, 6.1)).r - 0.5), p2 = texture2D(uRuido, g * vec2(1.6, 2.3) + 0.57).r + 0.62 * (texture2D(uRuido, g * vec2(6.1, 6.7) + 0.31).r - 0.5), p3 = texture2D(uRuido, g * vec2(2.1, 2.7) + 0.81).r + 0.62 * (texture2D(uRuido, g * vec2(7.1, 5.9) + 0.71).r - 0.5); base = mix(base, vC * vec3(0.34, 0.42, 0.30), step(0.505, p1)); base = mix(base, vC * vec3(2.05, 1.72, 1.55), step(0.590, p3)); base = mix(base, vC * vec3(0.62, 0.30, 0.24), step(0.605, p2)); } else if (tipo > 2.05 && tipo < 2.5) { vec2 w = vec2(vR.x + vR.z * 0.8, vR.y + vR.z * 0.25); float q1 = texture2D(uRuido, w * vec2(1.05, 1.75) + 0.13).r + 0.40 * (texture2D(uRuido, w * vec2(4.1, 5.9)).r - 0.5), q2 = texture2D(uRuido, w * vec2(1.45, 2.35) + 0.57).r + 0.40 * (texture2D(uRuido, w * vec2(5.1, 7.3) + 0.31).r - 0.5); base = mix(base, base * vec3(0.62, 0.68, 0.54), smoothstep(0.500, 0.512, q1)); base = mix(base, vC * vec3(0.40, 0.31, 0.23), smoothstep(0.590, 0.602, q2)); }  base *= 0.93 + 0.14 * a; }', '  if (tipo > 3.5 && tipo < 4.5 && vNr.z > 0.05 && vR.z > 0.0) { vec4 q = texture2D(uCara, vec2(vR.x / 0.24 + 0.5, (vR.y - 1.53) / 0.26)); base = mix(base, q.rgb * q.rgb, q.a * smoothstep(0.05, 0.3, vNr.z)); }', '  if (tipo > 4.5 && tipo < 5.5 && vNr.z > 0.5) { vec4 q = texture2D(uParche, vec2((vR.x + 0.082) / 0.164 * 0.5, (vR.y - 1.086) / 0.112)); base = mix(base, q.rgb * q.rgb, q.a); }', '  if (tipo > 5.5 && tipo < 6.5 && vR.z > 0.05) { vec4 q = texture2D(uParche, vec2(0.5 + clamp((vR.x + 0.05) / 0.1, 0.0, 1.0) * 0.5, clamp((vR.y - 1.742) / 0.075, 0.0, 1.0))); base = mix(base, q.rgb * q.rgb, q.a * smoothstep(0.05, 0.09, vR.z)); }', '  if (tipo > 7.5 && tipo < 8.5 && abs(vNr.z) > 0.5) { vec2 k = (vR.xy - uCartelA.xy) / uCartelA.zw; if (vNr.z < 0.0) k.x = 1.0 - k.x; vec4 q = texture2D(uCartel, k); base = mix(base, q.rgb * q.rgb, q.a); }', '  if (tipo > 10.5 && tipo < 11.5) ao = 0.92;', '  if (tipo > 6.5 && tipo < 7.5) { gl_FragColor = vec4(niebla(base * uBrillo, vW), 1.0); return; }', '  if (tipo > 9.5 && tipo < 10.5) { float nl = dot(n, uSol), s = sombra(vW, vec3(0.0, 1.0, 0.0)); float tr = pow(max(0.0, dot(-v, uSol)), 3.0); vec3 c = base * ((mix(uRebote, mix(uHoriz, uCielo, 0.7), 0.75)) * ao + uSolC * s * (0.42 + 0.35 * abs(nl) + 0.9 * tr) * mix(ao, 1.0, 0.3) + focos(vW, vec3(0.0, 1.0, 0.0))); gl_FragColor = vec4(niebla(c, vW), 1.0); return; }', '  if (tipo > 11.5) { float nl = dot(n, uSol), s = nl > -0.2 ? sombra(vW, n) : 0.0, vid = tipo > 12.5 ? 1.0 : 0.0; float dif = clamp(nl, 0.0, 1.0) * s, ab = mix(ao, 1.0, 0.18), up = n.y * 0.5 + 0.5; vec3 amb = mix(uRebote, mix(uHoriz, uCielo, up), smoothstep(0.1, 0.75, up)) * ab; vec3 c = base * (amb + uSolC * dif + focos(vW, n)) * mix(1.0, 0.75, vid);', '    vec3 r = reflect(-v, n); float fz = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 4.0), hz = smoothstep(-0.05, 0.10, r.y); vec3 en = mix(uRebote * 0.55, mix(uHoriz * 1.35, uCielo * 1.1, smoothstep(0.05, 0.7, r.y)), hz); float ra = texture2D(uRuido, vec2(atan(r.x, r.z) * 0.55, r.y * 0.4)).r; en *= 0.82 + 0.36 * ra * (1.0 - smoothstep(0.1, 0.5, r.y)); c = mix(c, en, clamp((0.055 + 0.75 * fz) * mix(1.0, 2.2, vid), 0.0, 0.85) * ab);', '    float rs = max(0.0, dot(r, uSol)); c += uSolC * s * (pow(rs, 420.0) * 5.0 + pow(rs, 40.0) * 0.16) + focos(vW, n) * 0.0; for (int i = 0; i < 2; i++) { if (uFoco[i].w <= 0.0) continue; vec3 q = normalize(uFoco[i].xyz - vW); c += uFocoC[i] * pow(max(0.0, dot(r, q)), 180.0) * 0.6; } gl_FragColor = vec4(niebla(c, vW), 1.0); return; }', '  if (tipo > 8.5) { vec3 k = abs(n); vec2 u = k.y > k.x && k.y > k.z ? vW.xz : k.x > k.z ? vW.zy : vW.xy; vec4 a = texture2D(uRuido, u * 0.42), b = texture2D(uRuido, u * 2.1 + 0.3), d = texture2D(uRuido, vec2(vW.x + vW.z, vW.y * 5.0) * 0.35); float lj = smoothstep(14.0, 45.0, length(uOjo - vW)); if (lj > 0.0) { vec2 g = vec2(u.x * 0.87 - u.y * 0.49, u.x * 0.49 + u.y * 0.87); a = mix(a, texture2D(uRuido, g * 0.023), lj); b = mix(b, texture2D(uRuido, g.yx * vec2(0.071, 0.047) + 0.3), lj); d = mix(d, texture2D(uRuido, vec2(vW.x + vW.z, vW.y * 6.0) * 0.019), lj); }', '    n = normalize(n + vec3(a.r - 0.5, (b.g - 0.5) * 0.4, a.g - 0.5) * 0.55 + vec3(b.r - 0.5, 0.0, b.g - 0.5) * 0.6); base *= 0.62 + 0.5 * a.r + 0.34 * b.g; base = mix(base, base * vec3(1.18, 0.94, 0.78), smoothstep(0.45, 0.75, d.r)); base = mix(base, vec3(0.62, 0.40, 0.23), smoothstep(0.62, 0.95, n.y) * smoothstep(0.35, 0.7, a.g) * 0.55); }', '  float nl = dot(n, uSol), s = nl > -0.2 ? sombra(vW, n) : 0.0;', '  float dif = mix(smoothstep(-0.06, 0.62, nl), clamp(nl, 0.0, 1.0), 0.35), luz = dif * s;', '  float ab = mix(ao, 1.0, 0.18), up = n.y * 0.5 + 0.5;', '  vec3 amb = mix(uRebote, mix(uHoriz, uCielo, up), smoothstep(0.1, 0.75, up)) * ab;', '  vec3 c = base * (amb + uSolC * luz + focos(vW, n));',
  // el borde de la sombra en la piel se entibia (la luz entra un poco)
  '  float bor = smoothstep(-0.25, 0.08, nl) * (1.0 - smoothstep(0.08, 0.5, nl)); c += base * uSolC * vec3(0.17, 0.05, 0.025) * bor * piel * (0.4 + 0.6 * s);', '  float fr = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.0); float atras = pow(clamp(dot(-v, uSol) * 0.5 + 0.5, 0.0, 1.0), 2.0);', '  c += (uSolC * atras * 0.55 * smoothstep(-0.5, 0.3, nl) + uHoriz * 0.16) * fr * ab * (0.35 + 0.65 * base);', '  vec3 h = normalize(v + uSol); float nh = max(0.0, dot(n, h)); c += uSolC * s * (bri * pow(nh, 60.0) * 1.1 + piel * (0.05 + 0.5 * uSudor) * pow(nh, 26.0) + tela * 0.02 * pow(nh, 8.0));', '  if (piel > 0.5) c = mix(c, c * vec3(0.55, 0.46, 0.42), smoothstep(0.5, 0.2, ao) * 0.75);', '  c += uHoriz * 0.012 * tela * (0.4 + 0.6 * up);', '  gl_FragColor = vec4(niebla(c, vW), 1.0);', '}'].join('\n');
  var FRAG_LINEA = LUZ + '\nvarying vec3 vW, vN, vC, vR, vNr; varying vec2 vD; uniform vec3 uTinta; void main() { if (vD.x > 13.5 && vD.x < 14.5) discard; gl_FragColor = vec4(niebla(uTinta + vC * 0.012, vW), 1.0); }';
  var FRAG_NADA = 'varying vec3 vW, vN, vC, vR, vNr; varying vec2 vD; void main() { gl_FragColor = vec4(1.0); }';

  /* ---------------- la arena ---------------- */
  var VERT_SUELO = ['attribute vec4 extra; varying vec3 vW, vN; varying vec4 vE; uniform sampler2D uHue; uniform vec4 uHueA; uniform float uHunde;', 'void main() { vec3 p = position; vec2 u = (p.xz - uHueA.xy) / uHueA.z + 0.5; if (uHunde > 0.0 && u.x > 0.0 && u.x < 1.0 && u.y > 0.0 && u.y < 1.0) p.y += texture2D(uHue, u).b * uHunde;', '  vW = p; vN = normal; vE = extra; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }'].join('\n');
  var FRAG_SUELO = LUZ + '\n' + ['varying vec3 vW, vN; varying vec4 vE; uniform sampler2D uRuido, uOndas, uHue; uniform vec4 uHueA; uniform vec3 uArena, uArena2, uRoca, uRoca2; uniform vec2 uViento; uniform float uOnda, uPiedra, uVuela, uT, uLejosK;', 'void main() {', '  vec3 n = normalize(vN), v = uOjo - vW; float dist = length(v); v /= dist; float roca = vE.y;', '  vec2 vi = uViento, pe = vec2(-vi.y, vi.x), q = vec2(dot(vW.xz, vi), dot(vW.xz, pe));', '  vec4 m1 = texture2D(uRuido, vW.xz * 0.021), m2 = texture2D(uRuido, vW.xz * 0.23 + 0.37);', '  { vec2 g2 = vec2(vW.x * 0.83 - vW.z * 0.56, vW.x * 0.56 + vW.z * 0.83); vec4 l1 = texture2D(uRuido, g2 * 0.0043 + 0.19), l2 = texture2D(uRuido, g2 * 0.0131 + 0.61); m1 = mix(m1, clamp(l1 * 0.62 + l2 * 0.38 + (m1 - 0.5) * 0.22, 0.0, 1.0), smoothstep(35.0, 160.0, dist)); m2 = mix(m2, mix(texture2D(uRuido, g2 * 0.047 + 0.4), vec4(0.5), 0.35 + 0.5 * smoothstep(60.0, 260.0, dist)), smoothstep(14.0, 60.0, dist)); }', '  float cae = smoothstep(0.86, 0.80, n.y);',
  // la cara que se derrumba no tiene ondas
  '  vec4 o1 = texture2D(uOndas, q / 3.2 + m1.rg * 0.10, -0.6), o2 = texture2D(uOndas, vec2(q.x * 0.93 - q.y * 0.37, q.x * 0.37 + q.y * 0.93) / 21.0 + 0.3);', '  float am = uOnda * (0.45 + 0.9 * m1.g) * (1.0 - cae) * (1.0 - roca) * vE.z; vec2 g = (o1.xy - 0.5) * 2.0 * am * 1.15 * smoothstep(75.0, 18.0, dist) + (o2.xy - 0.5) * 0.55 * am * smoothstep(120.0, 35.0, dist);', '  vec3 np = n; np.xz += vi * g.x + pe * g.y; np.xz += (m2.rg - 0.5) * (0.22 + 0.5 * roca + uPiedra * 0.35);', '  vec4 hu = vec4(0.0); vec2 uh = (vW.xz - uHueA.xy) / uHueA.z + 0.5; if (uh.x > 0.002 && uh.x < 0.998 && uh.y > 0.002 && uh.y < 0.998) hu = texture2D(uHue, uh);', '  float pisa = clamp(-hu.b * 26.0 + abs(hu.r) * 0.2 + abs(hu.g) * 0.2, 0.0, 1.0); np.xz = mix(np.xz, n.xz + (np.xz - n.xz) * 0.25, pisa); np.xz -= hu.rg * 1.15;', '  np = normalize(np);', '  float nl = dot(np, uSol), s = nl > -0.05 ? sombra(vW, n) * vE.x * smoothstep(-0.03, 0.10, dot(n, uSol)) : 0.0;', '  float grano = (o1.a - 0.5) * smoothstep(14.0, 1.5, dist);', '  vec3 base = mix(uArena, uArena2, clamp(m1.r * 0.75 + (m2.r - 0.5) * 0.45 + (0.5 - o1.b) * 0.22 * am, 0.0, 1.0)); base *= 1.0 + grano * 0.34;', '  base = mix(base, base * vec3(1.08, 0.97, 0.86), cae * 0.5);',
  // roca: capas horizontales y grietas
  '#ifdef ROCA\n  if (roca > 0.01) { float ca = vW.y * 0.55 + m1.r * 1.8 + m2.g * 0.35; float ba = texture2D(uRuido, vec2(ca * 0.16, 0.31)).r; vec3 r = mix(uRoca, uRoca2, smoothstep(0.3, 0.7, ba)); r *= 0.72 + 0.56 * m2.r; float gr = texture2D(uRuido, vec2((vW.x + vW.z) * 0.09, vW.y * 0.02)).a; r *= mix(0.62, 1.0, smoothstep(0.25, 0.5, gr)); base = mix(base, r, smoothstep(0.25, 0.75, roca + (m2.g - 0.5) * 0.5)); }\n#endif', '#ifdef PIEDRA\n  { float pi = texture2D(uRuido, vW.xz * 0.83).g; base = mix(base, base * vec3(0.62, 0.57, 0.55), smoothstep(0.58, 0.8, pi) * uPiedra * 0.6 * smoothstep(40.0, 4.0, dist)); }\n#endif', '  float cav = 1.0 - pisa * 0.12 + min(0.0, hu.b) * 7.0; float ao = clamp(vE.w, 0.0, 1.0) * mix(1.0, 0.8 + 0.25 * o1.b, am) * clamp(cav, 0.45, 1.0);', '  float dif = clamp(nl, 0.0, 1.0); dif = mix(dif, smoothstep(-0.05, 0.75, nl), 0.4);', '  float up = np.y * 0.5 + 0.5; vec3 amb = mix(uHoriz * 0.9, uCielo, up) * ao;', '  vec3 c = base * (amb + uSolC * dif * s + focos(vW, np));', '  float co = max(0.0, dot(-v, uSol)); c += base * uSolC * s * pow(co, 5.0) * pow(1.0 - max(0.0, dot(np, v)), 3.0) * 0.5;',
  // arena a contraluz
  '  vec3 h = normalize(v + uSol); float ch = texture2D(uRuido, vW.xz * 5.3 + v.xy * 0.4).b; c += uSolC * s * smoothstep(0.955, 0.985, ch) * pow(max(0.0, dot(np, h)), 5.0) * smoothstep(9.0, 1.5, dist) * 0.9 * (1.0 - roca);',
  // la arena que vuela al ras
  '#ifdef VUELA\n  { float ve2 = texture2D(uRuido, vec2(q.x * 0.045 - uT * 0.34, q.y * 0.19 + m1.r * 0.3)).a * texture2D(uRuido, vec2(q.x * 0.11 - uT * 0.62, q.y * 0.07)).r; float k = smoothstep(0.22, 0.5, ve2) * uVuela * smoothstep(1.5, 9.0, dist) * (1.0 - roca * 0.6); c = mix(c, mix(uNiebla, uSolC * uArena2 * 0.85, 0.6 * s + 0.1), k * 0.42 * (0.12 + 0.88 * s) * smoothstep(90.0, 25.0, dist)); }\n#endif', '  gl_FragColor = vec4(niebla(c, vW), 1.0);', '}'].join('\n');

  /* ---------------- otros suelos (L.suelo): 'pasto' (ladera, prado) y 'pista' (asfalto pintado: extra.y = cuanto se aleja del
     centro, extra.z = cuanto se avanzo por la pista). uCorre corre los dibujos del suelo: la pista infinita (E.corre) ---------------- */
  var FRAG_PISO = LUZ + '\n' + ['varying vec3 vW, vN; varying vec4 vE; uniform sampler2D uRuido; uniform vec3 uArena, uArena2; uniform float uT, uCorre, uSiega, uEspejo; uniform vec4 uPista, uPista2, uPista3; uniform vec3 uPiano, uPiano2, uAsf, uPlayaC; uniform vec4 uOrilla;',
  // tierra seca con piedritas (siega: -1) y el salar con sus poligonos (siega: -2)
  'vec2 hz(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }', 'vec3 seca(vec2 u, float dist, inout vec3 np) { vec4 m1 = texture2D(uRuido, u * 0.017), m2 = texture2D(uRuido, u * 0.13 + 0.3), f1 = texture2D(uRuido, u * 1.1), f2 = texture2D(uRuido, mat2(0.8, 0.6, -0.6, 0.8) * u * 0.77 + 0.4); float ce = smoothstep(30.0, 3.0, dist); vec3 b = mix(uArena, uArena2, clamp(m1.r * 0.6 + m2.g * 0.4, 0.0, 1.0)); b *= mix(1.0, 0.72 + 0.56 * f1.g, 0.2 + 0.8 * ce); b *= 0.90 + 0.20 * m2.r; float pi = smoothstep(0.58, 0.70, f2.r) * ce; b = mix(b, b * vec3(0.60, 0.58, 0.58), pi * 0.8); b = mix(b, b * 1.35, smoothstep(0.62, 0.72, f2.b) * ce * 0.6); np.xz += (f1.rg - 0.5) * 0.45 * (0.1 + 0.9 * ce) + (f2.rg - 0.5) * 0.5 * ce;', '  if (uSiega < -1.5) { vec2 p = u / 1.9 + (texture2D(uRuido, u * 0.09).rg - 0.5) * 0.9, g = floor(p), f = fract(p); float d1 = 9.0, d2 = 9.0; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 c = vec2(float(i), float(j)), q = c + 0.15 + 0.7 * hz(g + c) - f; float l = dot(q, q); if (l < d1) { d2 = d1; d1 = l; } else if (l < d2) d2 = l; } float bo = sqrt(d2) - sqrt(d1), k = smoothstep(0.17, 0.03, bo + (f1.r - 0.5) * 0.07) * smoothstep(90.0, 18.0, dist); b = mix(uArena, uArena2, clamp(m1.r * 0.5 + m2.g * 0.5, 0.0, 1.0)) * (0.90 + 0.18 * f1.g * (0.2 + 0.8 * ce)); b = mix(b * 0.94, vec3(0.95, 0.94, 0.92), k * 0.75); b *= 1.0 - 0.22 * smoothstep(0.17, 0.26, bo) * smoothstep(0.38, 0.26, bo) * smoothstep(60.0, 8.0, dist); np.xz += (f2.rg - 0.5) * 0.35 * ce + (f1.rg - 0.5) * 0.8 * k * ce; } return b; }', 'vec3 hierba(vec2 u, float dist, inout vec3 np) { if (uSiega < -0.5) return seca(u, dist, np); vec4 m1 = texture2D(uRuido, u * 0.017), m2 = texture2D(uRuido, u * 0.19 + 0.3); u += (m2.gb - 0.5) * 0.45 + (texture2D(uRuido, u.yx * 0.61 + 0.13).rg - 0.5) * 0.42; vec4 f1 = texture2D(uRuido, u * vec2(1.9, 0.75)), f2 = texture2D(uRuido, u * vec2(4.7, 2.1) + 0.4); vec2 ur = vec2(u.x * 0.80 - u.y * 0.60, u.x * 0.60 + u.y * 0.80); f1 = clamp((mix(f1, texture2D(uRuido, ur * vec2(1.31, 0.57) + 0.7), clamp(0.5 + (m2.b - 0.5) * 2.2, 0.0, 1.0)) - 0.5) * 1.15 + 0.5, 0.0, 1.0); f2 = mix(f2, texture2D(uRuido, ur * vec2(3.3, 1.7) + 0.1), clamp(0.5 + (m2.r - 0.5) * 2.2, 0.0, 1.0)); float ce = smoothstep(26.0, 3.0, dist);', '  vec3 b = mix(uArena, uArena2, clamp(m1.r * 0.55 + m2.r * 0.45, 0.0, 1.0)); float lejo = smoothstep(70.0, 190.0, dist); if (uSiega > 0.0) { float w = fract(u.y / (uSiega * 2.0)), dentro = smoothstep(7.3, 7.0, abs(u.x)); float fa = max(0.012, fwidth(u.y) / (uSiega * 2.0)), k = mix(smoothstep(0.0, fa, w) * (1.0 - smoothstep(0.5, 0.5 + fa, w)), 0.5, smoothstep(0.12, 0.45, fa)); b *= mix(0.80, 0.88 + 0.22 * k, dentro); lejo *= 1.0 - dentro; } if (lejo > 0.0) { vec4 g1 = texture2D(uRuido, u * 0.0021 + 0.13), g2 = texture2D(uRuido, u * 0.0127 + 0.4); float bq = smoothstep(0.50, 0.56, g1.r + (g2.r - 0.5) * 0.35); b = mix(b, mix(b * vec3(0.92, 1.0, 0.86), vec3(0.021, 0.058, 0.026) * (0.7 + 0.9 * g2.g), bq), lejo); b = mix(b, b * vec3(1.5, 1.22, 0.62), lejo * (1.0 - bq) * smoothstep(0.52, 0.56, g1.g)); }', '  b *= mix(1.0, 0.62 + 0.76 * f1.g, 0.10 + 0.90 * ce); b *= mix(1.0, 0.80 + 0.40 * texture2D(uRuido, u * 0.083 + 0.7).g, 1.0 - ce); b *= mix(1.0, 0.7 + 0.6 * f2.r, ce); b = mix(b, b * vec3(1.35, 1.12, 0.55), smoothstep(0.62, 0.9, m2.g) * 0.35); vec2 dn = (f1.rg - 0.5) * 0.9 * (0.08 + 0.92 * ce) + (f2.rg - 0.5) * 0.8 * ce; if (uOrilla.w > 0.5) { float yy = vW.y + ((m1.g - 0.5) * 0.7 + (m2.r - 0.5) * 0.45) * uOrilla.z, k = smoothstep(uOrilla.x + 0.22 * uOrilla.z, uOrilla.x - 0.10 * uOrilla.z, yy); vec3 ar = uPlayaC * (0.86 + 0.16 * m2.g + 0.12 * f2.g * ce) * mix(1.0, 0.52, smoothstep(uOrilla.y + 0.25 * uOrilla.z, uOrilla.y - 0.05 * uOrilla.z, vW.y + (m2.g - 0.5) * 0.25 * uOrilla.z)); b = mix(b, ar, k); dn *= mix(1.0, 0.16, k); } np.xz += dn; return b; }', 'void main() {', '  vec3 n = normalize(vN), v = uOjo - vW; float dist = length(v); v /= dist; vec3 np = n; float bri = 0.0, esp = 0.0, mate = 1.0, espejo = 0.0; vec3 base;', '#ifdef PASTO\n  base = hierba(vec2(vW.x, vW.z + uCorre), dist, np); mate = 0.0;\n#endif', '#ifdef PISTA', '  float d = vE.y, ad = abs(d), s = vE.z + uCorre, med = uPista.x, an = uPista.y, aa = max(fwidth(d), 0.003), as = max(fwidth(vE.z), 0.003); vec2 u = vec2(d, s);', '  vec4 a1 = texture2D(uRuido, u * 0.031), a2 = texture2D(uRuido, u * 0.37 + 0.2), a3 = texture2D(uRuido, u * 2.9); vec4 ve = texture2D(uRuido, vec2(d * 0.34, s * 0.006 + 0.1));', '  vec3 asf = uAsf * (0.80 + 0.26 * a1.r + 0.20 * a2.g) * mix(1.0, 0.82 + 0.36 * a3.b, smoothstep(12.0, 1.0, dist)); float go = exp(-pow((d - uPista2.x) / 1.25, 2.0)) + 0.55 * exp(-pow((d - uPista2.y) / 0.9, 2.0)); asf *= 1.0 - clamp(go, 0.0, 1.0) * (0.24 + 0.34 * smoothstep(0.25, 0.75, ve.r)); esp = 0.35 + 0.65 * a2.r;', '  float lin = smoothstep(aa, -aa, abs(ad - (med - 0.14)) - 0.065) * (0.86 + 0.2 * a2.g); base = mix(asf, vec3(0.80, 0.79, 0.75), lin); np.xz += (a3.rg - 0.5) * 0.22 * smoothstep(9.0, 1.0, dist);',
  // la raya de meta (a cuadros) y los cajones de la largada
  '  if (uPista3.x > -9e4) { float q = s - uPista3.x; if (abs(q) < 0.95 && ad < med - 0.2) { vec2 k = floor(vec2(d + 40.0, q + 0.95) / 0.38); base = mix(base, mix(vec3(0.03), vec3(0.82), mod(k.x + k.y, 2.0)), smoothstep(0.95, 0.95 - as, abs(q)) * (0.86 + 0.2 * a2.g)); } }', '  if (uPista3.z > 0.0) { float q = (uPista3.y - s) / 8.0, i = floor(q), l = (q - i) * 8.0; if (i >= 0.0 && i < uPista3.z) { float x = d - (mod(i, 2.0) < 0.5 ? 1.0 : -1.0) * uPista3.w; float g = max(smoothstep(as, -as, abs(l - 0.10) - 0.075) * step(abs(x), 1.32), smoothstep(aa, -aa, abs(abs(x) - 1.26) - 0.055) * step(l, 1.5)); base = mix(base, vec3(0.80, 0.79, 0.75), g * (0.8 + 0.25 * a2.g)); } }',
  // el piano: rojo y blanco, con su lomo
  '  float lado = d > 0.0 ? uPista.z : uPista.w, bo = ad - med; if (bo > -aa) { vec3 f; if (lado > 0.5 && bo < an) { float w = fract(s / 2.2); float r = smoothstep(0.0, as / 2.2 + 0.002, w) * (1.0 - smoothstep(0.5, 0.5 + as / 2.2 + 0.002, w)); f = mix(uPiano2, uPiano, r) * (0.80 + 0.3 * a2.g) * (1.0 - 0.35 * smoothstep(0.35, 0.8, ve.g)); np.x += sign(d) * (0.35 - bo / an) * -0.28; esp = 0.55; } else if (uPista2.z > 0.5) { f = uAsf * 1.35 * (0.8 + 0.4 * a1.g + 0.12 * a3.b); if (uPista2.w > 0.5) f = mix(f, vec3(0.05, 0.22, 0.30), step(an + 0.2, bo) * step(bo, uPista2.w)); esp = 0.3; } else { vec3 q = n; f = hierba(u, dist, q); np = mix(np, q, 1.0); mate = 0.0; esp = 0.0; } base = mix(base, f, smoothstep(-aa, aa, bo)); }',
  // el espejismo: lejos y al ras, el asfalto caliente refleja el cielo
  '  espejo = uEspejo * smoothstep(0.034, 0.016, v.y + 0.010 * (texture2D(uRuido, vec2(d * 0.05, s * 0.02 - uT * 0.05)).r - 0.5)) * smoothstep(28.0, 46.0, dist) * smoothstep(0.35, 0.6, texture2D(uRuido, vec2(s * 0.011, uT * 0.03)).g + 0.22);', '#endif', '  np = normalize(np); float nl = dot(np, uSol), so = nl > -0.15 ? sombra(vW, n) * vE.x : 0.0; float dif = clamp(nl, 0.0, 1.0); dif = mix(mix(dif, smoothstep(-0.35, 0.8, nl) * 0.9, 1.0 - mate), dif, mate);', '  float up = np.y * 0.5 + 0.5, ao = clamp(vE.w, 0.0, 1.0); vec3 amb = mix(uHoriz * 0.9, uCielo, up) * ao; vec3 c = base * (amb + uSolC * dif * so + focos(vW, np));', '  float co = pow(max(0.0, dot(-v, uSol)), 4.0); c += base * uSolC * so * co * (1.0 - mate) * 0.9 * (1.0 - max(0.0, dot(np, v)));', '  if (esp > 0.0) { vec3 r = reflect(-v, normalize(mix(n, np, 0.35))); float fz = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 5.0); c = mix(c, mix(uHoriz * 1.1, uCielo, smoothstep(0.0, 0.5, r.y)), clamp(fz * esp * 0.62 + uPista3.w * 0.0, 0.0, 0.7)); c += uSolC * so * esp * pow(max(0.0, dot(r, uSol)), 14.0) * 0.10; }', '  if (espejo > 0.0) c = mix(c, uHoriz * 1.35 + uCielo * 0.25, espejo * 0.85);', '  gl_FragColor = vec4(niebla(c, vW), 1.0);', '}'].join('\n');

  /* ---------------- el mar (L.mar: { y, playa(x, z) 0..1, olas, color, color2, abajo, centro, largo, ancho, paso }): olas que se mueven; CINE.ola(x, z, t) da la misma altura para lo que flota ---------------- */
  // cada ola: direccion x, z, largo, alto, velocidad propia
  var OLAS = [[0.86, 0.51, 17.0, 0.21, 0.31], [0.98, -0.2, 9.4, 0.12, 0.9], [0.55, 0.83, 5.3, 0.062, 1.7], [-0.24, 0.97, 3.1, 0.03, 2.4], [0.92, 0.39, 1.9, 0.016, 0.2]];
  function ola(x, z, t, k) {
    var y = 0;
    OLAS.forEach(function (o) {
      var w = 2 * Math.PI / o[2],
        c = Math.sqrt(9.8 * w),
        f = (o[0] * x + o[1] * z) * w - c * t + o[4];
      var q = Math.sin(f);
      y += o[3] * (q + 0.22 * (q * q - 0.5) * 2);
    });
    return y * (k == null ? 1 : k);
  }
  var GLSL_OLA = 'uniform float uT, uMar; float ola(vec2 p) { float y = 0.0, f, q; ' + OLAS.map(function (o) {
    var w = 2 * Math.PI / o[2],
      c = Math.sqrt(9.8 * w);
    return 'f = dot(p, vec2(' + (o[0] * w).toFixed(6) + ', ' + (o[1] * w).toFixed(6) + ')) - ' + c.toFixed(6) + ' * uT + ' + o[4].toFixed(4) + '; q = sin(f); y += ' + o[3].toFixed(4) + ' * (q + 0.44 * (q * q - 0.5)); ';
  }).join('') + 'return y * uMar; }';
  var VERT_MAR = 'attribute vec4 extra; varying vec3 vW, vN; varying vec4 vE; ' + GLSL_OLA + ' void main() { vec3 p = position; p.y += ola(p.xz) * (1.0 - clamp(extra.y, 0.0, 1.0)); vW = p; vN = normal; vE = extra; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }';
  var FRAG_MAR = LUZ + '\n' + ['varying vec3 vW, vN; varying vec4 vE; uniform sampler2D uRuido; uniform vec3 uAgua, uAgua2;  uniform vec4 uEstela;', GLSL_OLA, 'void main() { vec3 v = uOjo - vW; float dist = length(v); v /= dist; vec2 p = vW.xz; float e = 0.05 + dist * 0.004; float h0 = ola(p); vec3 n = vec3(h0 - ola(p + vec2(e, 0.0)), e, h0 - ola(p + vec2(0.0, e))); n = normalize(n);', '  float ce = smoothstep(90.0, 4.0, dist); vec4 r1 = texture2D(uRuido, p * 0.11 + vec2(uT * 0.021, uT * 0.013)), r2 = texture2D(uRuido, p * 0.31 - vec2(uT * 0.030, -uT * 0.022)), r3 = texture2D(uRuido, p * 0.93 + vec2(uT * 0.05, uT * 0.06)); vec3 np = n; np.xz += ((r1.rg - 0.5) * 0.55 + (r2.rg - 0.5) * 0.42 + (r3.rg - 0.5) * 0.24 * ce) * mix(0.42, 1.0, ce) * clamp(uMar * 5.0, 0.22, 1.0); np = normalize(np);', '#ifdef ABAJO',
  // la superficie vista desde el fondo: un techo de luz con el disco del sol
  '  vec3 up = -v; float cr = clamp(up.y, 0.0, 1.0); vec2 pr = vec2(p.x * 0.8 - p.y * 0.6, p.x * 0.6 + p.y * 0.8); vec4 q1 = texture2D(uRuido, pr * 0.62 + uT * vec2(0.05, 0.03)), q2 = texture2D(uRuido, p * 0.80 - uT * vec2(0.06, 0.04)), q3 = texture2D(uRuido, pr * 1.3 + uT * 0.09); vec2 on = (np.xz * 1.4 + (q2.rg - 0.5) * 0.5 + (q3.rg - 0.5) * 0.22);',
  // dentro del cono se ve el cielo; afuera la superficie es un espejo del azul del fondo
  '  float ven = smoothstep(0.60, 0.80, cr + dot(on, normalize(up.xz + 0.001)) * 0.34); vec3 rf = normalize(vec3(up.x * 1.33 + on.x * 0.75, max(0.15, up.y), up.z * 1.33 + on.y * 0.75)); float so2 = max(0.0, dot(rf, uSol)); float red = pow(clamp(1.0 - abs(q1.r - q2.g) * 3.4, 0.0, 1.0), 4.0) * smoothstep(16.0, 5.0, dist);', '  vec3 c2 = mix(uAgua * (0.55 + 0.7 * q2.r), uAgua2 * (0.75 + 0.5 * q1.g) + uCielo * 0.30, ven) + uSolC * (pow(so2, 60.0) * 2.4 + pow(so2, 9.0) * 0.45) * (0.4 + 0.6 * ven) + uSolC * red * (0.05 + 0.16 * ven); float d2 = 1.0 - exp(-dist * uDens); gl_FragColor = vec4(mix(c2, uNiebla, clamp(d2, 0.0, 1.0)) + (uRayos > 0.0 ? uNieblaSol * uRayos * rayos(vW) : vec3(0.0)), 1.0); return;', '#endif', '  float nv = max(0.0, dot(np, v)), fr = 0.03 + 0.97 * pow(1.0 - nv, 5.0); vec3 r = reflect(-v, np); r.y = abs(r.y); vec3 ci = mix(uHoriz * 1.35, uCielo * 1.15, smoothstep(0.02, 0.55, r.y));', '  float playa = clamp(vE.y, 0.0, 1.0), so = sombra(vW + vec3(0.0, 0.02, 0.0), vec3(0.0, 1.0, 0.0)); float al = clamp(h0 * 1.9 / max(uMar, 0.05) + 0.42, 0.0, 1.0); vec3 ag = mix(uAgua, uAgua2, clamp(al * 0.55 + playa * 0.9 + (r1.b - 0.5) * 0.1, 0.0, 1.0)); ag *= 0.55 * uCielo + 0.35 * uHoriz + uSolC * (0.22 + 0.55 * pow(max(0.0, dot(-v, uSol)), 3.0) * al) * mix(0.55, 1.0, so);', '  vec3 c = mix(ag, ci, clamp(fr, 0.0, 0.92)); float g = pow(max(0.0, dot(r, uSol)), 90.0); c += uSolC * so * g * 2.6 * (0.35 + 0.65 * ce) + uSolC * so * pow(max(0.0, dot(r, uSol)), 12.0) * 0.12;',
  // espuma: en las crestas, en la orilla y en la estela del nadador (uEstela: x, z, largo, fuerza; va hacia -z)
  '  vec2 pg = vec2(p.x * 0.83 - p.y * 0.56, p.x * 0.56 + p.y * 0.83); vec4 r4 = texture2D(uRuido, pg * 0.043 + vec2(uT * 0.006, 0.0)), r5 = texture2D(uRuido, pg * 0.171 - vec2(0.0, uT * 0.014)); float ru = r4.g * 0.5 + r5.r * 0.35 + r3.g * 0.25 * ce;', '  float es = smoothstep(0.62, 0.9, al + (r2.r - 0.5) * 0.7) * smoothstep(0.52, 0.72, r1.g) * 0.55 * uMar * smoothstep(0.42, 0.62, r4.b + 0.1);',
  // la orilla: lineas de espuma que entran, se deshacen, y el borde mojado que sube y baja
  '  if (playa > 0.02) { float o1 = fract(playa * 1.9 - uT * 0.13 + (r4.r - 0.5) * 0.9 + (r5.g - 0.5) * 0.22); float li = smoothstep(0.0, 0.05, o1) * smoothstep(0.42, 0.04, o1) * smoothstep(0.10, 0.45, playa); es += li * smoothstep(0.40, 0.62, ru + 0.22 * (1.0 - o1)) * 0.95; es += smoothstep(0.86, 0.97, playa + 0.05 * sin(uT * 0.9 + r4.g * 9.0)) * smoothstep(0.34, 0.6, ru + 0.1); }', '  if (uEstela.w > 0.0) { vec2 q = p - uEstela.xy; float b = -q.y / uEstela.z; if (b > -0.12 && b < 1.0) { float an = 0.26 + 0.70 * max(0.0, b); float k = smoothstep(an, an * 0.20, abs(q.x)) * smoothstep(-0.12, 0.05, b) * smoothstep(1.0, 0.15, b); vec4 r6 = texture2D(uRuido, pg * 2.3 + vec2(0.3, uT * 0.07)), r7 = texture2D(uRuido, p * 5.1 - vec2(uT * 0.05, 0.0)); float nn = clamp((r3.r * 0.22 + r6.g * 0.42 + r7.r * 0.36 - 0.34) / 0.32, 0.0, 1.0); es += uEstela.w * smoothstep(1.0 - k * 0.95, 1.55 - k * 0.95, nn) * 0.95; } }', '  es = clamp(es, 0.0, 1.0); c = mix(c, vec3(0.93, 0.96, 0.97) * (uHoriz * 0.55 + uCielo * 0.4 + uSolC * 0.62 * so), es * 0.9);', '  gl_FragColor = vec4(niebla(c, vW), mix(clamp(0.70 + fr * 0.6 + es + dist * 0.004, 0.0, 1.0), 1.0, smoothstep(14.0, 30.0, dist)) * smoothstep(1.0, 0.90, playa));', '}'].join('\n');

  /* ---------------- el cielo ---------------- */
  var VERT_PANT = 'varying vec2 vU; void main() { vU = position.xy; gl_Position = vec4(position.xy, 0.99999, 1.0); }';
  var FRAG_CIELO = ['varying vec2 vU; uniform mat4 uInv; uniform vec3 uOjo, uSol, uAlto, uMedio, uBajo, uSolD, uHalo, uNubeC; uniform float uNubes, uEstrellas, uDisco, uTC, uLuna; uniform sampler2D uRuido;', 'uniform vec3 uNiebla, uNieblaSol; uniform vec4 uCaus; uniform float uRayos;', 'float rayos(vec3 w) { vec3 d = w - uOjo; float r = length(d), l = min(r, 15.0), h = fract(sin(dot(floor(gl_FragCoord.xy) + fract(uOjo.xy * 977.0) * 61.0, vec2(12.9898, 78.233))) * 43758.5453), s = 0.0, t = uCaus.w; d /= max(r, 1e-4); for (int i = 0; i < 5; i++) { vec3 p = uOjo + d * l * (float(i) + h) / 5.0; if (p.y > uCaus.z) continue; vec2 q = p.xz - uSol.xz / max(uSol.y, 0.3) * (p.y - uCaus.z); float a = sin(q.x * 1.25 + t * 0.33 + 1.7 * sin(q.y * 0.80 + t * 0.21)) * sin(q.y * 1.05 - t * 0.26 + 1.5 * sin(q.x * 0.62 - t * 0.17)); s += smoothstep(0.28, 0.92, a) * exp((p.y - uCaus.z) * 0.13); } return s * 0.2 * (1.0 - exp(-l * 0.16)); }', 'void main() { vec4 p = uInv * vec4(vU, 1.0, 1.0); vec3 d = normalize(p.xyz / p.w - uOjo); float y = d.y;', '  vec3 c = mix(uBajo, uMedio, smoothstep(-0.02, 0.2, y)); c = mix(c, uAlto, smoothstep(0.12, 0.75, y));', '  float s = max(0.0, dot(d, uSol)); c += uHalo * (pow(s, 5.0) * 0.28 + pow(s, 24.0) * 0.45 + pow(s, 180.0) * 0.8);',
  // bajo el agua no hay cielo: entre el fondo y la superficie se ve la misma agua, con sus rayos (sin esto quedaba una franja dura)
  '  if (uRayos > 0.0) { gl_FragColor = vec4(mix(uNiebla, uNieblaSol, pow(s, 6.0)) + uNieblaSol * uRayos * rayos(uOjo + d * 15.0), 1.0); return; }', '  if (uNubes > 0.0 && y > 0.01) { vec2 q = d.xz / (y + 0.13); vec4 a = texture2D(uRuido, q * vec2(0.10, 0.035) + vec2(uTC * 0.0012, 0.2)), b = texture2D(uRuido, q * vec2(0.37, 0.09) + a.rg * 0.12 + vec2(uTC * 0.002, 0.0)); float k = smoothstep(0.44, 0.86, a.r * 0.62 + b.a * 0.22 + b.g * 0.26) * uNubes * smoothstep(0.02, 0.22, y); c = mix(c, uNubeC + uHalo * pow(s, 4.0) * 0.6, k); }', '  if (uEstrellas > 0.0) { vec3 g = d * 210.0, f = floor(g); float h = fract(sin(dot(f, vec3(12.9898, 78.233, 37.719))) * 43758.5453); vec3 e = fract(g) - 0.5; float br = step(0.9935, h) * smoothstep(0.34, 0.0, length(e)); float ti = 0.7 + 0.3 * sin(uTC * (2.0 + h * 7.0) + h * 600.0); float vl = texture2D(uRuido, vec2(d.x * 0.7 + d.y * 0.4, d.z * 0.5)).r; float via = exp(-pow((d.x * 0.62 + d.y * 0.35 - d.z * 0.42) * 3.4, 2.0)); c += uEstrellas * smoothstep(0.02, 0.3, y) * (br * ti * (2.2 + 5.0 * fract(h * 97.0)) * vec3(0.95, 0.97, 1.05) + via * vl * vec3(0.05, 0.055, 0.08)); }', '  float di = smoothstep(uDisco, uDisco + 0.00012 + (1.0 - uDisco) * 0.08, s); if (uLuna > 0.0) { vec4 m = texture2D(uRuido, d.xy * 5.0); c = mix(c, uSolD * (0.75 + 0.4 * m.r), di); } else c += uSolD * di;', '  gl_FragColor = vec4(c, 1.0); }'].join('\n');

  /* ---------------- polvo, granos, papelitos, chispas ---------------- */
  var VERT_POLVO = ['attribute vec4 lugar; attribute vec4 forma; attribute vec4 tono; varying vec2 vU; varying vec4 vC; varying float vK, vS, vH; varying vec3 vW; uniform vec3 uDer, uArr;', 'void main() { float a = forma.x, c = cos(a), s = sin(a); vec2 p = position.xy * vec2(lugar.w * forma.y, lugar.w); vec2 r = vec2(p.x * c - p.y * s, p.x * s + p.y * c); vec3 w = lugar.xyz + uDer * r.x + uArr * r.y; vU = position.xy; vC = tono; vK = forma.z; vS = forma.w; vW = w; vH = r.y * uArr.y / lugar.w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }'].join('\n');
  var FRAG_POLVO = LUZ + '\n' + ['varying vec2 vU; varying vec4 vC; varying float vK, vS, vH; varying vec3 vW; uniform sampler2D uRuido;', 'void main() { float r = length(vU), a = vC.a; vec3 b = vC.rgb;', '  if (vK < 0.5) { vec4 q = texture2D(uRuido, vU * 0.21 + vS); float e = smoothstep(0.98, 0.0, r + (q.r - 0.42) * 1.25); a *= e * e * smoothstep(0.18, 0.72, q.g + 0.18 * (1.0 - r)); a *= smoothstep(-0.62, 0.05, vH); a *= smoothstep(0.08, 0.55, length(vW - uOjo)); if (a < 0.003) discard; float co = pow(max(0.0, dot(normalize(vW - uOjo), uSol)), 4.0); float lado = 0.55 + 0.45 * dot(normalize(vec3(vU, 0.6)), normalize((viewMatrix * vec4(uSol, 0.0)).xyz)); b *= uHoriz * 0.6 + uCielo * 0.4 + uSolC * (0.42 * lado + 0.9 * co) + focos(vW, normalize(uOjo - vW)); }', '  else if (vK < 1.5) { if (r > 1.0) discard; b *= uHoriz * 0.6 + uSolC * (0.62 + 0.4 * vU.y) + focos(vW, vec3(0.0, 1.0, 0.0)); a *= smoothstep(1.0, 0.7, r); }', '  else if (vK < 2.5) { b *= uHoriz * 0.8 + uSolC * 0.6; }',
  // papelito
  '  else if (vK > 4.5) { float hs = vU.x * 0.5 + 0.5, hw = mix(vS, 1.0, hs), hq = abs(vU.y) / hw; if (hq > 1.0) discard; float hn = texture2D(uRuido, vW.xz * 0.045 + vec2(vW.y * 0.03, 0.0)).r; a *= pow(1.0 - hq * hq, 1.6) * pow(1.0 - hs, 1.25) * smoothstep(0.0, 0.05, hs) * (0.55 + 0.9 * hn); gl_FragColor = vec4(b * a, 0.0); return; }',
  // haz de luz: de la lampara hacia la punta (C.haz)
  '  else if (vK > 3.5) { if (r > 1.0) discard; float hl = smoothstep(0.34, 0.06, length(vU - vec2(-0.34, 0.40))), h2 = 0.5 * smoothstep(0.22, 0.05, length(vU - vec2(0.38, -0.44))); a *= smoothstep(0.02, 0.12, length(vW - uOjo) - 0.45) * smoothstep(1.0, 0.90, r) * (0.16 + 0.84 * pow(r, 3.2)); a = max(a, vC.a * max(hl, h2)); b *= uHoriz * 0.75 + uSolC * (0.42 + 0.30 * vU.y + 0.8 * hl); }',
  // burbuja: el borde claro, el centro transparente y dos brillos
  '  else { a *= smoothstep(1.0, 0.0, r); gl_FragColor = vec4(b * a, 0.0); return; }',
  // chispa / resplandor (suma)
  '  b = niebla(b, vW); gl_FragColor = vec4(b * a, a); }'].join('\n');

  /* ---------------- huellas (una lamina vista desde arriba) ---------------- */
  var VERT_HUELLA = 'attribute vec4 lugar; attribute vec4 forma; varying vec2 vU; varying float vA, vK, vL; varying vec2 vG; uniform vec4 uHueA; void main() { float c = cos(lugar.z), s = sin(lugar.z); vec2 p = position.xy * vec2(0.095, 0.2); vec2 r = vec2(p.x * c + p.y * s, -p.x * s + p.y * c); vU = p; vA = lugar.w; vK = forma.x; vL = forma.y; vG = vec2(c, s); vec2 q = (lugar.xy + r - uHueA.xy) / uHueA.z * 2.0; gl_Position = vec4(q, 0.0, 1.0); }';
  var FRAG_HUELLA = ['varying vec2 vU; varying float vA, vK, vL; varying vec2 vG;', 'float suela(vec2 p) { p.x *= vL; float u = clamp((p.y + 0.135) / 0.27, 0.0, 1.0); float w = 0.035 + 0.0135 * sin(min(1.0, u * 1.08) * 2.98) * (0.5 + u * 0.75); float cx = 0.006 * sin(u * 3.14159); vec2 q = vec2(abs(p.x - cx) - w, abs(p.y) - 0.135 + 0.03); float d = length(max(vec2(q.x + 0.03, q.y), 0.0)) + min(max(q.x + 0.03, q.y), 0.0) - 0.03; return d; }', 'float alto(vec2 p) { float d = suela(p); float h = -0.026 * smoothstep(0.007, -0.012, d) + 0.0095 * exp(-pow((d - 0.014) / 0.012, 2.0)) * (0.7 + 0.5 * smoothstep(0.05, -0.14, p.y)); float t = smoothstep(-0.004, -0.012, d); h += t * 0.0042 * smoothstep(-0.2, 0.5, sin((p.y + abs(p.x) * 0.8) * 300.0)); h -= t * 0.007 * smoothstep(0.03, 0.12, p.y); return h; }', 'void main() { float e = 0.0035, a = alto(vU), b = alto(vU + vec2(e, 0.0)), c = alto(vU + vec2(0.0, e)); vec2 g = vec2(b - a, c - a) / e; g = vec2(g.x * vG.x + g.y * vG.y, -g.x * vG.y + g.y * vG.x); gl_FragColor = vec4(g * vA, a * vA, 1.0); }'].join('\n');

  /* ---------------- acumular y revelar ---------------- */
  var VERT_2D = 'varying vec2 vU; void main() { vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  var FRAG_COPIA = 'varying vec2 vU; uniform sampler2D uA; uniform float uK; uniform vec4 uTrozo; void main() { vec3 c = min(texture2D(uA, vU * uTrozo.xy + uTrozo.zw).rgb, vec3(24.0)); gl_FragColor = vec4(c * uK, uK); }';
  var FRAG_BAJA = 'varying vec2 vU; uniform sampler2D uA; uniform vec2 uP; uniform float uU; void main() { vec3 c = vec3(0.0); c += texture2D(uA, vU + uP * vec2(-1.0, -1.0)).rgb; c += texture2D(uA, vU + uP * vec2(1.0, -1.0)).rgb; c += texture2D(uA, vU + uP * vec2(-1.0, 1.0)).rgb; c += texture2D(uA, vU + uP * vec2(1.0, 1.0)).rgb; c *= 0.25; float l = max(c.r, max(c.g, c.b)); c *= smoothstep(uU, uU + 0.9, l); gl_FragColor = vec4(min(c, vec3(9.0)), 1.0); }';
  var FRAG_BORRA = 'varying vec2 vU; uniform sampler2D uA; uniform vec2 uP; void main() { vec3 c = texture2D(uA, vU).rgb * 0.1964; c += (texture2D(uA, vU + uP * 1.411).rgb + texture2D(uA, vU - uP * 1.411).rgb) * 0.2969; c += (texture2D(uA, vU + uP * 3.294).rgb + texture2D(uA, vU - uP * 3.294).rgb) * 0.0945; c += (texture2D(uA, vU + uP * 5.18).rgb + texture2D(uA, vU - uP * 5.18).rgb) * 0.0104; gl_FragColor = vec4(c, 1.0); }';
  var FRAG_REVELA = ['varying vec2 vU; uniform sampler2D uA, uB1, uB2, uRuido; uniform float uExp, uBri, uVin, uSat, uGrano, uT, uCalor, uCalorY, uContr, uFundido, uNitido; uniform vec3 uSombraT, uLuzT;', 'vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }', 'void main() { vec2 u = vU; if (uCalor > 0.0) { float k = uCalor * exp(-pow((u.y - uCalorY) * 7.0, 2.0)); vec2 q = texture2D(uRuido, vec2(u.x * 0.55, u.y * 1.5 - uT * 0.085)).rg - 0.5; u += q * vec2(0.011, 0.006) * k; }', '  vec3 c = texture2D(uA, u).rgb; if (uNitido > 0.0) { vec2 e = vec2(1.0 / 1080.0, 1.0 / 1920.0); vec3 n1 = texture2D(uA, u + vec2(e.x, 0.0)).rgb, n2 = texture2D(uA, u - vec2(e.x, 0.0)).rgb, n3 = texture2D(uA, u + vec2(0.0, e.y)).rgb, n4 = texture2D(uA, u - vec2(0.0, e.y)).rgb, lo = min(min(min(n1, n2), min(n3, n4)), c), hi = max(max(max(n1, n2), max(n3, n4)), c); c = clamp(c + (c - 0.25 * (n1 + n2 + n3 + n4)) * uNitido, lo * 0.94, hi * 1.06); } c += texture2D(uB1, u).rgb * uBri * 0.55 + texture2D(uB2, u).rgb * uBri * 0.75; c *= uExp;', '  vec2 d = (vU - 0.5) * vec2(0.72, 1.0); c *= mix(1.0, smoothstep(0.86, 0.22, length(d)), uVin);', '  c = aces(c * 0.72); float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, uSat); c = mix(c * (1.0 + uSombraT * (1.0 - l) * (1.0 - l)), c * (1.0 + uLuzT * l), 0.5) ; c = mix(c, c * c * (3.0 - 2.0 * c), uContr);', '  c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)); float g = texture2D(uRuido, vU * vec2(2.11, 3.75) + vec2(fract(uT * 7.13), fract(uT * 3.77))).b - 0.5; c += g * uGrano; gl_FragColor = vec4(c * uFundido, 1.0); }'].join('\n');

  /* ============================================================
     PREPARAR (una vez)
     ============================================================ */
  function preparar() {
    if (G) return G;
    var T = global.THREE,
      cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    cv.style.cssText = 'display:block;width:100%;height:100%';
    var r = new T.WebGLRenderer({
      canvas: cv,
      antialias: false,
      alpha: false,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
      depth: false,
      stencil: false
    });
    r.setPixelRatio(1);
    r.setSize(W, H, false);
    r.autoClear = false;
    r.outputEncoding = T.LinearEncoding;
    r.toneMapping = T.NoToneMapping;
    var rt = function (w, h, tipo, prof, filtro) {
      return new T.WebGLRenderTarget(w, h, {
        type: tipo,
        format: T.RGBAFormat,
        minFilter: filtro || T.LinearFilter,
        magFilter: filtro || T.LinearFilter,
        depthBuffer: !!prof,
        stencilBuffer: false,
        generateMipmaps: false
      });
    };
    G = {
      T: T,
      r: r,
      cv: cv,
      escena: new T.Scene(),
      sombra: new T.Scene(),
      plano: new T.Scene(),
      orto: new T.OrthographicCamera(-1, 1, 1, -1, 0, 1),
      cam: new T.PerspectiveCamera(40, W / H, 0.05, 6000)
    };
    G.escena.matrixAutoUpdate = G.sombra.matrixAutoUpdate = false;
    G.cam.matrixAutoUpdate = false;
    G.hdr = rt(W, H, T.HalfFloatType, true);
    G.hdr.depthTexture = new T.DepthTexture(W, H, T.UnsignedIntType); // 24 bits: con los 16 de fabrica lo lejano parpadea (los carteles se ven al reves)
    G.acum = rt(W, H, T.FloatType, false, T.NearestFilter);
    try {
      G.r.setRenderTarget(G.acum);
    } catch (e) {}
    G.b1 = rt(W / 4, H / 4, T.HalfFloatType);
    G.b1b = rt(W / 4, H / 4, T.HalfFloatType);
    G.b2 = rt(W / 16 | 0, H / 16 | 0, T.HalfFloatType);
    G.b2b = rt(W / 16 | 0, H / 16 | 0, T.HalfFloatType);
    G.som = new T.WebGLRenderTarget(2048, 2048, {
      depthBuffer: true,
      stencilBuffer: false,
      minFilter: T.NearestFilter,
      magFilter: T.NearestFilter,
      generateMipmaps: false
    });
    G.som.depthTexture = new T.DepthTexture(2048, 2048, T.UnsignedIntType);
    G.som.depthTexture.minFilter = G.som.depthTexture.magFilter = T.NearestFilter;
    G.hue = new T.WebGLRenderTarget(1536, 1536, {
      type: T.HalfFloatType,
      format: T.RGBAFormat,
      depthBuffer: false,
      stencilBuffer: false,
      minFilter: T.LinearMipmapLinearFilter,
      magFilter: T.LinearFilter,
      generateMipmaps: true
    });
    G.ruido = texRuido();
    G.ondas = texOndas();
    var V3 = function (x, y, z) {
        return new T.Vector3(x || 0, y || 0, z || 0);
      },
      u = G.u = {
        uSol: {
          value: V3(0, 1, 0)
        },
        uSolC: {
          value: V3(1, 1, 1)
        },
        uCielo: {
          value: V3(1, 1, 1)
        },
        uHoriz: {
          value: V3(1, 1, 1)
        },
        uRebote: {
          value: V3(1, 1, 1)
        },
        uNiebla: {
          value: V3()
        },
        uNieblaSol: {
          value: V3()
        },
        uOjo: {
          value: V3()
        },
        uDens: {
          value: 0
        },
        uSuelo0: {
          value: 0
        },
        uSomM: {
          value: new T.Matrix4()
        },
        uSom: {
          value: G.som.depthTexture
        },
        uSomJ: {
          value: new T.Vector4()
        },
        uSomK: {
          value: 1
        },
        uRuido: {
          value: G.ruido
        },
        uOndas: {
          value: G.ondas
        },
        uT: {
          value: 0
        },
        uAnimo: {
          value: 1
        },
        uCaus: {
          value: new T.Vector4(0, 1, 0, 0)
        },
        uRayos: {
          value: 0
        },
        uFoco: {
          value: [new T.Vector4(), new T.Vector4()]
        },
        uFocoC: {
          value: [V3(), V3()]
        },
        uFocoD: {
          value: [new T.Vector4(0, 0, 0, -2), new T.Vector4(0, 0, 0, -2)]
        },
        uHue: {
          value: G.hue.texture
        },
        uHueA: {
          value: new T.Vector4(0, 0, 16, 0)
        },
        uHunde: {
          value: 0
        }
      };
    var mat = G.mat = function (v, f, un, o) {
      return new T.ShaderMaterial(Object.assign({
        vertexShader: v,
        fragmentShader: f,
        uniforms: Object.assign({}, u, un || {})
      }, o || {}));
    };
    // el suelo
    G.mSuelos = {};
    G.uSuelo = {
      uArena: {
        value: V3()
      },
      uArena2: {
        value: V3()
      },
      uRoca: {
        value: V3()
      },
      uRoca2: {
        value: V3()
      },
      uViento: {
        value: new T.Vector2(1, 0)
      },
      uOnda: {
        value: 1
      },
      uPiedra: {
        value: 0
      },
      uVuela: {
        value: 0
      },
      uLejosK: {
        value: 0
      }
    };
    G.uPiso = {
      uArena: G.uSuelo.uArena,
      uArena2: G.uSuelo.uArena2,
      uCorre: {
        value: 0
      },
      uSiega: {
        value: 0
      },
      uEspejo: {
        value: 0
      },
      uPista: {
        value: new T.Vector4(6, 1.1, 1, 1)
      },
      uPista2: {
        value: new T.Vector4(0, 0, 0, 0)
      },
      uPista3: {
        value: new T.Vector4(-1e5, 0, 0, 3)
      },
      uOrilla: {
        value: new T.Vector4(0, 0, 0, 0)
      },
      uPlayaC: {
        value: C.lin(0xE2C892)
      },
      uPiano: {
        value: V3()
      },
      uPiano2: {
        value: V3()
      },
      uAsf: {
        value: V3()
      },
      uMar: {
        value: 1
      },
      uAgua: {
        value: V3()
      },
      uAgua2: {
        value: V3()
      },
      uEstela: {
        value: new T.Vector4(0, 0, 1, 0)
      }
    };
    // el cielo
    G.mCielo = mat(VERT_PANT, FRAG_CIELO, {
      uInv: {
        value: new T.Matrix4()
      },
      uAlto: {
        value: V3()
      },
      uMedio: {
        value: V3()
      },
      uBajo: {
        value: V3()
      },
      uSolD: {
        value: V3()
      },
      uHalo: {
        value: V3()
      },
      uNubeC: {
        value: V3()
      },
      uNubes: {
        value: 0
      },
      uEstrellas: {
        value: 0
      },
      uTC: {
        value: 0
      },
      uDisco: {
        value: 0.9994
      },
      uLuna: {
        value: 0
      }
    }, {
      depthWrite: false,
      depthFunc: T.LessEqualDepth
    });
    var tri = new T.BufferGeometry();
    tri.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    G.tri = tri;
    G.oCielo = new T.Mesh(tri, G.mCielo);
    G.oCielo.frustumCulled = false;
    G.oCielo.renderOrder = 50;
    G.escena.add(G.oCielo);
    G.oSuelo = new T.Mesh(new T.BufferGeometry(), G.mCielo);
    G.oSuelo.frustumCulled = false;
    G.oSuelo.renderOrder = 40;
    G.escena.add(G.oSuelo);
    // polvo
    var MAXP = G.MAXP = 5000,
      pg = new T.InstancedBufferGeometry();
    pg.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
    pg.setIndex([0, 1, 2, 0, 2, 3]);
    ['lugar', 'forma', 'tono'].forEach(function (n) {
      var a = new T.InstancedBufferAttribute(new Float32Array(MAXP * 4), 4);
      a.setUsage(T.DynamicDrawUsage);
      pg.setAttribute(n, a);
    });
    G.mPolvo = mat(VERT_POLVO, FRAG_POLVO, {
      uDer: {
        value: V3(1, 0, 0)
      },
      uArr: {
        value: V3(0, 1, 0)
      }
    }, {
      transparent: true,
      depthWrite: false,
      premultipliedAlpha: true,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneMinusSrcAlphaFactor,
      side: T.DoubleSide
    });
    G.oPolvo = new T.Mesh(pg, G.mPolvo);
    G.oPolvo.frustumCulled = false;
    G.oPolvo.renderOrder = 60;
    G.escena.add(G.oPolvo);
    // huellas
    var MAXH = G.MAXH = 700,
      hg = new T.InstancedBufferGeometry();
    hg.setAttribute('position', pg.getAttribute('position'));
    hg.setIndex([0, 1, 2, 0, 2, 3]);
    ['lugar', 'forma'].forEach(function (n) {
      hg.setAttribute(n, new T.InstancedBufferAttribute(new Float32Array(MAXH * 4), 4));
    });
    G.mHuella = new T.ShaderMaterial({
      vertexShader: VERT_HUELLA,
      fragmentShader: FRAG_HUELLA,
      uniforms: {
        uHueA: u.uHueA
      },
      depthTest: false,
      depthWrite: false,
      side: T.DoubleSide,
      transparent: true,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneFactor
    });
    G.oHuella = new T.Mesh(hg, G.mHuella);
    G.oHuella.frustumCulled = false;
    G.esHuella = new T.Scene();
    G.esHuella.add(G.oHuella);
    // pasadas de pantalla
    var p2 = function (f, un, o) {
      return new T.ShaderMaterial(Object.assign({
        vertexShader: VERT_2D,
        fragmentShader: f,
        uniforms: un,
        depthTest: false,
        depthWrite: false
      }, o || {}));
    };
    G.mCopia = p2(FRAG_COPIA, {
      uA: {
        value: null
      },
      uK: {
        value: 1
      },
      uTrozo: {
        value: new T.Vector4(1, 1, 0, 0)
      }
    }, {
      transparent: true,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneFactor
    });
    G.mBaja = p2(FRAG_BAJA, {
      uA: {
        value: null
      },
      uP: {
        value: new T.Vector2()
      },
      uU: {
        value: 0.9
      }
    });
    G.mBorra = p2(FRAG_BORRA, {
      uA: {
        value: null
      },
      uP: {
        value: new T.Vector2()
      }
    });
    G.mRevela = p2(FRAG_REVELA, {
      uA: {
        value: null
      },
      uB1: {
        value: null
      },
      uB2: {
        value: null
      },
      uRuido: {
        value: G.ruido
      },
      uExp: {
        value: 1
      },
      uBri: {
        value: 0.3
      },
      uVin: {
        value: 0.35
      },
      uSat: {
        value: 1.08
      },
      uGrano: {
        value: 0.02
      },
      uT: {
        value: 0
      },
      uCalor: {
        value: 0
      },
      uCalorY: {
        value: 0.5
      },
      uContr: {
        value: 0.25
      },
      uNitido: {
        value: 0
      },
      uFundido: {
        value: 1
      },
      uSombraT: {
        value: V3(0.02, -0.01, 0.06)
      },
      uLuzT: {
        value: V3(0.03, 0.01, -0.05)
      }
    });
    G.oPant = new T.Mesh(tri, G.mCopia);
    G.oPant.frustumCulled = false;
    G.plano.add(G.oPant);
    G.parche = texParche();
    G.caras = {};
    G.pool = {
      actor: [],
      obj: {}
    };
    G.camS = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
    G.linMats = [];
    return G;
  }
  function pasada(m, destino, limpia) {
    G.oPant.material = m;
    G.r.setRenderTarget(destino || null);
    if (limpia) {
      G.r.setClearColor(0, 0);
      G.r.clear();
    }
    G.r.render(G.plano, G.orto);
  }

  /* ---------------- el numero del dorsal y la T de la gorra ---------------- */
  // las letras pintadas en texturas (dorsal, gorra, arcos): se repintan cuando la fuente termina de bajar
  function conLetras(tx, pinta) {
    pinta();
    if (global.document.fonts && global.document.fonts.load) Promise.all([global.document.fonts.load('80px "Archivo Black"'), global.document.fonts.load('700 50px "Barlow Semi Condensed"')]).then(function () {
      pinta();
      tx.needsUpdate = true;
    }, function () {});
  }
  function texParche() {
    var c = document.createElement('canvas'),
      g = c.getContext('2d');
    c.width = 1024;
    c.height = 352;
    var t = new global.THREE.CanvasTexture(c);
    t.minFilter = global.THREE.LinearMipmapLinearFilter;
    conLetras(t, function () {
      g.clearRect(0, 0, 1024, 352);
      g.fillStyle = '#FBF8F1';
      g.fillRect(0, 0, 512, 352);
      g.fillStyle = '#FFC800';
      g.fillRect(0, 0, 512, 74);
      g.fillStyle = '#14110F';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 50px "Barlow Semi Condensed", Arial';
      g.fillText('SÁHARA', 256, 40);
      g.font = '176px "Archivo Black", Arial Black, Arial';
      g.fillText('250', 256, 206);
      g.fillStyle = '#D9362B';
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
  }
  /* ---------------- la cara: { mira: [x, y] -1..1, parpado 0..1, cejas (enojo + / sorpresa -), alza, boca: 'sonrisa'|'abierta'|'dientes'|'seria'|'o', abre 0..1, pintura 0..1 (de campaña), rubor 0..1, golpes, corte } ---------------- */
  function pintarCara(ca, f) {
    f = f || {};
    var g = ca.g,
      n = 512,
      X = function (x) {
        return (x / 0.24 + 0.5) * n;
      },
      Y = function (y) {
        return (1 - (y - 1.53) / 0.26) * n;
      },
      e = n / 0.24;
    g.clearRect(0, 0, n, n);
    var mx = (f.mira || [0, 0])[0] * 0.006,
      my = (f.mira || [0, 0])[1] * 0.005,
      cierra = clamp(f.parpado || 0, 0, 1),
      en = f.cejas == null ? 0.35 : f.cejas,
      al = f.alza || 0;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    // el rubor de los cachetes (rubor 0..1) y los golpes de la pelea: golpes: [{ x, y, r, k, tono }] manchas; corte: [{ x, y, l, a, baja }] una cortada con su hilo de sangre
    var mancha = function (x, y, r, c, k) {
      var q = g.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), r * e);
      q.addColorStop(0, 'rgba(' + c + ',' + k + ')');
      q.addColorStop(0.55, 'rgba(' + c + ',' + k * 0.55 + ')');
      q.addColorStop(1, 'rgba(' + c + ',0)');
      g.fillStyle = q;
      g.fillRect(X(x) - r * e, Y(y) - r * e, 2 * r * e, 2 * r * e);
    };
    // la pintura de campaña: franjas verdes y negras en diagonal, difuminadas con los dedos (pintura 0..1)
    if (f.pintura) {
      var pi = f.pintura,
        raya = function (x, y, l, an, r, c, k) {
          for (var h = 0; h < 7; h++) {
            var u = (h / 6 - 0.5) * l;
            mancha(x + Math.cos(an) * u, y + Math.sin(an) * u, r * (1 - 0.35 * Math.abs(h / 3 - 1)), c, k * pi);
          }
        };
      raya(-0.058, 1.640, 0.075, 1.15, 0.030, '70,92,48', 0.62);
      raya(0.058, 1.700, 0.060, 0.55, 0.026, '70,92,48', 0.58);
      raya(0.030, 1.590, 0.070, 0.35, 0.026, '70,92,48', 0.60);
      raya(-0.040, 1.725, 0.060, -0.45, 0.022, '70,92,48', 0.55);
      raya(0.066, 1.634, 0.062, 0.95, 0.021, '26,30,22', 0.62);
      raya(-0.012, 1.742, 0.060, 0.30, 0.019, '26,30,22', 0.52);
      raya(-0.052, 1.592, 0.050, -0.70, 0.019, '26,30,22', 0.56);
      raya(0.004, 1.655, 0.030, 1.25, 0.012, '26,30,22', 0.40);
    }
    if (f.rubor) [-1, 1].forEach(function (s) {
      mancha(s * 0.056, 1.634, 0.034, '224,74,52', 0.62 * f.rubor);
    });
    (f.golpes || []).forEach(function (q) {
      mancha(q.x, q.y, q.r, q.tono || '120,52,98', q.k == null ? 0.6 : q.k);
    });
    (f.corte || []).forEach(function (q) {
      g.save();
      g.translate(X(q.x), Y(q.y));
      g.rotate(q.a || 0);
      g.fillStyle = '#7E1512';
      g.beginPath();
      g.ellipse(0, 0, q.l * e / 2, q.l * e * 0.13, 0, 0, 7);
      g.fill();
      g.restore();
      if (q.baja) {
        var L = q.baja * e,
          x = X(q.x),
          y = Y(q.y);
        g.strokeStyle = '#B3201A';
        g.lineWidth = 6.5;
        g.beginPath();
        g.moveTo(x, y);
        g.quadraticCurveTo(x + (q.x > 0 ? 7 : -7), y + L * 0.5, x + (q.x > 0 ? 4 : -4), y + L);
        g.stroke();
        g.fillStyle = '#B3201A';
        g.beginPath();
        g.arc(x + (q.x > 0 ? 4 : -4), y + L, 5, 0, 7);
        g.fill();
      }
    });
    [-1, 1].forEach(function (s) {
      var x = X(s * 0.0345 + mx),
        y = Y(1.676 + my),
        rx = 0.0088 * e,
        ry = 0.0158 * (1 - cierra) * e * (f.ojos || 1);
      g.fillStyle = '#14110F';
      g.strokeStyle = '#14110F';
      if (cierra > 0.82) {
        g.lineWidth = 7;
        g.beginPath();
        g.moveTo(x - rx * 1.25, y);
        g.quadraticCurveTo(x, y + (f.feliz ? -11 : 7), x + rx * 1.25, y);
        g.stroke();
      } else {
        g.beginPath();
        g.ellipse(x, y, rx, Math.max(3, ry), 0, 0, 7);
        g.fill();
        g.fillStyle = '#fff';
        g.beginPath();
        g.ellipse(x + rx * 0.3, y - ry * 0.42, rx * 0.34, Math.max(0.1, ry * 0.24), 0, 0, 7);
        g.fill();
        g.beginPath();
        g.ellipse(x - rx * 0.32, y + ry * 0.42, rx * 0.16, Math.max(0.1, ry * 0.11), 0, 0, 7);
        g.fill();
      }
      // ceja: gruesa adentro, fina afuera
      var bx = X(s * 0.0355),
        by = Y(1.7085 + al * 0.012),
        an = en * 0.0085;
      g.fillStyle = '#14110F';
      g.beginPath();
      var x0 = bx - s * 0.0185 * e,
        x1 = bx + s * 0.021 * e;
      g.moveTo(x0, by + an * e);
      g.quadraticCurveTo(bx, by - (0.005 + 0.004 * al) * e, x1, by + (0.001 - an * 0.3) * e);
      g.quadraticCurveTo(bx, by + (0.0015 - 0.004 * al) * e, x0, by + (an + 0.0072) * e);
      g.closePath();
      g.fill();
    });
    // la nariz: un trazo corto debajo
    g.strokeStyle = 'rgba(20,17,15,0.72)';
    g.lineWidth = 5;
    g.beginPath();
    g.arc(X(0), Y(1.6385), 0.0085 * e, Math.PI * 0.18, Math.PI * 0.82);
    g.stroke();
    var by2 = Y(1.603),
      ab = clamp(f.abre || 0, 0, 1),
      b = f.boca || 'sonrisa',
      w = 0.026 * e;
    g.strokeStyle = g.fillStyle = '#14110F';
    g.lineWidth = 7.5;
    if (b === 'dientes') {
      g.beginPath();
      rr(g, X(0) - w * 1.02, by2 - 0.009 * e, w * 2.04, 0.0195 * e, 0.008 * e);
      g.fill();
      g.fillStyle = '#fff';
      rr(g, X(0) - w * 0.88, by2 - 0.0058 * e, w * 1.76, 0.0128 * e, 0.004 * e);
      g.fill();
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(X(0) - w * 0.85, by2 + 1);
      g.lineTo(X(0) + w * 0.85, by2 + 1);
      for (var i = -2; i <= 2; i++) {
        g.moveTo(X(0) + i * w * 0.33, by2 - 0.005 * e);
        g.lineTo(X(0) + i * w * 0.33, by2 + 0.006 * e);
      }
      g.stroke();
    } else if (ab > 0.06 || b === 'abierta' || b === 'o') {
      var hh = Math.max(ab, b === 'o' ? 0.6 : 0) * 0.019 * e + 4,
        ww = w * (b === 'o' ? 0.5 : 1.0 - 0.18 * ab),
        ale = b === 'sonrisa' || f.feliz ? 1 : 0.45;
      g.beginPath();
      g.moveTo(X(0) - ww, by2 - 5 * ale);
      g.quadraticCurveTo(X(0), by2 - (b === 'o' ? hh * 1.3 : 1), X(0) + ww, by2 - 5 * ale);
      g.quadraticCurveTo(X(0) + ww * 0.72, by2 + hh * 1.5, X(0), by2 + hh * 1.55);
      g.quadraticCurveTo(X(0) - ww * 0.72, by2 + hh * 1.5, X(0) - ww, by2 - 5 * ale);
      g.closePath();
      g.save();
      g.fill();
      g.clip();
      g.fillStyle = '#fff';
      g.fillRect(X(0) - ww * 0.8, by2 - 12, ww * 1.6, 12 + hh * 0.3);
      g.fillStyle = '#C9463C';
      g.beginPath();
      g.ellipse(X(0), by2 + hh * 1.55, ww * 0.62, hh * 0.62, 0, 0, 7);
      g.fill();
      g.restore();
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(X(0) - ww, by2 - 5 * ale);
      g.quadraticCurveTo(X(0), by2 - 1, X(0) + ww, by2 - 5 * ale);
      g.stroke();
    } else if (b === 'seria') {
      g.beginPath();
      g.moveTo(X(0) - w * 0.7, by2 + 1);
      g.quadraticCurveTo(X(0), by2 - 4, X(0) + w * 0.7, by2 + 1);
      g.stroke();
    } else {
      g.beginPath();
      g.moveTo(X(0) - w * 0.86, by2 - 5);
      g.quadraticCurveTo(X(0) + 3, by2 + 13, X(0) + w * 0.92, by2 - 8);
      g.stroke();
    }
    ca.t.needsUpdate = true;
  }
  function rr(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }
  function cara(id) {
    if (!G.caras[id]) {
      var c = document.createElement('canvas');
      c.width = c.height = 512;
      var t = new G.T.CanvasTexture(c);
      t.minFilter = G.T.LinearMipmapLinearFilter;
      G.caras[id] = {
        c: c,
        g: c.getContext('2d'),
        t: t
      };
    }
    return G.caras[id];
  }

  /* ---------------- actores y objetos: mallas con su contorno y su sombra ---------------- */
  function trio(geo, piel, un) {
    // la malla, su contorno de tinta y la que hace sombra
    var T = G.T,
      u = Object.assign({
        uTope: {
          value: piel ? 0.0125 : 0.5
        },
        uLinea: {
          value: 0.0022
        },
        uSacude: {
          value: new T.Vector3()
        },
        uTinta: {
          value: C.lin(INK, 0.6)
        },
        uCara: {
          value: null
        },
        uParche: {
          value: G.parche
        },
        uCartel: {
          value: null
        },
        uCartelA: {
          value: new T.Vector4(0, 0, 1, 1)
        },
        uSudor: {
          value: 0
        },
        uArruga: {
          value: 0
        },
        uTinte: {
          value: new T.Vector3(1, 1, 1)
        },
        uBrillo: {
          value: 6
        }
      }, un),
      o = {};
    o.u = u;
    o.m = new T.Mesh(geo, G.mat(vertCuerpo(piel, false), FRAG_CUERPO, u, {
      side: T.DoubleSide
    }));
    o.l = new T.Mesh(geo, G.mat(vertCuerpo(piel, true), FRAG_LINEA, u, {
      side: T.BackSide
    }));
    o.s = new T.Mesh(geo, G.mat(vertCuerpo(piel, false), FRAG_NADA, u, {
      side: T.DoubleSide
    }));
    [o.m, o.l, o.s].forEach(function (x) {
      x.frustumCulled = false;
      x.matrixAutoUpdate = false;
    });
    o.m.renderOrder = 10;
    o.l.renderOrder = 11;
    G.escena.add(o.m, o.l);
    G.sombra.add(o.s);
    o.mat = {};
    ['m', 'l', 's'].forEach(function (q) {
      o.mat[q] = {
        uno: o[q].material,
        L: [o[q].material]
      };
    });
    o.geo = geo;
    o.ver = function (v, linea, som) {
      o.vM = o.m.visible = !!v;
      o.vL = o.l.visible = !!v && linea !== false;
      o.vS = o.s.visible = !!v && som !== false;
    };
    return o;
  }
  // el detalle del modelo sigue al tamaño con que se ve en esa toma: de cerca todo, de lejos menos triangulos
  var DET = [1, 1.3, 1.62, 2.1, 2.6, 3.3],
    _det = new Map();
  function conDetalle(m, d) {
    var q = _det.get(m);
    if (!q) {
      if (_det.size > 400) _det.clear();
      _det.set(m, q = {});
    }
    return q[d] || (q[d] = Object.assign({}, m, {
      det: d
    }));
  }
  function detalles(to) {
    if (to._det) return to._det;
    var L = [],
      n = 6;
    to._det = [];
    for (var s = 0; s <= n; s++) {
      var E = to.estado(lerp(to.de + 1e-3, to.a - 1e-3, s / n), to);
      (E.actores || []).forEach(function (a, q) {
        var o = (a.F || C.esqueleto(a.pose)).pelvis.o,
          p = proyectar(E.cam, o),
          h = 1.8 * p[3];
        if (L[q] == null) L[q] = 0;
        if (p[2] < 0.35) {
          if (largo(sub(o, E.cam.p)) < 2) L[q] = 1e5;
          return;
        }
        if (Math.abs(p[0] - W / 2) < W / 2 + h * 0.7 && Math.abs(p[1] - H / 2) < H / 2 + h * 0.7) L[q] = Math.max(L[q], h);
      });
    }
    return to._det = L.map(function (h) {
      var f = 1700 / Math.max(1, h),
        d = 1;
      DET.forEach(function (v) {
        if (v <= f) d = v;
      });
      return d;
    });
  }
  function ponerActor(i, a, F, k, det) {
    var p = G.pool.actor[i];
    if (!p) {
      var hs = [];
      for (var j = 0; j < NH; j++) hs.push(new G.T.Matrix4());
      p = G.pool.actor[i] = trio(new G.T.BufferGeometry(), true, {
        uH: {
          value: hs
        }
      });
      p.arr = new Float32Array(NH * 16);
    }
    p.m.geometry = p.l.geometry = p.s.geometry = p.geo = K.modelo(det > 1 ? conDetalle(a.modelo || {}, det) : a.modelo || {}).geo;
    p.bola = {
      c: F.pelvis.o,
      r: 1.75,
      L: null
    };
    C.matrices(F, p.arr);
    for (j = 0; j < NH; j++) p.u.uH.value[j].fromArray(p.arr, j * 16);
    var ca = cara(a.caraId || 'tor');
    if (k === 0) pintarCara(ca, a.cara);
    p.u.uCara.value = ca.t;
    p.u.uLinea.value = (a.linea == null ? 0.0019 : a.linea) * G.lenteK;
    p.u.uSudor.value = a.sudor || 0;
    p.u.uArruga.value = a.arruga || 0;
    p.u.uBrillo.value = a.brillo || 6;
    p.u.uParche.value = a.parche ? a.parche() : G.parche;
    p.ver(true, a.linea !== 0, a.sombra);
  }
  // objetos: { id, geo, M (Matrix4 | [x,y,z] ), rumbo, escala, linea, sombra }
  function ponerObjeto(o) {
    if (o.tela) {
      o.tela.poner(o.pts);
      o = Object.assign({}, o, {
        geo: o.tela.geo
      });
    }
    var p = G.pool.obj[o.id];
    if (!p) p = G.pool.obj[o.id] = trio(o.geo, false, {
      uObj: {
        value: new G.T.Matrix4()
      },
      uNada: {
        value: new G.T.Vector4()
      }
    });
    if (p.geo !== o.geo) {
      p.geo = p.m.geometry = p.l.geometry = p.s.geometry = o.geo;
      ['m', 'l', 's'].forEach(function (q) {
        p[q].material = p.mat[q].uno;
      });
    }
    if (o.nada) p.u.uNada.value.set(o.nada[0], o.nada[1], o.nada[2], o.nada[3]);else p.u.uNada.value.set(0, 1, 0, 0);
    var m = p.u.uObj.value;
    if (o.M) m.copy(o.M);else {
      m.makeRotationY((o.rumbo || 0) * C.G2R);
      var e = o.escala || 1;
      m.scale(new G.T.Vector3(e, e, e));
      m.setPosition((o.p || [0, 0, 0])[0], (o.p || [0, 0, 0])[1], (o.p || [0, 0, 0])[2]);
    }
    p.u.uLinea.value = (o.linea == null ? 0.0019 : o.linea) * G.lenteK;
    p.u.uBrillo.value = o.brillo || 6;
    if (o.tinte) p.u.uTinte.value.fromArray(o.tinte);
    if (o.cartel) {
      p.u.uCartel.value = o.cartel;
      p.u.uCartelA.value.fromArray(o.cartelA);
    }
    if (o.sudor) p.u.uSudor.value = o.sudor;
    p.usado = true;
    p.ver(true, o.linea !== 0, o.sombra);
  }

  /* ---------------- geometrias sueltas ---------------- */
  // junta: [{ geo (three) | prims, color, tipo, ao, p, r (grados), s }] -> una sola geometria con los atributos del cuerpo
  function juntar(L) {
    var T = global.THREE,
      P = [],
      N = [],
      Co = [],
      D = [],
      I = [],
      base = 0;
    L.forEach(function (q) {
      var fc = typeof q.color === 'function' ? q.color : null,
        col = new T.Color(fc ? 0 : q.color).convertSRGBToLinear(),
        t = q.tipo || 0,
        i,
        n;
      if (q.prims) {
        var m = K.malla(q.prims, q.res || 0.02);
        n = m.n;
        for (i = 0; i < n * 3; i++) {
          P.push(m.P[i]);
          N.push(m.N[i]);
        }
        for (i = 0; i < n; i++) {
          if (fc) col.set(fc(m.P[i * 3], m.P[i * 3 + 1], m.P[i * 3 + 2])).convertSRGBToLinear();
          Co.push(col.r, col.g, col.b);
          D.push(t, q.ao == null ? m.ao[i] : q.ao);
        }
        for (i = 0; i < m.tri.length; i++) I.push(m.tri[i] + base);
        base += n;
        return;
      }
      var g = q.geo.clone();
      if (!g.index) {
        var ix = [];
        for (i = 0; i < g.attributes.position.count; i++) ix.push(i);
        g.setIndex(ix);
      }
      var M = new T.Matrix4().compose(new T.Vector3().fromArray(q.p || [0, 0, 0]), new T.Quaternion().setFromEuler(new T.Euler((q.r || [0, 0, 0])[0] * C.G2R, (q.r || [0, 0, 0])[1] * C.G2R, (q.r || [0, 0, 0])[2] * C.G2R, 'YXZ')), new T.Vector3().fromArray(q.s ? q.s.length ? q.s : [q.s, q.s, q.s] : [1, 1, 1]));
      g.applyMatrix4(M);
      var a = g.attributes.position,
        b = g.attributes.normal;
      n = a.count;
      if (q.propio) {
        var ca = g.attributes.color,
          da = g.attributes.dato;
        for (i = 0; i < n; i++) {
          P.push(a.getX(i), a.getY(i), a.getZ(i));
          N.push(b.getX(i), b.getY(i), b.getZ(i));
          Co.push(ca.getX(i), ca.getY(i), ca.getZ(i));
          D.push(da.getX(i), da.getY(i));
        }
      } // una C.Malla: ya trae su color y su material
      else for (i = 0; i < n; i++) {
        if (fc) col.set(fc(a.getX(i), a.getY(i), a.getZ(i))).convertSRGBToLinear();
        P.push(a.getX(i), a.getY(i), a.getZ(i));
        N.push(b.getX(i), b.getY(i), b.getZ(i));
        Co.push(col.r, col.g, col.b);
        D.push(t, q.ao == null ? 1 : typeof q.ao === 'function' ? q.ao(a.getX(i), a.getY(i), a.getZ(i)) : q.ao);
      }
      for (i = 0; i < g.index.count; i++) I.push(g.index.getX(i) + base);
      base += n;
    });
    var r = new T.BufferGeometry();
    r.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3));
    r.setAttribute('normal', new T.BufferAttribute(new Float32Array(N), 3));
    r.setAttribute('color', new T.BufferAttribute(new Float32Array(Co), 3));
    r.setAttribute('dato', new T.BufferAttribute(new Float32Array(D), 2));
    r.setIndex(new T.BufferAttribute(new Uint32Array(I), 1));
    return r;
  }
  /* una tela: nu x nv puntos en el mundo -> malla cerrada de dos caras (asi lleva contorno) */
  function tela(nu, nv, color, tipo, grueso, franjas) {
    var T = global.THREE,
      n = nu * nv,
      g = new T.BufferGeometry(),
      P = new Float32Array(n * 6),
      N = new Float32Array(n * 6),
      Co = new Float32Array(n * 6),
      D = new Float32Array(n * 4),
      I = [],
      i,
      j;
    var pinta = function (k, u, v) {
      var c = new T.Color(franjas ? franjas(u, v) : color).convertSRGBToLinear();
      Co[k * 3] = c.r;
      Co[k * 3 + 1] = c.g;
      Co[k * 3 + 2] = c.b;
      D[k * 2] = tipo == null ? 2 : tipo;
      D[k * 2 + 1] = 1;
    };
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) {
      pinta(j * nu + i, i / (nu - 1), j / (nv - 1));
      pinta(n + j * nu + i, i / (nu - 1), j / (nv - 1));
    }
    for (j = 0; j < nv - 1; j++) for (i = 0; i < nu - 1; i++) {
      var a = j * nu + i,
        b = a + 1,
        c = a + nu,
        d = c + 1;
      I.push(a, b, d, a, d, c, n + a, n + d, n + b, n + a, n + c, n + d);
    }
    var borde = function (a, b) {
      I.push(a, n + a, n + b, a, n + b, b);
    };
    for (i = 0; i < nu - 1; i++) {
      borde(i + 1, i);
      borde((nv - 1) * nu + i, (nv - 1) * nu + i + 1);
    }
    for (j = 0; j < nv - 1; j++) {
      borde(j * nu, (j + 1) * nu);
      borde((j + 1) * nu + nu - 1, j * nu + nu - 1);
    }
    [['position', P, 3], ['normal', N, 3], ['color', Co, 3], ['dato', D, 2]].forEach(function (q) {
      g.setAttribute(q[0], new T.BufferAttribute(q[1], q[2]));
    });
    g.setIndex(I);
    g.attributes.position.setUsage(T.DynamicDrawUsage);
    g.attributes.normal.setUsage(T.DynamicDrawUsage);
    var h = (grueso || 0.005) / 2;
    return {
      geo: g,
      poner: function (pts) {
        // pts: Float32Array(n * 3)
        for (var j = 0; j < nv; j++) for (var i = 0; i < nu; i++) {
          var k = j * nu + i,
            a = (j * nu + Math.max(0, i - 1)) * 3,
            b = (j * nu + Math.min(nu - 1, i + 1)) * 3,
            c = (Math.max(0, j - 1) * nu + i) * 3,
            d = (Math.min(nv - 1, j + 1) * nu + i) * 3;
          var ux = pts[b] - pts[a],
            uy = pts[b + 1] - pts[a + 1],
            uz = pts[b + 2] - pts[a + 2],
            vx = pts[d] - pts[c],
            vy = pts[d + 1] - pts[c + 1],
            vz = pts[d + 2] - pts[c + 2];
          var nx = uy * vz - uz * vy,
            ny = uz * vx - ux * vz,
            nz = ux * vy - uy * vx,
            l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
          nx /= l;
          ny /= l;
          nz /= l;
          var q = k * 3,
            r = (n + k) * 3;
          P[q] = pts[q] + nx * h;
          P[q + 1] = pts[q + 1] + ny * h;
          P[q + 2] = pts[q + 2] + nz * h;
          N[q] = nx;
          N[q + 1] = ny;
          N[q + 2] = nz;
          P[r] = pts[q] - nx * h;
          P[r + 1] = pts[q + 1] - ny * h;
          P[r + 2] = pts[q + 2] - nz * h;
          N[r] = -nx;
          N[r + 1] = -ny;
          N[r + 2] = -nz;
        }
        g.attributes.position.needsUpdate = true;
        g.attributes.normal.needsUpdate = true;
      }
    };
  }

  /* ---------------- el terreno: una malla fina cerca del recorrido y cada vez mas suelta hacia el horizonte ----------------
     L = { alto(x, z), roca(x, z) 0..1 (opcional), centro: [x, z], rumbo, largo: [atras, adelante], ancho: [izq, der], paso, lejos } */
  function terreno(L, luz) {
    // la sombra de las dunas va horneada en la malla: una por cada sol (varias tomas comparten lugar)
    var cual = luz.sol.map(function (v) {
      return v.toFixed(2);
    }).join();
    L._geo = L._geo || {};
    if (L._geo[cual]) return L._geo[cual];
    var T = global.THREE,
      ps = L.paso || 0.22,
      lej = L.lejos || 900,
      ej = function (a, b) {
        var r = [],
          s = ps,
          x = b;
        for (var y = a; y < b; y += ps) r.push(y);
        r.push(b);
        while (x < lej) {
          s = Math.min(s * 1.085, 26);
          x += s;
          r.push(x);
        }
        s = ps;
        x = a;
        while (x > -lej) {
          s = Math.min(s * 1.085, 26);
          x -= s;
          r.unshift(x);
        }
        return r;
      };
    var U = ej(L.largo[0], L.largo[1]),
      Vv = ej(L.ancho[0], L.ancho[1]),
      nu = U.length,
      nv = Vv.length,
      n = nu * nv,
      P = new Float32Array(n * 3),
      N = new Float32Array(n * 3),
      E = new Float32Array(n * 4),
      I = new Uint32Array((nu - 1) * (nv - 1) * 6),
      a = (L.rumbo || 0) * C.G2R,
      sa = Math.sin(a),
      ca = Math.cos(a),
      i,
      j,
      k = 0,
      S = luz.sol;
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) {
      var x = L.centro[0] + sa * U[i] + ca * Vv[j],
        z = L.centro[1] + ca * U[i] - sa * Vv[j],
        y = L.alto(x, z),
        q = j * nu + i,
        e = Math.max(0.06, 0.004 * (Math.abs(U[i]) + Math.abs(Vv[j])));
      P[q * 3] = x;
      P[q * 3 + 1] = y;
      P[q * 3 + 2] = z;
      var hx = (L.alto(x + e, z) - L.alto(x - e, z)) / (2 * e),
        hz = (L.alto(x, z + e) - L.alto(x, z - e)) / (2 * e),
        l = Math.sqrt(hx * hx + hz * hz + 1);
      N[q * 3] = -hx / l;
      N[q * 3 + 1] = 1 / l;
      N[q * 3 + 2] = -hz / l;
      // sombra propia de las dunas: marcha hacia el sol; borde suave segun lo cerca que pasa
      var s = 1,
        ao = 1;
      if (L.propia !== false && S[1] > 0.01) {
        var d = 0.35 + 0.004 * (Math.abs(U[i]) + Math.abs(Vv[j])),
          hs = Math.sqrt(S[0] * S[0] + S[2] * S[2]) || 1;
        for (var c = 0; c < 26; c++) {
          var al = L.alto(x + S[0] / hs * d, z + S[2] / hs * d) - y,
            su = S[1] / hs * d;
          s = Math.min(s, clamp(0.5 + (su - al) / (0.06 * d + 0.03), 0, 1));
          if (s <= 0) break;
          d *= 1.28;
        }
      }
      if (L.eje) {
        var ej2 = L.eje(x, z);
      }
      var curvat = (L.alto(x + 3, z) + L.alto(x - 3, z) + L.alto(x, z + 3) + L.alto(x, z - 3)) / 4 - y;
      ao = clamp(1 - curvat * 0.35, 0.55, 1.12);
      E[q * 4] = s;
      E[q * 4 + 1] = L.eje ? ej2[0] : L.roca ? L.roca(x, z, y, N[q * 3 + 1]) : 0;
      E[q * 4 + 2] = L.eje ? ej2[1] : L.onda ? L.onda(x, z) : 1;
      E[q * 4 + 3] = ao;
    }
    for (j = 0; j < nv - 1; j++) for (i = 0; i < nu - 1; i++) {
      var p = j * nu + i;
      I[k++] = p;
      I[k++] = p + 1;
      I[k++] = p + nu + 1;
      I[k++] = p;
      I[k++] = p + nu + 1;
      I[k++] = p + nu;
    }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(P, 3));
    g.setAttribute('normal', new T.BufferAttribute(N, 3));
    g.setAttribute('extra', new T.BufferAttribute(E, 4));
    g.setIndex(new T.BufferAttribute(I, 1));
    return L._geo[cual] = g;
  }

  /* ---------------- solo se dibuja lo que se ve ----------------
     Una malla grande (un bosque, un publico, un pueblo) se parte en racimos por cercania: cada foto dibuja los que caen en el
     encuadre, y la sombra los que caen en su caja. Lo chico se guarda o se saca entero. La imagen es la misma, en menos tiempo. */
  function racimos(geo) {
    if (geo._rac !== undefined) return geo._rac;
    var T = G.T,
      pa = geo.attributes.position,
      ix = geo.index;
    if (!pa || pa.usage === T.DynamicDrawUsage) return geo._rac = null;
    var P = pa.array,
      n = ix ? ix.count / 3 : 0,
      i,
      j,
      k;
    geo.computeBoundingSphere();
    var bs = geo.boundingSphere,
      R = {
        c: [bs.center.x, bs.center.y, bs.center.z],
        r: bs.radius,
        L: null
      };
    if (!(n > 5000)) return geo._rac = R;
    var A = ix.array,
      cl = new Float64Array(n),
      S = Math.max(1e-6, bs.radius * 2),
      mn = [bs.center.x - bs.radius, bs.center.y - bs.radius, bs.center.z - bs.radius],
      abre = function (v) {
        v = clamp(v, 0, 1023) | 0;
        v = (v | v << 16) & 0x030000FF;
        v = (v | v << 8) & 0x0300F00F;
        v = (v | v << 4) & 0x030C30C3;
        return (v | v << 2) & 0x09249249;
      };
    for (i = 0; i < n; i++) {
      var q = [0, 0, 0];
      for (j = 0; j < 3; j++) {
        k = A[i * 3 + j] * 3;
        q[0] += P[k];
        q[1] += P[k + 1];
        q[2] += P[k + 2];
      }
      cl[i] = (abre((q[0] / 3 - mn[0]) / S * 1023) + 2 * abre((q[1] / 3 - mn[1]) / S * 1023) + 4 * abre((q[2] / 3 - mn[2]) / S * 1023)) * 4194304 + i;
    }
    cl.sort();
    var B = new A.constructor(A.length),
      por = Math.max(1200, Math.ceil(n / 160)),
      L = [];
    for (i = 0; i < n; i++) {
      var o = cl[i] % 4194304;
      B[i * 3] = A[o * 3];
      B[i * 3 + 1] = A[o * 3 + 1];
      B[i * 3 + 2] = A[o * 3 + 2];
    }
    for (i = 0; i < n; i += por) {
      var a = [1e9, 1e9, 1e9],
        b = [-1e9, -1e9, -1e9],
        m = Math.min(n, i + por);
      for (k = i * 3; k < m * 3; k++) for (j = 0; j < 3; j++) {
        var v = P[B[k] * 3 + j];
        if (v < a[j]) a[j] = v;
        if (v > b[j]) b[j] = v;
      }
      L.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]) + (b[2] - a[2]) * (b[2] - a[2])) / 2, i * 3, (m - i) * 3]);
    }
    geo.index = new T.BufferAttribute(B, 1);
    R.L = L;
    var g = new T.BufferGeometry();
    for (k in geo.attributes) g.setAttribute(k, geo.attributes[k]);
    g.setIndex(geo.index);
    g._rac = null;
    R.som = g;
    return geo._rac = R;
  }
  // deja a la vista los racimos que entran en la caja de esa camara (MP: proyeccion x vista). Devuelve lo cerca que esta lo mas cercano, o null si no hay nada
  function recorta(p, M, malla, geo, R, MP, orto) {
    var e = MP.elements,
      m = M ? M.elements : null,
      es = m ? Math.sqrt(Math.max(m[0] * m[0] + m[1] * m[1] + m[2] * m[2], m[4] * m[4] + m[5] * m[5] + m[6] * m[6], m[8] * m[8] + m[9] * m[9] + m[10] * m[10])) : 1,
      pl = G._pl,
      i;
    if (G._plDe !== MP) {
      pl = G._pl = [];
      [[0, 1], [0, -1], [1, 1], [1, -1]].concat(orto ? [] : [[2, 1]]).forEach(function (q) {
        var a = e[3] + q[1] * e[q[0]],
          b = e[7] + q[1] * e[4 + q[0]],
          c = e[11] + q[1] * e[8 + q[0]],
          d = e[15] + q[1] * e[12 + q[0]],
          l = Math.sqrt(a * a + b * b + c * c);
        pl.push([a / l, b / l, c / l, d / l]);
      });
      G._plDe = MP;
    }
    var dentro = function (x, y, z, r) {
      var X = x,
        Y = y,
        Z = z;
      if (m) {
        X = m[0] * x + m[4] * y + m[8] * z + m[12];
        Y = m[1] * x + m[5] * y + m[9] * z + m[13];
        Z = m[2] * x + m[6] * y + m[10] * z + m[14];
      }
      r = r * es;
      var w = orto ? 0 : e[3] * X + e[7] * Y + e[11] * Z + e[15],
        ma = 0.35 + 0.012 * Math.abs(w);
      for (i = 0; i < pl.length; i++) if (pl[i][0] * X + pl[i][1] * Y + pl[i][2] * Z + pl[i][3] < -r - ma) return null;
      return Math.max(0, w - r);
    };
    if (!R.L) return dentro(R.c[0], R.c[1], R.c[2], R.r);
    if (dentro(R.c[0], R.c[1], R.c[2], R.r) == null) return null;
    var gs = geo.groups,
      n = 0,
      u = null,
      cerca = 1e9;
    for (var k = 0; k < R.L.length; k++) {
      var q = R.L[k],
        d = dentro(q[0], q[1], q[2], q[3]);
      if (d == null) {
        u = null;
        continue;
      }
      if (d < cerca) cerca = d;
      if (u) u.count += q[5];else {
        u = gs[n] || (gs[n] = {
          start: 0,
          count: 0,
          materialIndex: 0
        });
        u.start = q[4];
        u.count = q[5];
        n++;
      }
    }
    gs.length = n;
    return n ? cerca : null;
  }
  // dos cosas con la misma malla (dos tiburones) no pueden compartir la lista de racimos: al que se recorta ultimo le quedaria la del
  // otro, y se veria cortado. Cada una lleva una gemela: los mismos datos, su propia lista
  function gemela(p, quien, geo) {
    var q = p.gem || (p.gem = {}),
      g = q[quien];
    if (g && g._de === geo) return g;
    g = new G.T.BufferGeometry();
    for (var k in geo.attributes) g.setAttribute(k, geo.attributes[k]);
    g.setIndex(geo.index);
    g._de = geo;
    return q[quien] = g;
  }
  // una vez puestos los objetos y los actores, para la camara (quien: 'm') o para la sombra ('s')
  function encuadre(quien, cam, orto) {
    var MP = new G.T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    G._plDe = null;
    var uno = function (p, M, R0) {
      var ma = p[quien];
      if (quien === 's' ? !p.vS : !p.vM) return;
      var R = R0 || racimos(p.geo),
        d = 0;
      if (R) {
        if (R.L) {
          var ge = quien === 's' ? R.som : p.geo;
          if (!R.due) R.due = p;
          if (R.due !== p) ge = gemela(p, quien, ge);
          if (ma.geometry !== ge) ma.geometry = ge;
          if (quien === 'm' && p.l.geometry !== ge) p.l.geometry = ge;
        }
        [quien].concat(quien === 'm' ? ['l'] : []).forEach(function (q) {
          var x = p[q],
            mt = p.mat[q];
          x.material = R.L ? mt.L : mt.uno;
        });
        d = recorta(p, M, ma, ma.geometry, R, MP, orto);
      }
      ma.visible = d != null;
      if (quien === 'm') {
        p.l.visible = d != null && p.vL;
        ma.renderOrder = 10 + Math.min(0.9, (d || 0) / 500);
      }
    };
    for (var id in G.pool.obj) {
      var p = G.pool.obj[id];
      if (p.usado) uno(p, p.u.uObj.value);
    }
    G.pool.actor.forEach(function (p) {
      if (p.vM || p.vS) uno(p, null, p.bola);
    });
  }

  /* ---------------- halton: el reparto parejo de las muestras ---------------- */
  function hal(i, b) {
    var f = 1,
      r = 0;
    i++;
    while (i > 0) {
      f /= b;
      r += f * (i % b);
      i = Math.floor(i / b);
    }
    return r;
  }

  /* ============================================================
     DIBUJAR UN CUADRO
     video.tomas: [{ de, a, luz, lugar, estado(t, toma) -> { cam, actores, objetos, polvo(out), huellas, focos, sombra: [x, y, z, radio] }, obt (grados), n }]
     ============================================================ */
  function luzDe(l) {
    var s = norma(l.sol);
    return Object.assign({}, l, {
      sol: s
    });
  }
  function ponerPiso(L) {
    var T = G.T,
      k = 'x' + L.suelo,
      P = G.uPiso;
    if (!G.mSuelos[k]) G.mSuelos[k] = G.mat(VERT_SUELO, FRAG_PISO, P, {
      side: T.DoubleSide,
      defines: L.suelo === 'pista' ? {
        PISTA: 1
      } : {
        PASTO: 1
      }
    });
    P.uSiega.value = L.siega || 0;
    P.uEspejo.value = L.espejo || 0;
    P.uPista.value.set(L.medio || 6, L.anchoPiano == null ? 1.1 : L.anchoPiano, L.pianoL === false ? 0 : 1, L.pianoR === false ? 0 : 1);
    var g = L.goma || [0, 0];
    P.uPista2.value.set(g[0], g[1], L.escape ? 1 : 0, L.franja || 0);
    P.uPista3.value.set(L.meta == null ? -1e5 : L.meta, L.grilla ? L.grilla[0] : 0, L.grilla ? L.grilla[1] : 0, L.grilla ? L.grilla[2] : 3);
    if (L.orilla) {
      P.uOrilla.value.set(L.orilla[0], L.orilla[1], L.orilla[2] || 1, 1);
      P.uPlayaC.value.copy(C.lin(L.playaC || 0xE2C892));
    } else P.uOrilla.value.w = 0;
    P.uPiano.value.copy(C.lin(L.piano || 0xD9362B));
    P.uPiano2.value.copy(C.lin(L.piano2 || 0xF4F1EA));
    P.uAsf.value.copy(C.lin(L.asfalto || 0x4A4B50));
  }
  function ponerMar(L, luz) {
    var T = G.T,
      m = L.mar;
    if (!m) {
      if (G.oMar) G.oMar.visible = false;
      return;
    }
    if (!G.oMar) {
      G.oMar = new T.Mesh(new T.BufferGeometry(), null);
      G.oMar.frustumCulled = false;
      G.oMar.renderOrder = 55;
      G.escena.add(G.oMar);
      G.mMar = [G.mat(VERT_MAR, FRAG_MAR, G.uPiso, {
        side: T.DoubleSide,
        transparent: true
      }), G.mat(VERT_MAR, FRAG_MAR, G.uPiso, {
        side: T.DoubleSide,
        defines: {
          ABAJO: 1
        }
      })];
    }
    if (!m._L) {
      var y = m.y || 0;
      m._L = Object.assign({
        centro: L.centro,
        rumbo: 0,
        largo: [-14, 14],
        ancho: [-14, 14],
        paso: 0.3,
        lejos: 1500,
        propia: false
      }, m, {
        alto: function () {
          return y;
        },
        roca: m.playa
      });
    }
    G.oMar.geometry = terreno(m._L, luz);
    G.oMar.material = G.mMar[m.abajo ? 1 : 0];
    G.oMar.visible = true;
    G.uPiso.uMar.value = m.olas == null ? 1 : m.olas;
    G.uPiso.uAgua.value.copy(C.lin(m.color || 0x0B3F5C));
    G.uPiso.uAgua2.value.copy(C.lin(m.color2 || 0x1E9AA6));
  }
  // con mucho desenfoque, pocas muestras se ven como contornos repetidos: la toma pide mas (hasta el doble).
  // Se calcula una vez por toma, a la mitad: si cambiara de un cuadro a otro, el fondo titilaria
  function muestrasFoco(to) {
    if (to._foco == null) {
      var c = to.estado((to.de + to.a) / 2, to).cam,
        F = c.foco || largo(sub(c.m, c.p)),
        radio = (c.ap || 0) * 960 / Math.tan((c.fov || 35) * C.G2R / 2) / F;
      to._foco = clamp(radio / 16, 1, 2);
    }
    return to._foco;
  }
  function dibujar(video, T0, n) {
    preparar();
    var r = G.r,
      u = G.u,
      TT = G.T,
      to = null,
      i,
      k;
    for (i = 0; i < video.tomas.length; i++) if (T0 >= video.tomas[i].de - 1e-6) to = video.tomas[i];
    if (!to) to = video.tomas[0];
    var N = n || 8;
    if (N > 1) N = Math.round(N * Math.max(to.n || 1, muestrasFoco(to)));else if (to.n) N = Math.max(1, Math.round(N * to.n));
    if (!to._luz && to.luz) to._luz = luzDe(to.luz);
    var Lz = to.luzT ? luzDe(to.luzT(T0, to)) : to._luz,
      obt = (to.obt || 180) / 360 / 60;
    if (to.prepara && !to._lista) {
      to.prepara(to);
      to._lista = true;
    }
    if (to.luzT && !to._luz0) to._luz0 = luzDe(to.luzT(to.de, to));
    G.oSuelo.geometry = terreno(to.lugar, to._luz0 || Lz);
    G.oSuelo.visible = true;
    var mS = G.uSuelo,
      L = to.lugar;
    if (L.suelo) ponerPiso(L);
    ponerMar(L, to._luz0 || Lz);
    if (C.gigante) C.gigante.poner(G, L);
    var cl = L.suelo ? 'x' + L.suelo : (L.roca ? 'R' : '') + (L.piedra ? 'P' : '') + (L.vuela !== 0 ? 'V' : '');
    if (!L.suelo && !G.mSuelos[cl]) {
      var de = {};
      if (L.roca) de.ROCA = 1;
      if (L.piedra) de.PIEDRA = 1;
      if (L.vuela !== 0) de.VUELA = 1;
      G.mSuelos[cl] = G.mat(VERT_SUELO, FRAG_SUELO, G.uSuelo, {
        side: TT.DoubleSide,
        defines: de
      });
    }
    G.oSuelo.material = G.mSuelos[cl];
    mS.uArena.value.copy(C.lin(L.arena || 0xE7A867));
    mS.uArena2.value.copy(C.lin(L.arena2 || 0xD98F4E));
    mS.uRoca.value.copy(C.lin(L.colRoca || 0x6E4A3A));
    mS.uRoca2.value.copy(C.lin(L.colRoca2 || 0xA66E4C));
    mS.uViento.value.set((L.viento || [0.94, 0.34])[0], (L.viento || [0.94, 0.34])[1]).normalize();
    mS.uOnda.value = L.ondas == null ? 1 : L.ondas;
    mS.uPiedra.value = L.piedra || 0;
    mS.uVuela.value = L.vuela == null ? 0.35 : L.vuela;
    var MC = G.mCielo.uniforms,
      Ci = Lz.cielo;
    MC.uAlto.value.copy(C.lin(Ci.alto, Ci.k));
    MC.uMedio.value.copy(C.lin(Ci.medio, Ci.k));
    MC.uBajo.value.copy(C.lin(Ci.bajo, Ci.k));
    MC.uHalo.value.copy(C.lin(Ci.halo || 0xFFD9A0, Ci.haloK == null ? 1 : Ci.haloK));
    MC.uSolD.value.copy(C.lin(Ci.disco || 0xFFF3D8, Ci.discoK == null ? 14 : Ci.discoK));
    MC.uNubeC.value.copy(C.lin(Ci.nube || 0xFFE9D0, Ci.k));
    MC.uNubes.value = Ci.nubes || 0;
    MC.uEstrellas.value = Ci.estrellas || 0;
    MC.uDisco.value = Math.cos((Ci.tam || 1.5) * C.G2R);
    MC.uLuna.value = Ci.luna ? 1 : 0;
    var cau = Lz.causticas;
    u.uCaus.value.set(cau ? cau.k : 0, cau ? cau.e || 0.34 : 1, cau ? cau.y || 0 : 0, T0);
    u.uRayos.value = Lz.rayos || 0;
    u.uSolC.value.copy(C.lin(Lz.solC, Lz.solK));
    u.uCielo.value.copy(C.lin(Lz.amb, Lz.ambK));
    u.uHoriz.value.copy(C.lin(Lz.hor, Lz.horK));
    u.uRebote.value.copy(C.lin(Lz.reb, Lz.rebK));
    u.uNiebla.value.copy(C.lin(Lz.niebla, Lz.nieblaK == null ? 1 : Lz.nieblaK));
    u.uNieblaSol.value.copy(C.lin(Lz.nieblaSol || Lz.niebla, Lz.nieblaSolK || 1.3));
    u.uDens.value = Lz.dens;
    u.uSuelo0.value = L.base || 0;
    u.uSomK.value = Lz.sombraK == null ? 1 : Lz.sombraK;

    // CINE_ESCALA < 1: cada foto se dibuja mas chica y corrida una fraccion de pixel; al juntarlas se recupera el detalle (con 1, como siempre)
    var dets = global.CINE_DETALLE === 0 ? [] : detalles(to),
      es = clamp(global.CINE_ESCALA || 1, 0.25, 1),
      Wf = Math.round(W * es),
      Hf = Math.round(H * es);
    G.hdr.viewport.set(0, 0, Wf, Hf);
    r.setRenderTarget(G.acum);
    r.setClearColor(0, 0);
    r.clear();
    var est0 = null;
    for (k = 0; k < N; k++) {
      var tk = clamp(T0 + ((k + 0.5) / N - 0.5) * obt * (N > 1 ? 1 : 0), to.de, to.a - 1e-5),
        E = to.estado(tk, to),
        cam = E.cam,
        jj = k * 5 % N;
      if (k === 0) est0 = E;
      if (L.gig) C.gigante.mover(G, L.gig(tk - to.de, tk));
      u.uT.value = E.tiempo == null ? tk : E.tiempo;
      u.uAnimo.value = E.animo == null ? 1 : E.animo;
      G.uPiso.uCorre.value = E.corre || 0;
      if (E.estela) G.uPiso.uEstela.value.fromArray(E.estela);else G.uPiso.uEstela.value.w = 0;
      MC.uTC.value = E.cieloT == null ? tk : E.cieloT;
      // el sol se mueve dentro de su disco: sombras blandas
      var sx = Lz.sol,
        bl = Lz.blando == null ? 0.018 : Lz.blando,
        a1 = hal(k, 2) * 6.2832,
        r1 = Math.sqrt(hal(k, 3)) * bl,
        e1 = norma(cruz(sx, [0.3, 1, 0.2])),
        e2 = cruz(sx, e1),
        sj = norma(add(sx, add(mul(e1, Math.cos(a1) * r1), mul(e2, Math.sin(a1) * r1))));
      u.uSol.value.fromArray(sx);
      // la camara
      var c = G.cam,
        ojo = cam.p,
        mi = cam.m,
        dF = cam.foco || largo(sub(mi, ojo)),
        ade = norma(sub(mi, ojo)),
        der = norma(cruz(ade, [0, 1, 0])),
        arr = cruz(der, ade),
        ro = (cam.rola || 0) * C.G2R;
      var d2 = add(mul(der, Math.cos(ro)), mul(arr, Math.sin(ro))),
        a2 = add(mul(arr, Math.cos(ro)), mul(der, -Math.sin(ro)));
      var ap = cam.ap || 0,
        an = hal(jj, 2) * 6.2832,
        ra = Math.sqrt((jj + 0.5) / N) * ap,
        lx = Math.cos(an) * ra,
        ly = Math.sin(an) * ra,
        px = N > 1 ? hal(jj, 2) - 0.5 : 0,
        py = N > 1 ? hal(jj, 3) - 0.5 : 0,
        o2 = add(ojo, add(mul(d2, lx), mul(a2, ly)));
      c.fov = cam.fov || 35;
      c.near = cam.cerca || 0.06;
      c.far = 7000;
      c.updateProjectionMatrix();
      var pe = c.projectionMatrix.elements;
      pe[8] += 2 * px / Wf - lx / dF * pe[0];
      pe[9] += 2 * py / Hf - ly / dF * pe[5] + 2 * (cam.baja || 0) / H;
      c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
      c.matrixWorld.set(d2[0], a2[0], -ade[0], o2[0], d2[1], a2[1], -ade[1], o2[1], d2[2], a2[2], -ade[2], o2[2], 0, 0, 0, 1);
      c.matrixWorldInverse.copy(c.matrixWorld).invert();
      c.matrixWorldAutoUpdate = false;
      u.uOjo.value.fromArray(o2);
      G.mCielo.uniforms.uInv.value.multiplyMatrices(c.matrixWorld, c.projectionMatrixInverse);
      G.mPolvo.uniforms.uDer.value.fromArray(d2);
      G.mPolvo.uniforms.uArr.value.fromArray(a2);
      // luces chicas
      for (i = 0; i < 2; i++) {
        var fo = (E.focos || [])[i];
        if (fo) {
          u.uFoco.value[i].set(fo.p[0], fo.p[1], fo.p[2], fo.alcance);
          u.uFocoC.value[i].copy(C.lin(fo.color, fo.k));
          if (fo.dir) {
            var df = norma(fo.dir);
            u.uFocoD.value[i].set(df[0], df[1], df[2], fo.cono == null ? 0.86 : fo.cono);
          } else u.uFocoD.value[i].set(0, 0, 0, -2);
        } else u.uFoco.value[i].w = 0;
      }
      G.lenteK = Math.tan((cam.fov || 35) * C.G2R / 2) / 0.3153;
      // quien esta en escena
      (E.actores || []).forEach(function (a, q) {
        ponerActor(q, a, a.F || C.esqueleto(a.pose), k, dets[q]);
      });
      for (i = (E.actores || []).length; i < G.pool.actor.length; i++) G.pool.actor[i].ver(false);
      for (var id in G.pool.obj) G.pool.obj[id].usado = false;
      (E.objetos || []).forEach(ponerObjeto);
      for (id in G.pool.obj) if (!G.pool.obj[id].usado) G.pool.obj[id].ver(false);
      // polvo
      var B = G.buf || (G.buf = {
        l: G.oPolvo.geometry.attributes.lugar.array,
        f: G.oPolvo.geometry.attributes.forma.array,
        c: G.oPolvo.geometry.attributes.tono.array,
        n: 0
      });
      B.n = 0;
      if (E.polvo) {
        E.polvo(function (x, y, z, tam, ang, asp, tipo, sem, cr, cg, cb, ca) {
          if (tipo === 1 && sem === 9) {
            var pk = E.cam.p;
            ca *= Math.min(1, Math.max(0, (Math.hypot(x - pk[0], y - pk[1], z - pk[2]) - 1.2) / 1.0));
          }
          if (tipo === 2) {
            var pc = E.cam.p,
              dc = Math.hypot(x - pc[0], y - pc[1], z - pc[2]);
            ca *= Math.min(1, Math.max(0, (dc - 0.7) / 0.6));
          }
          if (B.n >= G.MAXP || ca <= 0.002) return;
          var o = B.n * 4;
          B.l[o] = x;
          B.l[o + 1] = y;
          B.l[o + 2] = z;
          B.l[o + 3] = tam;
          B.f[o] = ang;
          B.f[o + 1] = asp;
          B.f[o + 2] = tipo;
          B.f[o + 3] = sem;
          B.c[o] = cr;
          B.c[o + 1] = cg;
          B.c[o + 2] = cb;
          B.c[o + 3] = ca;
          B.n++;
        }, {
          ojo: o2,
          ade: ade,
          der: d2,
          arr: a2
        });
      }
      G.oPolvo.geometry.instanceCount = B.n;
      G.oPolvo.visible = B.n > 0;
      ['lugar', 'forma', 'tono'].forEach(function (q) {
        G.oPolvo.geometry.attributes[q].needsUpdate = true;
      });
      // huellas (una vez por cuadro)
      if (k === 0) {
        var hs = E.huellas || [],
          hl = G.oHuella.geometry.attributes.lugar,
          hf = G.oHuella.geometry.attributes.forma,
          nh = Math.min(hs.length, G.MAXH),
          ar = E.areaHuellas || [ojo[0], ojo[2], 16];
        u.uHueA.value.set(ar[0], ar[1], ar[2], 0);
        for (i = 0; i < nh; i++) {
          var hh = hs[i];
          hl.array[i * 4] = hh.p[0];
          hl.array[i * 4 + 1] = hh.p[2];
          hl.array[i * 4 + 2] = hh.rumbo * C.G2R;
          hl.array[i * 4 + 3] = hh.k == null ? 1 : hh.k;
          hf.array[i * 4 + 1] = hh.lado || 1;
        }
        hl.needsUpdate = hf.needsUpdate = true;
        G.oHuella.geometry.instanceCount = nh;
        r.setRenderTarget(G.hue);
        r.setClearColor(0, 0);
        r.clear();
        if (nh) r.render(G.esHuella, G.orto);
        u.uHunde.value = E.hunde || 0;
      }
      var tx = 1.1 / 2048,
        gi = hal(k, 5) * 3.1416;
      u.uSomJ.value.set(Math.cos(gi) * tx * 0.7, Math.sin(gi) * tx * 0.7, -Math.sin(gi) * tx * 1.6, Math.cos(gi) * tx * 1.6);
      // sombra (se vuelve a dibujar cada dos fotos: entre una y otra no pasa ni un milisegundo)
      if (N < 4 || k % 2 === 0) {
        var so = E.sombra || [mi[0], mi[1], mi[2], 4],
          cs = G.camS,
          R = so[3],
          cen = [so[0], so[1], so[2]],
          px2 = 2 * R / 2048,
          sd = norma(cruz([0, 1, 0.001], sj)),
          sa2 = cruz(sj, sd);
        cen = add(add(mul(sd, Math.round(dot(cen, sd) / px2) * px2), mul(sa2, Math.round(dot(cen, sa2) / px2) * px2)), mul(sj, dot(cen, sj)));
        cs.left = -R;
        cs.right = R;
        cs.top = R;
        cs.bottom = -R;
        cs.near = 0.1;
        cs.far = 12 + R * 4;
        cs.updateProjectionMatrix();
        var po = add(cen, mul(sj, 6 + R * 2));
        cs.matrixAutoUpdate = false;
        cs.matrixWorld.set(sd[0], sa2[0], sj[0], po[0], sd[1], sa2[1], sj[1], po[1], sd[2], sa2[2], sj[2], po[2], 0, 0, 0, 1);
        cs.matrixWorldInverse.copy(cs.matrixWorld).invert();
        cs.matrixWorldAutoUpdate = false;
        u.uSomM.value.multiplyMatrices(cs.projectionMatrix, cs.matrixWorldInverse);
        encuadre('s', cs, true);
        r.setRenderTarget(G.som);
        r.setClearColor(0xffffff, 1);
        r.clear();
        u.uSom.value = null;
        r.render(G.sombra, cs);
        u.uSom.value = G.som.depthTexture;
      }
      // el cuadro
      r.setRenderTarget(G.hdr);
      r.setClearColor(0, 1);
      r.clear();
      encuadre('m', c, false);
      r.render(G.escena, c);
      G.mCopia.uniforms.uA.value = G.hdr.texture;
      G.mCopia.uniforms.uK.value = 1 / N;
      G.mCopia.uniforms.uTrozo.value.set(Wf / W, Hf / H, es < 1 ? -px / W : 0, es < 1 ? -py / H : 0);
      pasada(G.mCopia, G.acum);
    }
    // resplandor y revelado
    var R2 = Object.assign({
      exp: 1,
      bri: 0.3,
      vin: 0.45,
      sat: 1.0,
      grano: 0.018,
      contr: 0.3,
      umbral: 1.1
    }, video.revelado, to.revelado, est0.revelado);
    G.mBaja.uniforms.uA.value = G.acum.texture;
    G.mBaja.uniforms.uP.value.set(1 / W, 1 / H);
    G.mBaja.uniforms.uU.value = R2.umbral;
    pasada(G.mBaja, G.b1);
    var bor = function (a, b, dx, dy) {
      G.mBorra.uniforms.uA.value = a.texture;
      G.mBorra.uniforms.uP.value.set(dx, dy);
      pasada(G.mBorra, b);
    };
    bor(G.b1, G.b1b, 4 / W, 0);
    bor(G.b1b, G.b1, 0, 4 / H);
    bor(G.b1, G.b1b, 8 / W, 0);
    bor(G.b1b, G.b1, 0, 8 / H);
    G.mBaja.uniforms.uA.value = G.b1.texture;
    G.mBaja.uniforms.uP.value.set(4 / W, 4 / H);
    G.mBaja.uniforms.uU.value = 0;
    pasada(G.mBaja, G.b2);
    bor(G.b2, G.b2b, 16 / W, 0);
    bor(G.b2b, G.b2, 0, 16 / H);
    bor(G.b2, G.b2b, 34 / W, 0);
    bor(G.b2b, G.b2, 0, 34 / H);
    var V = G.mRevela.uniforms;
    V.uA.value = G.acum.texture;
    V.uB1.value = G.b1.texture;
    V.uB2.value = G.b2.texture;
    V.uExp.value = R2.exp;
    V.uBri.value = R2.bri;
    V.uVin.value = R2.vin;
    V.uSat.value = R2.sat;
    V.uGrano.value = R2.grano;
    V.uContr.value = R2.contr;
    V.uT.value = Math.round(T0 * 60) * 0.0137;
    V.uCalor.value = R2.calor || 0;
    V.uNitido.value = es < 0.99 ? 0.9 : 0;
    V.uCalorY.value = R2.calorY || 0.5;
    V.uFundido.value = R2.fundido == null ? 1 : R2.fundido;
    if (R2.sombraT) V.uSombraT.value.fromArray(R2.sombraT);
    if (R2.luzT) V.uLuzT.value.fromArray(R2.luzT);
    pasada(G.mRevela, null);
    return G.cv;
  }
  function proyectar(cam, p) {
    // (cam.baja corre la foto hacia abajo, en pixeles) -> [x, y] en pixeles del lienzo, z > 0 si esta delante
    var ade = norma(sub(cam.m, cam.p)),
      der = norma(cruz(ade, [0, 1, 0])),
      arr = cruz(der, ade),
      ro = (cam.rola || 0) * C.G2R,
      d2 = add(mul(der, Math.cos(ro)), mul(arr, Math.sin(ro))),
      a2 = add(mul(arr, Math.cos(ro)), mul(der, -Math.sin(ro))),
      d = sub(p, cam.p),
      z = dot(d, ade),
      f = H / 2 / Math.tan((cam.fov || 35) * C.G2R / 2);
    return [W / 2 + dot(d, d2) / z * f, H / 2 - dot(d, a2) / z * f + (cam.baja || 0), z, f / z];
  }
  function tomaDe(video, T) {
    var to = video.tomas[0];
    for (var i = 0; i < video.tomas.length; i++) if (T >= video.tomas[i].de - 1e-6) to = video.tomas[i];
    if (to.prepara && !to._lista) {
      to.prepara(to);
      to._lista = true;
    }
    return to;
  }
  function Lienzo(p) {
    var ref = React.useRef(null);
    React.useLayoutEffect(function () {
      if (!global.THREE || !ref.current) return;
      preparar();
      if (G.cv.parentNode !== ref.current) ref.current.appendChild(G.cv);
      var render = /\/render/.test(global.location.hash);
      dibujar(p.video, p.T, p.n || global.CINE_MUESTRAS || (render ? 8 : 2));
    });
    return React.createElement('div', {
      ref: ref,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: W,
        height: H,
        background: '#14110F'
      }
    });
  }
  C.GLSL_LUZ = LUZ;
  C.GLSL_OLA = GLSL_OLA;
  Object.assign(C, {
    preparar: preparar,
    dibujar: dibujar,
    Lienzo: Lienzo,
    juntar: juntar,
    tela: tela,
    terreno: terreno,
    trio: trio,
    proyectar: proyectar,
    tomaDe: tomaDe,
    conLetras: conLetras,
    dibujante: function () {
      return G;
    },
    ola: ola
  });
})(window);
