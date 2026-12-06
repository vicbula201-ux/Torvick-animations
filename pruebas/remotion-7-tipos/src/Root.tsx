// @ts-nocheck
import { Composition } from 'remotion';
import { SieteTipos, DURACION, FPS } from './SieteTipos';

export const RemotionRoot = () => (
  <>
    {/* la version de comparacion: el mismo video (motor 3D de Tor, voz y tiempos) con desenfoque de movimiento de
        Remotion y las capas 2D (rotulos, numeros, subtitulos) animadas con spring() */}
    <Composition id="SieteTipos" component={SieteTipos} durationInFrames={DURACION} fps={FPS} width={1080} height={1920}
      defaultProps={{ muestras: 'auto', obturador: 180 }} />
    {/* sin desenfoque: para medir y comparar solo el cambio de las capas */}
    <Composition id="SieteTiposSinBlur" component={SieteTipos} durationInFrames={DURACION} fps={FPS} width={1080} height={1920}
      defaultProps={{ muestras: 1, obturador: 0 }} />
  </>
);
