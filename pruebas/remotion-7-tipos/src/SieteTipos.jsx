// "7 tipos en el gimnasio" dentro de Remotion: el motor de Tor dibuja la escena 3D con T = frame / fps, Remotion
// le pone desenfoque de movimiento de camara (CameraMotionBlur: promedia varias muestras entre cuadro y cuadro)
// y las capas 2D se animan con spring() (Capas.jsx).
import React, { useEffect, useMemo, useState } from 'react';
import { AbsoluteFill, Html5Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { cargarMotor } from './motor';
import { Capas } from './Capas';
import capas from '../public/capas-7-tipos.json';
// muestras por cuadro: 1 en lo quieto (sin desenfoque, igual al original), hasta 12 en el giro del gancho
// (sale del movimiento medido en el video original: pruebas/capas/muestras-7-tipos.json)
import mapa from '../public/muestras-7-tipos.json';

export const FPS = 60;
export function conVoz(escenas) {
  const v = window.VOCES && window.VOCES['siete-tipos'];
  if (!v || !v.durs || v.durs.length !== escenas.length) return escenas;
  return escenas.map((e, i) => Object.assign({}, e, { dur: v.durs[i] }));
}
export const DURACION = Math.round(capas.total * FPS);

function Escena({ def }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = frame / fps;
  // las duraciones de la voz (voces/siete-tipos.js), como las pasa grabar.js --tiempos: el cierre dura su linea (4,48 s)
  const escenas = useMemo(() => conVoz(window.REELS.conMarca(def)), [def]);
  const cues = useMemo(() => {
    const C = {}; let acc = 0;
    escenas.forEach((e) => { C[e.nombre] = acc; acc += e.dur; });
    return { CUES: C, total: acc };
  }, [escenas]);
  const ctx = useMemo(() => ({ T, authoredTotal: cues.total, CUES: cues.CUES }), [T, cues]);
  const Ctx = window.CompositionContext, Reel = window.REELS.Reel;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: '#ffffff', overflow: 'hidden' }}>
      <Ctx.Provider value={ctx}>
        <Reel escenas={escenas} estilo={def.estilo} escenario={def.escenario} />
      </Ctx.Provider>
    </div>
  );
}

export const SieteTipos = ({ muestras, obturador }) => {
  const frame = useCurrentFrame();
  const [def, setDef] = useState(null);
  const [h] = useState(() => delayRender('cargando el motor de Tor', { timeoutInMilliseconds: 120000 }));
  useEffect(() => {
    cargarMotor().then((d) => { setDef(d); continueRender(h); });
  }, [h]);
  if (!def) return null;
  const cuadro = <Escena def={def} />;
  // muestras 'auto': las del mapa para este cuadro; un numero las fija para todo el video
  const n = muestras === 'auto' ? mapa[Math.min(frame, mapa.length - 1)] : muestras;
  return (
    <AbsoluteFill style={{ background: '#ffffff' }}>
      {n > 1 ? <CameraMotionBlur shutterAngle={obturador} samples={n}>{cuadro}</CameraMotionBlur> : cuadro}
      {/* las capas 2D van fuera del desenfoque: el texto queda nitido (sus resortes ya son suaves) */}
      <Capas T={frame / FPS} capas={capas} />
      <Html5Audio src={staticFile('audio.wav')} />
    </AbsoluteFill>
  );
};
