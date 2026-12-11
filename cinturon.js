/* GENERADO por compilar.js desde cinturon.jsx — no editar a mano. */
/* ============================================================
   ¿PARA QUE SIRVE EL CINTURON? — plano secuencia (PT.concepto), con la voz de Victor
   Tor con el cinturon de pesas (cinto: true en la figura): el error (ponerselo para hacer curl),
   como funciona (aire, abdomen contra el cinturon, presion adentro) y cuando usarlo (las series
   pesadas de sentadilla y peso muerto).
   Evidencia:
   - Wassell JT y col. A prospective study of back belts for prevention of back pain and injury.
     JAMA. 2000;284(21):2727-2732 (9.377 trabajadores en 160 tiendas: las fajas de trabajo no
     bajaron las lesiones ni el dolor de espalda). Es la faja de trabajo, no el cinturon de pesas.
   - Harman EA y col. Effects of a belt on intra-abdominal pressure during weight lifting. Med Sci
     Sports Exerc. 1989;21(2):186-190 (el cinturon subio la presion dentro del abdomen).
   - Lander JE, Hundley JR, Simonton RL. The effectiveness of weight-belts during multiple
     repetitions of the squat exercise. Med Sci Sports Exerc. 1992;24(5):603-609.
   - Zink AJ y col. The effects of a weight belt on trunk and leg muscle activity and joint
     kinematics during the squat exercise. J Strength Cond Res. 2001;15(2):235-240 (con cinturon
     la sentadilla fue mas rapida, sin cambiar la tecnica).
   - Kingma I y col. Effect of a stiff lifting belt on spine compression during lifting. Spine.
     2006;31(22):E833-E839 (la compresion de la columna bajo solo cuando inhalaban antes de levantar).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var E3 = global.E3,
    PS = global.PS,
    P = global.P,
    TOR3D = global.TOR3D,
    V = global.V;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var XR = 0,
    ZR = -0.15; // donde hace la sentadilla (la barra en la espalda)
  function aArr(q) {
    return [q.x, q.y, q.z];
  }

  /* sentadilla con barra en la espalda: k 0 arriba .. 1 abajo */
  function sentadilla(k) {
    var e = Easing.easeInOutSine(clamp(1 - k, 0, 1));
    var p = {
      cadera: E3.lerp3([0, 0.5, -0.24], [0, 1.0, 0], e),
      tronco: [38 - 30 * e, 0, 0],
      cabeza: [24 - 18 * e, 0, 0],
      pieI: [-0.24, 0.115, 0.02],
      pieD: [0.24, 0.115, 0.02],
      rodillaI: [0.5, 0, 1],
      rodillaD: [0.5, 0, 1]
    };
    var J = TOR3D.esqueleto(p, 'tor');
    var c = J.cuello.clone().sub(J.fr.clone().multiplyScalar(0.17)).sub(J.d.clone().multiplyScalar(0.06));
    p._barra = aArr(c);
    [-1, 1].forEach(function (s) {
      var m = c.clone().add(J.X.clone().multiplyScalar(s * 0.5));
      p[s < 0 ? 'manoI' : 'manoD'] = aArr(m);
      p[s < 0 ? 'codoI' : 'codoD'] = [0.4, -1, -0.6];
    });
    return p;
  }
  // una linea entera de sentadillas: va a la barra, hace reps y vuelve
  function vistaSentadilla(reps, opciones) {
    var o = opciones || {};
    return function (T, u, r) {
      var ent = Easing.easeInOutSine(clamp(u / 0.12, 0, 1));
      var w = clamp((u - 0.12) / 0.8, 0, 1),
        k = w > 0 && w < 1 ? PS.rep(w * reps) : 0;
      var ps = sentadilla(k);
      r.pose = ent < 1 ? PS.mezclar(r.pose, ps, ent) : ps;
      r.objetos.push({
        tipo: 'barra',
        c: ps._barra,
        eje: [1, 0, 0]
      });
      r.musc = {
        cuadriceps: true,
        gluteos: true,
        abdomen: o.abdomen ? true : undefined,
        brillo: 0.3 * k
      };
      r.mira = 0.2;
      if (o.aire) r.cara = k < 0.15 ? {
        boca: 'o',
        mejillas: true
      } : {
        boca: 'llena',
        mejillas: true
      };
    };
  }

  /* la lata a presion: el abdomen como una lata que se infla (aire adentro + el cinturon afuera) */
  function Presion(props) {
    var T = props.T,
      c = props.c,
      k = props.k;
    if (!c || k <= 0) return null;
    var r = 70 + 26 * k,
      op = Math.min(1, k * 2);
    var flechas = [0, 1, 2, 3, 4, 5].map(function (i) {
      var a = i / 6 * Math.PI * 2 + T * 0.4,
        d0 = r * 0.35,
        d1 = r * (0.8 + 0.1 * Math.sin(T * 5 + i));
      return /*#__PURE__*/React.createElement("line", {
        key: i,
        x1: c[0] + Math.cos(a) * d0,
        y1: c[1] + Math.sin(a) * d0,
        x2: c[0] + Math.cos(a) * d1,
        y2: c[1] + Math.sin(a) * d1,
        stroke: C.YEL,
        strokeWidth: 10,
        strokeLinecap: "round"
      });
    });
    return /*#__PURE__*/React.createElement("g", {
      opacity: op
    }, flechas, /*#__PURE__*/React.createElement("circle", {
      cx: c[0],
      cy: c[1],
      r: r,
      fill: "none",
      stroke: C.INK,
      strokeWidth: 8,
      strokeDasharray: "18 14"
    }));
  }
  var LINEAS = [{
    vo: 'El cinturón no protege tu espalda solo por llevarlo puesto.',
    gesto: 'pesa',
    marca: 'x',
    nombre: 'Gancho'
  }, {
    vo: 'Pero bien usado, sí sirve. Al final te digo cuándo.',
    gesto: 'explica'
  }, {
    vo: 'Con fajas de trabajo lo midieron en más de nueve mil personas: no bajaron las lesiones de espalda.',
    marca: 'x',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Wassell y col., 2000',
      detalle: '9.377 trabajadores · fajas de trabajo'
    }
  }, {
    vo: 'Tomas aire, empujas el abdomen contra el cinturón y sube la presión dentro del abdomen.',
    musc: 'abdomen',
    nombre: 'Cómo funciona',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Harman y col., 1989',
      detalle: 'Con cinturón, más presión en el abdomen'
    },
    lienzo: function (T, u, pr) {
      return /*#__PURE__*/React.createElement(Presion, {
        T: T,
        c: pr('m:abdomen'),
        k: clamp((u - 0.3) / 0.4, 0, 1)
      });
    }
  }, {
    vo: 'Con eso, el tronco queda más firme. Y la sentadilla puede salir más rápida, sin dañar la técnica.',
    marca: 'visto',
    nombre: 'Resultado',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Zink y col., 2001',
      detalle: 'Sentadilla más rápida, misma técnica'
    },
    vista: vistaSentadilla(3)
  }, {
    vo: 'Pero ojo: en un estudio, la carga en la columna solo bajó cuando tomaban aire antes de levantar.',
    nombre: 'El truco',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Kingma y col., 2006',
      detalle: 'Menos carga solo tomando aire antes'
    },
    vista: vistaSentadilla(2, {
      aire: true,
      abdomen: true
    })
  }, {
    vo: 'Úsalo en tus series más pesadas de sentadilla y peso muerto. En curl y en máquinas, no.',
    marca: 'visto',
    nombre: 'Cuándo'
  }, {
    vo: '¿Y tú? ¿Usas cinturón? Te leo en los comentarios.',
    tarjeta: {
      tipo: 'encuesta',
      pregunta: '¿USAS CINTURÓN?',
      a: {
        text: 'SIEMPRE',
        color: 'rojo'
      },
      b: {
        text: 'EN LO PESADO',
        color: 'verde'
      }
    }
  }];
  global.PT.concepto({
    id: 'cinturon',
    titulo: '¿Para qué sirve el cinturón?',
    escenario: 'gym',
    rotulo: 'EL *CINTURÓN*',
    figura: {
      cinto: true
    },
    claves: {
      cinturón: 'amarillo',
      espalda: 'rojo',
      aire: 'verde',
      abdomen: 'amarillo',
      presión: 'amarillo',
      firme: 'verde',
      sentadilla: 'amarillo',
      'muerto.': 'amarillo',
      curl: 'rojo',
      comentarios: 'amarillo'
    },
    lineas: LINEAS,
    accion: {
      dur: 4.2,
      pregunta: '¿USAS CINTURÓN?',
      vo: ''
    }
  });
})(window);
