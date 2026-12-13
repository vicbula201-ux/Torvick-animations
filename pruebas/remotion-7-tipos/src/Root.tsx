// @ts-nocheck
import { Composition } from 'remotion';
import { SieteTipos, DURACION, FPS } from './SieteTipos';

export const RemotionRoot = () => (
  <>
    {/* la version de comparacion: el mismo video (motor 3D de Tor, voz y tiempos) con desenfoque de movimiento
        (Freeze de Remotion en fracciones de cuadro, promediado sin anillos: Promedio en SieteTipos.jsx) y las capas
        2D (rotulos, numeros, subtitulos) animadas con spring() */}
    <Composition id="SieteTipos" component={SieteTipos} durationInFrames={DURACION} fps={FPS} width={1080} height={1920}
      defaultProps={{ muestras: 'auto', obturador: 180, metodo: 'promedio' }} />
    {/* con CameraMotionBlur, el de Remotion tal cual: deja anillos de color en los degradados del gimnasio */}
    <Composition id="SieteTiposCamara" component={SieteTipos} durationInFrames={DURACION} fps={FPS} width={1080} height={1920}
      defaultProps={{ muestras: 'auto', obturador: 180, metodo: 'camara' }} />
    {/* sin desenfoque: para medir y comparar solo el cambio de las capas */}
    <Composition id="SieteTiposSinBlur" component={SieteTipos} durationInFrames={DURACION} fps={FPS} width={1080} height={1920}
      defaultProps={{ muestras: 1, obturador: 0 }} />
  </>
);
