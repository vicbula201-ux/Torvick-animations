/* GENERADO por compilar.js desde cinturon.jsx — no editar a mano. */
/* ============================================================
   ¿PARA QUE SIRVE EL CINTURON? — plano secuencia (PT.concepto), con la voz de Victor
   Tor con el cinturon de pesas (cinto: true en la figura): no es una faja, como funciona (aire,
   abdomen contra el cinturon, presion adentro), lo que midieron (1989 y 2001), cuando usarlo (las
   series pesadas) y cuando no (curl, maquinas, calentamiento), que no es magico (las fajas de
   trabajo) y la recomendacion (apretar primero sin cinturon). El guion es lo que grabo Victor.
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
     2006;31(22):E833-E839 (la compresion de la columna bajo solo cuando inhalaban antes de levantar;
     no entro en el guion grabado).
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
  var A = global.REELS.ayudas;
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
    vo: '¿Para qué sirve realmente el cinturón que se pone la gente en el gimnasio?',
    gesto: 'duda',
    nombre: 'Gancho'
  }, {
    vo: 'Para empezar, no es una faja para la barriga y ponértelo no te va a proteger la espalda solo por llevarlo.',
    nombre: 'No es una faja'
  }, {
    vo: 'Funciona de la siguiente manera. Tomas aire, empujas el abdomen contra el cinturón y sube la presión dentro de tu abdomen.',
    musc: 'abdomen',
    nombre: 'Cómo funciona',
    lienzo: function (T, u, pr) {
      return /*#__PURE__*/React.createElement(Presion, {
        T: T,
        c: pr('m:abdomen'),
        k: clamp((u - 0.62) / 0.3, 0, 1)
      });
    }
  }, {
    vo: 'Esa presión hace que tu tronco sea más rígido. En estudios de 1989 y 2001 se demostró que con el cinturón la sentadilla salió más rápida y más firme.',
    nombre: 'Resultado',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Harman 1989 · Zink 2001',
      detalle: 'Más presión adentro y sentadilla más rápida'
    },
    vista: vistaSentadilla(3, {
      abdomen: true
    })
  }, {
    vo: 'Úsalo en tus series más pesadas de sentadilla, peso muerto o press militar, cuando ya mueves mucho peso a pocas repeticiones.',
    nombre: 'Cuándo',
    tarjeta: {
      tipo: 'paso',
      n: '✓',
      titulo: 'TUS SERIES MÁS PESADAS',
      sub: 'MUCHO PESO, POCAS REPETICIONES',
      color: 'verde'
    },
    vista: vistaSentadilla(2)
  }, {
    vo: 'En un curl, en máquinas o en el calentamiento, el cinturón no te va a aportar nada.',
    gesto: 'pesa',
    nombre: 'Cuándo no'
  }, {
    vo: 'Y no creas que esto es mágico. En un estudio del año 2000 se encontró que los trabajadores que utilizaban faja todo el día no bajaron sus lesiones de espalda.',
    nombre: 'No es mágico',
    tarjeta: {
      tipo: 'estudio',
      autor: 'Wassell y col., 2000',
      detalle: '9.377 trabajadores con faja: las mismas lesiones'
    }
  }, {
    vo: 'Mi recomendación, primero aprende a apretar el abdomen sin cinturón y después el cinturón te va a dar más valor agregado.',
    musc: 'abdomen',
    nombre: 'Mi recomendación',
    tarjeta: {
      tipo: 'paso',
      n: '1',
      titulo: 'APRIETA SIN CINTURÓN',
      sub: 'DESPUÉS, CON CINTURÓN',
      color: 'verde'
    }
  }, {
    vo: '¿Y tú ya has utilizado cinturón? Te leo en los comentarios.',
    tarjeta: {
      tipo: 'encuesta',
      pregunta: '¿YA USASTE CINTURÓN?',
      a: {
        text: 'SÍ',
        color: 'verde'
      },
      b: {
        text: 'TODAVÍA NO',
        color: 'rojo'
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
      faja: 'rojo',
      espalda: 'rojo',
      aire: 'verde',
      abdomen: 'amarillo',
      presión: 'amarillo',
      rígido: 'verde',
      rápida: 'verde',
      firme: 'verde',
      sentadilla: 'amarillo',
      pesadas: 'verde',
      curl: 'rojo',
      nada: 'rojo',
      mágico: 'rojo',
      recomendación: 'verde',
      comentarios: 'amarillo'
    },
    lineas: LINEAS,
    // las X y los vistos donde se dicen (no a la fraccion fija de la plantilla)
    golpes: [[1, 0.76], [5, 0.74], [6, 0.8]],
    zona: function (T, b) {
      if (b.entre(T, [1, 0.12], [1, 0.58])) return [70, 660, 1010, 1330];
      return null;
    },
    encima: function (T, b) {
      var r = [];
      var opF = 1 - b.k(T, [1, 0.5], [1, 0.56]);
      if (b.entre(T, [1, 0.1], [1, 0.57])) r.push(/*#__PURE__*/React.createElement("div", {
        key: "faja",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: opF
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "NO ES UNA *FAJA*",
        y: 470,
        s: 1.1,
        cuando: b.f(1, 0.18),
        tono: "rojo"
      })));
      [[1, 0.76, 'x', 0], [3, 0.86, 'v', 1], [4, 0.2, 'v', 1], [5, 0.74, 'x', 0], [6, 0.8, 'x', 1], [7, 0.6, 'v', 1]].forEach(function (m, i) {
        if (!b.entre(T, [m[0], m[1] - 0.05], [m[0], 1])) return;
        var Marca = m[2] === 'x' ? A.Mal : A.Bien;
        r.push(/*#__PURE__*/React.createElement(Marca, {
          key: 'm' + i,
          T: T,
          cuando: b.f(m[0], m[1]),
          hasta: b.f(m[0], 0.97),
          x: 860,
          y: m[3] ? 1180 : 900,
          s: m[2] === 'x' ? 0.55 : 0.6,
          borde: m[2] !== 'x'
        }));
      });
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    accion: {
      dur: 4.2,
      pregunta: '¿YA USASTE CINTURÓN?',
      vo: ''
    }
  });
})(window);
