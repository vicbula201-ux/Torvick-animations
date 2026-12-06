// Carga el motor de Tor (los .js compilados de la app, copiados a public/motor con pruebas/capas/copiar-motor.sh)
// dentro de la pagina de Remotion. El motor usa window.React: le damos el mismo React de Remotion, asi sus
// componentes viven en el arbol de Remotion y se redibujan con useCurrentFrame().
import React from 'react';
import ReactDOM from 'react-dom';
import { staticFile } from 'remotion';

const SCRIPTS = ['motor', 'primitivas', 'cuerpo', 'perfil', 'frente', 'equipo', 'tor', 'novia', 'nutricion', 'muebles',
  'marca', 'reel', 'plantillas', 'vivo', 'three.min', 'tor3d', 'escena3d', 'plano', 'plantilla', 'voces/siete-tipos', 'siete-tipos'];

function script(src) {
  return new Promise((ok, mal) => {
    const s = document.createElement('script');
    s.src = src; s.async = false;
    s.onload = ok; s.onerror = () => mal(new Error('no cargo ' + src));
    document.head.appendChild(s);
  });
}

let promesa = null;
export function cargarMotor() {
  if (promesa) return promesa;
  promesa = (async () => {
    window.React = React;
    window.ReactDOM = ReactDOM;
    window.CAPAS_FUERA = true;                                  // rotulo, etiquetas, numeros y subtitulos: los dibuja Remotion
    window.TORVICK_FOTO = staticFile('motor/marca/torvick.jpg');
    // las fuentes de la marca, en local (public/fuentes): el render no depende de la red
    await new Promise((ok, mal) => {
      const l = document.createElement('link');
      l.rel = 'stylesheet'; l.href = staticFile('fuentes/fuentes.css'); l.onload = ok; l.onerror = mal;
      document.head.appendChild(l);
    });
    await Promise.all(['500', '600', '700', '800'].map((p) => document.fonts.load(p + " 40px 'Barlow Semi Condensed'", 'ÁÉÍÓÚÑ¿?'))
      .concat([document.fonts.load("40px 'Archivo Black'", 'ÁÉÍÓÚÑ¿?')]));
    await document.fonts.ready;
    for (const n of SCRIPTS) await script(staticFile('motor/' + n + '.js'));
    return window.REELS.buscar('siete-tipos');
  })();
  return promesa;
}
