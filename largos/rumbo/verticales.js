/* GENERADO por compilar.js desde largos/rumbo/verticales.jsx — no editar a mano. */
/* ============================================================
   EL RUMBO DEL CANAL — los 3 clips verticales (9:16)

   Pedido del autor: "saca 3 clips en formato vertical ... cuando hablo de que
   socialmente soy torpe y que debo salir de la zona de confort, del
   crecimiento que tuve en el canal este año, y cual es mi objetivo y vision
   para el canal en 2027; si hay animaciones durante esos tramos,
   redimensionalas". Cada clip lee el plan del largo (plan.jsx) tal cual: las
   escenas suben a un panel arriba y la cara queda abajo (largo-vertical.jsx).
   Los tramos son segundos del CORTE y salen de la voz con t('frase', desde).
   ============================================================ */
(function (global) {
  'use strict';

  var L = global.LARGOS,
    p = L.plan;
  var t = L.buscador('rumbo');

  // 1 · "yo socialmente siempre me he considerado torpe ... debo salir de mi zona de confort"
  L.vertical({
    id: 'rumbo',
    n: 1,
    nombre: 'zona-de-confort',
    titulo: 'Socialmente torpe',
    tramos: [[t('yo socialmente', 889) - 0.15, t.fin('los objetivos que quiero', 983) + 0.26]],
    gancho: {
      txt: 'Socialmente\ntorpe',
      marcadas: ['torpe'],
      hasta: 3.3
    },
    claves: {
      torpe: 'amarillo',
      introvertido: 'amarillo',
      ñoño: 'amarillo',
      reto: 'amarillo',
      cuesta: 'rojo',
      diferentes: 'amarillo',
      confort: 'amarillo'
    },
    regiones: [
    // la lista "Ultra ñoño" mas grande: solo la columna de la lista, con el panel un poco mas alto
    {
      en: t('le gusta leer', 904),
      caja: [60, 100, 1000, 980],
      alto: 1060
    },
    // el monigote que sale de la zona de confort (la cara de la esquina ya no esta)
    {
      en: t('debo salir de mi zona', 977.5),
      caja: [230, 330, 1440, 930]
    }],
    // en el largo este tramo es solo camara (con empujes); en vertical, sus frases clave arriba
    extra: [p.titular(t('yo más introvertido', 898.5) - 0.05, t('sabes lo que te digo', 900.8) + 0.4, 'Más introvertido\nno puedo', {
      marcadas: ['introvertido']
    }), p.caja(t('prefiero quedarme', 917.8) - 0.05, t('y por ejemplo iniciar', 920.5) - 0.1, 'PREFIERO QUEDARME EN CASA'), p.titular(t('eso para mí es un reto', 926) - 0.05, t('y claro en un trabajo', 929.2) + 0.2, 'Para mí\nes un reto', {
      marcadas: ['reto']
    }), p.titular(t('dar esa impresión', 939.4) - 0.3, t('que la gente empatice', 942.6) + 0.6, 'Ser\nextrovertido', {
      marcadas: ['extrovertido']
    }), p.caja(t('a mí me cuesta', 949.5) - 0.05, t('he hecho alguna', 951.9) + 0.3, 'A MÍ ME CUESTA', {
      fondo: 'rojo',
      color: 'blanco'
    }), p.etiqueta(t('alguna que otra entrevista', 952.5), t('y bueno ahí voy', 958.6) - 0.1, 'ENTREVISTAS · COLABORACIONES'), p.titular(t('poco a poco', 959.7) - 0.05, t('supongo que', 963.8) - 0.1, 'Poco a poco', {
      marcadas: ['poco']
    }), p.caja(t('conseguir los 5000', 966.7) - 0.05, t('sé que para lograr', 969.4) + 0.2, 'META: 5.000 SUSCRIPTORES'), p.titular(t('debo hacer cosas diferentes', 971.4) - 0.05, t('como en mi caso', 974.6) + 0.5, 'Cosas\ndiferentes', {
      marcadas: ['diferentes']
    })]
  });

  // 2 · el crecimiento de 2026: 1.173 suscriptores, la curva, gracias a los Shorts, la meta de 2027
  L.vertical({
    id: 'rumbo',
    n: 2,
    nombre: 'crecimiento-2026',
    titulo: 'Mi 2026',
    tramos: [[t('ahora mismo estamos', 137) - 0.14, t.fin('de diciembre de 2026', 173) + 0.25]],
    reemplazos: {
      'mil 173': '1.173',
      '5000': '5.000'
    },
    claves: {
      '1.173': 'amarillo',
      'mil': 'amarillo',
      'shorts': 'amarillo',
      '2027': 'amarillo',
      '5.000': 'amarillo'
    },
    regiones: [
    // la curva mas angosta, asi el 1.173 del final entra en el panel
    {
      en: t('como empecé el año', 143) + 0.5,
      caja: [60, 110, 1480, 940],
      props: {
        w: 1000
      }
    },
    // la tarjeta de los 5.000 (y su encabezado), centrada: sin el lugar de la camara chica
    {
      en: t('llegar a 5000', 167) + 0.3,
      caja: [70, 100, 1050, 800],
      props: {
        pip: false
      }
    }]
  });

  // 3 · la vision para 2027: un video por semana, vlogs, la tematica del canal y la meta de 5.000
  L.vertical({
    id: 'rumbo',
    n: 3,
    nombre: 'vision-2027',
    titulo: 'Mi visión 2027',
    tramos: [[t('el futuro del canal', 455) - 0.06, t.fin('contenido deportivo', 485) + 0.22], [t('en este año que comienza', 1141) - 0.12, t.fin('de una mejor manera', 1170) + 0.14], [t('mi objetivo como tal', 631) - 0.1, t.fin('5.000 suscriptores', 636) + 1.1]],
    gancho: {
      txt: 'El futuro\ndel canal',
      marcadas: ['canal'],
      hasta: 3.0
    },
    reemplazos: {
      '5000': '5.000'
    },
    claves: {
      semanal: 'amarillo',
      vlogs: 'amarillo',
      barranquilla: 'amarillo',
      '2027': 'amarillo',
      ia: 'amarillo',
      sistemas: 'amarillo',
      '5.000': 'amarillo'
    },
    regiones: [
    // las 52 semanas: solo la grilla y su titulo
    {
      en: t('un vídeo semanal', 464.5),
      caja: [120, 100, 1320, 860]
    },
    // la lista "En este canal", mas grande
    {
      en: t('nutrición entrenamiento', 1149.5),
      caja: [60, 100, 1000, 1000],
      alto: 1060
    },
    // el telefono con las animaciones de Tor y los sistemas
    {
      en: t('para crear mis vídeos', 1159.8),
      caja: [180, 60, 1080, 1000],
      alto: 1000
    }],
    extra: [p.titular(t('hacer vídeos más constantes', 460.3) - 0.05, t('mi objetivo sería', 462.5) + 0.9, 'Vídeos más\nconstantes', {
      marcadas: ['constantes']
    }), p.titular(t('que sea perfecto', 468.5) - 0.05, t('pero en mi caso', 472.4) - 0.1, '¿Perfecto?', {
      sub: 'ya es subjetivo',
      marcadas: ['perfecto']
    })]
  });
})(window);
