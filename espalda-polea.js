/* GENERADO por compilar.js desde espalda-polea.jsx — no editar a mano. */
/* ============================================================
   ¿SE PUEDE ENTRENAR ESPALDA SOLO CON UNA POLEA? — plano secuencia (PT.concepto)
   Pedido del autor (diciembre de 2026): la pregunta y despues cinco ejercicios de espalda
   con una sola polea. El dato y su estudio:
   - Haugen y col., 2023 (BMC Sports Sci Med Rehabil 15:103): revision y metaanalisis de 13
     estudios (1016 personas) que compararon pesas libres contra maquinas al menos 6 semanas:
     sin diferencias en hipertrofia (SMD -0,055; p = 0,75). La eleccion queda en preferencia.
   Los cinco: jalon al pecho de rodillas (polea alta, barra), pullover con brazos rectos
   (polea alta, barra), remo sentado en el piso (polea baja, cuerda), face pull (polea a la
   altura de la cara, cuerda) y remo a una mano (polea a media altura, manija).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var E3 = global.E3,
    PS = global.PS,
    P = global.P,
    TOR3D = global.TOR3D;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var PZ = 1.0; // la polea, frente a Tor (mira hacia -z)
  function v3(a, b, k) {
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  }
  function suma(a, b) {
    return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  }
  function hombros(p) {
    var J = TOR3D.esqueleto(p);
    return [[J.hombroI.x, J.hombroI.y, J.hombroI.z], [J.hombroD.x, J.hombroD.y, J.hombroD.z]];
  }
  function medio(p) {
    return v3(p.manoI, p.manoD, 0.5);
  }
  function e(k) {
    return Easing.easeInOutSine(clamp(k, 0, 1));
  }

  /* ---- las cinco poses: k 0 estirado (el inicio) .. 1 contraido ---- */
  // 1. jalon al pecho, de rodillas debajo de la polea alta
  function jalon(k) {
    var z = 0.62,
      q = e(k);
    var p = {
      cadera: [0, 0.56, z],
      tronco: [-6 - 10 * q, 0, 0],
      cabeza: [8 + 6 * q, 0, 0],
      pieI: [-0.15, 0.1, z - 0.41],
      pieD: [0.15, 0.1, z - 0.41],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.1, 0, 1],
      pies: [80, 80],
      hombros: {
        junta: 0.6 * q,
        sube: 0.3 * (1 - q)
      },
      _libre: true
    };
    var h = hombros(p);
    [0, 1].forEach(function (i) {
      var s = i ? 1 : -1,
        L = i ? 'D' : 'I';
      var arriba = [s * 0.29, h[i][1] + 0.7, h[i][2] + 0.2],
        abajo = [s * 0.29, h[i][1] - 0.04, h[i][2] + 0.16];
      p['mano' + L] = v3(arriba, abajo, q);
      p['codo' + L] = [0.7, -1, -0.3];
    });
    return p;
  }
  // 2. pullover con brazos rectos, de pie lejos de la polea, el tronco apenas inclinado
  function pullover(k) {
    var z = 0.0,
      q = e(k);
    var p = {
      cadera: [0, 0.96, z - 0.06],
      tronco: [24 - 4 * q, 0, 0],
      cabeza: [12, 0, 0],
      pieI: [-0.17, 0.115, z + 0.04],
      pieD: [0.17, 0.115, z + 0.04],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.1, 0, 1]
    };
    var h = hombros(p),
      th = (118 - 100 * q) * Math.PI / 180;
    [0, 1].forEach(function (i) {
      var s = i ? 1 : -1,
        L = i ? 'D' : 'I';
      p['mano' + L] = [s * 0.27, h[i][1] - 0.76 * Math.cos(th), h[i][2] + 0.76 * Math.sin(th)];
      p['codo' + L] = [0.3, 0.2, -1];
    });
    return p;
  }
  // 3. remo sentado en el piso: piernas estiradas hacia la polea baja
  function remoPiso(k) {
    var z = 0.02,
      q = e(k);
    var p = {
      cadera: [0, 0.13, z],
      tronco: [22 - 30 * q, 0, 0],
      cabeza: [-10 + 14 * q, 0, 0],
      pieI: [-0.15, 0.1, z + 0.78],
      pieD: [0.15, 0.1, z + 0.78],
      rodillaI: [0.1, 1, 0.3],
      rodillaD: [0.1, 1, 0.3],
      pies: [-20, -20],
      hombros: {
        junta: -0.4 + 1.2 * q
      },
      _libre: true
    };
    var h = hombros(p);
    [0, 1].forEach(function (i) {
      var s = i ? 1 : -1,
        L = i ? 'D' : 'I';
      var lejos = [s * 0.07, h[i][1] - 0.12, h[i][2] + 0.7],
        cerca = [s * 0.17, 0.5, z + 0.2];
      p['mano' + L] = v3(lejos, cerca, q);
      p['codo' + L] = [0.3, -0.2, -1];
    });
    return p;
  }
  // 4. face pull: la cuerda a la cara con los codos altos
  function facePull(k) {
    var z = 0.1,
      q = e(k);
    var p = {
      cadera: [0, 0.98, z - 0.02],
      tronco: [-4, 0, 0],
      cabeza: [0, 0, 0],
      pieI: [-0.18, 0.115, z + 0.16],
      pieD: [0.18, 0.115, z - 0.14],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.1, 0, 1],
      hombros: {
        junta: 0.8 * q
      }
    };
    var h = hombros(p);
    [0, 1].forEach(function (i) {
      var s = i ? 1 : -1,
        L = i ? 'D' : 'I';
      var lejos = [s * 0.07, h[i][1] + 0.02, h[i][2] + 0.72],
        cerca = [s * 0.3, h[i][1] + 0.12, h[i][2] + 0.1];
      p['mano' + L] = v3(lejos, cerca, q);
      p['codo' + L] = [1, 0.5 * q, -0.4];
    });
    return p;
  }
  // 5. remo a una mano (la izquierda, del lado de la camara), de pie con un pie adelante; la derecha en la cintura
  function remoUno(k) {
    var z = 0.12,
      q = e(k);
    var p = {
      cadera: [0, 0.95, z - 0.04],
      tronco: [14, 10 - 22 * q, 0],
      cabeza: [6, -8 + 14 * q, 0],
      pieI: [-0.17, 0.115, z - 0.22],
      pieD: [0.17, 0.115, z + 0.22],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.1, 0, 1],
      manoD: [0.25, 1.0, z + 0.02],
      codoD: [1, 0, -0.3]
    };
    var h = hombros(p);
    p.manoI = v3([-0.16, h[0][1] - 0.16, h[0][2] + 0.72], [-0.24, 1.03, z - 0.08], q);
    p.codoI = [0.2, -0.1, -1];
    return p;
  }
  var EJ = [{
    pose: jalon,
    alto: 2.2,
    agarre: 'barra',
    musc: {
      dorsal: true,
      biceps: 'gris'
    },
    sigue: 'm:dorsal'
  }, {
    pose: pullover,
    alto: 2.2,
    agarre: 'barra',
    musc: {
      dorsal: true,
      triceps: 'gris'
    },
    sigue: 'm:dorsal'
  }, {
    pose: remoPiso,
    alto: 0.32,
    agarre: 'cuerda',
    musc: {
      romboides: true,
      dorsal: true,
      biceps: 'gris'
    },
    sigue: 'm:romboides'
  }, {
    pose: facePull,
    alto: 1.72,
    agarre: 'cuerda',
    musc: {
      deltoides: true,
      trapecio: true,
      romboides: 'gris'
    },
    sigue: 'm:deltoides'
  }, {
    pose: remoUno,
    alto: 1.05,
    agarre: 'manija',
    musc: {
      dorsal: true,
      romboides: 'gris'
    },
    sigue: 'm:dorsal'
  }];
  // la repeticion: tira rapido, aguanta y vuelve lento
  function rep(u) {
    u = u - Math.floor(u);
    if (u < 0.35) return Easing.easeOutCubic(u / 0.35);
    if (u < 0.5) return 1;
    return 1 - Easing.easeInOutSine((u - 0.5) / 0.5);
  }

  // la polea de cada ejercicio (con la cuerda en V o la barra en las manos)
  function polea(n, p, alto) {
    var o = {
      tipo: 'polea',
      p: [0, 0, PZ],
      giro: 180,
      alto: alto
    };
    var m = medio(p);
    if (EJ[n].agarre === 'cuerda') {
      var hacia = [0 - m[0], alto - m[1], PZ - 0.02 - m[2]],
        L = Math.sqrt(hacia[0] * hacia[0] + hacia[1] * hacia[1] + hacia[2] * hacia[2]);
      o.fin = suma(m, [hacia[0] / L * 0.3, hacia[1] / L * 0.3, hacia[2] / L * 0.3]);
      o.manos = [p.manoI, p.manoD];
    } else if (EJ[n].agarre === 'manija') {
      o.fin = suma(p.manoI, [0, 0.05, 0]);
      o.agarre = 'manija';
      o.eje = [0, 1, 0];
    } else {
      o.fin = suma(m, [0, 0.02, 0]);
      o.agarre = 'barra';
      o.eje = [1, 0, 0];
    }
    return o;
  }
  // de pie al lado de la polea (gancho y debate)
  function depie(T, cam, abre, senala) {
    var p = PS.girar(PS.depie(T, {
      gesto: 0.5
    }), -15, -0.7, 0.45);
    if (senala) PS.senalar(p, cam, senala, -1);
    return p;
  }
  var ALTO_DE = [2.2, 2.2, 2.2, 2.2, 0.32, 1.72, 1.05, 1.05];
  var LINEAS = [{
    vo: '¿Se puede entrenar toda la espalda solo con una polea?',
    nombre: 'Gancho',
    gesto: 'duda'
  }, {
    vo: 'La respuesta corta es un sí. Un estudio no encontró diferencias de músculo entre pesas libres y máquinas. Lo que realmente cuenta es el esfuerzo. Puedes hacer los siguientes ejercicios.',
    nombre: 'La revisión',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Haugen y col., 2023',
      detalle: '13 estudios · 1016 personas'
    },
    marca: 'visto'
  }, {
    vo: 'Uno. Jalón al pecho, de rodillas, llevando la barra al pecho y sacando el pecho.',
    nombre: 'Jalón',
    ej: 0,
    tarjeta: {
      tipo: 'paso',
      n: 1,
      titulo: 'JALÓN AL PECHO',
      sub: 'De rodillas · polea alta'
    }
  }, {
    vo: 'Dos. Pullover con brazos rectos, bajando la barra hasta los muslos sin doblar los codos.',
    nombre: 'Pullover',
    ej: 1,
    tarjeta: {
      tipo: 'paso',
      n: 2,
      titulo: 'PULLOVER',
      sub: 'Brazos rectos · polea alta'
    }
  }, {
    vo: 'Tres. Remo sentado en el piso, tirando hacia el ombligo y juntando las escápulas.',
    nombre: 'Remo en el piso',
    ej: 2,
    tarjeta: {
      tipo: 'paso',
      n: 3,
      titulo: 'REMO EN EL PISO',
      sub: 'Polea baja · cuerda'
    }
  }, {
    vo: 'Cuatro. Face pull, llevando la cuerda a la cara con los codos altos.',
    nombre: 'Face pull',
    ej: 3,
    tarjeta: {
      tipo: 'paso',
      n: 4,
      titulo: 'FACE PULL',
      sub: 'A la altura de la cara'
    }
  }, {
    vo: 'Y por último, remo a una mano, llevando el codo hacia atrás pegado al cuerpo.',
    nombre: 'Remo a una mano',
    ej: 4,
    tarjeta: {
      tipo: 'paso',
      n: 5,
      titulo: 'REMO A UNA MANO',
      sub: 'Polea media · manija'
    }
  }, {
    vo: '¿Cuál ejercicio faltó? Te leo en los comentarios.',
    nombre: 'Debate',
    gesto: 'camara'
  }];
  LINEAS.forEach(function (l, j) {
    if (l.ej == null) {
      if (j === 1) l.gesto = 'explica';
      l.vista = function (T, u, r, c) {
        // el gancho y la revision: de pie al lado de la polea; en el debate se para del remo
        var p = depie(T, c.cam, c.abre, j === 7 ? clamp((u - 0.3) / 0.15, 0, 1) * (1 - clamp((u - 0.86) / 0.12, 0, 1)) : 0);
        if (j === 7 && u < 0.2) p = PS.mezclar(remoUno(0), p, e(u / 0.2));
        if (j === 0) {
          var mn = clamp((u - 0.35) / 0.2, 0, 1) * (1 - clamp((u - 0.9) / 0.1, 0, 1));
          p.manoD = v3(p.manoD, [-0.15, 1.35, 0.55], e(mn));
          p.codoD = [0.6, -0.4, 0.3];
        }
        r.pose = p;
        r.absoluta = true;
        r.mira = 0.9;
      };
      return;
    }
    l.gesto = 'explica';
    l.vista = function (T, u, r, c) {
      var ej = EJ[l.ej],
        k = u < 0.16 ? 0 : rep((u - 0.16) * 2.2);
      var p = ej.pose(k);
      // llega desde la pose anterior (se para, se arrodilla, se sienta)
      if (u < 0.16) {
        var antes = l.ej === 0 ? depie(T, c.cam, 0, 0) : EJ[l.ej - 1].pose(0);
        p = PS.mezclar(antes, p, e(u / 0.16));
      }
      r.pose = p;
      r.absoluta = true;
      r.mira = 0.25;
      r.musc = Object.assign({}, ej.musc, {
        brillo: 0.2 + 0.5 * k
      });
      r.cara = k > 0.6 ? {
        cejas: 'enojo',
        boca: 'dientes'
      } : Object.assign({}, PS.boca(c.abre, 'sonrisa'));
    };
  });
  global.PT.concepto({
    id: 'espalda-polea',
    titulo: 'Espalda solo con una polea',
    escenario: 'gym',
    rotulo: '¿ESPALDA CON *UNA POLEA*?',
    claves: {
      polea: 'amarillo',
      sí: 'verde',
      'sí.': 'verde',
      esfuerzo: 'amarillo',
      jalón: 'amarillo',
      pullover: 'amarillo',
      remo: 'amarillo',
      face: 'amarillo',
      pull: 'amarillo',
      comentarios: 'amarillo'
    },
    lineas: LINEAS,
    camara: [[[0, 0], {
      az: -24,
      el: 6,
      dist: 3.3,
      y: 1.45,
      dx: -0.6,
      dz: 0.5
    }], [[0, 0.9], {
      az: -40,
      el: 6,
      dist: 4.4,
      y: 1.3,
      dx: -0.2,
      dz: 0.5
    }], [[1, 0.6], {
      az: -56,
      el: 6,
      dist: 4.6,
      y: 1.25,
      dx: -0.1,
      dz: 0.5
    }], [[2, 0.3], {
      az: -118,
      el: 8,
      dist: 4.4,
      y: 1.15,
      dx: 0,
      dz: 0.75
    }], [[2, 0.8], {
      az: -140,
      el: 8,
      dist: 4.0,
      y: 1.2,
      dx: 0,
      dz: 0.7
    }], [[3, 0.5], {
      az: -104,
      el: 6,
      dist: 4.6,
      y: 1.25,
      dx: 0,
      dz: 0.4
    }], [[4, 0.4], {
      az: -78,
      el: 14,
      dist: 4.4,
      y: 0.6,
      dx: 0,
      dz: 0.45
    }], [[4, 0.85], {
      az: -128,
      el: 14,
      dist: 4.0,
      y: 0.65,
      dx: 0,
      dz: 0.4
    }], [[5, 0.5], {
      az: -150,
      el: 6,
      dist: 4.0,
      y: 1.4,
      dx: 0,
      dz: 0.5
    }], [[6, 0.5], {
      az: -112,
      el: 6,
      dist: 4.4,
      y: 1.25,
      dx: 0,
      dz: 0.5
    }], [[7, 0.6], {
      az: -30,
      el: 6,
      dist: 4.0,
      y: 1.35,
      dx: -0.3,
      dz: 0.4
    }], [[7, 1], {
      az: -22,
      el: 6,
      dist: 3.6,
      y: 1.4,
      dx: -0.4,
      dz: 0.4
    }]],
    libre: [[[0, 0], [0, 0.85]]],
    vista: function (T, b, cam, ex, out, j, u) {
      // la polea cambia de altura en el arranque de cada ejercicio
      var alto = ALTO_DE[j];
      if (j >= 2 && j <= 6 && u < 0.16) alto = ALTO_DE[j - 1] + (ALTO_DE[j] - ALTO_DE[j - 1]) * e(u / 0.12);
      var n = LINEAS[j].ej,
        fig = out.figuras[0];
      if (n != null && fig && fig.pose && fig.pose.manoI && u >= 0.12) out.objetos.push(polea(n, fig.pose, alto));else out.objetos.push({
        tipo: 'polea',
        p: [0, 0, PZ],
        giro: 180,
        alto: alto,
        fin: [0, alto - 0.7, PZ - 0.18],
        agarre: j === 7 ? 'manija' : 'barra',
        eje: [1, 0, 0]
      });
    },
    lienzo: function (T, b, pr) {
      // el musculo que trabaja late en la repeticion
      var j = -1;
      for (var q = 2; q <= 6; q++) if (b.entre(T, [q, 0.2], [q, 1])) j = q;
      if (j < 0) return null;
      var c = pr(EJ[LINEAS[j].ej].sigue);
      return c ? /*#__PURE__*/React.createElement(global.V.Destellos, {
        T: T,
        c: c,
        r: 120,
        n: 4
      }) : null;
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUÁL FALTÓ?',
      vo: ''
    }
  });
})(window);
