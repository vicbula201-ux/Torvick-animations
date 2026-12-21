/* GENERADO por compilar.js desde tor3d.jsx — no editar a mano. */
/* ============================================================
   TOR EN 3D (window.TOR3D): el mismo Tor de siempre con volumen.
   Cuerpo blanco con sombreado casi plano, contorno negro grueso (casco
   invertido), cara como la del Tor dibujado, short gris y el musculo que
   trabaja en amarillo. Se dibuja con three.js (window.THREE) en un <canvas>
   debajo de los rotulos, las X y el sello del reel.

   Uso:
     var vista = TOR3D.vista({
       figuras: [{ quien: 'tor' | 'novia' | 'passa' | 'zombi' | 'emmanuel', pose, musc, cara, ropa, pesas }],   // pesas: 'neutro' | 'prono' | [x,y,z] | { I, D } (una por mano)
       objetos: [{ tipo: 'banco' | 'barra' | 'polea' | ..., ... }],
       camara: { az, el, dist, y, dx, dz, fov, giro }
     });
     <TOR3D.Lienzo vista={vista} />              // dibuja el cuadro
     TOR3D.proyectar(vista, 'manoD')             // -> [x, y] en el lienzo 1080x1920
     TOR3D.proyectar(vista, 'm:pecho', 1)        // centro de un musculo de la figura 1
     TOR3D.esqueleto(pose)                       // las articulaciones (mundo)

   Pose (todo en el mundo: y arriba, el piso en y = 0, Tor mira a +z y mide ~2,06):
     cadera [x, y, z]; tronco [inclina, gira, ladea] en grados (inclina + = hacia
     adelante, 90 = acostado boca abajo, -90 = boca arriba); cabeza [mira arriba,
     gira, ladea] respecto del tronco; manoI / manoD y pieI / pieD (tobillos)
     [x, y, z]; codoI / codoD y rodillaI / rodillaD: hacia donde doblan, en el
     marco del cuerpo [afuera, arriba, adelante]; hombros { sube, junta };
     pies [inclinaI, inclinaD] (punta abajo +); respira -1..1.
   La pose vieja del remo (bisagra, remo, balanceo, rodillas) sigue andando.

   Musculos (musc): pecho, abdomen, oblicuos, dorsal, romboides, trapecio,
   lumbar, deltoides, biceps, triceps, gluteos, cuadriceps, isquios, gemelos;
   cada uno true / 'amarillo', 'rojo', 'gris' o 'claro'; brillo 0..1.
   Cara (cara): ojos 'normal' | 'cerrados' | 'x' | 'llanto' | 'grandes' |
   'rojos' | 'borracho' | 'corazon'; boca 'sonrisa' | 'triste' | 'recta' |
   'abierta' | 'o' | 'ondulada' | 'dientes'; cejas 'enojo' | 'triste' |
   'alzadas'; color { c: 'verde' | 'rojo' | 'amarillo', v }; mejillas; nariz
   'roja'; parpadeo 0..1.
   Ropa (ropa): { camiseta, mangas, short } con colores de la paleta (y 'caqui' para el short).
   El Dr. Emmanuel (quien 'emmanuel', colaboracion) va por defecto con { camiseta: 'negro', pijama: true,
   short: 'negro', pantalon: 'negro' }: la pijama medica de cuello en V, el pantalon largo, el estetoscopio
   (estetoscopio: false lo saca), el pin rojo, las gafas (gafas: false las saca), el reloj, el bigote fino y el candado.
   Barba (barba 0..1: de barba de dias, gris, a la del naufrago, oscura y larga) y audifonos (audifonos:
   true | 'uno', cuando se quito uno), para cualquier figura.
   Acabado (window.TOR3D_ACABADO, antes de dibujar): 'plano' (el de siempre, dos tonos casi
   planos), 'cel' (dibujo 2D pro: sombra marcada y un brillo duro en el musculo que trabaja) o
   'arcilla' (3D de estudio: sombreado suave, bordes que se oscurecen y brillo de vinilo).
   Camara: az (0 de frente, 90 de costado, 180 de espaldas), el, dist, y, dx, dz.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var ANCHO = 1080,
    ALTO = 1920;
  var INK = 0x14110F,
    YEL = 0xFFD400,
    GRY = 0xC9C3B8,
    BLANCO = 0xffffff,
    RED = 0xE03A2F,
    GRN = 0x16A06A;
  var G = 0.027; // grosor del contorno (en unidades del mundo; Tor mide ~2)
  var MOTOR = null;
  var SIN_FANTASMAS = true; // las copias difuminadas de las mancuernas se leian como video borroso (pedido del autor)
  // [base, sombra] de cada color con que se pinta un musculo o la ropa
  var TONOS = {
    amarillo: [YEL, 0xEBBE00],
    rojo: [RED, 0xB82A21],
    gris: [GRY, 0xB7AFA2],
    claro: [0xFFE680, 0xEBCB55],
    verde: [GRN, 0x0F7A50],
    blanco: [BLANCO, 0xF0ECE6],
    negro: [0x2B2623, INK],
    caqui: [0xBCAD86, 0x9F9069],
    // la piel del zombi (serie de zombis): el gris de la paleta con algo del verde
    zombi: [0x81B599, 0x6C9A80]
  };
  function tono(c) {
    return TONOS[c] || (c === true || c === 1 ? TONOS.amarillo : null);
  }

  /* ---------------- materiales: dos tonos y contorno ---------------- */
  function hex3(h) {
    return new global.THREE.Color(h);
  }
  function modoAcabado() {
    var a = global.TOR3D_ACABADO;
    return lookVivo() ? 3 : a === 'cel' ? 1 : a === 'arcilla' ? 2 : 0;
  }
  // el look vivo (prueba, diciembre de 2026; pedido del autor: "colores vivos, mas fluido, sin perder el estilo de Tor"):
  // window.TOR3D_LOOK = 'vivo' o reels.html?look=vivo
  function lookVivo() {
    return global.TOR3D_LOOK === 'vivo' || /[?&]look=vivo\b/.test(global.location && global.location.search || '');
  }
  // el sombreado de cada acabado (n en el espacio de la camara: z hacia la camara); sp = brillo del musculo
  var SOMBREADO = 'uniform float modo; uniform float spec; uniform float rimK;' + 'vec3 sombrear(vec3 n, vec3 base, vec3 sombra, float sp){ float l = dot(n, luz);' + ' if (modo < 0.5) return mix(sombra, base, smoothstep(-0.22, -0.1, l));' +
  // vivo: los mismos dos tonos, con la luz principal calida, la sombra que se tine de violeta (el cielo
  // la llena) y un filo de luz calida en el borde de la sombra (contraluz)
  ' if (modo > 2.5) { float k = smoothstep(-0.22, -0.1, l); vec3 fr = sombra * vec3(0.86, 0.86, 1.0) + vec3(0.0, 0.0, 0.03);' + '  vec3 c = mix(fr, base * vec3(1.0, 1.0, 0.975), k);' +
  // dos luces de contorno en los personajes: calida del lado de la luz, fria (violeta) del otro
  '  float fres = smoothstep(0.55, 0.95, 1.0 - max(n.z, 0.0)) * rimK;' + '  c = mix(c, vec3(1.0, 0.84, 0.48), fres * smoothstep(0.05, 0.6, -n.x) * 0.55);' + '  c = mix(c, vec3(0.58, 0.62, 1.0), fres * smoothstep(0.05, 0.6, n.x) * 0.5);' + '  float s = pow(max(dot(n, normalize(luz + vec3(0.0, 0.0, 1.0))), 0.0), 30.0);' + '  return c + vec3(1.0, 0.98, 0.88) * step(0.5, s) * sp * 0.55; }' + ' vec3 sm = sp > 0.0 ? mix(sombra, vec3(0.92, 0.55, 0.0), 0.45) : sombra * 0.9;' + ' float s = pow(max(dot(n, normalize(luz + vec3(0.0, 0.0, 1.0))), 0.0), 28.0);' + ' if (modo < 1.5) { vec3 c = mix(sm, base, smoothstep(0.0, 0.06, l)); return mix(c, vec3(1.0, 0.99, 0.9), step(0.5, s) * sp * 0.9); }' + ' float rim = 1.0 - max(n.z, 0.0); vec3 c = mix(sm, base, smoothstep(-0.5, 0.65, l)); c *= 1.0 - 0.1 * rim * rim;' + ' return c + vec3(1.0, 0.97, 0.85) * s * sp * 0.55; }';
  function toon(base, sombra) {
    var THREE = global.THREE;
    return new THREE.ShaderMaterial({
      uniforms: {
        base: {
          value: hex3(base)
        },
        sombra: {
          value: hex3(sombra)
        },
        brillo: {
          value: 0
        },
        colorBrillo: {
          value: hex3(0xFFF3A6)
        },
        luz: {
          value: new THREE.Vector3(-0.55, 0.75, 0.6).normalize()
        },
        modo: {
          value: modoAcabado()
        },
        spec: {
          value: 0
        },
        rimK: {
          value: 1
        }
      },
      vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 base; uniform vec3 sombra; uniform float brillo; uniform vec3 colorBrillo; uniform vec3 luz; varying vec3 vN;' + SOMBREADO + 'void main(){ vec3 c = sombrear(normalize(vN), base, sombra, spec); c = mix(c, colorBrillo, brillo); gl_FragColor = vec4(c, 1.0); }'
    });
  }
  // el short con los gluteos: la zona de cada gluteo (peso por vertice 'glu') se pinta sola cuando trabaja
  function toonGlu(base, sombra) {
    var THREE = global.THREE;
    return new THREE.ShaderMaterial({
      uniforms: {
        base: {
          value: hex3(base)
        },
        sombra: {
          value: hex3(sombra)
        },
        brillo: {
          value: 0
        },
        colorBrillo: {
          value: hex3(0xFFF3A6)
        },
        mus: {
          value: hex3(YEL)
        },
        musS: {
          value: hex3(0xEBBE00)
        },
        on: {
          value: 0
        },
        brilloMus: {
          value: 0
        },
        luz: {
          value: new THREE.Vector3(-0.55, 0.75, 0.6).normalize()
        },
        modo: {
          value: modoAcabado()
        },
        spec: {
          value: 0
        },
        rimK: {
          value: 1
        }
      },
      vertexShader: 'attribute float glu; varying vec3 vN; varying float vG; void main(){ vN = normalize(normalMatrix * normal); vG = glu; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 base; uniform vec3 sombra; uniform float brillo; uniform vec3 colorBrillo; uniform vec3 mus; uniform vec3 musS; uniform float on; uniform float brilloMus; uniform vec3 luz; varying vec3 vN; varying float vG;' + SOMBREADO + 'void main(){ vec3 n = normalize(vN); float g = on * smoothstep(0.2, 0.26, vG);' + 'vec3 c = mix(sombrear(n, base, sombra, 0.0), sombrear(n, mus, musS, 1.0), g); c = mix(c, colorBrillo, brillo + brilloMus * g); gl_FragColor = vec4(c, 1.0); }'
    });
  }
  function pintar(mat, c, mezcla) {
    var t = tono(c) || TONOS.blanco;
    if (mezcla) {
      var b = hex3(BLANCO).lerp(hex3(t[0]), mezcla.v),
        s = hex3(0xF0ECE6).lerp(hex3(t[1]), mezcla.v);
      mat.uniforms.base.value.copy(b);
      mat.uniforms.sombra.value.copy(s);
      return;
    }
    mat.uniforms.base.value.setHex(t[0]);
    mat.uniforms.sombra.value.setHex(t[1]);
  }
  function borde() {
    return new global.THREE.MeshBasicMaterial({
      color: INK,
      side: global.THREE.BackSide
    });
  }

  /* ---------------- piezas con su contorno ---------------- */
  function conBorde(geo, geoB, mat, escala, escalaB) {
    var THREE = global.THREE,
      g = new THREE.Group();
    var m = new THREE.Mesh(geo, mat);
    if (escala) m.scale.set(escala[0], escala[1], escala[2]);
    g.add(m);
    if (geoB) {
      var b = new THREE.Mesh(geoB, MOTOR.mat.borde);
      if (escalaB) b.scale.set(escalaB[0], escalaB[1], escalaB[2]);
      g.add(b);
    }
    g.userData.relleno = m;
    return g;
  }
  var ESFERA = null;
  function elipsoide(rx, ry, rz, mat, grosor) {
    var THREE = global.THREE,
      gg = grosor == null ? G : grosor;
    if (!ESFERA) ESFERA = new THREE.SphereGeometry(1, 40, 28);
    return conBorde(ESFERA, gg ? ESFERA : null, mat, [rx, ry, rz], [rx + gg, ry + gg, rz + gg]);
  }
  function capsula(r, largo, mat, grosor) {
    var THREE = global.THREE,
      gg = grosor == null ? G : grosor;
    var g = conBorde(new THREE.CapsuleGeometry(r, largo, 10, 28), gg ? new THREE.CapsuleGeometry(r + gg, largo, 10, 28) : null, mat);
    g.userData.largo = largo;
    return g;
  }
  function cilindro(r, h, lados, mat, grosor) {
    var THREE = global.THREE,
      gg = grosor == null ? G * 0.8 : grosor;
    var g = conBorde(new THREE.CylinderGeometry(r, r, h, lados), gg ? new THREE.CylinderGeometry(r + gg, r + gg, h + gg * 1.75, lados) : null, mat);
    g.userData.largo = h;
    return g;
  }
  function caja(w, h, d, mat, grosor) {
    var THREE = global.THREE,
      gg = grosor == null ? G * 0.8 : grosor;
    return conBorde(new THREE.BoxGeometry(w, h, d), gg ? new THREE.BoxGeometry(w + 2 * gg, h + 2 * gg, d + 2 * gg) : null, mat);
  }
  // rectangulo de esquinas redondas (para los cojines de los bancos)
  function rrect(w, h, r) {
    var THREE = global.THREE,
      s = new THREE.Shape(),
      x = -w / 2,
      y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  // cojin: ancho (x), alto (y), largo (z), con bordes redondeados
  function cojin(w, h, d, mat) {
    var THREE = global.THREE,
      b = Math.min(0.03, h * 0.3, w * 0.3);
    function geo(e) {
      var g = new THREE.ExtrudeGeometry(rrect(w + 2 * e - 2 * b, d + 2 * e - 2 * b, Math.min(0.05, (Math.min(w, d) - 2 * b) * 0.3)), {
        depth: Math.max(0.005, h + 2 * e - 2 * b),
        bevelEnabled: true,
        bevelThickness: b,
        bevelSize: b,
        bevelSegments: 3,
        curveSegments: 6
      });
      g.rotateX(-Math.PI / 2);
      g.center();
      return g;
    }
    return conBorde(geo(0), geo(G * 0.8), mat);
  }
  // cuerpo de revolucion con seccion eliptica: perfil [[y, r]], ez = profundidad / ancho
  function tuboEliptico(perfil, ez, extra, bulto) {
    var THREE = global.THREE,
      seg = bulto ? 96 : 48,
      pos = [],
      idx = [],
      pesos = [];
    if (bulto) {
      // perfil mas fino para que el bulto quede redondo
      var fino = [];
      perfil.forEach(function (p, i) {
        if (i === 0) {
          fino.push(p);
          return;
        }
        var q = perfil[i - 1],
          n = Math.max(1, Math.ceil(Math.abs(p[0] - q[0]) / 0.008));
        for (var k = 1; k <= n; k++) fino.push([q[0] + (p[0] - q[0]) * k / n, q[1] + (p[1] - q[1]) * k / n]);
      });
      perfil = fino;
    }
    perfil.forEach(function (p) {
      for (var j = 0; j <= seg; j++) {
        var a = j / seg * Math.PI * 2,
          r = p[1] + extra,
          b = bulto && p[1] > 0.01 ? bulto(p[0], a) : null,
          d = b ? b.d : 0;
        pos.push(Math.cos(a) * (r + d * 0.5), p[0], Math.sin(a) * (p[1] * ez + extra + d));
        pesos.push(b ? b.w : 0);
      }
    });
    for (var i = 0; i < perfil.length - 1; i++) {
      for (var j2 = 0; j2 < seg; j2++) {
        var a0 = i * (seg + 1) + j2,
          b0 = a0 + seg + 1;
        idx.push(a0, b0, a0 + 1, a0 + 1, b0, b0 + 1);
      }
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    if (bulto) geo.setAttribute('glu', new THREE.Float32BufferAttribute(pesos, 1));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }
  function tubo(perfil, ez, mat, bulto) {
    var ext = perfil.slice();
    ext.unshift([perfil[0][0] - G, 0.001]);
    ext.push([perfil[perfil.length - 1][0] + G, 0.001]);
    return conBorde(tuboEliptico(perfil, ez, 0, bulto), tuboEliptico(ext, ez, G, bulto), mat);
  }
  // los gluteos como parte del short: dos lobulos atras (a = 270 grados), con la raya del medio
  function bultoGluteos(q) {
    var atras = Math.PI * 1.5;
    return function (y, a) {
      var vy = y - q.yc,
        wy = Math.exp(-(vy * vy) / ((vy > 0 ? q.sup : q.sdn) * (vy > 0 ? q.sup : q.sdn)));
      var w = 0;
      [-1, 1].forEach(function (lado) {
        var da = a - (atras + lado * q.d);
        while (da > Math.PI) da -= 2 * Math.PI;
        while (da < -Math.PI) da += 2 * Math.PI;
        w = Math.max(w, Math.exp(-(da * da) / (q.sa * q.sa)) * wy);
      });
      return {
        d: q.A * w,
        w: w
      };
    };
  }
  function radioEn(perfil, y) {
    for (var i = 0; i < perfil.length - 1; i++) {
      var a = perfil[i],
        b = perfil[i + 1];
      if (y >= a[0] && y <= b[0]) return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]);
    }
    return 0;
  }
  // linea de tinta sobre una superficie (pectorales, sonrisa, rodillas)
  function trazo(puntos, r, mat) {
    var THREE = global.THREE;
    var curva = new THREE.CatmullRomCurve3(puntos.map(function (p) {
      return new THREE.Vector3(p[0], p[1], p[2]);
    }));
    return new THREE.Mesh(new THREE.TubeGeometry(curva, Math.max(8, puntos.length * 4), r, 8, false), mat || MOTOR.mat.tinta);
  }
  // brazo o pierna: radios [[t, r]] de un extremo (t 0) al otro (t 1), con puntas redondas
  function miembro(radios, largo, mat) {
    var r0 = radios[0][1],
      r1 = radios[radios.length - 1][1],
      perfil = [],
      i,
      a;
    for (i = 0; i <= 6; i++) {
      a = i / 6 * Math.PI / 2;
      perfil.push([-largo / 2 - r0 * Math.cos(a), Math.max(r0 * Math.sin(a), 0.002)]);
    }
    radios.forEach(function (q) {
      if (q[0] > 0 && q[0] < 1) perfil.push([-largo / 2 + largo * q[0], q[1]]);
    });
    for (i = 0; i <= 6; i++) {
      a = i / 6 * Math.PI / 2;
      perfil.push([largo / 2 + r1 * Math.sin(a), Math.max(r1 * Math.cos(a), 0.002)]);
    }
    var g = tubo(perfil, 1, mat);
    g.userData.largo = largo;
    g.userData.radios = radios;
    return g;
  }
  function radioMiembro(radios, t) {
    for (var i = 0; i < radios.length - 1; i++) {
      var a = radios[i],
        b = radios[i + 1];
      if (t >= a[0] && t <= b[0]) return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]);
    }
    return radios[radios.length - 1][1];
  }
  // la cabeza de Tor: un huevo, mas ancho arriba y angosto en la pera
  function angosta(y) {
    return y < 0 ? 1 - 0.2 * y * y : 1 - 0.04 * y * y;
  }
  function huevo(rx, ry, rz, mat) {
    var THREE = global.THREE,
      geo = new THREE.SphereGeometry(1, 48, 32),
      pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var k = angosta(pos.getY(i));
      pos.setX(i, pos.getX(i) * k);
      pos.setZ(i, pos.getZ(i) * k);
    }
    geo.computeVertexNormals();
    return conBorde(geo, geo, mat, [rx, ry, rz], [rx + G, ry + G, rz + G]);
  }

  /* ---------------- medidas de cada personaje ---------------- */
  var TIPOS = {
    tor: {
      torso: [[0.0, 0.238], [0.1, 0.228], [0.2, 0.24], [0.3, 0.278], [0.4, 0.305], [0.48, 0.314], [0.55, 0.304], [0.6, 0.282], [0.64, 0.245], [0.675, 0.192], [0.705, 0.135], [0.722, 0.088]],
      ez: 0.62,
      short: [[-0.13, 0.02], [-0.125, 0.155], [-0.09, 0.245], [-0.03, 0.272], [0.03, 0.272], [0.08, 0.264], [0.12, 0.258], [0.16, 0.254], [0.17, 0.02]],
      gluteo: {
        A: 0.026,
        d: 0.36,
        sa: 0.42,
        yc: -0.06,
        sup: 0.1,
        sdn: 0.075
      },
      cabeza: [0.135, 0.158, 0.145],
      ojoX: 0.052,
      brazo: [[0, 0.08], [0.45, 0.088], [1, 0.066]],
      ante: [[0, 0.068], [0.3, 0.071], [1, 0.054]],
      muslo: [[0, 0.07], [0.1, 0.122], [0.55, 0.106], [1, 0.08]],
      pierna: [[0, 0.078], [0.3, 0.086], [1, 0.056]],
      delt: 0.084,
      mano: 0.07,
      hx: 0.3,
      cx: 0.135,
      pernera: 0.148,
      finPernera: 0.4,
      cuello: 0.082
    },
    novia: {
      torso: [[0.0, 0.262], [0.1, 0.206], [0.18, 0.174], [0.26, 0.182], [0.34, 0.214], [0.42, 0.24], [0.5, 0.246], [0.56, 0.238], [0.6, 0.218], [0.635, 0.178], [0.665, 0.13], [0.688, 0.075]],
      ez: 0.62,
      short: [[-0.155, 0.02], [-0.152, 0.12], [-0.14, 0.2], [-0.115, 0.262], [-0.08, 0.308], [-0.03, 0.336], [0.03, 0.318], [0.08, 0.278], [0.12, 0.244], [0.15, 0.226], [0.16, 0.02]],
      gluteo: {
        A: 0.062,
        d: 0.42,
        sa: 0.45,
        yc: -0.075,
        sup: 0.11,
        sdn: 0.08
      },
      busto: [0.078, 0.07, 0.06],
      cabeza: [0.124, 0.148, 0.134],
      ojoX: 0.048,
      brazo: [[0, 0.062], [0.45, 0.064], [1, 0.05]],
      ante: [[0, 0.052], [0.3, 0.054], [1, 0.042]],
      muslo: [[0, 0.08], [0.1, 0.146], [0.5, 0.114], [1, 0.074]],
      pierna: [[0, 0.07], [0.3, 0.08], [1, 0.05]],
      delt: 0.07,
      mano: 0.058,
      hx: 0.24,
      cx: 0.138,
      pernera: 0,
      finPernera: 0,
      cuello: 0.064
    }
  };
  TIPOS.passa = TIPOS.tor; // Passa (el Passa Trainer): el cuerpo de Tor, con su pelo, sus cejas y su ropa (sin barba)
  TIPOS.zombi = TIPOS.tor; // los zombis de la serie: el cuerpo de Tor con la piel verde, la camiseta rota y una cicatriz
  TIPOS.emmanuel = TIPOS.tor; // el Dr. Emmanuel (colaboracion): el cuerpo de Tor con su pijama medica, gafas y estetoscopio
  TIPOS.cobra = TIPOS.tor; // la Cobra (caricatura, ¿y si deja el sofa?): pelo, barba corta, gafas transparentes y audifonos
  // Tor flaco (¿que prefieres?): el mismo Tor sin musculo, hombros angostos y brazos y piernas finitos
  TIPOS.flaco = Object.assign({}, TIPOS.tor, {
    torso: [[0.0, 0.205], [0.1, 0.198], [0.2, 0.202], [0.3, 0.214], [0.4, 0.226], [0.48, 0.23], [0.55, 0.226], [0.6, 0.214], [0.64, 0.192], [0.675, 0.158], [0.705, 0.114], [0.722, 0.076]],
    ez: 0.6,
    gluteo: {
      A: 0.012,
      d: 0.34,
      sa: 0.4,
      yc: -0.06,
      sup: 0.1,
      sdn: 0.075
    },
    brazo: [[0, 0.05], [0.45, 0.051], [1, 0.044]],
    ante: [[0, 0.047], [0.3, 0.049], [1, 0.04]],
    muslo: [[0, 0.058], [0.1, 0.088], [0.55, 0.078], [1, 0.062]],
    pierna: [[0, 0.058], [0.3, 0.064], [1, 0.046]],
    delt: 0.054,
    mano: 0.064,
    hx: 0.25,
    cx: 0.125,
    pernera: 0.132,
    cuello: 0.062
  });
  // la clase de figura (cada una con su lista en el motor)
  var CLASES = ['tor', 'novia', 'passa', 'zombi', 'emmanuel', 'cobra', 'flaco'];
  function clase(q) {
    return CLASES.indexOf(q) > 0 ? q : 'tor';
  }

  /* ---------------- una figura (Tor o la novia) ---------------- */
  function crearFigura(quien) {
    var THREE = global.THREE,
      m = MOTOR.mat,
      D = TIPOS[quien] || TIPOS.tor;
    var fig = {
      quien: quien,
      D: D,
      raiz: new THREE.Group(),
      p: {},
      mus: {},
      mats: {}
    };
    MOTOR.escena.add(fig.raiz);
    var p = fig.p,
      raiz = fig.raiz,
      mats = fig.mats;
    mats.piel = toon(BLANCO, 0xF0ECE6);
    mats.cabeza = toon(BLANCO, 0xF0ECE6);
    if (quien === 'zombi') {
      mats.piel = toon(TONOS.zombi[0], TONOS.zombi[1]);
      mats.cabeza = toon(TONOS.zombi[0], TONOS.zombi[1]);
    }
    mats.short = toon(GRY, 0xB7AFA2);
    mats.camiseta = toon(GRY, 0xB7AFA2);
    mats.pierna = quien === 'novia' ? mats.short : mats.piel;
    var musculo = function (nombre, obj) {
      if (!fig.mus[nombre]) {
        fig.mus[nombre] = {
          mat: toon(YEL, 0xEBBE00),
          objs: []
        };
        fig.mus[nombre].mat.uniforms.spec.value = 1;
      }
      if (obj) {
        obj.userData.relleno.material = fig.mus[nombre].mat;
        fig.mus[nombre].objs.push(obj);
      }
      return fig.mus[nombre];
    };
    var parche = function (nombre, rx, ry, rz) {
      var o = elipsoide(rx, ry, rz, m.blanco, 0.012);
      musculo(nombre, o);
      return o;
    };

    // tronco
    var TOR = D.torso,
      EZ = D.ez;
    p.torso = tubo(TOR, EZ, mats.piel);
    var surf = function (x, y, lado) {
      var r = radioEn(TOR, y);
      return lado * EZ * Math.sqrt(Math.max(r * r - x * x, 0.0001));
    };
    fig.surf = surf;
    [-1, 1].forEach(function (s) {
      var d = parche('dorsal', D.hx * 0.33, 0.17, 0.06);
      d.position.set(s * D.hx * 0.55, 0.34, surf(D.hx * 0.55, 0.34, -1) * 0.93);
      d.rotation.set(0.15, s * 0.5, s * -0.3);
      p.torso.add(d);
      var pe = parche('pecho', D.hx * 0.38, 0.062, 0.026);
      pe.position.set(s * D.hx * 0.4, 0.5, surf(D.hx * 0.4, 0.5, 1) * 0.985);
      pe.rotation.set(-0.15, s * 0.32, 0);
      // el trapecio tambien se ve de frente: la bajada del cuello al hombro
      var tz = parche('trapecio', 0.1, 0.03, 0.075);
      tz.position.set(s * 0.15, 0.636, -0.015);
      tz.rotation.set(0, 0, s * -0.55);
      p.torso.add(tz);
      p.torso.add(pe);
      var ob = parche('oblicuos', 0.05, 0.12, 0.08);
      var xr = radioEn(TOR, 0.22) * 0.86;
      ob.position.set(s * xr, 0.22, surf(xr, 0.22, 1) * 0.6);
      ob.rotation.set(0, s * 0.9, 0);
      p.torso.add(ob);
    });
    // la toalla al cuello (f.toalla): un rollo amarillo que rodea el cuello por detras, apoyado en el trapecio,
    // y cae a los dos lados del pecho (como la manguera del estetoscopio, sobre la superficie del torso)
    (function () {
      var sobreT = function (ang, y, off) {
        var a = ang * RAD,
          r = radioEn(TOR, y);
        return new THREE.Vector3(Math.cos(a) * (r + off), y, Math.sin(a) * (r * EZ + off));
      };
      var ruta = [[113, 0.34], [115, 0.44], [119, 0.54], [127, 0.62], [143, 0.675], [170, 0.7], [215, 0.71], [270, 0.712], [325, 0.71], [370, 0.7], [397, 0.675], [413, 0.62], [421, 0.54], [425, 0.44], [427, 0.34]];
      var curva = new THREE.CatmullRomCurve3(ruta.map(function (q) {
        return sobreT(q[0], q[1], 0.05);
      }));
      p.toalla = conBorde(new THREE.TubeGeometry(curva, 90, 0.034, 12, false), new THREE.TubeGeometry(curva, 90, 0.034 + G * 0.7, 12, false), m.amarillo);
      [0, 1].forEach(function (k) {
        // las puntas, cerradas y con su franja
        var q = ruta[k ? ruta.length - 1 : 0],
          c = sobreT(q[0], q[1], 0.05);
        var tapa = elipsoide(0.034, 0.02, 0.034, m.amarillo, 0.006);
        tapa.position.copy(c);
        p.toalla.add(tapa);
        var franja = cilindro(0.037, 0.016, 16, m.oscuro, 0.004);
        franja.position.set(c.x, c.y + 0.045, c.z);
        p.toalla.add(franja);
      });
      p.toalla.visible = false;
      p.torso.add(p.toalla);
    })();
    // el cinturon de pesas (f.cinto): una faja negra ancha en la cintura, con la hebilla amarilla adelante
    // (el video del cinturon, diciembre de 2026); va sobre el torso, justo encima del borde del short
    // (el short llega hasta y 0,17: mas abajo quedaba adentro del short y no se veia). Sigue al torso,
    // que se abre hacia arriba: mas angosto abajo que arriba.
    (function () {
      var hb = 0.12,
        y0 = 0.172,
        yb = y0 + hb / 2,
        gb = G * 0.75;
      var r0 = radioEn(TOR, y0) + 0.034,
        r1 = radioEn(TOR, y0 + hb) + 0.034,
        rb = (r0 + r1) / 2;
      p.cinto = conBorde(new THREE.CylinderGeometry(r1, r0, hb, 44, 1, true), new THREE.CylinderGeometry(r1 + gb, r0 + gb, hb + gb * 1.6, 44, 1, true), m.oscuro, [1, 1, EZ], [1, 1, EZ]);
      p.cinto.position.y = yb;
      var hebilla = caja(0.085, 0.085, 0.016, m.amarillo, 0.008);
      hebilla.position.set(0, 0, rb * EZ + 0.008);
      p.cinto.add(hebilla);
      var pasa = caja(0.03, 0.05, 0.012, m.oscuro, 0.005);
      pasa.position.set(0, 0, rb * EZ + 0.02);
      p.cinto.add(pasa);
      p.cinto.visible = false;
      p.torso.add(p.cinto);
    })();
    // la banda de pecho del pulsometro (f.banda): una cinta negra fina justo debajo del pecho, con el sensor
    // adelante (los videos de los relojes, diciembre de 2026: "en pesas, la banda de pecho mide mejor el pulso")
    (function () {
      var hb = 0.034,
        yb = 0.425,
        gb = G * 0.6,
        rb = radioEn(TOR, yb) + 0.012;
      p.banda = conBorde(new THREE.CylinderGeometry(rb, rb, hb, 44, 1, true), new THREE.CylinderGeometry(rb + gb, rb + gb, hb + gb * 1.6, 44, 1, true), m.oscuro, [1, 1, EZ], [1, 1, EZ]);
      p.banda.position.y = yb;
      var sensor = elipsoide(0.07, 0.032, 0.016, m.oscuro, 0.006);
      sensor.position.set(0, 0, rb * EZ + 0.01);
      p.banda.add(sensor);
      var luz = elipsoide(0.012, 0.012, 0.006, m.amarillo, 0.003);
      luz.position.set(0.035, 0.004, rb * EZ + 0.026);
      p.banda.add(luz);
      p.banda.visible = false;
      p.torso.add(p.banda);
    })();
    // la panza que crece (panza 0..1): un ovalo blanco al frente
    p.panza = elipsoide(0.2, 0.17, 0.12, mats.piel);
    p.panza.position.set(0, 0.2, surf(0, 0.2, 1) * 0.55);
    p.panza.visible = false;
    p.torso.add(p.panza);
    var ab = parche('abdomen', 0.095, 0.16, 0.04);
    ab.position.set(0, 0.24, surf(0, 0.24, 1) * 0.94);
    p.torso.add(ab);
    // con el cinturon puesto el abdomen encendido sube y se achica (si no, se ve encima del cinturon)
    p.abdomen = ab;
    ab.userData.normal = [0.24, surf(0, 0.24, 1) * 0.94];
    ab.userData.conCinto = [0.37, surf(0, 0.37, 1) * 0.94];
    // los cuadritos del abdomen, solo cuando se enciende
    [0.06, 0.0, -0.06].forEach(function (y) {
      ab.add(trazo([[-0.07, y, 0.038], [0, y - 0.006, 0.042], [0.07, y, 0.038]], 0.006));
    });
    ab.add(trazo([[0, 0.13, 0.037], [0, 0, 0.042], [0, -0.13, 0.037]], 0.006));
    var ro = parche('romboides', D.hx * 0.35, 0.07, 0.045);
    ro.position.set(0, 0.5, surf(0, 0.5, -1) * 0.97);
    p.torso.add(ro);
    var tr = parche('trapecio', D.hx * 0.55, 0.06, 0.05);
    tr.position.set(0, 0.615, surf(0, 0.6, -1) * 0.8);
    tr.rotation.set(0.7, 0, 0);
    p.torso.add(tr);
    var lu = parche('lumbar', 0.11, 0.08, 0.04);
    lu.position.set(0, 0.13, surf(0, 0.13, -1) * 0.95);
    p.torso.add(lu);
    if (quien !== 'novia') {
      [-1, 1].forEach(function (s) {
        var pts = [];
        for (var i = 0; i <= 10; i++) {
          var x = s * (0.03 + 0.21 * i / 10),
            y = 0.44 - 0.05 * Math.sin(Math.PI * i / 10);
          pts.push([x, y, surf(x, y, 1) + 0.004]);
        }
        p.torso.add(trazo(pts, 0.011));
        // la tetilla: un punto chico arriba de la linea del pecho
        var tx = s * 0.138,
          ty = 0.418;
        var te = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), m.tinta);
        te.scale.set(0.013, 0.013, 0.006);
        te.position.set(tx, ty, surf(tx, ty, 1) + 0.001);
        te.lookAt(tx * 3, ty, surf(tx, ty, 1) * 3);
        p.torso.add(te);
      });
      // el six pack: la linea del medio y tres pares de cuadritos (siempre se ven)
      var enT = function (x, y) {
        return [x, y, surf(x, y, 1) + 0.003];
      };
      var med = [];
      for (var k = 0; k <= 8; k++) med.push(enT(0, 0.185 + 0.2 * k / 8));
      p.torso.add(trazo(med, 0.0068));
      [0.235, 0.29, 0.345].forEach(function (y) {
        [-1, 1].forEach(function (s) {
          var q = [];
          for (var k = 0; k <= 6; k++) {
            var x = s * (0.012 + 0.075 * k / 6);
            q.push(enT(x, y - 0.006 * Math.sin(Math.PI * k / 6)));
          }
          p.torso.add(trazo(q, 0.0062));
        });
      });
      // el borde de los oblicuos (la V que baja al short)
      [-1, 1].forEach(function (s) {
        var q = [];
        for (var k = 0; k <= 6; k++) {
          var u = k / 6;
          q.push(enT(s * (0.125 - 0.04 * u), 0.37 - 0.19 * u));
        }
        p.torso.add(trazo(q, 0.006, m.linea));
      });
    }
    raiz.add(p.torso);
    // short (o la calza de la novia)
    mats.shortG = toonGlu(GRY, 0xB7AFA2);
    p.short = tubo(D.short, 0.68, mats.shortG, bultoGluteos(D.gluteo));
    raiz.add(p.short);
    p.cinturon = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 48), m.tinta);
    var rc = radioEn(D.short, 0.095);
    p.cinturon.rotation.x = Math.PI / 2;
    p.cinturon.scale.set(rc + 0.004, (rc + 0.004) * 0.68, 1);
    p.cinturon.position.y = 0.095;
    p.short.add(p.cinturon);
    // los gluteos: el short (o la calza) tiene dos lobulos atras; se pintan desde el shader cuando trabajan.
    // objs: dos marcas invisibles en el centro de cada uno (para proyectar 'm:gluteos')
    musculo('gluteos', null);
    fig.mus.gluteos.esPieza = true;
    fig.mus.gluteos.base = 'short';
    [-1, 1].forEach(function (s) {
      var gq = D.gluteo,
        a = Math.PI * 1.5 + s * gq.d,
        rg = radioEn(D.short, gq.yc);
      var ancla = new THREE.Object3D();
      ancla.position.set(Math.cos(a) * (rg + gq.A * 0.5), gq.yc, Math.sin(a) * (rg * 0.68 + gq.A));
      ancla.userData.relleno = {
        material: null
      };
      p.short.add(ancla);
      fig.mus.gluteos.objs.push(ancla);
    });
    if (quien === 'novia') {
      // la raya del medio, corta y fina
      var rq = [],
        ym;
      for (var k = 0; k <= 5; k++) {
        ym = -0.015 - 0.1 * k / 5;
        rq.push([0, ym, -(radioEn(D.short, ym) * 0.68 + D.gluteo.A * 0.42 * Math.exp(-Math.pow((ym - D.gluteo.yc) / (ym > D.gluteo.yc ? D.gluteo.sup : D.gluteo.sdn), 2))) - 0.002]);
      }
      p.short.add(trazo(rq, 0.0042));
    }
    // la camiseta (solo si lleva ropa)
    var perfC = TOR.filter(function (q) {
      return q[0] >= 0.08 && q[0] <= 0.645;
    }).map(function (q) {
      return [q[0], q[1] + 0.016];
    });
    p.camiseta = tubo(perfC, EZ + 0.02, mats.camiseta);
    p.camiseta.visible = false;
    raiz.add(p.camiseta);
    if (quien === 'zombi') {
      // la camiseta rota: agujeros en zigzag con la piel a la vista y el ruedo deshilachado
      var fzC = function (x, y, lado) {
        var r = radioEn(TOR, y) + 0.016;
        return lado * (EZ + 0.02) * Math.sqrt(Math.max(r * r - x * x, 0.0001));
      };
      [[0.1, 0.3, 1, 0.055], [-0.12, 0.5, 1, 0.042], [0.06, 0.42, -1, 0.065], [-0.14, 0.19, 1, 0.036], [-0.1, 0.24, -1, 0.045]].forEach(function (q, i) {
        var sh = new THREE.Shape(),
          pts = [];
        for (var k = 0; k < 14; k++) {
          var a = k / 14 * Math.PI * 2,
            r = q[3] * (k % 2 ? 0.6 : 1) * (0.85 + 0.3 * azar(i * 31 + k));
          pts.push([Math.cos(a) * r, Math.sin(a) * r * 1.25]);
        }
        sh.moveTo(pts[0][0], pts[0][1]);
        pts.slice(1).forEach(function (p2) {
          sh.lineTo(p2[0], p2[1]);
        });
        sh.lineTo(pts[0][0], pts[0][1]);
        var hueco = new THREE.Group();
        hueco.add(new THREE.Mesh(new THREE.ShapeGeometry(sh), mats.piel));
        hueco.add(trazo(pts.concat([pts[0]]).map(function (p2) {
          return [p2[0], p2[1], 0.001];
        }), 0.0042));
        var z0 = fzC(q[0], q[1], q[2]);
        hueco.position.set(q[0], q[1], z0 + q[2] * 0.005);
        hueco.lookAt(q[0] * 3, q[1], z0 * 3);
        p.camiseta.add(hueco);
      });
      [0.2, 0.75, 1.3, 2.0, 2.6, 3.3, 3.9, 4.5, 5.2, 5.8].forEach(function (a, i) {
        var r = radioEn(TOR, 0.09) + 0.016,
          h = 0.05 + 0.04 * azar(i + 50);
        var d = conBorde(new THREE.ConeGeometry(0.03, h, 4), new THREE.ConeGeometry(0.03 + 0.012, h + 0.024, 4), mats.camiseta);
        d.rotation.x = Math.PI;
        d.position.set(Math.cos(a) * r, 0.085 - h / 2, Math.sin(a) * r * (EZ + 0.02));
        p.camiseta.add(d);
      });
    }
    // la novia: top deportivo amarillo
    if (quien === 'novia') {
      var perfT = TOR.filter(function (q) {
        return q[0] >= 0.36 && q[0] <= 0.6;
      }).map(function (q) {
        return [q[0], q[1] + 0.014];
      });
      perfT.unshift([0.36, radioEn(TOR, 0.36) + 0.014]);
      p.top = tubo(perfT, EZ + 0.03, m.amarillo);
      p.torso.add(p.top);
      [-1, 1].forEach(function (s) {
        var bq = D.busto,
          bx = s * 0.082,
          by = 0.47;
        var bu = elipsoide(bq[0], bq[1], bq[2], m.amarillo, 0.016);
        bu.position.set(bx, by, surf(bx, by, 1) * 0.78 + 0.02);
        bu.rotation.set(0.1, s * 0.25, 0);
        p.torso.add(bu);
      });
    }
    if (quien === 'passa') {
      // la medalla del profe (la del logo), colgada sobre la musculosa
      var fz = function (x, y) {
        return surf(x, y, 1) * (EZ + 0.02) / EZ + 0.016;
      };
      var zm = fz(0, 0.44) + 0.012;
      var med = cilindro(0.05, 0.014, 32, m.amarillo);
      med.rotation.x = Math.PI / 2;
      med.position.set(0, 0.44, zm);
      p.torso.add(med);
      // la P del Passa, dibujada con trazo sobre la medalla
      var pP = [[-0.012, 0.418], [-0.012, 0.462], [0.004, 0.462]];
      for (var a2 = 0; a2 <= 8; a2++) {
        var an2 = Math.PI / 2 - Math.PI * a2 / 8;
        pP.push([0.004 + 0.012 * Math.cos(an2), 0.451 + 0.011 * Math.sin(an2)]);
      }
      pP.push([-0.012, 0.44]);
      p.torso.add(trazo(pP.map(function (q) {
        return [q[0], q[1], zm + 0.009];
      }), 0.0055));
      [-1, 1].forEach(function (s) {
        var cord = cilindro(0.009, 1, 8, m.tinta, 0);
        cord.userData.largo = 1;
        p.torso.add(cord);
        entre(cord, v(s * 0.1, 0.7, fz(s * 0.1, 0.66) + 0.01), v(s * 0.014, 0.492, zm));
      });
    }
    if (quien === 'emmanuel') medico(fig, quien);
    p.cuello = capsula(D.cuello, 0.12, mats.piel);
    raiz.add(p.cuello);

    // cabeza y cara
    var cx = D.cabeza[0],
      cy = D.cabeza[1],
      cz = D.cabeza[2];
    var enCara = function (x, y) {
      var k = angosta(y / cy);
      return cz * k * Math.sqrt(Math.max(1 - x / (cx * k) * (x / (cx * k)) - y / cy * (y / cy), 0.01)) + 0.003;
    };
    fig.enCara = enCara;
    p.cabeza = new THREE.Group();
    p.cabeza.add(huevo(cx, cy, cz, mats.cabeza));
    [-1, 1].forEach(function (s) {
      var o = elipsoide(0.024, 0.05, 0.036, mats.cabeza, 0.014);
      o.position.set(s * (cx + 0.008), -0.012, -0.012);
      p.cabeza.add(o);
    });
    fig.cara = construirCara(fig, enCara);
    if (quien === 'novia') {
      // pelo negro: casquete arriba y atras, y la cola de caballo
      var pelo = m.pelo;
      var casq = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.42), pelo);
      casq.scale.set(cx + 0.018, cy + 0.02, cz + 0.018);
      casq.position.y = 0.006;
      p.cabeza.add(casq);
      var nuca = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, Math.PI, Math.PI, Math.PI * 0.3, Math.PI * 0.48), pelo);
      nuca.scale.set(cx + 0.016, cy + 0.016, cz + 0.016);
      p.cabeza.add(nuca);
      // pestanas
      [-1, 1].forEach(function (s) {
        var x0 = s * (D.ojoX + 0.014),
          y0 = 0.024;
        p.cabeza.add(trazo([[x0, y0, enCara(x0, y0)], [x0 + s * 0.016, y0 + 0.014, enCara(x0 + s * 0.016, y0 + 0.014) - 0.004]], 0.0055));
      });
      p.cola = [0.058, 0.066, 0.06, 0.045].map(function (r) {
        var c = elipsoide(r, r * 1.35, r, m.pelo, 0);
        raiz.add(c);
        return c;
      });
      p.colita = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.012, 8, 20), m.amarillo);
      raiz.add(p.colita);
    }
    var ex2 = D.ojoX;
    if (quien === 'passa') {
      // Passa: el copete (pelo corto arriba y atras, y el jopo hacia arriba y al costado) y las cejas
      // gruesas, como en su logo (sin barba ni bigote: lo pidio el)
      var pl = m.pelo;
      var tapa = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.33), pl);
      tapa.scale.set(cx + 0.016, cy + 0.024, cz + 0.016);
      tapa.position.y = 0.008;
      p.cabeza.add(tapa);
      // (en SphereGeometry phi 0 = -x, pi/2 = adelante, pi = +x, 3pi/2 = atras)
      var atras = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, Math.PI * 0.98, Math.PI * 1.04, Math.PI * 0.2, Math.PI * 0.38), pl);
      atras.scale.set(cx + 0.012, cy + 0.012, cz + 0.012);
      p.cabeza.add(atras);
      var jopo = elipsoide(0.088, 0.05, 0.072, pl, 0.012);
      jopo.position.set(-0.012, cy * 0.9, cz * 0.32);
      jopo.rotation.set(-0.55, 0, 0.18);
      p.cabeza.add(jopo);
      var jopo2 = elipsoide(0.06, 0.036, 0.05, pl, 0.01);
      jopo2.position.set(0.045, cy * 0.86, cz * 0.48);
      jopo2.rotation.set(-0.7, 0, -0.35);
      p.cabeza.add(jopo2);
      // (sin barba ni bigote: pedido de Passa) las cejas gruesas, un poco bajadas hacia el centro
      [-1, 1].forEach(function (s) {
        p.cabeza.add(trazo([[s * (ex2 + 0.03), 0.06, enCara(s * (ex2 + 0.03), 0.06)], [s * (ex2 - 0.024), 0.05, enCara(s * (ex2 - 0.024), 0.05)]], 0.011));
      });
    }
    if (quien === 'emmanuel') caraMedico(fig, enCara);
    if (quien === 'cobra') caraCobra(fig, enCara);else if (quien === 'tor' || quien === 'flaco') {
      gafasCobra(fig);
      p.gafasSolo = true;
    }
    if (quien === 'zombi') {
      // la cicatriz cosida en la frente
      var cic = [];
      for (var ci = 0; ci <= 8; ci++) {
        var xc = -0.075 + 0.14 * ci / 8,
          yc = 0.1 + 0.012 * Math.sin(ci * 1.3);
        cic.push([xc, yc, enCara(xc, yc)]);
      }
      p.cabeza.add(trazo(cic, 0.0055));
      [-0.05, -0.02, 0.012, 0.042].forEach(function (xc) {
        var yc = 0.1 + 0.012 * Math.sin((xc + 0.075) / 0.14 * 8 * 1.3);
        p.cabeza.add(trazo([[xc - 0.004, yc + 0.016, enCara(xc - 0.004, yc + 0.016)], [xc + 0.004, yc - 0.016, enCara(xc + 0.004, yc - 0.016)]], 0.0045));
      });
    }
    // la barba del naufrago (f.barba 0..1: crece con los dias) y los audifonos (f.audifonos: true | 'uno')
    (function () {
      var pl = toon(0x2B2623, INK);
      pl.side = THREE.DoubleSide;
      p.matBarba = pl;
      var bg = new THREE.Group();
      p.barba = bg;
      p.cabeza.add(bg);
      // la barba: un casco que va de oreja a oreja por la mandibula; en los costados sube hasta las
      // patillas y adelante empieza debajo de la boca (la boca queda a la vista)
      var geo = new THREE.PlaneGeometry(1, 1, 36, 10),
        pos = geo.attributes.position;
      for (var i = 0; i < pos.count; i++) {
        var ph = Math.PI / 2 + pos.getX(i) * 3.2,
          u = pos.getY(i) + 0.5,
          fr = Math.pow(Math.cos(ph - Math.PI / 2), 2);
        var th0 = Math.PI * (0.5 + 0.255 * fr),
          th = th0 + (1 - u) * (Math.PI * 0.985 - th0);
        var y = Math.cos(th),
          k = angosta(y);
        pos.setXYZ(i, -Math.cos(ph) * Math.sin(th) * k, y, Math.sin(ph) * Math.sin(th) * k);
      }
      geo.computeVertexNormals();
      p.barbaMenton = new THREE.Mesh(geo, pl);
      bg.add(p.barbaMenton);
      p.barbaPatillas = [];
      p.barbaBulto = elipsoide(0.085, 0.07, 0.07, pl, 0.012);
      bg.add(p.barbaBulto);
      p.bigote = [-1, 1].map(function (s) {
        var b = elipsoide(0.038, 0.012, 0.016, pl, 0.008);
        b.position.set(s * 0.03, -0.066, enCara(s * 0.03, -0.066) + 0.004);
        b.rotation.z = -s * 0.28;
        bg.add(b);
        return b;
      });
      bg.visible = false;
      var au = new THREE.Group();
      p.audifonos = au;
      p.cabeza.add(au);
      var arco = new THREE.Mesh(new THREE.TorusGeometry(1, 0.075, 10, 32, Math.PI), m.oscuro);
      arco.scale.set(cx + 0.03, cy + 0.035, 0.16);
      arco.position.set(0, -0.012, -0.012);
      au.add(arco);
      p.copas = [-1, 1].map(function (s) {
        var c = cilindro(0.046, 0.034, 24, m.oscuro, 0.01);
        c.rotation.z = Math.PI / 2;
        c.position.set(s * (cx + 0.026), -0.016, -0.012);
        au.add(c);
        return c;
      });
      au.visible = false;
    })();
    raiz.add(p.cabeza);

    // brazos y piernas
    ['I', 'D'].forEach(function (L) {
      p['delt' + L] = elipsoide(D.delt, D.delt * 1.02, D.delt * 1.02, mats.piel);
      raiz.add(p['delt' + L]);
      musculo('deltoides', null);
      fig.mus.deltoides.objs.push(p['delt' + L]);
      fig.mus.deltoides.esPieza = true;
      p['brazo' + L] = miembro(D.brazo, 0.41, mats.piel);
      raiz.add(p['brazo' + L]);
      if (quien !== 'novia') {
        var bi = [],
          rb = radioMiembro(D.brazo, 0.45) + 0.003;
        for (var j = 0; j <= 6; j++) {
          var an = -0.5 + j / 6;
          bi.push([Math.sin(an) * rb, -0.06 + 0.13 * j / 6, Math.cos(an) * rb]);
        }
        p['brazo' + L].add(trazo(bi, 0.0075, m.linea));
      }
      var rB = radioMiembro(D.brazo, 0.5);
      var b1 = parche('biceps', rB * 0.7, 0.12, 0.04);
      b1.position.set(0, 0.03, rB * 0.86);
      p['brazo' + L].add(b1);
      var t1 = parche('triceps', rB * 0.72, 0.14, 0.04);
      t1.position.set(0, -0.0, -rB * 0.86);
      p['brazo' + L].add(t1);
      p['manga' + L] = cilindro(radioMiembro(D.brazo, 0.1) + 0.022, 0.17, 32, mats.camiseta);
      p['manga' + L].visible = false;
      raiz.add(p['manga' + L]);
      p['ante' + L] = miembro(D.ante, 0.39, mats.piel);
      raiz.add(p['ante' + L]);
      if (quien === 'emmanuel' && L === 'D') {
        // el reloj negro en la muneca (como en sus fotos): la correa y la pantalla del lado de afuera
        var rw = radioMiembro(D.ante, 0.78),
          yw = -0.195 + 0.39 * 0.78;
        var correa = cilindro(rw + 0.006, 0.034, 24, m.oscuro, 0.007);
        correa.position.y = yw;
        p['ante' + L].add(correa);
        var pant = caja(0.016, 0.05, 0.044, m.oscuro, 0.007);
        pant.position.set(-(rw + 0.014), yw, 0);
        p['ante' + L].add(pant);
      }
      if (quien !== 'novia') {
        // los relojes deportivos (f.relojes = { I, D }: 'redondo' o 'cuadrado'; los videos de los relojes, diciembre
        // de 2026). Dibujos genericos, sin logos: el redondo con sus cinco botones (como un reloj de entrenamiento)
        // y el cuadrado con la corona (como un reloj inteligente). La cara mira hacia +x del grupo; posarFigura
        // gira el grupo alrededor del antebrazo para que la cara quede hacia afuera y arriba.
        var rr = radioMiembro(D.ante, 0.8),
          yr = -0.195 + 0.39 * 0.8;
        var redondo = new THREE.Group();
        redondo.position.y = yr;
        var corR = cilindro(rr + 0.005, 0.042, 24, m.oscuro, 0.006);
        redondo.add(corR);
        var cajaR = cilindro(0.04, 0.02, 32, m.oscuro, 0.007);
        cajaR.rotation.z = Math.PI / 2;
        cajaR.position.x = rr + 0.012;
        redondo.add(cajaR);
        var pantR = cilindro(0.031, 0.004, 32, m.tinta, 0);
        pantR.rotation.z = Math.PI / 2;
        pantR.position.x = rr + 0.023;
        redondo.add(pantR);
        var aro = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.0035, 8, 40, Math.PI * 1.5), m.amarillo);
        aro.rotation.y = Math.PI / 2;
        aro.position.x = rr + 0.026;
        redondo.add(aro);
        [[-0.022, 1], [0.0, 1], [0.022, 1], [-0.014, -1], [0.014, -1]].forEach(function (bq) {
          var bo = caja(0.008, 0.01, 0.01, m.gris, 0.003);
          bo.position.set(rr + 0.012, bq[0] * 0.9 + 0.001, bq[1] * 0.041);
          redondo.add(bo);
        });
        redondo.visible = false;
        p['ante' + L].add(redondo);
        p['relojR' + L] = redondo;
        var cuadrado = new THREE.Group();
        cuadrado.position.y = yr;
        var corC = cilindro(rr + 0.005, 0.04, 24, m.gris, 0.006);
        cuadrado.add(corC);
        var cajaC = caja(0.016, 0.07, 0.056, m.gris, 0.007);
        cajaC.position.x = rr + 0.01;
        cuadrado.add(cajaC);
        var pantC = caja(0.003, 0.058, 0.044, m.tinta, 0);
        pantC.position.x = rr + 0.0185;
        cuadrado.add(pantC);
        var aroC = new THREE.Mesh(new THREE.TorusGeometry(0.013, 0.0032, 8, 32), m.verde);
        aroC.rotation.y = Math.PI / 2;
        aroC.position.x = rr + 0.021;
        cuadrado.add(aroC);
        var corona = cilindro(0.007, 0.008, 16, m.gris, 0.003);
        corona.position.set(rr + 0.01, 0.014, 0.032);
        corona.rotation.x = Math.PI / 2;
        cuadrado.add(corona);
        cuadrado.visible = false;
        p['ante' + L].add(cuadrado);
        p['relojC' + L] = cuadrado;
        // las munequeras amarillas (f.munequeras; HYROX): una banda en cada muneca
        var mw = cilindro(rr + 0.012, 0.06, 24, m.amarillo, 0.007);
        mw.position.y = -0.195 + 0.39 * 0.86;
        mw.visible = false;
        p['ante' + L].add(mw);
        p['muneca' + L] = mw;
      }
      p['mano' + L] = elipsoide(D.mano, D.mano * 1.03, D.mano, quien === 'passa' ? m.oscuro : mats.piel);
      raiz.add(p['mano' + L]); // Passa: guantes
      p['muslo' + L] = miembro(D.muslo, 0.43, mats.pierna);
      raiz.add(p['muslo' + L]);
      var rM = radioMiembro(D.muslo, 0.62);
      var q1 = parche('cuadriceps', rM * 0.72, 0.15, 0.045);
      q1.position.set(0, 0.07, rM * 0.86);
      p['muslo' + L].add(q1);
      var i1 = parche('isquios', rM * 0.72, 0.15, 0.045);
      i1.position.set(0, 0.07, -rM * 0.86);
      p['muslo' + L].add(i1);
      if (D.pernera && quien !== 'emmanuel') {
        p['pernera' + L] = cilindro(D.pernera, 0.2, 32, mats.short);
        raiz.add(p['pernera' + L]);
      }
      p['pierna' + L] = miembro(D.pierna, 0.43, mats.pierna);
      raiz.add(p['pierna' + L]);
      var rP = radioMiembro(D.pierna, 0.3);
      var g1 = parche('gemelos', rP * 0.7, 0.11, 0.04);
      g1.position.set(0, -0.1, -rP * 0.86);
      p['pierna' + L].add(g1);
      if (quien !== 'novia') {
        // la marca de la rodilla (una U chica al frente)
        var ro2 = [];
        for (var q = 0; q <= 8; q++) {
          var xr2 = -0.034 + 0.068 * q / 8;
          ro2.push([xr2, -0.215 + 0.045 - 0.016 * Math.sin(Math.PI * q / 8), Math.sqrt(Math.max(0.079 * 0.079 - xr2 * xr2, 0)) + 0.002]);
        }
        p['pierna' + L].add(trazo(ro2, 0.0075));
      }
      p['pie' + L] = new THREE.Group();
      var z = elipsoide(0.105, 0.056, 0.175, quien === 'zombi' ? m.gris : m.blanco);
      z.position.set(0, 0.012, 0.06);
      p['pie' + L].add(z);
      var suela = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.022, 0.33), m.tinta);
      suela.position.set(0, -0.036, 0.06);
      p['pie' + L].add(suela);
      raiz.add(p['pie' + L]);
      // cada mano con su mancuerna y su color (pesaColor { I, D }) y su tamano (pesaTam { I, D }: 1.4 pesada, 0.7 liviana)
      fig.mats['disco' + L] = toon(GRY, 0xB7AFA2);
      p['pesa' + L] = mancuerna(fig.mats['disco' + L], m.blanco, true);
      p['pesa' + L].visible = false;
      raiz.add(p['pesa' + L]);
    });
    // copias difuminadas de las mancuernas (desenfoque de movimiento)
    p.fantasmas = [];
    for (var k = 0; k < 6; k++) {
      var f = mancuerna(m.fantasma[k % 3], m.fantasma[k % 3], false);
      f.visible = false;
      raiz.add(f);
      p.fantasmas.push(f);
    }
    // sombra suave en el piso
    p.sombra = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.5), m.sombra);
    p.sombra.rotation.x = -Math.PI / 2;
    p.sombra.position.y = 0.003;
    raiz.add(p.sombra);
    return fig;
  }

  /* el Dr. Emmanuel (colaboracion, diciembre de 2026; pidio "una pijama negra de medico", sin bata: "yo siempre
     ando es asi"): la pijama de cuello en V con mangas cortas y bolsillo, el pantalon largo y suelto, el
     estetoscopio alrededor del cuello (manguera gris, campana a un lado y olivas al otro) y el pin rojo con la
     cruz. Todo cuelga de p.pijama, que se mueve con el tronco. */
  var PIJAMA = [[-0.07, 0.31], [-0.03, 0.308], [0.03, 0.302], [0.1, 0.295], [0.18, 0.295], [0.26, 0.303], [0.34, 0.317], [0.42, 0.329], [0.48, 0.333], [0.55, 0.325], [0.6, 0.306], [0.64, 0.273], [0.67, 0.226], [0.695, 0.172], [0.712, 0.122]];
  var EZP = 0.7;
  function medico(fig) {
    var THREE = global.THREE,
      m = MOTOR.mat,
      p = fig.p,
      mats = fig.mats;
    p.pijama = tubo(PIJAMA, EZP, mats.camiseta);
    p.pijama.visible = false;
    fig.raiz.add(p.pijama);
    // un punto sobre la pijama: angulo (grados; 90 = el frente, 0 = el costado de la mano D) y altura
    var sobre = function (ang, y, off) {
      var a = ang * RAD,
        r = radioEn(PIJAMA, y);
      return [Math.cos(a) * (r + off), y, Math.sin(a) * (r * EZP + off)];
    };
    var normal = function (ang, y) {
      var a = ang * RAD,
        r = radioEn(PIJAMA, y);
      return v(Math.cos(a) / r, 0, Math.sin(a) / (r * EZP)).normalize();
    };
    var frente = function (x, y) {
      var r = radioEn(PIJAMA, y);
      return EZP * Math.sqrt(Math.max(r * r - x * x, 0.0001)) + 0.003;
    };
    var angDe = function (x, y) {
      return Math.acos(Math.max(-1, Math.min(1, x / radioEn(PIJAMA, y)))) / RAD;
    };
    // el cuello en V: la piel a la vista, con su linea
    var yA = 0.708,
      yV = 0.525,
      wA = 0.088,
      filas = 10,
      cols = 8,
      pos = [],
      idx = [];
    for (var i = 0; i <= filas; i++) {
      var y = yA - (yA - yV) * i / filas,
        w = wA * (y - yV) / (yA - yV);
      for (var j = 0; j <= cols; j++) {
        var x = -w + 2 * w * j / cols;
        pos.push(x, y, frente(x, y));
      }
    }
    for (i = 0; i < filas; i++) for (j = 0; j < cols; j++) {
      var a0 = i * (cols + 1) + j,
        b0 = a0 + cols + 1;
      idx.push(a0, b0, b0 + 1, a0, b0 + 1, a0 + 1);
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    p.pijama.add(new THREE.Mesh(geo, mats.piel));
    var lv = [];
    for (i = 0; i <= 10; i++) {
      var u = i / 10,
        xv = -wA + 2 * wA * u,
        yv = yV + (yA - yV) * Math.abs(1 - 2 * u);
      lv.push([xv, yv, frente(xv, yv) + 0.002]);
    }
    p.pijama.add(trazo(lv, 0.0075));
    // el bolsillo del pecho (del lado D) con su costura gris
    var bol = [];
    [[0.1, 0.4], [0.1, 0.3], [0.215, 0.3], [0.215, 0.4]].forEach(function (q, k, arr) {
      if (!k) return;
      var q0 = arr[k - 1];
      for (var t = 0; t <= 4; t++) {
        var xb = q0[0] + (q[0] - q0[0]) * t / 4,
          yb = q0[1] + (q[1] - q0[1]) * t / 4;
        bol.push([xb, yb, frente(xb, yb) + 0.002]);
      }
    });
    p.pijama.add(trazo(bol, 0.0045, m.linea));
    var bt = [];
    for (var t2 = 0; t2 <= 6; t2++) {
      var xt = 0.1 + 0.115 * t2 / 6;
      bt.push([xt, 0.4, frente(xt, 0.4) + 0.003]);
    }
    p.pijama.add(trazo(bt, 0.0058, m.linea));
    // el pin rojo con la cruz blanca (arriba del bolsillo)
    var angPin = angDe(0.175, 0.47),
      pin = new THREE.Group();
    var pp = sobre(angPin, 0.47, 0.012);
    pin.position.set(pp[0], pp[1], pp[2]);
    pin.quaternion.setFromUnitVectors(v(0, 0, 1), normal(angPin, 0.47));
    var disco = cilindro(0.03, 0.012, 28, m.rojo, 0.007);
    disco.rotation.x = Math.PI / 2;
    pin.add(disco);
    [[0.034, 0.011], [0.011, 0.034]].forEach(function (d) {
      var c = new THREE.Mesh(new THREE.PlaneGeometry(d[0], d[1]), m.blancoPlano);
      c.position.z = 0.0075;
      pin.add(c);
    });
    p.pijama.add(pin);
    // el estetoscopio: la manguera rodea el cuello por detras y cuelga a los dos lados del pecho
    var est = new THREE.Group();
    p.estetoscopio = est;
    p.pijama.add(est);
    var manguera = function (pts, r, mat) {
      var curva = new THREE.CatmullRomCurve3(pts.map(function (q) {
        return new THREE.Vector3(q[0], q[1], q[2]);
      }));
      var n = Math.max(24, pts.length * 10);
      return conBorde(new THREE.TubeGeometry(curva, n, r, 10, false), new THREE.TubeGeometry(curva, n, r + 0.0065, 10, false), mat);
    };
    var ruta = [[103, 0.405], [104, 0.45], [107, 0.51], [112, 0.57], [121, 0.63], [137, 0.675], [165, 0.698], [210, 0.704], [270, 0.706], [330, 0.704], [375, 0.698], [403, 0.675], [419, 0.63], [428, 0.57], [432, 0.51], [433, 0.485]];
    est.add(manguera(ruta.map(function (q) {
      return sobre(q[0], q[1], 0.017);
    }), 0.0125, m.gris));
    // la campana, en la punta del lado I
    var cg = new THREE.Group(),
      cp = sobre(103, 0.37, 0.026);
    cg.position.set(cp[0], cp[1], cp[2]);
    cg.quaternion.setFromUnitVectors(v(0, 1, 0), normal(103, 0.37));
    cg.add(cilindro(0.043, 0.02, 32, m.blanco, 0.008));
    var memb = cilindro(0.03, 0.006, 32, m.gris, 0);
    memb.position.y = 0.012;
    cg.add(memb);
    est.add(cg);
    // la Y y las olivas (los tubos de metal con las puntas negras), del lado D
    var y0 = sobre(433, 0.485, 0.017),
      yj = elipsoide(0.016, 0.02, 0.016, m.gris, 0.006);
    yj.position.set(y0[0], y0[1], y0[2]);
    est.add(yj);
    [[[433, 0.485], [429, 0.44], [426, 0.405]], [[433, 0.485], [438, 0.44], [441, 0.408]]].forEach(function (tr) {
      est.add(manguera(tr.map(function (q) {
        return sobre(q[0], q[1], 0.019);
      }), 0.0068, m.blanco));
      var fin = sobre(tr[2][0], tr[2][1] - 0.012, 0.02),
        oliva = elipsoide(0.012, 0.016, 0.012, m.oscuro, 0.006);
      oliva.position.set(fin[0], fin[1], fin[2]);
      est.add(oliva);
    });
    // el pantalon largo y suelto (sobre las piernas): muslo y canilla, con el ruedo encima de las zapatillas
    mats.pantalon = toon(0x2B2623, INK);
    ['I', 'D'].forEach(function (L) {
      p['pantMuslo' + L] = miembro([[0, 0.148], [0.5, 0.133], [1, 0.119]], 0.43, mats.pantalon);
      p['pantMuslo' + L].visible = false;
      fig.raiz.add(p['pantMuslo' + L]);
      var h = 0.4,
        g = G * 0.8;
      var c = conBorde(new THREE.CylinderGeometry(0.112, 0.109, h, 28), new THREE.CylinderGeometry(0.112 + g, 0.109 + g, h + g * 1.75, 28), mats.pantalon);
      c.userData.largo = h;
      c.visible = false;
      p['pantPierna' + L] = c;
      fig.raiz.add(c);
    });
  }
  // la cabeza del doctor: pelo corto oscuro con algo de volumen arriba, patillas, cejas oscuras y las gafas
  // negras de marco grueso (cuadradas)
  function caraMedico(fig, enCara) {
    var THREE = global.THREE,
      m = MOTOR.mat,
      p = fig.p,
      D = fig.D,
      cx = D.cabeza[0],
      cy = D.cabeza[1],
      cz = D.cabeza[2],
      ex = D.ojoX;
    var pl = m.pelo;
    var tapa = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.35), pl);
    tapa.scale.set(cx + 0.017, cy + 0.026, cz + 0.017);
    tapa.position.y = 0.006;
    p.cabeza.add(tapa);
    var atras = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, Math.PI * 0.98, Math.PI * 1.04, Math.PI * 0.2, Math.PI * 0.36), pl);
    atras.scale.set(cx + 0.011, cy + 0.011, cz + 0.011);
    p.cabeza.add(atras);
    // el volumen de arriba, un poco ondulado y peinado hacia un lado
    [[-0.078, 0.84, 0.28, 0.052, 0.04, 0.06, 0.4], [-0.03, 0.97, 0.36, 0.06, 0.048, 0.066, 0.15], [0.03, 0.99, 0.32, 0.058, 0.046, 0.062, -0.12], [0.082, 0.85, 0.2, 0.05, 0.038, 0.056, -0.42], [0.0, 0.93, -0.05, 0.075, 0.04, 0.07, 0]].forEach(function (q) {
      var o = elipsoide(q[3], q[4], q[5], pl, 0.012);
      o.position.set(q[0], cy * q[1], cz * q[2]);
      o.rotation.set(-0.55, 0, q[6]);
      p.cabeza.add(o);
    });
    // patillas cortas delante de las orejas
    [-1, 1].forEach(function (s) {
      var pa = elipsoide(0.012, 0.03, 0.02, pl, 0.008);
      pa.position.set(s * (cx - 0.006), 0.035, 0.03);
      p.cabeza.add(pa);
    });
    // cejas oscuras, rectas y gruesas (se esconden cuando la cara pide otras cejas)
    var cejas = new THREE.Group();
    p.cejasFijas = cejas;
    p.cabeza.add(cejas);
    [-1, 1].forEach(function (s) {
      var pts = [];
      for (var i = 0; i <= 4; i++) {
        var u = i / 4,
          x = s * (0.026 + 0.064 * u),
          y = 0.061 + 0.006 * Math.sin(Math.PI * u) - 0.004 * u;
        pts.push([x, y, enCara(x, y) + 0.002]);
      }
      cejas.add(trazo(pts, 0.0095));
    });
    // el bigote fino y el candado corto en la pera (como en sus fotos), oscuros como el pelo: parches pegados a la cara
    var parche = function (y0, y1, ancho) {
      var pos = [],
        idx = [],
        F = 6,
        Cn = 10;
      for (var i = 0; i <= F; i++) {
        var u = i / F,
          y = y0 + (y1 - y0) * u,
          w = ancho(u);
        for (var j = 0; j <= Cn; j++) {
          var x = -w + 2 * w * j / Cn;
          pos.push(x, y, enCara(x, y) + 0.0015);
        }
      }
      for (i = 0; i < F; i++) for (j = 0; j < Cn; j++) {
        var a0 = i * (Cn + 1) + j,
          b0 = a0 + Cn + 1;
        idx.push(a0, b0, b0 + 1, a0, b0 + 1, a0 + 1);
      }
      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setIndex(idx);
      var me = new THREE.Mesh(geo, m.tinta);
      p.cabeza.add(me);
      return me;
    };
    p.bigoteDoc = parche(-0.056, -0.066, function (u) {
      return 0.034 - 0.006 * u;
    });
    p.candado = parche(-0.109, -0.14, function (u) {
      return 0.016 + 0.016 * Math.sin(Math.PI * Math.min(1, u * 1.15) * 0.5);
    });
    // mechones en el borde de la frente (que no se lea como gorro)
    [[-0.07, 0.1, 0.5], [-0.028, 0.108, 0.35], [0.018, 0.106, 0.15], [0.062, 0.098, -0.2]].forEach(function (q) {
      var me = elipsoide(0.034, 0.019, 0.022, pl, 0.01);
      me.position.set(q[0], q[1], enCara(q[0], q[1]) - 0.004);
      me.rotation.set(-0.35, 0, q[2]);
      p.cabeza.add(me);
    });
    // las gafas: dos marcos cuadrados con las esquinas redondas, el puente y las patas hasta las orejas
    var gafas = new THREE.Group();
    p.gafas = gafas;
    p.cabeza.add(gafas);
    var zg = function (x) {
      return 0.16 - 1.6 * x * x;
    };
    [-1, 1].forEach(function (s) {
      var c0 = s * (ex + 0.006),
        hw = 0.041,
        hh = 0.03,
        rr = 0.012,
        pts = [];
      var esq = [[hw - rr, hh - rr, 0], [-hw + rr, hh - rr, 0.5], [-hw + rr, -hh + rr, 1], [hw - rr, -hh + rr, 1.5]];
      esq.forEach(function (e) {
        for (var k = 0; k <= 4; k++) {
          var a = (e[2] + k / 8) * Math.PI;
          var x = c0 + e[0] + rr * Math.cos(a),
            y = 0.01 + e[1] + rr * Math.sin(a);
          pts.push([x, y, zg(x)]);
        }
      });
      pts.push(pts[0]);
      gafas.add(trazo(pts, 0.0092));
      // la pata: del borde de afuera hasta la oreja
      var xo = c0 + s * hw;
      gafas.add(trazo([[xo, 0.03, zg(xo)], [s * 0.126, 0.028, 0.092], [s * 0.141, 0.022, 0.035], [s * 0.143, 0.012, -0.004]], 0.0072));
    });
    var pu = [];
    for (var k = 0; k <= 6; k++) {
      var xp = -0.012 + 0.024 * k / 6;
      pu.push([xp, 0.022 + 0.004 * Math.sin(Math.PI * k / 6), zg(xp) + 0.002]);
    }
    gafas.add(trazo(pu, 0.0078));
  }

  // la cabeza de la Cobra (caricatura): pelo oscuro corto a los costados con volumen desordenado arriba,
  // cejas oscuras y gafas de marco transparente (gris claro); la barba corta y los audifonos los pone posarFigura
  // (barba 0.36 y audifonos por defecto; gafas: 'sol' les pone lentes oscuros, como en la foto de antes)
  function caraCobra(fig, enCara) {
    var THREE = global.THREE,
      m = MOTOR.mat,
      p = fig.p,
      D = fig.D,
      cx = D.cabeza[0],
      cy = D.cabeza[1],
      cz = D.cabeza[2],
      ex = D.ojoX;
    var pl = m.pelo;
    var tapa = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.36), pl);
    tapa.scale.set(cx + 0.016, cy + 0.028, cz + 0.016);
    tapa.position.y = 0.006;
    p.cabeza.add(tapa);
    var atras = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, Math.PI * 0.98, Math.PI * 1.04, Math.PI * 0.2, Math.PI * 0.38), pl);
    atras.scale.set(cx + 0.011, cy + 0.011, cz + 0.011);
    p.cabeza.add(atras);
    // el volumen de arriba, desordenado (mechones para todos lados)
    [[-0.07, 0.88, 0.34, 0.05, 0.042, 0.058, 0.6], [-0.025, 1.0, 0.42, 0.058, 0.05, 0.062, 0.2], [0.032, 1.01, 0.38, 0.056, 0.05, 0.06, -0.3], [0.08, 0.88, 0.26, 0.048, 0.04, 0.054, -0.6], [0.0, 0.97, 0.0, 0.08, 0.046, 0.074, 0], [-0.05, 0.92, -0.25, 0.06, 0.04, 0.06, 0.3], [0.05, 0.93, -0.22, 0.06, 0.04, 0.06, -0.3]].forEach(function (q) {
      var o = elipsoide(q[3], q[4], q[5], pl, 0.012);
      o.position.set(q[0], cy * q[1], cz * q[2]);
      o.rotation.set(-0.5, 0, q[6]);
      p.cabeza.add(o);
    });
    [[-0.064, 0.106, 0.6], [-0.02, 0.114, 0.2], [0.026, 0.112, -0.25], [0.068, 0.1, -0.55]].forEach(function (q) {
      var me = elipsoide(0.032, 0.02, 0.022, pl, 0.01);
      me.position.set(q[0], q[1], enCara(q[0], q[1]) - 0.004);
      me.rotation.set(-0.3, 0, q[2]);
      p.cabeza.add(me);
    });
    var cejas = new THREE.Group();
    p.cejasFijas = cejas;
    p.cabeza.add(cejas);
    [-1, 1].forEach(function (s) {
      var pts = [];
      for (var i = 0; i <= 4; i++) {
        var u = i / 4,
          x = s * (0.026 + 0.062 * u),
          y = 0.063 + 0.008 * Math.sin(Math.PI * u) - 0.006 * u;
        pts.push([x, y, enCara(x, y) + 0.002]);
      }
      cejas.add(trazo(pts, 0.0098));
    });
    gafasCobra(fig);
  }
  // las gafas de la Cobra: marco grueso transparente (gris claro con el contorno fino) y, con gafas 'sol', los lentes
  // oscuros. Las demas figuras de Tor tambien las tienen, escondidas: gafas: 'sol' les pone las gafas de sol (el
  // "experto" del ranking satira)
  function gafasCobra(fig) {
    var THREE = global.THREE,
      m = MOTOR.mat,
      p = fig.p,
      ex = fig.D.ojoX;
    var gafas = new THREE.Group();
    p.gafas = gafas;
    p.cabeza.add(gafas);
    var sol = new THREE.Group();
    p.lentesSol = sol;
    sol.visible = false;
    p.cabeza.add(sol);
    var zg = function (x) {
      return 0.162 - 1.6 * x * x;
    };
    [-1, 1].forEach(function (s) {
      var c0 = s * (ex + 0.007),
        hw = 0.043,
        hh = 0.032,
        rr = 0.016,
        pts = [];
      var esq = [[hw - rr, hh - rr, 0], [-hw + rr, hh - rr, 0.5], [-hw + rr, -hh + rr, 1], [hw - rr, -hh + rr, 1.5]];
      esq.forEach(function (e) {
        for (var k = 0; k <= 4; k++) {
          var a = (e[2] + k / 8) * Math.PI;
          var x = c0 + e[0] + rr * Math.cos(a),
            y = 0.01 + e[1] + rr * Math.sin(a);
          pts.push([x, y, zg(x)]);
        }
      });
      pts.push(pts[0]);
      gafas.add(trazo(pts, 0.0118));
      gafas.add(trazo(pts.map(function (q) {
        return [q[0], q[1], q[2] + 0.003];
      }), 0.0072, m.linea));
      var xo = c0 + s * hw;
      gafas.add(trazo([[xo, 0.03, zg(xo)], [s * 0.128, 0.028, 0.092], [s * 0.142, 0.022, 0.035], [s * 0.144, 0.012, -0.004]], 0.0072, m.linea));
      var sh = new THREE.Shape();
      sh.moveTo(pts[0][0] - c0, pts[0][1] - 0.01);
      pts.slice(1).forEach(function (q) {
        sh.lineTo(q[0] - c0, q[1] - 0.01);
      });
      var len = new THREE.Mesh(new THREE.ShapeGeometry(sh), m.oscuro);
      len.position.set(c0, 0.01, zg(c0) - 0.001);
      sol.add(len);
    });
    var pu = [];
    for (var k = 0; k <= 6; k++) {
      var xp = -0.012 + 0.024 * k / 6;
      pu.push([xp, 0.024 + 0.004 * Math.sin(Math.PI * k / 6), zg(xp) + 0.002]);
    }
    gafas.add(trazo(pu, 0.0085));
  }

  // todas las caras posibles; en cada cuadro se prende la que pide la vista
  function construirCara(fig, enCara) {
    var THREE = global.THREE,
      m = MOTOR.mat,
      D = fig.D,
      ex = D.ojoX,
      ey = 0.008,
      my = -0.083;
    var grupo = function () {
      var g = new THREE.Group();
      g.visible = false;
      fig.p.cabeza.add(g);
      return g;
    };
    var punto = function (g, x, y, rx, ry, mat) {
      var o = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat || m.tinta);
      o.scale.set(rx, ry, 0.01);
      o.position.set(x, y, enCara(x, y) - 0.004);
      g.add(o);
      return o;
    };
    var linea = function (g, pts, r) {
      g.add(trazo(pts.map(function (q) {
        return [q[0], q[1], enCara(q[0], q[1])];
      }), r || 0.0085));
    };
    var arco = function (x0, x1, y, h, n) {
      var pts = [];
      for (var i = 0; i <= (n || 8); i++) {
        var u = i / (n || 8);
        pts.push([x0 + (x1 - x0) * u, y - h * Math.sin(Math.PI * u)]);
      }
      return pts;
    };
    var c = {
      ojos: {},
      boca: {},
      cejas: {},
      nariz: {},
      mejillas: null
    };
    var o;
    o = c.ojos.normal = grupo();
    [-1, 1].forEach(function (s) {
      punto(o, s * ex, ey, 0.017, 0.021);
    });
    o = c.ojos.cerrados = grupo();
    [-1, 1].forEach(function (s) {
      linea(o, arco(s * ex - 0.022, s * ex + 0.022, ey + 0.002, 0.009), 0.0075);
    });
    o = c.ojos.x = grupo();
    [-1, 1].forEach(function (s) {
      linea(o, [[s * ex - 0.02, ey + 0.02], [s * ex + 0.02, ey - 0.02]], 0.0075);
      linea(o, [[s * ex - 0.02, ey - 0.02], [s * ex + 0.02, ey + 0.02]], 0.0075);
    });
    o = c.ojos.llanto = grupo();
    [-1, 1].forEach(function (s) {
      linea(o, [[s * ex + s * 0.02, ey + 0.02], [s * ex - s * 0.016, ey], [s * ex + s * 0.02, ey - 0.02]], 0.0075);
    });
    var grandes = function (g, dx, dy) {
      [-1, 1].forEach(function (s, i) {
        var b = new THREE.Group();
        var x = s * (ex + 0.004),
          y = ey + 0.006;
        var blanco = elipsoide(0.032, 0.04, 0.012, m.blanco, 0.006);
        b.add(blanco);
        var pu = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), m.tinta);
        pu.scale.set(0.015, 0.018, 0.01);
        pu.position.set((dx ? dx[i] : 0) * 0.014, (dy ? dy[i] : 0) * 0.016, 0.011);
        b.add(pu);
        b.position.set(x, y, enCara(x, y) - 0.008);
        g.add(b);
      });
    };
    o = c.ojos.grandes = grupo();
    grandes(o);
    o = c.ojos.borracho = grupo();
    grandes(o, [-1, 1], [0.6, -0.6]);
    o = c.ojos.rojos = grupo();
    [-1, 1].forEach(function (s) {
      punto(o, s * ex, ey - 0.004, 0.022, 0.011, m.rojo);
      linea(o, [[s * ex - 0.026, ey + 0.004], [s * ex + 0.026, ey + 0.004]], 0.0075);
    });
    o = c.ojos.espiral = grupo();
    [-1, 1].forEach(function (s) {
      var pts = [];
      for (var i = 0; i <= 28; i++) {
        var a = i / 28 * Math.PI * 4.2,
          r = 0.003 + 0.022 * i / 28;
        pts.push([s * ex + Math.cos(a * s) * r, ey + Math.sin(a * s) * r]);
      }
      linea(o, pts, 0.0055);
    });
    o = c.ojos.corazon = grupo();
    [-1, 1].forEach(function (s) {
      var sh = new THREE.Shape(),
        k = 0.026;
      sh.moveTo(0, -k * 0.9);
      sh.bezierCurveTo(k * 1.2, -k * 0.1, k * 0.9, k * 0.9, 0, k * 0.35);
      sh.bezierCurveTo(-k * 0.9, k * 0.9, -k * 1.2, -k * 0.1, 0, -k * 0.9);
      var h = new THREE.Mesh(new THREE.ShapeGeometry(sh), m.rojoPlano);
      var x = s * ex,
        y = ey;
      h.position.set(x, y, enCara(x, y) + 0.002);
      o.add(h);
    });
    // los ojos del zombi: uno grande y otro chico, con la pupila chiquita y perdida
    o = c.ojos.zombi = grupo();
    [-1, 1].forEach(function (s, i) {
      var b = new THREE.Group(),
        x = s * (ex + 0.006),
        y = ey + 0.004 + (i ? -0.004 : 0.004),
        r = i ? 0.027 : 0.035;
      b.add(elipsoide(r, r * 1.05, 0.012, m.blanco, 0.006));
      var pu = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), m.tinta);
      pu.scale.set(0.0075, 0.0075, 0.006);
      pu.position.set(s * 0.009, i ? -0.008 : 0.007, 0.012);
      b.add(pu);
      b.position.set(x, y, enCara(x, y) - 0.008);
      o.add(b);
    });
    o = c.boca.sonrisa = grupo();
    linea(o, arco(-0.042, 0.042, my, 0.018));
    o = c.boca.triste = grupo();
    linea(o, arco(-0.04, 0.04, my - 0.02, -0.018));
    o = c.boca.recta = grupo();
    linea(o, [[-0.035, my - 0.008], [0.035, my - 0.008]]);
    o = c.boca.ondulada = grupo();
    (function () {
      var pts = [];
      for (var i = 0; i <= 12; i++) {
        var u = i / 12;
        pts.push([-0.045 + 0.09 * u, my - 0.01 + 0.008 * Math.sin(u * Math.PI * 4)]);
      }
      linea(o, pts, 0.0075);
    })();
    o = c.boca.abierta = grupo();
    punto(o, 0, my - 0.012, 0.036, 0.026);
    o = c.boca.o = grupo();
    punto(o, 0, my - 0.01, 0.016, 0.02);
    o = c.boca.dientes = grupo();
    punto(o, 0, my - 0.012, 0.04, 0.026);
    punto(o, 0, my - 0.002, 0.032, 0.008, m.blancoPlano);
    // la boca del zombi: abierta y torcida, con dos dientes
    o = c.boca.zombi = grupo();
    (function () {
      var bo = punto(o, 0.006, my - 0.016, 0.042, 0.022);
      bo.rotation.z = -0.14;
      [[-0.016, my - 0.003], [0.016, my - 0.007]].forEach(function (q) {
        var d = punto(o, q[0], q[1], 0.0075, 0.009, m.blancoPlano);
        d.position.z += 0.003;
      });
    })();
    // boca que habla: se abre con la voz (cara.abre 0..1); cerrada es la sonrisa de siempre
    o = c.boca.habla = grupo();
    var hb = punto(o, 0, my - 0.012, 0.036, 0.026),
      hl = punto(o, 0, my - 0.03, 0.018, 0.007, m.rojo);
    c.abrir = function (k) {
      var rx = 0.026 + 0.014 * k,
        ry = 0.004 + 0.026 * k,
        y = my - 0.004 - ry * 0.85;
      hb.scale.set(rx, ry, 0.01);
      hb.position.set(0, y, enCara(0, y) - 0.004);
      var yl = y - ry * 0.55;
      hl.visible = k > 0.35;
      hl.scale.set(rx * 0.55, ry * 0.32, 0.01);
      hl.position.set(0, yl, enCara(0, yl) - 0.0035);
    };
    o = c.cejas.enojo = grupo();
    [-1, 1].forEach(function (s) {
      linea(o, [[s * (ex + 0.026), 0.06], [s * (ex - 0.022), 0.044]], 0.0085);
    });
    o = c.cejas.triste = grupo();
    [-1, 1].forEach(function (s) {
      linea(o, [[s * (ex + 0.026), 0.044], [s * (ex - 0.022), 0.062]], 0.0085);
    });
    o = c.cejas.alzadas = grupo();
    [-1, 1].forEach(function (s) {
      linea(o, arco(s * ex - 0.026, s * ex + 0.026, 0.072, -0.01), 0.0085);
    });
    o = c.nariz.linea = grupo();
    linea(o, [[0, -0.022], [0, -0.05]], 0.0075);
    o = c.nariz.roja = grupo();
    punto(o, 0, -0.036, 0.026, 0.024, m.rojo);
    o = c.mejillas = grupo();
    [-1, 1].forEach(function (s) {
      punto(o, s * (ex + 0.03), -0.045, 0.026, 0.016, m.rubor);
    });
    return c;
  }
  function mancuerna(matDisco, matBarra, conContorno) {
    var THREE = global.THREE,
      g = new THREE.Group();
    var barra = conContorno ? cilindro(0.024, 0.34, 16, matBarra) : new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.34, 12), matBarra);
    g.add(barra);
    [-1, 1].forEach(function (s) {
      [0.13, 0.19].forEach(function (y, i) {
        var d = conContorno ? cilindro(i ? 0.085 : 0.105, 0.06, 6, matDisco) : new THREE.Mesh(new THREE.CylinderGeometry(i ? 0.085 : 0.105, i ? 0.085 : 0.105, 0.06, 6), matDisco);
        d.position.y = s * y;
        g.add(d);
      });
    });
    return g;
  }
  function motor() {
    if (MOTOR) return MOTOR;
    var THREE = global.THREE;
    var R = new THREE.WebGLRenderer({
      antialias: true,
      preserveDrawingBuffer: true,
      alpha: false
    });
    var SS = global.TOR3D_SS || 2;
    R.setPixelRatio(1);
    R.setSize(ANCHO * SS, ALTO * SS, false);
    R.setClearColor(0xffffff, 1);
    var cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    var cx = cv.getContext('2d'),
      gr = cx.createRadialGradient(128, 128, 10, 128, 128, 128);
    gr.addColorStop(0, 'rgba(20,17,15,0.34)');
    gr.addColorStop(0.55, 'rgba(20,17,15,0.14)');
    gr.addColorStop(1, 'rgba(20,17,15,0)');
    cx.fillStyle = gr;
    cx.fillRect(0, 0, 256, 256);
    MOTOR = {
      R: R,
      escena: new THREE.Scene(),
      camara: new THREE.PerspectiveCamera(30, ANCHO / ALTO, 0.05, 60),
      mat: {
        blanco: toon(BLANCO, 0xF0ECE6),
        gris: toon(GRY, 0xB7AFA2),
        amarillo: toon(YEL, 0xEBBE00),
        rojo: toon(RED, 0xB82A21),
        verde: toon(GRN, 0x0F7A50),
        oscuro: toon(0x2B2623, INK),
        pelo: toon(0x2B2623, INK),
        tinta: new THREE.MeshBasicMaterial({
          color: INK
        }),
        borde: borde(),
        linea: new THREE.MeshBasicMaterial({
          color: GRY
        }),
        blancoPlano: new THREE.MeshBasicMaterial({
          color: BLANCO
        }),
        rojoPlano: new THREE.MeshBasicMaterial({
          color: RED,
          side: THREE.DoubleSide
        }),
        rubor: new THREE.MeshBasicMaterial({
          color: RED,
          transparent: true,
          opacity: 0.35,
          depthWrite: false
        }),
        fantasma: [0.32, 0.2, 0.12].map(function (o) {
          return new THREE.MeshBasicMaterial({
            color: 0x8A8278,
            transparent: true,
            opacity: o,
            depthWrite: false
          });
        }),
        sombra: new THREE.MeshBasicMaterial({
          map: new THREE.CanvasTexture(cv),
          transparent: true,
          depthWrite: false
        })
      },
      figuras: {
        tor: [],
        novia: [],
        passa: [],
        zombi: [],
        emmanuel: [],
        cobra: [],
        flaco: []
      },
      objetos: {}
    };
    MOTOR.mat.pelo.side = THREE.DoubleSide;
    if (lookVivo()) MOTOR.post = crearPost(R, ANCHO * SS, ALTO * SS);
    return MOTOR;
  }

  /* ---------------- el look vivo: postproduccion (prueba) ----------------
     La escena se dibuja en una textura y despues pasa por tres pasos, como en un programa de edicion:
     - desenfoque de lente (DOF): el fondo que queda lejos de Tor se desenfoca (mas en los primeros planos);
       solo se mezclan pixeles del fondo, asi el contorno de Tor no se corre sobre la pared;
     - resplandor (bloom): lo brillante y con color (neones, ventanas, el musculo encendido) suelta luz;
       el blanco de Tor no (no tiene color);
     - etalonado: un poco mas de saturacion y contraste, sombras frias y luces calidas, y la vineta
       (solo con escenario: sobre el lienzo blanco no hay vineta). */
  function crearPost(R, W, H) {
    var THREE = global.THREE;
    function rt(w, h, prof) {
      var t = new THREE.WebGLRenderTarget(w, h, {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: !!prof
      });
      if (prof) {
        t.depthTexture = new THREE.DepthTexture(w, h);
        t.depthTexture.type = THREE.UnsignedIntType;
      }
      return t;
    }
    var base = rt(W, H, true),
      m1 = rt(W >> 1, H >> 1),
      m2 = rt(W >> 1, H >> 1),
      q1 = rt(W >> 2, H >> 2),
      q2 = rt(W >> 2, H >> 2);
    var escena = new THREE.Scene(),
      cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    var quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    quad.frustumCulled = false;
    escena.add(quad);
    var VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
    // profundidad lineal y cuanto desenfoque le toca a cada punto (0 en el plano de Tor, 1 en el fondo lejano)
    var PROF = 'uniform sampler2D tProf; uniform float cerca; uniform float lejos; uniform float foco; uniform float dof;' + 'float lin(vec2 uv){ float d = texture2D(tProf, uv).x; return cerca * lejos / (lejos - d * (lejos - cerca)); }' + 'float coc(vec2 uv){ return clamp((lin(uv) - foco) / (foco * 0.8), 0.0, 1.0) * dof; }';
    function mat(fs, u) {
      return new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader: VS,
        fragmentShader: fs,
        depthTest: false,
        depthWrite: false
      });
    }
    var uProf = function () {
      return {
        tProf: {
          value: base.depthTexture
        },
        cerca: {
          value: 0.05
        },
        lejos: {
          value: 60
        },
        foco: {
          value: 5
        },
        dof: {
          value: 1
        }
      };
    };
    // desenfoque de lente separable (9 muestras): cada muestra pesa lo que le toca de desenfoque
    var FS_DOF = 'uniform sampler2D tCol; uniform vec2 paso; varying vec2 vUv;' + PROF + 'void main(){ float w0 = 0.2; vec3 c = texture2D(tCol, vUv).rgb * w0; float w = w0;' + ' for (int i = 1; i <= 4; i++) { float g = exp(-float(i * i) / 8.0);' + '  vec2 o = paso * float(i) * 1.7; float a = g * coc(vUv + o); float b = g * coc(vUv - o);' + '  c += texture2D(tCol, vUv + o).rgb * a + texture2D(tCol, vUv - o).rgb * b; w += a + b; }' + ' gl_FragColor = vec4(c / w, 1.0); }';
    var uDofH = Object.assign(uProf(), {
      tCol: {
        value: base.texture
      },
      paso: {
        value: new THREE.Vector2(2 / W, 0)
      }
    });
    var uDofV = Object.assign(uProf(), {
      tCol: {
        value: m1.texture
      },
      paso: {
        value: new THREE.Vector2(0, 2 / H)
      }
    });
    var mDofH = mat(FS_DOF, uDofH),
      mDofV = mat(FS_DOF, uDofV);
    // resplandor: lo brillante y saturado, y un desenfoque ancho
    var FS_BRILLO = 'uniform sampler2D tCol; varying vec2 vUv;' + 'void main(){ vec3 c = texture2D(tCol, vUv).rgb; float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));' + ' float k = smoothstep(0.35, 0.75, mx - mn) * smoothstep(0.7, 0.98, mx); gl_FragColor = vec4(c * k, 1.0); }';
    var FS_BLUR = 'uniform sampler2D tCol; uniform vec2 paso; varying vec2 vUv;' + 'void main(){ vec3 c = vec3(0.0); float w = 0.0;' + ' for (int i = -6; i <= 6; i++) { float g = exp(-float(i * i) / 18.0); c += texture2D(tCol, vUv + paso * float(i) * 1.6).rgb * g; w += g; }' + ' gl_FragColor = vec4(c / w, 1.0); }';
    var mBrillo = mat(FS_BRILLO, {
      tCol: {
        value: base.texture
      }
    });
    var mBlurH = mat(FS_BLUR, {
      tCol: {
        value: q1.texture
      },
      paso: {
        value: new THREE.Vector2(4 / W, 0)
      }
    });
    var mBlurV = mat(FS_BLUR, {
      tCol: {
        value: q2.texture
      },
      paso: {
        value: new THREE.Vector2(0, 4 / H)
      }
    });
    // la mezcla final y el etalonado
    var FS_FIN = 'uniform sampler2D tCol; uniform sampler2D tDof; uniform sampler2D tBloom; uniform float bloom; uniform float vineta; varying vec2 vUv;' + PROF + 'void main(){ vec3 c = texture2D(tCol, vUv).rgb; float k = coc(vUv);' + ' c = mix(c, texture2D(tDof, vUv).rgb, smoothstep(0.0, 0.45, k));' + ' c += texture2D(tBloom, vUv).rgb * bloom;' + ' float L = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(L), c, 1.24);' + ' c = (c - 0.5) * 1.06 + 0.5;' + ' c *= mix(vec3(0.97, 0.98, 1.04), vec3(1.02, 1.0, 0.975), smoothstep(0.15, 0.85, L));' + ' vec2 d = (vUv - 0.5) * vec2(1.0, 1.15); c *= 1.0 - vineta * smoothstep(0.32, 0.78, length(d));' + ' gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }';
    var uFin = Object.assign(uProf(), {
      tCol: {
        value: base.texture
      },
      tDof: {
        value: m2.texture
      },
      tBloom: {
        value: q1.texture
      },
      bloom: {
        value: 0.55
      },
      vineta: {
        value: 0
      }
    });
    var mFin = mat(FS_FIN, uFin);
    function paso(m, destino) {
      quad.material = m;
      R.setRenderTarget(destino);
      R.render(escena, cam);
    }
    return {
      // op: { foco (distancia de la camara a Tor), dof 0..1, vineta 0..1 }
      render: function (sc, camara, op) {
        var foco = op.foco || 5,
          dof = op.dof == null ? 1 : op.dof;
        [uDofH, uDofV, uFin].forEach(function (u) {
          u.foco.value = foco;
          u.dof.value = dof;
          u.cerca.value = camara.near;
          u.lejos.value = camara.far;
        });
        uFin.vineta.value = op.vineta || 0;
        uFin.bloom.value = op.bloom == null ? 0.55 : op.bloom;
        R.setRenderTarget(base);
        R.render(sc, camara);
        if (dof > 0) {
          paso(mDofH, m1);
          paso(mDofV, m2);
        }
        paso(mBrillo, q1);
        paso(mBlurH, q2);
        paso(mBlurV, q1);
        paso(mFin, null);
      }
    };
  }

  /* ---------------- el esqueleto ---------------- */
  function v(x, y, z) {
    return new global.THREE.Vector3(x, y, z);
  }
  function vec(a, def) {
    return a ? a.isVector3 ? a.clone() : v(a[0], a[1], a[2]) : def;
  }
  function lerp(a, b, k) {
    return a + (b - a) * k;
  }
  var RAD = Math.PI / 180;
  // dos huesos: raiz A, objetivo T, largos l1 y l2, hacia donde dobla (polo)
  function ik(A, T, l1, l2, polo) {
    var d = T.clone().sub(A),
      dist = Math.min(Math.max(d.length(), 0.05), l1 + l2 - 1e-4);
    var eje = d.normalize();
    var a = (l1 * l1 + dist * dist - l2 * l2) / (2 * dist),
      h = Math.sqrt(Math.max(l1 * l1 - a * a, 0));
    var p = polo.clone().sub(eje.clone().multiplyScalar(polo.dot(eje)));
    if (p.length() < 1e-4) p = v(0, 0, 1).sub(eje.clone().multiplyScalar(eje.z));
    p.normalize();
    var fin = A.clone().add(eje.clone().multiplyScalar(dist));
    return {
      codo: A.clone().add(eje.clone().multiplyScalar(a)).add(p.multiplyScalar(h)),
      fin: fin
    };
  }
  function marco(ang) {
    // ang = [inclina, gira, ladea] en grados: gira sobre el eje del mundo, inclina hacia adelante, ladea
    var THREE = global.THREE,
      a = ang || [0, 0, 0];
    var q = new THREE.Quaternion().setFromEuler(new THREE.Euler((a[0] || 0) * RAD, (a[1] || 0) * RAD, (a[2] || 0) * RAD, 'YXZ'));
    return {
      q: q,
      X: v(1, 0, 0).applyQuaternion(q),
      d: v(0, 1, 0).applyQuaternion(q),
      fr: v(0, 0, 1).applyQuaternion(q)
    };
  }
  function enMarco(F, x, y, z) {
    return F.X.clone().multiplyScalar(x).add(F.d.clone().multiplyScalar(y)).add(F.fr.clone().multiplyScalar(z));
  }

  // la pose vieja del remo inclinado (bisagra, remo, balanceo)
  function esqueletoRemo(o) {
    var b = o.bisagra || 0,
      kn = o.rodillas == null ? b : o.rodillas,
      k = o.remo || 0,
      sw = o.balanceo || 0,
      resp = o.respira || 0;
    var X = v(1, 0, 0),
      J = {
        X: X
      };
    J.cadera = v(0, 1.0 - 0.035 * b - 0.03 * kn + 0.006 * resp, -0.21 * b + 0.015 * kn);
    var ang = (3 + 50 * b - 26 * sw * b) * RAD;
    var d = v(0, Math.cos(ang), Math.sin(ang)),
      fr = v(0, -Math.sin(ang), Math.cos(ang));
    J.d = d;
    J.fr = fr;
    J.cuello = J.cadera.clone().add(d.clone().multiplyScalar(0.665 + 0.006 * resp));
    ['I', 'D'].forEach(function (L, i) {
      var s = i ? 1 : -1;
      var Hj = J.cadera.clone().add(X.clone().multiplyScalar(s * 0.135)).add(v(0, -0.04, 0));
      var A = v(s * 0.155, 0.115, 0);
      var r = ik(Hj, A, 0.43, 0.43, v(s * 0.15, 0, 1));
      J['caderaJ' + L] = Hj;
      J['rodilla' + L] = r.codo;
      J['tobillo' + L] = A;
      J['pieAng' + L] = 0;
      var S = J.cuello.clone().sub(d.clone().multiplyScalar(0.1)).add(X.clone().multiplyScalar(s * (0.3 - 0.03 * k))).add(fr.clone().multiplyScalar(0.03 - 0.06 * k));
      J['hombro' + L] = S;
      var abajo = S.clone().add(v(s * 0.04, -0.74, 0.05));
      var arriba = J.cadera.clone().add(d.clone().multiplyScalar(0.2)).add(X.clone().multiplyScalar(s * 0.3)).add(fr.clone().multiplyScalar(0.06));
      var W = abajo.clone().lerp(arriba, k).add(X.clone().multiplyScalar(s * 0.04 * Math.sin(Math.PI * k)));
      var polo = fr.clone().multiplyScalar(-1).add(X.clone().multiplyScalar(s * 0.35)).add(v(0, 0.2, 0));
      var a = brazoSinChoques(J, TIPOS.tor, {
        X: X,
        d: d,
        fr: fr
      }, S, W, 0.41, 0.39, polo, 0.12);
      J['codo' + L] = a.codo;
      J['mano' + L] = a.fin;
    });
    var ca = (o.cabeza != null ? o.cabeza : 24 * b) * RAD;
    J.hd = d.clone().multiplyScalar(Math.cos(ca)).sub(fr.clone().multiplyScalar(Math.sin(ca)));
    J.hf = fr.clone().multiplyScalar(Math.cos(ca)).add(d.clone().multiplyScalar(Math.sin(ca)));
    J.hX = X.clone();
    J.cabeza = J.cuello.clone().add(d.clone().multiplyScalar(0.25)).add(fr.clone().multiplyScalar(0.02));
    J.giro = 0;
    return J;
  }

  /* ---------------- que el cuerpo no se atraviese a si mismo ----------------
     Las manos y los codos no entran al tronco, al short, a los muslos ni a la
     cabeza: si un objetivo cae adentro se empuja a la superficie (mas el radio de
     la mano, o el de la mancuerna si la lleva) y se vuelve a resolver el brazo. */
  function fueraCapsula(p, a, b, r) {
    var ab = b.clone().sub(a),
      t = clamp01(p.clone().sub(a).dot(ab) / Math.max(ab.lengthSq(), 1e-6));
    var c = a.clone().add(ab.multiplyScalar(t)),
      d = p.clone().sub(c),
      l = d.length();
    if (l >= r) return p;
    if (l < 1e-4) d = v(1, 0, 0);
    return c.add(d.normalize().multiplyScalar(r));
  }
  function fueraDelCuerpo(J, D, F, p, margen) {
    var q = p.clone();
    var v0 = q.clone().sub(J.cadera),
      y = v0.dot(F.d);
    if (y > -0.14 && y < 0.74) {
      var x = v0.dot(F.X),
        z = v0.dot(F.fr);
      var enShort = y < 0.15;
      var r = enShort ? Math.max(radioEn(D.short, y), y > 0 ? radioEn(D.torso, y) : 0) : radioEn(D.torso, Math.min(y, 0.72));
      var ez = enShort ? 0.68 : D.ez;
      var rx = r + margen,
        rz = r * ez + margen;
      var k = x * x / (rx * rx) + z * z / (rz * rz);
      if (k < 1 && r > 0.03) {
        if (k < 1e-6) {
          x = rx;
          z = 0;
        } else {
          var fk = 1 / Math.sqrt(k);
          x *= fk;
          z *= fk;
        }
        q = J.cadera.clone().add(F.d.clone().multiplyScalar(y)).add(F.X.clone().multiplyScalar(x)).add(F.fr.clone().multiplyScalar(z));
      }
    }
    if (J.cabeza) {
      var rh = 0.165 + margen,
        dv = q.clone().sub(J.cabeza),
        dl = dv.length();
      if (dl < rh) {
        if (dl < 1e-4) dv = F.fr.clone();
        q = J.cabeza.clone().add(dv.normalize().multiplyScalar(rh));
      }
    }
    ['I', 'D'].forEach(function (L) {
      if (J['caderaJ' + L] && J['rodilla' + L]) q = fueraCapsula(q, J['caderaJ' + L], J['rodilla' + L], (D.pernera || 0.13) + margen);
      if (J['rodilla' + L] && J['tobillo' + L]) q = fueraCapsula(q, J['rodilla' + L], J['tobillo' + L], 0.075 + margen);
    });
    return q;
  }
  function brazoSinChoques(J, D, F, S, W, l1, l2, polo, margen) {
    var W2 = fueraDelCuerpo(J, D, F, W, margen);
    var a = ik(S, W2, l1, l2, polo);
    var E2 = fueraDelCuerpo(J, D, F, a.codo, 0.085);
    if (E2.distanceTo(a.codo) > 0.005) {
      var mid = S.clone().add(a.fin).multiplyScalar(0.5);
      a = ik(S, W2, l1, l2, E2.clone().sub(mid));
    }
    var fin2 = fueraDelCuerpo(J, D, F, a.fin, margen);
    if (fin2.distanceTo(a.fin) > 0.005) a = ik(S, fin2, l1, l2, a.codo.clone().sub(S.clone().add(fin2).multiplyScalar(0.5)));
    return a;
  }

  // pose general: puntos explicitos y codos y rodillas por IK
  function esqueleto(o, quien) {
    o = o || {};
    if (o.bisagra != null || o.remo != null || o.balanceo != null) return esqueletoRemo(o);
    var D = TIPOS[quien] || TIPOS.tor,
      resp = o.respira || 0;
    var F = marco(o.tronco),
      J = {
        X: F.X,
        d: F.d,
        fr: F.fr
      };
    var Fy = marco([0, (o.tronco || [])[1] || 0, 0]); // la pelvis gira con el tronco, sin inclinarse
    J.giro = (o.tronco || [])[1] || 0;
    J.cadera = vec(o.cadera, v(0, 1.0, 0)).add(F.d.clone().multiplyScalar(0.006 * resp));
    J.cuello = J.cadera.clone().add(F.d.clone().multiplyScalar(0.665 + 0.006 * resp));
    var hs = o.hombros || {},
      sube = hs.sube || 0,
      junta = hs.junta || 0;
    ['I', 'D'].forEach(function (L, i) {
      var s = i ? 1 : -1;
      var Hj = J.cadera.clone().add(F.X.clone().multiplyScalar(s * D.cx)).sub(F.d.clone().multiplyScalar(0.04));
      var A = vec(o['pie' + L], Hj.clone().add(Fy.X.clone().multiplyScalar(s * 0.02)).setY(0.115));
      var pr = o['rodilla' + L] || [0.15, 0, 1];
      var r = ik(Hj, A, 0.43, 0.43, enMarco(F, s * pr[0], pr[1], pr[2]));
      J['caderaJ' + L] = Hj;
      J['rodilla' + L] = r.codo;
      J['tobillo' + L] = r.fin;
      J['pieAng' + L] = (o.pies || [])[i] || 0;
    });
    // cabeza: mira arriba (+), gira, ladea respecto del tronco
    var c = o.cabeza || [0, 0, 0];
    var THREE = global.THREE;
    var qh = F.q.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-(c[0] || 0) * RAD, (c[1] || 0) * RAD, (c[2] || 0) * RAD, 'YXZ')));
    J.hd = v(0, 1, 0).applyQuaternion(qh);
    J.hf = v(0, 0, 1).applyQuaternion(qh);
    J.hX = v(1, 0, 0).applyQuaternion(qh);
    J.cabeza = J.cuello.clone().add(J.hd.clone().multiplyScalar(0.23)).add(F.d.clone().multiplyScalar(0.02)).add(J.hf.clone().multiplyScalar(0.02));
    // brazos, sin atravesar el cuerpo (con mancuernas, el margen es el del disco)
    var margen = o._pesas ? 0.12 : 0.075;
    ['I', 'D'].forEach(function (L, i) {
      var s = i ? 1 : -1;
      var S = J.cuello.clone().sub(F.d.clone().multiplyScalar(0.1 - 0.06 * sube)).add(F.X.clone().multiplyScalar(s * (D.hx - 0.03 * junta))).add(F.fr.clone().multiplyScalar(0.03 - 0.06 * junta));
      J['hombro' + L] = S;
      var W = vec(o['mano' + L], S.clone().add(v(0, -0.74, 0)).add(F.X.clone().multiplyScalar(s * 0.04)).add(F.fr.clone().multiplyScalar(0.05)));
      var pc = o['codo' + L] || [0.35, 0.2, -1];
      var a = o._libre ? ik(S, W, 0.41, 0.39, enMarco(F, s * pc[0], pc[1], pc[2])) : brazoSinChoques(J, D, F, S, W, 0.41, 0.39, enMarco(F, s * pc[0], pc[1], pc[2]), margen);
      J['codo' + L] = a.codo;
      J['mano' + L] = a.fin;
    });
    return J;
  }

  /* ---------------- ubicar las piezas ---------------- */
  var Y = null;
  // la pieza va de a a b; si tiene largo propio, se estira lo justo para unirlos
  function entre(obj, a, b, frente) {
    if (!Y) Y = v(0, 1, 0);
    var dir = b.clone().sub(a),
      l = dir.length();
    obj.position.copy(a).add(b).multiplyScalar(0.5);
    if (l < 1e-6) return;
    dir.normalize();
    var z = (frente || v(0, 0, 1)).clone();
    z.sub(dir.clone().multiplyScalar(z.dot(dir)));
    if (z.length() < 0.2) {
      z = v(0, 1, 0);
      z.sub(dir.clone().multiplyScalar(z.dot(dir)));
    }
    if (z.length() < 0.05) {
      z = v(1, 0, 0);
      z.sub(dir.clone().multiplyScalar(z.dot(dir)));
    }
    z.normalize();
    var x = dir.clone().cross(z);
    obj.quaternion.setFromRotationMatrix(new global.THREE.Matrix4().makeBasis(x, dir, z));
    if (obj.userData.largo) obj.scale.set(1, l / obj.userData.largo, 1);
  }
  function conMarco(obj, pos, X, d, fr) {
    var m = new global.THREE.Matrix4().makeBasis(X, d, fr);
    obj.position.copy(pos);
    obj.quaternion.setFromRotationMatrix(m);
  }
  function pesaEnMano(pesa, J, L, agarre) {
    var ante = J['mano' + L].clone().sub(J['codo' + L]).normalize();
    var eje = agarre === 'prono' ? J.X.clone() : Array.isArray(agarre) ? v(agarre[0], agarre[1], agarre[2]) : J.fr.clone();
    eje.sub(ante.clone().multiplyScalar(eje.dot(ante)));
    if (eje.length() < 0.05) eje = J.X.clone();
    eje.normalize();
    pesa.position.copy(J['mano' + L]);
    pesa.quaternion.setFromUnitVectors(v(0, 1, 0), eje);
  }

  // la ropa de cada personaje cuando la vista no dice otra
  var ROPA_DE = {
    passa: {
      camiseta: 'negro',
      mangas: false,
      short: 'negro'
    },
    zombi: {
      camiseta: 'gris',
      short: 'negro'
    },
    emmanuel: {
      camiseta: 'negro',
      pijama: true,
      short: 'negro',
      pantalon: 'negro'
    },
    cobra: {
      camiseta: 'rojo',
      short: 'negro'
    },
    flaco: {
      camiseta: 'gris',
      short: 'negro'
    }
  };
  function posarFigura(fig, f, legado) {
    var THREE = global.THREE,
      p = fig.p,
      D = fig.D,
      J = esqueleto(Object.assign({
        _pesas: !!f.pesas
      }, f.pose || {}), fig.quien);
    var ropa = f.ropa || ROPA_DE[fig.quien] || {},
      pij = !!(p.pijama && ropa.camiseta && ropa.pijama);
    fig.raiz.visible = !f.oculto;
    var X = J.X;
    conMarco(p.torso, J.cadera, X, J.d, J.fr);
    conMarco(p.short, J.cadera, X, J.d, J.fr);
    conMarco(p.camiseta, J.cadera, X, J.d, J.fr);
    entre(p.cuello, J.cuello.clone().sub(J.d.clone().multiplyScalar(0.06)), J.cuello.clone().add(J.hd.clone().multiplyScalar(0.13)));
    conMarco(p.cabeza, J.cabeza, J.hX || X, J.hd, J.hf);
    ['I', 'D'].forEach(function (L, i) {
      var s = i ? 1 : -1;
      p['delt' + L].position.copy(J['hombro' + L]).add(X.clone().multiplyScalar(s * 0.018)).sub(J.d.clone().multiplyScalar(0.004));
      p['delt' + L].quaternion.copy(p.torso.quaternion);
      p['delt' + L].scale.setScalar(pij ? 1.17 : 1); // con la pijama, la manga es mas ancha arriba (y tapa el brazo)
      var anteDir = J['mano' + L].clone().sub(J['codo' + L]).normalize();
      entre(p['brazo' + L], J['hombro' + L], J['codo' + L], anteDir.clone().add(J.fr.clone().multiplyScalar(0.6)));
      entre(p['manga' + L], J['hombro' + L].clone().lerp(J['codo' + L], pij ? -0.06 : -0.02), J['hombro' + L].clone().lerp(J['codo' + L], 0.4));
      entre(p['ante' + L], J['codo' + L], J['mano' + L], J.fr);
      if (p['relojR' + L]) {
        // el reloj de esa muneca (f.relojes): la cara hacia afuera, arriba y un poco adelante (con el brazo
        // colgando se ve de frente; con el antebrazo cruzado delante del pecho, mira hacia arriba, a los ojos)
        var tipoR = f.relojes && f.relojes[L];
        p['relojR' + L].visible = tipoR === 'redondo';
        p['relojC' + L].visible = tipoR === 'cuadrado';
        if (tipoR) {
          var cR = f.relojes.cara || [1, 0.9, 0.5]; // hacia donde mira la cara: [afuera, arriba, adelante]
          var quiere = X.clone().multiplyScalar(s * cR[0]).add(new THREE.Vector3(0, cR[1], 0)).add(J.fr.clone().multiplyScalar(cR[2]));
          var enAnte = quiere.applyQuaternion(p['ante' + L].quaternion.clone().invert());
          var gR = tipoR === 'redondo' ? p['relojR' + L] : p['relojC' + L];
          gR.rotation.y = Math.atan2(-enAnte.z, enAnte.x);
          gR.scale.y = 1 / (p['ante' + L].scale.y || 1);
        }
      }
      if (p['muneca' + L]) {
        p['muneca' + L].visible = !!f.munequeras;
        p['muneca' + L].scale.y = 1 / (p['ante' + L].scale.y || 1);
      }
      p['mano' + L].position.copy(J['mano' + L]);
      var rodDir = J['rodilla' + L].clone().sub(J['caderaJ' + L]).normalize();
      var shin = J['tobillo' + L].clone().sub(J['rodilla' + L]).normalize();
      // el frente del muslo: hacia donde va la pierna de abajo, o el frente del cuerpo
      entre(p['muslo' + L], J['caderaJ' + L], J['rodilla' + L], shin.clone().add(J.fr.clone().multiplyScalar(0.5)));
      if (p['pernera' + L]) entre(p['pernera' + L], J['caderaJ' + L].clone().lerp(J['rodilla' + L], -0.16), J['caderaJ' + L].clone().lerp(J['rodilla' + L], D.finPernera));
      entre(p['pierna' + L], J['rodilla' + L], J['tobillo' + L], rodDir.clone().add(J.fr.clone().multiplyScalar(0.5)));
      if (p['pantMuslo' + L]) {
        entre(p['pantMuslo' + L], J['caderaJ' + L], J['rodilla' + L], shin.clone().add(J.fr.clone().multiplyScalar(0.5)));
        // la canilla del pantalon termina un poco arriba del tobillo (el ruedo cae sobre la zapatilla)
        entre(p['pantPierna' + L], J['rodilla' + L], J['tobillo' + L].clone().add(J['rodilla' + L].clone().sub(J['tobillo' + L]).normalize().multiplyScalar(0.02)), rodDir.clone().add(J.fr.clone().multiplyScalar(0.5)));
      }
      // el pie: plano en el piso, mirando hacia donde gira el cuerpo; pieAng inclina la punta
      var g = (J.giro || 0) * RAD,
        pa = (J['pieAng' + L] || 0) * RAD;
      p['pie' + L].position.copy(J['tobillo' + L]).add(v(0, -0.04, 0));
      p['pie' + L].rotation.set(pa, g, 0, 'YXZ');
      // pesas por mano ({ I, D }): la mano sin pesa (null) queda libre, como en el remo serrucho
      var ag = f.pesas && (f.pesas.I !== undefined || f.pesas.D !== undefined) ? f.pesas[L] : f.pesas;
      if (ag) {
        p['pesa' + L].visible = true;
        pesaEnMano(p['pesa' + L], J, L, ag);
        p['pesa' + L].scale.setScalar(f.pesaTam && f.pesaTam[L] || 1);
        pintar(fig.mats['disco' + L], f.pesaColor && f.pesaColor[L] || 'gris');
      } else p['pesa' + L].visible = false;
    });
    // la cola de caballo cuelga con la gravedad
    if (p.cola) {
      var base = J.cabeza.clone().add(J.hd.clone().multiplyScalar(0.07)).sub(J.hf.clone().multiplyScalar(D.cabeza[2] + 0.02));
      p.colita.position.copy(base);
      p.colita.quaternion.setFromUnitVectors(v(0, 0, 1), J.hf);
      var prev = base,
        vaiven = Math.sin((f.T || 0) * 2.2) * 0.012;
      p.cola.forEach(function (c, i) {
        var paso = v(vaiven * i, -0.085, 0).sub(J.hf.clone().multiplyScalar(0.035 - 0.01 * i));
        var pos = prev.clone().add(paso);
        c.position.copy(i === 0 ? base.clone().add(paso.clone().multiplyScalar(0.5)) : pos);
        c.quaternion.setFromUnitVectors(v(0, 1, 0), paso.clone().normalize());
        prev = pos;
      });
    }
    // desenfoque: mancuernas de unos instantes antes
    p.fantasmas.forEach(function (fa) {
      fa.visible = false;
    });
    (SIN_FANTASMAS ? [] : f.fantasmas || []).forEach(function (fp, i) {
      if (i * 2 + 1 >= p.fantasmas.length) return;
      var Jf = esqueleto(fp, fig.quien);
      ['I', 'D'].forEach(function (L, j) {
        var fa = p.fantasmas[i * 2 + j];
        pesaEnMano(fa, Jf, L, f.pesas || 'neutro');
        fa.visible = true;
      });
    });
    // musculos: amarillo (trabaja), rojo (error), gris o claro; apagados no se ven
    var mu = f.musc || {};
    if (legado && mu.dorsal == null) mu = {
      dorsal: mu.rojo ? 'rojo' : 'amarillo',
      romboides: mu.romboides ? 'claro' : 'gris',
      brillo: mu.brillo
    };
    Object.keys(fig.mus).forEach(function (n) {
      var g = fig.mus[n],
        t = tono(mu[n]);
      if (g.esPieza) {
        if (g.base === 'short') {
          var ms = fig.mats.shortG.uniforms,
            tt = t || TONOS.amarillo;
          ms.on.value = t ? 1 : 0;
          ms.mus.value.setHex(tt[0]);
          ms.musS.value.setHex(tt[1]);
          ms.brilloMus.value = t && mu[n] !== 'rojo' && mu[n] !== 'gris' ? mu.brillo || 0 : 0;
          return;
        }
        var colorDelt = t ? null : ropa.camiseta && ropa.mangas !== false ? ropa.camiseta : null;
        pintar(g.mat, t ? mu[n] : colorDelt || 'blanco');
        g.mat.uniforms.brillo.value = t && mu[n] !== 'rojo' && mu[n] !== 'gris' ? mu.brillo || 0 : 0;
        g.mat.uniforms.spec.value = t && mu[n] !== 'gris' ? 1 : 0;
        g.objs.forEach(function (o) {
          o.userData.relleno.material = t || colorDelt ? g.mat : fig.mats.piel;
        });
        return;
      }
      g.objs.forEach(function (o) {
        o.visible = !!t;
      });
      if (!t) return;
      pintar(g.mat, mu[n] === true || mu[n] === 1 ? 'amarillo' : mu[n]);
      g.mat.uniforms.brillo.value = mu[n] !== 'rojo' && mu[n] !== 'gris' ? mu.brillo || 0 : 0;
    });
    // ropa
    p.camiseta.visible = !!ropa.camiseta && !pij;
    if (ropa.camiseta) pintar(fig.mats.camiseta, ropa.camiseta);
    if (p.pijama) {
      p.pijama.visible = pij;
      p.estetoscopio.visible = f.estetoscopio !== false;
      conMarco(p.pijama, J.cadera, X, J.d, J.fr);
      if (ropa.pantalon) pintar(fig.mats.pantalon, ropa.pantalon);
      ['I', 'D'].forEach(function (L) {
        p['pantMuslo' + L].visible = p['pantPierna' + L].visible = !!ropa.pantalon;
      });
    }
    if (p.gafas) p.gafas.visible = p.gafasSolo ? f.gafas === 'sol' : f.gafas !== false;
    if (p.toalla) p.toalla.visible = !!f.toalla;
    if (p.cinto) p.cinto.visible = !!f.cinto;
    if (p.banda) p.banda.visible = !!f.banda;
    if (p.abdomen) {
      var abq = f.cinto ? p.abdomen.userData.conCinto : p.abdomen.userData.normal;
      p.abdomen.position.y = abq[0];
      p.abdomen.position.z = abq[1];
      p.abdomen.scale.y = f.cinto ? 0.6 : 1;
    }
    if (p.lentesSol) p.lentesSol.visible = f.gafas === 'sol';
    ['I', 'D'].forEach(function (L) {
      p['manga' + L].visible = !!ropa.camiseta && ropa.mangas !== false;
    });
    pintar(fig.mats.short, ropa.short || 'gris');
    pintar(fig.mats.shortG, ropa.short || 'gris');
    // cara
    var cara = fig.quien === 'zombi' ? Object.assign({
        ojos: 'zombi',
        boca: 'zombi'
      }, f.cara) : f.cara || {},
      c = fig.cara;
    var ojos = cara.ojos || 'normal';
    if ((cara.parpadeo || 0) > 0.45 && (ojos === 'normal' || ojos === 'grandes')) ojos = 'cerrados';
    Object.keys(c.ojos).forEach(function (k) {
      c.ojos[k].visible = k === ojos;
    });
    var boca = cara.boca || 'sonrisa';
    if (boca === 'habla') {
      var ab = clamp01(cara.abre || 0);
      if (ab < 0.07) boca = cara.cerrada || 'sonrisa';else c.abrir(ab);
    }
    Object.keys(c.boca).forEach(function (k) {
      c.boca[k].visible = k === boca;
    });
    Object.keys(c.cejas).forEach(function (k) {
      c.cejas[k].visible = k === cara.cejas;
    });
    if (p.cejasFijas) p.cejasFijas.visible = !cara.cejas;
    c.nariz.linea.visible = cara.nariz !== 'roja';
    c.nariz.roja.visible = cara.nariz === 'roja';
    c.mejillas.visible = !!cara.mejillas;
    if (cara.color) pintar(fig.mats.cabeza, cara.color.c, {
      v: cara.color.v == null ? 0.4 : cara.color.v
    });else pintar(fig.mats.cabeza, fig.quien === 'zombi' ? 'zombi' : 'blanco');
    var pz = f.pose && f.pose.panza || f.panza || 0;
    p.panza.visible = pz > 0.02;
    if (pz > 0.02) {
      p.panza.scale.set(0.7 + 0.7 * pz, 0.8 + 0.45 * pz, 0.3 + 1.5 * pz);
    }
    // barba y audifonos
    var esCobra = fig.quien === 'cobra';
    var bb = clamp01(f.barba != null ? f.barba : esCobra ? 0.36 : 0);
    p.barba.visible = bb > 0.01;
    if (bb > 0.01) {
      var bx = 0.003 + 0.024 * bb,
        hc = D.cabeza;
      p.barbaMenton.scale.set(hc[0] + bx, hc[1] + bx * 1.3, hc[2] + bx);
      // de barba de dias (gris) a barba de naufrago (oscura)
      var cb = clamp01(bb / 0.45),
        cB = new global.THREE.Color(0xC9C3B8).lerp(new global.THREE.Color(0x3B342E), cb),
        cS = new global.THREE.Color(0xB7AFA2).lerp(new global.THREE.Color(INK), cb);
      p.matBarba.uniforms.base.value.copy(cB);
      p.matBarba.uniforms.sombra.value.copy(cS);
      var kb = clamp01((bb - 0.3) / 0.7);
      p.barbaBulto.visible = kb > 0.01;
      p.barbaBulto.scale.set(0.55 + 0.55 * kb, 0.35 + 1.0 * kb, 0.55 + 0.35 * kb);
      p.barbaBulto.position.set(0, -hc[1] * 0.86 - 0.055 * kb, hc[2] * 0.42);
      p.bigote.forEach(function (b) {
        b.visible = bb > 0.15;
        b.scale.setScalar(0.7 + 0.4 * bb);
      });
    }
    var auf = f.audifonos != null ? f.audifonos : esCobra;
    p.audifonos.visible = !!auf;
    if (auf) {
      var uno = auf === 'uno';
      p.copas[0].position.set(-(D.cabeza[0] + 0.026) - (uno ? 0.045 : 0), uno ? -0.1 : -0.016, uno ? -0.05 : -0.012);
      p.copas[0].rotation.set(0, uno ? 0.5 : 0, Math.PI / 2);
    }
    p.sombra.visible = f.sombra !== false;
    p.sombra.position.set(J.cadera.x, 0.003, J.cadera.z * 0.5 + 0.05);
    return J;
  }

  /* ---------------- objetos: equipo del gimnasio ---------------- */
  var OBJ = {};
  function ubicar(g, o) {
    var p = vec(o.p, v(0, 0, 0));
    g.position.copy(p);
    g.rotation.set(0, (o.giro || 0) * RAD, 0);
  }
  function barraEntre(obj, a, b) {
    entre(obj, a, b);
  }
  OBJ.mancuerna = function () {
    var g = mancuerna(MOTOR.mat.gris, MOTOR.mat.blanco, true);
    return {
      g: g,
      poner: function (o) {
        g.position.copy(vec(o.p));
        g.quaternion.setFromUnitVectors(v(0, 1, 0), vec(o.eje, v(1, 0, 0)).normalize());
      }
    };
  };
  // barra olimpica: centro c, eje (a lo largo), largo, discos (radio)
  OBJ.barra = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      inner = new THREE.Group();
    g.add(inner);
    var barra = cilindro(0.024, 2.0, 16, m.gris);
    inner.add(barra);
    var discos = [];
    [-1, 1].forEach(function (s) {
      [0.72, 0.79].forEach(function (y, i) {
        var d = cilindro(i ? 0.19 : 0.225, 0.055, 40, m.gris);
        d.position.y = s * y;
        inner.add(d);
        discos.push(d);
        var aro = new THREE.Mesh(new THREE.TorusGeometry(i ? 0.12 : 0.15, 0.008, 8, 40), m.tinta);
        aro.rotation.x = Math.PI / 2;
        aro.position.y = s * (y + 0.03);
        inner.add(aro);
        discos.push(aro);
      });
      var cuello = cilindro(0.045, 0.04, 20, m.blanco);
      cuello.position.y = s * 0.67;
      inner.add(cuello);
    });
    return {
      g: g,
      poner: function (o) {
        g.position.copy(vec(o.c));
        g.quaternion.setFromUnitVectors(v(0, 1, 0), vec(o.eje, v(1, 0, 0)).normalize());
        var esc = o.discos === 0 ? 0 : 1;
        discos.forEach(function (d) {
          d.visible = !!esc;
        });
      }
    };
  };
  // barra EZ (corta) con discos chicos
  OBJ.ez = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    g.add(cilindro(0.022, 1.25, 16, m.gris));
    [-1, 1].forEach(function (s) {
      var d = cilindro(0.13, 0.05, 32, m.gris);
      d.position.y = s * 0.5;
      g.add(d);
      var d2 = cilindro(0.1, 0.04, 32, m.gris);
      d2.position.y = s * 0.555;
      g.add(d2);
    });
    return {
      g: g,
      poner: function (o) {
        g.position.copy(vec(o.c));
        g.quaternion.setFromUnitVectors(v(0, 1, 0), vec(o.eje, v(1, 0, 0)).normalize());
      }
    };
  };
  // banco: asiento (largo en z) a la altura alto; respaldo { ang (90 = vertical), largo } que sube desde atras;
  // inclina el asiento entero (banco inclinado)
  OBJ.banco = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var asiento = cojin(0.34, 0.1, 1, m.gris);
    g.add(asiento);
    var resp = cojin(0.34, 0.1, 1, m.gris);
    g.add(resp);
    var patas = [0, 1].map(function () {
      var pa = cilindro(0.03, 1, 12, m.tinta, 0);
      pa.userData.largo = 1;
      g.add(pa);
      return pa;
    });
    var pies = [0, 1].map(function () {
      var pi = caja(0.44, 0.04, 0.07, m.oscuro, 0.01);
      g.add(pi);
      return pi;
    });
    var sombra = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m.sombra);
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.y = 0.002;
    g.add(sombra);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        var largo = o.largo || 1.2,
          alto = o.alto || 0.45,
          inc = (o.inclina || 0) * RAD;
        var an = (o.ancho || 0.34) / 0.34;
        asiento.scale.set(an, 1, largo);
        asiento.position.set(0, alto - 0.05, 0);
        asiento.rotation.set(-inc, 0, 0);
        var r = o.respaldo;
        resp.visible = !!r;
        if (r) {
          var a = (r.ang == null ? 90 : r.ang) * RAD,
            lr = r.largo || 0.8;
          var bisagra = v(0, alto - 0.05, -largo / 2 + 0.05);
          var dir = v(0, Math.sin(a), -Math.cos(a));
          resp.scale.set((r.ancho || o.ancho || 0.34) / 0.34, 1, lr);
          resp.position.copy(bisagra.clone().add(dir.clone().multiplyScalar(lr / 2)));
          resp.rotation.set(a - Math.PI, 0, 0);
        }
        var zp = largo / 2 - 0.1;
        [-1, 1].forEach(function (s, i) {
          var yTop = alto - 0.1 + Math.sin(inc) * s * zp * -1;
          entre(patas[i], v(0, 0.03, s * zp), v(0, Math.max(0.1, yTop), s * zp));
          pies[i].position.set(0, 0.02, s * zp);
        });
        sombra.scale.set(0.9, largo + 0.2, 1);
      }
    };
  };
  // bicicleta estatica: { p, giro, pedal (grados) }. Asiento a 0.92, pedalier en (0, 0.36, 0.2) con bielas de 0.17,
  // manubrio en (0, 1.2, 0.56). TOR3D.bici(pedal) da donde van la cadera, las manos y los pies para pedalear.
  OBJ.bici = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var base = caja(0.12, 0.06, 1.05, m.oscuro);
    base.position.set(0, 0.03, 0.12);
    g.add(base);
    [-0.32, 0.56].forEach(function (z) {
      var pie = caja(0.6, 0.06, 0.1, m.oscuro);
      pie.position.set(0, 0.03, z);
      g.add(pie);
    });
    var tubo = cilindro(0.045, 0.95, 14, m.gris);
    g.add(tubo);
    entre(tubo, v(0, 0.05, -0.28), v(0, 0.86, -0.32));
    var tubo2 = cilindro(0.045, 1.25, 14, m.gris);
    g.add(tubo2);
    entre(tubo2, v(0, 0.05, 0.3), v(0, 1.12, 0.5));
    var asiento = cojin(0.2, 0.08, 0.32, m.oscuro);
    asiento.position.set(0, 0.9, -0.3);
    g.add(asiento);
    var volante = cilindro(0.26, 0.07, 32, m.amarillo);
    volante.rotation.z = Math.PI / 2;
    volante.position.set(0, 0.36, 0.36);
    g.add(volante);
    var tapa = cilindro(0.1, 0.09, 24, m.oscuro);
    tapa.rotation.z = Math.PI / 2;
    tapa.position.set(0, 0.36, 0.36);
    g.add(tapa);
    var manub = cilindro(0.025, 0.52, 12, m.oscuro);
    manub.rotation.z = Math.PI / 2;
    manub.position.set(0, 1.18, 0.54);
    g.add(manub);
    var pantalla = caja(0.2, 0.14, 0.04, m.oscuro);
    pantalla.position.set(0, 1.26, 0.5);
    pantalla.rotation.x = -0.5;
    g.add(pantalla);
    var biela = [0, 1].map(function () {
      var b = cilindro(0.02, 0.17, 10, m.oscuro);
      g.add(b);
      return b;
    });
    var pedal = [0, 1].map(function () {
      var pd = caja(0.1, 0.025, 0.06, m.tinta);
      g.add(pd);
      return pd;
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        var a = (o.pedal || 0) * RAD;
        [0, 1].forEach(function (i) {
          var aa = a + i * Math.PI,
            s = i ? 1 : -1,
            c = v(s * 0.1, 0.36, 0.2),
            q = c.clone().add(v(0, -0.17 * Math.cos(aa), 0.17 * Math.sin(aa)));
          entre(biela[i], c, q);
          pedal[i].position.copy(q).add(v(s * 0.04, 0, 0));
        });
      }
    };
  };
  // la pose de pedalear (en el marco de la bici sin girar): pedal en grados
  function bici(pedal, x, z) {
    var a = (pedal || 0) * RAD,
      X = x || 0,
      Z = z || 0,
      p = {
        cadera: [X, 0.98, Z - 0.3],
        tronco: [28, 0, 0],
        cabeza: [-18, 0, 0],
        manoI: [X - 0.22, 1.2, Z + 0.5],
        manoD: [X + 0.22, 1.2, Z + 0.5],
        codoI: [0.4, -0.6, -0.3],
        codoD: [0.4, -0.6, -0.3],
        rodillaI: [0.08, 0.4, 1],
        rodillaD: [0.08, 0.4, 1],
        _libre: true
      };
    [0, 1].forEach(function (i) {
      var aa = a + i * Math.PI,
        s = i ? 1 : -1;
      p[i ? 'pieD' : 'pieI'] = [X + s * 0.14, 0.36 - 0.17 * Math.cos(aa) + 0.07, Z + 0.2 + 0.17 * Math.sin(aa) - 0.02];
    });
    p.pies = [10 + 10 * Math.sin(a), 10 + 10 * Math.sin(a + Math.PI)];
    return p;
  }
  // caminadora (cinta): { p, giro, avance (metros que corrio la cinta) }. La banda va de z -0.85 a 0.85 con
  // su cara de arriba a 0.17 (CINTA_SUELO); la consola y las barandas quedan adelante (+z).
  var CINTA_SUELO = 0.17;
  OBJ.cinta = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    [-1, 1].forEach(function (s) {
      var lado = caja(0.12, 0.1, 1.8, m.oscuro);
      lado.position.set(s * 0.36, 0.08, 0);
      g.add(lado);
      var poste = cilindro(0.035, 1.2, 12, m.gris);
      g.add(poste);
      entre(poste, v(s * 0.37, 0.12, 0.82), v(s * 0.37, 1.22, 1.0));
      var baranda = cilindro(0.025, 0.55, 12, m.gris);
      g.add(baranda);
      entre(baranda, v(s * 0.37, 1.0, 0.92), v(s * 0.37, 1.0, 0.4));
      var tope = cilindro(0.03, 0.03, 10, m.amarillo);
      tope.position.set(s * 0.37, 1.0, 0.39);
      tope.rotation.x = Math.PI / 2;
      g.add(tope);
    });
    var banda = caja(0.6, 0.04, 1.72, m.gris);
    banda.position.set(0, CINTA_SUELO - 0.02, 0);
    g.add(banda);
    var motor = caja(0.84, 0.2, 0.3, m.oscuro);
    motor.position.set(0, 0.1, 1.0);
    g.add(motor);
    [-0.86, 0.86].forEach(function (z) {
      var rod = cilindro(0.055, 0.6, 16, m.oscuro);
      rod.rotation.z = Math.PI / 2;
      rod.position.set(0, CINTA_SUELO - 0.04, z);
      g.add(rod);
    });
    var consola = caja(0.82, 0.1, 0.32, m.oscuro);
    consola.position.set(0, 1.27, 1.0);
    consola.rotation.x = -0.45;
    g.add(consola);
    var pantalla = caja(0.36, 0.02, 0.16, m.amarillo, 0);
    pantalla.position.set(0, 1.33, 0.99);
    pantalla.rotation.x = -0.45;
    g.add(pantalla);
    // las tablillas de la banda: corren hacia atras con el avance (asi se ve que la cinta se mueve)
    var N = 9,
      PASO = 1.7 / N;
    var tablas = [];
    for (var i = 0; i < N; i++) {
      var t = caja(0.56, 0.006, 0.035, m.oscuro, 0);
      g.add(t);
      tablas.push(t);
    }
    var sombra = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m.sombra);
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.y = 0.002;
    sombra.scale.set(1.0, 2.3, 1);
    g.add(sombra);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        var av = o.avance || 0;
        tablas.forEach(function (t, i) {
          var z = ((i * PASO - av) % 1.7 + 1.7) % 1.7 - 0.85;
          t.position.set(0, CINTA_SUELO + 0.001, z);
          t.visible = Math.abs(z) < 0.83;
        });
      }
    };
  };
  // la pose de correr: fase en zancadas (1 = un ciclo, las dos piernas), sobre un suelo a la altura suelo
  // (CINTA_SUELO en la caminadora). Los pies apoyados van hacia atras (la cinta los lleva) y vuelven por el
  // aire; los brazos van al reves que las piernas, con los codos doblados. cansancio 0..1: pasos mas cortos,
  // pies que casi no suben, el tronco que se cae adelante y los brazos que cuelgan.
  // la caminata del zombi (fase: una vuelta = un paso de cada pierna), centrado en x, z y mirando a +z:
  // los brazos estirados adelante, la cabeza caida a un lado y el cuerpo que se bambolea; ataque 0..1 lo
  // inclina y estira los brazos; lado -1 cae la cabeza al otro lado
  function zombi(fase, o) {
    o = o || {};
    var a = (fase || 0) * Math.PI * 2,
      X = o.x || 0,
      Z = o.z || 0,
      L = o.largo == null ? 0.15 : o.largo,
      at = clamp01(o.ataque || 0),
      lado = o.lado || 1;
    var s = Math.sin(a),
      c = Math.cos(a);
    return {
      cadera: [X + 0.035 * s, 0.965 + 0.018 * Math.abs(c) - 0.04 * at, Z],
      tronco: [9 + 12 * at, 7 * s, lado * (5 + 4 * s)],
      cabeza: [-4 - 6 * at, -9 * s, lado * (20 + 5 * Math.sin(a * 0.5))],
      manoI: [X - 0.22 + 0.03 * s, 1.43 + 0.05 * Math.sin(a + 1.3), Z + 0.74 + 0.05 * s + 0.1 * at],
      manoD: [X + 0.22 + 0.03 * s, 1.39 + 0.05 * Math.sin(a + 2.6), Z + 0.72 - 0.05 * s + 0.1 * at],
      codoI: [0.4, -1, 0],
      codoD: [0.4, -1, 0],
      pieI: [X - 0.15, 0.115 + 0.07 * Math.max(0, s), Z + L * c],
      pieD: [X + 0.15, 0.115 + 0.07 * Math.max(0, -s), Z - L * c],
      rodillaI: [0.15, 0, 1],
      rodillaD: [0.15, 0, 1]
    };
  }
  function correr(fase, o) {
    o = o || {};
    var a = (fase || 0) * Math.PI * 2,
      X = o.x || 0,
      Z = o.z || 0,
      S = o.suelo == null ? 0 : o.suelo;
    var c = clamp01(o.cansancio || 0),
      L = (o.largo == null ? 0.27 : o.largo) * (1 - 0.3 * c),
      H = (o.alto == null ? 0.24 : o.alto) * (1 - 0.55 * c);
    var p = {
      cadera: [X + 0.015 * Math.sin(a), S + 0.975 - 0.015 * c + 0.022 * Math.cos(2 * a), Z],
      tronco: [7 + 9 * c, 7 * Math.sin(a), 3 * c * Math.sin(a * 0.5)],
      cabeza: [-6 - 4 * c, -5 * Math.sin(a), 0],
      rodillaI: [0.04, 0, 1],
      rodillaD: [0.04, 0, 1],
      pies: [0, 0]
    };
    [0, 1].forEach(function (i) {
      var ai = a + i * Math.PI,
        s = i ? 1 : -1,
        sn = Math.sin(ai),
        lift = sn < 0 ? H * Math.pow(-sn, 0.8) : 0;
      p[i ? 'pieD' : 'pieI'] = [X + s * 0.12, S + 0.115 + lift, Z + L * Math.cos(ai) - 0.06 * lift / Math.max(H, 0.01)];
      p.pies[i] = sn < 0 ? 28 * -sn : 4;
      // el brazo de este lado va al reves que su pierna
      var f = -Math.cos(ai) * (1 - 0.5 * c),
        L2 = s < 0 ? 'I' : 'D';
      p['mano' + L2] = [X + s * (0.27 + 0.03 * c), S + 1.08 - 0.12 * c + 0.1 * Math.max(0, f), Z + 0.06 + 0.24 * f];
      p['codo' + L2] = [0.15, -0.7, -0.75];
    });
    return p;
  }
  OBJ.colchoneta = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      c = cojin(1, 0.04, 1, m.gris);
    g.add(c);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        c.scale.set(o.ancho || 0.7, 1, o.largo || 1.9);
        c.position.y = 0.02;
      }
    };
  };
  // torre de polea: columna, placas y la roldana a la altura alto; el cable baja hasta fin (con su agarre)
  OBJ.polea = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      base = new THREE.Group();
    g.add(base);
    var col = caja(0.16, 2.3, 0.16, m.gris);
    col.position.set(0, 1.15, -0.12);
    base.add(col);
    var pila = caja(0.32, 0.6, 0.18, m.blanco);
    pila.position.set(0, 0.36, -0.3);
    base.add(pila);
    [0.18, 0.3, 0.42, 0.54].forEach(function (y) {
      var l = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.008, 0.19), m.tinta);
      l.position.set(0, y, -0.3);
      base.add(l);
    });
    var pieBase = caja(0.6, 0.05, 0.6, m.oscuro, 0.01);
    pieBase.position.set(0, 0.025, -0.2);
    base.add(pieBase);
    var rold = new THREE.Group();
    base.add(rold);
    var rueda = cilindro(0.075, 0.045, 32, m.blanco);
    rueda.rotation.z = Math.PI / 2;
    rold.add(rueda);
    var soporte = caja(0.06, 0.06, 0.16, m.oscuro, 0.01);
    soporte.position.set(0, 0, -0.08);
    rold.add(soporte);
    var cable = cilindro(0.009, 1, 8, m.tinta, 0);
    cable.userData.largo = 1;
    g.add(cable);
    var agarres = {
      cuerda: function () {
        var a = new THREE.Group();
        [-1, 1].forEach(function (s) {
          var t = cilindro(0.022, 0.32, 12, m.oscuro, 0.008);
          t.position.set(s * 0.06, -0.15, 0);
          t.rotation.z = s * 0.35;
          a.add(t);
          var bo = elipsoide(0.035, 0.035, 0.035, m.oscuro, 0.008);
          bo.position.set(s * 0.115, -0.3, 0);
          a.add(bo);
        });
        return a;
      }(),
      barra: function () {
        var a = new THREE.Group();
        var b = cilindro(0.022, 0.6, 12, m.gris);
        b.rotation.z = Math.PI / 2;
        a.add(b);
        return a;
      }(),
      manija: function () {
        var a = new THREE.Group();
        var b = cilindro(0.02, 0.14, 12, m.gris);
        b.rotation.z = Math.PI / 2;
        b.position.y = -0.06;
        a.add(b);
        return a;
      }()
    };
    Object.keys(agarres).forEach(function (k) {
      g.add(agarres[k]);
    });
    // la cuerda en V hasta las dos manos
    var sogas = [0, 1].map(function () {
      var c = cilindro(0.02, 1, 12, m.oscuro, 0.008);
      g.add(c);
      return c;
    });
    var nudos = [0, 1].map(function () {
      var n = elipsoide(0.035, 0.035, 0.035, m.oscuro, 0.008);
      g.add(n);
      return n;
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(base, {
          p: o.p,
          giro: o.giro
        });
        var alto = o.alto == null ? 2.1 : o.alto;
        rold.position.set(0, alto, 0.02);
        base.updateMatrixWorld(true);
        var desde = rold.getWorldPosition(v(0, 0, 0));
        var fin = vec(o.fin, desde.clone().add(v(0, -1, 0.3)));
        entre(cable, desde, fin);
        Object.keys(agarres).forEach(function (k) {
          agarres[k].visible = !o.manos && k === (o.agarre || 'cuerda');
        });
        sogas.forEach(function (c, i) {
          c.visible = nudos[i].visible = !!o.manos;
          if (o.manos) {
            var mn = vec(o.manos[i]);
            entre(c, fin, mn);
            nudos[i].position.copy(mn);
          }
        });
        var ag = agarres[o.agarre || 'cuerda'];
        ag.position.copy(fin);
        var dirC = fin.clone().sub(desde).normalize();
        var ejeX = vec(o.eje, v(1, 0, 0));
        ejeX.sub(dirC.clone().multiplyScalar(ejeX.dot(dirC))).normalize();
        var zz = ejeX.clone().cross(dirC.clone().multiplyScalar(-1));
        ag.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ejeX, dirC.clone().multiplyScalar(-1), zz));
      }
    };
  };
  // barra fija (para colgarse): dos postes y la barra a la altura alto
  OBJ.barraFija = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var b = cilindro(0.026, 1.3, 16, m.gris);
    b.rotation.z = Math.PI / 2;
    g.add(b);
    var postes = [-1, 1].map(function (s) {
      var po = caja(0.08, 1, 0.08, m.oscuro, 0.01);
      g.add(po);
      return po;
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        var alto = o.alto || 2.35;
        b.position.set(0, alto, 0);
        postes.forEach(function (po, i) {
          po.scale.set(1, alto + 0.05, 1);
          po.position.set((i ? 1 : -1) * 0.65, (alto + 0.05) / 2, 0);
        });
      }
    };
  };
  // paralelas (fondos): dos barras a lo largo de z, separadas sep, a la altura alto
  OBJ.paralelas = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      barras = [],
      postes = [];
    [-1, 1].forEach(function (s) {
      var b = cilindro(0.028, 0.75, 16, m.gris);
      b.rotation.x = Math.PI / 2;
      g.add(b);
      barras.push(b);
      [-1, 1].forEach(function () {
        var po = caja(0.06, 1, 0.06, m.oscuro, 0.01);
        g.add(po);
        postes.push(po);
      });
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        var alto = o.alto || 1.25,
          sep = o.sep || 0.58;
        barras.forEach(function (b, i) {
          b.position.set((i ? 1 : -1) * sep / 2, alto, 0);
        });
        postes.forEach(function (po, i) {
          var s = i < 2 ? -1 : 1,
            z = (i % 2 ? 1 : -1) * 0.3;
          po.scale.set(1, alto, 1);
          po.position.set(s * (sep / 2 + 0.04), alto / 2, z);
        });
      }
    };
  };
  // rueda abdominal: rueda (eje en x) con su manija
  OBJ.rueda = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var r = cilindro(0.11, 0.07, 32, m.gris);
    r.rotation.z = Math.PI / 2;
    g.add(r);
    var cubo = cilindro(0.04, 0.075, 16, m.blanco);
    cubo.rotation.z = Math.PI / 2;
    g.add(cubo);
    var man = cilindro(0.02, 0.36, 12, m.oscuro, 0.008);
    man.rotation.z = Math.PI / 2;
    g.add(man);
    [-1, 1].forEach(function (s) {
      var h = cilindro(0.03, 0.09, 12, m.oscuro, 0.008);
      h.rotation.z = Math.PI / 2;
      h.position.x = s * 0.14;
      g.add(h);
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        g.position.y = vec(o.p, v(0, 0, 0)).y || 0.11;
      }
    };
  };

  // rodillo acolchado (a lo largo de x) en c; con pivote, la palanca negra que lo sostiene
  OBJ.rodillo = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var r = cilindro(0.07, 0.46, 32, m.gris);
    r.rotation.z = Math.PI / 2;
    g.add(r);
    var eje = cilindro(0.02, 0.62, 12, m.oscuro, 0.006);
    eje.rotation.z = Math.PI / 2;
    g.add(eje);
    var palanca = cilindro(0.025, 1, 12, m.oscuro, 0.008);
    palanca.userData.largo = 1;
    var piv = elipsoide(0.05, 0.05, 0.05, m.oscuro, 0.01);
    var raiz = new THREE.Group();
    raiz.add(g);
    raiz.add(palanca);
    raiz.add(piv);
    return {
      g: raiz,
      poner: function (o) {
        var c = vec(o.c);
        g.position.copy(c);
        g.scale.set((o.ancho || 0.46) / 0.46, 1, 1);
        palanca.visible = piv.visible = !!o.pivote;
        if (o.pivote) {
          var lx = ((o.ancho || 0.46) / 2 + 0.06) * (o.lado || 1);
          var pv = vec(o.pivote);
          pv.x = c.x + lx;
          entre(palanca, pv, v(c.x + lx, c.y, c.z));
          piv.position.copy(pv);
        }
      }
    };
  };
  // Smith: dos rieles verticales y la barra que corre por ellos a la altura barra
  OBJ.smith = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    [-1, 1].forEach(function (s) {
      var r = caja(0.07, 2.35, 0.07, m.gris);
      r.position.set(s * 0.82, 1.175, 0);
      g.add(r);
      var pie = caja(0.12, 0.05, 0.7, m.oscuro, 0.01);
      pie.position.set(s * 0.82, 0.025, 0);
      g.add(pie);
    });
    var arriba = caja(1.75, 0.08, 0.08, m.gris);
    arriba.position.set(0, 2.35, 0);
    g.add(arriba);
    var barra = OBJ.barra();
    g.add(barra.g);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        barra.poner({
          c: [0, o.barra || 1.5, 0],
          eje: [1, 0, 0]
        });
      }
    };
  };
  // maquina de abduccion (sentado): asiento, respaldo, la torre de pesas atras y dos brazos con
  // almohadillas que van por afuera de las rodillas. o = { p, giro, alto (asiento), respaldo (grados desde
  // la vertical, hacia atras), rodillas: [[x,y,z] izq, [x,y,z] der], pies: [[x,y,z], [x,y,z]] } (mundo)
  OBJ.abductora = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var asiento = cojin(0.52, 0.1, 0.5, m.gris);
    g.add(asiento);
    var resp = cojin(0.52, 0.1, 0.72, m.gris);
    g.add(resp);
    var col = cilindro(0.05, 1, 16, m.tinta, 0);
    g.add(col);
    var base = caja(0.64, 0.05, 1.05, m.oscuro, 0.01);
    g.add(base);
    var torre = caja(0.2, 1.55, 0.16, m.gris);
    g.add(torre);
    var pesas = [0, 1, 2, 3, 4, 5].map(function () {
      var q = caja(0.3, 0.07, 0.22, m.gris, 0.008);
      g.add(q);
      return q;
    });
    var poste = cilindro(0.03, 1, 12, m.tinta, 0);
    g.add(poste);
    var pivote = cilindro(0.06, 0.1, 18, m.tinta, 0);
    g.add(pivote);
    var pads = [0, 1].map(function () {
      var c = cojin(0.1, 0.26, 0.24, m.gris);
      g.add(c);
      return c;
    });
    var brazos = [0, 1].map(function () {
      var b = cilindro(0.026, 1, 12, m.tinta, 0);
      g.add(b);
      return b;
    });
    var bajadas = [0, 1].map(function () {
      var b = cilindro(0.022, 1, 12, m.tinta, 0);
      g.add(b);
      return b;
    });
    var apoyos = [0, 1].map(function () {
      var a = caja(0.15, 0.035, 0.22, m.oscuro, 0.01);
      g.add(a);
      return a;
    });
    var sombra = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m.sombra);
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.y = 0.002;
    g.add(sombra);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        g.updateMatrixWorld(true);
        var alto = o.alto || 0.5,
          ar = (o.respaldo == null ? 12 : o.respaldo) * RAD;
        asiento.position.set(0, alto - 0.05, 0.02);
        var bis = v(0, alto - 0.02, -0.24),
          dir = v(0, Math.cos(ar), -Math.sin(ar));
        resp.position.copy(bis.clone().add(dir.clone().multiplyScalar(0.38)).add(v(0, 0, -0.05)));
        resp.rotation.set(Math.PI / 2 - ar, 0, 0);
        entre(col, v(0, 0.05, 0.02), v(0, alto - 0.1, 0.02));
        base.position.set(0, 0.025, -0.05);
        torre.position.set(0, 0.775, -0.66);
        pesas.forEach(function (q, i) {
          q.position.set(0, 0.12 + i * 0.075, -0.52);
        });
        entre(poste, v(0, 0.05, -0.52), v(0, 0.6, -0.52));
        var piv = v(0, alto - 0.17, 0.2);
        pivote.position.copy(piv);
        var rod = o.rodillas || [[-0.2, alto + 0.08, 0.42], [0.2, alto + 0.08, 0.42]];
        [-1, 1].forEach(function (s, i) {
          var k = g.worldToLocal(vec(rod[i]));
          var yaw = Math.atan2(k.x, k.z - piv.z);
          var lado = v(Math.cos(yaw), 0, -Math.sin(yaw)).multiplyScalar(s);
          var c = k.clone().add(lado.clone().multiplyScalar(0.135)).add(v(0, -0.01, 0));
          pads[i].position.copy(c);
          pads[i].rotation.set(0, yaw, 0);
          var pie = c.clone().add(lado.clone().multiplyScalar(0.02));
          pie.y = piv.y;
          entre(brazos[i], piv, pie);
          entre(bajadas[i], pie, c.clone().add(v(0, -0.12, 0)));
          var pp = o.pies && o.pies[i] ? g.worldToLocal(vec(o.pies[i])) : v(s * 0.2, 0.12, 0.55);
          apoyos[i].position.set(pp.x, Math.max(0.05, pp.y - 0.1), pp.z + 0.04);
          apoyos[i].rotation.set(0, yaw, 0);
        });
        sombra.scale.set(0.9, 1.4, 1);
        sombra.position.z = -0.1;
      }
    };
  };
  // prensa a 45°: asiento y respaldo, rieles y la plataforma donde van los pies (plato)
  OBJ.prensa = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var asiento = cojin(0.5, 0.1, 0.5, m.gris);
    g.add(asiento);
    var resp = cojin(0.5, 0.1, 0.95, m.gris);
    g.add(resp);
    var base = caja(0.55, 0.35, 0.6, m.oscuro, 0.01);
    g.add(base);
    var rieles = [-1, 1].map(function (s) {
      var r = cilindro(0.03, 1, 12, m.oscuro, 0.008);
      r.userData.largo = 1;
      g.add(r);
      return r;
    });
    var plato = cojin(0.75, 0.06, 0.6, m.gris);
    g.add(plato);
    var carro = caja(0.6, 0.1, 0.4, m.blanco);
    g.add(carro);
    return {
      g: g,
      poner: function (o) {
        var cad = vec(o.cadera),
          u = vec(o.u, v(0, 0.7071, 0.7071)).normalize(),
          pl = vec(o.plato);
        // el asiento bajo la cadera, el respaldo acostado a 45° hacia atras
        asiento.position.set(0, cad.y - 0.24, cad.z + 0.06);
        asiento.rotation.set(-0.35, 0, 0);
        var atras = v(0, Math.sin(45 * RAD), -Math.cos(45 * RAD));
        resp.position.copy(cad.clone().add(atras.clone().multiplyScalar(0.5)).add(v(0, -0.17, -0.17)));
        resp.rotation.set(45 * RAD - Math.PI, 0, 0);
        base.position.set(0, (cad.y - 0.29) / 2, cad.z - 0.05);
        base.scale.set(1, Math.max(0.2, cad.y - 0.29) / 0.35, 1);
        var a0 = cad.clone().add(v(0, -0.2, 0.3)),
          a1 = a0.clone().add(u.clone().multiplyScalar(1.9));
        rieles.forEach(function (r, i) {
          var dx = v((i ? 1 : -1) * 0.36, 0, 0);
          entre(r, a0.clone().add(dx), a1.clone().add(dx));
        });
        var pp = pl.clone().add(u.clone().multiplyScalar(0.07));
        plato.position.copy(pp);
        plato.quaternion.setFromUnitVectors(v(0, 1, 0), u);
        carro.position.copy(pp.clone().add(u.clone().multiplyScalar(0.1)));
        carro.quaternion.copy(plato.quaternion);
      }
    };
  };

  /* ---------------- objetos: escenografia de los videos con Tor ---------------- */
  function luzMat(c, op) {
    return new global.THREE.MeshBasicMaterial({
      color: c,
      transparent: true,
      opacity: op,
      depthWrite: false,
      side: global.THREE.DoubleSide
    });
  }
  // farol: poste, brazo y la lampara con su cono de luz
  OBJ.farol = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var poste = cilindro(0.055, 2.75, 20, m.oscuro);
    poste.position.y = 1.375;
    g.add(poste);
    var base = cilindro(0.13, 0.16, 20, m.oscuro);
    base.position.y = 0.08;
    g.add(base);
    var brazo = cilindro(0.035, 0.55, 12, m.oscuro);
    brazo.rotation.z = Math.PI / 2;
    brazo.position.set(-0.26, 2.72, 0);
    g.add(brazo);
    var lamp = cilindro(0.16, 0.14, 24, m.oscuro);
    lamp.position.set(-0.5, 2.62, 0);
    g.add(lamp);
    var vidrio = elipsoide(0.12, 0.08, 0.12, m.amarillo, 0.01);
    vidrio.position.set(-0.5, 2.52, 0);
    g.add(vidrio);
    var cono = new THREE.Mesh(new THREE.ConeGeometry(1.0, 2.5, 40, 1, true), luzMat(YEL, 0.16));
    cono.position.set(-0.5, 1.27, 0);
    g.add(cono);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        cono.visible = o.luz !== false;
      }
    };
  };
  // jarra de cerveza: vaso con cerveza amarilla, espuma y el asa
  OBJ.jarra = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      cuerpo = new THREE.Group();
    g.add(cuerpo);
    var vaso = cilindro(0.08, 0.22, 28, m.amarillo);
    cuerpo.add(vaso);
    var espuma = elipsoide(0.088, 0.045, 0.088, m.blanco, 0.012);
    espuma.position.y = 0.115;
    cuerpo.add(espuma);
    var asa = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 10, 24, Math.PI), m.blanco);
    asa.rotation.z = -Math.PI / 2;
    asa.position.x = 0.085;
    cuerpo.add(asa);
    var asaB = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.03, 10, 24, Math.PI), MOTOR.mat.borde);
    asaB.rotation.z = -Math.PI / 2;
    asaB.position.x = 0.085;
    cuerpo.add(asaB);
    return {
      g: g,
      poner: function (o) {
        g.position.copy(vec(o.p));
        g.rotation.set((o.inclina || 0) * RAD, (o.giro || 0) * RAD, (o.ladea || 0) * RAD, 'YXZ');
        var k = o.s || 1;
        g.scale.set(k, k, k);
      }
    };
  };
  // balde: cuerpo gris, el borde y lo que tiene adentro (nivel 0..1, amarillo)
  OBJ.balde = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var geo = new THREE.CylinderGeometry(0.2, 0.15, 0.34, 32),
      geoB = new THREE.CylinderGeometry(0.2 + G * 0.8, 0.15 + G * 0.8, 0.34 + G * 1.6, 32);
    g.add(conBorde(geo, geoB, m.gris));
    var hueco = new THREE.Mesh(new THREE.CircleGeometry(0.175, 32), m.oscuro);
    hueco.rotation.x = -Math.PI / 2;
    hueco.position.y = 0.172;
    g.add(hueco);
    var liq = new THREE.Mesh(new THREE.CircleGeometry(0.17, 32), m.amarillo);
    liq.rotation.x = -Math.PI / 2;
    liq.position.y = 0.174;
    g.add(liq);
    var aro = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.012, 8, 40), m.tinta);
    aro.rotation.x = Math.PI / 2;
    aro.position.y = 0.17;
    g.add(aro);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        g.position.y = vec(o.p).y + 0.17;
        var n = clamp01(o.nivel || 0);
        liq.visible = n > 0.02;
        liq.scale.set(0.3 + 0.7 * n, 0.3 + 0.7 * n, 1);
      }
    };
  };
  function clamp01(x) {
    return Math.max(0, Math.min(1, x));
  }
  // cama: colchon, cabecera, almohada y la manta (cubre de los pies hasta manta 0..1)
  OBJ.cama = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var marco = cojin(1.15, 0.2, 2.2, m.gris);
    marco.position.set(0, 0.25, 0);
    g.add(marco);
    var colchon = cojin(1.05, 0.2, 2.1, m.blanco);
    colchon.position.set(0, 0.45, 0);
    g.add(colchon);
    var cabecera = cojin(1.2, 0.9, 0.1, m.gris);
    cabecera.position.set(0, 0.75, -1.12);
    g.add(cabecera);
    var almohada = cojin(0.62, 0.14, 0.36, m.blanco);
    almohada.position.set(0, 0.6, -0.82);
    g.add(almohada);
    var manta = cojin(1.12, 0.12, 1, m.amarillo);
    g.add(manta);
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        var pa = caja(0.08, 0.15, 0.08, m.oscuro, 0.01);
        pa.position.set(sx * 0.5, 0.075, sz * 1.0);
        g.add(pa);
      });
    });
    // la carpa (amanecer "asi"): un bulto conico en la manta, a carpaZ del centro de la cama (carpa 0..1)
    // perfil de sabana levantada: base ancha que sube suave y una cima redonda (no una punta)
    var perfil = [],
      perfilB = [];
    for (var q = 0; q <= 12; q++) {
      var t = q / 12,
        r = 0.2 * Math.pow(1 - t, 1.25) + 0.035 * Math.sin(Math.PI * t * 0.9);
      perfil.push(new THREE.Vector2(Math.max(0.002, r), t));
      perfilB.push(new THREE.Vector2(Math.max(0.002, r) + G * 0.8, t + G * 0.4));
    }
    var carpa = conBorde(new THREE.LatheGeometry(perfil, 32), new THREE.LatheGeometry(perfilB, 32), m.amarillo);
    g.add(carpa);
    var punta = elipsoide(0.05, 0.022, 0.05, m.amarillo, 0.008);
    g.add(punta);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        var c = clamp01(o.manta == null ? 0.7 : o.manta),
          L = 2.1 * c,
          my = o.mantaY || 0.62;
        manta.scale.set(1, 1, Math.max(0.05, L));
        manta.position.set(0, my, 1.05 - L / 2);
        manta.visible = c > 0.02;
        var k = clamp01(o.carpa || 0),
          h = 0.2 * k;
        carpa.visible = punta.visible = k > 0.02 && c > 0.02;
        if (k > 0.02) {
          var z = o.carpaZ == null ? -0.42 : o.carpaZ;
          carpa.scale.set(0.7 + 0.3 * k, h, 0.7 + 0.3 * k);
          carpa.position.set(o.carpaX || 0, my + 0.04, z);
          punta.position.set(o.carpaX || 0, my + 0.04 + h - 0.012, z);
        }
      }
    };
  };
  // almohada suelta (la que tapa la carpa): p, giro, inclina, ladea
  OBJ.almohada = chico(function (g, m) {
    g.add(cojin(0.56, 0.13, 0.36, m.blanco));
  });
  // mesa (escritorio del podcast, la mesa de la cocina): tablero de madera a la altura alto, con sus patas
  OBJ.mesa = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var tab = caja(1, 0.05, 1, madera(), 0.012);
    g.add(tab);
    var patas = [0, 1, 2, 3].map(function () {
      var pa = caja(0.05, 1, 0.05, maderaOscura(), 0.01);
      g.add(pa);
      return pa;
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        var an = o.ancho || 1.3,
          la = o.largo || 0.7,
          al = o.alto || 0.76;
        tab.scale.set(an, 1, la);
        tab.position.y = al - 0.025;
        patas.forEach(function (pa, i) {
          pa.scale.set(1, al - 0.05, 1);
          pa.position.set((i % 2 ? 1 : -1) * (an / 2 - 0.06), (al - 0.05) / 2, (i < 2 ? 1 : -1) * (la / 2 - 0.06));
        });
      }
    };
  };
  // silla: asiento a 0.47, cuatro patas y el respaldo (atras, del lado -z)
  OBJ.silla = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var asiento = cojin(0.46, 0.06, 0.44, m.oscuro);
    asiento.position.y = 0.47;
    g.add(asiento);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) {
      var pa = caja(0.035, 0.45, 0.035, m.gris, 0.008);
      pa.position.set(q[0] * 0.19, 0.225, q[1] * 0.18);
      g.add(pa);
    });
    var resp = cojin(0.46, 0.42, 0.06, m.oscuro);
    resp.position.set(0, 0.78, -0.21);
    g.add(resp);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
      }
    };
  };
  // microfono de podcast con su brazo: la base atornillada a la mesa en p, el brazo sube y el micro mira hacia a
  OBJ.microfono = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var base = cilindro(0.05, 0.04, 20, m.oscuro, 0.008);
    g.add(base);
    var b1 = cilindro(0.012, 1, 8, m.oscuro, 0.006);
    b1.userData.largo = 1;
    g.add(b1);
    var b2 = cilindro(0.012, 1, 8, m.oscuro, 0.006);
    b2.userData.largo = 1;
    g.add(b2);
    var codo = elipsoide(0.022, 0.022, 0.022, m.oscuro, 0.006);
    g.add(codo);
    var micro = new THREE.Group();
    g.add(micro);
    var cuerpo = cilindro(0.042, 0.17, 24, m.oscuro, 0.008);
    micro.add(cuerpo);
    var reja = elipsoide(0.046, 0.06, 0.046, m.negro || m.oscuro, 0.008);
    reja.position.y = 0.1;
    micro.add(reja);
    return {
      g: g,
      poner: function (o) {
        var p0 = vec(o.p),
          a = vec(o.a, p0.clone().add(v(0, 0.4, 0.3)));
        base.position.copy(p0).add(v(0, 0.02, 0));
        var c = vec(o.codo, p0.clone().add(v(0, 0.5, -0.05)));
        entre(b1, p0, c);
        entre(b2, c, a);
        codo.position.copy(c);
        micro.position.copy(a);
        var dir = vec(o.mira, a.clone().add(v(0, 0, 1))).sub(a).normalize();
        micro.quaternion.setFromUnitVectors(v(0, 1, 0), dir);
      }
    };
  };
  // laptop abierta (la de la Cobra en el sofa): p, giro, inclina; abre 0..1
  OBJ.laptop = chico(function (g, m, THREE) {
    g.add(caja(0.34, 0.018, 0.24, m.oscuro, 0.008));
    var bis = new THREE.Group();
    bis.position.set(0, 0.01, -0.12);
    g.add(bis);
    var tapa = caja(0.34, 0.24, 0.014, m.oscuro, 0.008);
    tapa.position.set(0, 0.12, 0);
    bis.add(tapa);
    var pant = caja(0.3, 0.2, 0.003, m.amarillo, 0);
    pant.position.set(0, 0.12, 0.009);
    bis.add(pant);
    g.userData.act = function (o) {
      bis.rotation.x = -1.75 * (o.abre == null ? 1 : clamp01(o.abre));
    };
  });
  // el huevo: entero (cascara blanca, forma de huevo) o frito (la clara y la yema) con frito: true
  OBJ.huevo = chico(function (g, m, THREE) {
    var geo = new THREE.SphereGeometry(1, 32, 24),
      pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var y = pos.getY(i),
        k = 1 - 0.16 * y;
      pos.setX(i, pos.getX(i) * k);
      pos.setZ(i, pos.getZ(i) * k);
    }
    geo.computeVertexNormals();
    var entero = conBorde(geo, geo, m.blanco, [0.03, 0.04, 0.03], [0.03 + G * 0.5, 0.04 + G * 0.5, 0.03 + G * 0.5]);
    g.add(entero);
    var frito = new THREE.Group();
    g.add(frito);
    var sh = new THREE.Shape();
    for (var j = 0; j <= 24; j++) {
      var an = j / 24 * Math.PI * 2,
        r = 0.09 * (1 + 0.12 * Math.sin(an * 3) + 0.06 * Math.cos(an * 5));
      if (j) sh.lineTo(Math.cos(an) * r, Math.sin(an) * r);else sh.moveTo(Math.cos(an) * r, Math.sin(an) * r);
    }
    var clara = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, {
      depth: 0.008,
      bevelEnabled: false
    }), m.blanco);
    clara.rotation.x = -Math.PI / 2;
    frito.add(clara);
    var borde = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, {
      depth: 0.006,
      bevelEnabled: false
    }), MOTOR.mat.borde);
    borde.rotation.x = -Math.PI / 2;
    borde.scale.set(1.06, 1.06, 1);
    borde.position.y = -0.002;
    frito.add(borde);
    var yema = elipsoide(0.034, 0.02, 0.034, m.amarillo, 0.006);
    yema.position.set(0.01, 0.012, -0.008);
    frito.add(yema);
    g.userData.act = function (o) {
      entero.visible = !o.frito;
      frito.visible = !!o.frito;
    };
  });
  // la sarten (con su mango): p, giro
  OBJ.sarten = chico(function (g, m) {
    g.add(cilindro(0.15, 0.04, 32, m.oscuro, 0.008));
    var mango = caja(0.26, 0.025, 0.04, m.oscuro, 0.008);
    mango.position.set(0.27, 0.01, 0);
    g.add(mango);
  });
  // sofa: base, respaldo, brazos y almohadones
  OBJ.sofa = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var base = cojin(1.9, 0.3, 0.85, m.gris);
    base.position.set(0, 0.25, 0);
    g.add(base);
    var asiento = cojin(1.5, 0.14, 0.72, m.gris);
    asiento.position.set(0, 0.46, 0.05);
    g.add(asiento);
    var resp = cojin(1.9, 0.75, 0.22, m.gris);
    resp.position.set(0, 0.75, -0.36);
    resp.rotation.x = -0.12;
    g.add(resp);
    [-1, 1].forEach(function (s) {
      var br = cojin(0.22, 0.6, 0.85, m.gris);
      br.position.set(s * 0.86, 0.5, 0);
      g.add(br);
    });
    [-1, 0, 1].forEach(function (k) {
      var a = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.62, 0.012), m.tinta);
      a.position.set(k * 0.5, 0.78, -0.235);
      a.rotation.x = -0.12;
      if (k) g.add(a);
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
      }
    };
  };
  // manta suelta (sobre las piernas en el sofa)
  OBJ.manta = function () {
    var g = cojin(1, 0.1, 1, MOTOR.mat.amarillo);
    return {
      g: g,
      poner: function (o) {
        g.position.copy(vec(o.p));
        g.rotation.set((o.inclina || 0) * RAD, (o.giro || 0) * RAD, 0);
        g.scale.set(o.ancho || 0.8, o.alto || 1, o.largo || 0.7);
      }
    };
  };
  // nevera abierta vista de frente: caja, puerta abierta, estantes y la luz de adentro
  OBJ.nevera = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var cuerpo = caja(0.9, 1.9, 0.7, m.blanco);
    cuerpo.position.set(0, 0.95, 0);
    g.add(cuerpo);
    var adentro = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.7), luzMat(0xFFF3A6, 1));
    adentro.position.set(0, 0.95, 0.352);
    g.add(adentro);
    [0.45, 0.85, 1.25, 1.6].forEach(function (y) {
      var e = caja(0.78, 0.025, 0.05, m.gris, 0.008);
      e.position.set(0, y, 0.33);
      g.add(e);
    });
    var puerta = new THREE.Group();
    var pu = caja(0.9, 1.9, 0.08, m.blanco);
    pu.position.set(-0.45, 0, 0);
    puerta.add(pu);
    var mani = caja(0.04, 0.4, 0.04, m.oscuro, 0.008);
    mani.position.set(-0.8, 0.2, 0.07);
    puerta.add(mani);
    puerta.position.set(0.45, 0.95, 0.39);
    g.add(puerta);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        puerta.rotation.y = o.abre == null ? 1.9 : o.abre;
      }
    };
  };
  // tacho de basura con la tapa (abre 0..1)
  OBJ.tacho = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var geo = new THREE.CylinderGeometry(0.24, 0.2, 0.62, 32),
      geoB = new THREE.CylinderGeometry(0.24 + G * 0.8, 0.2 + G * 0.8, 0.62 + G * 1.6, 32);
    var c = conBorde(geo, geoB, m.gris);
    c.position.y = 0.31;
    g.add(c);
    var hueco = new THREE.Mesh(new THREE.CircleGeometry(0.22, 32), m.oscuro);
    hueco.rotation.x = -Math.PI / 2;
    hueco.position.y = 0.622;
    g.add(hueco);
    var bisagra = new THREE.Group();
    bisagra.position.set(0, 0.63, -0.24);
    g.add(bisagra);
    var tapa = cilindro(0.26, 0.05, 32, m.oscuro);
    tapa.position.set(0, 0.02, 0.24);
    bisagra.add(tapa);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        bisagra.rotation.x = -1.6 * clamp01(o.abre || 0);
      }
    };
  };
  // cosas chicas en la mano: celular, helado, vape (p, giro, inclina, ladea, s)
  function chico(construye) {
    return function () {
      var THREE = global.THREE,
        g = new THREE.Group();
      construye(g, MOTOR.mat, THREE);
      return {
        g: g,
        poner: function (o) {
          g.position.copy(vec(o.p));
          g.rotation.set((o.inclina || 0) * RAD, (o.giro || 0) * RAD, (o.ladea || 0) * RAD, 'YXZ');
          var k = o.s || 1;
          g.scale.set(k, k, k);
          if (g.userData.act) g.userData.act(o);
        }
      };
    };
  }
  OBJ.celular = chico(function (g, m) {
    g.add(caja(0.085, 0.165, 0.014, m.oscuro, 0.008));
    var pant = caja(0.07, 0.14, 0.004, m.amarillo, 0);
    pant.position.z = 0.009;
    g.add(pant);
    g.userData.act = function (o) {
      pant.visible = o.prendido !== false;
    };
  });
  OBJ.helado = chico(function (g, m) {
    g.add(cilindro(0.09, 0.13, 28, m.blanco));
    var banda = cilindro(0.093, 0.04, 28, m.amarillo, 0);
    g.add(banda);
    var bola = elipsoide(0.08, 0.04, 0.08, m.amarillo, 0.01);
    bola.position.y = 0.07;
    g.add(bola);
    var cuch = cilindro(0.01, 0.16, 8, m.gris, 0.006);
    cuch.position.set(0.03, 0.1, 0);
    cuch.rotation.z = -0.5;
    g.add(cuch);
  });
  // el shaker de la proteina (el batido): vaso gris con la banda amarilla y la tapa negra con su pico
  OBJ.shaker = chico(function (g, m) {
    var cuerpo = cilindro(0.045, 0.16, 24, m.blanco, 0.008);
    cuerpo.position.y = 0.08;
    g.add(cuerpo);
    var banda = cilindro(0.047, 0.05, 24, m.amarillo, 0);
    banda.position.y = 0.075;
    g.add(banda);
    var tapa = cilindro(0.049, 0.035, 24, m.oscuro, 0.008);
    tapa.position.y = 0.175;
    g.add(tapa);
    var pico = cilindro(0.012, 0.03, 12, m.oscuro, 0.006);
    pico.position.set(0.02, 0.205, 0);
    g.add(pico);
  });
  // el parlante portatil (el del fan que pone la base, "voy pa' adentro"): tambor negro con la cara hacia +z,
  // el aro amarillo y el cono que salta con el bombo (o.pulso 0..1) y su asa arriba
  OBJ.parlante = chico(function (g, m, THREE) {
    var cuerpo = cilindro(0.13, 0.13, 32, m.oscuro, 0.01);
    cuerpo.rotation.x = Math.PI / 2;
    g.add(cuerpo);
    var aro = cilindro(0.108, 0.012, 32, m.amarillo, 0);
    aro.rotation.x = Math.PI / 2;
    aro.position.z = 0.066;
    g.add(aro);
    var cara = cilindro(0.094, 0.012, 32, m.oscuro, 0);
    cara.rotation.x = Math.PI / 2;
    cara.position.z = 0.07;
    g.add(cara);
    var cono = elipsoide(0.055, 0.055, 0.03, m.gris, 0.006);
    cono.position.z = 0.074;
    g.add(cono);
    var tapon = elipsoide(0.02, 0.02, 0.012, m.amarillo, 0);
    tapon.position.z = 0.1;
    g.add(tapon);
    [-0.07, 0.07].forEach(function (x) {
      var pata = caja(0.025, 0.07, 0.025, m.oscuro, 0.006);
      pata.position.set(x, 0.15, 0);
      g.add(pata);
    });
    var asa = caja(0.17, 0.025, 0.035, m.oscuro, 0.006);
    asa.position.set(0, 0.185, 0);
    g.add(asa);
    g.userData.act = function (o) {
      var k = clamp01(o.pulso || 0);
      cono.scale.set(1 + 0.12 * k, 1 + 0.12 * k, 1 + 1.4 * k);
      tapon.position.z = 0.1 + 0.035 * k;
    };
  });
  OBJ.vape = chico(function (g, m) {
    g.add(cilindro(0.018, 0.13, 16, m.oscuro, 0.008));
    var punta = cilindro(0.012, 0.03, 12, m.amarillo, 0.006);
    punta.position.y = 0.075;
    g.add(punta);
  });
  // paquete de un snack: caja amarilla con su etiqueta blanca (la tabla) atras
  OBJ.paquete = chico(function (g, m) {
    g.add(caja(0.3, 0.4, 0.08, m.amarillo, 0.01));
    var frente = caja(0.2, 0.12, 0.004, m.blanco, 0.006);
    frente.position.set(0, 0.06, 0.042);
    g.add(frente);
    var tabla = caja(0.22, 0.3, 0.004, m.blanco, 0.006);
    tabla.position.set(0, 0, -0.042);
    g.add(tabla);
    [0.08, 0.03, -0.02, -0.07].forEach(function (y) {
      var l = caja(0.16, 0.008, 0.002, m.tinta, 0);
      l.position.set(0, y, -0.046);
      g.add(l);
    });
  });
  // un brazo que entra a cuadro (el que ofrece "la ultima"): de a (hombro, afuera) a b (la mano)
  OBJ.brazo = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var b = capsula(0.075, 1, m.blanco);
    g.add(b);
    var mano = elipsoide(0.075, 0.075, 0.075, m.blanco);
    g.add(mano);
    return {
      g: g,
      poner: function (o) {
        var a = vec(o.a),
          c = vec(o.b);
        entre(b, a, c);
        mano.position.copy(c);
      }
    };
  };

  /* --- la isla (el naufrago) --- */
  function madera() {
    return tonoEsc(0xC9A57A, 0xA88660);
  }
  function maderaOscura() {
    return tonoEsc(0x8A6A4E, 0x6E5440);
  }
  // coco: abierto (con la tapa cortada y una pajita) o entero
  OBJ.coco = chico(function (g, m) {
    g.add(elipsoide(0.085, 0.092, 0.085, maderaOscura(), 0.01));
    var tapa = cilindro(0.058, 0.006, 24, m.blanco, 0);
    tapa.position.y = 0.08;
    g.add(tapa);
    var pajita = cilindro(0.008, 0.16, 8, m.amarillo, 0.004);
    pajita.position.set(0.025, 0.14, 0);
    pajita.rotation.z = -0.3;
    g.add(pajita);
    g.userData.act = function (o) {
      tapa.visible = pajita.visible = !!o.abierto;
    };
  });
  // fogata: piedras, lenos en tipi y llamas que titilan (o.llama 0..1, o.T)
  OBJ.fogata = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    for (var i = 0; i < 9; i++) {
      var a = i / 9 * Math.PI * 2,
        pi = elipsoide(0.075, 0.05, 0.065, tonoEsc(GRY, 0xB7AFA2), 0.01);
      pi.position.set(0.32 * Math.cos(a), 0.035, 0.32 * Math.sin(a));
      g.add(pi);
    }
    for (var k = 0; k < 4; k++) {
      var b = k / 4 * Math.PI * 2 + 0.4,
        l = cilindro(0.032, 1, 10, maderaOscura(), 0.01);
      entre(l, v(0.24 * Math.cos(b), 0.02, 0.24 * Math.sin(b)), v(0.03 * Math.cos(b), 0.34, 0.03 * Math.sin(b)));
      g.add(l);
    }
    var llamas = [[0, 0, 0.13, 0.5, RED], [0.06, 0.05, 0.075, 0.34, YEL], [-0.07, 0.03, 0.07, 0.3, YEL], [0.01, -0.07, 0.07, 0.32, YEL], [0.0, 0.06, 0.05, 0.22, RED]].map(function (q) {
      var c = new THREE.Mesh(new THREE.ConeGeometry(q[2], q[3], 14), plana(q[4]));
      c.userData.q = q;
      g.add(c);
      return c;
    });
    var halo = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16), luzMat(YEL, 0.1));
    halo.position.y = 0.3;
    g.add(halo);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        var t = o.T || 0,
          k = o.llama == null ? 1 : o.llama;
        llamas.forEach(function (c, i) {
          var q = c.userData.q,
            f = (0.82 + 0.18 * Math.sin(t * (8 + i * 3.1) + i)) * k;
          c.visible = k > 0.02;
          c.scale.set(Math.max(0.01, k), Math.max(0.01, f), Math.max(0.01, k));
          c.position.set(q[0] + 0.015 * Math.sin(t * 6 + i * 2) * k, 0.06 + q[3] * f / 2, q[1]);
        });
        halo.visible = k > 0.05 && !!o.brillo;
        halo.scale.setScalar(0.6 + 0.4 * k + 0.05 * Math.sin(t * 9));
      }
    };
  };
  // lanza: el palo entre o.de y o.a, con la punta en o.a
  OBJ.lanza = function () {
    var THREE = global.THREE,
      g = new THREE.Group();
    var palo = cilindro(0.014, 1, 8, madera(), 0.006);
    g.add(palo);
    var punta = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.13, 10), tonoEsc(GRY, 0xB7AFA2));
    g.add(punta);
    return {
      g: g,
      poner: function (o) {
        var a = vec(o.de),
          b = vec(o.a);
        entre(palo, a, b);
        var d = b.clone().sub(a).normalize();
        punta.position.copy(b).add(d.clone().multiplyScalar(0.055));
        punta.quaternion.setFromUnitVectors(v(0, 1, 0), d);
      }
    };
  };
  // pez (mira a +x)
  OBJ.pez = chico(function (g, m, THREE) {
    g.add(elipsoide(0.12, 0.05, 0.026, m.amarillo, 0.01));
    var cola = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.08, 3), m.amarillo);
    cola.rotation.z = -Math.PI / 2;
    cola.position.x = -0.14;
    cola.scale.z = 0.4;
    g.add(cola);
    [-1, 1].forEach(function (s) {
      var o = elipsoide(0.011, 0.011, 0.005, m.tinta, 0);
      o.position.set(0.075, 0.014, s * 0.024);
      g.add(o);
    });
  });
  // cangrejo
  OBJ.cangrejo = chico(function (g, m) {
    var c = elipsoide(0.1, 0.045, 0.075, m.rojo, 0.01);
    c.position.y = 0.065;
    g.add(c);
    [-1, 1].forEach(function (s) {
      var pinza = elipsoide(0.042, 0.026, 0.03, m.rojo, 0.008);
      pinza.position.set(s * 0.13, 0.085, 0.09);
      g.add(pinza);
      g.add(trazo([[s * 0.07, 0.065, 0.04], [s * 0.12, 0.085, 0.075]], 0.011, m.rojo));
      for (var i = 0; i < 3; i++) g.add(trazo([[s * 0.08, 0.055, -0.02 + i * 0.03], [s * 0.15, 0.035, -0.03 + i * 0.03], [s * 0.17, 0.0, -0.035 + i * 0.03]], 0.007, m.tinta));
      var ojo = elipsoide(0.015, 0.015, 0.015, m.blanco, 0.006);
      ojo.position.set(s * 0.03, 0.125, 0.05);
      g.add(ojo);
      var pu = elipsoide(0.006, 0.006, 0.004, m.tinta, 0);
      pu.position.set(s * 0.03, 0.125, 0.066);
      g.add(pu);
    });
  });
  // la pelota con cara (el amigo del naufrago): o.pinta 0..1 dibuja la cara de a poco
  OBJ.pelota = chico(function (g, m) {
    var r = 0.115;
    g.add(elipsoide(r, r, r, m.blanco, 0.012));
    var arco = function (f) {
      var pts = [];
      for (var i = 0; i <= 12; i++) {
        var t = -1.25 + 2.5 * i / 12;
        pts.push(f(t));
      }
      return trazo(pts, 0.0045, m.linea);
    };
    g.add(arco(function (t) {
      return [r * 0.42, r * 0.905 * Math.cos(t), -r * 0.905 * Math.sin(t)];
    }));
    g.add(arco(function (t) {
      return [-r * 0.42, r * 0.905 * Math.cos(t), -r * 0.905 * Math.sin(t)];
    }));
    g.add(arco(function (t) {
      return [r * 0.905 * Math.sin(t), r * 0.42, -r * 0.905 * Math.cos(t)];
    }));
    var en = function (x, y) {
      return [x, y, Math.sqrt(Math.max(r * r - x * x - y * y, 0)) + 0.002];
    };
    var ojos = [-1, 1].map(function (s) {
      var o = elipsoide(0.012, 0.016, 0.006, m.tinta, 0);
      var q = en(s * 0.035, 0.028);
      o.position.set(q[0], q[1], q[2]);
      g.add(o);
      return o;
    });
    var pts = [];
    for (var i = 0; i <= 10; i++) {
      var t = i / 10,
        x = -0.05 + 0.1 * t;
      pts.push(en(x, -0.02 - 0.03 * Math.sin(Math.PI * t)));
    }
    var boca = trazo(pts, 0.007, m.tinta);
    g.add(boca);
    g.userData.act = function (o) {
      var k = o.pinta == null ? 1 : o.pinta;
      ojos[0].visible = k > 0.2;
      ojos[1].visible = k > 0.4;
      boca.visible = k > 0.75;
    };
  });
  // el balon de futbol: blanco con los 12 pentagonos negros; p es el centro (en el piso, y = 0.11); rueda con inclina (sobre x) y giro
  OBJ.balon = chico(function (g, m, THREE) {
    var r = 0.11,
      f = (1 + Math.sqrt(5)) / 2;
    g.add(elipsoide(r, r, r, m.blanco, 0.01));
    [[0, 1, f], [0, 1, -f], [0, -1, f], [0, -1, -f], [1, f, 0], [1, -f, 0], [-1, f, 0], [-1, -f, 0], [f, 0, 1], [f, 0, -1], [-f, 0, 1], [-f, 0, -1]].forEach(function (q) {
      var n = v(q[0], q[1], q[2]).normalize(),
        pent = new THREE.Mesh(new THREE.CircleGeometry(0.041, 5), m.tinta);
      pent.position.copy(n.clone().multiplyScalar(r * 0.985));
      pent.lookAt(n.clone().multiplyScalar(2 * r));
      g.add(pent);
    });
  });
  // el cono de entrenamiento (amarillo con su base)
  OBJ.cono = chico(function (g, m, THREE) {
    var c = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.28, 24), m.amarillo);
    c.position.y = 0.16;
    g.add(c);
    var b = caja(0.24, 0.025, 0.24, m.amarillo, 0.006);
    b.position.y = 0.0125;
    g.add(b);
    var franja = cilindro(0.062, 0.035, 24, m.blanco, 0);
    franja.position.y = 0.2;
    g.add(franja);
  });
  // tronco (para cargar al hombro): entre o.de y o.a
  OBJ.tronco = function () {
    var THREE = global.THREE,
      g = new THREE.Group();
    var t = cilindro(0.1, 1, 16, maderaOscura(), 0.012);
    g.add(t);
    var tapas = [0, 1].map(function () {
      var c = cilindro(0.088, 0.012, 16, tonoEsc(0xE6CFA0, 0xD9B98A), 0);
      g.add(c);
      return c;
    });
    return {
      g: g,
      poner: function (o) {
        var a = vec(o.de),
          b = vec(o.a),
          d = b.clone().sub(a).normalize();
        entre(t, a, b);
        tapas[0].position.copy(a).sub(d.clone().multiplyScalar(0.004));
        tapas[0].quaternion.setFromUnitVectors(v(0, 1, 0), d);
        tapas[1].position.copy(b).add(d.clone().multiplyScalar(0.004));
        tapas[1].quaternion.setFromUnitVectors(v(0, 1, 0), d);
      }
    };
  };
  // un arbol con una rama horizontal a la altura alto (para colgarse)
  OBJ.rama = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var tronco = cilindro(0.14, 1, 14, madera(), 0.012);
    g.add(tronco);
    var rama = cilindro(0.045, 1, 10, madera(), 0.008);
    g.add(rama);
    var punta = cilindro(0.03, 1, 8, madera(), 0.006);
    g.add(punta);
    var hojas = [[-1.0, 0.95, 0, 0.75], [-0.55, 0.75, 0.1, 0.5], [-1.35, 0.7, -0.1, 0.55], [0.7, 0.18, 0, 0.3]].map(function (q, i) {
      var h = elipsoide(q[3], q[3] * 0.8, q[3] * 0.85, i % 2 ? tonoEsc(0x0F7A50, 0x0B5C3C) : tonoEsc(GRN, 0x0F7A50), 0.02);
      h.userData.q = q;
      g.add(h);
      return h;
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        var alto = o.alto || 2.3;
        entre(tronco, v(-0.95, 0, -0.05), v(-0.95, alto + 0.75, -0.05));
        entre(rama, v(-0.95, alto, 0), v(0.6, alto - 0.03, 0));
        entre(punta, v(0.6, alto - 0.03, 0), v(0.95, alto + 0.12, 0));
        hojas.forEach(function (h) {
          var q = h.userData.q;
          h.position.set(q[0], alto + q[1], q[2]);
        });
      }
    };
  };
  // el barco del rescate
  OBJ.barco = chico(function (g, m) {
    var casco = caja(2.4, 0.55, 0.9, m.blanco, 0.02);
    casco.position.y = 0.28;
    g.add(casco);
    var franja = caja(2.42, 0.12, 0.92, m.rojo, 0);
    franja.position.y = 0.4;
    g.add(franja);
    var cab = caja(0.9, 0.55, 0.7, m.blanco, 0.02);
    cab.position.set(-0.25, 0.82, 0);
    g.add(cab);
    [-0.5, -0.25, 0].forEach(function (x) {
      var ve = caja(0.16, 0.16, 0.72, m.tinta, 0);
      ve.position.set(x, 0.9, 0);
      g.add(ve);
    });
    var mastil = cilindro(0.03, 1.0, 8, m.oscuro, 0.008);
    mastil.position.set(0.35, 1.3, 0);
    g.add(mastil);
    var bandera = caja(0.36, 0.22, 0.02, m.amarillo, 0.008);
    bandera.position.set(0.55, 1.68, 0);
    g.add(bandera);
    var proa = elipsoide(0.5, 0.27, 0.45, m.blanco, 0.02);
    proa.position.set(1.2, 0.3, 0);
    proa.scale.x = 0.7;
    g.add(proa);
  });
  // SOS escrito con piedras en la arena (o.k 0..1: las piedras aparecen de a poco)
  OBJ.sos = function () {
    var THREE = global.THREE,
      g = new THREE.Group(),
      piedras = [];
    var S = [[0.32, 0.38], [0.1, 0.48], [-0.18, 0.44], [-0.32, 0.26], [-0.2, 0.06], [0.0, 0.0], [0.2, -0.06], [0.32, -0.26], [0.18, -0.44], [-0.1, -0.48], [-0.32, -0.38]];
    var O = [];
    for (var i = 0; i <= 16; i++) {
      var a = i / 16 * Math.PI * 2;
      O.push([0.34 * Math.cos(a), 0.46 * Math.sin(a)]);
    }
    var muestra = function (pts, x0) {
      var out = [];
      for (var j = 0; j < pts.length - 1; j++) {
        var a = pts[j],
          b = pts[j + 1],
          d = Math.hypot(b[0] - a[0], b[1] - a[1]),
          n = Math.max(1, Math.round(d / 0.11));
        for (var k = 0; k < n; k++) out.push([x0 + a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
      }
      return out;
    };
    muestra(S, -1.05).concat(muestra(O, 0)).concat(muestra(S, 1.05)).forEach(function (q, i) {
      var pi = elipsoide(0.05, 0.03, 0.045, tonoEsc(GRY, 0xB7AFA2), 0.008);
      pi.position.set(q[0], 0.02, -q[1]);
      pi.rotation.y = azar(i) * 3;
      g.add(pi);
      piedras.push(pi);
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        var k = o.k == null ? 1 : o.k,
          n = Math.round(piedras.length * k);
        piedras.forEach(function (pi, i) {
          pi.visible = i < n;
        });
        g.scale.setScalar(o.s || 1);
      }
    };
  };
  /* --- el triatlon: la piscina contracorriente (Tor nada en el lugar) --- */
  function texAgua(a, b, rep) {
    return texturaCanvas(256, 256, function (cx) {
      cx.fillStyle = a;
      cx.fillRect(0, 0, 256, 256);
      cx.strokeStyle = b;
      cx.lineWidth = 6;
      cx.lineCap = 'round';
      for (var k = 0; k < 14; k++) {
        var x = azar(k) * 256,
          y = azar(k + 40) * 256;
        cx.beginPath();
        cx.moveTo(x - 26, y);
        cx.quadraticCurveTo(x, y - 10, x + 26, y);
        cx.stroke();
      }
      cx.strokeStyle = 'rgba(255,255,255,0.7)';
      cx.lineWidth = 3;
      for (var j = 0; j < 8; j++) {
        var x2 = azar(j + 90) * 256,
          y2 = azar(j + 130) * 256;
        cx.beginPath();
        cx.moveTo(x2 - 14, y2);
        cx.quadraticCurveTo(x2, y2 - 6, x2 + 14, y2);
        cx.stroke();
      }
    }, rep);
  }
  OBJ.piscina = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      W = 1.7,
      L = 3.6,
      H = 0.46;
    [-1, 1].forEach(function (s) {
      var lado = caja(0.1, H, L + 0.2, m.blanco, 0.015);
      lado.position.set(s * (W / 2 + 0.05), H / 2, 0);
      g.add(lado);
      var cab = caja(W + 0.2, H, 0.1, m.blanco, 0.015);
      cab.position.set(0, H / 2, s * (L / 2 + 0.05));
      g.add(cab);
    });
    var tex = texAgua('#9ED9BE', '#7CCBA8', [2, 4]);
    var agua = new THREE.Mesh(new THREE.PlaneGeometry(W, L), new THREE.MeshBasicMaterial({
      map: tex
    }));
    agua.rotation.x = -Math.PI / 2;
    agua.position.y = H - 0.07;
    g.add(agua);
    for (var i = 0; i < 16; i++) {
      var b = elipsoide(0.035, 0.03, 0.05, i % 2 ? m.amarillo : m.rojo, 0.006);
      b.position.set(W / 2 - 0.14, H - 0.06, -L / 2 + 0.12 + i * (L - 0.24) / 15);
      g.add(b);
    }
    [-0.2, 0.2].forEach(function (x) {
      var e = cilindro(0.02, 0.8, 8, m.gris, 0.006);
      e.position.set(x, H + 0.25, -L / 2 - 0.05);
      g.add(e);
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        tex.offset.y = -(o.T || 0) * 0.35;
      }
    };
  };
  OBJ.cigarro = chico(function (g, m) {
    var c = cilindro(0.009, 0.075, 10, m.blanco, 0.004);
    c.rotation.z = Math.PI / 2;
    g.add(c);
    var f = cilindro(0.0095, 0.025, 10, tonoEsc(0xE6CFA0, 0xD9B98A), 0.004);
    f.rotation.z = Math.PI / 2;
    f.position.x = -0.05;
    g.add(f);
    var brasa = elipsoide(0.009, 0.009, 0.009, m.rojo, 0);
    brasa.position.x = 0.04;
    g.add(brasa);
  });

  /* ---------------- la serie de zombis: autos abandonados, bidones, la estanteria que se cae, latas,
     la ballesta y su virote, el muro y los cajones de salto ---------------- */
  // la cabina de un auto: una caja con la tapa de arriba mas corta (kz) y mas angosta (kx)
  function trapecioGeo(w, h, d, kz, kx) {
    var geo = new global.THREE.BoxGeometry(w, h, d),
      pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) if (pos.getY(i) > 0) {
      pos.setZ(i, pos.getZ(i) * kz - d * (1 - kz) * 0.12);
      pos.setX(i, pos.getX(i) * kx);
    }
    geo.computeVertexNormals();
    return geo;
  }
  // un auto abandonado (mira a +z): color, ladea (la rueda pinchada), roto (el parabrisas con la grieta)
  OBJ.auto = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      mat = toon(RED, 0xB82A21),
      L = 3.7,
      W = 1.66;
    var chasis = cojin(W, 0.46, L, mat);
    chasis.position.y = 0.56;
    g.add(chasis);
    var vidrio = tonoEsc(0x3B362F, 0x2B2623);
    var cab = conBorde(trapecioGeo(W * 0.86, 0.48, 1.95, 0.66, 0.9), trapecioGeo(W * 0.86 + 2 * G, 0.48 + 2 * G, 1.95 + 2 * G, 0.66, 0.9), vidrio);
    cab.position.set(0, 1.02, -0.25);
    g.add(cab);
    var techo = cojin(W * 0.78, 0.07, 1.3, mat);
    techo.position.set(0, 1.28, -0.34);
    g.add(techo);
    // los parantes entre los vidrios
    [-1, 1].forEach(function (s) {
      var pa = caja(0.06, 0.5, 0.08, mat, 0.01);
      pa.position.set(s * W * 0.4, 1.02, -0.3);
      g.add(pa);
    });
    [-1, 1].forEach(function (s) {
      [-1, 1].forEach(function (e) {
        var r = cilindro(0.32, 0.26, 28, m.oscuro);
        r.rotation.z = Math.PI / 2;
        r.position.set(s * (W / 2 - 0.1), 0.32, e * 1.18);
        g.add(r);
        var t = cilindro(0.15, 0.27, 20, m.gris, 0);
        t.rotation.z = Math.PI / 2;
        t.position.copy(r.position);
        g.add(t);
      });
      var fa = elipsoide(0.13, 0.08, 0.04, m.amarillo, 0.012);
      fa.position.set(s * 0.56, 0.64, L / 2 + 0.005);
      g.add(fa);
      var st = caja(0.26, 0.1, 0.04, m.rojo, 0.01);
      st.position.set(s * 0.6, 0.66, -L / 2 - 0.005);
      g.add(st);
    });
    [-1, 1].forEach(function (e) {
      var pc = caja(W + 0.04, 0.13, 0.12, m.gris, 0.014);
      pc.position.set(0, 0.38, e * (L / 2 + 0.02));
      g.add(pc);
    });
    // la grieta del parabrisas
    var grieta = new THREE.Group();
    g.add(grieta);
    var c0 = [0.25, 0.5];
    for (var k = 0; k < 6; k++) {
      var a = k / 6 * Math.PI * 2 + 0.4,
        pts = [];
      for (var j = 0; j <= 2; j++) {
        var r2 = j * (0.12 + 0.05 * azar(k * 4 + j));
        var u = c0[0] + Math.cos(a) * r2,
          vv = clamp01(c0[1] + Math.sin(a) * r2 * 1.6);
        pts.push([u * W * 0.36, 1.02 - 0.24 + 0.48 * vv, -0.25 + 0.975 - 0.33 * vv + 0.03]);
      }
      grieta.add(trazo(pts, 0.008, m.blancoPlano));
    }
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        g.rotation.set((o.inclina || 0) * RAD, (o.giro || 0) * RAD, (o.ladea || 0) * RAD, 'YXZ');
        pintar(mat, o.color || 'rojo');
        grieta.visible = o.roto !== false;
      }
    };
  };
  // un bidon de metal (p es su centro): color; inclina, ladea y giro para lanzarlo o tumbarlo
  OBJ.bidon = chico(function (g, m, THREE) {
    var mat = toon(RED, 0xB82A21);
    g.add(cilindro(0.28, 0.86, 32, mat));
    [-0.3, 0.3].forEach(function (y) {
      var r = new THREE.Mesh(new THREE.TorusGeometry(0.286, 0.016, 8, 40), m.tinta);
      r.rotation.x = Math.PI / 2;
      r.position.y = y;
      g.add(r);
    });
    var tapa = new THREE.Mesh(new THREE.CircleGeometry(0.27, 32), tonoEsc(0x2B2623, INK));
    tapa.rotation.x = -Math.PI / 2;
    tapa.position.y = 0.432;
    g.add(tapa);
    var tapon = cilindro(0.04, 0.03, 12, m.gris, 0.006);
    tapon.position.set(0.15, 0.446, 0);
    g.add(tapon);
    g.userData.act = function (o) {
      pintar(mat, o.color || 'rojo');
    };
  });
  // la estanteria del super que se tumba: cae 0..1 (hacia +z, gira sobre el borde de adelante)
  OBJ.estanteria = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      piv = new THREE.Group(),
      e = new THREE.Group();
    piv.position.z = 0.56;
    e.position.z = -0.56;
    piv.add(e);
    g.add(piv);
    decoEstante(e, m, 2.4, {}, [], 7);
    var tapa = caja(2.4 * 0.9 + 0.04, 0.05, 0.52, m.gris, 0.008);
    tapa.position.set(0, 2.105, 0.3);
    e.add(tapa); // para pararse arriba
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
        piv.rotation.x = Easing.easeInQuad(clamp01(o.cae || 0)) * 1.5;
      }
    };
  };
  // una lata de comida: tipo 'atun' (chata) o 'alta'; color de la etiqueta
  OBJ.lata = chico(function (g, m, THREE) {
    var mat = toon(RED, 0xB82A21),
      lata = new THREE.Group();
    g.add(lata);
    var alta = cilindro(0.045, 0.12, 24, m.gris, 0.008),
      etA = cilindro(0.047, 0.08, 24, mat, 0);
    lata.add(alta);
    lata.add(etA);
    var chata = cilindro(0.065, 0.045, 28, m.gris, 0.008),
      etC = cilindro(0.067, 0.028, 28, mat, 0);
    lata.add(chata);
    lata.add(etC);
    g.userData.act = function (o) {
      var at = o.tipo2 === 'alta';
      alta.visible = etA.visible = at;
      chata.visible = etC.visible = !at;
      pintar(mat, o.color || 'rojo');
    };
  });
  // la ballesta: de (la culata, en el hombro) a a (adelante); cargada con su virote
  OBJ.ballesta = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var culata = caja(0.06, 0.075, 0.66, madera(), 0.012);
    culata.position.z = 0.33;
    g.add(culata);
    var riel = caja(0.03, 0.025, 0.46, m.oscuro, 0.008);
    riel.position.set(0, 0.05, 0.44);
    g.add(riel);
    var gatillo = caja(0.02, 0.07, 0.03, m.oscuro, 0.006);
    gatillo.position.set(0, -0.07, 0.2);
    g.add(gatillo);
    g.add(trazo([[-0.34, 0.05, 0.6], [-0.18, 0.05, 0.7], [0, 0.05, 0.74], [0.18, 0.05, 0.7], [0.34, 0.05, 0.6]], 0.018, m.oscuro));
    g.add(trazo([[-0.34, 0.05, 0.6], [0, 0.055, 0.36], [0.34, 0.05, 0.6]], 0.006));
    var vir = new THREE.Group();
    g.add(vir);
    var palo = cilindro(0.009, 0.42, 8, madera(), 0.005);
    palo.rotation.x = Math.PI / 2;
    palo.position.set(0, 0.075, 0.56);
    vir.add(palo);
    var punta = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.06, 8), m.gris);
    punta.rotation.x = Math.PI / 2;
    punta.position.set(0, 0.075, 0.8);
    vir.add(punta);
    return {
      g: g,
      poner: function (o) {
        var a = vec(o.de),
          b = vec(o.a),
          fz = b.clone().sub(a).normalize(),
          fx = v(0, 1, 0).cross(fz);
        if (fx.length() < 1e-3) fx = v(1, 0, 0);
        fx.normalize();
        var fy = fz.clone().cross(fx);
        g.position.copy(a);
        g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(fx, fy, fz));
        g.scale.setScalar(o.s || 1);
        vir.visible = o.cargada !== false;
      }
    };
  };
  // el virote en vuelo: p (la punta) y dir
  OBJ.virote = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var palo = cilindro(0.011, 0.44, 8, madera(), 0.006);
    palo.position.y = -0.22;
    g.add(palo);
    var punta = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.07, 8), m.gris);
    punta.position.y = 0.03;
    g.add(punta);
    [0, 1].forEach(function (k) {
      var pl = caja(0.004, 0.08, 0.05, m.rojo, 0.006);
      pl.position.y = -0.4;
      pl.rotation.y = k * Math.PI / 2;
      g.add(pl);
    });
    return {
      g: g,
      poner: function (o) {
        g.position.copy(vec(o.p));
        g.quaternion.setFromUnitVectors(v(0, 1, 0), vec(o.dir, v(0, 0, 1)).normalize());
        g.scale.setScalar(o.s || 1);
      }
    };
  };
  // un muro de bloques (ancho x alto, 0,3 de grueso), con las juntas marcadas
  OBJ.muro = function () {
    var THREE = global.THREE,
      g = new THREE.Group(),
      hecho = null;
    return {
      g: g,
      poner: function (o) {
        var w = o.ancho || 2.4,
          h = o.alto || 1.2,
          k = w + 'x' + h;
        if (hecho !== k) {
          while (g.children.length) g.remove(g.children[0]);
          var cuerpo = new THREE.Group();
          g.add(cuerpo);
          var bl = caja(w, h, 0.3, tonoEsc(0xB7AFA2, 0x9C958A), 0.02);
          bl.position.y = h / 2;
          cuerpo.add(bl);
          var tope = caja(w + 0.06, 0.06, 0.36, tonoEsc(0x9C958A, 0x857E73), 0.012);
          tope.position.y = h + 0.03;
          cuerpo.add(tope);
          var junta = plana(0x857E73),
            filas = Math.max(2, Math.round(h / 0.22)),
            hf = h / filas;
          [-1, 1].forEach(function (s) {
            for (var f = 1; f < filas; f++) {
              var lh = plano(w, 0.022, junta, 0, f * hf, s * 0.151);
              if (s < 0) lh.rotation.y = Math.PI;
              cuerpo.add(lh);
            }
            for (var f2 = 0; f2 < filas; f2++) for (var x = -w / 2 + (f2 % 2 ? 0.2 : 0.4); x < w / 2 - 0.05; x += 0.4) {
              var lv = plano(0.022, hf, junta, x, f2 * hf + hf / 2, s * 0.151);
              if (s < 0) lv.rotation.y = Math.PI;
              cuerpo.add(lv);
            }
          });
          hecho = k;
        }
        ubicar(g, o);
      }
    };
  };
  // un cajon de salto (pliometrico), de madera
  OBJ.cajon = chico(function (g, m) {
    var c = caja(0.75, 0.6, 0.55, madera(), 0.016);
    c.position.y = 0.3;
    g.add(c);
    var asa = caja(0.2, 0.05, 0.01, tonoEsc(0x8A6A4E, 0x6E5440), 0);
    asa.position.set(0, 0.42, 0.281);
    g.add(asa);
    [-1, 1].forEach(function (s) {
      var f = caja(0.75, 0.035, 0.012, maderaOscura(), 0);
      f.position.set(0, 0.3 + s * 0.27, 0.28);
      g.add(f);
    });
  });
  // un pollo asado de caricatura (Apocalipsis fit, cap. 2): p es la base, el cuerpo a lo largo de x con los
  // muslos hacia +x y los huesitos blancos en la punta
  OBJ.pollo = chico(function (g, m) {
    var dorado = tonoEsc(0xE0A33B, 0xB5782A),
      tostado = tonoEsc(0xC9822E, 0x9C6222);
    var cuerpo = elipsoide(0.15, 0.1, 0.12, dorado, 0.012);
    cuerpo.position.y = 0.1;
    g.add(cuerpo);
    var lomo = elipsoide(0.1, 0.035, 0.07, tostado, 0);
    lomo.position.set(-0.01, 0.185, 0);
    g.add(lomo);
    [-1, 1].forEach(function (s) {
      var muslo = elipsoide(0.075, 0.055, 0.06, dorado, 0.01);
      muslo.position.set(0.1, 0.14, s * 0.07);
      muslo.rotation.z = 0.55;
      g.add(muslo);
      var hueso = cilindro(0.012, 0.07, 10, m.blanco, 0.006);
      hueso.position.set(0.18, 0.2, s * 0.075);
      hueso.rotation.z = -0.95;
      g.add(hueso);
      [-1, 1].forEach(function (t) {
        var bo = elipsoide(0.016, 0.016, 0.016, m.blanco, 0.006);
        bo.position.set(0.21, 0.225, s * 0.075 + t * 0.012);
        g.add(bo);
      });
      var ala = elipsoide(0.06, 0.035, 0.04, dorado, 0.01);
      ala.position.set(-0.06, 0.1, s * 0.115);
      ala.rotation.y = s * 0.4;
      g.add(ala);
    });
  });
  // un bloque de escombro (concreto del techo, con fierros y grietas): ancho (x) x alto x fondo (z); p es la base
  OBJ.escombro = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      hecho = null;
    return {
      g: g,
      poner: function (o) {
        var w = o.ancho || 1.3,
          h = o.alto || 0.4,
          d = o.fondo || 0.75,
          k = w + 'x' + h + 'x' + d;
        if (hecho !== k) {
          while (g.children.length) g.remove(g.children[0]);
          var gris = tonoEsc(0xB7AFA2, 0x9C958A),
            oscuro = tonoEsc(0x9C958A, 0x857E73);
          var bl = caja(w, h, d, gris, 0.02);
          bl.position.y = h / 2;
          g.add(bl);
          // pedazos sueltos arriba y una esquina mordida
          [[-0.3, 0.2, 0.18], [0.25, -0.15, 0.13], [0.05, 0.28, 0.1]].forEach(function (q, i) {
            var pe = caja(q[2] * 1.4, q[2] * 0.7, q[2], i % 2 ? oscuro : gris, 0.012);
            pe.position.set(q[0] * w, h + q[2] * 0.3, q[1] * d);
            pe.rotation.set(0.2 * i, 0.6 * i + 0.3, 0.15);
            g.add(pe);
          });
          // los fierros que salen por los costados
          [[-1, 0.3, 0.12], [-1, 0.6, -0.2], [1, 0.5, 0.15], [1, 0.3, -0.25]].forEach(function (q) {
            var x0 = q[0] * w / 2,
              y0 = h * q[1],
              z0 = q[2] * d;
            g.add(trazo([[x0 - q[0] * 0.05, y0, z0], [x0 + q[0] * 0.14, y0 + 0.04, z0 + 0.03], [x0 + q[0] * 0.2, y0 + 0.12, z0 - 0.02]], 0.012, m.oscuro));
          });
          // grietas en la cara de arriba y en la de adelante
          g.add(trazo([[-w * 0.35, h + 0.004, -d * 0.1], [-w * 0.15, h + 0.004, d * 0.05], [-w * 0.05, h + 0.004, -d * 0.2], [w * 0.12, h + 0.004, -d * 0.12]], 0.008, m.tinta));
          g.add(trazo([[w * 0.2, h * 0.95, d / 2 + 0.004], [w * 0.15, h * 0.6, d / 2 + 0.004], [w * 0.24, h * 0.35, d / 2 + 0.004]], 0.008, m.tinta));
          g.add(trazo([[-w * 0.3, h * 0.9, -d / 2 - 0.004], [-w * 0.22, h * 0.5, -d / 2 - 0.004], [-w * 0.3, h * 0.2, -d / 2 - 0.004]], 0.008, m.tinta));
          hecho = k;
        }
        ubicar(g, o);
        g.rotation.set((o.inclina || 0) * RAD, (o.giro || 0) * RAD, (o.ladea || 0) * RAD, 'YXZ');
        var s = o.s || 1;
        g.scale.set(s, s, s);
      }
    };
  };
  function objeto(o, i) {
    var clave = o.id || o.tipo + '#' + i;
    var ob = MOTOR.objetos[clave];
    if (!ob) {
      if (!OBJ[o.tipo]) return null;
      ob = MOTOR.objetos[clave] = OBJ[o.tipo]();
      MOTOR.escena.add(ob.g);
    }
    ob.usado = true;
    ob.g.visible = true;
    ob.poner(o);
    return ob;
  }

  /* ---------------- el equipo de HYROX (diciembre de 2026) ---------------- */
  // SkiErg: la columna con el volante arriba; los dos cables bajan de las roldanas hasta las manos (manos: [I, D]) o
  // cuelgan con sus manijas. p = el pie de la columna, giro (0: la columna queda hacia +z de p y Tor la mira desde -z)
  OBJ.skierg = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      base = new THREE.Group();
    g.add(base);
    var pie = caja(0.62, 0.05, 0.95, m.oscuro, 0.01);
    pie.position.set(0, 0.025, -0.3);
    base.add(pie);
    var col = caja(0.2, 2.0, 0.16, m.oscuro);
    col.position.set(0, 1.05, 0.02);
    base.add(col);
    var cab = caja(0.42, 0.34, 0.3, m.oscuro);
    cab.position.set(0, 2.08, 0.0);
    base.add(cab);
    var vol = cilindro(0.15, 0.03, 32, m.amarillo, 0.008);
    vol.rotation.x = Math.PI / 2;
    vol.position.set(0, 2.08, -0.16);
    base.add(vol);
    var cubo = cilindro(0.05, 0.035, 20, m.oscuro, 0.006);
    cubo.rotation.x = Math.PI / 2;
    cubo.position.set(0, 2.08, -0.17);
    base.add(cubo);
    var mon = caja(0.2, 0.15, 0.05, m.oscuro, 0.008);
    mon.position.set(0, 1.72, -0.1);
    mon.rotation.x = 0.25;
    base.add(mon);
    var pan = caja(0.15, 0.1, 0.01, m.amarillo, 0);
    pan.position.set(0, 1.725, -0.13);
    pan.rotation.x = 0.25;
    base.add(pan);
    var rold = [-1, 1].map(function (s) {
      var r = cilindro(0.04, 0.03, 16, m.gris, 0.006);
      r.rotation.z = Math.PI / 2;
      r.position.set(s * 0.14, 1.93, -0.13);
      base.add(r);
      return r;
    });
    var cables = [0, 1].map(function () {
      var c = cilindro(0.007, 1, 8, m.tinta, 0);
      g.add(c);
      return c;
    });
    var manijas = [0, 1].map(function () {
      var h = cilindro(0.022, 0.13, 12, m.oscuro, 0.007);
      g.add(h);
      return h;
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(base, o);
        base.updateMatrixWorld(true);
        [0, 1].forEach(function (i) {
          var desde = rold[i].getWorldPosition(v(0, 0, 0));
          var mano = o.manos ? vec(o.manos[i]) : desde.clone().add(v(0, -0.32, -0.05));
          var fin = mano.clone().add(v(0, 0.07, 0));
          entre(cables[i], desde, fin);
          manijas[i].position.copy(mano);
          manijas[i].rotation.set(0, 0, 0);
        });
      }
    };
  };
  // el trineo: patines, la base con el poste y los discos, y los dos postes para empujar (atras, hacia -z del trineo)
  OBJ.trineo = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    [-1, 1].forEach(function (s) {
      var pat = caja(0.07, 0.05, 1.05, m.oscuro, 0.01);
      pat.position.set(s * 0.3, 0.025, 0);
      g.add(pat);
      var punta = caja(0.07, 0.05, 0.16, m.oscuro, 0.01);
      punta.position.set(s * 0.3, 0.07, 0.56);
      punta.rotation.x = -0.6;
      g.add(punta);
      var poste = cilindro(0.028, 1.12, 12, m.oscuro, 0.01);
      g.add(poste);
      entre(poste, v(s * 0.27, 0.1, -0.42), v(s * 0.27, 1.18, -0.5));
      var punio = cilindro(0.033, 0.16, 12, m.amarillo, 0.008);
      g.add(punio);
      entre(punio, v(s * 0.27, 1.04, -0.49), v(s * 0.27, 1.2, -0.505));
    });
    var placa = caja(0.66, 0.04, 0.9, m.amarillo, 0.01);
    placa.position.set(0, 0.07, 0);
    g.add(placa);
    var eje = cilindro(0.035, 0.42, 12, m.gris, 0.008);
    eje.position.set(0, 0.3, 0.05);
    g.add(eje);
    [[0.13, 0.25], [0.19, 0.24], [0.25, 0.2]].forEach(function (q, i) {
      var d = cilindro(q[1], 0.055, 36, i === 1 ? m.amarillo : m.oscuro, 0.01);
      d.position.set(0, q[0], 0.05);
      g.add(d);
    });
    var aro = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 8, 20), m.gris);
    aro.position.set(0, 0.12, 0.5);
    g.add(aro);
    var sombra = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m.sombra);
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.y = 0.002;
    sombra.scale.set(1.0, 1.4, 1);
    g.add(sombra);
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
      }
    };
  };
  // una cuerda que pasa por puntos [[x, y, z], ...] (con su contorno), el arrastre del trineo
  OBJ.cuerda = function () {
    var THREE = global.THREE,
      g = new THREE.Group(),
      mat = tonoEsc(0xE2D3A8, 0xB9A77A),
      malla = null,
      borde = null,
      clave = '';
    return {
      g: g,
      poner: function (o) {
        var pts = (o.puntos || []).map(function (q) {
          return vec(q);
        });
        if (pts.length < 2) {
          g.visible = false;
          return;
        }
        var k = pts.map(function (p) {
          return p.x.toFixed(3) + ',' + p.y.toFixed(3) + ',' + p.z.toFixed(3);
        }).join(';');
        if (k === clave) return;
        clave = k;
        var curva = new THREE.CatmullRomCurve3(pts),
          n = Math.max(12, pts.length * 10),
          r = o.r || 0.017;
        if (malla) {
          g.remove(malla);
          g.remove(borde);
          malla.geometry.dispose();
          borde.geometry.dispose();
        }
        malla = new THREE.Mesh(new THREE.TubeGeometry(curva, n, r, 8, false), mat);
        borde = new THREE.Mesh(new THREE.TubeGeometry(curva, n, r + 0.008, 8, false), MOTOR.mat.borde);
        g.add(malla);
        g.add(borde);
      }
    };
  };
  // el remo (ergometro): el riel a lo largo de z, el volante adelante (+z), los apoyapies, el asiento que corre por
  // el riel (asiento: su z en el remo, -0,65 piernas estiradas .. 0,05 recogidas) y la cadena hasta el mango (mango: [x, y, z])
  OBJ.remoErg = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      base = new THREE.Group();
    g.add(base);
    var riel = caja(0.12, 0.06, 1.9, m.gris, 0.01);
    riel.position.set(0, 0.33, -0.3);
    base.add(riel);
    var patasA = caja(0.5, 0.06, 0.08, m.oscuro, 0.01);
    patasA.position.set(0, 0.03, -1.22);
    base.add(patasA);
    var patita = caja(0.06, 0.3, 0.06, m.oscuro, 0.01);
    patita.position.set(0, 0.18, -1.2);
    base.add(patita);
    var cuerpo = caja(0.24, 0.36, 0.5, m.oscuro);
    cuerpo.position.set(0, 0.32, 0.78);
    base.add(cuerpo);
    var volante = cilindro(0.3, 0.2, 40, m.oscuro);
    volante.rotation.z = Math.PI / 2;
    volante.position.set(0, 0.44, 0.98);
    base.add(volante);
    [-1, 1].forEach(function (s) {
      var tapa = cilindro(0.2, 0.01, 32, m.amarillo, 0);
      tapa.rotation.z = Math.PI / 2;
      tapa.position.set(s * 0.106, 0.44, 0.98);
      base.add(tapa);
      var apoyo = caja(0.13, 0.03, 0.26, m.gris, 0.008);
      apoyo.position.set(s * 0.13, 0.27, 0.5);
      apoyo.rotation.x = -0.75;
      base.add(apoyo);
    });
    var patasD = caja(0.56, 0.06, 0.1, m.oscuro, 0.01);
    patasD.position.set(0, 0.03, 0.98);
    base.add(patasD);
    var brazo = cilindro(0.02, 0.55, 10, m.oscuro, 0.008);
    base.add(brazo);
    entre(brazo, v(0, 0.55, 0.88), v(0, 1.0, 0.72));
    var mon = caja(0.2, 0.14, 0.05, m.oscuro, 0.008);
    mon.position.set(0, 1.03, 0.7);
    mon.rotation.x = 0.35;
    base.add(mon);
    var pan = caja(0.15, 0.09, 0.01, m.amarillo, 0);
    pan.position.set(0, 1.03, 0.672);
    pan.rotation.x = 0.35;
    base.add(pan);
    var asiento = cojin(0.3, 0.06, 0.3, m.oscuro);
    base.add(asiento);
    var salida = new THREE.Object3D();
    salida.position.set(0, 0.5, 0.74);
    base.add(salida);
    var cadena = cilindro(0.008, 1, 8, m.tinta, 0);
    g.add(cadena);
    var mango = cilindro(0.02, 0.5, 12, m.oscuro, 0.008);
    mango.rotation.z = Math.PI / 2;
    g.add(mango);
    return {
      g: g,
      poner: function (o) {
        ubicar(base, o);
        asiento.position.set(0, 0.39, o.asiento == null ? -0.3 : o.asiento);
        base.updateMatrixWorld(true);
        var s0 = salida.getWorldPosition(v(0, 0, 0)),
          mn = vec(o.mango, s0.clone().add(v(0, 0.05, -0.1)));
        entre(cadena, s0, mn);
        mango.position.copy(mn);
        mango.rotation.set(0, (o.giro || 0) * RAD, Math.PI / 2, 'YXZ');
      }
    };
  };
  // la kettlebell: p = el medio del asa (donde va la mano); la bola cuelga abajo; s la agranda
  OBJ.kettlebell = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var bola = elipsoide(0.12, 0.115, 0.12, m.oscuro, 0.01);
    bola.position.y = -0.17;
    g.add(bola);
    var base = cilindro(0.075, 0.03, 24, m.oscuro, 0.008);
    base.position.y = -0.275;
    g.add(base);
    var asa = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.016, 10, 28, Math.PI), m.oscuro);
    asa.position.y = -0.07;
    g.add(asa);
    var asaB = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.024, 10, 28, Math.PI), MOTOR.mat.borde);
    asaB.position.y = -0.07;
    g.add(asaB);
    var marca = cilindro(0.04, 0.005, 20, m.amarillo, 0);
    marca.rotation.x = Math.PI / 2;
    marca.position.set(0, -0.17, 0.12);
    g.add(marca);
    return {
      g: g,
      poner: function (o) {
        g.position.copy(vec(o.p));
        g.rotation.set(0, (o.giro || 0) * RAD, (o.ladea || 0) * RAD, 'YXZ');
        g.scale.setScalar(o.s || 1);
      }
    };
  };
  // el saco de arena: un cilindro blando a lo largo de x (giro), con dos asas amarillas; p = su centro
  OBJ.saco = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var cuerpo = capsula(0.16, 0.58, tonoEsc(0x4A4A46, 0x33332F));
    cuerpo.rotation.z = Math.PI / 2;
    g.add(cuerpo);
    [-1, 1].forEach(function (s) {
      var asa = caja(0.06, 0.34, 0.33, m.amarillo, 0.006);
      asa.position.set(s * 0.2, 0, 0);
      g.add(asa);
    });
    return {
      g: g,
      poner: function (o) {
        g.position.copy(vec(o.p));
        g.rotation.set((o.inclina || 0) * RAD, (o.giro || 0) * RAD, (o.ladea || 0) * RAD, 'YXZ');
      }
    };
  };
  // el balon medicinal (wall ball): p = su centro, gira con giro
  OBJ.balonMed = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    g.add(elipsoide(0.17, 0.17, 0.17, m.amarillo, 0.012));
    [0, 1].forEach(function (i) {
      var c = new THREE.Mesh(new THREE.TorusGeometry(0.171, 0.008, 6, 40), m.tinta);
      c.rotation.x = i ? 0 : Math.PI / 2;
      g.add(c);
    });
    return {
      g: g,
      poner: function (o) {
        g.position.copy(vec(o.p));
        g.rotation.set((o.giro || 0) * RAD, 0, (o.giro || 0) * 0.6 * RAD);
      }
    };
  };
  // la diana de los wall balls: el poste con la base y el blanco a alto (3 m); p = el pie, el blanco mira a -z
  OBJ.diana = function () {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group();
    var base = caja(0.7, 0.06, 0.6, m.oscuro, 0.01);
    base.position.y = 0.03;
    g.add(base);
    var poste = caja(0.12, 3.3, 0.12, m.oscuro);
    poste.position.set(0, 1.65, 0.05);
    g.add(poste);
    var marco = caja(0.62, 0.62, 0.06, m.oscuro);
    marco.position.set(0, 3.0, 0);
    g.add(marco);
    [[0.27, m.amarillo], [0.2, m.tinta], [0.13, m.amarillo], [0.06, m.tinta]].forEach(function (q, i) {
      var d = cilindro(q[0], 0.01, 40, q[1], 0);
      d.rotation.x = Math.PI / 2;
      d.position.set(0, 3.0, -0.035 - i * 0.004);
      g.add(d);
    });
    return {
      g: g,
      poner: function (o) {
        ubicar(g, o);
      }
    };
  };

  /* ---------------- escenarios (pedido del autor: "que no sea solo un fondo blanco"; y despues: "dependiendo del
     ejercicio y de lo que estemos hablando, en un escenario u otro, la gran mayoria en el gimnasio") ----------------
     vt.escenario = 'gym' | 'parque' | 'cancha' | 'super' | 'casa' | 'cocina' | 'calle' | 'isla', o { tipo, noche, luz: [x, z] }.
       gym     el gimnasio de Tor: sala redonda de 12 paneles (radio 5,2), piso de goma en baldosas, charco de luz,
               paredes oscuras con la franja amarilla, racks de mancuernas, ventanas, espejos, discos y los neones
       parque  pasto, el piso de goma de la zona de calistenia debajo de Tor, arboles, arbustos, bancos, faroles,
               barras de calistenia, colinas y nubes (de noche, la luna)
       super   el supermercado: estantes con productos de colores, neveras con luz, cajones de frutas y carteles
       casa    la sala: ventana, cuadros, biblioteca, lampara, planta, tele y puerta (de noche, la ventana oscura)
       cocina  muebles con meson, estufa, lavaplatos con ventana y alacena; piso de damero
       calle   una plaza rodeada de fachadas con ventanas, el bar con su neon, tiendas con toldo y faroles
       isla    una isla chiquita de arena con el mar alrededor (se mueve), palmeras, rocas, un refugio e islotes
     Los elementos del lado de la camara se esconden, asi la camara gira libre alrededor de Tor sin chocar con nada.
     Sin escenario (false), el lienzo sigue blanco como siempre. Los tonos salen de la paleta (mas claros u oscuros). */
  var ESC_R = 5.2,
    ESC_N = 12,
    ESC_ALTO = 3.6;
  var ESC_TONOS = {
    fondo: 0x1B1714,
    pared: [0x554C42, 0x483F37],
    zocalo: [0x2B2623, 0x221E1B],
    piso: '#34302B',
    baldosa: '#28241F',
    luz: 'rgba(255,236,190,',
    marco: [0x2B2623, INK],
    vidrio: 0xFFE07A,
    espejo: [0xD9D3C8, 0xC9C3B8]
  };
  if (lookVivo()) {
    // el gimnasio con mas color: paredes calidas, piso de goma con tono y el charco de luz mas dorado
    ESC_TONOS.fondo = 0x1E1612;
    ESC_TONOS.pared = [0x6B4C3B, 0x573C2F];
    ESC_TONOS.zocalo = [0x2E211B, 0x231915];
    ESC_TONOS.piso = '#3A2F2A';
    ESC_TONOS.baldosa = '#2A211D';
    ESC_TONOS.luz = 'rgba(255,212,130,';
  }
  var ESC_DECO = ['rack', 'ventana', 'discos', 'neon2', 'rack', 'ventana', 'neon', 'rack', 'espejo', 'rack', 'ventana', 'discos'];
  // pseudoazar fijo (los estantes y las ventanas salen siempre iguales)
  function azar(i) {
    var x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }
  function texturaCanvas(w, h, pintar, rep) {
    var THREE = global.THREE,
      cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    pintar(cv.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (rep) t.repeat.set(rep[0], rep[1]);
    t.anisotropy = 8;
    return t;
  }
  function texBaldosas(fondo, linea, n, rep, grosor) {
    return texturaCanvas(512, 512, function (cx) {
      cx.fillStyle = fondo;
      cx.fillRect(0, 0, 512, 512);
      cx.strokeStyle = linea;
      cx.lineWidth = grosor || 6;
      var p = 512 / n;
      for (var i = 0; i <= n; i++) {
        cx.beginPath();
        cx.moveTo(i * p, 0);
        cx.lineTo(i * p, 512);
        cx.stroke();
        cx.beginPath();
        cx.moveTo(0, i * p);
        cx.lineTo(512, i * p);
        cx.stroke();
      }
    }, rep);
  }
  function texTablas(fondo, linea, rep) {
    return texturaCanvas(512, 512, function (cx) {
      cx.fillStyle = fondo;
      cx.fillRect(0, 0, 512, 512);
      cx.strokeStyle = linea;
      cx.lineWidth = 5;
      for (var j = 0; j < 8; j++) {
        var y = j * 64;
        cx.beginPath();
        cx.moveTo(0, y);
        cx.lineTo(512, y);
        cx.stroke();
        var x = j % 2 * 160 + 90;
        cx.beginPath();
        cx.moveTo(x, y);
        cx.lineTo(x, y + 64);
        cx.stroke();
        cx.beginPath();
        cx.moveTo(x + 256, y);
        cx.lineTo(x + 256, y + 64);
        cx.stroke();
      }
    }, rep);
  }
  function texDamero(a, b, rep) {
    return texturaCanvas(512, 512, function (cx) {
      for (var i = 0; i < 8; i++) for (var j = 0; j < 8; j++) {
        cx.fillStyle = (i + j) % 2 ? a : b;
        cx.fillRect(i * 64, j * 64, 64, 64);
      }
    }, rep);
  }
  function texArena(a, b, rep) {
    return texturaCanvas(512, 512, function (cx) {
      cx.fillStyle = a;
      cx.fillRect(0, 0, 512, 512);
      for (var k = 0; k < 260; k++) {
        cx.fillStyle = k % 3 ? b : 'rgba(255,255,255,0.5)';
        var x = azar(k) * 512,
          y = azar(k + 700) * 512;
        cx.fillRect(x, y, 5, 5);
      }
    }, rep);
  }
  function texMar(a, b, rep) {
    return texAgua(a, b, rep);
  }
  function texPasto(a, b, rep) {
    return texturaCanvas(512, 512, function (cx) {
      for (var i = 0; i < 8; i++) {
        cx.fillStyle = i % 2 ? a : b;
        cx.fillRect(0, i * 64, 512, 64);
      }
      cx.strokeStyle = 'rgba(15,122,80,0.55)';
      cx.lineWidth = 3;
      for (var k = 0; k < 90; k++) {
        var x = azar(k) * 512,
          y = azar(k + 500) * 512;
        cx.beginPath();
        cx.moveTo(x, y);
        cx.lineTo(x + 4, y - 12);
        cx.stroke();
      }
    }, rep);
  }
  function texturaPiso() {
    return texBaldosas(ESC_TONOS.piso, ESC_TONOS.baldosa, 4, [ESC_R, ESC_R]);
  }
  function texturaLuz(luz, a) {
    var THREE = global.THREE,
      cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    var cx = cv.getContext('2d'),
      gr = cx.createRadialGradient(128, 128, 4, 128, 128, 128),
      k = a == null ? 1 : a;
    luz = luz || ESC_TONOS.luz;
    gr.addColorStop(0, luz + 0.42 * k + ')');
    gr.addColorStop(0.5, luz + 0.2 * k + ')');
    gr.addColorStop(1, luz + '0)');
    cx.fillStyle = gr;
    cx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(cv);
  }
  // un cartel con letras: neon (letras que brillan sobre negro) o pintado (letras sobre un color)
  function cartelNeon(lineas, ancho, alto, op) {
    op = op || {};
    var THREE = global.THREE,
      cv = document.createElement('canvas');
    cv.width = 1024;
    cv.height = Math.round(1024 * alto / ancho);
    var tex = new THREE.CanvasTexture(cv),
      col = op.color || '#FFD400',
      claro = op.claro || '#FFF3A6';
    function pintar() {
      var cx = cv.getContext('2d'),
        W = cv.width,
        H = cv.height;
      cx.clearRect(0, 0, W, H);
      cx.fillStyle = op.fondo || '#14110F';
      cx.fillRect(0, 0, W, H);
      var fs = Math.round(H / (lineas.length + 0.9));
      cx.font = fs + 'px "Archivo Black", sans-serif';
      cx.textAlign = 'center';
      cx.textBaseline = 'middle';
      if (op.pintado) {
        cx.strokeStyle = '#14110F';
        cx.lineWidth = 16;
        cx.strokeRect(8, 8, W - 16, H - 16);
        lineas.forEach(function (l, i) {
          cx.fillStyle = col;
          cx.fillText(l, W / 2, H / 2 + (i - (lineas.length - 1) / 2) * fs * 1.02);
        });
      } else {
        cx.strokeStyle = col;
        cx.lineWidth = 10;
        cx.shadowColor = col;
        cx.shadowBlur = 30;
        cx.strokeRect(26, 26, W - 52, H - 52);
        lineas.forEach(function (l, i) {
          var y = H / 2 + (i - (lineas.length - 1) / 2) * fs * 1.02;
          cx.shadowBlur = 40;
          cx.fillStyle = col;
          cx.fillText(l, W / 2, y);
          cx.shadowBlur = 0;
          cx.fillStyle = claro;
          cx.fillText(l, W / 2, y);
        });
      }
      tex.needsUpdate = true;
    }
    pintar();
    var listo = function () {
      return !global.document.fonts || global.document.fonts.check('40px "Archivo Black"');
    };
    return {
      tex: tex,
      refrescar: function () {
        if (!tex.userData.ok && listo()) {
          pintar();
          tex.userData.ok = true;
        }
      }
    };
  }
  function placaCartel(g, carteles, lineas, w, h, x, y, z, op) {
    var THREE = global.THREE,
      cn = cartelNeon(lineas, w, h, op);
    carteles.push(cn);
    var pl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({
      map: cn.tex
    }));
    pl.position.set(x, y, z);
    g.add(pl);
    return pl;
  }
  function plano(w, h, mat, x, y, z) {
    var p = new global.THREE.Mesh(new global.THREE.PlaneGeometry(w, h), mat);
    p.position.set(x, y, z);
    return p;
  }
  var TONOS_ESC = {}; // materiales de los escenarios (se crean una vez)
  function tonoEsc(a, b) {
    var k = a + '|' + b;
    if (!TONOS_ESC[k]) {
      TONOS_ESC[k] = toon(a, b);
      TONOS_ESC[k].uniforms.rimK.value = 0;
    }
    return TONOS_ESC[k];
  }
  function plana(c) {
    var k = 'p' + c;
    if (!TONOS_ESC[k]) TONOS_ESC[k] = new global.THREE.MeshBasicMaterial({
      color: c
    });
    return TONOS_ESC[k];
  }

  /* --- gimnasio --- */
  function decoRack(g, m, w) {
    var cols = [m.amarillo, m.rojo, m.verde, m.gris, m.blanco];
    [0.42, 0.86].forEach(function (y, fila) {
      var est = caja(w * 0.78, 0.05, 0.42, m.oscuro);
      est.position.set(0, y, 0.3);
      g.add(est);
      cols.forEach(function (c, i) {
        var d = mancuerna(c, m.gris, true);
        d.rotation.z = Math.PI / 2;
        d.scale.setScalar(0.95 - 0.12 * fila);
        d.position.set((i - 2) * w * 0.15, y + 0.12, 0.3);
        g.add(d);
      });
    });
    [-1, 1].forEach(function (s) {
      var pa = caja(0.06, 1.0, 0.06, m.oscuro);
      pa.position.set(s * w * 0.4, 0.5, 0.3);
      g.add(pa);
    });
  }
  function decoVentana(g, m, w, cfg) {
    var THREE = global.THREE,
      noche = cfg && cfg.noche,
      vid = plana(noche ? 0x2B2623 : cfg && cfg.vidrio || ESC_TONOS.vidrio);
    var fw = w * 0.62,
      fh = 1.55,
      y0 = 1.55;
    var marco = caja(fw + 0.12, fh + 0.12, 0.06, cfg && cfg.marco || m.oscuro);
    marco.position.set(0, y0 + fh / 2, 0.02);
    g.add(marco);
    g.add(plano(fw, fh, vid, 0, y0 + fh / 2, 0.07));
    if (noche) {
      var luna = new THREE.Mesh(new THREE.CircleGeometry(0.16, 32), plana(0xFFF3A6));
      luna.position.set(fw * 0.22, y0 + fh * 0.7, 0.075);
      g.add(luna);
    }
    g.add(plano(0.06, fh, m.tinta, 0, y0 + fh / 2, 0.08));
    g.add(plano(fw, 0.06, m.tinta, 0, y0 + fh / 2, 0.08));
    if (cfg && cfg.cortinas) [-1, 1].forEach(function (s) {
      var c = caja(0.32, fh + 0.3, 0.06, cfg.cortinas);
      c.position.set(s * (fw / 2 + 0.1), y0 + fh / 2 - 0.05, 0.14);
      g.add(c);
    });
  }
  function decoEspejo(g, m, w) {
    var e = caja(w * 0.7, 2.0, 0.04, tonoEsc(ESC_TONOS.espejo[0], ESC_TONOS.espejo[1]));
    e.position.set(0, 1.25, 0.04);
    g.add(e);
    [-0.12, 0.1].forEach(function (dx, i) {
      var r = plano(0.1 + 0.08 * i, 1.4, m.blancoPlano, dx * w, 1.3, 0.075);
      r.rotation.z = 0.5;
      g.add(r);
    });
  }
  function decoDiscos(g, m) {
    var poste = cilindro(0.04, 1.3, 12, m.oscuro);
    poste.position.set(0, 0.65, 0.45);
    g.add(poste);
    var base = caja(0.6, 0.06, 0.5, m.oscuro);
    base.position.set(0, 0.03, 0.45);
    g.add(base);
    [[0.42, 0.24, m.oscuro], [0.78, 0.2, m.rojo], [1.08, 0.17, m.amarillo]].forEach(function (d) {
      [-1, 1].forEach(function (s) {
        var c = cilindro(d[1], 0.06, 28, d[2]);
        c.rotation.z = Math.PI / 2;
        c.position.set(s * 0.09, d[0], 0.45);
        g.add(c);
      });
    });
    var c2 = cilindro(0.26, 0.07, 28, m.verde);
    c2.rotation.x = Math.PI / 2;
    c2.position.set(0.75, 0.26, 0.4);
    c2.rotation.z = 0.15;
    g.add(c2);
    g.position.x = -0.5;
  }
  function decoNeon(grande) {
    return function (g, m, w, cfg, carteles) {
      var cw = grande ? w * 0.74 : w * 0.56,
        ch = grande ? 1.05 : 0.8;
      placaCartel(g, carteles, grande ? ['ENTRENA', 'CON TOR'] : ['TOR', 'GYM'], cw, ch, 0, grande ? 2.62 : 2.55, 0.06); // por encima de la cabeza
      if (grande) {
        var banco = caja(1.3, 0.1, 0.4, m.gris);
        banco.position.set(0, 0.45, 0.35);
        g.add(banco);
        [-0.55, 0.55].forEach(function (x) {
          var pa = caja(0.06, 0.4, 0.3, m.oscuro);
          pa.position.set(x, 0.2, 0.35);
          g.add(pa);
        });
      }
    };
  }

  // gimnasio abandonado (serie de zombis)
  function decoTapiada(g, m, w) {
    decoVentana(g, m, w, {
      vidrio: 0x2B2623
    });
    [[1.92, 0.22], [2.38, -0.16], [2.84, 0.1]].forEach(function (q, i) {
      var t = caja(w * 0.74, 0.2, 0.05, madera(), 0.012);
      t.position.set(0, q[0], 0.14);
      t.rotation.z = q[1];
      g.add(t);
      [-1, 1].forEach(function (s) {
        var c = elipsoide(0.018, 0.018, 0.01, m.oscuro, 0);
        c.position.set(s * w * 0.3 * Math.cos(q[1]), q[0] + s * w * 0.3 * Math.sin(q[1]), 0.17);
        g.add(c);
      });
    });
  }
  function decoNeonRoto(grande) {
    return function (g, m, w, cfg, carteles) {
      var cw = grande ? w * 0.74 : w * 0.56,
        ch = grande ? 1.05 : 0.8;
      var pl = placaCartel(g, carteles, grande ? ['ENTRENA', 'CON TOR'] : ['TOR', 'GYM'], cw, ch, 0, grande ? 2.62 : 2.55, 0.06, {
        color: '#5E574E',
        claro: '#857D72'
      });
      pl.rotation.z = grande ? -0.09 : 0.12; // colgado de un solo clavo
    };
  }
  function decoEspejoRoto(g, m, w) {
    decoEspejo(g, m, w);
    var c = [0.08 * w, 1.55];
    for (var k = 0; k < 7; k++) {
      var a = k / 7 * Math.PI * 2 + 0.3,
        pts = [[c[0], c[1], 0.075]];
      for (var j = 1; j <= 3; j++) {
        var r = j * (0.14 + 0.06 * azar(k * 5 + j));
        pts.push([c[0] + Math.cos(a + 0.25 * (azar(k + j * 9) - 0.5)) * r, c[1] + Math.sin(a + 0.25 * (azar(k * 3 + j) - 0.5)) * r * 1.2, 0.075]);
      }
      g.add(trazo(pts, 0.009));
    }
  }

  /* --- supermercado --- */
  function producto(g, m, i, x, y, z) {
    var r = azar(i),
      cols = [m.amarillo, m.rojo, m.verde, m.blanco, m.rojo, m.amarillo, m.verde, m.gris];
    var c = cols[Math.floor(azar(i + 7) * cols.length)];
    if (r < 0.45) {
      // caja con su etiqueta blanca
      var h = 0.26 + 0.12 * azar(i + 3),
        w = 0.17 + 0.05 * azar(i + 4);
      var b = caja(w, h, 0.12, c, 0.008);
      b.position.set(x, y + h / 2, z);
      g.add(b);
      g.add(plano(w * 0.7, h * 0.3, c === m.blanco ? m.tinta : m.blancoPlano, x, y + h * 0.55, z + 0.067));
    } else if (r < 0.75) {
      // botella con tapa
      var hb = 0.3 + 0.08 * azar(i + 5);
      var bo = cilindro(0.05, hb, 16, c, 0.008);
      bo.position.set(x, y + hb / 2, z);
      g.add(bo);
      var tapa = cilindro(0.025, 0.06, 12, m.oscuro, 0.006);
      tapa.position.set(x, y + hb + 0.03, z);
      g.add(tapa);
    } else {
      // latas
      for (var k = 0; k < 2; k++) {
        var la = cilindro(0.045, 0.12, 16, c, 0.007);
        la.position.set(x - 0.05 + k * 0.1, y + 0.06, z);
        g.add(la);
      }
    }
  }
  function decoEstante(g, m, w, cfg, carteles, idx) {
    var ancho = w * 0.9,
      n = 6;
    var fondo = caja(ancho, 2.1, 0.06, m.blanco);
    fondo.position.set(0, 1.05, 0.06);
    g.add(fondo);
    [-1, 1].forEach(function (s) {
      var la = caja(0.05, 2.1, 0.5, m.gris);
      la.position.set(s * ancho / 2, 1.05, 0.3);
      g.add(la);
    });
    [0.12, 0.62, 1.12, 1.62].forEach(function (y, f) {
      var tabla = caja(ancho, 0.04, 0.5, m.gris, 0.008);
      tabla.position.set(0, y, 0.3);
      g.add(tabla);
      var precio = plano(ancho, 0.05, m.amarillo, 0, y - 0.005, 0.56);
      g.add(precio);
      for (var k = 0; k < n; k++) producto(g, m, idx * 97 + f * 13 + k, (k - (n - 1) / 2) * ancho / n, y + 0.02, 0.32);
    });
  }
  function decoNeveraSuper(g, m, w, cfg) {
    var ancho = w * 0.86;
    var atras = caja(ancho, 2.2, 0.06, m.blanco);
    atras.position.set(0, 1.1, 0.03);
    g.add(atras);
    [-1, 1].forEach(function (s) {
      var la = caja(0.08, 2.2, 0.6, m.blanco);
      la.position.set(s * ancho / 2, 1.1, 0.3);
      g.add(la);
    });
    [0.06, 2.14].forEach(function (y) {
      var tb = caja(ancho, 0.12, 0.6, m.blanco);
      tb.position.set(0, y, 0.3);
      g.add(tb);
    });
    g.add(plano(ancho - 0.1, 2.0, plana(cfg && cfg.apagado ? 0x6E675C : 0xFFF3A6), 0, 1.1, 0.07));
    var vidrio = plano(ancho - 0.1, 1.95, luzMat(0xFFFFFF, 0.16), 0, 1.1, 0.6);
    g.add(vidrio);
    [0, 1].forEach(function (k) {
      var x = (k - 0.5) * ancho / 2;
      for (var f2 = 0; f2 < 4; f2++) {
        var rej = caja(ancho / 2 - 0.1, 0.025, 0.5, m.gris, 0.005);
        rej.position.set(x, 0.28 + f2 * 0.42, 0.32);
        g.add(rej);
      }
      for (var f = 0; f < 4; f++) for (var b = 0; b < 4; b++) {
        var c = [m.rojo, m.verde, m.amarillo, m.blanco][(f + b + k) % 4];
        var bo = cilindro(0.045, 0.26, 12, c, 0.007);
        bo.position.set(x + (b - 1.5) * 0.24, 0.42 + f * 0.42, 0.34);
        g.add(bo);
      }
      var tirador = caja(0.03, 0.5, 0.04, m.gris, 0.006);
      tirador.position.set(x + (k ? -1 : 1) * (ancho / 4 - 0.1), 1.15, 0.64);
      g.add(tirador);
    });
    var marco = caja(0.05, 1.85, 0.05, m.gris, 0.006);
    marco.position.set(0, 1.1, 0.625);
    g.add(marco);
  }
  function decoFrutas(g, m, w) {
    [[-0.6, m.rojo], [0, m.amarillo], [0.6, m.verde]].forEach(function (q, i) {
      var cajon = caja(0.5, 0.3, 0.42, tonoEsc(0xC9A57A, 0xA88660));
      cajon.position.set(q[0], 0.55, 0.4);
      cajon.rotation.x = -0.18;
      g.add(cajon);
      var pata = caja(0.5, 0.4, 0.4, m.oscuro);
      pata.position.set(q[0], 0.2, 0.42);
      g.add(pata);
      for (var k = 0; k < 5; k++) {
        var fr = elipsoide(0.075, 0.07, 0.075, q[1], 0.01);
        fr.position.set(q[0] - 0.15 + k % 3 * 0.15, 0.74 + Math.floor(k / 3) * 0.05, 0.36 + k % 2 * 0.1);
        g.add(fr);
      }
    });
    var cartel = caja(w * 0.7, 0.36, 0.04, m.verde);
    cartel.position.set(0, 1.55, 0.1);
    g.add(cartel);
  }
  function decoCartelSuper(textos) {
    return function (g, m, w, cfg, carteles, idx) {
      decoEstante(g, m, w, cfg, carteles, idx);
      placaCartel(g, carteles, [textos[idx % textos.length]], 1.6, 0.42, 0, 2.75, 0.32, {
        pintado: true,
        fondo: '#FFD400',
        color: '#14110F'
      });
      [-0.6, 0.6].forEach(function (x) {
        var hilo = caja(0.012, 0.5, 0.012, m.tinta, 0);
        hilo.position.set(x, 3.2, 0.32);
        g.add(hilo);
      });
    };
  }

  /* --- casa y cocina --- */
  function decoCuadro(g, m, w, cfg, c, idx) {
    var marco = caja(0.95, 0.75, 0.05, m.oscuro);
    marco.position.set(0, 1.85, 0.03);
    g.add(marco);
    g.add(plano(0.8, 0.6, m.blancoPlano, 0, 1.85, 0.06));
    var sol = new global.THREE.Mesh(new global.THREE.CircleGeometry(0.09, 24), idx % 2 ? plana(RED) : plana(YEL));
    sol.position.set(0.2, 1.97, 0.065);
    g.add(sol);
    var cerro = new global.THREE.Mesh(new global.THREE.CircleGeometry(0.3, 24, 0, Math.PI), plana(GRN));
    cerro.position.set(-0.12, 1.56, 0.066);
    g.add(cerro);
    if (idx % 3 === 0) {
      var m2 = caja(0.5, 0.62, 0.05, m.oscuro);
      m2.position.set(0.85, 1.65, 0.03);
      g.add(m2);
      g.add(plano(0.38, 0.5, plana(YEL), 0.85, 1.65, 0.06));
    }
  }
  function decoRepisa(g, m, w) {
    var madera = tonoEsc(0x8A7560, 0x6E5C4A);
    var fondo = caja(1.5, 2.0, 0.05, tonoEsc(0x6E5C4A, 0x584A3C));
    fondo.position.set(0, 1.0, 0.03);
    g.add(fondo);
    [-0.75, 0.75].forEach(function (x) {
      var la = caja(0.06, 2.0, 0.38, madera);
      la.position.set(x, 1.0, 0.2);
      g.add(la);
    });
    [0.03, 0.5, 1.0, 1.5, 1.97].forEach(function (y) {
      var tb = caja(1.5, 0.05, 0.38, madera);
      tb.position.set(0, y, 0.2);
      g.add(tb);
    });
    [0.5, 1.0, 1.5].forEach(function (y, f) {
      for (var k = 0; k < 7; k++) {
        if (azar(f * 9 + k) < 0.18) continue;
        var h = 0.26 + 0.12 * azar(k + f * 3),
          lib = caja(0.11, h, 0.26, [m.rojo, m.amarillo, m.verde, m.blanco, m.gris][(k + f) % 5], 0.006);
        lib.position.set(-0.55 + k * 0.18, y + 0.025 + h / 2, 0.2);
        lib.rotation.z = k === 5 ? 0.25 : 0;
        g.add(lib);
      }
    });
  }
  function decoLampara(g, m, w, cfg) {
    var pie = cilindro(0.025, 1.5, 10, m.oscuro);
    pie.position.set(0.5, 0.75, 0.4);
    g.add(pie);
    var base = cilindro(0.16, 0.04, 20, m.oscuro);
    base.position.set(0.5, 0.02, 0.4);
    g.add(base);
    var pant = new global.THREE.Mesh(new global.THREE.CylinderGeometry(0.16, 0.26, 0.32, 24), m.amarillo);
    pant.position.set(0.5, 1.6, 0.4);
    g.add(pant);
    var pantB = new global.THREE.Mesh(new global.THREE.CylinderGeometry(0.175, 0.275, 0.34, 24), MOTOR.mat.borde);
    pantB.position.set(0.5, 1.6, 0.4);
    g.add(pantB);
    if (cfg && cfg.noche) {
      var luz = new global.THREE.Mesh(new global.THREE.ConeGeometry(0.9, 1.5, 32, 1, true), luzMat(YEL, 0.1));
      luz.position.set(0.5, 0.75, 0.4);
      g.add(luz);
    }
    decoPlanta(g, m, w, cfg, null, 0, -0.6);
  }
  function decoPlanta(g, m, w, cfg, c, idx, x) {
    x = x == null ? 0 : x;
    var mac = new global.THREE.Mesh(new global.THREE.CylinderGeometry(0.2, 0.15, 0.4, 24), m.rojo);
    mac.position.set(x, 0.2, 0.45);
    g.add(mac);
    var macB = new global.THREE.Mesh(new global.THREE.CylinderGeometry(0.215, 0.165, 0.42, 24), MOTOR.mat.borde);
    macB.position.set(x, 0.2, 0.45);
    g.add(macB);
    [[0, 0.75, 0.24], [-0.15, 0.6, 0.18], [0.16, 0.62, 0.18], [0.02, 0.98, 0.16]].forEach(function (q) {
      var h = elipsoide(q[2], q[2] * 1.15, q[2], m.verde, 0.012);
      h.position.set(x + q[0], q[1], 0.45);
      g.add(h);
    });
  }
  function decoTele(g, m, w, cfg) {
    var mueble = caja(1.5, 0.5, 0.42, tonoEsc(0x8A7560, 0x6E5C4A));
    mueble.position.set(0, 0.25, 0.25);
    g.add(mueble);
    var tv = caja(1.25, 0.72, 0.06, m.oscuro);
    tv.position.set(0, 1.2, 0.2);
    g.add(tv);
    g.add(plano(1.13, 0.6, plana(cfg && cfg.noche ? 0x483F37 : INK), 0, 1.2, 0.235));
    var brillo = plano(0.08, 0.5, plana(0x554C42), -0.3, 1.22, 0.24);
    brillo.rotation.z = 0.5;
    g.add(brillo);
  }
  function decoPuerta(g, m, w) {
    var marco = caja(1.02, 2.2, 0.06, m.oscuro);
    marco.position.set(0, 1.1, 0.03);
    g.add(marco);
    var hoja = caja(0.9, 2.1, 0.05, tonoEsc(0xA88660, 0x8A7560));
    hoja.position.set(0, 1.05, 0.07);
    g.add(hoja);
    var pomo = elipsoide(0.04, 0.04, 0.04, m.amarillo, 0.008);
    pomo.position.set(0.33, 1.05, 0.12);
    g.add(pomo);
  }
  function decoMueble(g, m, w, cfg, c, idx, sinArriba) {
    var ancho = w * 0.98,
      madera = cfg.mueble || m.blanco;
    var bajo = caja(ancho, 0.86, 0.6, madera);
    bajo.position.set(0, 0.43, 0.32);
    g.add(bajo);
    var meson = caja(ancho + 0.04, 0.06, 0.66, m.gris, 0.008);
    meson.position.set(0, 0.89, 0.34);
    g.add(meson);
    for (var k = 0; k < 3; k++) {
      var x = (k - 1) * ancho / 3;
      g.add(plano(ancho / 3 - 0.08, 0.7, plana(0xE8E2D6), x, 0.43, 0.625));
      var tir = caja(0.16, 0.025, 0.03, m.oscuro, 0.005);
      tir.position.set(x, 0.72, 0.64);
      g.add(tir);
    }
    if (!sinArriba) {
      var arriba = caja(ancho, 0.7, 0.36, madera);
      arriba.position.set(0, 2.25, 0.2);
      g.add(arriba);
    }
    var azul = caja(ancho, 0.95, 0.02, cfg.azulejo || m.blanco, 0);
    azul.position.set(0, 1.38, 0.06);
    g.add(azul);
    if (idx % 3 === 1) {
      // la estufa con su olla
      var est = caja(0.7, 0.04, 0.5, m.oscuro, 0.006);
      est.position.set(0, 0.94, 0.34);
      g.add(est);
      var olla = cilindro(0.16, 0.18, 20, m.rojo);
      olla.position.set(-0.15, 1.05, 0.34);
      g.add(olla);
      var sarten = cilindro(0.14, 0.04, 20, m.oscuro);
      sarten.position.set(0.18, 0.98, 0.34);
      g.add(sarten);
    } else if (idx % 3 === 2) {
      // frutero y frascos
      [m.rojo, m.amarillo, m.verde].forEach(function (c2, k2) {
        var fr = elipsoide(0.08, 0.075, 0.08, c2, 0.01);
        fr.position.set(-0.35 + k2 * 0.14, 1.0, 0.36);
        g.add(fr);
      });
      [0, 1].forEach(function (k2) {
        var fra = cilindro(0.07, 0.2, 16, m.blanco, 0.008);
        fra.position.set(0.25 + k2 * 0.18, 1.02, 0.3);
        g.add(fra);
        var ta = cilindro(0.075, 0.04, 16, m.amarillo, 0.006);
        ta.position.set(0.25 + k2 * 0.18, 1.14, 0.3);
        g.add(ta);
      });
    }
  }
  function decoLavaplatos(g, m, w, cfg) {
    decoMueble(g, m, w, cfg, null, 0, true);
    var pileta = caja(0.6, 0.03, 0.4, m.gris, 0.006);
    pileta.position.set(0, 0.93, 0.34);
    g.add(pileta);
    var grifo = cilindro(0.025, 0.3, 10, m.gris, 0.006);
    grifo.position.set(0, 1.07, 0.18);
    g.add(grifo);
    var vg = new global.THREE.Group();
    vg.position.set(0, -0.15, 0);
    g.add(vg);
    decoVentana(vg, m, w * 0.7, cfg);
  }

  /* --- parque y calle (afuera) --- */
  function decoArbol(g, m, w, cfg, c, idx) {
    var tronco = cilindro(0.13, 1.6, 14, tonoEsc(0x7A6450, 0x5E4C3C));
    tronco.position.y = 0.8;
    g.add(tronco);
    var v1 = tonoEsc(GRN, 0x0F7A50),
      v2 = tonoEsc(0x0F7A50, 0x0B5C3C),
      k = 0.85 + 0.35 * azar(idx);
    [[0, 2.2, 0.95, v1], [-0.55, 1.85, 0.62, v2], [0.6, 1.95, 0.66, v1], [0.1, 2.85, 0.7, v2]].forEach(function (q) {
      var h = elipsoide(q[2] * k, q[2] * k * 0.92, q[2] * k, q[3], 0.025);
      h.position.set(q[0] * k, q[1] * k, 0);
      g.add(h);
    });
  }
  function decoArbusto(g, m, w, cfg, c, idx) {
    var v1 = tonoEsc(GRN, 0x0F7A50);
    [[-0.4, 0.35, 0.42], [0.1, 0.42, 0.5], [0.55, 0.32, 0.38]].forEach(function (q, i) {
      var h = elipsoide(q[2], q[2] * 0.85, q[2] * 0.9, i === 1 ? v1 : tonoEsc(0x0F7A50, 0x0B5C3C), 0.02);
      h.position.set(q[0], q[1], 0);
      g.add(h);
    });
    if (idx % 2) [[-0.3, 0.6], [0.3, 0.75]].forEach(function (q) {
      var fl = elipsoide(0.06, 0.06, 0.06, idx % 4 === 1 ? m.amarillo : m.rojo, 0.008);
      fl.position.set(q[0], q[1], 0.3);
      g.add(fl);
    });
  }
  function decoBancoParque(g, m) {
    var madera = tonoEsc(0xC9A57A, 0xA88660);
    [0.45, 0.56].forEach(function (y, i) {
      var t = caja(1.6, 0.05, 0.16, madera);
      t.position.set(0, y - 0.0, 0.1 + i * 0.18 - 0.05);
      g.add(t);
    });
    var resp = caja(1.6, 0.32, 0.05, madera);
    resp.position.set(0, 0.82, -0.04);
    g.add(resp);
    [-0.65, 0.65].forEach(function (x) {
      var p = caja(0.06, 0.48, 0.4, m.oscuro);
      p.position.set(x, 0.24, 0.08);
      g.add(p);
    });
  }
  function decoFarola(g, m, w, cfg) {
    var poste = cilindro(0.05, 3.1, 14, m.oscuro);
    poste.position.y = 1.55;
    g.add(poste);
    var base = cilindro(0.12, 0.2, 14, m.oscuro);
    base.position.y = 0.1;
    g.add(base);
    var lamp = elipsoide(0.2, 0.26, 0.2, cfg && cfg.noche ? m.amarillo : m.blanco, 0.02);
    lamp.position.y = 3.25;
    g.add(lamp);
    var sombrero = new global.THREE.Mesh(new global.THREE.ConeGeometry(0.28, 0.2, 20), m.oscuro);
    sombrero.position.y = 3.55;
    g.add(sombrero);
    if (cfg && cfg.noche) {
      var cono = new global.THREE.Mesh(new global.THREE.ConeGeometry(1.3, 3.2, 32, 1, true), luzMat(YEL, 0.12));
      cono.position.y = 1.62;
      g.add(cono);
    }
  }
  // el arco de la cancha (mini arco de futbol): palos blancos, la red gris detras
  function decoArco(g, m) {
    var a = 2.8,
      h = 1.6,
      fondo = 0.9;
    [-1, 1].forEach(function (s) {
      var palo = cilindro(0.05, h, 14, m.blanco);
      palo.position.set(s * a / 2, h / 2, 0);
      g.add(palo);
      g.add(trazo([[s * a / 2, h, 0], [s * a / 2, 0.02, -fondo]], 0.014, m.gris));
      g.add(trazo([[s * a / 2, 0.02, 0], [s * a / 2, 0.02, -fondo]], 0.014, m.gris));
    });
    var trav = cilindro(0.05, a + 0.1, 14, m.blanco);
    trav.rotation.z = Math.PI / 2;
    trav.position.set(0, h, 0);
    g.add(trav);
    for (var i = 1; i < 8; i++) {
      var x = -a / 2 + a * i / 8;
      g.add(trazo([[x, h, 0], [x, 0.02, -fondo]], 0.008, m.gris));
    }
    for (var k = 1; k < 5; k++) {
      var t = k / 5;
      g.add(trazo([[-a / 2, h * (1 - t), -fondo * t], [a / 2, h * (1 - t), -fondo * t]], 0.008, m.gris));
    }
  }
  function decoBarras(g, m) {
    // barra fija y paralelas de calistenia
    [-0.8, 0.8].forEach(function (x) {
      var p = cilindro(0.05, 2.4, 12, m.oscuro);
      p.position.set(x, 1.2, -0.2);
      g.add(p);
    });
    var fija = cilindro(0.03, 1.7, 12, m.gris);
    fija.rotation.z = Math.PI / 2;
    fija.position.set(0, 2.3, -0.2);
    g.add(fija);
    [-0.28, 0.28].forEach(function (x) {
      var b = cilindro(0.03, 1.5, 12, m.amarillo);
      b.rotation.x = Math.PI / 2;
      b.position.set(x + 1.6, 1.15, 0.3);
      g.add(b);
      [-0.6, 0.6].forEach(function (z) {
        var p = cilindro(0.04, 1.15, 12, m.oscuro);
        p.position.set(x + 1.6, 0.575, 0.3 + z);
        g.add(p);
      });
    });
  }
  function decoTachoParque(g, m) {
    var t = cilindro(0.22, 0.75, 20, m.verde);
    t.position.y = 0.375;
    g.add(t);
    var bo = cilindro(0.24, 0.05, 20, m.oscuro);
    bo.position.y = 0.77;
    g.add(bo);
  }
  // fachada de la calle: muro de un color, ventanas (encendidas de noche), puerta o vidriera, cornisa
  var FACHADAS = [[0x8C5A4E, 0x704539], [0x6E6255, 0x574C41], [0xA8936E, 0x8C7856], [0x5E6B5C, 0x4A5548], [0x8A7560, 0x6E5C4A]];
  var FACHADAS_DIA = [[0xE8A79F, 0xD08B82], [0xEDE3CF, 0xD8CBB2], [0xF2D27A, 0xE0BC5E], [0xA9D8BF, 0x8CC3A6], [0xD9D3C8, 0xC2BBAE]];
  function decoFachada(tipo) {
    return function (g, m, w, cfg, carteles, idx) {
      var noche = cfg.noche,
        tonos = (noche ? FACHADAS : FACHADAS_DIA)[idx % 5],
        alto = 6.2;
      var muro = new global.THREE.Mesh(new global.THREE.BoxGeometry(w + 0.02, alto, 0.14), tonoEsc(tonos[0], tonos[1]));
      muro.position.y = alto / 2;
      g.add(muro);
      var corn = caja(w + 0.02, 0.18, 0.3, m.oscuro, 0.01);
      corn.position.set(0, alto - 0.1, 0.08);
      g.add(corn);
      var faja = caja(w + 0.02, 0.1, 0.22, m.oscuro, 0.008);
      faja.position.set(0, 3.05, 0.06);
      g.add(faja);
      [0, 1].forEach(function (piso) {
        [-0.62, 0.62].forEach(function (x, k) {
          var y = 3.85 + piso * 1.35,
            on = noche ? azar(idx * 7 + piso * 3 + k) < 0.62 : false;
          var marco = caja(0.72, 0.95, 0.06, m.oscuro, 0.008);
          marco.position.set(x, y, 0.08);
          g.add(marco);
          g.add(plano(0.6, 0.83, plana(on ? 0xFFE07A : noche ? 0x2B2623 : 0xC9C3B8), x, y, 0.115));
          g.add(plano(0.04, 0.83, m.tinta, x, y, 0.12));
        });
      });
      if (tipo === 'bar') {
        var puerta = caja(1.0, 2.1, 0.06, m.oscuro);
        puerta.position.set(-0.55, 1.05, 0.09);
        g.add(puerta);
        g.add(plano(0.8, 1.2, plana(noche ? 0xFFE07A : 0x8A7560), -0.55, 1.35, 0.125));
        placaCartel(g, carteles, ['BAR'], 1.0, 0.5, 0.65, 2.45, 0.2, {
          color: '#E03A2F',
          claro: '#FFD4CF'
        });
        toldo(g, m, w, 2.05, m.rojo);
      } else if (tipo === 'tienda') {
        var vid = caja(w * 0.8, 1.6, 0.06, m.oscuro);
        vid.position.set(0, 1.15, 0.09);
        g.add(vid);
        g.add(plano(w * 0.8 - 0.14, 1.46, plana(noche ? 0xFFF3A6 : 0xE8E2D6), 0, 1.15, 0.125));
        [-0.5, 0, 0.5].forEach(function (x, k) {
          var pr = caja(0.24, 0.32, 0.12, [m.rojo, m.verde, m.amarillo][k]);
          pr.position.set(x, 0.62, 0.2);
          g.add(pr);
        });
        toldo(g, m, w, 2.15, idx % 2 ? m.verde : m.amarillo);
      } else {
        var pu = caja(0.95, 2.1, 0.06, tonoEsc(0x483F37, 0x2B2623));
        pu.position.set(0.2, 1.05, 0.09);
        g.add(pu);
        var esc = caja(1.3, 0.12, 0.4, m.gris, 0.01);
        esc.position.set(0.2, 0.06, 0.3);
        g.add(esc);
        var pomo = elipsoide(0.035, 0.035, 0.035, m.amarillo, 0.008);
        pomo.position.set(0.5, 1.05, 0.14);
        g.add(pomo);
      }
    };
  }
  function toldo(g, m, w, y, color) {
    var n = 7,
      ancho = w * 0.92;
    for (var k = 0; k < n; k++) {
      var t = caja(ancho / n, 0.04, 0.75, k % 2 ? m.blanco : color, 0.006);
      t.position.set(-ancho / 2 + (k + 0.5) * ancho / n, y + 0.2, 0.45);
      t.rotation.x = 0.38;
      g.add(t);
    }
  }
  var DECO = {
    rack: decoRack,
    ventana: decoVentana,
    espejo: decoEspejo,
    discos: decoDiscos,
    neon: decoNeon(true),
    neon2: decoNeon(false),
    tapiada: decoTapiada,
    neonRoto: decoNeonRoto(true),
    neonRoto2: decoNeonRoto(false),
    espejoRoto: decoEspejoRoto,
    estante: decoEstante,
    neveraSuper: decoNeveraSuper,
    frutas: decoFrutas,
    cartelSuper: decoCartelSuper(['OFERTAS', 'LACTEOS', 'PROTEINA', 'BEBIDAS', 'PASILLO 4', 'SNACKS']),
    cuadro: decoCuadro,
    repisa: decoRepisa,
    lampara: decoLampara,
    planta: decoPlanta,
    tele: decoTele,
    puerta: decoPuerta,
    mueble: decoMueble,
    lavaplatos: decoLavaplatos,
    arbol: decoArbol,
    arbusto: decoArbusto,
    bancoParque: decoBancoParque,
    farola: decoFarola,
    barras: decoBarras,
    tachoParque: decoTachoParque,
    edificio: decoFachada('edificio'),
    bar: decoFachada('bar'),
    tienda: decoFachada('tienda'),
    arco: decoArco,
    palmera: decoPalmera,
    roca: decoRoca,
    refugio: decoRefugio,
    islote: decoIslote
  };
  // la configuracion de cada escenario
  /* --- la isla --- */
  function palmera(g, idx, k) {
    var THREE = global.THREE,
      alto = (3.3 + 0.8 * azar(idx)) * k,
      inc = (0.35 + 0.3 * azar(idx + 3)) * k,
      prev = v(0, 0, 0);
    for (var i = 1; i <= 6; i++) {
      var t = i / 6,
        q = v(Math.sin(t * 1.25) * inc * 1.7, alto * t, 0),
        s = cilindro((0.15 - 0.055 * t) * k, 1, 12, madera(), 0.012);
      entre(s, prev, q);
      g.add(s);
      prev = q;
    }
    for (var j = 0; j < 7; j++) {
      var a = j / 7 * Math.PI * 2 + azar(idx + j),
        piv = new THREE.Group();
      piv.position.copy(prev);
      piv.rotation.y = -a;
      var h = elipsoide(0.78 * k, 0.05 * k, 0.17 * k, j % 2 ? tonoEsc(GRN, 0x0F7A50) : tonoEsc(0x0F7A50, 0x0B5C3C), 0.012);
      h.position.set(0.6 * k, -0.2 * k, 0);
      h.rotation.z = -0.5 - 0.2 * azar(idx * 3 + j);
      piv.add(h);
      g.add(piv);
    }
    [0, 2.1, 4.2].forEach(function (a) {
      var cc = elipsoide(0.09 * k, 0.09 * k, 0.09 * k, maderaOscura(), 0.01);
      cc.position.copy(prev).add(v(Math.cos(a) * 0.13 * k, -0.15 * k, Math.sin(a) * 0.13 * k));
      g.add(cc);
    });
  }
  function decoPalmera(g, m, w, cfg, c, idx) {
    palmera(g, idx, 1);
  }
  function decoRoca(g, m, w, cfg, c, idx) {
    [[0, 0.25, 0.5], [0.45, 0.16, 0.32], [-0.35, 0.12, 0.28]].forEach(function (q, i) {
      var r = elipsoide(q[2], q[2] * 0.7, q[2] * 0.8, tonoEsc(GRY, 0xB7AFA2), 0.02);
      r.position.set(q[0], q[1], 0);
      r.rotation.y = azar(idx + i) * 3;
      g.add(r);
    });
  }
  function decoRefugio(g, m) {
    // un refugio de palos con techo de hojas (abierto hacia el centro de la isla)
    [[-0.75, 1.3, 0.45], [0.75, 1.3, 0.45], [-0.75, 0.45, -0.5], [0.75, 0.45, -0.5]].forEach(function (q) {
      var po = cilindro(0.045, q[1], 8, madera(), 0.01);
      po.position.set(q[0], q[1] / 2, q[2]);
      g.add(po);
    });
    var techo = caja(1.75, 0.06, 1.3, tonoEsc(0x8FBF6A, 0x6FA352), 0.018);
    techo.position.set(0, 0.88, -0.02);
    techo.rotation.x = -0.62;
    g.add(techo);
    for (var i = 0; i < 5; i++) {
      var h = elipsoide(0.42, 0.04, 0.12, tonoEsc(GRN, 0x0F7A50), 0.01);
      h.position.set(-0.68 + i * 0.34, 0.92, 0.02);
      h.rotation.set(-0.62, 0, 0.1 * (i - 2));
      g.add(h);
    }
  }
  function decoIslote(g, m, w, cfg, c, idx) {
    var THREE = global.THREE,
      ar = elipsoide(3.2, 0.5, 2.0, tonoEsc(0xF2DC9A, 0xE6CC82), 0.03);
    ar.position.y = -0.2;
    g.add(ar);
    var p1 = new THREE.Group();
    palmera(p1, idx + 40, 0.8);
    p1.position.set(-0.6, 0.1, 0);
    g.add(p1);
    var p2 = new THREE.Group();
    palmera(p2, idx + 41, 0.65);
    p2.position.set(0.9, 0.1, 0.3);
    p2.rotation.y = 2.5;
    g.add(p2);
  }
  function cfgEscenario(tipo, noche, aband, rojo) {
    var m = MOTOR.mat;
    // rojo ("voy pa' adentro"): el gimnasio de noche con la luz roja de la entrada de una discoteca
    if (tipo === 'gym' && rojo) return {
      fondo: 0x1A0F0D,
      pared: [0x7A2A22, 0x5E201B],
      zocalo: [0x2B1714, 0x21110F],
      franja: m.amarillo,
      franjaY: 1.02,
      piso: texBaldosas('#3A2522', '#2A1A18', 4, [ESC_R, ESC_R]),
      luz: 'rgba(255,120,95,',
      luzA: 0.85,
      vidrio: 0xFF8A70,
      deco: ESC_DECO
    };
    // abandonado (serie de zombis): el gimnasio con las ventanas tapiadas, los neones apagados y el espejo roto;
    // el super con las neveras apagadas
    if (tipo === 'gym' && aband) return {
      fondo: 0x14110F,
      pared: [0x483F37, 0x3B362F],
      zocalo: ESC_TONOS.zocalo,
      franja: m.gris,
      franjaY: 1.02,
      piso: texturaPiso(),
      luzA: 0.45,
      deco: ['rack', 'tapiada', 'discos', 'neonRoto2', 'rack', 'tapiada', 'neonRoto', 'rack', 'espejoRoto', 'rack', 'tapiada', 'discos']
    };
    if (tipo === 'super' && aband) return {
      fondo: 0xD8D1C4,
      pared: [0xE2DCD0, 0xCFC8BA],
      zocalo: [GRY, 0xB7AFA2],
      zocaloAlto: 0.12,
      franja: m.gris,
      franjaY: 3.25,
      apagado: true,
      piso: texBaldosas('#D8D1C4', '#C2BAAC', 3, [ESC_R * 1.5, ESC_R * 1.5], 5),
      luz: 'rgba(255,255,255,',
      luzA: 0.5,
      deco: ['estante', 'neveraSuper', 'cartelSuper', 'frutas', 'estante', 'cartelSuper', 'puerta', 'estante', 'frutas', 'cartelSuper', 'estante', 'neveraSuper']
    };
    if (tipo === 'super') return {
      fondo: 0xEFEAE0,
      pared: [0xF4F0E8, 0xE2DCD0],
      zocalo: [GRY, 0xB7AFA2],
      zocaloAlto: 0.12,
      franja: m.verde,
      franjaY: 3.25,
      piso: texBaldosas('#E8E2D6', '#D2CABD', 3, [ESC_R * 1.5, ESC_R * 1.5], 5),
      luz: 'rgba(255,255,255,',
      luzA: 0.9,
      deco: ['estante', 'neveraSuper', 'cartelSuper', 'frutas', 'estante', 'cartelSuper', 'neveraSuper', 'estante', 'frutas', 'cartelSuper', 'estante', 'neveraSuper']
    };
    if (tipo === 'casa') return {
      noche: noche,
      fondo: noche ? 0x1B1714 : 0x2B2623,
      pared: noche ? [0x8C7F6B, 0x766A58] : [0xEDE3CF, 0xD8CBB2],
      zocalo: [0x8A7560, 0x6E5C4A],
      zocaloAlto: 0.16,
      piso: texTablas(noche ? '#6E5C4A' : '#9C8168', noche ? '#584A3C' : '#86705A', [ESC_R, ESC_R]),
      luz: 'rgba(255,236,190,',
      luzA: noche ? 0.8 : 0.5,
      alfombra: m.rojo,
      cortinas: m.amarillo,
      vidrio: 0xFFF3A6,
      deco: ['ventana', 'cuadro', 'repisa', 'lampara', 'tele', 'cuadro', 'ventana', 'planta', 'puerta', 'cuadro', 'repisa', 'lampara']
    };
    if (tipo === 'cocina') return {
      noche: noche,
      fondo: noche ? 0x1B1714 : 0x2B2623,
      pared: noche ? [0x7A7062, 0x645B4F] : [0xF2EEE6, 0xDDD6CA],
      zocalo: null,
      piso: texDamero(noche ? '#8C857A' : '#E8E2D6', noche ? '#6E675C' : '#C9C3B8', [ESC_R * 1.2, ESC_R * 1.2]),
      luz: 'rgba(255,236,190,',
      luzA: noche ? 0.9 : 0.5,
      mueble: noche ? tonoEsc(0xC9C3B8, 0xA8A196) : m.blanco,
      azulejo: noche ? tonoEsc(0x9C958A, 0x857E73) : tonoEsc(0xF2D27A, 0xE0BC5E),
      vidrio: 0xFFF3A6,
      deco: ['mueble', 'mueble', 'lavaplatos', 'mueble', 'mueble', 'mueble', 'puerta', 'mueble', 'mueble', 'lavaplatos', 'mueble', 'mueble']
    };
    if (tipo === 'parque') return {
      afuera: true,
      noche: noche,
      fondo: noche ? 0x1B1714 : 0xF6EFDC,
      cielo: !noche,
      radio: 26,
      piso: texPasto(noche ? '#2F6B4C' : '#5CB487', noche ? '#296043' : '#52AB7D', [14, 14]),
      pad: {
        r: 2.3,
        color: noche ? '#3B362F' : '#B7AFA2',
        linea: noche ? '#2B2623' : '#A39B8E'
      },
      items: [['arbol', 160, 7.5], ['arbusto', 132, 5.6], ['barras', 105, 6.2], ['arbol', 75, 8.5], ['farola', 55, 5.5], ['arbusto', 30, 6.2], ['arbol', 8, 9], ['bancoParque', 335, 5.4], ['arbol', 305, 8], ['arbusto', 280, 5.8], ['tachoParque', 260, 5.2], ['arbol', 235, 7.2], ['farola', 212, 5.6], ['bancoParque', 190, 5.5], ['arbol', 185, 10.5], ['arbol', 125, 11], ['arbol', 250, 11.5], ['arbol', 40, 11], ['arbol', 320, 11]]
    };
    if (tipo === 'cancha') return {
      afuera: true,
      noche: noche,
      fondo: noche ? 0x1B1714 : 0xF6EFDC,
      cielo: !noche,
      radio: 26,
      cal: true,
      piso: texPasto(noche ? '#2F6B4C' : '#5CB487', noche ? '#296043' : '#52AB7D', [14, 14]),
      items: [['arco', 180, 7.2], ['arco', 0, 7.2], ['arbol', 140, 10], ['arbol', 220, 10.5], ['farola', 112, 9], ['bancoParque', 250, 8.5], ['arbol', 70, 10.5], ['arbol', 290, 11], ['farola', 330, 9.5], ['arbusto', 160, 11.5], ['arbol', 125, 13], ['arbol', 250, 13.5], ['arbol', 40, 13], ['arbol', 320, 13]]
    };
    if (tipo === 'isla') return {
      afuera: true,
      noche: noche,
      fondo: noche ? 0x1B1714 : 0xFBF4E2,
      cielo: !noche,
      radio: 30,
      mar: true,
      piso: texMar(noche ? '#2E5E50' : '#86D3B4', noche ? '#264F43' : '#6CC3A2', [18, 18]),
      arena: {
        r: 3.7,
        tex: texArena(noche ? '#9C8F68' : '#F2DC9A', noche ? '#8A7E5A' : '#E3C97E', [3, 3]),
        espuma: noche ? 0x8FA89A : 0xFFFFFF
      },
      items: [['palmera', 150, 3.0], ['palmera', 116, 3.25], ['roca', 92, 3.2], ['palmera', 66, 2.9], ['arbusto', 40, 3.1], ['palmera', 18, 3.25], ['refugio', 206, 2.75], ['palmera', 244, 3.1], ['roca', 268, 3.3], ['palmera', 296, 2.9], ['arbusto', 326, 3.1], ['palmera', 348, 3.3], ['islote', 140, 19], ['islote', 250, 22], ['islote', 20, 24]]
    };
    if (tipo === 'calle') return {
      afuera: true,
      noche: noche,
      fondo: noche ? 0x1B1714 : 0xF3EEE4,
      cielo: !noche,
      radio: 15,
      piso: texBaldosas(noche ? '#4A443D' : '#C9C3B8', noche ? '#3B362F' : '#B0A89B', 4, [13, 13], 6),
      fachadas: ['edificio', 'bar', 'edificio', 'tienda', 'edificio', 'edificio', 'tienda', 'edificio', 'bar', 'edificio', 'tienda', 'edificio'],
      items: [['farola', 150, 4.6], ['farola', 30, 4.6], ['farola', 270, 4.6], ['tachoParque', 205, 4.8], ['arbusto', 95, 5.0], ['arbusto', 330, 5.0]]
    };
    return {
      fondo: ESC_TONOS.fondo,
      pared: ESC_TONOS.pared,
      zocalo: ESC_TONOS.zocalo,
      franja: m.amarillo,
      franjaY: 1.02,
      piso: texturaPiso(),
      deco: ESC_DECO
    };
  }
  function crearEscenario(tipo, noche, aband, rojo) {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      paneles = [],
      carteles = [];
    // adentro, el piso sigue mas alla de las paredes: con la camara lejos (afuera de la sala) se veia el fondo
    // oscuro abajo del cuadro; las baldosas mantienen su tamano
    var cfg = cfgEscenario(tipo, noche, aband, rojo),
      R = cfg.afuera ? cfg.radio : 16;
    if (!cfg.afuera) cfg.piso.repeat.multiplyScalar(R / (ESC_R + 0.3));
    var piso = new THREE.Mesh(new THREE.CircleGeometry(R, 72), new THREE.MeshBasicMaterial({
      map: cfg.piso
    }));
    piso.rotation.x = -Math.PI / 2;
    piso.position.y = -0.003;
    g.add(piso);
    if (cfg.pad) {
      // el piso de goma de la zona de calistenia
      var pad = new THREE.Mesh(new THREE.CircleGeometry(cfg.pad.r, 64), new THREE.MeshBasicMaterial({
        map: texBaldosas(cfg.pad.color, cfg.pad.linea, 4, [2, 2], 7)
      }));
      pad.rotation.x = -Math.PI / 2;
      pad.position.y = -0.0015;
      g.add(pad);
      var aro = new THREE.Mesh(new THREE.RingGeometry(cfg.pad.r, cfg.pad.r + 0.08, 64), m.tinta);
      aro.rotation.x = -Math.PI / 2;
      aro.position.y = -0.001;
      g.add(aro);
    }
    if (cfg.cal) {
      // la cancha: el circulo central y la linea de mitad, de cal
      var blancoCal = plana(0xF7F4EC);
      var circ = new THREE.Mesh(new THREE.RingGeometry(2.6, 2.7, 72), blancoCal);
      circ.rotation.x = -Math.PI / 2;
      circ.position.y = -0.0012;
      g.add(circ);
      var med = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 2 * R * 0.9), blancoCal);
      med.rotation.x = -Math.PI / 2;
      med.rotation.z = Math.PI / 2;
      med.position.y = -0.0011;
      g.add(med);
      var punto = new THREE.Mesh(new THREE.CircleGeometry(0.11, 24), blancoCal);
      punto.rotation.x = -Math.PI / 2;
      punto.position.y = -0.001;
      g.add(punto);
    }
    if (cfg.arena) {
      // la isla: la arena y la espuma de la orilla
      var ar = new THREE.Mesh(new THREE.CircleGeometry(cfg.arena.r, 72), new THREE.MeshBasicMaterial({
        map: cfg.arena.tex
      }));
      ar.rotation.x = -Math.PI / 2;
      ar.position.y = -0.0016;
      g.add(ar);
      var esp = new THREE.Mesh(new THREE.RingGeometry(cfg.arena.r, cfg.arena.r + 0.22, 72), plana(cfg.arena.espuma));
      esp.rotation.x = -Math.PI / 2;
      esp.position.y = -0.0014;
      g.add(esp);
    }
    if (cfg.alfombra) {
      var alf = new THREE.Mesh(new THREE.CircleGeometry(1.9, 64), plana(0xC24A3F));
      alf.rotation.x = -Math.PI / 2;
      alf.position.y = -0.0018;
      g.add(alf);
      var alf2 = new THREE.Mesh(new THREE.RingGeometry(1.55, 1.68, 64), plana(YEL));
      alf2.rotation.x = -Math.PI / 2;
      alf2.position.y = -0.0016;
      g.add(alf2);
    }
    var luz = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.8), new THREE.MeshBasicMaterial({
      map: texturaLuz(cfg.luz, cfg.luzA),
      transparent: true,
      depthWrite: false
    }));
    luz.rotation.x = -Math.PI / 2;
    luz.position.y = 0.0005;
    luz.visible = !!cfg.luz || !cfg.afuera;
    g.add(luz);
    var w = 2 * ESC_R * Math.tan(Math.PI / ESC_N) + 0.02;
    if (!cfg.afuera) {
      var pared = tonoEsc(cfg.pared[0], cfg.pared[1]),
        zocalo = cfg.zocalo ? tonoEsc(cfg.zocalo[0], cfg.zocalo[1]) : null,
        za = cfg.zocaloAlto || 0.95;
      for (var i = 0; i < ESC_N; i++) {
        var th = i * 2 * Math.PI / ESC_N,
          p = new THREE.Group();
        p.position.set(ESC_R * Math.sin(th), 0, ESC_R * Math.cos(th));
        p.rotation.y = th + Math.PI; // mira al centro
        var muro = new THREE.Mesh(new THREE.BoxGeometry(w, ESC_ALTO, 0.12), pared);
        muro.position.y = ESC_ALTO / 2;
        p.add(muro);
        if (zocalo) {
          var zo = new THREE.Mesh(new THREE.BoxGeometry(w, za, 0.14), zocalo);
          zo.position.y = za / 2;
          p.add(zo);
        }
        if (cfg.franja) {
          var fy = cfg.franjaY || 1.02;
          var franja = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, 0.16), cfg.franja);
          franja.position.y = fy;
          p.add(franja);
          var filo = new THREE.Mesh(new THREE.BoxGeometry(w, 0.025, 0.17), m.tinta);
          filo.position.y = fy - 0.08;
          p.add(filo);
          var filo2 = filo.clone();
          filo2.position.y = fy + 0.08;
          p.add(filo2);
        }
        var deco = new THREE.Group();
        deco.position.z = 0.08;
        p.add(deco);
        var fn = DECO[cfg.deco[i]];
        if (fn) fn(deco, m, w, cfg, carteles, i);
        g.add(p);
        paneles.push({
          g: p,
          dir: v(Math.sin(th), 0, Math.cos(th))
        });
      }
    } else {
      if (cfg.fachadas) {
        // la plaza: fachadas alrededor (radio 6,6)
        var Rf = 6.6,
          wf = 2 * Rf * Math.tan(Math.PI / ESC_N) + 0.02;
        cfg.fachadas.forEach(function (t, i) {
          var th = i * 2 * Math.PI / ESC_N,
            p = new THREE.Group();
          p.position.set(Rf * Math.sin(th), 0, Rf * Math.cos(th));
          p.rotation.y = th + Math.PI;
          DECO[t](p, m, wf, cfg, carteles, i);
          g.add(p);
          paneles.push({
            g: p,
            dir: v(Math.sin(th), 0, Math.cos(th))
          });
        });
      }
      cfg.items.forEach(function (it, i) {
        var th = it[1] * RAD,
          p = new THREE.Group();
        p.position.set(it[2] * Math.sin(th), 0, it[2] * Math.cos(th));
        p.rotation.y = th + Math.PI;
        DECO[it[0]](p, m, w, cfg, carteles, i);
        g.add(p);
        paneles.push({
          g: p,
          dir: v(Math.sin(th), 0, Math.cos(th)),
          lejos: it[2] > 10
        });
      });
      // el horizonte: colinas (parque), nubes y sol o luna
      if (tipo === 'parque' || tipo === 'cancha') for (var k = 0; k < 9; k++) {
        var a = k * 40 * RAD,
          col = elipsoide(7 + 3 * azar(k), 2.4 + 1.4 * azar(k + 9), 4, tonoEsc(noche ? 0x245A3F : 0x8FCBA8, noche ? 0x1E4C35 : 0x7DBA97), 0);
        col.position.set(24 * Math.sin(a), -0.6, 24 * Math.cos(a));
        col.rotation.y = a;
        g.add(col);
      }
      for (var n = 0; n < 6; n++) {
        var an = (n * 60 + 20) * RAD;
        if (noche) {
          var luna = new THREE.Mesh(new THREE.CircleGeometry(n === 0 ? 1.1 : 0.06, 24), plana(0xFFF3A6));
          luna.position.set(30 * Math.sin(an), n === 0 ? 12 : 9 + 5 * azar(n), 30 * Math.cos(an));
          luna.lookAt(0, 1, 0);
          g.add(luna);
        } else {
          var nube = new THREE.Group();
          [[-1.2, 0, 1.1], [0, 0.4, 1.5], [1.3, 0.05, 1.0]].forEach(function (q) {
            var e = elipsoide(q[2], q[2] * 0.62, q[2] * 0.7, m.blanco, 0.06);
            e.position.set(q[0], q[1], 0);
            nube.add(e);
          });
          nube.position.set(28 * Math.sin(an), 9 + 3 * azar(n + 3), 28 * Math.cos(an));
          nube.lookAt(0, 9, 0);
          g.add(nube);
        }
      }
      if (!noche) {
        var sol = new THREE.Mesh(new THREE.CircleGeometry(1.5, 32), plana(YEL));
        sol.position.set(-20, 14, -20);
        sol.lookAt(0, 1, 0);
        g.add(sol);
      }
    }
    MOTOR.escena.add(g);
    return {
      g: g,
      paneles: paneles,
      carteles: carteles,
      luz: luz,
      fondo: cfg.fondo,
      mar: cfg.mar ? cfg.piso : null
    };
  }
  /* ---------------- la arena de HYROX (pedido del autor, diciembre de 2026: "imita esta animacion", a partir de un
     video hecho con ChatGPT): un pabellon con la pista de la estacion en el medio, vallas oscuras con chevrones
     amarillos, la franja de peligro, las gradas con el publico en siluetas, ventanales con montanas y las cerchas
     del techo con sus luces; y el pasillo de la carrera ("otro kilometro"): asfalto con chevrones, columnas de luz
     amarilla y la ciudad al atardecer.
       vt.escenario = { tipo: 'arena', piso: 'cesped' | 'pista' | 'azul' | 'violeta' | 'oscuro' | 'pasillo', avance }
     piso: el color de la pista de cada estacion (cesped: trineos y farmer's carry; pista: burpees; azul: SkiErg y
     remo; violeta: zancadas; oscuro: wall balls). avance: los metros que Tor avanzo hacia +z: todo el pabellon se
     corre hacia atras (se repite cada 12 m), asi Tor se queda cerca del centro y se ve que avanza de verdad.
     Las gradas y la valla del lado de la camara se esconden (la camara puede quedar afuera de la pista).
     Los tonos de la pista y de los muros son tonos de escenario (como los del gimnasio), no colores del trazo. */
  var ARENA_PER = 12;
  var ARENA_PISOS = {
    cesped: {
      base: '#1F8A5A',
      franja: '#239563',
      linea: '#F4F1EA',
      marca: ['#FFD400', '#E8743A'],
      muro: 0x1B2232,
      publico: ['#2E3646', '#384152', '#262D3B']
    },
    pista: {
      base: '#B4513E',
      franja: '#BC5945',
      linea: '#F4EADD',
      marca: ['#FFD400', '#F4EADD'],
      muro: 0x2F2224,
      publico: ['#46302D', '#553A35', '#3A2725']
    },
    azul: {
      base: '#1C6B76',
      franja: '#20747F',
      linea: '#E3F1F0',
      marca: ['#FFD400', '#E3F1F0'],
      muro: 0x163640,
      publico: ['#25414A', '#2D4C56', '#1E363E']
    },
    violeta: {
      base: '#4D4270',
      franja: '#554979',
      linea: '#EEE8F6',
      marca: ['#FFD400', '#EEE8F6'],
      muro: 0x2A2340,
      publico: ['#3A3252', '#463C61', '#2F2944']
    },
    oscuro: {
      base: '#2A2A2D',
      franja: '#303033',
      linea: '#FFD400',
      marca: ['#FFD400', '#C9C3B8'],
      muro: 0x1C1E25,
      publico: ['#2E3038', '#383B45', '#26282F']
    },
    pasillo: {
      base: '#26231F',
      franja: '#2B2824',
      linea: '#FFD400',
      marca: ['#E8743A', '#FFD400'],
      muro: 0x1B1714,
      publico: ['#2E2B28', '#38342F', '#25221F']
    }
  };
  function texLarga(w, h, pintar) {
    var t = texturaCanvas(w, h, pintar);
    t.wrapS = t.wrapT = global.THREE.ClampToEdgeWrapping;
    return t;
  }
  // la pista: 5 m de ancho (u) x 12 m (v, hacia +z); franjas de corte de pasto, lineas de borde y marcas
  function texPistaHyrox(c, pasillo) {
    return texLarga(256, 616, function (cx, W, H) {
      var m = W / 5; // px por metro
      for (var i = 0; i < 12; i++) {
        cx.fillStyle = i % 2 ? c.base : c.franja;
        cx.fillRect(0, i * H / 12, W, H / 12 + 1);
      }
      cx.fillStyle = c.linea;
      if (pasillo) {
        // los bordes amarillos y los chevrones del medio (apuntan hacia +z: lo de arriba de la textura queda hacia -z)
        cx.fillRect(0.35 * m, 0, 0.09 * m, H);
        cx.fillRect(W - 0.44 * m, 0, 0.09 * m, H);
        cx.fillStyle = c.marca[0];
        for (var k = 0; k < 4; k++) {
          var y0 = (k + 0.5) * H / 4;
          cx.beginPath();
          cx.moveTo(W / 2 - 0.9 * m, y0 - 0.55 * m);
          cx.lineTo(W / 2, y0 + 0.25 * m);
          cx.lineTo(W / 2 + 0.9 * m, y0 - 0.55 * m);
          cx.lineTo(W / 2 + 0.9 * m, y0 - 0.95 * m);
          cx.lineTo(W / 2, y0 - 0.15 * m);
          cx.lineTo(W / 2 - 0.9 * m, y0 - 0.95 * m);
          cx.closePath();
          cx.fill();
        }
        return;
      }
      // dos lineas de borde y la linea del medio cortada; marcas de color cada 3 m (las de las distancias)
      cx.fillRect(0.18 * m, 0, 0.08 * m, H);
      cx.fillRect(W - 0.26 * m, 0, 0.08 * m, H);
      for (var j = 0; j < 12; j++) cx.fillRect(W / 2 - 0.04 * m, j * H / 12 + 0.2 * m, 0.08 * m, 0.55 * m);
      for (var q = 0; q < 4; q++) {
        var y = (q + 0.5) * H / 4;
        cx.fillStyle = c.marca[q % 2];
        cx.fillRect(0.5 * m, y, 1.1 * m, 0.1 * m);
        cx.fillRect(W - 1.6 * m, y, 1.1 * m, 0.1 * m);
      }
    });
  }
  // la valla: azul noche con grupos de chevrones amarillos (apuntan hacia +z) y el filo blanco
  function texValla(alReves) {
    return texLarga(1024, 80, function (cx, W, H) {
      cx.fillStyle = '#1E2638';
      cx.fillRect(0, 0, W, H);
      cx.fillStyle = '#F4F1EA';
      cx.fillRect(0, 2, W, 4);
      cx.fillRect(0, H - 6, W, 4);
      cx.fillStyle = '#FFD400';
      for (var g = 0; g < 4; g++) for (var k = 0; k < 4; k++) {
        var x = g * W / 4 + 60 + k * 26,
          d = alReves ? -1 : 1,
          x0 = alReves ? W - x : x;
        cx.beginPath();
        cx.moveTo(x0, 18);
        cx.lineTo(x0 + d * 16, 40);
        cx.lineTo(x0, 62);
        cx.lineTo(x0 + d * 8, 62);
        cx.lineTo(x0 + d * 24, 40);
        cx.lineTo(x0 + d * 8, 18);
        cx.closePath();
        cx.fill();
      }
    });
  }
  function texPeligro() {
    return texLarga(1024, 48, function (cx, W, H) {
      cx.fillStyle = '#14110F';
      cx.fillRect(0, 0, W, H);
      cx.fillStyle = '#FFD400';
      for (var x = -H; x < W + H; x += 40) {
        cx.beginPath();
        cx.moveTo(x, H);
        cx.lineTo(x + 20, H);
        cx.lineTo(x + 20 + H, 0);
        cx.lineTo(x + H, 0);
        cx.closePath();
        cx.fill();
      }
    });
  }
  // el publico: siluetas (cabeza y hombros) en tonos del muro, algunas con remera de color y los brazos arriba
  function texPublico(c, semilla) {
    return texLarga(1536, 128, function (cx, W, H) {
      cx.clearRect(0, 0, W, H);
      var n = 26;
      for (var i = 0; i < n; i++) {
        var a = azar(i * 3 + semilla),
          x = (i + 0.2 + 0.6 * a) * W / n,
          y = 30 + 22 * azar(i * 7 + semilla + 1),
          tono = c.publico[i % 3];
        var colorRemera = azar(i * 11 + semilla) < 0.22 ? ['#8C7A1E', '#7A3029', '#1E6B4C', '#7F7A72'][i % 4] : tono;
        cx.fillStyle = colorRemera;
        cx.beginPath();
        cx.moveTo(x - 30, H);
        cx.lineTo(x - 28, y + 40);
        cx.quadraticCurveTo(x, y + 24, x + 28, y + 40);
        cx.lineTo(x + 30, H);
        cx.closePath();
        cx.fill();
        cx.fillStyle = tono;
        cx.beginPath();
        cx.arc(x, y + 14, 15, 0, Math.PI * 2);
        cx.fill();
        if (azar(i * 5 + semilla + 3) < 0.25) {
          cx.strokeStyle = colorRemera;
          cx.lineWidth = 9;
          cx.lineCap = 'round';
          cx.beginPath();
          cx.moveTo(x + 22, y + 44);
          cx.lineTo(x + 30, y - 6);
          cx.stroke();
        }
      }
    });
  }
  // el ventanal: marcos oscuros, el cielo claro y montanas
  function texVentanal() {
    return texLarga(1024, 220, function (cx, W, H) {
      cx.fillStyle = '#F3E9C9';
      cx.fillRect(0, 0, W, H);
      cx.fillStyle = '#B9C4BA';
      cx.beginPath();
      cx.moveTo(0, H);
      for (var x = 0; x <= W; x += 32) cx.lineTo(x, H * (0.55 + 0.18 * Math.sin(x * 0.011) + 0.08 * Math.sin(x * 0.037 + 1)));
      cx.lineTo(W, H);
      cx.closePath();
      cx.fill();
      cx.fillStyle = '#93A39A';
      cx.beginPath();
      cx.moveTo(0, H);
      for (var x2 = 0; x2 <= W; x2 += 32) cx.lineTo(x2, H * (0.74 + 0.1 * Math.sin(x2 * 0.019 + 2)));
      cx.lineTo(W, H);
      cx.closePath();
      cx.fill();
      cx.fillStyle = '#1B2232';
      for (var k = 0; k <= 8; k++) cx.fillRect(k * W / 8 - 6, 0, 12, H);
      cx.fillRect(0, 0, W, 14);
      cx.fillRect(0, H - 14, W, 14);
      cx.fillRect(0, H * 0.45, W, 8);
    });
  }
  // la ciudad al atardecer (el fondo del pasillo): bandas planas de cielo, edificios en sombra y ventanas encendidas
  function texCiudad() {
    var THREE = global.THREE,
      t = texturaCanvas(2048, 512, function (cx, W, H) {
        ['#1C1A2B', '#2F2340', '#5A2F45', '#9A4A3E', '#E07A3C', '#F3B04A'].forEach(function (c, i) {
          cx.fillStyle = c;
          cx.fillRect(0, i * H * 0.1, W, H * 0.1 + 1);
        });
        cx.fillStyle = '#F3B04A';
        cx.fillRect(0, H * 0.6, W, H * 0.4);
        for (var capa = 0; capa < 2; capa++) {
          var x = 0;
          while (x < W) {
            var w = 50 + 90 * azar(x * 0.13 + capa * 7),
              h = (capa ? 120 : 190) + (capa ? 120 : 160) * azar(x * 0.7 + capa);
            cx.fillStyle = capa ? '#14110F' : '#3A2A35';
            cx.fillRect(x, H - h, w - 6, h);
            if (capa) {
              cx.fillStyle = '#FFD400';
              for (var yy = H - h + 14; yy < H - 10; yy += 18) for (var xx = x + 8; xx < x + w - 14; xx += 14) if (azar(xx * 0.31 + yy) < 0.35) cx.fillRect(xx, yy, 6, 8);
            }
            x += w;
          }
        }
      });
    t.repeat.set(3, 1);
    t.wrapT = THREE.ClampToEdgeWrapping;
    return t;
  }
  function crearArena(piso) {
    var THREE = global.THREE,
      m = MOTOR.mat,
      g = new THREE.Group(),
      mov = new THREE.Group();
    g.add(mov);
    var c = ARENA_PISOS[piso] || ARENA_PISOS.cesped,
      pasillo = piso === 'pasillo',
      lados = [[], []];
    var basica = function (tex, extra) {
      return new THREE.MeshBasicMaterial(Object.assign({
        map: tex
      }, extra || {}));
    };
    var matPista = basica(texPistaHyrox(c, pasillo));
    var muro = tonoEsc(c.muro, c.muro === 0x1B1714 ? INK : 0x0E1118);
    var fuera = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), plana(pasillo ? 0x1E1B18 : 0x23262E));
    fuera.rotation.x = -Math.PI / 2;
    fuera.position.y = -0.006;
    g.add(fuera);
    if (pasillo) {
      var cielo = new THREE.Mesh(new THREE.CylinderGeometry(38, 38, 34, 48, 1, true), basica(texCiudad(), {
        side: THREE.BackSide
      }));
      cielo.position.y = 12;
      g.add(cielo);
    }
    var matValla = [basica(texValla(true)), basica(texValla(false))],
      matPeligro = basica(texPeligro());
    var matPub = [0, 1, 2].map(function (k) {
      return basica(texPublico(c, k * 37 + 5), {
        transparent: true,
        alphaTest: 0.5
      });
    });
    var matVent = basica(texVentanal()),
      luzBlanca = plana(0xFFFBEA),
      amarilla = plana(YEL);
    for (var k = -3; k <= 3; k++) {
      var z0 = k * ARENA_PER,
        seg = new THREE.Group();
      seg.position.z = z0;
      mov.add(seg);
      var pista = new THREE.Mesh(new THREE.PlaneGeometry(5, ARENA_PER), matPista);
      pista.rotation.x = -Math.PI / 2;
      pista.position.y = -0.002;
      seg.add(pista);
      [-1, 1].forEach(function (s, i) {
        var lado = new THREE.Group();
        seg.add(lado);
        lados[i].push(lado);
        if (pasillo) {
          // el murete con chevrones y las columnas de luz (cada 3 m) con un portico cada 6 m
          var mur = caja(0.14, 0.5, ARENA_PER, muro, 0.012);
          mur.position.set(s * 2.5, 0.25, 0);
          lado.add(mur);
          var cara = new THREE.Mesh(new THREE.PlaneGeometry(ARENA_PER, 0.4), matValla[i]);
          cara.rotation.y = -s * Math.PI / 2;
          cara.position.set(s * 2.42, 0.26, 0);
          lado.add(cara);
          for (var q = 0; q < 4; q++) {
            var col = caja(0.16, 3.1, 0.16, amarilla, 0.014);
            col.position.set(s * 2.2, 1.55, -ARENA_PER / 2 + 1.5 + q * 3);
            lado.add(col);
            if (q % 2 === 0 && s > 0) {
              var viga = caja(4.56, 0.16, 0.16, amarilla, 0.014);
              viga.position.set(0, 3.1, -ARENA_PER / 2 + 1.5 + q * 3);
              seg.add(viga);
            }
          }
          return;
        }
        // la valla (con su cara de chevrones hacia la pista)
        var valla = caja(0.1, 0.92, ARENA_PER, muro, 0.012);
        valla.position.set(s * 2.8, 0.46, 0);
        lado.add(valla);
        var cv = new THREE.Mesh(new THREE.PlaneGeometry(ARENA_PER, 0.84), matValla[i]);
        cv.rotation.y = -s * Math.PI / 2;
        cv.position.set(s * 2.744, 0.46, 0);
        lado.add(cv);
        // el frente de la grada con la franja de peligro arriba
        var frente = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.1, ARENA_PER), muro);
        frente.position.set(s * 3.45, 1.05, 0);
        lado.add(frente);
        var franja = new THREE.Mesh(new THREE.PlaneGeometry(ARENA_PER, 0.36), matPeligro);
        franja.rotation.y = -s * Math.PI / 2;
        franja.position.set(s * 3.295, 1.9, 0);
        lado.add(franja);
        // las gradas: escalones con su fila de publico
        for (var f = 0; f < 5; f++) {
          var yT = 2.1 + f * 0.6,
            xT = s * (3.9 + f * 0.95);
          var esc = new THREE.Mesh(new THREE.BoxGeometry(0.95, yT, ARENA_PER), muro);
          esc.position.set(xT, yT / 2, 0);
          lado.add(esc);
          var pub = new THREE.Mesh(new THREE.PlaneGeometry(ARENA_PER, 1.0), matPub[f % 3]);
          pub.rotation.y = -s * Math.PI / 2;
          pub.position.set(xT - s * 0.2, yT + 0.5, 0);
          lado.add(pub);
        }
        // el muro de atras con el ventanal y las luces de arriba
        var atras = new THREE.Mesh(new THREE.BoxGeometry(0.3, 10, ARENA_PER), muro);
        atras.position.set(s * 8.75, 5, 0);
        lado.add(atras);
        var vent = new THREE.Mesh(new THREE.PlaneGeometry(ARENA_PER, 2.6), matVent);
        vent.rotation.y = -s * Math.PI / 2;
        vent.position.set(s * 8.59, 6.6, 0);
        lado.add(vent);
        for (var L = 0; L < 4; L++) {
          var foco = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.22), luzBlanca);
          foco.rotation.y = -s * Math.PI / 2;
          foco.position.set(s * 8.58, 8.6, -4.5 + L * 3);
          lado.add(foco);
        }
      });
      if (!pasillo) {
        // las cerchas del techo con sus luces
        [-1, 1].forEach(function (s) {
          var viga = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.3, ARENA_PER), plana(0x2E3240));
          viga.position.set(s * 2.2, 8.2, 0);
          seg.add(viga);
          for (var L2 = 0; L2 < 4; L2++) {
            var tubo = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 2.0), luzBlanca);
            tubo.position.set(s * 2.2, 8.02, -4.5 + L2 * 3);
            seg.add(tubo);
          }
        });
        for (var cz = 0; cz < 4; cz++) {
          var tr = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.14, 0.14), plana(0x2E3240));
          tr.position.set(0, 8.4, -ARENA_PER / 2 + cz * 3);
          seg.add(tr);
        }
      }
    }
    var luz = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.8), new THREE.MeshBasicMaterial({
      map: texturaLuz('rgba(255,236,190,', pasillo ? 0.45 : 0.6),
      transparent: true,
      depthWrite: false
    }));
    luz.rotation.x = -Math.PI / 2;
    luz.position.y = 0.0005;
    g.add(luz);
    MOTOR.escena.add(g);
    return {
      g: g,
      paneles: [],
      carteles: [],
      luz: luz,
      fondo: pasillo ? 0x1C1A2B : 0x141823,
      mov: mov,
      lados: lados
    };
  }
  function escenario(vt) {
    var M = MOTOR,
      e = vt.escenario;
    M.escs = M.escs || {};
    var apagar = function () {
      Object.keys(M.escs).forEach(function (k) {
        M.escs[k].g.visible = false;
      });
    };
    if (!e) {
      apagar();
      M.R.setClearColor(0xffffff, 1);
      return;
    }
    var tipo = typeof e === 'string' ? e : e.tipo || 'gym',
      noche = !!(e && e.noche);
    var aband = !!(e && e.abandonado),
      rojo = !!(e && e.rojo),
      key = tipo + (noche ? '-noche' : '') + (aband ? '-abandonado' : '') + (rojo ? '-rojo' : '');
    var piso = tipo === 'arena' ? e.piso || 'cesped' : null;
    if (piso) key = 'arena-' + piso;
    if (!M.escs[key]) M.escs[key] = piso ? crearArena(piso) : crearEscenario(tipo, noche, aband, rojo);
    apagar();
    var E = M.escs[key];
    E.g.visible = true;
    M.R.setClearColor(E.fondo, 1);
    E.carteles.forEach(function (c) {
      c.refrescar();
    });
    // lo que queda del lado de la camara se esconde (la camara puede quedar "afuera" de la sala)
    var cam = M.camara.position,
      d = v(cam.x, 0, cam.z);
    if (d.length() > 1e-3) d.normalize();
    E.paneles.forEach(function (p) {
      p.g.visible = p.lejos ? p.dir.dot(d) < 0.6 : p.dir.dot(d) < 0.3;
    });
    if (E.lados) {
      // la arena: la valla y la grada del lado de la camara se esconden si la camara queda afuera de la pista
      E.lados.forEach(function (ls, i) {
        var s = i ? 1 : -1,
          ver = cam.x * s < 2.45;
        ls.forEach(function (l) {
          l.visible = ver;
        });
      });
      var av = e && e.avance || 0;
      E.mov.position.z = -((av % ARENA_PER + ARENA_PER) % ARENA_PER);
    }
    // el charco de luz sigue a Tor
    var c = e && e.luz || [0, 0];
    E.luz.position.x = c[0];
    E.luz.position.z = c[1];
    if (E.mar) E.mar.offset.set((vt.T || 0) * 0.012, (vt.T || 0) * 0.02); // el mar se mueve
  }

  /* ---------------- armar la escena de un cuadro ---------------- */
  function figurasDe(vt) {
    if (vt.figuras) return vt.figuras;
    var legado = vt.pose && (vt.pose.bisagra != null || vt.pose.remo != null || vt.pose.balanceo != null);
    return [{
      quien: 'tor',
      pose: vt.pose,
      musc: vt.musc,
      cara: vt.cara,
      ropa: vt.ropa,
      pesas: vt.pesas == null ? legado ? 'neutro' : null : vt.pesas,
      fantasmas: vt.fantasmas,
      legado: legado,
      T: vt.T
    }];
  }
  function posar(vt) {
    var M = MOTOR,
      usadas = {},
      Js = [];
    CLASES.forEach(function (q) {
      usadas[q] = 0;
    });
    var lista = figurasDe(vt);
    lista.forEach(function (f) {
      var q = clase(f.quien);
      var arr = M.figuras[q];
      if (!arr[usadas[q]]) arr[usadas[q]] = crearFigura(q);
      var fig = arr[usadas[q]++];
      if (f.T == null) f.T = vt.T;
      Js.push(posarFigura(fig, f, f.legado));
    });
    CLASES.forEach(function (q) {
      M.figuras[q].forEach(function (fig, i) {
        if (i >= usadas[q]) fig.raiz.visible = false;
      });
    });
    Object.keys(M.objetos).forEach(function (k) {
      M.objetos[k].usado = false;
    });
    (vt.objetos || []).forEach(function (o, i) {
      objeto(o, i);
    });
    Object.keys(M.objetos).forEach(function (k) {
      if (!M.objetos[k].usado) M.objetos[k].g.visible = false;
    });
    return Js;
  }
  function ponerCamara(c) {
    var cam = MOTOR.camara,
      az = (c.az || 0) * RAD,
      el = (c.el || 0) * RAD,
      dist = c.dist || 5;
    var obj = v(c.dx || 0, c.y == null ? 0.95 : c.y, c.dz == null ? -0.05 : c.dz);
    cam.fov = c.fov || 30;
    cam.updateProjectionMatrix();
    cam.position.set(obj.x + dist * Math.sin(az) * Math.cos(el), obj.y + dist * Math.sin(el), obj.z + dist * Math.cos(az) * Math.cos(el));
    cam.up.set(0, 1, 0);
    cam.lookAt(obj);
    MOTOR.foco = dist;
    if (c.giro) cam.rotateZ(c.giro * RAD);
    cam.updateMatrixWorld();
  }

  /* ---------------- encuadre: el avatar siempre entero dentro del cuadro ----------------
     puntosVista da los puntos del cuerpo (con su radio) de las figuras visibles;
     cajaEnPantalla los proyecta con una camara (sin tocar la de three.js);
     encuadrar aleja la camara y corre el punto que mira hasta que todo entra en zona. */
  function puntosCuerpo(J, f) {
    var P = [],
      add = function (p, r) {
        P.push({
          p: p,
          r: r
        });
      };
    if (J.hd) {
      add(J.cabeza.clone().add(J.hd.clone().multiplyScalar(0.17)), 0.03);
      add(J.cabeza.clone().sub(J.hd.clone().multiplyScalar(0.16)), 0.03);
      add(J.cabeza.clone().add(J.hX.clone().multiplyScalar(0.16)), 0.03);
      add(J.cabeza.clone().sub(J.hX.clone().multiplyScalar(0.16)), 0.03);
      add(J.cabeza.clone().add(J.hf.clone().multiplyScalar(0.16)), 0.03);
      add(J.cabeza.clone().sub(J.hf.clone().multiplyScalar(0.16)), 0.03);
    }
    ['I', 'D'].forEach(function (L) {
      add(J['hombro' + L], 0.13);
      add(J['codo' + L], 0.1);
      add(J['mano' + L], f.pesas ? 0.21 : 0.1);
      add(J['caderaJ' + L], 0.18);
      add(J['rodilla' + L], 0.11);
      add(J['tobillo' + L], 0.1);
      var g = (J.giro || 0) * RAD,
        pa = (J['pieAng' + L] || 0) * RAD;
      var fw = v(Math.sin(g) * Math.cos(pa), -Math.sin(pa), Math.cos(g) * Math.cos(pa));
      add(J['tobillo' + L].clone().add(fw.clone().multiplyScalar(0.25)).add(v(0, -0.05, 0)), 0.06);
      add(J['tobillo' + L].clone().sub(fw.clone().multiplyScalar(0.12)).add(v(0, -0.05, 0)), 0.06);
    });
    add(J.cadera, 0.29);
    add(J.cuello, 0.3);
    if (f.quien === 'novia' && J.hf) add(J.cabeza.clone().sub(J.hf.clone().multiplyScalar(0.22)).add(v(0, -0.3, 0)), 0.08);
    return P;
  }
  function puntosVista(vt) {
    var lista = figurasDe(vt),
      P = [];
    lista.forEach(function (f) {
      if (f.oculto || f.encuadre === false) return;
      var legado = f.legado;
      var J = esqueleto(Object.assign({
        _pesas: !!f.pesas
      }, f.pose || {}), f.quien === 'novia' ? 'novia' : 'tor');
      P = P.concat(puntosCuerpo(J, Object.assign({
        pesas: f.pesas || legado
      }, f)));
    });
    // puntos que tambien tienen que entrar (una guia dibujada encima, el tope de una repeticion)
    if (P.length) (vt.encuadreExtra || []).forEach(function (q) {
      P.push({
        p: v(q[0], q[1], q[2]),
        r: q[3] || 0.06
      });
    });
    // las barras que lleva el avatar: sus discos tambien entran en cuadro
    if (P.length) (vt.objetos || []).forEach(function (o) {
      if (o.tipo !== 'barra' && o.tipo !== 'ez' || o.encuadre === false || !o.c) return;
      var c = vec(o.c),
        e = vec(o.eje, v(1, 0, 0)).normalize(),
        L = o.tipo === 'barra' ? 0.78 : 0.53,
        r = o.tipo === 'barra' ? o.discos === 0 ? 0.05 : 0.235 : 0.14;
      P.push({
        p: c.clone().add(e.clone().multiplyScalar(L)),
        r: r
      });
      P.push({
        p: c.clone().sub(e.clone().multiplyScalar(L)),
        r: r
      });
    });
    return P;
  }
  function baseCamara(c) {
    var az = (c.az || 0) * RAD,
      el = (c.el || 0) * RAD,
      dist = c.dist || 5;
    var obj = v(c.dx || 0, c.y == null ? 0.95 : c.y, c.dz == null ? -0.05 : c.dz);
    var pos = v(obj.x + dist * Math.sin(az) * Math.cos(el), obj.y + dist * Math.sin(el), obj.z + dist * Math.cos(az) * Math.cos(el));
    var fw = obj.clone().sub(pos).normalize(),
      r = fw.clone().cross(v(0, 1, 0)).normalize(),
      u = r.clone().cross(fw).normalize();
    if (c.giro) {
      var q = new global.THREE.Quaternion().setFromAxisAngle(fw, -c.giro * RAD);
      r.applyQuaternion(q);
      u.applyQuaternion(q);
    }
    return {
      pos: pos,
      fw: fw,
      r: r,
      u: u,
      obj: obj,
      fpx: ALTO / 2 / Math.tan((c.fov || 30) * RAD / 2)
    };
  }
  function cajaEnPantalla(P, c) {
    var b = baseCamara(c),
      x0 = 1e9,
      y0 = 1e9,
      x1 = -1e9,
      y1 = -1e9;
    P.forEach(function (q) {
      var d = q.p.clone().sub(b.pos),
        z = Math.max(0.05, d.dot(b.fw));
      var sx = ANCHO / 2 + d.dot(b.r) / z * b.fpx,
        sy = ALTO / 2 - d.dot(b.u) / z * b.fpx,
        rr = q.r / z * b.fpx + 6;
      x0 = Math.min(x0, sx - rr);
      x1 = Math.max(x1, sx + rr);
      y0 = Math.min(y0, sy - rr);
      y1 = Math.max(y1, sy + rr);
    });
    return {
      x0: x0,
      y0: y0,
      x1: x1,
      y1: y1
    };
  }
  function encuadrar(vt, zona, cam0, P) {
    P = P || puntosVista(vt);
    var c = Object.assign({}, cam0);
    if (!P.length) return c;
    for (var it = 0; it < 10; it++) {
      var bb = cajaEnPantalla(P, c);
      var zw = zona[2] - zona[0],
        zh = zona[3] - zona[1];
      var sc = Math.max((bb.x1 - bb.x0) / zw, (bb.y1 - bb.y0) / zh);
      if (sc > 1.002) {
        c.dist = (c.dist || 5) * Math.min(3, sc * 1.015);
        continue;
      }
      var mx = 0,
        my = 0;
      if (bb.x0 < zona[0]) mx = zona[0] - bb.x0;else if (bb.x1 > zona[2]) mx = zona[2] - bb.x1;
      if (bb.y0 < zona[1]) my = zona[1] - bb.y0;else if (bb.y1 > zona[3]) my = zona[3] - bb.y1;
      if (Math.abs(mx) < 0.5 && Math.abs(my) < 0.5) break;
      var b = baseCamara(c),
        wpp = 2 * b.pos.distanceTo(b.obj) * Math.tan((c.fov || 30) * RAD / 2) / ALTO;
      var o2 = b.obj.clone().sub(b.r.clone().multiplyScalar(mx * wpp * 1.02)).add(b.u.clone().multiplyScalar(my * wpp * 1.02));
      c.dx = o2.x;
      c.y = o2.y;
      c.dz = o2.z;
    }
    return c;
  }

  /* ---------------- API ---------------- */
  function vista(o) {
    return o;
  }
  function preparar(vt) {
    motor();
    var Js = posar(vt);
    ponerCamara(vt.camara || {});
    escenario(vt);
    return Js;
  }
  // alfa < 1: el cuadro se mezcla con lo que ya habia en el lienzo (las muestras del desenfoque de movimiento)
  function dibujar(canvas, vt, alfa) {
    var M = motor(),
      Js = preparar(vt);
    if (M.post && vt.post !== false && !(global.TOR3D_POST || {}).apagado) {
      // el desenfoque empieza detras de la figura mas lejana que la camara sigue (todo Tor queda nitido);
      // mas desenfoque en los primeros planos; sin escenario, ni desenfoque ni vineta
      var conEsc = !!vt.escenario,
        fo = M.foco || 5,
        lejos = 0,
        cp = M.camara.position,
        op = global.TOR3D_POST || {};
      figurasDe(vt).forEach(function (f, i) {
        if (f.oculto || f.encuadre === false || !Js[i]) return;
        ['cabeza', 'cadera', 'manoI', 'manoD', 'codoI', 'codoD', 'tobilloI', 'tobilloD', 'rodillaI', 'rodillaD'].forEach(function (k) {
          if (Js[i][k]) lejos = Math.max(lejos, Js[i][k].distanceTo(cp));
        });
      });
      var dof = conEsc ? Math.min(Math.max((9 - fo) / 5, 0.45), 1) : 0;
      M.post.render(M.escena, M.camara, {
        foco: (lejos || fo) + 0.45,
        dof: op.dof == null ? dof : op.dof,
        bloom: op.bloom,
        vineta: op.vineta == null ? conEsc ? 0.24 : 0 : op.vineta
      });
    } else M.R.render(M.escena, M.camara);
    var cx = canvas.getContext('2d');
    cx.imageSmoothingEnabled = true;
    cx.imageSmoothingQuality = 'high';
    if (alfa == null || alfa >= 1) {
      cx.clearRect(0, 0, ANCHO, ALTO);
      cx.drawImage(M.R.domElement, 0, 0, ANCHO, ALTO);
    } else {
      cx.globalAlpha = alfa;
      cx.drawImage(M.R.domElement, 0, 0, ANCHO, ALTO);
      cx.globalAlpha = 1;
    }
  }

  /* ---------------- desenfoque de movimiento (window.TOR3D_MB, lo enciende grabar.js --fluido) ----------------
     Como todo es funcion de T, cada cuadro puede ser el promedio de varios instantes dentro del obturador
     (media vuelta: medio cuadro), como una camara de verdad: lo que se mueve rapido deja estela y lo quieto
     queda igual. La muestra k se pone encima con opacidad 1/(k+1) (la media exacta). Las muestras van
     segun cuanto se mueve la imagen en ese medio cuadro (el cuerpo y puntos fijos del mundo, por la camara):
     una por cada ~2,5 px de recorrido, hasta 8; quieto, una sola (sin costo). Nunca cruzan un corte
     (props.limite). Lo 2D (rotulos, subtitulos, tarjetas) va encima y queda nitido. */
  var PUNTOS_MB = ['cabeza', 'cadera', 'manoI', 'manoD', 'codoI', 'codoD', 'tobilloI', 'tobilloD', 'rodillaI', 'rodillaD'];
  var FIJOS_MB = [[0, 0, 0], [0, 2.5, 0], [3, 0, 3], [-3, 0, 3], [3, 3, -3], [-3, 3, -3], [0, 1, -6], [6, 2, 0], [-6, 2, 0]];
  function puntosPantalla(vt) {
    var Js = preparar(vt),
      P = [];
    Js.forEach(function (J, i) {
      var f = figurasDe(vt)[i] || {};
      if (!J || f.oculto) return;
      PUNTOS_MB.forEach(function (k) {
        if (J[k]) P.push(J[k].clone());
      });
    });
    FIJOS_MB.forEach(function (q) {
      P.push(v(q[0], q[1], q[2]));
    });
    (vt.mbExtra || []).forEach(function (q) {
      P.push(v(q[0], q[1], q[2]));
    });
    return P.map(function (p) {
      var q = p.project(MOTOR.camara);
      return q.z < 1 && Math.abs(q.x) < 1.3 && Math.abs(q.y) < 1.3 ? [(q.x + 1) / 2 * ANCHO, (1 - q.y) / 2 * ALTO] : null;
    });
  }
  function muestrasMB(props) {
    var mb = global.TOR3D_MB;
    if (!mb || !props.vistaEn || props.T == null) return null;
    var fps = mb.fps || 60,
      ob = (mb.obturador == null ? 0.5 : mb.obturador) / fps,
      lim = props.limite || [-1e9, 1e9];
    var Ta = Math.max(lim[0], props.T - ob / 2),
      Tb = Math.min(lim[1] - 1e-4, props.T + ob / 2);
    if (Tb - Ta < 1e-4) return null;
    var pa = puntosPantalla(props.vistaEn(Ta)),
      pb = puntosPantalla(props.vistaEn(Tb)),
      d = 0;
    for (var i = 0; i < Math.min(pa.length, pb.length); i++) {
      if (pa[i] && pb[i]) d = Math.max(d, Math.hypot(pa[i][0] - pb[i][0], pa[i][1] - pb[i][1]));
    }
    var n = Math.min(mb.max || 8, Math.max(1, Math.ceil(d / (mb.px || 2.5))));
    if (n < 2) return null;
    var ts = [];
    for (var k = 0; k < n; k++) ts.push(Ta + (Tb - Ta) * (k + 0.5) / n);
    return ts;
  }
  // punto del cuerpo (o [x,y,z]) a coordenadas del lienzo; i = la figura
  function proyectar(vt, que, i) {
    var Js = preparar(vt),
      THREE = global.THREE,
      P,
      J = Js[i || 0];
    var lista = figurasDe(vt),
      f = lista[i || 0] || {};
    var fig = MOTOR.figuras[clase(f.quien)][function () {
      var n = 0;
      for (var k = 0; k < (i || 0); k++) if (clase(lista[k].quien) === clase(f.quien)) n++;
      return n;
    }()];
    if (Array.isArray(que)) P = v(que[0], que[1], que[2]);else if (que && que.isVector3) P = que.clone();else if (que === 'dorsalI' || que === 'dorsalD' || que === 'romboides' || typeof que === 'string' && que.indexOf('m:') === 0) {
      var nombre = que === 'romboides' ? 'romboides' : que.indexOf('m:') === 0 ? que.split(':')[1] : 'dorsal';
      var cual = que === 'dorsalI' ? 0 : que === 'dorsalD' ? 1 : que.split(':')[2] != null ? +que.split(':')[2] : -1;
      var objs = fig.mus[nombre].objs;
      fig.raiz.updateMatrixWorld(true);
      P = v(0, 0, 0);
      if (cual >= 0) objs[cual].getWorldPosition(P);else {
        objs.forEach(function (o) {
          P.add(o.getWorldPosition(v(0, 0, 0)));
        });
        P.multiplyScalar(1 / objs.length);
      }
    } else P = J[que].clone();
    P.project(MOTOR.camara);
    return [(P.x + 1) / 2 * ANCHO, (1 - P.y) / 2 * ALTO];
  }
  function Lienzo(props) {
    var ref = React.useRef(null);
    // props.vistaEn(T) + props.T (+ props.limite [t0, t1], la toma): con TOR3D_MB, el desenfoque de movimiento
    React.useLayoutEffect(function () {
      if (!ref.current || !global.THREE) return;
      var ts = muestrasMB(props);
      if (!ts) {
        dibujar(ref.current, props.vista);
        return;
      }
      ts.forEach(function (t, k) {
        dibujar(ref.current, props.vistaEn(t), 1 / (k + 1));
      });
      if (global.TOR3D_MB.registro) global.TOR3D_MB.registro.push(ts.length);
      preparar(props.vista); // la escena queda en T (proyectar la usa)
    });
    return /*#__PURE__*/React.createElement("canvas", {
      ref: ref,
      width: ANCHO,
      height: ALTO,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: ANCHO,
        height: ALTO
      }
    });
  }
  // camara por tomas, como V.Camara: [[fraccion, {az, el, dist, y, ...}], ...]; dos tomas casi pegadas = corte
  function tomaEn(tomas, t) {
    var Easing = global.Easing;
    if (t <= tomas[0][0]) return tomas[0][1];
    for (var i = 0; i < tomas.length - 1; i++) {
      var a = tomas[i],
        b = tomas[i + 1];
      if (t >= a[0] && t <= b[0]) {
        var k = b[0] - a[0] < 0.005 ? 1 : Easing.easeInOutSine((t - a[0]) / (b[0] - a[0]));
        var r = {};
        ['az', 'el', 'dist', 'y', 'dx', 'dz', 'fov', 'giro'].forEach(function (c) {
          var va = a[1][c],
            vb = b[1][c];
          if (va == null && vb == null) return;
          if (va == null) va = vb;
          if (vb == null) vb = va;
          r[c] = lerp(va, vb, k);
        });
        return r;
      }
    }
    return tomas[tomas.length - 1][1];
  }
  global.TOR3D = {
    Lienzo: Lienzo,
    vista: vista,
    proyectar: proyectar,
    lookVivo: lookVivo,
    tomaEn: tomaEn,
    esqueleto: esqueleto,
    encuadrar: encuadrar,
    puntosVista: puntosVista,
    cajaEnPantalla: cajaEnPantalla,
    bici: bici,
    correr: correr,
    zombi: zombi,
    CINTA_SUELO: CINTA_SUELO,
    v: v,
    lerpV: function (a, b, k) {
      return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
    }
  };
})(window);
