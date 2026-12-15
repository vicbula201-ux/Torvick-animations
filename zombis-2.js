/* GENERADO por compilar.js desde zombis-2.jsx — no editar a mano. */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* ============================================================
   APOCALIPSIS FIT · Capitulo 2: LEVANTA (la fuerza y la comida)
   Version 3 (diciembre de 2026, con las notas de Edgar). El capitulo 1 llego a los
   50 likes, asi que este arranca donde termino: en la calle, Tor arriba del muro sube
   a Passa de la mano ("¡llegamos a los cincuenta likes!") y saltan al otro lado.
   Corte al supermercado abandonado (plano secuencia): Passa levanta una estanteria con
   la espalda redonda y la tumba encima de dos zombis; Tor lo corrige y Passa explica
   la bisagra de cadera mientras Tor la hace bien con un bidon, que despues lanza contra
   otro zombi. Passa le tira un pollo asado ("consume proteina para que no pierdas
   musculo") que de pasada tumba a un zombi; Tor lo atrapa y cuenta el estudio de
   Longland. Llega la horda: trepan una estanteria (el agarre y el estudio de Leong) y
   desde arriba hablan de los carbohidratos y las grasas (Tor manda a sus videos). Corte:
   escapando por detras, un bloque del techo atrapa a Tor de la cintura para abajo;
   Passa se coloca con la misma bisagra que enseño y, justo cuando empieza a empujar,
   la imagen se congela: si el video pasa de 60 likes, Passa salva a Tor.
   Evidencia:
   - Leong DP, Teo KK, Rangarajan S y col. Prognostic value of grip strength: findings from
     the Prospective Urban Rural Epidemiology (PURE) study. Lancet. 2015;386(9990):266-273
     (139 691 personas de 17 paises; cada 5 kg menos de agarre, 16 % mas riesgo de muerte por
     cualquier causa; es una asociacion, no prueba que el agarre sea la causa).
   - Longland TM, Oikawa SY, Mitchell CJ, Devries MC, Phillips SM. Higher compared with lower
     dietary protein during an energy deficit combined with intense exercise promotes greater
     lean mass gain and fat mass loss. Am J Clin Nutr. 2016;103(3):738-746 (40 hombres jovenes,
     4 semanas comiendo un 40 % menos y entrenando fuerte 6 dias por semana: con 2,4 g/kg,
     +1,2 kg de masa magra y -4,8 kg de grasa; con 1,2 g/kg, +0,1 kg y -3,5 kg).
   - Energia por gramo: grasa 9 kcal, carbohidratos 4 kcal (factores de Atwater, los de las
     etiquetas nutricionales).
   - La bisagra de cadera (cadera atras, espalda neutra, la carga pegada al cuerpo y el empuje
     de piernas) es la tecnica de levantar del piso de las guias de manejo manual de cargas.
   La voz: borrador con las voces clonadas (voz.py --voces passa=...); se publica con las voces
   reales de Victor y Edgar (sincronizar.py --solo y dialogo.py, como tor-passa.jsx).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var M = global.M,
    V = global.V,
    E3 = global.E3,
    PS = global.PS,
    P = global.P,
    N = global.N,
    B = global.B,
    A = global.REELS.ayudas,
    ZB = global.ZB,
    TOR3D = global.TOR3D;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var ID = 'zombis-2';
  var ESCENAS = [{
    nombre: 'Los 50 likes',
    habla: 'tor',
    dur: 3.4,
    vo: '¡Llegamos a los cincuenta likes! ¡Dame la mano, Passa!'
  }, {
    nombre: 'A buscar comida',
    habla: 'passa',
    dur: 3.4,
    vo: '¡Gracias, mi gente! Ahora sí, a buscar comida.'
  }, {
    nombre: 'Peso muerto',
    habla: 'passa',
    dur: 3.0,
    vo: '¿Para qué sirve el peso muerto? ¡Para esto!'
  }, {
    nombre: 'Espalda redonda',
    habla: 'tor',
    dur: 3.2,
    vo: '¡Con la espalda redonda no, Passa! Así te la partes.'
  }, {
    nombre: 'La bisagra',
    habla: 'passa',
    dur: 6.6,
    vo: 'Ya sé, mi hijo, fue la emoción. Cadera atrás, espalda neutra, la carga pegada al cuerpo y empujas con las piernas.'
  }, {
    nombre: 'Lanzar',
    habla: 'tor',
    dur: 2.6,
    vo: 'Y la fuerza también sirve para lanzar.'
  }, {
    nombre: 'El pollo',
    habla: 'passa',
    dur: 3.8,
    vo: '¡Tor, toma! Consume proteína para que no pierdas músculo.'
  }, {
    nombre: 'El doble',
    habla: 'tor',
    dur: 6.4,
    vo: 'Y comiendo poco y entrenando, los que comieron el doble de proteína hasta ganaron músculo y perdieron más grasa.'
  }, {
    nombre: 'Vienen más',
    habla: 'tor',
    dur: 1.8,
    vo: '¡Vienen más! ¡Arriba!'
  }, {
    nombre: 'El agarre',
    habla: 'passa',
    dur: 5.8,
    vo: 'Aquí manda el agarre, Torvick. Se entrena con peso muerto, dominadas y caminando con peso en las manos.'
  }, {
    nombre: 'El estudio',
    habla: 'tor',
    dur: 5.2,
    vo: 'Y no solo aquí: cada cinco kilos menos de agarre, dieciséis por ciento más riesgo de morir.'
  }, {
    nombre: 'La energía',
    habla: 'passa',
    dur: 6.6,
    vo: "Y pa' la energía, arroz y avena: la gasolina. Y el maní: grasa, la reserva. Más del doble de energía por gramo."
  }, {
    nombre: 'Mi perfil',
    habla: 'tor',
    dur: 4.2,
    vo: 'Eso lo expliqué en mis videos de grasas y de carbohidratos. Están en mi perfil.'
  }, {
    nombre: 'El techo',
    habla: 'tor',
    dur: 2.0,
    antes: 1.4,
    vo: '¡Passa! ¡No me puedo mover!'
  }, {
    nombre: 'Lo que enseñé',
    habla: 'passa',
    dur: 6.6,
    vo: 'Tranquilo, mi hijo. Lo que les enseñé: cadera atrás, espalda neutra, pegado al cuerpo... y empujo con las piernas.'
  }, {
    nombre: 'Tú decides',
    habla: 'passa',
    dur: 4.6,
    vo: 'Si crees que el Passa puede salvar a Tor, dale like. Sesenta likes y lo levanto.'
  }, {
    nombre: 'Por favor',
    habla: 'tor',
    dur: 1.8,
    vo: '¡Dale like, por favor!'
  }];
  function habla(b, T, quien) {
    for (var i = 0; i < ESCENAS.length; i++) if (ESCENAS[i].habla === quien && b.entre(T, [i, 0], [i, 1])) return b.k(T, [i, 0.03], [i, 0.28], Easing.easeInOutSine) * (1 - b.k(T, [i, 0.8], [i, 1], Easing.easeInOutSine));
    return 0;
  }
  // el segundo en que la voz dice una palabra de la escena j (sin la voz preparada: la fraccion x)
  function pal(b, j, texto, x, cual) {
    var t = PS.palabra(ID, j, texto, cual);
    return t == null ? b.f(j, x) : t;
  }

  /* ---------------- las tomas: la calle (el muro), el super y el escombro ---------------- */
  function toma(T, b) {
    return T < b.f(2, 0) ? 0 : T < b.f(13, 0) ? 1 : 2;
  }
  // el momento en que se congela la imagen: Passa empieza a empujar el bloque
  function empuja(b) {
    return pal(b, 14, 'empujo', 0.86);
  }
  function congela(b) {
    return Math.max(empuja(b) + 0.2, Math.min(pal(b, 14, 'piernas', 0.93) + 0.32, b.f(14, 0.985)));
  }
  function lerp(a, c, k) {
    return a + (c - a) * k;
  }
  function lerp2(a, c, k) {
    return [lerp(a[0], c[0], k), lerp(a[1], c[1], k)];
  }
  function rumbo(d) {
    return Math.atan2(d[0], d[1]) * 180 / Math.PI;
  }
  function arriba(p, h) {
    ['cadera', 'pieI', 'pieD', 'manoI', 'manoD'].forEach(function (n) {
      if (p[n]) p[n] = [p[n][0], p[n][1] + h, p[n][2]];
    });
    return p;
  }
  // un punto local (la figura mira a +z) de una figura en x, z que mira hacia ang -> el mundo (igual que PS.girar)
  function mundo(l, ang, x, z) {
    var a = ang * Math.PI / 180,
      c = Math.cos(a),
      s = Math.sin(a);
    return [x + l[0] * c + l[2] * s, l[1], z - l[0] * s + l[2] * c];
  }
  function medio(a, c) {
    return [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2];
  }
  function arco(a, c, u, alto) {
    return [lerp(a[0], c[0], u), lerp(a[1], c[1], u) + alto * 4 * u * (1 - u), lerp(a[2], c[2], u)];
  }

  /* ---------------- poses (locales: la figura mira a +z) ---------------- */
  // levantar del piso: k 0 abajo .. 1 de pie; curva 1 = la espalda redonda (el error); mz: a que distancia agarra
  function levanta(k, curva, mz, my0, my1, hx) {
    var e = Easing.easeInOutSine(clamp(k, 0, 1)),
      cu = curva || 0,
      ax = hx || 0.3;
    var inc = 50 * (1 - e) + 22 * cu * (1 - 0.5 * e);
    var mano = function (s) {
      return E3.lerp3([s * ax, my0, mz], [s * ax, my1, mz - 0.06], e);
    };
    return {
      cadera: E3.lerp3([0, 0.7, -0.27], [0, 1.0, -0.02], e),
      tronco: [inc, 0, 0],
      cabeza: [-inc * 0.35 + 12 - 30 * cu, 0, 0],
      hombros: {
        sube: 0.3 * cu
      },
      pieI: [-0.16, 0.115, 0.03],
      pieD: [0.16, 0.115, 0.03],
      rodillaI: [0.15, 0, 1],
      rodillaD: [0.15, 0, 1],
      manoI: mano(-1),
      manoD: mano(1),
      codoI: [0.6, -0.4, -1],
      codoD: [0.6, -0.4, -1]
    };
  }
  var PIERNAS = {
    rodillaI: [0.1, 0, 1],
    rodillaD: [0.1, 0, 1]
  };
  function interpola(K, su) {
    var x = clamp(su, 0, 1) * (K.length - 1),
      i = Math.min(K.length - 2, Math.floor(x)),
      u = Easing.easeInOutSine(x - i);
    var p = PS.mezclar(K[i], K[i + 1], u);
    p._libre = true;
    return p;
  }
  // trepar la estanteria (alto h, el borde a d adelante): su 0 (de pie, manos arriba) .. 1 (de pie arriba)
  function trepa(su, h, d) {
    return interpola([{
      cadera: [0, 1.0, 0],
      tronco: [-4, 0, 0],
      cabeza: [-24, 0, 0],
      manoI: [-0.25, h + 0.03, d],
      manoD: [0.25, h + 0.03, d],
      pieI: [-0.15, 0.115, 0.02],
      pieD: [0.15, 0.115, 0.02],
      codoI: [0.6, 0, -0.3],
      codoD: [0.6, 0, -0.3]
    }, {
      cadera: [0, h - 0.62, d - 0.24],
      tronco: [4, 0, 0],
      cabeza: [-14, 0, 0],
      manoI: [-0.25, h + 0.03, d],
      manoD: [0.25, h + 0.03, d],
      pieI: [-0.15, h - 1.4, d - 0.12],
      pieD: [0.15, h - 1.32, d - 0.1],
      codoI: [0.6, -1, -0.2],
      codoD: [0.6, -1, -0.2]
    }, {
      cadera: [0, h + 0.3, d + 0.02],
      tronco: [72, 0, 0],
      cabeza: [-34, 0, 0],
      manoI: [-0.27, h + 0.03, d + 0.36],
      manoD: [0.27, h + 0.03, d + 0.36],
      pieI: [-0.15, h - 0.55, d - 0.12],
      pieD: [0.15, h + 0.14, d + 0.2],
      codoI: [0.6, -1, 0],
      codoD: [0.6, -1, 0]
    }, {
      cadera: [0, h + 1.0, d + 0.26],
      tronco: [0, 0, 0],
      cabeza: [0, 0, 0],
      manoI: [-0.3, h + 0.84, d + 0.3],
      manoD: [0.3, h + 0.84, d + 0.3],
      pieI: [-0.15, h + 0.115, d + 0.28],
      pieD: [0.15, h + 0.115, d + 0.28],
      codoI: [0.6, -1, 0],
      codoD: [0.6, -1, 0]
    }].map(function (q) {
      return Object.assign(q, PIERNAS);
    }), su);
  }
  // subir el muro de la calle (alto h, mas bajo: se trepa sin colgarse), con la cara del muro a d adelante
  function subeMuro(su, h, d) {
    return interpola([{
      cadera: [0, 1.0, 0],
      tronco: [-6, 0, 0],
      cabeza: [-22, 0, 0],
      manoI: [-0.25, h + 0.03, d],
      manoD: [0.25, h + 0.03, d],
      pieI: [-0.15, 0.115, 0.02],
      pieD: [0.15, 0.115, 0.02],
      codoI: [0.6, 0, -0.3],
      codoD: [0.6, 0, -0.3]
    }, {
      cadera: [0, 1.28, d - 0.22],
      tronco: [14, 0, 0],
      cabeza: [-20, 0, 0],
      manoI: [-0.25, h + 0.03, d + 0.05],
      manoD: [0.25, h + 0.03, d + 0.05],
      pieI: [-0.15, 0.5, d - 0.28],
      pieD: [0.15, 0.66, d - 0.2],
      codoI: [0.6, -1, -0.2],
      codoD: [0.6, -1, -0.2]
    }, {
      cadera: [0, h + 0.28, d + 0.04],
      tronco: [70, 0, 0],
      cabeza: [-34, 0, 0],
      manoI: [-0.27, h + 0.03, d + 0.24],
      manoD: [0.27, h + 0.03, d + 0.24],
      pieI: [-0.15, h - 0.5, d - 0.14],
      pieD: [0.15, h + 0.13, d + 0.1],
      codoI: [0.6, -1, 0],
      codoD: [0.6, -1, 0]
    }, {
      cadera: [0, h + 1.0, d + 0.15],
      tronco: [0, 0, 0],
      cabeza: [0, 0, 0],
      manoI: [-0.33, h + 0.86, d + 0.2],
      manoD: [0.33, h + 0.86, d + 0.2],
      pieI: [-0.15, h + 0.115, d + 0.13],
      pieD: [0.15, h + 0.115, d + 0.17],
      codoI: [0.35, 0.2, -1],
      codoD: [0.35, 0.2, -1]
    }].map(function (q) {
      return Object.assign(q, PIERNAS);
    }), su);
  }
  // saltar desde arriba del muro (alto h) al piso, z1 adelante: u 0..1 (cae agachado)
  function salto(u, h, z1) {
    var e = clamp(u, 0, 1),
      ar = Math.sin(Math.PI * e);
    var cz = z1 * e,
      cy = lerp(h + 1.0, 0.72, Easing.easeInQuad(e)) + 0.42 * ar;
    var pie = function (dy) {
      return Math.max(0.115, e < 0.02 ? h + 0.115 : cy - 0.885 + dy);
    };
    return {
      cadera: [0, cy, cz],
      tronco: [10 * ar + 24 * Easing.easeInQuad(e), 0, 0],
      cabeza: [-12, 0, 0],
      pieI: [-0.17, pie(0.38 * ar), cz + 0.1 * ar],
      pieD: [0.17, pie(0.3 * ar), cz + 0.16 * ar],
      manoI: [-0.38, cy + 0.45 * ar - 0.05, cz + 0.22],
      manoD: [0.38, cy + 0.45 * ar - 0.05, cz + 0.22],
      codoI: [0.6, -0.6, -0.2],
      codoD: [0.6, -0.6, -0.2],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.1, 0, 1],
      _libre: true
    };
  }
  function depieEn(T, x, z, ang, gesto, lado, fase) {
    return PS.girar(PS.depie(T + (fase || 0), {
      x: 0,
      z: 0,
      gesto: gesto,
      lado: lado
    }), ang, x, z);
  }

  /* ============================================================ TOMA 0: EL MURO ============================================================ */
  var MURO_H = 1.3,
    MURO_D = 0.32;
  var TW = [-0.42, 0.0],
    PW = [0.38, 0.47]; // Tor arriba del muro; Passa abajo, mirando el muro (180)
  var MANO_A = [0.04, 1.9, 0.27],
    MANO_B = [0.02, 2.3, 0.06]; // donde se agarran las manos (abajo y ya tirando)
  var HORDA_M = [[-1.35, 0.85], [-0.75, 1.3], [-1.95, 1.45], [1.35, 0.85], [1.95, 1.3], [-0.2, 1.95]];
  function agarreMuro(b) {
    return pal(b, 0, 'mano', 0.72);
  }
  function tiron(T, b) {
    var tg = agarreMuro(b);
    return b.k(T, tg + 0.12, b.f(1, 0.02), Easing.easeInOutSine);
  }
  function subida(T, b) {
    return 0.62 * tiron(T, b) + 0.38 * b.k(T, [1, 0.0], [1, 0.26], Easing.easeInOutSine);
  }
  function manoMuro(T, b) {
    return E3.lerp3(MANO_A, MANO_B, tiron(T, b));
  }
  function agarrados(T, b) {
    var tg = agarreMuro(b);
    return T >= tg - 0.05 && T < b.f(1, 0.04);
  }
  function torMuro(T, b, cam, abre) {
    var g = habla(b, T, 'tor'),
      cara = PS.boca(abre),
      mira = 0.85,
      musc = null,
      t;
    var tg = agarreMuro(b);
    // agachado arriba del muro, mirando a Passa (un poco girado hacia el)
    var ag = {
      cadera: [0, 0.6, -0.06],
      tronco: [48, 0, 0],
      cabeza: [-26, 0, 0],
      pieI: [-0.2, 0.115, -0.09],
      pieD: [0.2, 0.115, 0.07],
      manoI: [-0.32, 0.5, 0.16],
      manoD: [0.26, 0.42, 0.22],
      codoI: [0.6, -0.4, -0.3],
      codoD: [0.6, -0.4, -0.3],
      rodillaI: [0.4, 0, 1],
      rodillaD: [0.4, 0, 1]
    };
    t = arriba(PS.girar(ag, 14, TW[0], TW[1]), MURO_H);
    // "¡llegamos a los cincuenta likes!": el puño arriba
    var pu = b.k(T, [0, 0.2], [0, 0.32], Easing.easeOutBack) * (1 - b.k(T, [0, 0.52], [0, 0.62]));
    if (pu > 0) {
      t.manoI = E3.lerp3(t.manoI, [TW[0] - 0.34, MURO_H + 1.75 + 0.05 * Math.sin(T * 14), TW[1] + 0.1], pu);
      t.codoI = [0.9, -0.2, 0];
      cara = PS.boca(abre, 'sonrisa');
      cara.cejas = 'alzadas';
    }
    // "¡dame la mano!": estira la mano hacia la de Passa y tira
    var es = b.k(T, tg - 0.5, tg - 0.05, Easing.easeInOutSine);
    if (es > 0 && T < b.f(1, 0.04)) {
      t.manoD = E3.lerp3(t.manoD, manoMuro(T, b), es);
      t.codoD = [0.4, -1, 0];
      mira = 0.3;
    }
    var ti = tiron(T, b);
    if (ti > 0 && ti < 1) {
      t.tronco = [t.tronco[0] - 22 * ti, t.tronco[1], 0];
      t.cadera = [t.cadera[0], t.cadera[1] + 0.08 * Math.sin(Math.PI * ti), t.cadera[2] - 0.05 * ti];
      cara.cejas = 'enojo';
      mira = 0;
      musc = {
        dorsal: true,
        biceps: true,
        brillo: 0.35
      };
    }
    // se para (escena 1) y festeja; despues se da vuelta y salta al otro lado
    var pa = b.k(T, [0, 0.98], [1, 0.22], Easing.easeInOutSine);
    if (pa > 0) {
      var ang = lerp(14, -24, pa);
      var vu = b.k(T, [1, 0.56], [1, 0.66], Easing.easeInOutSine);
      ang = lerp(ang, 180, vu);
      var dp = arriba(depieEn(T, TW[0], TW[1], ang, g, 1, 0), MURO_H);
      var fe = b.k(T, [1, 0.2], [1, 0.3], Easing.easeOutBack) * (1 - b.k(T, [1, 0.46], [1, 0.56]));
      if (fe > 0) {
        dp.manoI = E3.lerp3(dp.manoI, mundo([-0.36, 1.85 + MURO_H, 0.12], ang, TW[0], TW[1]), fe);
        dp.manoD = E3.lerp3(dp.manoD, mundo([0.36, 1.85 + MURO_H, 0.12], ang, TW[0], TW[1]), fe);
        dp.codoI = [0.9, -0.2, 0];
        dp.codoD = [0.9, -0.2, 0];
        cara = PS.boca(abre, 'sonrisa');
      }
      t = PS.mezclar(t, dp, pa);
      var sa = b.k(T, [1, 0.66], [1, 0.86]);
      if (sa > 0) {
        t = PS.girar(salto(sa, MURO_H, 0.95), 180, TW[0], TW[1]);
        cara = {
          ojos: 'grandes',
          boca: 'o',
          cejas: 'alzadas'
        };
        mira = 0;
        var co = b.k(T, [1, 0.88], [1, 1.0]);
        if (co > 0) t = PS.mezclar(t, PS.caminar(T * 1.6, [TW[0], -0.95], [TW[0] - 0.3, -2.6], co), clamp(co * 4, 0, 1));
      }
    }
    if (cam) PS.mirarCamara(t, cam, mira);
    return {
      pose: t,
      cara: cara,
      musc: musc
    };
  }
  function passaMuro(T, b, cam, abre) {
    var g = habla(b, T, 'passa'),
      cara = PS.boca(abre, 'recta'),
      mira = 0,
      musc = null,
      p;
    var tg = agarreMuro(b),
      su = subida(T, b);
    var q = subeMuro(su, MURO_H, MURO_D);
    if (su <= 0) {
      // contra el muro: salta para alcanzar el borde, no llega
      var bob = 0.06 * Math.max(0, Math.sin(T * 7.5));
      q.cadera = [q.cadera[0], q.cadera[1] + bob, q.cadera[2]];
      q.manoI = [q.manoI[0], q.manoI[1] + bob, q.manoI[2]];
      q.manoD = [q.manoD[0], q.manoD[1] + bob, q.manoD[2]];
      cara = {
        ojos: 'grandes',
        boca: abre > 0.07 ? 'habla' : 'o',
        abre: abre,
        cejas: 'alzadas'
      };
    }
    p = PS.girar(q, 180, PW[0], PW[1]);
    // la mano que se estira hacia la de Tor
    var es = b.k(T, tg - 0.35, tg, Easing.easeInOutSine);
    if (es > 0 && su < 0.55) {
      p.manoD = E3.lerp3(p.manoD, manoMuro(T, b), es * (1 - clamp((su - 0.45) / 0.1, 0, 1)));
      p.codoD = [0.3, -1, 0];
    }
    if (su > 0 && su < 0.9) {
      cara = {
        ojos: 'cerrados',
        boca: abre > 0.07 ? 'habla' : 'dientes',
        abre: abre,
        cejas: 'enojo'
      };
      musc = {
        dorsal: true,
        biceps: true,
        brillo: 0.3
      };
    }
    // arriba: se da vuelta hacia la camara y saluda ("¡gracias, mi gente!")
    if (su >= 1) {
      var vu = b.k(T, [1, 0.24], [1, 0.36], Easing.easeInOutSine);
      var ang = lerp(180, 330, vu),
        vu2 = b.k(T, [1, 0.56], [1, 0.66], Easing.easeInOutSine);
      ang = lerp(ang, 180, vu2);
      var dp = arriba(depieEn(T, PW[0], 0.0, ang, g, -1, 1.7), MURO_H);
      var sl = b.k(T, [1, 0.3], [1, 0.4], Easing.easeOutBack) * (1 - b.k(T, [1, 0.52], [1, 0.58]));
      if (sl > 0) {
        dp.manoD = E3.lerp3(dp.manoD, mundo([0.42 + 0.08 * Math.sin(T * 12), MURO_H + 1.9, 0.18], ang, PW[0], 0.0), sl);
        dp.codoD = [0.9, -0.3, 0];
      }
      p = PS.mezclar(p, dp, b.k(T, [1, 0.2], [1, 0.3]));
      cara = PS.boca(abre, 'sonrisa');
      mira = vu * (1 - vu2) * 0.95;
      var sa = b.k(T, [1, 0.68], [1, 0.88]);
      if (sa > 0) {
        p = PS.girar(salto(sa, MURO_H, 0.95), 180, PW[0], 0.0);
        cara = {
          ojos: 'grandes',
          boca: abre > 0.07 ? 'habla' : 'o',
          abre: abre,
          cejas: 'alzadas'
        };
        mira = 0;
        var co = b.k(T, [1, 0.9], [1, 1.0]);
        if (co > 0) p = PS.mezclar(p, PS.caminar(T * 1.6, [PW[0], -0.95], [PW[0] + 0.3, -2.6], co), clamp(co * 4, 0, 1));
      }
    }
    if (cam) PS.mirarCamara(p, cam, mira);
    return {
      pose: p,
      cara: cara,
      musc: musc
    };
  }
  function vistaMuro(T, b, cam, ex) {
    var abreT = ex && ex.abreDe ? ex.abreDe('tor') : 0,
      abreP = ex && ex.abreDe ? ex.abreDe('passa') : 0;
    var tor = torMuro(T, b, cam, abreT),
      pas = passaMuro(T, b, cam, abreP),
      figs = [],
      objs = [];
    figs.push({
      quien: 'tor',
      pose: tor.pose,
      cara: tor.cara,
      musc: tor.musc
    });
    figs.push({
      quien: 'passa',
      pose: pas.pose,
      cara: pas.cara,
      musc: pas.musc
    });
    // la horda contra el muro: estiran los brazos hacia arriba
    HORDA_M.forEach(function (h, i) {
      var x = h[0],
        z = Math.max(0.62, h[1] - 0.3 * b.k(T, [0, 0], [1, 1]));
      var zp = ZB.zombi(x, z, 180 + (i % 2 ? 6 : -6), T * 0.7 + i * 0.6, {
        ataque: 0.6,
        lado: i % 2 ? -1 : 1
      });
      var bo = 0.1 * Math.sin(T * 5 + i * 2);
      zp.manoI = [x - 0.2, 1.85 + bo, z - 0.45];
      zp.manoD = [x + 0.2, 1.85 - bo, z - 0.45];
      zp.codoI = [0.4, -1, 0];
      zp.codoD = [0.4, -1, 0];
      zp.cabeza = [-26, 0, 0];
      figs.push({
        quien: 'zombi',
        pose: zp,
        ropa: ZB.ROPA[i % ZB.ROPA.length],
        encuadre: false
      });
    });
    objs.push({
      tipo: 'muro',
      id: 'muro',
      p: [0, 0, 0],
      giro: 0,
      ancho: 3.2,
      alto: MURO_H
    });
    objs.push({
      tipo: 'auto',
      id: 'auto0',
      p: [-2.5, 0, -1.9],
      giro: 24,
      color: 'rojo',
      ladea: 0
    });
    objs.push({
      tipo: 'auto',
      id: 'auto1',
      p: [3.4, 0, -1.7],
      giro: 70,
      color: 'verde',
      ladea: -5
    });
    objs.push({
      tipo: 'bidon',
      id: 'bidm',
      p: [-2.6, 0.43, 1.3],
      color: 'rojo'
    });
    objs.push({
      tipo: 'fogata',
      id: 'fue',
      p: [-2.6, 0.86, 1.3],
      T: T,
      llama: 0.8
    });
    return {
      figuras: figs,
      objetos: objs,
      escenario: 'calle'
    };
  }

  /* ============================================================ TOMA 1: EL SUPER ============================================================ */
  var E1 = [-0.65, -0.4]; // la estanteria que tumba Passa (cae hacia -x)
  var E2 = [1.25, -1.6]; // la que trepan (de frente a la camara)
  var ALTO = 2.13;
  var P0 = [-0.2, -0.4],
    T0 = [1.57, 0.55],
    BID0 = [1.07, 0.55],
    BS = 0.6; // el bidon, a escala 0,6
  var TB = [1.7, -0.69],
    PB = [0.85, -0.69]; // donde trepan Tor y Passa
  var TA = [1.7, -1.3],
    PA = [0.85, -1.3]; // arriba
  var ZG = [[-2.75, -0.95], [-3.3, 0.12]]; // los dos del gancho (caminan hacia +x)
  var Z2a = [-3.6, -3.4],
    Z2b = [-1.05, -2.25]; // el del bidon
  var Z3a = [-3.5, 2.0],
    Z3b = [0.75, 0.25]; // el que se lleva el pollo en la cara
  var HORDA = [[[-2.4, 2.1], [0.4, -0.2]], [[-3.4, 2.6], [1.2, 0.04]], [[3.9, -0.4], [2.25, -0.22]], [[3.8, 1.3], [1.8, 0.32]]];
  function posGancho(i, T) {
    return [ZG[i][0] + 0.2 * T, ZG[i][1]];
  }
  function posZ2(T, b) {
    return lerp2(Z2a, Z2b, b.k(T, [3, 0.3], [5, 0.7], Easing.easeOutQuad));
  }
  function posZ3(T, b) {
    return lerp2(Z3a, Z3b, b.k(T, [5, 0.2], [6, 0.2], Easing.easeOutQuad));
  }
  function posHorda(i, T, b) {
    return lerp2(HORDA[i][0], HORDA[i][1], b.k(T, [7, 0.85], [10, 0.2], Easing.easeOutQuad));
  }

  // el bidon (Tor lo lanza) y el pollo (Passa se lo tira a Tor y de pasada tumba a un zombi)
  var ANG_TIRO = rumbo([Z2b[0] - T0[0], Z2b[1] - T0[1]]);
  var SUELTA_B = mundo([0, 1.6, 0.62], ANG_TIRO, T0[0], T0[1]),
    BLANCO_B = [Z2b[0], 1.25, Z2b[1]];
  var ANG_POLLO = rumbo([Z3b[0] - P0[0], Z3b[1] - P0[1]]);
  var SUELTA_P = mundo([0.18, 1.45, 0.6], ANG_POLLO, P0[0], P0[1]);
  var CABEZA_Z3 = [Z3b[0], 1.62, Z3b[1]];
  var ANG_ATRAPA = rumbo([CABEZA_Z3[0] - T0[0], CABEZA_Z3[2] - T0[1]]);
  var ATRAPA = mundo([0, 1.3, 0.4], ANG_ATRAPA, T0[0], T0[1]);
  function caeE1(T, b) {
    return 0.35 * b.k(T, [2, 0.04], [2, 0.46]) + 0.65 * b.k(T, [2, 0.52], [2, 0.78], Easing.easeInQuad);
  }
  function tiemposPollo(b) {
    var s = pal(b, 6, 'toma', 0.16) + 0.1;
    return {
      saca: s - 0.32,
      sale: s,
      pega: s + 0.42,
      llega: s + 0.8
    };
  }
  function vueloPollo(t, tp, b) {
    return t < tp.pega ? arco(SUELTA_P, CABEZA_Z3, b.k(t, tp.sale, tp.pega), 0.35) : arco(CABEZA_Z3, ATRAPA, b.k(t, tp.pega, tp.llega), 0.45);
  }

  /* ---------------- Tor en el super ---------------- */
  function torSuper(T, b, cam, abre) {
    var g = habla(b, T, 'tor'),
      cara = PS.boca(abre),
      mira = 0.85,
      musc = null,
      bid = null,
      pollo = null,
      t;
    var tp = tiemposPollo(b);
    if (T < b.f(8, 0.32)) {
      // abajo: mira a Passa, hace la bisagra con el bidon y lo lanza
      var angD = lerp(-70, -90, b.k(T, [3, 0.02], [3, 0.16]));
      t = PS.depie(T, {
        x: 0,
        z: 0,
        gesto: g,
        lado: 1
      });
      // "¡con la espalda redonda no!": lo senala
      var sn = b.k(T, [3, 0.04], [3, 0.16], Easing.easeOutBack) * (1 - b.k(T, [3, 0.85], [4, 0.05]));
      if (sn > 0) {
        t.manoD = E3.lerp3(t.manoD, [0.2, 1.42, 0.6], sn);
        t.codoD = [0.4, -1, 0];
        cara.cejas = 'enojo';
      }
      // la bisagra con el bidon, al ritmo de lo que dice Passa
      var tAt = pal(b, 4, 'atrás', 0.36),
        tEm = pal(b, 4, 'empujas', 0.82);
      var baja = b.k(T, tAt - 0.15, tAt + 0.55),
        sube = b.k(T, tEm - 0.05, tEm + 0.6),
        kLev = sube > 0 ? sube : 1 - baja;
      var dem = b.k(T, tAt - 0.35, tAt - 0.15) * (1 - b.k(T, [5, 0.62], [5, 0.82]));
      if (dem > 0) {
        var lev = levanta(kLev, 0, 0.5, 0.28, 0.78, 0.21);
        // con el bidon arriba de la cabeza y el lanzamiento
        var o = b.k(T, [5, 0.08], [5, 0.36], Easing.easeInOutSine),
          l = b.k(T, [5, 0.4], [5, 0.48], Easing.easeInQuad);
        if (o > 0) {
          var O = {
            cadera: [0, 1.0, 0.02],
            tronco: [-8, 0, 0],
            cabeza: [-10, 0, 0],
            manoI: [-0.2, 2.1, -0.08],
            manoD: [0.2, 2.1, -0.08],
            pieI: [-0.16, 0.115, 0.0],
            pieD: [0.16, 0.115, 0.05],
            codoI: [1, 0, 0.3],
            codoD: [1, 0, 0.3],
            rodillaI: [0.1, 0, 1],
            rodillaD: [0.1, 0, 1]
          };
          lev = PS.mezclar(lev, O, o);
        }
        if (l > 0) {
          var L = {
            cadera: [0, 0.98, 0.14],
            tronco: [24, 0, 0],
            cabeza: [-6, 0, 0],
            manoI: [-0.2, 1.6, 0.62],
            manoD: [0.2, 1.6, 0.62],
            pieI: [-0.16, 0.115, -0.05],
            pieD: [0.16, 0.115, 0.4],
            codoI: [0.6, -0.5, -0.2],
            codoD: [0.6, -0.5, -0.2],
            rodillaI: [0.1, 0, 1],
            rodillaD: [0.1, 0, 1]
          };
          lev = PS.mezclar(lev, L, l);
        }
        t = PS.mezclar(t, lev, dem);
        if (baja > 0.3 && T < b.f(5, 0.0)) {
          mira = 0;
        }
      }
      var ang = lerp(angD, ANG_TIRO, b.k(T, [5, 0.0], [5, 0.16]));
      ang = lerp(ang, ANG_ATRAPA, b.k(T, [5, 0.85], [6, 0.15]));
      ang = lerp(ang, -25, b.k(T, tp.llega + 0.6, tp.llega + 1.2));
      // atrapa el pollo con las dos manos; despues lo sostiene con la derecha y saca biceps con la izquierda
      var at = b.k(T, tp.pega - 0.1, tp.llega - 0.05, Easing.easeOutCubic) * (1 - b.k(T, tp.llega + 0.25, tp.llega + 0.6));
      if (at > 0) {
        t.manoI = E3.lerp3(t.manoI, [-0.12, 1.3, 0.4], at);
        t.manoD = E3.lerp3(t.manoD, [0.12, 1.3, 0.4], at);
        t.codoI = [0.5, -0.6, -0.3];
        t.codoD = [0.5, -0.6, -0.3];
        mira = 0;
        cara.ojos = 'grandes';
      }
      var tiene = T >= tp.llega && T < b.f(8, 0.3);
      if (tiene && at < 0.5) {
        t.manoD = [0.3, 1.12, 0.3];
        t.codoD = [0.4, -0.4, -1];
      }
      var fl = b.k(T, tp.llega + 0.3, tp.llega + 0.55, Easing.easeOutBack) * (1 - b.k(T, [7, 0.1], [7, 0.24]));
      if (fl > 0) {
        t.manoI = E3.lerp3(t.manoI, [-0.55, 1.62, 0.04], fl);
        t.codoI = [1, 0.1, 0];
        musc = {
          biceps: true,
          brillo: 0.55 * fl
        };
        cara = PS.boca(abre, 'sonrisa');
        cara.cejas = 'alzadas';
      }
      t = PS.girar(t, ang, T0[0], T0[1]);
      // el bidon: en el piso, en las manos (despues, en el aire)
      if (sube <= 0) bid = {
        p: [BID0[0], 0.43 * BS, BID0[1]]
      };else if (T < b.f(5, 0.48)) bid = {
        p: medio(t.manoI, t.manoD)
      };
      if (tiene) pollo = {
        p: at >= 0.5 ? medio(t.manoI, t.manoD) : [t.manoD[0], t.manoD[1] - 0.02, t.manoD[2]],
        giro: ang + 90,
        inclina: 20
      };
      if (b.entre(T, [3, 0.0], [3, 0.4])) {
        cara.cejas = 'enojo';
      }
      if (b.entre(T, [5, 0.3], [5, 0.5])) {
        cara.cejas = 'enojo';
        cara.boca = 'dientes';
        mira = 0;
      }
      if (dem > 0.5 && T < b.f(5, 0.6)) musc = {
        gluteos: true,
        isquios: true,
        brillo: 0.3 * dem
      };
      // "¡vienen mas!": los ojos grandes, mira a los lados
      if (T >= b.f(8, 0.0)) {
        cara = {
          ojos: 'grandes',
          boca: abre > 0.07 ? 'habla' : 'o',
          abre: abre,
          cejas: 'alzadas'
        };
        t.cabeza = [0, 40 * Math.sin(b.k(T, [8, 0], [8, 0.3]) * Math.PI * 2), 0];
        mira = 0;
      }
    } else {
      // corre a la estanteria, trepa y se da vuelta arriba
      var w = b.k(T, [8, 0.32], [9, 0.06]),
        su = b.k(T, [9, 0.1], [9, 0.48]),
        vu = b.k(T, [9, 0.5], [9, 0.62], Easing.easeInOutSine);
      if (su <= 0) {
        t = PS.caminar(T * 1.3, T0, TB, Easing.easeInOutSine(w));
        var ti = b.k(T, [9, 0.04], [9, 0.1]);
        if (ti > 0) t = PS.mezclar(t, PS.girar(trepa(0, ALTO, 0.35), 180, TB[0], TB[1]), ti);
        cara = {
          ojos: 'grandes',
          boca: abre > 0.07 ? 'habla' : 'o',
          abre: abre,
          cejas: 'alzadas'
        };
        mira = 0;
      } else if (vu <= 0) {
        t = PS.girar(trepa(su, ALTO, 0.35), 180, TB[0], TB[1]);
        cara.cejas = 'enojo';
        mira = 0;
        musc = {
          dorsal: true,
          biceps: true,
          brillo: 0.4
        };
      } else {
        var angT = lerp(180, 354, vu);
        var loc = PS.depie(T, {
          x: 0,
          z: 0,
          gesto: g,
          lado: 1
        });
        // "eso lo explique en mis videos... estan en mi perfil": senala a la camara
        var tPe = pal(b, 12, 'perfil', 0.8);
        var se = b.k(T, tPe - 0.5, tPe - 0.15) * (1 - b.k(T, [12, 0.97], [13, 0.0]));
        if (se > 0 && cam) {
          PS.senalar(loc, {
            az: (cam.az || 0) - angT
          }, se, 1);
          cara.cejas = 'alzadas';
        }
        t = arriba(PS.girar(loc, angT, TA[0], TA[1]), ALTO);
        if (b.entre(T, [10, 0.0], [10, 1.0])) cara.cejas = 'alzadas';
      }
    }
    if (cam) PS.mirarCamara(t, cam, mira);
    return {
      pose: t,
      cara: cara,
      musc: musc,
      bid: bid,
      pollo: pollo
    };
  }

  /* ---------------- Passa en el super ---------------- */
  function passaSuper(T, b, cam, abre) {
    var g = habla(b, T, 'passa'),
      cara = PS.boca(abre, 'recta'),
      mira = 0.85,
      musc = null,
      pollo = null,
      p;
    var tp = tiemposPollo(b);
    if (T < b.f(8, 0.36)) {
      // el gancho: levanta la estanteria con la espalda redonda y la tumba
      var kL = b.k(T, [2, 0.04], [2, 0.46]);
      p = levanta(kL, 1, 0.48, 0.22, 0.62);
      p.cadera = [p.cadera[0] + M.vibra(T, 30, 0.012), p.cadera[1], p.cadera[2]];
      var s = b.k(T, [2, 0.52], [2, 0.6], Easing.easeOutCubic);
      if (s > 0) {
        var S = {
          cadera: [0, 1.0, 0.12],
          tronco: [16, 0, 0],
          cabeza: [-6, 0, 0],
          manoI: [-0.26, 1.32, 0.6],
          manoD: [0.26, 1.32, 0.6],
          pieI: [-0.16, 0.115, 0.0],
          pieD: [0.16, 0.115, 0.38],
          codoI: [0.5, -0.7, -0.2],
          codoD: [0.5, -0.7, -0.2],
          rodillaI: [0.1, 0, 1],
          rodillaD: [0.1, 0, 1]
        };
        p = PS.mezclar(p, S, s);
      }
      var vuelve = b.k(T, [2, 0.66], [2, 0.8]);
      if (vuelve > 0) p = PS.mezclar(p, PS.depie(T + 1.7, {
        x: 0,
        z: 0,
        gesto: g,
        lado: -1
      }), vuelve);
      // orgulloso: saca biceps
      var fl = b.k(T, [2, 0.8], [2, 0.92], Easing.easeOutBack) * (1 - b.k(T, [2, 0.98], [3, 0.1]));
      if (fl > 0) {
        p = PS.mezclar(p, E3.poseFlex(fl, {
          cadera: [0, 1.0, 0],
          pieI: [-0.2, 0.115, 0.02],
          pieD: [0.2, 0.115, 0.02]
        }), Math.min(1, fl * 1.5));
        musc = {
          biceps: true,
          brillo: 0.4 * fl
        };
        cara = PS.boca(abre, 'sonrisa');
      }
      // y se le resiente la espalda (escena 3), hasta que empieza a explicar
      var du = b.k(T, [3, 0.04], [3, 0.16]) * (1 - b.k(T, [4, 0.08], [4, 0.24]));
      if (du > 0) {
        var D = {
          cadera: [0, 0.96, -0.02],
          tronco: [16, 0, 4],
          cabeza: [-6, 0, 10],
          manoI: [-0.17, 0.98, -0.18],
          manoD: [0.17, 0.98, -0.18],
          pieI: [-0.17, 0.115, 0.02],
          pieD: [0.17, 0.115, 0.04],
          codoI: [0.9, -0.3, -0.5],
          codoD: [0.9, -0.3, -0.5],
          rodillaI: [0.15, 0, 1],
          rodillaD: [0.15, 0, 1]
        };
        p = PS.mezclar(p, D, du);
        musc = {
          lumbar: 'rojo',
          brillo: 0.3 * du
        };
        cara = {
          ojos: 'cerrados',
          boca: abre > 0.07 ? 'habla' : 'dientes',
          abre: abre,
          cejas: 'triste'
        };
        mira = 0;
      }
      if (b.entre(T, [2, 0.04], [2, 0.5])) {
        cara = {
          ojos: 'cerrados',
          boca: 'dientes',
          cejas: 'enojo'
        };
        mira = 0;
        musc = {
          lumbar: 'rojo',
          brillo: 0.3
        };
      }
      if (b.entre(T, [4, 0.0], [4, 0.24])) {
        cara.cejas = 'triste';
      }
      // el pollo: lo saca y se lo tira a Tor
      var w = b.k(T, tp.saca, tp.sale - 0.1, Easing.easeInOutSine) * (1 - b.k(T, tp.sale + 0.25, tp.sale + 0.6));
      if (w > 0) {
        var W = {
          cadera: [0, 1.0, -0.05],
          tronco: [-6, -20, 0],
          cabeza: [-4, 20, 0],
          manoI: [-0.3, 1.25, 0.38],
          manoD: [0.32, 1.72, -0.32],
          pieI: [-0.16, 0.115, 0.1],
          pieD: [0.16, 0.115, -0.12],
          codoI: [0.6, -0.6, -0.2],
          codoD: [0.8, 0.2, -0.4],
          rodillaI: [0.1, 0, 1],
          rodillaD: [0.1, 0, 1]
        };
        var tl = b.k(T, tp.sale - 0.1, tp.sale + 0.05, Easing.easeInQuad);
        if (tl > 0) {
          var L2 = {
            cadera: [0, 0.98, 0.1],
            tronco: [18, 15, 0],
            cabeza: [-6, -10, 0],
            manoI: [-0.32, 1.1, -0.1],
            manoD: [0.18, 1.45, 0.6],
            pieI: [-0.16, 0.115, -0.05],
            pieD: [0.16, 0.115, 0.36],
            codoI: [0.6, -0.6, -0.2],
            codoD: [0.5, -0.6, -0.2],
            rodillaI: [0.1, 0, 1],
            rodillaD: [0.1, 0, 1]
          };
          W = PS.mezclar(W, L2, tl);
        }
        p = PS.mezclar(p, W, w);
        cara = {
          ojos: 'grandes',
          boca: abre > 0.07 ? 'habla' : 'abierta',
          abre: abre,
          cejas: 'alzadas'
        };
        mira = 0;
      }
      var ang = lerp(-90, -35, b.k(T, [2, 0.66], [2, 0.82]));
      ang = lerp(ang, 55, b.k(T, [4, 0.1], [4, 0.3])); // mira a Tor mientras hace la bisagra
      ang = lerp(ang, ANG_POLLO, b.k(T, [5, 0.8], [6, 0.05]));
      ang = lerp(ang, 25, b.k(T, tp.llega, tp.llega + 0.6));
      p = PS.girar(p, ang, P0[0], P0[1]);
      if (T >= tp.saca + 0.1 && T < tp.sale) pollo = {
        p: [p.manoD[0], p.manoD[1] - 0.05, p.manoD[2]],
        s: 1.3 * Easing.easeOutBack(b.k(T, tp.saca + 0.1, tp.saca + 0.3)),
        giro: ang
      };
      if (T >= b.f(8, 0.0)) {
        cara = {
          ojos: 'grandes',
          boca: 'o',
          cejas: 'alzadas'
        };
        mira = 0;
      }
    } else {
      // corre a la estanteria, trepa ("aqui manda el agarre") y se da vuelta arriba
      var c = b.k(T, [8, 0.36], [9, 0.14]),
        su = b.k(T, [9, 0.18], [9, 0.58]);
      var vu = b.k(T, [9, 0.62], [9, 0.76], Easing.easeInOutSine);
      if (su <= 0) {
        p = PS.caminar(T * 1.4, P0, PB, Easing.easeInOutSine(c));
        var ti = b.k(T, [9, 0.12], [9, 0.18]);
        if (ti > 0) p = PS.mezclar(p, PS.girar(trepa(0, ALTO, 0.35), 180, PB[0], PB[1]), ti);
        cara = {
          ojos: 'grandes',
          boca: abre > 0.07 ? 'habla' : 'o',
          abre: abre,
          cejas: 'alzadas'
        };
        mira = 0.2;
      } else if (vu <= 0) {
        p = PS.girar(trepa(su, ALTO, 0.35), 180, PB[0], PB[1]);
        cara = {
          ojos: 'cerrados',
          boca: abre > 0.07 ? 'habla' : 'dientes',
          abre: abre,
          cejas: 'enojo'
        };
        mira = 0;
        musc = {
          dorsal: true,
          biceps: true,
          brillo: 0.4
        };
      } else {
        var angP = lerp(180, 366, vu);
        p = arriba(depieEn(T, PA[0], PA[1], angP, g, -1, 1.7), ALTO);
        cara = PS.boca(abre, 'recta');
        // "arroz y avena... el mani": senala los estantes de la pared
        var se = b.k(T, [11, 0.1], [11, 0.2], Easing.easeOutBack) * (1 - b.k(T, [11, 0.85], [11, 0.95]));
        if (se > 0) {
          p.manoD = E3.lerp3(p.manoD, mundo([0.62, ALTO + 1.5, 0.25], angP, PA[0], PA[1]), se);
          p.codoD = [0.3, -1, 0];
        }
        if (b.entre(T, [12, 0.0], [12, 1.0])) {
          cara = PS.boca(abre, 'sonrisa');
        }
      }
    }
    if (cam) PS.mirarCamara(p, cam, mira);
    return {
      pose: p,
      cara: cara,
      musc: musc,
      pollo: pollo
    };
  }
  function vistaSuper(T, b, cam, ex) {
    var abreT = ex && ex.abreDe ? ex.abreDe('tor') : 0,
      abreP = ex && ex.abreDe ? ex.abreDe('passa') : 0;
    var figs = [],
      objs = [];
    var tor = torSuper(T, b, cam, abreT),
      pas = passaSuper(T, b, cam, abreP),
      tp = tiemposPollo(b);
    figs.push({
      quien: 'tor',
      pose: tor.pose,
      cara: tor.cara,
      musc: tor.musc,
      encuadre: T > b.f(2, 0.8)
    });
    figs.push({
      quien: 'passa',
      pose: pas.pose,
      cara: pas.cara,
      musc: pas.musc
    });

    // los dos del gancho (la estanteria les cae encima a [2, 0.78])
    var tCae = b.f(2, 0.78);
    ZG.forEach(function (z0, i) {
      var c = posGancho(i, Math.min(T, tCae) - b.f(2, 0) + 0.5);
      var zp = ZB.zombi(c[0], c[1], 90, T * 0.85 + i * 0.5, {
        ataque: 0.5,
        lado: i ? -1 : 1
      });
      figs.push({
        quien: 'zombi',
        pose: zp,
        ropa: ZB.ROPA[i * 3],
        encuadre: false,
        oculto: T > tCae + 0.03
      });
    });
    // el del bidon
    var c2 = posZ2(T, b),
      hit2 = b.f(5, 0.72);
    var z2 = ZB.zombi(c2[0], c2[1], rumbo([T0[0] - c2[0], T0[1] - c2[1]]), T * 0.85 + 1.1, {
      ataque: 0.4
    });
    figs.push({
      quien: 'zombi',
      pose: z2,
      ropa: ZB.ROPA[1],
      encuadre: false,
      oculto: T > hit2 + 0.03
    });
    // el del pollo: viene por adelante, el pollo le pega en la cara
    var c3 = posZ3(T, b);
    var z3 = ZB.zombi(c3[0], c3[1], rumbo([T0[0] - c3[0], T0[1] - c3[1]]), T * 0.85 + 2.3, {
      ataque: 0.5,
      lado: -1
    });
    var ca = b.k(T, tp.pega, tp.pega + 0.25, Easing.easeOutCubic);
    if (ca > 0) z3.tronco = [z3.tronco[0] - 30 * ca, z3.tronco[1], 0];
    figs.push({
      quien: 'zombi',
      pose: z3,
      ropa: ZB.ROPA[2],
      encuadre: false,
      oculto: T < b.f(5, 0.2) || T > tp.pega + 0.12
    });
    // la horda: llegan abajo de la estanteria y estiran los brazos hacia arriba
    HORDA.forEach(function (h, i) {
      var c = posHorda(i, T, b),
        llego = b.k(T, [10, 0.1], [10, 0.4]);
      var ang = lerp(rumbo([h[1][0] - h[0][0], h[1][1] - h[0][1]]), 180, llego);
      var zp = ZB.zombi(c[0], c[1], ang, T * (0.85 - 0.5 * llego) + i * 0.7, {
        ataque: 0.6,
        lado: i % 2 ? -1 : 1
      });
      if (llego > 0) {
        var bo = 0.12 * Math.sin(T * 5 + i * 2);
        zp.manoI = E3.lerp3(zp.manoI, [c[0] - 0.2, 1.95 + bo, c[1] - 0.42], llego);
        zp.manoD = E3.lerp3(zp.manoD, [c[0] + 0.2, 1.95 - bo, c[1] - 0.42], llego);
        zp.codoI = [0.4, -1, 0];
        zp.codoD = [0.4, -1, 0];
        zp.cabeza = [-30 * llego, 0, 0];
      }
      figs.push({
        quien: 'zombi',
        pose: zp,
        ropa: ZB.ROPA[(i + 3) % ZB.ROPA.length],
        encuadre: false,
        oculto: T < b.f(7, 0.85)
      });
    });

    // las estanterias
    objs.push({
      tipo: 'estanteria',
      id: 'e1',
      p: [E1[0], 0, E1[1]],
      giro: -90,
      cae: caeE1(T, b)
    });
    objs.push({
      tipo: 'estanteria',
      id: 'e2',
      p: [E2[0], 0, E2[1]],
      giro: 0
    });
    // lo que se cae de la estanteria al tumbarse: latas que ruedan
    if (T > tCae - 0.05) {
      [[-1.6, 0.3, 0.6, 'rojo'], [-2.4, -0.9, 0.9, 'amarillo'], [-1.9, 0.65, 0.4, 'verde'], [-2.9, 0.1, 0.7, 'rojo']].forEach(function (q, i) {
        var u = clamp((T - tCae) / 0.5, 0, 1),
          y0 = 1.0 + 0.3 * i;
        var x = lerp(-1.3 - 0.4 * i, q[0], u),
          z = lerp(-0.4, q[1], u),
          y = Math.max(0.05, y0 * (1 - u) + 0.5 * Math.sin(Math.PI * u) * q[2]);
        objs.push({
          tipo: 'lata',
          id: 'cae' + i,
          p: [x, y, z],
          tipo2: i % 2 ? 'alta' : 'chata',
          color: q[3],
          s: 1.5,
          inclina: 90 * u,
          giro: 40 * i + 200 * u
        });
      });
    }
    // el bidon
    var bid = tor.bid;
    if (!bid) {
      var u = b.k(T, [5, 0.48], [5, 0.72]);
      if (u < 1) bid = {
        p: arco(SUELTA_B, BLANCO_B, u, 0.9),
        inclina: 540 * u
      };else {
        var cae = b.k(T, [5, 0.72], [5, 0.9], Easing.easeInQuad),
          fin = [Z2b[0] - 0.25, 0.28 * BS, Z2b[1] + 0.5];
        bid = {
          p: E3.lerp3(BLANCO_B, fin, cae),
          inclina: lerp(540, 450, cae)
        };
      }
    }
    objs.push({
      tipo: 'bidon',
      id: 'bid',
      p: bid.p,
      color: 'amarillo',
      inclina: bid.inclina || 0,
      giro: 30,
      s: BS
    });
    // el pollo: en la mano de Passa, en el aire (le pega al zombi), en las manos de Tor y al piso
    var po = pas.pollo || tor.pollo;
    if (!po && T >= tp.sale && T < tp.llega) {
      var q = vueloPollo(T, tp, b);
      po = {
        p: [q[0], q[1] - 0.1, q[2]],
        inclina: 600 * b.k(T, tp.sale, tp.llega),
        giro: 40
      };
    }
    if (!po && T >= b.f(8, 0.3)) {
      // se le cae a Tor del susto ("¡vienen mas!")
      var u2 = b.k(T, [8, 0.3], [8, 0.5], Easing.easeInQuad),
        m0 = mundo([0.3, 1.1, 0.3], -25, T0[0], T0[1]);
      po = {
        p: E3.lerp3(m0, [m0[0] + 0.15, 0.0, m0[2] + 0.2], u2),
        inclina: 0,
        giro: 60 + 80 * u2
      };
    }
    if (po) objs.push({
      tipo: 'pollo',
      id: 'pollo',
      p: po.p,
      giro: po.giro || 0,
      inclina: po.inclina || 0,
      s: po.s || 1.3
    });

    // en el gancho, que se vean los zombis que vienen; en los tiros, el blanco; despues, la horda
    var extra = null;
    if (T > b.f(2, 0.3) && T < tCae) extra = ZG.map(function (z0, i) {
      var c = posGancho(i, T - b.f(2, 0) + 0.5);
      return [c[0], 1.0, c[1], 0.5];
    });
    if (b.entre(T, [5, 0.05], [5, 0.75])) extra = [[c2[0], 1.0, c2[1], 0.5]];
    if (T > tp.saca && T < tp.pega + 0.1) extra = [[c3[0], 1.0, c3[1], 0.5]];
    return {
      figuras: figs,
      objetos: objs,
      escenario: {
        tipo: 'super',
        abandonado: true
      },
      encuadreExtra: extra
    };
  }

  /* ============================================================ TOMA 2: EL ESCOMBRO ============================================================ */
  var BLQ = [0.3, -2.9],
    BLQ_W = 1.3,
    BLQ_D = 0.75,
    BLQ_H = 0.4,
    BLQ_Y = 0.14; // el bloque (centro), apoyado en las piernas
  var TT = [-0.2, -2.9]; // la cadera de Tor atrapado (la cabeza hacia -x)
  var PQ = [-1.7, -3.45],
    PZ = [0.3, -3.72]; // Passa: donde frena y donde se coloca para levantar
  var HORDA_C = [[4.4, -2.3], [4.2, -3.2], [4.5, -3.95], [3.6, -2.75]];
  function tCaida(b) {
    return {
      cruje: b.f(13, 0.06),
      cae: b.f(13, 0.14),
      pega: b.f(13, 0.25)
    };
  }
  // el tiempo de la toma: despues de congelarse, todo queda quieto
  function quieto(T, b) {
    return Math.min(T, congela(b));
  }
  function torEscombro(T, b, cam, abre) {
    var Tq = quieto(T, b),
      tc = tCaida(b),
      cara = PS.boca(abre),
      mira = 0.6,
      musc = null,
      t;
    // atrapado: boca abajo, apoyado en los codos, la cabeza hacia -x
    var at = {
      cadera: [0, 0.2, 0],
      tronco: [72, 0, 0],
      cabeza: [-38, 0, 0],
      manoI: [-0.27, 0.05, 0.56],
      manoD: [0.27, 0.05, 0.56],
      codoI: [0.5, -1, 0.2],
      codoD: [0.5, -1, 0.2],
      pieI: [-0.13, 0.08, -0.86],
      pieD: [0.13, 0.08, -0.86],
      rodillaI: [0, -1, 0.1],
      rodillaD: [0, -1, 0.1],
      pies: 70,
      _libre: true
    };
    // forcejea: las manos empujan el piso, el cuerpo tiembla
    var fo = b.k(Tq, tc.pega + 0.3, tc.pega + 0.5) * (1 - b.k(Tq, [14, 0.1], [14, 0.3]));
    if (fo > 0) {
      var vb = M.vibra(Tq, 22, 0.02) * fo;
      at.cadera = [at.cadera[0] + vb, at.cadera[1], at.cadera[2]];
      at.tronco = [at.tronco[0] - 8 * fo * Math.abs(Math.sin(Tq * 6)), 0, 0];
    }
    t = PS.girar(at, -90, TT[0], TT[1]);
    // antes del golpe: corre detras de Passa
    var cor = 1 - b.k(Tq, tc.pega - 0.04, tc.pega + 0.04);
    if (cor > 0) {
      var x = lerp(2.4, TT[0] - 0.25, b.k(Tq, [13, 0.0], tc.pega));
      var cr = PS.girar(TOR3D.correr(Tq * 2.5, {
        x: 0,
        z: 0,
        largo: 0.3,
        alto: 0.2
      }), -90, x, TT[1]);
      t = PS.mezclar(t, cr, cor);
      cara = {
        ojos: 'grandes',
        boca: 'o',
        cejas: 'alzadas'
      };
      mira = 0;
    }
    if (Tq > tc.pega - 0.04) {
      cara = {
        ojos: 'grandes',
        boca: abre > 0.07 ? 'habla' : 'o',
        abre: abre,
        cejas: 'alzadas'
      };
      mira = Tq < b.f(14, 0) ? 0.2 : 0.4;
    }
    if (b.entre(Tq, [14, 0.3], [14, 1])) {
      cara = {
        ojos: 'grandes',
        boca: 'sonrisa',
        cejas: 'alzadas'
      };
    }
    // "¡dale like, por favor!": junta las manos y mira a la camara (rompe la imagen congelada)
    var pf = b.k(T, [16, 0.0], [16, 0.25], Easing.easeOutBack);
    if (pf > 0) {
      var cab = mundo([0, 0.48, 0.66], -90, TT[0], TT[1]);
      t.manoI = E3.lerp3(t.manoI, [cab[0] - 0.04, cab[1] + 0.02, cab[2] - 0.03], pf);
      t.manoD = E3.lerp3(t.manoD, [cab[0] - 0.04, cab[1] + 0.02, cab[2] + 0.03], pf);
      t.codoI = [0.6, -1, 0];
      t.codoD = [0.6, -1, 0];
      cara = {
        ojos: 'grandes',
        boca: abre > 0.07 ? 'habla' : 'o',
        abre: abre,
        cejas: 'triste'
      };
      mira = 1;
    }
    if (cam) PS.mirarCamara(t, cam, mira);
    return {
      pose: t,
      cara: cara,
      musc: musc
    };
  }
  function passaEscombro(T, b, cam, abre) {
    var Tq = quieto(T, b),
      tc = tCaida(b),
      cara = PS.boca(abre, 'recta'),
      mira = 0,
      musc = null,
      p;
    // adelante de Tor, corre; frena con el golpe y se da vuelta
    var u = b.k(Tq, [13, 0.0], [13, 0.3]);
    p = PS.caminar(Tq * 1.5, [1.3, -3.55], PQ, Easing.easeOutQuad(u));
    var vu = b.k(Tq, [13, 0.3], [13, 0.42], Easing.easeInOutSine);
    if (vu > 0) p = PS.mezclar(p, depieEn(Tq, PQ[0], PQ[1], lerp(-90, 65, vu), 0, -1, 1.7), vu);
    if (Tq > tc.pega) {
      cara = {
        ojos: 'grandes',
        boca: 'o',
        cejas: 'alzadas'
      };
    }
    // "tranquilo, mi hijo": camina al bloque y se coloca bien (la bisagra de la escena 4)
    var ca = b.k(Tq, [14, 0.04], [14, 0.22]);
    if (ca > 0) {
      p = PS.caminar(Tq * 1.3, PQ, PZ, Easing.easeInOutSine(ca));
      if (ca >= 1) p = depieEn(Tq, PZ[0], PZ[1], lerp(rumbo([PZ[0] - PQ[0], PZ[1] - PQ[1]]), 0, b.k(Tq, [14, 0.22], [14, 0.27])), 0, -1, 1.7);
      cara = PS.boca(abre, 'recta');
    }
    var tE = empuja(b);
    var co = b.k(Tq, [14, 0.27], [14, 0.38], Easing.easeInOutSine);
    if (co > 0) {
      var k = 0.06 * b.k(Tq, tE, tE + 0.3);
      var lv = PS.girar(levanta(k, 0, 0.42, 0.47, 0.9, 0.34), 0, PZ[0], PZ[1]);
      p = PS.mezclar(p, lv, co);
      musc = {
        gluteos: true,
        isquios: true,
        cuadriceps: Tq > tE,
        brillo: 0.4 * co
      };
      cara = {
        boca: abre > 0.07 ? 'habla' : Tq > tE ? 'dientes' : 'recta',
        abre: abre,
        cejas: 'enojo'
      };
      if (Tq > tE) cara.ojos = 'cerrados';
    }
    // "lo que les enseñe": mira a la camara un momento
    var tEn = pal(b, 14, 'enseñé', 0.3);
    var mc = b.k(Tq, tEn - 0.3, tEn) * (1 - b.k(Tq, tEn + 0.3, tEn + 0.6));
    mira = Math.max(mira, mc * 0.9);
    // escena 15: rompe la imagen congelada, gira la cabeza y le habla a la camara
    var hc = b.k(T, [15, 0.0], [15, 0.18], Easing.easeInOutSine) * (1 - b.k(T, [16, 0.0], [16, 0.3]));
    if (hc > 0) {
      mira = hc;
      cara = {
        boca: abre > 0.07 ? 'habla' : 'sonrisa',
        abre: abre,
        cejas: 'alzadas'
      };
    }
    if (cam) PS.mirarCamara(p, cam, mira);
    return {
      pose: p,
      cara: cara,
      musc: musc
    };
  }
  function vistaEscombro(T, b, cam, ex) {
    var abreT = ex && ex.abreDe ? ex.abreDe('tor') : 0,
      abreP = ex && ex.abreDe ? ex.abreDe('passa') : 0;
    var Tq = quieto(T, b),
      tc = tCaida(b),
      figs = [],
      objs = [];
    var tor = torEscombro(T, b, cam, abreT),
      pas = passaEscombro(T, b, cam, abreP);
    figs.push({
      quien: 'tor',
      pose: tor.pose,
      cara: tor.cara,
      musc: tor.musc
    });
    figs.push({
      quien: 'passa',
      pose: pas.pose,
      cara: pas.cara,
      musc: pas.musc
    });
    // la horda al fondo: viene lento por el pasillo
    HORDA_C.forEach(function (h, i) {
      var x = h[0] - 1.5 * b.k(Tq, [13, 0.0], [14, 1.0], Easing.easeOutQuad);
      var zp = ZB.zombi(x, h[1], -90 + (i % 2 ? 8 : -8), Tq * 0.8 + i * 0.6, {
        ataque: 0.5,
        lado: i % 2 ? -1 : 1
      });
      figs.push({
        quien: 'zombi',
        pose: zp,
        ropa: ZB.ROPA[(i + 2) % ZB.ROPA.length],
        encuadre: false
      });
    });
    // el lugar: la estanteria del super que trepaban (la que tumbo Passa queda fuera de esta toma)
    objs.push({
      tipo: 'estanteria',
      id: 'e2',
      p: [E2[0], 0, E2[1]],
      giro: 0
    });
    // el bloque cae del techo y unos pedazos alrededor
    var kc = b.k(Tq, tc.cae, tc.pega, Easing.easeInQuad);
    var yb = lerp(4.6, BLQ_Y, kc) + 0.04 * Math.exp(-Math.pow((Tq - tc.pega - 0.08) / 0.05, 2));
    if (Tq > tc.cae - 0.02) objs.push({
      tipo: 'escombro',
      id: 'blq',
      p: [BLQ[0], yb, BLQ[1]],
      ancho: BLQ_W,
      alto: BLQ_H,
      fondo: BLQ_D,
      giro: 4,
      ladea: 5 * kc
    });
    [[-0.75, -2.35, 0.05, 30], [1.35, -3.5, 0.1, 110], [0.9, -2.2, 0.16, 200]].forEach(function (q, i) {
      var kk = b.k(Tq, tc.cae + q[2], tc.pega + q[2] + 0.05, Easing.easeInQuad);
      if (Tq > tc.cae) objs.push({
        tipo: 'escombro',
        id: 'ped' + i,
        p: [q[0], lerp(4.4, 0, kk), q[1]],
        ancho: 0.34,
        alto: 0.16,
        fondo: 0.26,
        giro: q[3]
      });
    });
    return {
      figuras: figs,
      objetos: objs,
      escenario: {
        tipo: 'super',
        abandonado: true
      }
    };
  }

  /* ---------------- la vista: segun la toma ---------------- */
  function vista(T, b, cam, ex) {
    var tm = toma(T, b);
    return tm === 0 ? vistaMuro(T, b, cam, ex) : tm === 1 ? vistaSuper(T, b, cam, ex) : vistaEscombro(T, b, cam, ex);
  }

  /* ---------------- la camara: una por toma; congelada al final ---------------- */
  var CAM_MURO = [[[0, 0], {
    az: 32,
    el: 12,
    dist: 6.2,
    y: 1.45,
    dx: 0.0,
    dz: 0.25
  }], [[0, 0.5], {
    az: 26,
    el: 11,
    dist: 5.6,
    y: 1.55,
    dx: 0.0,
    dz: 0.2
  }], [[1, 0.3], {
    az: 18,
    el: 10,
    dist: 5.4,
    y: 1.8,
    dx: 0.0,
    dz: 0.05
  }], [[1, 0.65], {
    az: 30,
    el: 16,
    dist: 6.2,
    y: 1.7,
    dx: 0.0,
    dz: -0.2
  }], [[1, 1], {
    az: 48,
    el: 22,
    dist: 6.8,
    y: 1.4,
    dx: 0.0,
    dz: -0.8
  }]];
  var CAM_SUPER = [[[2, 0], {
    az: -5,
    el: 5,
    dist: 5.0,
    y: 0.95,
    dx: -0.5,
    dz: -0.3
  }], [[2, 0.3], {
    az: -6,
    el: 5,
    dist: 6.4,
    y: 1.0,
    dx: -0.9,
    dz: -0.35
  }], [[2, 0.62], {
    az: -8,
    el: 6,
    dist: 9.0,
    y: 1.0,
    dx: -1.3,
    dz: -0.4
  }], [[2, 0.95], {
    az: -2,
    el: 6,
    dist: 8.6,
    y: 1.0,
    dx: -0.2,
    dz: -0.1
  }], [[3, 0.5], {
    az: 6,
    el: 6,
    dist: 8.0,
    y: 0.95,
    dx: 0.5,
    dz: 0.1
  }], [[4, 0.4], {
    az: 12,
    el: 6,
    dist: 7.6,
    y: 0.95,
    dx: 0.8,
    dz: 0.15
  }], [[4, 0.95], {
    az: -10,
    el: 6,
    dist: 7.8,
    y: 0.95,
    dx: 0.8,
    dz: 0.1
  }], [[5, 0.3], {
    az: 30,
    el: 8,
    dist: 8.5,
    y: 1.25,
    dx: 0.25,
    dz: -0.8
  }], [[5, 0.85], {
    az: 18,
    el: 8,
    dist: 8.5,
    y: 1.2,
    dx: 0.3,
    dz: -0.6
  }], [[6, 0.4], {
    az: 2,
    el: 7,
    dist: 10.0,
    y: 1.1,
    dx: 0.7,
    dz: 0.2
  }], [[7, 0.5], {
    az: 8,
    el: 6,
    dist: 8.0,
    y: 1.0,
    dx: 1.0,
    dz: 0.3
  }], [[8, 0.5], {
    az: 10,
    el: 8,
    dist: 8.6,
    y: 1.2,
    dx: 0.9,
    dz: -0.2
  }], [[9, 0.5], {
    az: 30,
    el: 9,
    dist: 7.8,
    y: 2.0,
    dx: 1.3,
    dz: -0.9
  }], [[10, 0.3], {
    az: 24,
    el: 8,
    dist: 8.4,
    y: 2.5,
    dx: 1.3,
    dz: -0.9
  }], [[11, 0.3], {
    az: 12,
    el: 6,
    dist: 8.6,
    y: 2.8,
    dx: 1.3,
    dz: -1.0
  }], [[12, 0.6], {
    az: 6,
    el: 6,
    dist: 8.2,
    y: 2.8,
    dx: 1.3,
    dz: -1.0
  }]];
  var CAM_ESCOMBRO = [[[13, 0], {
    az: -52,
    el: 8,
    dist: 6.6,
    y: 0.95,
    dx: 0.5,
    dz: -2.85
  }], [[13, 0.3], {
    az: -68,
    el: 12,
    dist: 5.0,
    y: 0.6,
    dx: -0.1,
    dz: -2.95
  }], [[14, 0.25], {
    az: -76,
    el: 10,
    dist: 5.4,
    y: 0.75,
    dx: 0.0,
    dz: -3.1
  }], [[14, 0.9], {
    az: -72,
    el: 10,
    dist: 5.0,
    y: 0.75,
    dx: 0.0,
    dz: -3.1
  }]];
  // la deriva de camara en mano que suma PS (para deshacerla cuando la imagen se congela)
  function deriva(T) {
    return {
      az: 1.4 * Math.sin(T * 0.62) + 0.5 * Math.sin(T * 1.7 + 1),
      el: 0.8 * Math.sin(T * 0.83 + 2),
      d: 1 + 0.012 * Math.sin(T * 0.5 + 0.4)
    };
  }
  function camara(T, b, llaves) {
    var tm = toma(T, b);
    if (tm === 0) return llaves(CAM_MURO);
    if (tm === 1) return llaves(CAM_SUPER);
    var Tf = congela(b),
      r = Object.assign({}, llaves(CAM_ESCOMBRO));
    if (T <= Tf) return r;
    // congelada: la misma camara de Tf (las llaves ya no cambian; se deshace la deriva que sigue)
    var a = deriva(Tf),
      c = deriva(T);
    r.az = (r.az || 0) + a.az - c.az;
    r.el = (r.el || 0) + a.el - c.el;
    r.dist = (r.dist || 5.5) * a.d / c.d;
    return r;
  }

  /* ---------------- encima: la espalda (curva o recta) ---------------- */
  function espalda(pr, J, ang, color, bulto) {
    var a = J.cadera,
      d = J.cuello.clone().sub(a),
      du = d.clone().normalize();
    var r = ang * Math.PI / 180,
      atras = TOR3D.v(-Math.sin(r), 0, -Math.cos(r));
    var n = atras.clone().sub(du.clone().multiplyScalar(atras.dot(du))).normalize();
    var pts = [];
    for (var i = 0; i <= 8; i++) {
      var u = i / 8,
        q = a.clone().add(d.clone().multiplyScalar(u)).add(n.clone().multiplyScalar(0.2 + bulto * Math.sin(Math.PI * u)));
      pts.push(pr([q.x, q.y, q.z]));
    }
    return /*#__PURE__*/React.createElement(B.Puntos, {
      pts: pts,
      color: color,
      sw: 16,
      p: 1
    });
  }
  // el rotulo de arriba (E3.Rot) con su salida
  function Rotulo(props) {
    var T = props.T,
      op = 1 - clamp((T - props.hasta + 0.2) / 0.2, 0, 1);
    if (T < props.cuando || op <= 0.01) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: op
      }
    }, /*#__PURE__*/React.createElement(E3.Rot, {
      T: T,
      text: props.text,
      y: props.y || 262,
      s: props.s || 1,
      cuando: props.cuando,
      tono: props.tono
    }));
  }
  // una lista con vistos: items [{ text, cuando }]
  function Lista(props) {
    var T = props.T,
      items = props.items,
      h = 100 + items.length * 72;
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: props.y || 280,
      w: props.w || 820,
      h: h,
      sombra: props.sombra || 'verde'
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: props.titulo,
      fondo: props.fondo,
      color: props.colorTitulo
    }), items.map(function (it, i) {
      var e = M.pop(T, it.cuando, 0.4),
        y = 132 + i * 72;
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        opacity: e.opacity
      }, /*#__PURE__*/React.createElement("g", {
        transform: 'translate(56 ' + (y - 16) + ') scale(' + e.scale.toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement("circle", {
        cx: 0,
        cy: 0,
        r: 24,
        fill: C.GRN,
        stroke: C.INK,
        strokeWidth: 5
      }), /*#__PURE__*/React.createElement("path", {
        d: "M -11 1 L -3 9 L 12 -8",
        fill: "none",
        stroke: "#ffffff",
        strokeWidth: 7,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })), /*#__PURE__*/React.createElement("text", {
        x: 100,
        y: y,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 46,
        fill: C.INK
      }, it.text));
    }));
  }
  // el contador de likes (el corazon de ZB) que sube hasta 50
  function Contador(props) {
    var T = props.T,
      e = A.junta(M.pop(T, props.cuando, 0.5), A.sale(T, props.hasta));
    if (e.opacity < 0.01) return null;
    var k = clamp((T - props.desde) / (props.llega - props.desde), 0, 1),
      n = Math.round(lerp(props.n0, props.n1, k));
    var pul = T > props.llega ? 1 + 0.18 * Math.exp(-(T - props.llega) / 0.25) * Math.cos((T - props.llega) * 20) : 1;
    var dy = M.life(T, 3, 5);
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        pointerEvents: 'none'
      }
    }, /*#__PURE__*/React.createElement("g", {
      opacity: e.opacity,
      transform: 'translate(' + props.x + ' ' + (props.y + dy).toFixed(1) + ') scale(' + (e.scale * pul).toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement(ZB.Corazon, {
      x: 0,
      y: 0,
      s: 1.55,
      n: String(n)
    })));
  }
  // Longland 2016: el doble de proteina contra lo normal (musculo y grasa)
  function Longland(props) {
    var T = props.T,
      k = Easing.easeOutCubic(clamp((T - props.cuando - 0.3) / 0.9, 0, 1)),
      k2 = Easing.easeOutCubic(clamp((T - props.cuando - 0.6) / 0.9, 0, 1));
    var fila = function (y, label, mus, gra, kk, fuerte) {
      var wm = Math.max(26, 200 * mus / 1.2 * kk),
        wg = Math.max(26, 190 * gra / 4.8 * kk);
      return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("text", {
        x: 30,
        y: y + 42,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 42,
        fill: fuerte ? C.INK : '#5a534b'
      }, label), /*#__PURE__*/React.createElement("rect", {
        x: 230,
        y: y,
        width: wm,
        height: 56,
        rx: 14,
        fill: C.GRN,
        stroke: C.INK,
        strokeWidth: 5
      }), /*#__PURE__*/React.createElement("text", {
        x: 230 + wm + 12,
        y: y + 42,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 38,
        fill: C.GRN,
        opacity: kk
      }, '+' + String(mus).replace('.', ',')), /*#__PURE__*/React.createElement("rect", {
        x: 590,
        y: y,
        width: wg,
        height: 56,
        rx: 14,
        fill: C.YEL,
        stroke: C.INK,
        strokeWidth: 5
      }), /*#__PURE__*/React.createElement("text", {
        x: 590 + wg + 12,
        y: y + 42,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 38,
        fill: C.INK,
        opacity: kk
      }, '−' + String(gra).replace('.', ',')));
    };
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: props.y || 390,
      w: 960,
      h: 390,
      sombra: "verde"
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: "COMIENDO 40 % MENOS \xB7 4 SEMANAS"
    }), /*#__PURE__*/React.createElement("text", {
      x: 230,
      y: 132,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 32,
      fill: "#5a534b",
      letterSpacing: 2
    }, "M\xDASCULO (KG)"), /*#__PURE__*/React.createElement("text", {
      x: 590,
      y: 132,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 32,
      fill: "#5a534b",
      letterSpacing: 2
    }, "GRASA (KG)"), fila(152, 'EL DOBLE', 1.2, 4.8, k, true), fila(236, 'NORMAL', 0.1, 3.5, k2, false), /*#__PURE__*/React.createElement("text", {
      x: 30,
      y: 356,
      fontFamily: FUENTE,
      fontWeight: 600,
      fontSize: 30,
      fill: "#5a534b"
    }, "Longland y col., 2016 \xB7 2,4 contra 1,2 g de prote\xEDna por kg"));
  }
  // los iconos del agarre: barra con discos, barra de dominadas, dos mancuernas
  function IconoAgarre(props) {
    var t = props.tipo,
      sw = 8,
      P2 = {
        stroke: C.INK,
        strokeWidth: 6,
        strokeLinejoin: 'round'
      };
    if (t === 'barra') return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("line", {
      x1: -92,
      y1: 0,
      x2: 92,
      y2: 0,
      stroke: C.INK,
      strokeWidth: sw,
      strokeLinecap: "round"
    }), [-1, 1].map(function (s) {
      return /*#__PURE__*/React.createElement("g", {
        key: s
      }, /*#__PURE__*/React.createElement("rect", _extends({
        x: s > 0 ? 44 : -60,
        y: -46,
        width: 16,
        height: 92,
        rx: 5,
        fill: C.YEL
      }, P2)), /*#__PURE__*/React.createElement("rect", _extends({
        x: s > 0 ? 62 : -74,
        y: -32,
        width: 12,
        height: 64,
        rx: 4,
        fill: C.RED
      }, P2)));
    }));
    if (t === 'dominada') return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("line", {
      x1: -80,
      y1: -50,
      x2: 80,
      y2: -50,
      stroke: C.INK,
      strokeWidth: sw,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("line", {
      x1: -80,
      y1: -50,
      x2: -80,
      y2: 55,
      stroke: C.INK,
      strokeWidth: sw,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("line", {
      x1: 80,
      y1: -50,
      x2: 80,
      y2: 55,
      stroke: C.INK,
      strokeWidth: sw,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M -30 -50 L -18 10 M 30 -50 L 18 10",
      stroke: C.INK,
      strokeWidth: sw,
      strokeLinecap: "round",
      fill: "none"
    }), [-1, 1].map(function (s) {
      return /*#__PURE__*/React.createElement("circle", _extends({
        key: s,
        cx: s * 30,
        cy: -50,
        r: 13,
        fill: C.YEL
      }, P2));
    }), /*#__PURE__*/React.createElement("circle", _extends({
      cx: 0,
      cy: -8,
      r: 18,
      fill: "#ffffff"
    }, P2)));
    return /*#__PURE__*/React.createElement("g", null, [-1, 1].map(function (s) {
      return /*#__PURE__*/React.createElement("g", {
        key: s,
        transform: 'translate(' + s * 48 + ' 0)'
      }, /*#__PURE__*/React.createElement("line", {
        x1: 0,
        y1: -40,
        x2: 0,
        y2: 40,
        stroke: C.INK,
        strokeWidth: sw,
        strokeLinecap: "round"
      }), /*#__PURE__*/React.createElement("rect", _extends({
        x: -22,
        y: -52,
        width: 44,
        height: 18,
        rx: 6,
        fill: C.YEL
      }, P2)), /*#__PURE__*/React.createElement("rect", _extends({
        x: -22,
        y: 34,
        width: 44,
        height: 18,
        rx: 6,
        fill: C.YEL
      }, P2)));
    }));
  }
  function Agarre(props) {
    var T = props.T,
      its = [['barra', 'PESO MUERTO', props.t1], ['dominada', 'DOMINADAS', props.t2], ['mancuernas', 'CAMINAR CON PESO', props.t3]];
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: props.y || 390,
      w: 960,
      h: 300,
      sombra: "amarillo"
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: "SE ENTRENA CON"
    }), its.map(function (q, i) {
      var e = M.pop(T, q[2], 0.42),
        cx = 160 + i * 320,
        dy = M.life(T, 3, 4, i);
      return /*#__PURE__*/React.createElement("g", {
        key: q[0],
        opacity: e.opacity
      }, /*#__PURE__*/React.createElement("g", {
        transform: 'translate(' + cx + ' ' + (160 + dy).toFixed(1) + ') scale(' + e.scale.toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(IconoAgarre, {
        tipo: q[0]
      })), /*#__PURE__*/React.createElement("text", {
        x: cx,
        y: 272,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: i === 2 ? 36 : 40,
        fill: C.INK
      }, q[1]));
    }));
  }
  // carbohidratos (la gasolina) y grasas (la reserva)
  function Energia(props) {
    var T = props.T,
      tm = props.t;
    var comida = function (nombre, x, y, cuando) {
      var Comp = N.COMIDA[nombre],
        e = M.pop(T, cuando, 0.42);
      return /*#__PURE__*/React.createElement("g", {
        opacity: e.opacity,
        transform: 'translate(' + (x + 60) + ' ' + (y + 60) + ') scale(' + e.scale.toFixed(3) + ') translate(-60 -60)'
      }, /*#__PURE__*/React.createElement(Comp, {
        s: 0.5
      }));
    };
    var e1 = M.pop(T, tm.gasolina, 0.4),
      e2 = M.pop(T, tm.reserva, 0.4),
      e3 = M.pop(T, tm.doble, 0.45);
    var Bat = N.ICONOS.bateria;
    var pul = T > tm.doble ? 1 + 0.05 * Math.sin((T - tm.doble) * 7) : 1;
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: props.y || 390,
      w: 960,
      h: 430,
      sombra: "amarillo"
    }, comida('arroz', 24, 34, tm.arroz), comida('cereal', 150, 34, tm.avena), /*#__PURE__*/React.createElement("g", {
      opacity: e1.opacity,
      transform: 'translate(330 96) scale(' + e1.scale.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 14 -58 L -26 8 L 0 8 L -12 60 L 32 -10 L 6 -10 L 22 -58 Z",
      fill: C.YEL,
      stroke: C.INK,
      strokeWidth: 7,
      strokeLinejoin: "round"
    })), /*#__PURE__*/React.createElement("g", {
      opacity: e1.opacity
    }, /*#__PURE__*/React.createElement("text", {
      x: 400,
      y: 104,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 60,
      fill: C.INK
    }, "GASOLINA"), /*#__PURE__*/React.createElement("text", {
      x: 400,
      y: 148,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 32,
      fill: "#5a534b",
      letterSpacing: 1
    }, "CARBOHIDRATOS \xB7 4 KCAL/G")), comida('frutosSecos', 88, 196, tm.mani), /*#__PURE__*/React.createElement("g", {
      opacity: e2.opacity,
      transform: 'translate(330 258) scale(' + e2.scale.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("g", {
      transform: "translate(-60 -60)"
    }, /*#__PURE__*/React.createElement(Bat, {
      s: 0.5,
      p: 1
    }))), /*#__PURE__*/React.createElement("g", {
      opacity: e2.opacity
    }, /*#__PURE__*/React.createElement("text", {
      x: 400,
      y: 268,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 60,
      fill: C.INK
    }, "RESERVA"), /*#__PURE__*/React.createElement("text", {
      x: 400,
      y: 312,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 32,
      fill: "#5a534b",
      letterSpacing: 1
    }, "GRASA \xB7 9 KCAL/G")), /*#__PURE__*/React.createElement("g", {
      opacity: e3.opacity,
      transform: 'translate(480 382) scale(' + (e3.scale * pul).toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: -300,
      y: -34,
      width: 600,
      height: 64,
      rx: 32,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 12,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 36,
      fill: "#ffffff",
      letterSpacing: 2
    }, "9 KCAL CONTRA 4: M\xC1S DEL DOBLE")));
  }
  // las portadas de los videos de Tor (grasas y carbohidratos) que manda a ver en su perfil
  function Portada(props) {
    var T = props.T,
      e = A.junta(M.pop(T, props.cuando, 0.45), A.sale(T, props.hasta));
    if (e.opacity < 0.01) return null;
    var w = 270,
      h = 430,
      dy = M.life(T, 3.2, 6, props.fase || 0),
      Comp = N.COMIDA[props.comida],
      col = props.sombra || C.YEL;
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        pointerEvents: 'none'
      }
    }, /*#__PURE__*/React.createElement("g", {
      opacity: e.opacity,
      transform: 'translate(' + (props.x + w / 2) + ' ' + (props.y + h / 2 + dy).toFixed(1) + ') rotate(' + props.rot + ') scale(' + e.scale.toFixed(3) + ') translate(' + -w / 2 + ' ' + -h / 2 + ')'
    }, /*#__PURE__*/React.createElement("rect", {
      x: 12,
      y: 12,
      width: w,
      height: h,
      rx: 26,
      fill: col,
      stroke: C.INK,
      strokeWidth: 6
    }), /*#__PURE__*/React.createElement("rect", {
      x: 0,
      y: 0,
      width: w,
      height: h,
      rx: 26,
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 7
    }), /*#__PURE__*/React.createElement("rect", {
      x: 18,
      y: 18,
      width: w - 36,
      height: 44,
      rx: 22,
      fill: C.INK
    }), /*#__PURE__*/React.createElement("text", {
      x: w / 2,
      y: 49,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 26,
      fill: "#ffffff",
      letterSpacing: 2
    }, "ENTRENA CON TOR"), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + (w / 2 - 96) + ' 84)'
    }, /*#__PURE__*/React.createElement(Comp, {
      s: 0.8
    })), /*#__PURE__*/React.createElement("rect", {
      x: 16,
      y: 300,
      width: w - 32,
      height: 60,
      rx: 14,
      fill: col,
      stroke: C.INK,
      strokeWidth: 5
    }), /*#__PURE__*/React.createElement("text", {
      x: w / 2,
      y: 342,
      textAnchor: "middle",
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: props.px || 40,
      fill: C.INK
    }, props.titulo), /*#__PURE__*/React.createElement("circle", {
      cx: w / 2,
      cy: 394,
      r: 22,
      fill: C.RED,
      stroke: C.INK,
      strokeWidth: 5
    }), /*#__PURE__*/React.createElement("path", {
      d: 'M ' + (w / 2 - 7) + ' 383 L ' + (w / 2 + 11) + ' 394 L ' + (w / 2 - 7) + ' 405 Z',
      fill: "#ffffff"
    })));
  }

  /* ---------------- el video ---------------- */
  PS.video({
    id: ID,
    voz: ID,
    titulo: 'Apocalipsis fit · Cap. 2: Levanta (fuerza y comida)',
    escenas: ESCENAS,
    hablantes: {
      tor: {
        nombre: 'TOR',
        color: 'amarillo'
      },
      passa: {
        nombre: 'PASSA',
        color: 'verde'
      }
    },
    claves: {
      likes: 'amarillo',
      peso: 'amarillo',
      muerto: 'amarillo',
      redonda: 'rojo',
      cadera: 'verde',
      neutra: 'verde',
      piernas: 'verde',
      'proteína': 'verde',
      'músculo': 'verde',
      agarre: 'amarillo',
      morir: 'rojo',
      'energía': 'amarillo',
      grasa: 'amarillo',
      grasas: 'amarillo',
      perfil: 'amarillo',
      techo: 'rojo',
      sesenta: 'amarillo',
      like: 'amarillo'
    },
    camara: camara,
    cortes: [[2, 0], [13, 0]],
    golpeZoom: 0.06,
    golpes: [[2, 0.78], [5, 0.72], [13, 0.25]],
    zona: function (T, b) {
      if (T < b.f(2, 0)) return [70, 770, 1010, 1380]; // el corazon y el titulo arriba
      if (T < b.f(4, 0.2)) return [70, 420, 1010, 1400];
      if (T < b.f(5, 0.0)) return [70, 720, 1010, 1400]; // la bisagra (lista)
      if (T < b.f(7, 0.0)) return [70, 470, 1010, 1400];
      if (T < b.f(8, 0.0)) return [70, 820, 1010, 1400]; // Longland
      if (T < b.f(9, 0.0)) return [70, 420, 1010, 1400];
      if (T < b.f(10, 0.0)) return [70, 740, 1010, 1400]; // se entrena con
      if (T < b.f(11, 0.0)) return [70, 690, 1010, 1400]; // Leong
      if (T < b.f(13, 0.0)) return [70, 860, 1010, 1400]; // la energia y las portadas
      if (T < b.f(14, 0.2)) return [70, 420, 1010, 1400];
      return [70, 760, 1010, 1400]; // la lista y la votacion (la imagen congelada no se mueve)
    },
    vista: vista,
    lienzo: function (T, b, pr) {
      var r = [],
        J,
        tm = toma(T, b),
        tp = tiemposPollo(b);
      if (tm === 0) {
        // las manos que se agarran
        if (agarrados(T, b)) r.push(/*#__PURE__*/React.createElement(V.Halo, {
          key: "hm",
          T: T,
          c: pr(manoMuro(T, b)),
          r: 70,
          v: 0.8
        }));
        if (b.entre(T, [0, 0.55], [1, 0.2])) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
          key: "gp",
          T: T,
          c: pr('cabeza', 1),
          v: 1
        }));
        return /*#__PURE__*/React.createElement("g", null, r);
      }
      if (tm === 1) {
        // la espalda redonda de Passa (rojo) y la recta de Tor (verde)
        if (b.entre(T, [2, 0.04], [2, 0.5]) || b.entre(T, [3, 0.12], [3, 0.95])) {
          J = TOR3D.esqueleto(passaSuper(T, b, null, 0).pose, 'passa');
          r.push(/*#__PURE__*/React.createElement("g", {
            key: "ep"
          }, espalda(pr, J, b.entre(T, [3, 0], [4, 0]) ? -35 : -90, C.RED, 0.12)));
        }
        var tAt = pal(b, 4, 'atrás', 0.36),
          tEm = pal(b, 4, 'empujas', 0.82);
        if (T > tAt + 0.1 && T < tEm + 0.7) {
          J = TOR3D.esqueleto(torSuper(T, b, null, 0).pose, 'tor');
          r.push(/*#__PURE__*/React.createElement("g", {
            key: "et"
          }, espalda(pr, J, -90, C.GRN, 0)));
        }
        if (b.entre(T, [2, 0.12], [2, 0.55]) || b.entre(T, [3, 0.1], [4, 0.2])) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
          key: "go",
          T: T,
          c: pr('cabeza', 1),
          v: 1
        }));
        // la estanteria cae: polvo y los dos zombis se deshacen
        var tCae = b.f(2, 0.78);
        if (b.entre(T, [2, 0.7], [3, 0.6])) {
          if (T > tCae) A.sonido('golpe', tCae);
          r.push(/*#__PURE__*/React.createElement(V.Polvo, {
            key: "pc",
            T: T,
            c: pr([-2.2, 0.25, -0.4]),
            cuando: tCae,
            n: 30,
            fuerza: 700,
            dura: 1.4,
            color: C.GRY
          }));
          ZG.forEach(function (z0, i) {
            var c = posGancho(i, tCae - b.f(2, 0) + 0.5);
            r.push(/*#__PURE__*/React.createElement(ZB.Deshace, {
              key: 'dg' + i,
              T: T,
              cuando: tCae + 0.02,
              c: pr([c[0], 1.0, c[1]])
            }));
          });
        }
        // el bidon en el aire y el zombi que recibe
        var hit2 = b.f(5, 0.72);
        if (b.entre(T, [5, 0.48], [5, 0.72])) {
          var u = b.k(T, [5, 0.48], [5, 0.72]),
            s1 = pr(arco(SUELTA_B, BLANCO_B, u, 0.9)),
            s0 = pr(arco(SUELTA_B, BLANCO_B, Math.max(0, u - 0.08), 0.9));
          r.push(/*#__PURE__*/React.createElement(V.Lineas, {
            key: "lb",
            T: T,
            c: s1,
            dir: [s0[0] - s1[0], s0[1] - s1[1]],
            v: 0.9,
            largo: 180
          }));
          A.sonido('whoosh', b.f(5, 0.48));
        }
        if (b.entre(T, [5, 0.66], [6, 0.6])) {
          if (T > hit2) A.sonido('golpe', hit2);
          r.push(/*#__PURE__*/React.createElement(ZB.Deshace, {
            key: "d2",
            T: T,
            cuando: hit2 + 0.02,
            c: pr([Z2b[0], 1.1, Z2b[1]])
          }));
        }
        // el pollo en el aire, el zombi que lo recibe en la cara y Tor que lo atrapa
        if (T > tp.sale && T < tp.llega) {
          var q1 = pr(vueloPollo(T, tp, b)),
            q0 = pr(vueloPollo(Math.max(tp.sale, T - 0.06), tp, b));
          r.push(/*#__PURE__*/React.createElement(V.Lineas, {
            key: "lp",
            T: T,
            c: q1,
            dir: [q0[0] - q1[0], q0[1] - q1[1]],
            v: 0.8,
            largo: 150
          }));
          A.sonido('whoosh', tp.sale);
        }
        if (T > tp.pega - 0.1 && T < tp.pega + 1.4) {
          if (T > tp.pega) A.sonido('golpe', tp.pega);
          r.push(/*#__PURE__*/React.createElement(ZB.Deshace, {
            key: "d3",
            T: T,
            cuando: tp.pega + 0.1,
            c: pr([Z3b[0], 1.1, Z3b[1]])
          }));
        }
        if (T > tp.llega - 0.05 && T < tp.llega + 0.3) A.sonido('pop', tp.llega);
        // el biceps de Tor con el pollo
        if (b.entre(T, [6, 0.0], [7, 0.3]) && T > tp.llega + 0.3) r.push(/*#__PURE__*/React.createElement("g", {
          key: "bt"
        }, E3.brilla(T, function (q) {
          return pr(q, 0);
        }, ['m:biceps'], 0.8 * b.k(T, tp.llega + 0.3, tp.llega + 0.55), true, 70)));
        // las manos que agarran al trepar
        var ag = b.k(T, [9, 0.1], [9, 0.2]) * (1 - b.k(T, [9, 0.62], [9, 0.75]));
        if (ag > 0) ['manoI', 'manoD'].forEach(function (n) {
          [0, 1].forEach(function (i) {
            r.push(/*#__PURE__*/React.createElement(V.Halo, {
              key: 'ha' + n + i,
              T: T,
              c: pr(n, i),
              r: 60,
              v: ag
            }));
          });
        });
        return /*#__PURE__*/React.createElement("g", null, r);
      }
      // el escombro: crujido, el bloque cae, polvo
      var tc = tCaida(b),
        Tq = quieto(T, b);
      if (Tq > tc.pega - 0.1 && Tq < tc.pega + 1.6) {
        if (T > tc.pega) A.sonido('golpe', tc.pega);
        r.push(/*#__PURE__*/React.createElement(V.Polvo, {
          key: "pe",
          T: Tq,
          c: pr([BLQ[0], 0.3, BLQ[1]]),
          cuando: tc.pega,
          n: 34,
          fuerza: 760,
          dura: 1.5,
          color: C.GRY
        }));
      }
      if (T > tc.cae && T < tc.pega) {
        var bq = pr([BLQ[0], lerp(4.6, BLQ_Y, b.k(T, tc.cae, tc.pega, Easing.easeInQuad)) + 0.4, BLQ[1]]);
        r.push(/*#__PURE__*/React.createElement(V.Lineas, {
          key: "lc",
          T: T,
          c: bq,
          dir: [0, -1],
          v: 0.9,
          largo: 160
        }));
        A.sonido('whoosh', tc.cae);
      }
      // la espalda recta de Passa (verde) en la bisagra
      if (b.entre(Tq, [14, 0.34], [16, 1.0])) {
        J = TOR3D.esqueleto(passaEscombro(T, b, null, 0).pose, 'passa');
        r.push(/*#__PURE__*/React.createElement("g", {
          key: "ev"
        }, espalda(pr, J, 0, C.GRN, 0)));
      }
      if (b.entre(Tq, [13, 0.3], [14, 0.2])) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
        key: "gt",
        T: Tq,
        c: pr('cabeza', 0),
        v: 1
      }));
      r.push(/*#__PURE__*/React.createElement(ZB.Parpadeo, {
        key: "pa",
        T: Tq,
        base: 0.04
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [],
        tm = toma(T, b),
        tp = tiemposPollo(b),
        Tf = congela(b);
      // la imagen congelada: en gris (todo lo de abajo), con un destello
      if (T > Tf) {
        var kg = clamp((T - Tf) / 0.12, 0, 1);
        r.push(/*#__PURE__*/React.createElement("div", {
          key: "gris",
          style: {
            position: 'absolute',
            inset: 0,
            background: '#808080',
            mixBlendMode: 'saturation',
            opacity: 0.92 * kg
          }
        }));
        r.push(/*#__PURE__*/React.createElement("div", {
          key: "fl",
          style: {
            position: 'absolute',
            inset: 0,
            background: '#ffffff',
            opacity: 0.75 * Math.exp(-(T - Tf) / 0.09)
          }
        }));
        A.sonido('whoosh', Tf);
      }
      // ---- el muro
      r.push(/*#__PURE__*/React.createElement(Contador, {
        key: "co",
        T: T,
        cuando: b.f(0, 0) - 0.6,
        hasta: b.f(0, 0.46),
        desde: b.f(0, 0.04),
        llega: b.f(0, 0.28),
        n0: 47,
        n1: 50,
        x: 540,
        y: 520
      }));
      if (b.entre(T, [0, 0.27], [1, 0.4])) {
        r.push(/*#__PURE__*/React.createElement("svg", {
          key: "cf",
          width: 1080,
          height: 1920,
          style: {
            position: 'absolute',
            left: 0,
            top: 0,
            overflow: 'visible',
            pointerEvents: 'none'
          }
        }, /*#__PURE__*/React.createElement(V.Confeti, {
          T: T,
          desde: b.f(0, 0.28)
        })));
        A.sonido('campana', b.f(0, 0.28));
      }
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r0",
        T: T,
        text: "\xA1*50* LIKES!",
        cuando: b.f(0, 0.28),
        hasta: b.f(1, 0.0),
        s: 1.1
      }));
      r.push(/*#__PURE__*/React.createElement(ZB.Titulo, {
        key: "ti",
        T: T,
        cuando: b.f(0, 0.5),
        hasta: b.f(1, 0.75),
        cap: "CAP\xCDTULO 2 \xB7 LEVANTA",
        y: 530
      }));
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r1",
        T: T,
        text: "A BUSCAR *COMIDA*",
        cuando: b.f(1, 0.45),
        hasta: b.f(2, 0.0)
      }));
      // ---- el super
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r2",
        T: T,
        text: "\xBFPARA QU\xC9 SIRVE EL *PESO MUERTO*?",
        cuando: b.f(2, 0.02),
        hasta: b.f(3, 0.0),
        s: 0.78
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "pum1",
        T: T,
        cuando: b.f(2, 0.78),
        hasta: b.f(2, 0.97),
        text: "\xA1CRASH!",
        color: "rojo",
        x: 430 + M.vibra(T, 26, 4),
        y: 720,
        px: 130
      }));
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r3",
        T: T,
        text: "ESPALDA *REDONDA*",
        tono: "rojo",
        cuando: b.f(3, 0.05),
        hasta: b.f(4, 0.2)
      }));
      if (tm === 1 && b.entre(T, [3, 0.0], [4, 0.3])) {
        var pl = pr('m:lumbar', 1) || pr('cadera', 1);
        r.push(/*#__PURE__*/React.createElement(A.Mal, {
          key: "m1",
          T: T,
          cuando: b.f(3, 0.1),
          hasta: b.f(4, 0.2),
          x: pl[0] - 20,
          y: pl[1] - 70,
          s: 0.45
        }));
      }
      var tAt = pal(b, 4, 'atrás', 0.36),
        tNe = pal(b, 4, 'neutra', 0.5),
        tPe = pal(b, 4, 'pegada', 0.68),
        tEm = pal(b, 4, 'empujas', 0.82);
      r.push(/*#__PURE__*/React.createElement(Lista, {
        key: "bi",
        T: T,
        cuando: tAt - 0.3,
        hasta: b.f(4, 0.96),
        titulo: "BISAGRA DE CADERA",
        fondo: C.YEL,
        colorTitulo: C.INK,
        items: [{
          text: 'CADERA ATRÁS',
          cuando: tAt
        }, {
          text: 'ESPALDA NEUTRA',
          cuando: tNe
        }, {
          text: 'PEGADO AL CUERPO',
          cuando: tPe
        }, {
          text: 'EMPUJA CON LAS PIERNAS',
          cuando: tEm
        }]
      }));
      if (b.entre(T, [4, 0.0], [5, 0.2])) [tAt, tNe, tPe, tEm].forEach(function (t) {
        A.sonido('tin', t);
      });
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r5",
        T: T,
        text: "\xA1A *LANZAR*!",
        cuando: b.f(5, 0.04),
        hasta: b.f(6, 0.0)
      }));
      if (tm === 1 && b.entre(T, [5, 0.6], [6, 0.2])) {
        var z2 = pr([Z2b[0], 1.9, Z2b[1]]);
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "pum2",
          T: T,
          cuando: b.f(5, 0.72),
          hasta: b.f(5, 0.98),
          text: "\xA1PUM!",
          color: "amarillo",
          x: z2[0],
          y: z2[1],
          px: 110
        }));
      }
      if (tm === 1 && T > tp.pega - 0.1 && T < tp.pega + 0.8) {
        var z3 = pr([Z3b[0], 2.0, Z3b[1]]);
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "paf",
          T: T,
          cuando: tp.pega,
          hasta: tp.pega + 0.5,
          text: "\xA1PAF!",
          color: "amarillo",
          x: z3[0],
          y: z3[1],
          px: 100
        }));
      }
      var tPr = pal(b, 6, 'proteína', 0.45),
        tPi = pal(b, 6, 'pierdas', 0.7);
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r6",
        T: T,
        text: "*PROTE\xCDNA*",
        tono: "verde",
        cuando: tPr,
        hasta: b.f(7, 0.0),
        s: 1.1
      }));
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r6b",
        T: T,
        text: "PARA NO PERDER M\xDASCULO",
        tono: "verde",
        cuando: tPi,
        hasta: b.f(7, 0.0),
        y: 372,
        s: 0.72
      }));
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r7",
        T: T,
        text: "EL DOBLE DE *PROTE\xCDNA*",
        tono: "verde",
        cuando: b.f(7, 0.02),
        hasta: b.f(8, 0.0)
      }));
      r.push(/*#__PURE__*/React.createElement(Longland, {
        key: "ll",
        T: T,
        cuando: pal(b, 7, 'doble', 0.4) - 0.2,
        hasta: b.f(8, 0.0),
        y: 390
      }));
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r8",
        T: T,
        text: "\xA1VIENEN *M\xC1S*!",
        tono: "rojo",
        cuando: b.f(8, 0.0),
        hasta: b.f(9, 0.05)
      }));
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r9",
        T: T,
        text: "EL *AGARRE*",
        cuando: b.f(9, 0.05),
        hasta: b.f(10, 0.0)
      }));
      r.push(/*#__PURE__*/React.createElement(Agarre, {
        key: "ag",
        T: T,
        cuando: pal(b, 9, 'entrena', 0.4) - 0.25,
        hasta: b.f(10, 0.0),
        t1: pal(b, 9, 'muerto', 0.55),
        t2: pal(b, 9, 'dominadas', 0.66),
        t3: pal(b, 9, 'caminando', 0.78)
      }));
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r10",
        T: T,
        text: "\u22125 KG = +16 % DE *RIESGO*",
        tono: "rojo",
        cuando: b.f(10, 0.04),
        hasta: b.f(11, 0.0),
        s: 0.9
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "es",
        T: T,
        cuando: pal(b, 10, 'cinco', 0.35) - 0.2,
        hasta: b.f(11, 0.0),
        y: 390,
        w: 900,
        etiqueta: "ESTUDIO \xB7 139.691 PERSONAS",
        autor: "Leong y col., 2015",
        detalle: "\u22125 kg de agarre: +16 % de riesgo de muerte"
      }));
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r11",
        T: T,
        text: "*CARBOS* Y *GRASAS*",
        cuando: b.f(11, 0.03),
        hasta: b.f(12, 0.0)
      }));
      r.push(/*#__PURE__*/React.createElement(Energia, {
        key: "en",
        T: T,
        cuando: b.f(11, 0.06),
        hasta: b.f(12, 0.0),
        y: 390,
        t: {
          arroz: pal(b, 11, 'arroz', 0.16),
          avena: pal(b, 11, 'avena', 0.22),
          gasolina: pal(b, 11, 'gasolina', 0.3),
          mani: pal(b, 11, 'maní', 0.45),
          reserva: pal(b, 11, 'reserva', 0.58),
          doble: pal(b, 11, 'doble', 0.75)
        }
      }));
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r12",
        T: T,
        text: "MIRA MI *PERFIL*",
        cuando: b.f(12, 0.03),
        hasta: b.f(13, 0.0)
      }));
      r.push(/*#__PURE__*/React.createElement(Portada, {
        key: "pg",
        T: T,
        cuando: pal(b, 12, 'grasas', 0.45),
        hasta: b.f(13, 0.0),
        x: 200,
        y: 400,
        rot: -4,
        comida: "aguacate",
        titulo: "GRASAS",
        sombra: C.YEL
      }));
      r.push(/*#__PURE__*/React.createElement(Portada, {
        key: "pc",
        T: T,
        cuando: pal(b, 12, 'carbohidratos', 0.6),
        hasta: b.f(13, 0.0),
        x: 610,
        y: 400,
        rot: 4,
        comida: "arroz",
        titulo: "CARBOHIDRATOS",
        px: 30,
        sombra: C.GRN,
        fase: 1
      }));
      // ---- el escombro
      var tc = tCaida(b);
      if (tm === 2) {
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "crac",
          T: T,
          cuando: tc.cruje,
          hasta: tc.pega,
          text: "\xA1CRAC!",
          color: "rojo",
          x: 540 + M.vibra(T, 30, 5),
          y: 560,
          px: 120
        }));
        if (T > tc.cruje) A.sonido('golpe', tc.cruje);
        var bq = pr([BLQ[0], BLQ_Y + 0.9, BLQ[1]]);
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "pum3",
          T: T,
          cuando: tc.pega,
          hasta: tc.pega + 0.6,
          text: "\xA1PUM!",
          color: "amarillo",
          x: bq[0],
          y: bq[1],
          px: 130
        }));
      }
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r13",
        T: T,
        text: "\xA1EL *TECHO*!",
        tono: "rojo",
        cuando: tc.cruje + 0.05,
        hasta: b.f(14, 0.12),
        s: 1.1
      }));
      var u1 = pal(b, 14, 'cadera', 0.42),
        u2 = pal(b, 14, 'neutra', 0.55),
        u3 = pal(b, 14, 'pegado', 0.68),
        u4 = empuja(b);
      r.push(/*#__PURE__*/React.createElement(Lista, {
        key: "bi2",
        T: T,
        cuando: u1 - 0.35,
        hasta: Tf - 0.05,
        titulo: "BISAGRA DE CADERA",
        fondo: C.YEL,
        colorTitulo: C.INK,
        items: [{
          text: 'CADERA ATRÁS',
          cuando: u1
        }, {
          text: 'ESPALDA NEUTRA',
          cuando: u2
        }, {
          text: 'PEGADO AL CUERPO',
          cuando: u3
        }, {
          text: 'EMPUJA CON LAS PIERNAS',
          cuando: u4
        }]
      }));
      if (b.entre(T, [14, 0.0], [15, 0.2])) [u1, u2, u3, u4].forEach(function (t) {
        A.sonido('tin', t);
      });
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r14",
        T: T,
        text: "\xBFPODR\xC1 *PASSA*?",
        cuando: Tf,
        hasta: b.f(15, 0.4),
        s: 1.1
      }));
      r.push(/*#__PURE__*/React.createElement(Rotulo, {
        key: "r15",
        T: T,
        text: "T\xDA *DECIDES*",
        cuando: b.f(15, 0.4),
        hasta: b.f(17, 0),
        s: 1.1
      }));
      r.push(/*#__PURE__*/React.createElement(ZB.Decide, {
        key: "dc",
        T: T,
        cuando: b.f(15, 0.08),
        y: 390,
        meta: "60",
        si: {
          label: 'MÁS DE 60',
          text: 'PASSA SALVA A TOR'
        },
        no: {
          label: 'MENOS DE 60',
          text: 'TOR SE QUEDA AHÍ'
        }
      }));
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    accion: {
      dur: 4.4,
      pregunta: '¿PASSA SALVA A TOR?',
      habla: 'passa',
      vo: 'Compártelo con tu compañero de supervivencia.'
    },
    colabora: {
      titulo: ['PASSA', 'TRAINER'],
      arroba: '@passa_trainer',
      redes: ['instagram', 'tiktok']
    },
    cierreVo: '¿Quieres ver cómo sigue la historia? Sígueme para más contenido.'
  });
})(window);
