/* GENERADO por compilar.js desde largos/habitos-grasa/plan.jsx — no editar a mano. */
/* ============================================================
   8 HABITOS PARA PERDER GRASA — el plan: que se ve en cada momento.
   Los tiempos salen de la voz: t('frase', desde) da el segundo del corte.
   Las escenas estan en escenas.jsx, escenas2.jsx y escenas3.jsx (window.HG).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var L = global.LARGOS,
    E = L.E,
    K = L.K,
    HG = global.HG,
    p = L.plan;
  var ID = 'habitos-grasa';
  var t = L.buscador(ID);
  var Easing = global.Easing;
  var CORTE = (global.CORTES || {})[ID] || {
    saltos: [],
    dur: 1413.8
  };
  var FIN = CORTE.dur;
  var clip = function (n) {
    return K.clip(ID, n);
  };
  var CARA = [0.48, 0.39];
  var TIT = [1830, 470];

  /* ---------------- ayudas ---------------- */

  function dice(frase, desde, dur, o) {
    var a = t(frase, desde);
    return p.texto(a - 0.05, a + (dur || 2), o && o.txt || frase, o);
  }
  var CAMS = [];
  function cam(ini, fin, o) {
    var b = p.camara(ini, fin, o);
    CAMS.push(b);
    return b;
  }
  function golpe(a, b, zoom, foco) {
    return cam(a, b, {
      zoom: zoom || 1.2,
      foco: foco || CARA,
      mov: 'golpe'
    });
  }
  function suave(a, b, zoom, foco) {
    return cam(a, b, {
      zoom: zoom || 1.15,
      foco: foco || CARA,
      mov: 'suave'
    });
  }
  function empuje(a, b, cuanto, zoom) {
    return cam(a, b, {
      zoom: zoom || 1,
      mov: 'empuje',
      cuanto: cuanto || 0.08,
      foco: CARA
    });
  }
  function esc(ini, fin, C, props, o) {
    return p.escena(ini, fin, C, props, o);
  }
  // capitulo: la grilla de los 8 habitos y la camara entra en el que sigue
  function capit(n, desde, titulo, marcadas, o) {
    var a = t('Capítulo ' + n, desde) - 0.12,
      tt = t(o.dice, a);
    return Object.assign(p.escena(a, a + 0.1 + (o.fin - a), K.EscCapGrilla, {
      n: n,
      habitos: HG.HABITOS,
      titulo: titulo,
      marcadas: marcadas,
      cTitulo: tt,
      tiempos: o.tiempos,
      sub: o.sub,
      cSub: o.cSub,
      fs: o.fs,
      espera: Math.max(0.35, tt - a - 0.85)
    }, {
      entra: 'sube',
      sale: o.sale || 'zoom'
    }), {
      capitulo: true
    });
  }

  // cortes de la toma: uno si y uno no cambia el encuadre (el salto se siente a proposito)
  function encuadres(desde, hasta, reservados) {
    var out = [],
      s = CORTE.saltos.filter(function (x) {
        return x >= desde && x <= hasta;
      }),
      dentro = false;
    for (var i = 0; i < s.length; i++) {
      if (i > 0 && s[i] - s[i - 1] < 2.2) continue;
      dentro = !dentro;
      if (!dentro) continue;
      var fin = hasta;
      for (var j = i + 1; j < s.length; j++) if (s[j] - s[i] >= 2.2) {
        fin = s[j];
        break;
      }
      var choca = reservados.some(function (b) {
        return b.ini < fin && b.fin > s[i];
      });
      if (!choca) out.push(p.camara(s[i], fin, {
        zoom: 1.12,
        foco: [CARA[0], 0.42],
        mov: 'empuje',
        cuanto: 0.03
      }));
    }
    return out;
  }
  var B = [];
  function pon() {
    for (var i = 0; i < arguments.length; i++) B.push(arguments[i]);
  }

  /* ---------------- 0:00 · introduccion ---------------- */

  var iSi = t('mantener ese físico'),
    iNo = t('otras personas');
  pon(golpe(0, iSi - 0.9, 1.12), dice('¿Por qué hay personas', 0, 1.6, {
    marcadas: ['personas'],
    txt: '¿Por qué hay personas'
  }), esc(t('consiguen perder grasa') + 0.9, t('la realidad es') - 0.05, HG.EscPersonas, {
    cSi: t('consiguen perder grasa') + 1.0,
    cSiFin: iNo - 0.1,
    cMantiene: t('durante años') - 0.1,
    cNo: iNo + 0.2,
    cNoFin: t('Será que') - 0.1,
    cIntenta: t('lo intentan') + 0.2,
    cGen: t('genética') - 0.1,
    cDis: t('disciplina') - 0.1,
    cTie: t('tiempo libre') - 0.1
  }, {
    camara: 'pip'
  }));
  var iReal = t('la realidad es');
  pon(esc(iReal, t('queremos resultados') - 0.02, K.EscToma, {
    tomas: [{
      clip: clip('papitas'),
      origen: '50% 40%'
    }],
    titulo: {
      txt: 'los hábitos de siempre',
      c: t('aquellos hábitos') + 0.1,
      marcadas: ['siempre'],
      y: 900,
      tam: 1.15
    },
    rotulos: [{
      txt: 'El físico de siempre',
      x: 960,
      y: 1000,
      c: t('tener nuestro físico') + 0.2,
      fondo: 'rojo',
      tam: 1.2
    }]
  }, {
    entra: 'desliza',
    sale: 'sube'
  }), esc(t('queremos resultados') + 0.02, t('te lo digo') - 0.1, HG.EscMismas, {
    cRes: t('queremos resultados') + 0.2,
    cMismas: t('prácticamente las mismas')
  }, {
    camara: 'pip'
  }));
  var iMi = t('incluso a mí');
  pon(suave(iMi - 0.2, t('es por eso que en este') - 0.1, 1.16), p.titular(iMi, t('conociendo muchos') - 0.1, 'Incluso\na mí', {
    lado: 'der',
    pos: TIT,
    marcadas: ['mí']
  }), p.etiqueta(t('profesional de deporte') - 0.05, t('me ha pasado') + 0.9, 'Profesional del deporte', {
    pos: [1830, 700],
    ancla: 'der',
    dir: 'ninguna',
    fondo: 'amarillo'
  }));
  var iOcho = t('8 hábitos');
  pon(golpe(iOcho - 0.1, t('que dice la ciencia') - 0.3, 1.16), p.detras(iOcho - 0.05, t('que dice la ciencia') - 0.45, '8 HÁBITOS', {
    color: 'amarillo',
    y: 196
  }), esc(t('que dice la ciencia') - 0.15, t('a tu estilo de vida Porque') + 0.4, HG.EscOcho, {
    cCiencia: t('dice la ciencia'),
    cAplicar: t('cómo implementarlos') - 0.1
  }, {
    camara: 'pip'
  }), empuje(t('de nada sirve') - 0.2, t('Acompáñame') - 0.02, 0.1), p.texto(t('mantenerlo como') - 0.05, t('Acompáñame') - 0.05, 'mantenerlo como estilo de vida', {
    marcadas: ['estilo', 'de', 'vida']
  }), golpe(t('Acompáñame'), t('Capítulo 1') + 0.2, 1.22));

  /* ---------------- habito 1 ---------------- */

  var c1 = t('primero tienes que entender');
  pon(capit(1, 58.2, 'Aprende a gestionar tu balance energético', ['balance', 'energético'], {
    dice: 'gestionar tu balance',
    fin: c1 - 0.12,
    fs: 96
  }), esc(c1, t('perder grasa necesitamos') - 0.05, HG.EscCuerpo, {
    cPeso: t('perder peso'),
    cPerder: t('perder peso'),
    cNoNec: t('no necesariamente significa'),
    cGrasa1: t('significa perder grasa') + 0.4,
    cComp: t('Tu peso corporal'),
    cMus: t('músculos', 75.4),
    cGra: t('grasa', t('músculos', 75.4)),
    cHue: t('huesos'),
    cAgu: t('agua', 77.4),
    cOtr: t('otros tejidos'),
    cObjetivo: t('precisamente nuestro'),
    cReducir: t('reducir nuestro'),
    cPreserva: t('preservando la mayor')
  }, {
    camara: 'pip'
  }));
  var dc = t('déficit calórico');
  pon(golpe(dc - 0.1, t('Imagina que tu cuerpo') - 0.1, 1.18), esc(t('Imagina que tu cuerpo') + 0.1, t('Ahora bien') - 0.1, HG.EscCuenta, {
    cIng: t('representan tus ingresos') - 0.4,
    cGas: t('las calorías que gastas') + 0.2,
    cMas: t('gastas más energía'),
    cReserva: t('recurre a sus reservas'),
    cAdiposo: t('tejido adiposo')
  }, {
    entra: 'desliza',
    sale: 'desliza'
  }), esc(t('Ahora bien') + 0.1, t('No necesariamente', 116) + 1.55, HG.EscGramera, {
    cPesar: t('pesar absolutamente') - 0.2,
    cNo: t('No necesariamente', 118) - 0.1
  }, {
    entra: 'desliza',
    sale: 'sube'
  }), esc(t('No necesariamente', 118) + 1.57, t('Puedes acompañarlo') - 0.05, HG.EscPlato, {
    cHarvard: t('plato harvard'),
    cMitad: t('la mitad de tu plato') - 0.1,
    cFru: t('frutas y verduras') - 0.1,
    cProt: t('una cuarta parte') - 0.05,
    cCer: t('la otra cuarta parte')
  }, {
    entra: 'sube',
    sale: 'iris'
  }), esc(t('Puedes acompañarlo'), t('Tampoco es necesario') - 0.05, K.EscToma, {
    tomas: [{
      clip: clip('agua-aguacate')
    }],
    rotulos: [{
      txt: 'Agua',
      x: 520,
      y: 930,
      c: t('agua', 139.6),
      tam: 1.6,
      fondo: 'blanco'
    }, {
      txt: 'Grasas saludables',
      x: 1240,
      y: 930,
      c: t('grasas saludables') - 0.3,
      tam: 1.6,
      fondo: 'amarillo'
    }]
  }, {
    entra: 'zoom',
    sale: 'desliza'
  }), esc(t('Tampoco es necesario'), t('necesitas castigarte') - 0.35, HG.EscSemanaComida, {
    cPizza: t('la pizza'),
    cHamb: t('hamburguesas') - 0.1,
    cNoNec: t('cualquier otra comida'),
    cOcas: t('incluirlas ocasionalmente'),
    cPorc: t('pequeñas porciones') - 0.1,
    cConj: t('el conjunto')
  }, {
    entra: 'desliza',
    sale: 'iris'
  }));
  var so = t('sostenibilidad', 165);
  pon(p.texto(t('necesitas castigarte') - 0.3, t('para conseguir los resultados') - 0.1, 'No necesitas castigarte ni pasar hambre', {
    marcadas: ['castigarte', 'hambre']
  }), empuje(t('quiero que recuerdes'), so - 0.12, 0.12), p.texto(t('quiero que recuerdes') - 0.05, t('a continuación durante') - 0.05, 'quiero que recuerdes esta palabra', {
    marcadas: ['palabra']
  }), golpe(so - 0.05, t('Capítulo 2') + 0.2, 1.1), p.detras(so - 0.05, t('Capítulo 2') - 0.25, 'SOSTENIBILIDAD', {
    color: 'amarillo',
    y: 196
  }));

  /* ---------------- habito 2 ---------------- */

  var c2 = t('La proteína cumple');
  pon(capit(2, 174.8, 'Prioriza la proteína en tus comidas', ['proteína'], {
    dice: 'Prioriza la proteína',
    fin: c2 - 0.12,
    sale: 'iris'
  }), empuje(c2, t('la primera es ayudarte') - 0.2, 0.08), p.titular(t('muchas funciones') - 0.1, t('la primera es ayudarte') - 0.35, '3\nfunciones', {
    lado: 'der',
    pos: TIT,
    marcadas: ['3']
  }), esc(t('la primera es ayudarte') - 0.05, t('La segunda es') - 0.1, HG.EscCasa, {
    cConservar: t('conservar tu masa') - 0.1,
    cCasa: t('es una casa') - 0.2,
    cAmino: t('los aminoácidos') - 0.05,
    cLadr: t('ladrillos'),
    cRep: t('reparar y mantener') - 0.05,
    cMant: t('mantener la estructura') - 0.05
  }, {
    entra: 'desliza',
    sale: 'sube'
  }), esc(t('La segunda es') - 0.05, t('Y la tercera') - 0.05, HG.EscSaciedad, {
    cSac: t('la saciedad') - 0.1,
    cDura: t('la saciedad') + 0.9,
    cDuraFin: t('Y la tercera') - 1.3
  }, {
    entra: 'sube',
    sale: 'sube'
  }), esc(t('Y la tercera'), t('Esto no significa que consumir') - 0.1, HG.EscTermico, {
    cEfecto: t('efecto térmico') - 0.1,
    cDig: t('digerir'),
    cAbs: t('absorber'),
    cMet: t('metabolizar'),
    cCaso: t('caso de la proteína') - 0.1,
    cVeinte: t('un 20') - 0.05,
    cTreinta: t('30%')
  }, {
    entra: 'sube',
    sale: 'desliza'
  }));
  var nm = t('Esto no significa que consumir');
  pon(p.texto(t('perder grasa automáticamente') - 0.05, t('pero sí explica') - 0.1, 'No te hace perder grasa automáticamente', {
    marcadas: ['automáticamente:rojo']
  }), suave(t('pero sí explica') - 0.1, t('Es por eso que siempre') - 0.2, 1.16), p.caja(t('preservar la masa muscular') - 0.05, t('Es por eso que siempre') - 0.25, 'Preservar la masa muscular', {
    pos: 'abajo',
    tam: 1.05
  }), esc(t('Es por eso que siempre') + 0.1, t('recuerda que el objetivo') - 0.05, HG.EscComidas, {
    cDes: t('en el desayuno') - 0.05,
    cAlm: t('almuerzo', 244.1),
    cCen: t('cena', 244.1),
    cHue: t('Huevos'),
    cPol: t('pollo', 250),
    cPes: t('pescado', 250),
    cYog: t('yogur griego'),
    cLeg: t('legumbres', 250),
    cVeg: t('vegano'),
    cCar: t('las carnes rojas')
  }, {
    camara: 'der'
  }), esc(t('recuerda que el objetivo') + 0.0, t('Capítulo 3') - 0.3, HG.EscRecomp, {
    cPesar: t('ponerte en la báscula'),
    cClave: t('la clave aquí'),
    tiempos: null,
    cProp: t('tu proporción entre'),
    cPreserva: t('logres preservar')
  }, {
    camara: 'pip'
  }));

  /* ---------------- habito 3 ---------------- */

  var c3 = t('Quiero que prestes'),
    fru = t('Las frutas', 292.1),
    bot = t('las estás botando');
  var HALL = {
    cHall: t('Kevin Hall') - 0.05,
    cPers: t('con 20 personas'),
    cUltra: t('una alimentación ultraprocesada') + 0.3,
    cNoUltra: t('no ultraprocesada', 343.1) - 0.1,
    cPart: t('tanto como ellos') - 0.1,
    cCons: t('la dieta ultraprocesada') - 0.2,
    cExtra: t('508') - 0.2
  };
  pon(capit(3, 272.9, 'Come alimentos que te sacien', ['sacien'], {
    dice: 'Come alimentos',
    fin: c3 - 0.17,
    sale: 'zoom'
  }), esc(c3 - 0.05, fru - 0.1, HG.EscDosPlatos, {
    cUno: t('siguientes platos') - 0.2,
    cMisma: t('aproximadamente', 285.1),
    cVol: t('uno tiene mucho'),
    cDens: t('densidad', 294.1) - 0.1
  }, {
    entra: 'zoom',
    sale: 'sube'
  }), esc(fru, t('y siempre que pueda') - 0.05, K.EscToma, {
    tomas: [{
      clip: clip('verduras-1'),
      origen: '50% 50%'
    }, {
      clip: clip('verduras-3'),
      c: t('lo que quiere decir', fru)
    }],
    rotulos: [{
      txt: 'Agua',
      x: 700,
      y: 900,
      c: t('agua', fru) - 0.05,
      s: t('consumirlas', fru),
      tam: 1.7,
      fondo: 'blanco'
    }, {
      txt: 'Fibra',
      x: 1160,
      y: 900,
      c: t('fibra', fru) - 0.05,
      s: t('consumirlas', fru),
      tam: 1.7,
      fondo: 'verde'
    }],
    titulo: {
      txt: 'Saciado con menos calorías',
      c: t('sentirte saciado') - 0.05,
      marcadas: ['Saciado'],
      y: 900,
      tam: 1.05
    }
  }, {
    entra: 'sube',
    sale: 'desliza'
  }), esc(t('y siempre que pueda'), t('En 2019') - 0.05, HG.EscFrutaJugo, {
    cFrente: t('frente a los jugos') - 0.05,
    cFibra: t('fibra', 316.7) - 0.05,
    cVol: t('volumen', 316.7) - 0.05,
    cSac: t('capacidad de saciarte') - 0.05,
    cJugo: t('cuando te estás tomando') - 0.1,
    cMala: t('la parte mala'),
    cBuena: t('la parte buena'),
    cBotando: bot - 0.2
  }, {
    entra: 'desliza',
    sale: 'zoom'
  }), esc(t('En 2019') - 0.03, t('¿Y qué sucedió') - 0.08, HG.EscHall, Object.assign({}, HALL, {
    cRes: 1e6
  }), {
    entra: 'zoom',
    sale: 'latigo'
  }),
  // la pregunta se hace mirando a camara
  golpe(t('¿Y qué sucedió') - 0.05, t('Durante la dieta', 351) - 0.05, 1.3), p.texto(t('¿Y qué sucedió') - 0.05, t('Durante la dieta', 351) - 0.4, '¿Y qué sucedió?', {
    marcadas: ['sucedió?'],
    tam: 1.15
  }), esc(t('Durante la dieta', 351) - 0.1, t('Esto demuestra') - 0.1, HG.EscHall, Object.assign({
    desde: t('En 2019')
  }, HALL, {
    cRes: t('Durante la dieta', 351) - 0.35
  }), {
    entra: 'sube',
    sale: 'iris'
  }), p.titular(t('el tipo de alimentos'), t('nos predispone') - 0.1, 'El tipo de\nalimentos', {
    lado: 'der',
    pos: TIT,
    marcadas: ['tipo']
  }), suave(t('nos predispone') - 0.1, t('Y como recomendación') - 0.15, 1.17), p.texto(t('nos predispone') - 0.05, t('Y como recomendación') - 0.15, 'te predispone a comer más de la cuenta', {
    marcadas: ['más']
  }));
  var tb = t('Y como recomendación');
  pon(esc(tb, t('recuerda que esto') - 0.05, K.EscToma, {
    tomas: [{
      clip: clip('tabla'),
      origen: '50% 42%',
      empuje: 0.13
    }],
    titulo: {
      txt: 'No comas cuento',
      c: t('no comas cuento') - 0.05,
      s: t('te recomiendo que aprendas') - 0.1,
      marcadas: ['cuento'],
      y: 900,
      tam: 1.15
    },
    rotulos: [{
      txt: 'Tabla nutricional',
      x: 960,
      y: 830,
      c: t('la tabla nutricional en') - 0.05,
      tam: 1.5,
      fondo: 'amarillo'
    }, {
      txt: 'Lista de ingredientes',
      x: 960,
      y: 935,
      c: t('lista de ingredientes') - 0.05,
      tam: 1.5,
      fondo: 'blanco'
    }]
  }, {
    entra: 'iris',
    sale: 'iris',
    iris: [960, 540]
  }), p.texto(t('comer menos por obligación') - 0.05, t('se trata de que entiendas') - 0.05, 'No es comer menos por obligación', {
    marcadas: ['obligación:rojo']
  }), golpe(t('alimentos de verdad') - 0.1, t('Capítulo 4') - 0.1, 1.14), p.titular(t('alimentos de verdad') - 0.05, t('Capítulo 4') - 0.5, 'Comida\nde verdad', {
    lado: 'der',
    pos: TIT,
    marcadas: ['verdad:verde']
  }));

  /* ---------------- habito 4 ---------------- */

  var c4 = t('Probablemente has escuchado'),
    nt = t('Existe un concepto'),
    dp = t('Imagínate dos personas');
  pon(capit(4, 395.3, 'Muévete más durante el día', ['Muévete', 'más'], {
    dice: 'Muévete más',
    fin: c4 - 0.17,
    sale: 'desliza'
  }), esc(c4 - 0.05, nt - 0.12, HG.EscPasos, {
    c10: t('10.000') - 0.9,
    cPasos: t('pasos al día'),
    cSin: t('Sin embargo', 410) - 0.05,
    cDificil: t('muy difícil', 419.9) - 0.2,
    cInsos: t('insostenible') - 0.05,
    cEmp: t('Empieza progresivamente')
  }, {
    entra: 'desliza',
    sale: 'sube'
  }), esc(nt - 0.05, dp - 0.15, HG.EscNeat, {
    cNeat: t('NEAT', nt) - 0.05,
    cGasto: t('gasto energético', nt) - 0.05,
    cEjer: t('fuera del ejercicio', nt),
    cCam: t('caminar', nt),
    cEsc: t('subir escaleras', nt),
    cLim: t('limpiar la casa', nt),
    cCoc: t('cocinar', nt),
    cTra: t('desplazarte', nt)
  }, {
    entra: 'sube',
    sale: 'desliza'
  }), esc(dp - 0.05, t('Por ejemplo, esto ya es') - 0.1, HG.EscDosPersonas, {
    cHora: t('misma hora', dp) - 0.05,
    cRut: t('misma rutina', dp) - 0.05,
    cUna: t('Una permanece'),
    cOtra: t('mientras que la otra'),
    cPau: t('pausas activas') - 0.05,
    cCam: t('camina', t('pausas activas')) - 0.05,
    cEsc: t('las escaleras', dp) - 0.05,
    cAunque: t('aunque vayan'),
    cGasto: t('su gasto calórico') - 0.1,
    sofa: clip('sofa'),
    camina: clip('caminando')
  }, {
    entra: 'desliza',
    sale: 'iris'
  }));
  var pe = t('algo muy personal'),
    ca = t('He ido juntando'),
    cin = t('cinco minutos en');
  pon(p.etiqueta(pe - 0.1, t('solamente entrenaba fuerza') - 0.4, 'Mi experiencia', {
    pos: [1830, 300],
    ancla: 'der',
    dir: 'ninguna',
    fondo: 'amarillo'
  }), esc(t('solamente entrenaba fuerza') - 0.05, t('eso lo he ido cambiando') - 0.05, HG.EscSoloFuerza, {
    cBra: t('Brazos, piernas'),
    cPie: t('piernas, abdominales'),
    cAbd: t('abdominales y listo'),
    cListo: t('listo', t('abdominales y listo')) - 0.05,
    cCar: t('no hacía cardio para') + 0.1
  }, {
    entra: 'desliza',
    sale: 'desliza'
  }), p.caja(t('eso lo he ido cambiando') + 0.3, ca - 0.35, 'poco a poco', {
    pos: 'abajo',
    tam: 1.2
  }), esc(ca - 0.05, t('puede parecer poco') - 0.05, K.EscToma, {
    tomas: [{
      clip: clip('caminadora'),
      origen: '50% 40%'
    }],
    titulo: {
      txt: '5 minutos al día',
      c: cin - 0.05,
      marcadas: ['5', 'minutos'],
      y: 900,
      tam: 1.35
    }
  }, {
    entra: 'desliza',
    sale: 'sube'
  }), esc(t('puede parecer poco'), t('tampoco utilices') - 0.05, HG.EscMinutos, {
    cCom: t('es un comienzo', 502.7) - 0.1,
    cPoco: t('empieza de a poquito') + 0.1,
    c1: t('un minuto') - 0.05,
    c2: t('dos minutos', 513.1) - 0.05,
    c3: t('tres minutos') - 0.05,
    cMas: t('incrementando'),
    cBal: t('Y balanceando') + 0.1,
    cCardio: t('cardio y pesas') - 0.05,
    cPesas: t('pesas', 519.2) - 0.05
  }, {
    camara: 'pip'
  }), esc(t('tampoco utilices'), t('Recuerda, la palabra') - 0.2, HG.EscCastigo, {
    cCom: t('aquello que consumiste') - 0.1,
    cBien: t('sentirnos bien'),
    cCar: t('al día siguiente voy') - 0.05,
    cNo: t('no funciona así') - 0.05,
    cSobre: t('No te sobreesfuerces') - 0.1,
    cSat: t('saturar tu cuerpo')
  }, {
    camara: 'der'
  }));
  var so2 = t('sostenibilidad', 555.1);
  pon(golpe(so2 - 0.1, t('Capítulo 5') - 0.1, 1.12), p.detras(so2 - 0.05, so2 + 1.75, 'SOSTENIBILIDAD', {
    color: 'amarillo',
    y: 196
  }), p.texto(t('Muévete porque quieres') - 0.05, t('Capítulo 5') - 0.25, 'Muévete porque quieres cambiar', {
    marcadas: ['quieres']
  }));

  /* ---------------- habito 5 ---------------- */

  var c5 = t('Si quieres perder grasa corporal y'),
    an = t('anteriormente te expliqué'),
    es5 = t('Un estudio publicado');
  pon(capit(5, 555.1, 'Entrena fuerza', ['fuerza'], {
    dice: 'Entrena fuerza',
    fin: c5 - 0.17,
    fs: 128,
    sale: 'zoom'
  }), esc(c5 - 0.05, an - 0.1, HG.EscPrioridad, {
    cGrasa: t('perder grasa corporal', c5) - 0.05,
    cMus: t('conservar tu masa', c5) - 0.05,
    cFuerza: t('entrenamiento de fuerza', c5) - 0.05,
    cUno: t('prioridad número', c5)
  }, {
    entra: 'zoom',
    sale: 'desliza'
  }), esc(an - 0.05, es5 - 0.1, HG.EscSenal, {
    cLadr: t('ladrillos', an) - 0.4,
    cSenal: t('la señal') - 0.1,
    cCons: t('conservar esa estructura') - 0.1
  }, {
    entra: 'desliza',
    sale: 'zoom'
  }), esc(es5 - 0.05, t('Además de que entrenar') - 0.1, HG.EscFuerzaEstudio, {
    cIncor: t('entrenamiento de fuerza', es5),
    cProc: t('durante un proceso', es5),
    cCons: t('conservar la masa libre'),
    cGrasa: t('favoreciendo la pérdida') + 0.4,
    cFue: t('mejorando la fuerza') - 0.05
  }, {
    entra: 'zoom',
    sale: 'iris'
  }), p.lista(t('beneficia nuestra salud') - 0.3, t('Como punto de partida') - 0.15, {
    titulo: 'La fuerza también',
    marcadas: ['fuerza'],
    dibujo: HG.dibFuerte,
    entra: 'desliza',
    sale: 'desliza',
    items: [{
      texto: 'Salud ósea',
      ico: 'hueso',
      t: t('salud ósea') - 0.05,
      check: true
    }, {
      texto: 'Ser independiente',
      ico: 'escalera',
      t: t('capacidad funcional') - 0.05,
      check: true
    }, {
      texto: 'Rendir en tu día a día',
      ico: 'rayo',
      t: t('rendimiento cotidiano') - 0.05,
      check: true
    }]
  }), esc(t('Como punto de partida'), t('tienes que esforzarte') - 0.1, HG.EscSemanaFuerza, {
    cPunto: t('Como punto de partida') + 0.4,
    c2: t('de 2 a 3') - 0.05,
    c3: t('3 veces', 621.8),
    cNivel: t('según tu nivel')
  }, {
    camara: 'pip'
  }));
  var ef = t('tienes que esforzarte'),
    des = t('desmayo'),
    inc = t('esa incomodidad');
  pon(esc(ef - 0.05, t('Siempre combinando') - 0.05, K.EscToma, {
    tomas: [{
      clip: clip('flexiones'),
      origen: '50% 55%',
      empuje: 0.1
    }],
    titulo: {
      txt: 'Dale estímulo al músculo',
      c: t('darle estímulo') - 0.05,
      s: t('obviamente no al') - 0.05,
      marcadas: ['estímulo'],
      y: 900,
      tam: 1.1
    },
    rotulos: [{
      txt: 'Aumenta las cargas poco a poco',
      x: 960,
      y: 210,
      c: t('aumentando las cargas') - 0.3,
      tam: 1.35,
      fondo: 'amarillo'
    }],
    extra: function (T) {
      return /*#__PURE__*/React.createElement(HG.Esfuerzo, {
        T: T,
        c: t('obviamente no al'),
        cDes: des,
        cInc: inc
      });
    }
  }, {
    entra: 'desliza',
    sale: 'desliza'
  }), esc(t('Siempre combinando'), t('Capítulo 6') - 0.2, HG.EscPuzzle, {
    cFue: t('entrenamiento de fuerza', 650) - 0.05,
    cCar: t('actividad cardiovascular') - 0.05,
    cAmbas: t('Ambas son') - 0.2,
    cRec: t('mejor recomposición') - 0.1
  }, {
    entra: 'desliza',
    sale: 'sube'
  }));

  /* ---------------- habito 6 ---------------- */

  var c6 = t('siempre se habla de lo'),
    e22 = t('En 2022'),
    dpo = t('y es que dormir insuficiente'),
    tel = t('Imagínate intentar utilizar');
  pon(capit(6, 657.7, 'Duerme lo suficiente', ['Duerme'], {
    dice: 'Duerme lo suficiente',
    fin: c6 - 0.1,
    fs: 122,
    sale: 'zoom'
  }), esc(c6, e22 - 0.05, HG.EscDia, {
    cEmp: t('empezar bien el día') - 0.05,
    cExito: t('día exitoso') - 0.1,
    cSin: t('sin embargo', c6),
    cTerm: t('terminar bien el día') - 0.05,
    cManana: t('una buena mañana') - 0.05
  }, {
    entra: 'zoom',
    sale: 'sube'
  }), esc(e22, dpo - 0.1, HG.EscTasali, {
    c80: t('80 adultos') - 0.05,
    cMenos: t('dormían menos') - 0.05,
    cGrupo: t('Aquellos que consiguieron') + 0.3,
    c270: t('270') - 0.1,
    cDieta: t('ni siquiera les habían') + 0.6,
    cMismo: t('mantuvieron su mismo') - 0.05
  }, {
    entra: 'sube',
    sale: 'iris'
  }), p.lista(dpo + 0.1, tel - 0.2, {
    titulo: 'Si duermes poco',
    marcadas: ['poco:rojo'],
    dibujo: HG.dibSueno,
    entra: 'desliza',
    sale: 'desliza',
    items: [{
      texto: 'Decides peor',
      ico: 'cerebro',
      t: t('a la hora de decidir') - 0.05
    }, {
      texto: 'Más ansiedad por comer',
      ico: 'hamburguesa',
      t: t('da más ansiedad') - 0.05
    }, {
      texto: 'Menos recuperación',
      ico: 'bateria',
      t: t('en nuestra recuperación') - 0.05
    }, {
      texto: 'Cero ganas de entrenar',
      ico: 'sofa',
      t: t('nada de ganas') - 0.05
    }]
  }), esc(tel, t('Intenta tener tu propia') - 0.05, HG.EscBateria, {
    cCarg: t('habiéndolo cargado'),
    c30: t('30%', 742.6),
    cLit: t('Esto es literalmente lo más') + 0.2,
    cMitad: t('a mitad del día') - 0.1
  }, {
    entra: 'desliza',
    sale: 'sube'
  }), esc(t('Intenta tener tu propia'), t('Lo que han dicho siempre') - 0.05, K.EscToma, {
    tomas: [{
      clip: clip('durmiendo'),
      origen: '50% 45%',
      empuje: 0.12
    }],
    titulo: {
      txt: '7 a 9 horas',
      c: t('dormir entre 7') - 0.05,
      s: t('Mantener horarios') - 0.1,
      marcadas: ['7', '9'],
      y: 900,
      tam: 1.5
    },
    rotulos: [{
      txt: 'Duerme a la misma hora',
      x: 520,
      y: 800,
      c: t('durmiendo a la misma'),
      tam: 1.3,
      fondo: 'blanco'
    }, {
      txt: 'Despierta a la misma hora',
      x: 520,
      y: 890,
      c: t('despertándote a la') - 0.05,
      tam: 1.3,
      fondo: 'amarillo'
    }, {
      txt: 'Sin luces ni pantallas',
      x: 520,
      y: 980,
      c: t('no teniendo luces') - 0.05,
      tam: 1.3,
      fondo: 'blanco'
    }]
  }, {
    entra: 'sube',
    sale: 'iris'
  }));
  var sinc = t('te voy a ser sincero');
  pon(golpe(sinc - 0.1, t('Pero de eso se trata') - 0.1, 1.2), p.titular(sinc, t('Pero de eso se trata') - 0.2, 'Te soy\nsincero', {
    lado: 'der',
    pos: TIT,
    marcadas: ['sincero']
  }), esc(t('Y por supuesto, evita') + 0.1, t('tengo otro vídeo') - 0.1, HG.EscNoche, {
    cUltra: t('evita ultra procesados') + 0.3,
    cPes: t('comidas pesadas') - 0.05,
    cJusto: t('justo antes de dormir') - 0.05,
    cInter: t('va a interferir') + 0.2,
    cDesp: t('cómo te vas a despertar') + 0.3,
    cDolor: t('dolor de barriga') - 0.1
  }, {
    camara: 'izq'
  }), esc(t('tengo otro vídeo'), t('Capítulo 7') - 0.12, HG.EscPilares, {
    cPir: t('la pirámide del fitness') - 0.05,
    cEnt: t('fitness entrenamiento') + 0.4,
    cNut: t('nutrición y descanso') - 0.05,
    cDes: t('y descanso', 807.4) + 0.1,
    cAqui: t('te dejo el vídeo') - 0.05,
    cProf: t('ahí profundizo más'),
    a: clip('pilares-a'),
    b: clip('pilares-b'),
    d: clip('pilares-d'),
    e: clip('pilares-c'),
    f: clip('pilares-e')
  }, {
    entra: 'desliza',
    sale: 'sube'
  }));

  /* ---------------- habito 7 ---------------- */

  var od = t('Te has visto la película'),
    hom = t('está inspirada de'),
    tr = t('hay un tramo'),
    pa = t('le iban a estar diciendo');
  var pro = t('no se iba a poner'),
    asi = t('así que él iba a estar'),
    pq = t('porque tenía un sistema');
  pon(capit(7, 809.4, 'Diseña tu entorno', ['entorno'], {
    dice: 'Diseña tu entorno',
    fin: od - 0.1,
    fs: 124,
    sub: 'Haz que sea fácil',
    cSub: t('Haz que sea fácil') - 0.05,
    sale: 'iris'
  }), p.titular(t('La Odisea') - 0.05, hom - 0.35, 'La\nOdisea', {
    lado: 'der',
    pos: TIT,
    marcadas: ['Odisea']
  }), p.etiqueta(t('Christopher Nolan') - 0.1, hom - 0.35, 'Christopher Nolan · 2026', {
    pos: [1830, 720],
    ancla: 'der',
    dir: 'ninguna'
  }), esc(hom, t('El punto es que hay') - 0.05, HG.EscHomero, {
    cAnos: t('3.000 años'),
    cHom: t('por Homero') + 0.2,
    cSim: t('Simpson') - 0.05,
    cHom2: t('Homero, el escritor'),
    cGri: t('el escritor griego')
  }, {
    camara: 'pip'
  }), esc(tr - 0.05, t('y tras de eso') - 0.05, HG.EscOdisea1, {
    cSir: t('unas sirenas') - 0.1,
    cTent: t('sentir tentado') - 0.05,
    cTrampa: t('es una trampa') - 0.05,
    cAntes: t('antes de llegar a esa'),
    cAmarra: t('lo amarraran') - 0.05,
    cNada: t('por nada del mundo, aunque') - 0.05
  }, {
    camara: 'pip',
    sinCara: [[t('unas sirenas') - 0.5, t('antes de llegar a esa') + 0.6]]
  }), golpe(pro - 0.1, asi - 0.1, 1.2), p.texto(pro - 0.05, asi - 0.1, 'No se iba a poner protector auditivo', {
    marcadas: ['No']
  }), esc(asi, pq - 0.1, HG.EscOdisea2, {
    cEsc: t('escuchando todo el tiempo') - 0.05,
    cTrip: t('los tripulantes de'),
    cTap: t('protectores auditivos', 876.3) - 0.05,
    cRem: t('mientras ellos remaban'),
    cQuer: t('con todas sus fuerzas') - 0.1,
    cNoP: t('Desamarrarse') + 0.1
  }, {
    entra: 'desliza',
    sale: 'iris'
  }));
  var ap = t('O puede ser que tengas'),
    dom = t('Imagínate que llegas'),
    p34 = t('Es por eso que te recomiendo tener'),
    ta = t('También ten algún snack');
  pon(golpe(pq - 0.05, t('porque previamente') + 1.3, 1.14), p.detras(pq, t('porque previamente') + 0.9, 'UN SISTEMA', {
    color: 'amarillo',
    y: 196
  }), p.texto(t('no esperó a estar') - 0.05, t('planeó con anticipación') - 0.3, 'No esperó a tener la tentación enfrente', {
    marcadas: ['No']
  }), suave(t('planeó con anticipación') - 0.2, t('y eso es justamente') - 0.1, 1.18), p.caja(t('planeó con anticipación') - 0.05, t('y eso es justamente') - 0.1, 'Planeó con anticipación', {
    pos: 'abajo',
    tam: 1.2
  }), p.titular(t('eso es justamente lo que tú'), t('cuando tú tengas') - 0.1, 'Hazlo\ntú', {
    lado: 'der',
    pos: TIT,
    marcadas: ['tú']
  }), p.texto(t('esas ganas de sentirte') - 0.05, t('como por ejemplo', 916.9) - 0.05, 'cuando te sientas tentado', {
    marcadas: ['tentado:rojo']
  }),
  // mira a otro lado mientras lo cuenta: solo animacion
  esc(t('como por ejemplo', 916.9) - 0.05, t('le puedes pedir ayuda') - 0.05, HG.EscTentado, {
    cComo: t('como por ejemplo', 916.9) - 0.05,
    cUltra: t('comer un alimento ultra', 916.9) - 0.05,
    cSin: t('y sientes que no has') + 0.3,
    cFue: t('fuerza de voluntad', 916.9),
    cComp: t('que es totalmente comprendible')
  }, {
    entra: 'desliza',
    sale: 'zoom'
  }), golpe(t('le puedes pedir ayuda') - 0.1, ap - 0.1, 1.16), p.caja(t('le puedes pedir ayuda') - 0.05, ap - 0.15, 'Pide ayuda', {
    pos: 'abajo',
    tam: 1.3
  }), esc(ap, t('Ese es el punto. Para eso') - 0.05, HG.EscApuesta, {
    cMeta: t('debes perder tanta') - 0.1,
    cDin: t('dar dinero') - 0.5,
    cCrea: t('ser creativo') - 0.05,
    cPlan: t('Invéntate un plan') - 0.05
  }, {
    camara: 'pip'
  }), esc(dom - 0.05, p34 - 0.1, HG.EscDomicilio, {
    cCan: t('cansado del trabajo') - 0.05,
    cHam: t('tienes hambre') - 0.05,
    cNada: t('absolutamente nada preparado') - 0.05,
    cQue: t('¿Qué es más probable') - 0.05,
    cPrep: t('Preparar una comida') - 0.05,
    cPedir: t('pedir algo a domicilio') - 0.05,
    cSeg: t('la segunda opción') - 0.1
  }, {
    entra: 'desliza',
    sale: 'zoom'
  }), esc(p34 - 0.05, ta - 0.05, HG.EscPlatos34, {
    c34: t('de 3 a 4') - 0.05,
    cDis: t('que disfrutes', 973.1) - 0.05,
    cNut: t('nutritivos') - 0.05,
    cFac: t('fáciles de preparar') - 0.05
  }, {
    camara: 'pip'
  }), esc(ta, t('otra cosa muy común') - 0.05, HG.EscSnack, {
    clip: clip('yogur'),
    cSnack: t('snack saludable') - 0.05,
    cYog: t('yogur o frutas') - 0.05,
    cFru: t('frutas', 982) - 0.05,
    cAns: t('cuando te des ansiedad') - 0.05
  }, {
    entra: 'sube',
    sale: 'desliza'
  }));
  var mn = t('otra cosa muy común'),
    yo = t('Yo personalmente no lo hago'),
    si = t('Si este es tu problema'),
    me = t('A la hora de hacer mercado'),
    cr = t('Y como mencioné anteriormente, si crees');
  var cs = [t('levantarte lavarte') - 0.05, t('lavarte la cara') - 0.05, t('bañarte') - 0.05, t('buscar la ropa') - 0.05, t('ponerte la ropa', 1004.4) - 0.05];
  var co = t('También intenta comer'),
    fav = t('El punto de todo el capítulo'),
    re = t('que reduzcas la mayor'),
    nd = t('No dependas constantemente'),
    se = t('Sé inteligente');
  pon(esc(mn, yo - 0.05, HG.EscManana, {
    cs: cs,
    cQuita: t('estar cambiados'),
    tomas: [{
      x: 560,
      y: 520,
      z: 1.15
    }, {
      c: t('levantarte temprano') + 0.2,
      d: 1.6,
      x: 1480,
      y: 490,
      z: 0.66,
      ease: Easing.easeInOutQuart
    }, {
      c: cs[0] - 0.4,
      d: 1.3,
      x: 1010,
      y: 520,
      z: 0.92,
      ease: Easing.easeInOutSine
    }, {
      c: cs[2] - 0.4,
      d: 4,
      x: 1440,
      y: 490,
      z: 0.66,
      ease: Easing.easeInOutSine
    }],
    titulos: [{
      txt: 'Entrenar temprano',
      c: t('levantarte temprano') + 0.3,
      s: t('Una cosa que hacen') - 0.1,
      m: ['temprano']
    }, {
      txt: 'La noche anterior',
      c: t('la noche anterior', 1009.3) - 0.05,
      m: ['noche']
    }]
  }, {
    entra: 'desliza',
    sale: 'iris'
  }), suave(yo, t('pero sí tengo la ropa') - 0.1, 1.15), esc(t('pero sí tengo la ropa') - 0.05, si - 0.05, HG.EscCloset, {
    cRopa: t('tengo la ropa en mi closet') + 0.2,
    cSeg: t('es cuestión de segundos') - 0.05,
    cPon: t('que me la pongo') + 0.35
  }, {
    entra: 'desliza',
    sale: 'zoom'
  }), esc(si, me - 0.05, HG.EscManana, {
    cs: [si - 1, si - 1, si - 1, si - 1, si - 1],
    cQuita: t('Puedes ponerte la ropa'),
    cCorre: t('un paso menos') - 0.5,
    tomas: [{
      x: 1480,
      y: 490,
      z: 0.66
    }, {
      c: t('un paso menos') - 0.8,
      d: 1.6,
      x: 1210,
      y: 415,
      z: 0.76
    }],
    titulos: [{
      txt: 'Un paso menos',
      c: t('un paso menos') - 0.05,
      m: ['menos:verde'],
      tam: 1.2,
      der: true
    }]
  }, {
    entra: 'zoom',
    sale: 'sube'
  }), esc(me, cr - 0.1, HG.EscListaCompras, {
    cOrg: t('organizar tus compras') - 0.1,
    cLista: t('tener una lista de') - 0.1,
    cMismo: t('siempre lo mismo') - 0.1
  }, {
    camara: 'pip'
  }), esc(cr - 0.02, co - 0.05, HG.EscAyuda, {
    cSolo: t('si crees que no puedes solo') - 0.05,
    cPide: t('lo más inteligente es que') - 0.05,
    cEntr: t('no necesariamente un entrenador') + 0.5,
    cMama: t('tu mamá') - 0.05,
    cPapa: t('tu papá') - 0.05,
    cHer: t('tu hermano') - 0.05,
    cAmi: t('un amigo') - 0.05,
    cVoz: t('ser tu voz') - 0.05,
    cAcomp: t('tu acompañante') - 0.05
  }, {
    camara: 'pip'
  }), esc(co, fav - 0.05, K.EscToma, {
    tomas: [{
      clip: clip('consciente'),
      origen: '50% 0%'
    }],
    titulo: {
      txt: 'Come sin pantallas',
      c: t('sin estar constantemente') - 0.05,
      marcadas: ['sin', 'pantallas'],
      y: 900,
      tam: 1.3
    }
  }, {
    entra: 'desliza',
    sale: 'iris'
  }), p.etiqueta(t('que para mí es el favorito') - 0.05, re - 0.1, 'Mi capítulo favorito', {
    pos: [1830, 420],
    ancla: 'der',
    dir: 'ninguna',
    fondo: 'amarillo'
  }), esc(re, nd - 0.1, HG.EscEntorno, {
    cDec: t('cantidad posible de') - 0.2,
    cVol: t('fuerza de voluntad', 1079.7) - 0.1
  }, {
    camara: 'pip'
  }), golpe(nd - 0.1, se - 0.05, 1.18), p.titular(nd, se - 0.1, 'No dependas\nde tu\nmotivación', {
    lado: 'der',
    pos: [1840, 480],
    marcadas: ['motivación:rojo'],
    tam: 0.72
  }), esc(se, t('Capítulo 8') - 0.12, HG.EscEntorno, {
    fase: 2,
    cSis: t('ten un sistema') - 0.05,
    cDis: t('diseña un entorno') - 0.05,
    cFac: t('que te facilite a') - 0.05,
    cGan: t('incluso cuando no') - 0.05
  }, {
    camara: 'pip'
  }));

  /* ---------------- habito 8 ---------------- */

  var c8 = t('¿Alguna vez has comido'),
    qt = t('Tienes que quitarte'),
    nes = t('No es necesario empezar'),
    pf = t('También debes entender'),
    cmp = t('Y por favor, no intentes'),
    gen = t('Cada uno tiene una genética'),
    pqc = t('Lo que debes preguntarte');
  var LUNES = {
    cUltra: t('un alimento ultraprocesado', 1110.6) + 0.2,
    cAlc: t('tomar alcohol') + 0.2,
    cPiensa: t('ya la cagué') - 0.1,
    cLunes: t('vuelvo a empezar el lunes') + 0.3,
    cFam: 1e6,
    cProb: t('El problema es que', 1125.4) + 0.6,
    cAban: t('para abandonar') + 0.1
  };
  pon(capit(8, 1101, 'Mide tu progreso y sé constante', ['constante'], {
    dice: 'Mide tu progreso',
    fin: c8 - 0.1,
    sale: 'desliza'
  }), esc(c8, t('te suena familiar') - 0.12, HG.EscLunes, LUNES, {
    entra: 'desliza',
    sale: 'sube'
  }),
  // la confesion se cuenta a la cara: es lo que conecta
  golpe(t('te suena familiar') - 0.1, t('porque a mí también') - 0.05, 1.12), p.texto(t('te suena familiar') - 0.05, t('esto es muchísimo') - 0.1, '¿Te suena familiar?', {
    marcadas: ['familiar?']
  }), suave(t('porque a mí también') - 0.05, t('El problema es que', 1125.4) - 0.1, 1.24), p.texto(t('a mí también me ha pasado') - 0.05, t('El problema es que', 1125.4) - 0.35, 'a mí también me ha pasado', {
    marcadas: ['también']
  }), esc(t('El problema es que', 1125.4) - 0.05, qt - 0.1, HG.EscLunes, Object.assign({
    desde: c8
  }, LUNES), {
    entra: 'zoom',
    sale: 'iris'
  }), golpe(t('esa mentalidad') - 0.1, t('Nada es perfecto') - 0.05, 1.12), p.detras(t('todo o nada') - 0.35, t('Nada es perfecto') - 0.05, 'TODO O NADA', {
    color: 'rojo',
    y: 196
  }), p.caja(t('Nada es perfecto') - 0.02, t('Y yo también he sido') - 0.05, 'Nada es perfecto', {
    pos: 'abajo',
    tam: 1.2
  }), esc(t('Y yo también he sido') - 0.05, t('Y lo único que hace') + 0.1, HG.EscEstricto, {
    muy: [t('muy, pero muy') - 0.05, t('muy, muy estricto') - 0.05, t('muy estricto') - 0.05],
    cApr: t('Y lo que he aprendido'),
    cNo: t('no sirve para absolutamente')
  }, {
    entra: 'desliza',
    sale: 'desliza'
  }), p.titular(t('niveles de ansiedad') - 0.05, nes - 0.15, 'Ansiedad\ny estrés', {
    lado: 'der',
    pos: TIT,
    marcadas: ['Ansiedad:rojo']
  }), esc(nes, pf - 0.05, HG.EscSiguiente, {
    cLun: t('siguiente lunes') + 0.3,
    cSig: t('tu siguiente comida') - 0.05
  }, {
    camara: 'pip'
  }), esc(pf, t('Eso sí es verdaderamente') - 0.05, HG.EscFluctua, {
    cFlu: t('tu peso fluctúa') - 0.05,
    cHid: t('la hidratación') - 0.05,
    cGlu: t('el glucógeno') - 0.05,
    cCom: t('cantidad de comida', 1171.4) - 0.05,
    cObs: t('en lugar de obsesionarte') - 0.05,
    cTend: t('en las tendencias') - 0.05,
    cRend: t('en tu rendimiento') - 0.05,
    cSen: t('en tus sensaciones') - 0.05,
    cFot: t('en tus fotografías') - 0.05
  }, {
    entra: 'sube',
    sale: 'desliza'
  }), esc(t('Eso sí es verdaderamente') - 0.05, cmp - 0.05, HG.EscBalanza, {
    cMas: t('más importante que pesarte'),
    cPes: t('que pesarte en la báscula') + 0.15
  }, {
    entra: 'desliza',
    sale: 'desliza'
  }), esc(cmp, gen - 0.05, K.EscToma, {
    tomas: [{
      clip: clip('comparando'),
      origen: '50% 45%',
      empuje: 0.12
    }],
    titulo: {
      txt: 'No te compares',
      c: t('no intentes compararte') - 0.05,
      s: t('Cada uno tiene su proceso') - 0.1,
      marcadas: ['No', 'compares'].map(function (w) {
        return w + ':rojo';
      }),
      y: 900,
      tam: 1.4
    },
    rotulos: [{
      txt: 'Cada uno tiene su proceso',
      x: 960,
      y: 900,
      c: t('Cada uno tiene su proceso'),
      tam: 1.6,
      fondo: 'amarillo'
    }]
  }, {
    entra: 'desliza',
    sale: 'sube'
  }), esc(gen, pqc - 0.1, HG.EscDiferentes, {
    cGen: t('genética diferente') - 0.1,
    cRes: t('responsabilidades') - 0.05,
    cIng: t('ingresos', 1216.1) - 0.05,
    cEnt: t('un entorno', 1216.1) - 0.05,
    cEst: t('un estilo de vida muy') - 0.05
  }, {
    camara: 'pip'
  }));
  var mc = t('en mi caso más allá'),
    ylo = t('yo lo que quiero es'),
    rec = t('Recuerda que tus resultados'),
    prec = t('y precisamente porque');
  pon(golpe(t('por qué quieres cambiar') - 0.1, mc - 0.05, 1.18), p.titular(t('por qué quieres cambiar') - 0.05, mc - 0.1, '¿Por qué\nquieres\ncambiar?', {
    lado: 'der',
    pos: [1840, 470],
    marcadas: ['qué'],
    tam: 0.92
  }), esc(mc, ylo - 0.1, HG.EscCamino, {
    cEst: t('la estética') - 0.05,
    cSal: t('la salud y') - 0.05,
    cLon: t('la longevidad', 1232.6) - 0.05,
    cAct: t('mantenerme activo') - 0.05,
    cMayor: t('cuando ya sea mayor') - 0.05
  }, {
    camara: 'pip'
  }), empuje(ylo - 0.1, t('sean parte de mi vida') - 0.1, 0.09), esc(t('sean parte de mi vida') - 0.05, t('cuando ya consiga') - 0.1, HG.EscIdentidad, {
    cVida: t('parte de mi vida') + 0.2,
    cEstilo: t('parte de mi estilo') + 0.1,
    cIden: t('parte de mi identidad') + 0.1
  }, {
    camara: 'der'
  }), esc(rec, prec - 0.1, HG.EscConsistente, {
    cRes: rec + 0.4,
    cPer: t('que sean perfectos') - 0.05,
    cCon: t('tan consistentes') - 0.05,
    cFin: prec - 0.7
  }, {
    camara: 'pip'
  }));

  /* ---------------- cierre (sin tarjeta: transicion natural) ---------------- */

  var doc = t('es por eso que he decidido'),
    qui = t('Y quienes conocen'),
    nos = t('yo no quiero simplemente'),
    asq = t('Así que si quieres acompañarme'),
    sus = t('Y si quieres aprender'),
    dej = t('Déjame saber'),
    gra = t('Muchísimas gracias');
  pon(p.titular(t('una cosa es conocer') - 0.05, t('otra cosa muy diferente') - 0.05, 'Conocer', {
    lado: 'der',
    pos: TIT
  }), golpe(t('otra cosa muy diferente') - 0.05, doc - 0.1, 1.16), p.titular(t('otra cosa muy diferente'), doc - 0.15, 'Conocer\nno es\naplicar', {
    lado: 'der',
    pos: TIT,
    marcadas: ['aplicar'],
    tam: 0.95
  }), esc(doc, qui - 0.05, K.EscToma, {
    tomas: [{
      clip: clip('cambio'),
      origen: '50% 40%',
      empuje: 0.08
    }],
    titulo: {
      txt: 'Mi cambio físico',
      c: t('documentar mi propio') - 0.05,
      s: t('te voy a ir compartiendo') - 0.1,
      marcadas: ['cambio'],
      y: 840,
      tam: 1.4
    },
    rotulos: [{
      txt: 'Cómo me voy sintiendo',
      x: 110,
      ancla: 'izq',
      y: 170,
      c: t('cómo me voy sintiendo') - 0.05,
      tam: 1.2,
      fondo: 'blanco'
    }, {
      txt: 'Qué voy comiendo',
      x: 110,
      ancla: 'izq',
      y: 258,
      c: t('qué es lo que voy comiendo') - 0.05,
      tam: 1.2,
      fondo: 'amarillo'
    }, {
      txt: 'Mis entrenamientos',
      x: 110,
      ancla: 'izq',
      y: 346,
      c: t('mis entrenamientos') - 0.05,
      tam: 1.2,
      fondo: 'blanco'
    }, {
      txt: 'Cómo voy evolucionando',
      x: 110,
      ancla: 'izq',
      y: 434,
      c: t('cómo voy evolucionando') - 0.05,
      tam: 1.2,
      fondo: 'verde'
    }],
    extra: function (T) {
      return /*#__PURE__*/React.createElement(HG.Meses, {
        T: T,
        c: t('durante seis meses') - 0.1,
        fin: qui - 0.4
      });
    }
  }, {
    entra: 'iris',
    sale: 'desliza',
    iris: [920, 420]
  }), esc(qui, nos - 0.05, HG.EscEspalda, {
    a: clip('espalda-1'),
    b: clip('espalda-2'),
    cEsp: t('mi situación de la espalda') - 0.05,
    cCir: t('mi cirugía') - 0.05,
    cAda: t('tendré que adaptar') - 0.05
  }, {
    entra: 'desliza',
    sale: 'zoom'
  }), esc(nos, asq - 0.1, HG.EscMedio, {
    cAnt: t('el antes') - 0.05,
    cDes: t('y el después') - 0.05,
    cMedio: t('todo lo que ocurre') - 0.05,
    cSin: t('sin rodeos') - 0.05,
    cTra: t('transparencia total') - 0.05
  }, {
    entra: 'zoom',
    sale: 'iris'
  }), esc(asq + 0.1, sus - 0.1, HG.EscSigueme, {
    cIg: t('Instagram') - 0.05,
    cTt: t('TikTok') - 0.05
  }, {
    camara: 'der'
  }), p.texto(t('la ciencia aplicada') - 0.05, t('la nutrición, el descanso', 1343.1) - 0.05, 'Ciencia aplicada al entrenamiento', {
    marcadas: ['Ciencia']
  }), p.texto(t('la nutrición, el descanso', 1343.1), t('cómo implementar hábitos') - 0.1, 'la nutrición y el descanso', {
    marcadas: ['nutrición', 'descanso']
  }), p.caja(t('implementar hábitos') - 0.05, t('suscríbete') - 0.35, 'Hábitos en tu vida', {
    pos: 'abajo',
    tam: 1.1
  }), p.suscribete(t('suscríbete') - 0.2, dej - 0.1), esc(dej + 0.05, gra - 0.1, HG.EscComenta, {
    cCual: t('cuál de todos') - 0.05,
    cEscribe: t('te cuesta más a ti') + 0.6
  }, {
    camara: 'der'
  }), esc(gra - 0.02, FIN, K.EscFinal, {}, {
    camara: 'izq',
    sale: 'corte'
  }));
  var plan = [].concat(encuadres(3, FIN - 8, CAMS), B);
  L.registrar({
    id: ID,
    titulo: '8 hábitos para perder grasa',
    video: 'largos/habitos-grasa/media/fuente.mp4',
    plan: plan
  });
})(window);
