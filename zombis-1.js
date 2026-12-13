/* GENERADO por compilar.js desde zombis-1.jsx — no editar a mano. */
/* ============================================================
   APOCALIPSIS FIT · Capitulo 1: CORRE (la resistencia)
   Plano secuencia con Tor y Passa en una plaza con autos abandonados. Gancho:
   un zombi golpea la pantalla desde adentro (cuarta pared) y Tor lo saca de un
   empujon. Llega Passa ("el Passa los aplasta"), aparece la horda y corren: una
   vuelta a la plaza con la camara que los sigue. Version 2 (diciembre de 2026,
   correcciones de Edgar): un ida y vuelta entre los dos, con Passa que explica
   la parte tecnica (el ritmo suave, las mitocondrias y los capilares, el 4 x 4 y
   la semana) y Tor que la ancla (la base aerobica, el estudio) y lo molesta
   ("¿y por que te ahogas?" "¡porque solo entreno pecho!"). Passa se queda sin
   aire frente a un muro; Tor ya lo salto. El publico decide: si el video pasa de
   50 likes, Tor vuelve por el.
   Evidencia:
   - Helgerud J, Hoydal K, Wang E y col. Aerobic high-intensity intervals improve
     VO2max more than moderate training. Med Sci Sports Exerc. 2007;39(4):665-671
     (4 x 4 min al 90-95 % de la FC max con 3 min de trote al 70 %, 3 veces por
     semana durante 8 semanas: +7,2 % de VO2max; correr suave y continuo, con el
     mismo trabajo total, no lo cambio de forma significativa).
   - Holloszy JO, Coyle EF. Adaptations of skeletal muscle to endurance exercise
     and their metabolic consequences. J Appl Physiol. 1984;56(4):831-838 (mas
     mitocondrias: el musculo usa mas grasa, produce menos lactato y aguanta mas).
   - Andersen P, Henriksson J. Capillary supply of the quadriceps femoris muscle
     of man: adaptive response to exercise. J Physiol. 1977;270(3):677-690 (+20 %
     de capilares con entrenamiento de resistencia).
   - La base aerobica a un ritmo en el que se puede hablar es la prueba del habla
     (talk test) de las guias de intensidad moderada.
   La voz: la graban Victor y Edgar por separado (sincronizar.py --solo y
   dialogo.py, como tor-passa.jsx); voces/zombis-1.js se arma con esa grabacion.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var M = global.M,
    V = global.V,
    E3 = global.E3,
    PS = global.PS,
    P = global.P,
    A = global.REELS.ayudas,
    ZB = global.ZB,
    TOR3D = global.TOR3D;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var R = 4.0; // el radio de la vuelta a la plaza
  var ZONA_TARJETA = [70, 660, 1010, 1330];
  var ESCENAS = [{
    nombre: 'Gancho',
    habla: 'tor',
    dur: 4.4,
    vo: 'Deja de scrollear, el mundo se acabó y ellos ya vienen.'
  }, {
    nombre: 'Llega Passa',
    habla: 'passa',
    dur: 4.4,
    vo: 'Uy, son unos zombis. ¡Qué la Kentucky, mi gente! Los saluda el Passa. El Passa va para eso, amigo. Voy para adelante.'
  }, {
    nombre: 'Son veinte',
    habla: 'tor',
    dur: 2.2,
    vo: 'Passa, son como mil zombis. ¡Corre!'
  }, {
    nombre: 'Aguanta',
    habla: 'passa',
    dur: 4.4,
    vo: '¡Uy, suave, Torvick! ¡Ojo, a la suave, que son bien lentos, pero no se van a cansar, mi hijo! Aquí gana el que más aguante.'
  }, {
    nombre: 'Base aeróbica',
    habla: 'tor',
    dur: 4.0,
    vo: 'Eso vendría siendo la base aeróbica: correr a un ritmo como el que puedas hablar, así como estamos haciendo ahora.'
  }, {
    nombre: 'Mitocondrias',
    habla: 'passa',
    dur: 5.0,
    vo: 'Y ese trote suave te da más mitocondrias, más capilares, que ayudan a que tus músculos usen mejor el oxígeno.'
  }, {
    nombre: 'Te ahogas',
    habla: 'tor',
    dur: 2.0,
    vo: 'Wow, Passa, pero se nota que sabes mucho. ¿Y por qué te ahogas?'
  }, {
    nombre: 'Solo pecho',
    habla: 'passa',
    dur: 2.2,
    vo: '¡Joder, manito! Lo que pasa es que yo solo le doy a pecho, mijo. Solo doy a pecho.'
  }, {
    nombre: 'Uno rápido',
    habla: 'tor',
    dur: 1.8,
    vo: '¡Corre! Uno rápido. ¡Sprint!'
  }, {
    nombre: 'Intervalos',
    habla: 'passa',
    dur: 5.6,
    vo: '¿Viste? Pues eso se entrena en intervalos: cuatro series de cuatro minutos casi a tope, con tres de trote entre una y la otra.'
  }, {
    nombre: 'El estudio',
    habla: 'tor',
    dur: 4.4,
    vo: 'En ocho semanas, eso subió un volumen máximo de oxígeno, un 7% más que trotar suave.'
  }, {
    nombre: 'Tu semana',
    habla: 'passa',
    dur: 3.0,
    vo: 'En tu semana lo puedes aplicar: dos días suaves y uno en intervalo.'
  }, {
    nombre: 'Sin aire',
    habla: 'passa',
    dur: 2.0,
    vo: '¡Espérate, compadre! Me quedé sin aire.'
  }, {
    nombre: 'Tú decides',
    habla: 'tor',
    dur: 5.6,
    vo: 'Tú decides: si este video pasa de 50 likes, vuelvo por Passa. Si no, se las tocará arreglar solo. Tú decides, dale like al video.'
  }];
  function habla(b, T, quien) {
    for (var i = 0; i < ESCENAS.length; i++) if (ESCENAS[i].habla === quien && b.entre(T, [i, 0], [i, 1])) return b.k(T, [i, 0.03], [i, 0.28], Easing.easeInOutSine) * (1 - b.k(T, [i, 0.8], [i, 1], Easing.easeInOutSine));
    return 0;
  }

  /* ---------------- el recorrido ----------------
     s < 0: la recta que viene del centro de la plaza (por ahi llegan los zombis); s >= 0: la vuelta (radio R).
     lado > 0 corre por adentro, < 0 por afuera */
  function camino(s, lado) {
    var x, z, ang;
    if (s < 0) {
      x = 0;
      z = R + s;
      ang = 0;
    } else {
      var th = s / R;
      x = R * Math.sin(th);
      z = R * Math.cos(th);
      ang = 90 + th * 180 / Math.PI;
    }
    var a = ang * Math.PI / 180,
      l = lado || 0;
    return {
      x: x + Math.cos(a) * l,
      z: z - Math.sin(a) * l,
      ang: ang
    };
  }
  // la velocidad de Tor (m/s): trota desde el "¡corre!", sprinta con el zombi rapido y frena en el muro
  function velocidad(T, b) {
    var t0 = b.f(2, 0.62);
    if (T < t0) return 0;
    var v = 2.0 * Easing.easeInOutSine(clamp((T - t0) / 0.7, 0, 1));
    v += 1.6 * b.k(T, [8, 0.6], [8, 0.76]) * (1 - b.k(T, [9, 0.4], [9, 0.9]));
    return v * (1 - b.k(T, [12, 0], [12, 0.3], Easing.easeInQuad));
  }
  var CACHE = {};
  function recorrido(T, b) {
    var key = b.durs.join(',');
    if (CACHE.key !== key) {
      var tab = [],
        s = 0,
        dt = 1 / 60;
      for (var t = 0; t <= b.total + 0.2; t += dt) {
        tab.push(s);
        s += velocidad(t, b) * dt;
      }
      CACHE = {
        key: key,
        tab: tab,
        dt: dt
      };
    }
    var x = Math.max(0, T) / CACHE.dt,
      i = Math.floor(x),
      u = x - i,
      tab = CACHE.tab;
    var a = tab[clamp(i, 0, tab.length - 1)],
      c = tab[clamp(i + 1, 0, tab.length - 1)];
    return a + (c - a) * u;
  }
  // cuanto va Passa detras de Tor (m)
  function retraso(T, b) {
    var l = 0.75 * b.k(T, [2, 0.62], [3, 0.45]);
    l += 1.5 * b.k(T, [6, 0], [7, 0.2]); // "solo entreno pecho": se cansa
    l -= 0.9 * b.k(T, [8, 0.62], [8, 0.82]); // el susto del zombi rapido: sprinta
    l += 0.5 * b.k(T, [11, 0.2], [11, 0.9]);
    l -= 0.45 * b.k(T, [12, 0], [12, 0.4]);
    return l;
  }
  // el estado de la persecucion en T
  function estado(T, b) {
    var sFin = recorrido(b.total, b),
      sMuro = sFin + 0.5;
    var sT = recorrido(T, b),
      sP = Math.min(sT - retraso(T, b), sMuro - 1.65 + 1.15 * b.k(T, [13, 0.02], [13, 0.22], Easing.easeInOutSine));
    // la horda: antes de correr camina hacia Tor por la recta; despues va detras de Passa a una distancia que cambia
    var tr = b.f(2, 0.62),
      t0 = b.f(0, 0.55);
    var antes = function (t) {
      return -7.2 + 0.5 * Math.max(0, t - t0);
    };
    var sH;
    if (T < tr) sH = antes(T);else {
      var sP0 = Math.min(recorrido(tr, b) - retraso(tr, b), sMuro - 1.65),
        g0 = sP0 - antes(tr);
      var brecha = function (t) {
        return g0 + 0.9 * b.k(t, [3, 0], [5, 0.4]) - 2.3 * b.k(t, [6, 0], [7, 0.8]) + 1.7 * b.k(t, [8, 0.62], [10, 0]);
      };
      var g = brecha(T);
      if (T >= b.f(12, 0)) g = brecha(b.f(12, 0)) + (1.35 - brecha(b.f(12, 0))) * b.k(T, [12, 0], [13, 1], Easing.easeInOutSine);
      sH = sP - g;
    }
    // el zombi rapido (escenas 5 a 7)
    var gF = 5.0 - 3.9 * b.k(T, [8, 0], [8, 0.5], Easing.easeOutCubic) + 1.8 * b.k(T, [8, 0.66], [9, 0.6]) + 0.4 * Math.sin(T * 1.7);
    var cae = b.k(T, [11, 0.48], [11, 0.6], Easing.easeInQuad);
    var sF = cae > 0 ? sP - gF + 0.5 * cae : sP - gF;
    return {
      sT: sT,
      sP: sP,
      sH: sH,
      sF: sF,
      sMuro: sMuro,
      muro: camino(sMuro, 0),
      cae: cae
    };
  }

  // corre por el camino: s, carril, fase, cansancio
  function corre(s, lado, o) {
    var c = camino(s, lado);
    var p = TOR3D.correr(s / 1.35 + (o.fase || 0), {
      x: 0,
      z: 0,
      cansancio: o.cansancio || 0,
      largo: o.largo,
      alto: o.alto
    });
    return PS.girar(p, c.ang, c.x, c.z);
  }
  // los zombis de la horda: [atras (m), carril]
  var HORDA = [[0, 0.1], [0.8, -0.55], [1.0, 0.6], [1.7, -0.1], [2.4, 0.5], [2.6, -0.6]];
  var TOR0 = [0.0, R - 0.2],
    PASSA0 = [-0.95, R - 0.05],
    Z0 = [0.28, R + 0.85];

  // la camara: primero llaves (el gancho y la llegada de Passa), despues sigue a los que corren y al final mira el muro
  var LLAVES = [[[0, 0], {
    az: 0,
    el: 0,
    dist: 2.05,
    y: 1.66,
    dx: Z0[0],
    dz: Z0[1]
  }], [[0, 0.3], {
    az: -6,
    el: 2,
    dist: 2.4,
    y: 1.58,
    dx: Z0[0] - 0.12,
    dz: Z0[1] - 0.25
  }], [[0, 0.6], {
    az: 6,
    el: 5,
    dist: 4.4,
    y: 1.2,
    dx: 0,
    dz: R - 0.3
  }], [[0, 1], {
    az: 10,
    el: 10,
    dist: 6.4,
    y: 1.1,
    dx: 0,
    dz: R - 0.9
  }], [[1, 0.5], {
    az: -6,
    el: 6,
    dist: 5.2,
    y: 1.1,
    dx: -0.4,
    dz: R - 0.2
  }], [[2, 0.5], {
    az: 6,
    el: 9,
    dist: 5.8,
    y: 1.1,
    dx: -0.3,
    dz: R - 0.5
  }]];
  function mezclaCam(a, c, k) {
    var r = {};
    ['az', 'el', 'dist', 'y', 'dx', 'dz'].forEach(function (n) {
      var va = a[n] == null ? n === 'y' ? 0.95 : 0 : a[n],
        vc = c[n] == null ? n === 'y' ? 0.95 : 0 : c[n];
      r[n] = va + (vc - va) * k;
    });
    return r;
  }
  function camara(T, b, llaves) {
    var ini = llaves(LLAVES);
    var kT = b.k(T, [2, 0.55], [3, 0.4], Easing.easeInOutSine);
    if (kT <= 0) return ini;
    var X = estado(T, b),
      ct = camino(X.sT, 0.3),
      cp = camino(X.sP, -0.35);
    // de frente y desde afuera de la vuelta: corren hacia la camara y la horda viene detras (los autos quedan al fondo)
    var hz = camino(X.sH - 1.0, 0),
      mx = (ct.x + cp.x) / 2,
      mz = (ct.z + cp.z) / 2;
    var azH = ZB.rumbo([hz.x - mx, hz.z - mz]) + 180 - 16,
      rel = ((azH - ct.ang) % 360 + 540) % 360 - 180;
    var sig = {
      az: ct.ang + rel,
      el: 10,
      dist: 4.5,
      y: 1.05,
      dx: mx + (hz.x - mx) * 0.22,
      dz: mz + (hz.z - mz) * 0.22
    };
    // el muro: de costado (Tor salta), despues de frente: Tor arriba, Passa contra el muro y la horda detras
    var mu = X.muro;
    var lado = {
      az: mu.ang - 78,
      el: 9,
      dist: 6.4,
      y: 1.4,
      dx: mu.x * 0.6 + cp.x * 0.4,
      dz: mu.z * 0.6 + cp.z * 0.4
    };
    var frente = {
      az: mu.ang - 26,
      el: 12,
      dist: 6.0,
      y: 1.65,
      dx: mu.x * 0.55 + cp.x * 0.45,
      dz: mu.z * 0.55 + cp.z * 0.45
    };
    var fin = mezclaCam(lado, frente, b.k(T, [12, 0.75], [13, 0.3], Easing.easeInOutSine));
    sig = mezclaCam(sig, fin, b.k(T, [11, 0.85], [12, 0.45], Easing.easeInOutSine));
    return mezclaCam(ini, sig, kT);
  }
  function vista(T, b, cam, ex) {
    var abreT = ex && ex.abreDe ? ex.abreDe('tor') : 0,
      abreP = ex && ex.abreDe ? ex.abreDe('passa') : 0;
    var X = estado(T, b),
      figs = [];
    var corriendo = b.k(T, [2, 0.6], [2, 0.8], Easing.easeInOutSine);
    var mu = X.muro,
      aM = mu.ang * Math.PI / 180,
      fM = [Math.sin(aM), Math.cos(aM)];
    // ---------------- Tor
    var t = PS.depie(T, {
        x: TOR0[0],
        z: TOR0[1],
        gesto: habla(b, T, 'tor'),
        lado: 1
      }),
      caraT = PS.boca(abreT),
      miraT = 0.9,
      musT = null;
    if (T < b.f(1, 0)) {
      // el empujon al zombi que golpea la pantalla
      var em = b.k(T, [0, 0.3], [0, 0.38], Easing.easeOutCubic) * (1 - b.k(T, [0, 0.46], [0, 0.6], Easing.easeInOutSine));
      if (em > 0) {
        t.cadera = [TOR0[0] + 0.12 * em, 1.0 - 0.04 * em, TOR0[1] + 0.42 * em];
        t.tronco = [12 * em, -14 * em, 0];
        t.manoI = E3.lerp3(t.manoI, [Z0[0] - 0.22, 1.42, Z0[1] - 0.12], em);
        t.manoD = E3.lerp3(t.manoD, [Z0[0] - 0.05, 1.32, Z0[1] - 0.2], em);
        t.codoI = [0.4, -1, 0];
        t.codoD = [0.4, -1, 0];
        t.pieD = [TOR0[0] + 0.2, 0.115, TOR0[1] + 0.45 * em];
        caraT.cejas = 'enojo';
        miraT = 0;
      }
      // "y ellos ya vienen": senala atras con el pulgar
      var at = b.k(T, [0, 0.66], [0, 0.78], Easing.easeOutBack) * (1 - b.k(T, [0, 0.95], [1, 0.15]));
      if (at > 0) {
        t.manoD = E3.lerp3(t.manoD, [TOR0[0] + 0.42, 1.48, TOR0[1] - 0.3], at);
        t.codoD = [0.8, -0.3, 0.2];
        t.tronco = [2, -18 * at, 0];
        caraT.cejas = 'alzadas';
      }
    } else if (T < b.f(2, 0)) {
      // mira a Passa con cara de "¿en serio?" y cruza los brazos
      var cr = b.k(T, [1, 0.5], [1, 0.62]);
      if (cr > 0) {
        t.manoI = E3.lerp3(t.manoI, [TOR0[0] + 0.16, 1.2, TOR0[1] + 0.28], cr);
        t.manoD = E3.lerp3(t.manoD, [TOR0[0] - 0.16, 1.16, TOR0[1] + 0.3], cr);
        t.codoI = [0.6, -0.4, -0.2];
        t.codoD = [0.6, -0.4, -0.2];
      }
      t.cabeza = [0, -28, 0];
      miraT = 0.25;
      caraT.cejas = cr > 0.5 ? 'enojo' : null;
    } else if (T < b.f(2, 0.62)) {
      // "son veinte": senala la horda, detras
      var sn = b.k(T, [2, 0], [2, 0.15], Easing.easeOutBack);
      t.manoD = E3.lerp3(t.manoD, [TOR0[0] + 0.35, 1.5, TOR0[1] - 0.55], sn);
      t.codoD = [0.6, -0.4, 0.4];
      t.tronco = [2, -22 * sn, 0];
      caraT.cejas = 'alzadas';
      caraT.ojos = 'grandes';
    }
    if (corriendo > 0) {
      var ct = corre(X.sT, 0.3, {
        largo: 0.27 + 0.08 * b.k(T, [8, 0.6], [8, 0.76]) * (1 - b.k(T, [9, 0.4], [9, 0.9]))
      });
      t = PS.mezclar(t, ct, corriendo);
      miraT = 0.35;
      if (b.entre(T, [8, 0], [8, 0.62])) {
        caraT.ojos = 'grandes';
        caraT.cejas = 'alzadas';
      }
    }
    // el muro: salta y se sube (escena 8), despues habla desde arriba
    var su = b.k(T, [12, 0.3], [12, 0.72]);
    if (su > 0) {
      var ar = Math.sin(Math.PI * su),
        base = camino(X.sMuro - 0.45, 0),
        alto = 1.3;
      var x0 = base.x,
        z0 = base.z,
        x1 = mu.x,
        z1 = mu.z,
        u = Easing.easeInOutSine(su);
      var cx = x0 + (x1 - x0) * u,
        cz = z0 + (z1 - z0) * u,
        cy = 1.0 + alto * Easing.easeOutCubic(su) + 0.35 * ar;
      var up = {
        cadera: [cx, cy, cz],
        tronco: [20 * ar, mu.ang, 0],
        cabeza: [-10 * ar, 0, 0],
        pieI: [cx - 0.16, cy - 0.885 + 0.3 * ar, cz - 0.1 * fM[1]],
        pieD: [cx + 0.16, cy - 0.885 + 0.38 * ar, cz],
        manoI: [cx - 0.3, cy + 0.55 * (1 - su) + 0.2, cz + 0.25],
        manoD: [cx + 0.3, cy + 0.55 * (1 - su) + 0.2, cz + 0.25],
        rodillaI: [0.1, 0, 1],
        rodillaD: [0.1, 0, 1]
      };
      t = PS.mezclar(t, up, b.k(T, [12, 0.28], [12, 0.36]));
      if (su >= 1) {
        // arriba del muro, de pie, mirando a la camara
        t = PS.depie(T, {
          x: 0,
          z: 0,
          gesto: habla(b, T, 'tor'),
          lado: 1
        });
        t = PS.girar(t, mu.ang - 20, mu.x, mu.z);
        ['cadera', 'pieI', 'pieD', 'manoI', 'manoD'].forEach(function (n) {
          t[n] = [t[n][0], t[n][1] + alto, t[n][2]];
        });
        // "vuelvo por el": senala a Passa abajo; "si no...": se encoge de hombros
        var sp = b.k(T, [13, 0.42], [13, 0.5]) * (1 - b.k(T, [13, 0.62], [13, 0.7]));
        if (sp > 0) {
          var cp = camino(X.sP, -0.35);
          t.manoI = E3.lerp3(t.manoI, [mu.x + (cp.x - mu.x) * 0.3, alto + 1.25, mu.z + (cp.z - mu.z) * 0.3], sp);
          t.codoI = [0.3, -1, 0];
        }
        var hm = b.k(T, [13, 0.74], [13, 0.84], Easing.easeOutBack);
        if (hm > 0) {
          t.hombros = {
            sube: 0.7 * hm
          };
          t.codoI = [1, -0.5, -0.2];
          t.codoD = [1, -0.5, -0.2];
        }
        miraT = sp > 0.5 ? 0.2 : 1;
        if (T < b.f(13, 0)) {
          caraT.cejas = 'alzadas';
        }
      }
    }
    PS.mirarCamara(t, cam, miraT);
    figs.push({
      quien: 'tor',
      pose: t,
      cara: caraT,
      musc: musT
    });

    // ---------------- Passa
    var pv = T >= b.f(1, 0) - 0.1;
    var xp0 = PASSA0[0],
      zp0 = PASSA0[1];
    var pa = PS.depie(T + 1.7, {
        x: xp0,
        z: zp0,
        gesto: habla(b, T, 'passa'),
        lado: -1
      }),
      caraP = PS.boca(abreP, 'recta'),
      miraP = 0.9,
      musP = null;
    if (T < b.f(1, 0.36)) {
      // entra caminando desde la izquierda, sobrado
      var ue = b.k(T, [1, 0], [1, 0.36]);
      pa = PS.caminar(T, [-3.6, R + 0.3], [xp0, zp0], Easing.easeOutQuad(ue));
      if (ue >= 1) pa = PS.depie(T + 1.7, {
        x: xp0,
        z: zp0
      });
      caraP = PS.boca(abreP, 'sonrisa');
    }
    if (b.entre(T, [1, 0.2], [2, 0.1])) {
      // "¡que la Kentucky!" y saca biceps: "el Passa los aplasta"
      var fl = b.k(T, [1, 0.5], [1, 0.68], Easing.easeOutBack) * (1 - b.k(T, [1, 0.94], [2, 0.1]));
      if (fl > 0) {
        pa = PS.mezclar(pa, E3.poseFlex(fl, {
          cadera: [xp0, 1.0, zp0],
          pieI: [xp0 - 0.2, 0.115, zp0 + 0.02],
          pieD: [xp0 + 0.2, 0.115, zp0 + 0.02]
        }), Math.min(1, fl * 1.5));
        musP = {
          biceps: true,
          brillo: 0.4 * fl
        };
      }
      caraP.cejas = 'alzadas';
    }
    if (b.entre(T, [2, 0], [2, 0.62])) {
      // ve la horda: los ojos grandes
      caraP = {
        ojos: 'grandes',
        boca: 'o',
        cejas: 'alzadas'
      };
      pa.cabeza = [6, -40, 0];
      miraP = 0;
      var tiem = 0.012 * Math.sin(T * 50);
      pa.manoI = [xp0 - 0.36, 1.0 + tiem, zp0 + 0.15];
      pa.manoD = [xp0 + 0.36, 1.0 - tiem, zp0 + 0.15];
    }
    if (corriendo > 0) {
      var cans = 0.85 * b.k(T, [6, 0], [7, 0]) * (1 - 0.6 * b.k(T, [8, 0.62], [8, 0.82])) + 0.3 * b.k(T, [11, 0.2], [11, 0.9]);
      pa = PS.mezclar(pa, corre(X.sP, -0.35, {
        fase: 0.5,
        cansancio: cans
      }), corriendo);
      miraP = 0.3;
      if (cans > 0.4) caraP = {
        ojos: 'cerrados',
        boca: abreP > 0.07 ? 'habla' : 'abierta',
        abre: abreP,
        cerrada: 'abierta',
        cejas: 'triste'
      };
      if (b.entre(T, [8, 0], [8, 0.7])) {
        caraP = {
          ojos: 'grandes',
          boca: 'o',
          cejas: 'alzadas'
        };
      }
    }
    if (T >= b.f(12, 0.1)) {
      // sin aire: las manos en las rodillas, mirando arriba a Tor
      var cp2 = camino(X.sP, -0.35),
        apo = b.k(T, [12, 0.1], [12, 0.3], Easing.easeInOutSine),
        resp = 0.03 * Math.sin(T * 9);
      var sinAire = {
        cadera: [0, 0.9 + resp * 0.5, -0.12],
        tronco: [38 + 4 * Math.sin(T * 9), 0, 0],
        cabeza: [-30, 0, 0],
        pieI: [-0.22, 0.115, 0.02],
        pieD: [0.22, 0.115, 0.06],
        manoI: [-0.2, 0.6 + resp, 0.2],
        manoD: [0.2, 0.6 + resp, 0.22],
        codoI: [1, 0, -0.2],
        codoD: [1, 0, -0.2],
        rodillaI: [0.2, 0, 1],
        rodillaD: [0.2, 0, 1]
      };
      sinAire = PS.girar(sinAire, cp2.ang, cp2.x, cp2.z);
      pa = PS.mezclar(pa, sinAire, apo);
      caraP = {
        ojos: 'cerrados',
        boca: abreP > 0.07 ? 'habla' : 'abierta',
        abre: abreP,
        cerrada: 'abierta',
        cejas: 'triste'
      };
      miraP = 0;
      var tp = b.k(T, [13, 0.12], [13, 0.3], Easing.easeInOutSine);
      if (tp > 0) {
        // contra el muro: las manos arriba, intenta subir y no puede
        var bob = 0.07 * Math.max(0, Math.sin(T * 7.5)),
          cpw = camino(X.sP, -0.35);
        var trepa = {
          cadera: [0, 1.0 + bob, 0],
          tronco: [6, 0, 0],
          cabeza: [-24, 0, 0],
          pieI: [-0.2, 0.115, -0.02],
          pieD: [0.2, 0.115 + bob * 0.6, 0.06],
          manoI: [-0.3, 1.36 + bob, 0.3],
          manoD: [0.3, 1.36 + bob, 0.3],
          codoI: [0.6, -1, 0],
          codoD: [0.6, -1, 0],
          _libre: true
        };
        pa = PS.mezclar(pa, PS.girar(trepa, cpw.ang, cpw.x, cpw.z), tp);
        caraP = {
          ojos: 'grandes',
          boca: abreP > 0.07 ? 'habla' : 'o',
          abre: abreP,
          cejas: 'alzadas'
        };
      }
      if (T >= b.f(13, 0.55)) {
        caraP = {
          ojos: 'grandes',
          boca: 'o',
          cejas: 'alzadas'
        };
        pa.cabeza = [0, -60, 0];
      }
    }
    PS.mirarCamara(pa, cam, miraP);
    figs.push({
      quien: 'passa',
      pose: pa,
      cara: caraP,
      musc: musP,
      oculto: !pv
    });

    // ---------------- el zombi del gancho: golpea la pantalla y sale volando de un empujon
    var golpe = Math.max(Math.exp(-Math.pow((T - b.f(0, 0.08)) / 0.09, 2)), Math.exp(-Math.pow((T - b.f(0, 0.2)) / 0.09, 2)));
    var vuela = b.k(T, [0, 0.36], [0, 0.48], Easing.easeOutCubic);
    var z0 = ZB.zombi(Z0[0] + 2.0 * vuela, Z0[1] + 0.3 * vuela, 0, T * 0.9, {
      ataque: golpe
    });
    if (golpe > 0.05) {
      z0.manoI = [Z0[0] - 0.2, 1.5, Z0[1] + 0.75 + 0.15 * golpe];
      z0.manoD = [Z0[0] + 0.2, 1.5, Z0[1] + 0.75 + 0.15 * golpe];
    }
    if (vuela > 0) {
      z0.tronco = [10, 20, -70 * vuela];
      ['cadera', 'manoI', 'manoD'].forEach(function (n) {
        z0[n] = [z0[n][0], z0[n][1] + 0.45 * Math.sin(Math.PI * vuela), z0[n][2]];
      });
    }
    figs.push({
      quien: 'zombi',
      pose: z0,
      ropa: ZB.ROPA[2],
      encuadre: false,
      oculto: T > b.f(0, 0.47)
    });

    // ---------------- el zombi rapido
    var vf = b.entre(T, [8, 0], [11, 0.72]);
    var cf = camino(X.sF, -0.05),
      zf;
    if (X.cae > 0) {
      // se tropieza y cae de cara
      var pc = {
        cadera: [0, 1.0 - 0.75 * X.cae, 0.4 * X.cae],
        tronco: [85 * X.cae, 0, 0],
        cabeza: [20 * X.cae, 0, 0],
        pieI: [-0.15, 0.115 + 0.2 * X.cae, -0.5 * X.cae],
        pieD: [0.15, 0.115 + 0.3 * X.cae, -0.6 * X.cae],
        manoI: [-0.35, 1.2 - 1.1 * X.cae, 0.6 + 0.4 * X.cae],
        manoD: [0.35, 1.2 - 1.1 * X.cae, 0.6 + 0.4 * X.cae],
        _libre: true
      };
      zf = PS.girar(pc, cf.ang, cf.x, cf.z);
    } else {
      zf = TOR3D.correr(T * 2.6, {
        x: 0,
        z: 0,
        largo: 0.32,
        alto: 0.24
      });
      zf.manoI = [-0.22, 1.42, 0.72];
      zf.manoD = [0.22, 1.38, 0.74];
      zf.codoI = [0.4, -1, 0];
      zf.codoD = [0.4, -1, 0];
      zf.cabeza = [-8, 0, 16];
      zf.tronco = [16, zf.tronco[1], zf.tronco[2]];
      zf = PS.girar(zf, cf.ang, cf.x, cf.z);
    }
    figs.push({
      quien: 'zombi',
      pose: zf,
      ropa: ZB.ROPA[1],
      encuadre: false,
      oculto: !vf
    });

    // ---------------- la horda
    HORDA.forEach(function (q, i) {
      var c = camino(X.sH - q[0], q[1]),
        atq = T > b.f(12, 0) ? 0.3 + 0.5 * b.k(T, [13, 0.3], [13, 1]) : 0.15;
      var zp = ZB.zombi(c.x, c.z, c.ang, T * 0.85 + i * 0.37, {
        ataque: atq,
        lado: i % 2 ? -1 : 1
      });
      figs.push({
        quien: 'zombi',
        pose: zp,
        ropa: ZB.ROPA[(i + 3) % ZB.ROPA.length],
        encuadre: false
      });
    });

    // ---------------- la plaza: autos abandonados, un bidon con fuego, el muro
    var objs = [];
    // los autos abandonados en el medio de la plaza (corren alrededor y la horda sale de entre ellos)
    [[-1.75, 0.15, 4, 'rojo', 0], [1.78, -0.25, -8, 'verde', -5]].forEach(function (q, i) {
      objs.push({
        tipo: 'auto',
        id: 'auto' + i,
        p: [q[0], 0, q[1]],
        giro: q[2],
        color: q[3],
        ladea: q[4]
      });
    });
    objs.push({
      tipo: 'bidon',
      id: 'bid',
      p: [1.55, 0.43, 2.35],
      color: 'rojo'
    });
    objs.push({
      tipo: 'fogata',
      id: 'fue',
      p: [1.55, 0.8, 2.35],
      T: T,
      llama: 0.8
    });
    objs.push({
      tipo: 'bidon',
      id: 'bid2',
      p: [-1.45, 0.28, -2.55],
      inclina: 90,
      giro: 70,
      color: 'gris'
    });
    if (T >= b.f(11, 0)) objs.push({
      tipo: 'muro',
      id: 'muro',
      p: [mu.x, 0, mu.z],
      giro: mu.ang,
      ancho: 3.2,
      alto: 1.3
    });
    return {
      figuras: figs,
      objetos: objs,
      escenario: 'calle'
    };
  }
  PS.video({
    id: 'zombis-1',
    titulo: 'Apocalipsis fit · Cap. 1: Corre (resistencia)',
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
      zombis: 'verde',
      kentucky: 'amarillo',
      corre: 'rojo',
      aguante: 'verde',
      aerobica: 'amarillo',
      hablar: 'verde',
      mitocondrias: 'verde',
      capilares: 'verde',
      pecho: 'rojo',
      sprint: 'rojo',
      intervalos: 'amarillo',
      maximo: 'verde',
      oxigeno: 'verde',
      suaves: 'amarillo',
      aire: 'rojo',
      likes: 'rojo'
    },
    camara: camara,
    libre: [[[0, 0], [0, 0.42]]],
    golpes: [[0, 0.08], [0, 0.2], [0, 0.4], [8, 0.05]],
    zona: function (T, b) {
      return T < b.f(2, 0.6) ? [70, 560, 1010, 1330] : ZONA_TARJETA;
    },
    vista: vista,
    lienzo: function (T, b, pr, info) {
      var r = [];
      // los golpes en la pantalla, desde adentro
      if (T < b.f(0, 0.5)) [0.08, 0.2].forEach(function (x, i) {
        var m = pr(i ? 'manoD' : 'manoI', 2);
        r.push(/*#__PURE__*/React.createElement(PS.Toque, {
          key: 'tq' + i,
          T: T,
          cuando: b.f(0, x),
          x: m[0],
          y: m[1]
        }));
      });
      // el zombi del gancho se deshace
      if (b.entre(T, [0, 0.4], [1, 0.6])) r.push(/*#__PURE__*/React.createElement(ZB.Deshace, {
        key: "d0",
        T: T,
        cuando: b.f(0, 0.46),
        c: pr('cabeza', 2)
      }));
      // el zombi rapido: lineas de velocidad; se cae y se deshace
      if (b.entre(T, [8, 0], [9, 0.8])) {
        var zf = pr('cadera', 3),
          pp = pr('cadera', 1);
        r.push(/*#__PURE__*/React.createElement(V.Lineas, {
          key: "lf",
          T: T,
          c: zf,
          dir: [pp[0] - zf[0], pp[1] - zf[1]],
          v: 0.9,
          largo: 200
        }));
      }
      if (b.entre(T, [11, 0.55], [12, 0.4])) r.push(/*#__PURE__*/React.createElement(ZB.Deshace, {
        key: "d1",
        T: T,
        cuando: b.f(11, 0.66),
        c: pr('cadera', 3)
      }));
      // el sudor de Passa
      if (b.entre(T, [6, 0.2], [8, 0.4]) || T >= b.f(12, 0.1)) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
        key: "go",
        T: T,
        c: pr('cabeza', 1),
        v: 1
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [];
      r.push(/*#__PURE__*/React.createElement(ZB.Titulo, {
        key: "ti",
        T: T,
        cuando: b.f(1, 0.08),
        hasta: b.f(1, 0.9),
        cap: "CAP\xCDTULO 1 \xB7 CORRE",
        y: 380
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "ke",
        T: T,
        cuando: b.f(1, 0.31),
        hasta: b.f(1, 0.52),
        text: "\xA1KENTUCKY!",
        color: "amarillo",
        x: 540 + M.vibra(T, 30, 5),
        y: 800,
        px: 120
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "20",
        T: T,
        cuando: b.f(2, 0.3),
        hasta: b.f(2, 0.85),
        text: "\xD71000",
        color: "rojo",
        x: 540 + M.vibra(T, 24, 4),
        y: 560,
        px: 190
      }));
      // el que aguanta
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "ag",
        T: T,
        cuando: b.f(3, 0.86),
        hasta: b.f(4, 0.12),
        text: "\xA1AGUANTA!",
        color: "verde",
        x: 540 + M.vibra(T, 20, 3),
        y: 560,
        px: 130
      }));
      // la base aerobica
      r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
        key: "ba",
        T: T,
        cuando: b.f(4, 0.1),
        hasta: b.f(5, 0.04),
        y: 280,
        w: 800,
        h: 250
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 30,
        y: 58,
        text: "BASE AER\xD3BICA",
        fondo: C.YEL,
        color: C.INK
      }), /*#__PURE__*/React.createElement("text", {
        x: 30,
        y: 136,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 48,
        fill: C.INK
      }, "CORRER SUAVE Y SEGUIDO"), /*#__PURE__*/React.createElement("text", {
        x: 30,
        y: 210,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 48,
        fill: C.GRN
      }, "A UN RITMO EN EL QUE HABLAS")));
      if (b.entre(T, [4, 0.62], [5, 0.04])) r.push(/*#__PURE__*/React.createElement(A.Bien, {
        key: "bab",
        T: T,
        cuando: b.f(4, 0.68),
        hasta: b.f(5, 0.02),
        x: 860,
        y: 300,
        s: 0.55
      }));
      // lo que te da el trote suave (Passa)
      var kc = b.k(T, [5, 0.42], [5, 0.52], Easing.easeOutBack);
      r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
        key: "mi",
        T: T,
        cuando: b.f(5, 0.12),
        hasta: b.f(6, 0.04),
        y: 280,
        w: 820,
        h: 300,
        sombra: "verde"
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 30,
        y: 58,
        text: "EL TROTE SUAVE TE DA",
        fondo: C.YEL,
        color: C.INK
      }), /*#__PURE__*/React.createElement("text", {
        x: 30,
        y: 140,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 56,
        fill: C.GRN
      }, "+ MITOCONDRIAS"), /*#__PURE__*/React.createElement("g", {
        opacity: clamp(kc, 0, 1),
        transform: 'translate(' + (30 + 20 * (1 - clamp(kc, 0, 1))) + ' 0)'
      }, /*#__PURE__*/React.createElement("text", {
        x: 0,
        y: 208,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 56,
        fill: C.GRN
      }, "+ CAPILARES")), /*#__PURE__*/React.createElement("text", {
        x: 30,
        y: 268,
        fontFamily: FUENTE,
        fontWeight: 600,
        fontSize: 28,
        fill: "#5a534b"
      }, "Holloszy y Coyle, 1984 \xB7 Andersen y Henriksson, 1977")));
      // los sprints
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "sp",
        T: T,
        cuando: b.f(8, 0.66),
        hasta: b.f(9, 0.12),
        text: "\xA1SPRINT!",
        color: "rojo",
        x: 540 + M.vibra(T, 26, 4),
        y: 520,
        px: 140
      }));
      // los intervalos 4 x 4 (Passa): cuatro tramos casi a tope y tres de trote
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "44",
        T: T,
        cuando: b.f(9, 0.34),
        hasta: b.f(9, 0.6),
        text: "4 \xD7 4 MIN",
        color: "amarillo",
        y: 520,
        px: 130
      }));
      var ki = b.k(T, [9, 0.62], [9, 0.95]);
      r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
        key: "in",
        T: T,
        cuando: b.f(9, 0.6),
        hasta: b.f(10, 0.06),
        y: 280,
        w: 860,
        h: 290
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 30,
        y: 58,
        text: "INTERVALOS 4 \xD7 4"
      }), [4, 3, 4, 3, 4, 3, 4].map(function (u, i) {
        var x0 = 30 + [0, 4, 7, 11, 14, 18, 21][i] * 32,
          ancho = u * 32 - 6,
          fill = clamp(ki * 7 - i, 0, 1);
        return /*#__PURE__*/React.createElement("g", {
          key: i
        }, /*#__PURE__*/React.createElement("rect", {
          x: x0,
          y: 110,
          width: ancho,
          height: 70,
          rx: 14,
          fill: "#EFEBE4",
          stroke: C.INK,
          strokeWidth: 4
        }), fill > 0.02 ? /*#__PURE__*/React.createElement("rect", {
          x: x0,
          y: 110,
          width: Math.max(28, ancho * fill),
          height: 70,
          rx: 14,
          fill: i % 2 ? C.YEL : C.RED,
          stroke: C.INK,
          strokeWidth: 4
        }) : null);
      }), /*#__PURE__*/React.createElement("g", {
        opacity: ki
      }, /*#__PURE__*/React.createElement("rect", {
        x: 30,
        y: 222,
        width: 30,
        height: 30,
        rx: 15,
        fill: C.RED,
        stroke: C.INK,
        strokeWidth: 4
      }), /*#__PURE__*/React.createElement("text", {
        x: 72,
        y: 248,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 34,
        fill: C.INK
      }, "4 MIN CASI A TOPE"), /*#__PURE__*/React.createElement("rect", {
        x: 430,
        y: 222,
        width: 30,
        height: 30,
        rx: 15,
        fill: C.YEL,
        stroke: C.INK,
        strokeWidth: 4
      }), /*#__PURE__*/React.createElement("text", {
        x: 472,
        y: 248,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 34,
        fill: C.INK
      }, "3 MIN DE TROTE"))));
      // el estudio de los intervalos (Tor)
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "es",
        T: T,
        cuando: b.f(10, 0.08),
        hasta: b.f(11, 0.04),
        autor: "Helgerud y col., 2007",
        detalle: "4 \xD7 4 en 8 semanas: +7 % de VO2 m\xE1ximo"
      }));
      // la semana (Passa)
      var dias = ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
        tipo = {
          0: 'S',
          2: 'I',
          4: 'S'
        };
      var kd = b.k(T, [11, 0.42], [11, 0.86]);
      r.push(/*#__PURE__*/React.createElement(PS.Tarjeta, {
        key: "se",
        T: T,
        cuando: b.f(11, 0.06),
        hasta: b.f(12, 0.08),
        y: 280,
        w: 860,
        h: 290
      }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
        x: 30,
        y: 58,
        text: "TU SEMANA"
      }), dias.map(function (d, i) {
        var x = 78 + i * 117,
          on = tipo[i],
          vis = kd * 7 > i,
          col = on === 'S' ? C.YEL : on === 'I' ? C.RED : '#EFEBE4';
        return /*#__PURE__*/React.createElement("g", {
          key: i
        }, /*#__PURE__*/React.createElement("circle", {
          cx: x,
          cy: 150,
          r: 46,
          fill: vis && on ? col : '#EFEBE4',
          stroke: C.INK,
          strokeWidth: 5
        }), /*#__PURE__*/React.createElement("text", {
          x: x,
          y: 166,
          textAnchor: "middle",
          fontFamily: "'Archivo Black', sans-serif",
          fontSize: 40,
          fill: vis && on === 'I' ? '#ffffff' : C.INK
        }, d));
      }), /*#__PURE__*/React.createElement("g", {
        opacity: kd
      }, /*#__PURE__*/React.createElement("rect", {
        x: 30,
        y: 222,
        width: 30,
        height: 30,
        rx: 15,
        fill: C.YEL,
        stroke: C.INK,
        strokeWidth: 4
      }), /*#__PURE__*/React.createElement("text", {
        x: 72,
        y: 248,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 38,
        fill: C.INK
      }, "SUAVE"), /*#__PURE__*/React.createElement("rect", {
        x: 230,
        y: 222,
        width: 30,
        height: 30,
        rx: 15,
        fill: C.RED,
        stroke: C.INK,
        strokeWidth: 4
      }), /*#__PURE__*/React.createElement("text", {
        x: 272,
        y: 248,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 38,
        fill: C.INK
      }, "INTERVALOS"))));
      // el final lo decide el publico
      r.push(/*#__PURE__*/React.createElement(ZB.Decide, {
        key: "de",
        T: T,
        cuando: b.f(13, 0.2),
        meta: "50",
        si: {
          label: 'MÁS DE 50',
          text: 'TOR VUELVE POR PASSA'
        },
        no: {
          label: 'MENOS DE 50',
          text: 'SE LAS ARREGLA SOLO'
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
      pregunta: '¿TOR VUELVE POR PASSA?',
      habla: 'passa',
      vo: "Ahora compártelo con ese amigo que no corre, mi hijo, pero ni pa' nada."
    },
    colabora: {
      titulo: ['PASSA', 'TRAINER'],
      arroba: '@passa_trainer',
      redes: ['instagram', 'tiktok']
    },
    cierreVo: '¿Quieres ver cómo sigue la historia? Sígueme para más contenido.'
  });
})(window);
