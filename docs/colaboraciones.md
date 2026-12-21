# Colaboraciones y la serie APOCALIPSIS FIT

> Sacado tal cual de CLAUDE.md (diciembre de 2026) para no cargarlo en cada sesión. Las reglas generales siguen en CLAUDE.md.

## Colaboraciones

**Colaboraciones con otros creadores** (pedido del autor, noviembre de 2026: llevar gente a Tor
con creadores del nicho). Cada creador tiene su avatar en el mismo estilo que Tor; el primero es
**Passa** (`quien: 'passa'` en las figuras de TOR3D): el cuerpo de Tor con el copete y el jopo
oscuros, cejas gruesas, **sin barba ni bigote** (pedido de Passa), musculosa y short negros (su
ropa por defecto), guantes oscuros y la medalla amarilla con la P, como su logo; en 2D es
`TOR.Passa` (el Tor de frente con su pelo, cejas, musculosa, guantes y medalla). Su saludo: "¿Qué la Kentucky, mi
gente? Aquí les saluda el Passa". `tor-passa.jsx` es la referencia: plano secuencia con dos
personajes y **dos voces** — cada escena dice quién habla (`habla: 'passa'`), `voz.py` usa la
referencia de cada uno (`--voces passa=~/.torvick/voz/passa.wav:0.8`, el número es la
expresividad), guarda el volumen de cada voz por separado (`envs` en `voces/<id>.js`) y la boca de
cada uno se mueve solo con la suya (`ex.abreDe('passa')` en `vista`); `hablantes: { tor: { nombre,
color }, passa: {...} }` pone el nombre del que habla arriba de los subtítulos y su color en la
palabra que suena. `PRONUNCIA` en `voz.py` dice cómo se pronuncia lo que se escribe distinto
(Kentucky, Passa, BCAA); el subtítulo usa el texto del guion. **La voz clonada de otra persona es
solo con su permiso**: el video de muestra es un borrador para que el creador vea la idea; se
publica con su voz clonada solo si él lo aprueba (y marcado como hecho con IA), o se graba con
las voces reales y se sincroniza.

**El Dr. Emmanuel** (diciembre de 2026, propuesta de colaboración con un médico amigo de Víctor: lesiones
deportivas y urgencias; **es médico general**, nunca "médico de lesiones deportivas": en pantalla va "médico general"
y "experiencia en trauma deportivo", como él pidió): `quien: 'emmanuel'` en las figuras de TOR3D es el cuerpo de Tor con pelo corto
oscuro con volumen arriba y mechones en la frente, gafas de marco grueso, bigote fino y candado, y su ropa
por defecto (como él pidió: **pijama médica negra, sin bata**): `ropa: { camiseta: 'negro', pijama: true,
pantalon: 'negro' }` (la pijama con cuello en V, bolsillo y mangas cortas, y el pantalón largo; `pijama`
y `pantalon` solo existen en él), el estetoscopio gris al cuello, el pin rojo de la cruz en el pecho y el
reloj negro en la muñeca izquierda. `estetoscopio: false` y `gafas: false` en la figura los sacan. En 2D es
`TOR.Emmanuel` (el Tor de frente con su pelo, gafas, pijama, pantalón y estetoscopio), listo para
`colabora.Figura`. Su hoja de modelo: `tor-hoja.html?quien=emmanuel` (frente, 3/4 explicando, perfil, y
con Tor agarrándose la rodilla). La propuesta (avatar + 8 ideas con su estudio + "El VAR del Doc", una
sección fija: Tor se lesiona, el doctor congela y repite en cámara lenta el mecanismo, qué hacer y cómo
prevenirlo) **no va a git** hasta que él apruebe (el repositorio es público), y lo mismo su arroba y su
foto. Su voz, la real (graba sus líneas y se sincronizan como en `tor-passa.jsx`); clonada solo con su
permiso y marcada como hecha con IA.

**El primer video con él: `rodilla-doc.jsx`** (¿te tronó la rodilla?, el tema que eligió; diciembre de 2026). El gancho
arranca con la acción y la voz llega después: una escena con `antes: 1.25` (segundos de silencio antes de su línea;
`voz.py` lo respeta) deja ver a Tor con el balón entre conos, el frenazo y el ¡POP! antes del grito. El doctor entra
pidiendo el VAR: la jugada se rebobina y se repite en cámara lenta (`tiempoJugada` pasa el tiempo del video a segundos de
la jugada: en vivo, rebobinada, lenta por tramos con las palabras y de vuelta al vivo) mientras la cámara gira alrededor;
después, ping-pong de preguntas de Tor y respuestas con su estudio (Koga 2010, Boden 2000, Cimino 2010, Mayo Clinic,
Webster y Hewett 2018, Maniar y col. 2022), con el estudio al pie de cada tarjeta para no tapar a los personajes. El
borrador tuvo la voz clonada de Víctor y una voz sintética genérica para el doctor; **la versión final va con las voces
reales de los dos** (diciembre de 2026: cada uno grabó sus líneas por separado y se juntaron con `sincronizar.py --solo`
y `dialogo.py`, que también respeta `antes`). El doctor reescribió sus cuatro respuestas largas (más técnicas: el valgo
con el fémur que gira, el pop con la rodilla que se hincha en 2 a 4 horas porque el ligamento sangra, salir de la cancha
con hielo, pierna en alto, vendaje y resonancia, y la prevención con glúteos e isquios como "el freno natural"); el `vo`
es lo que dijo cada uno, palabra por palabra, y las tarjetas acompañan cada frase (la sospecha del cruzado con su
ALERTA ROJA, los primeros auxilios, la prevención; Tor intenta pararse y no puede, el hielo y el vendaje en la rodilla, el
Tor de la próxima temporada salta y gira para mostrar los glúteos). Su arroba queda vacía en `colabora` hasta que la
apruebe. Piezas nuevas: el escenario `'cancha'` (el pasto del
parque con el círculo central y la línea de cal, dos arcos y árboles) y los objetos `balon` (`p` es el centro, a 0,11 del
piso; rueda con `inclina` y `giro`, `s` lo hace aparecer) y `cono`.

**Las voces reales de una colaboración** (`tor-passa.jsx` ya va así, noviembre de 2026): cada uno
graba sus líneas por separado y en cualquier orden (Edgar mandó además un audio releyendo una parte:
se pega dentro del suyo donde va). Tres pasos:

```
python3 herramientas/sincronizar.py tor-passa tor.m4a   out-tor   --plan --solo tor   --clips clips-tor
python3 herramientas/sincronizar.py tor-passa passa.wav out-passa --plan --solo passa --clips clips-passa
python3 herramientas/dialogo.py tor-passa guion.json tor=clips-tor passa=clips-passa --salida videos/tor-passa-voz.wav
python3 herramientas/voz.py tor-passa --pista videos/tor-passa-voz.wav --tiempos <los de dialogo.py> \
        --oidas videos/tor-passa-voz.palabras.json
```

`--solo` deja en blanco las líneas del otro (cada grabación busca solo las suyas) y `--clips` guarda
la toma elegida de cada escena con sus palabras y su tiempo; `guion.json` es el de `grabar.js
<id> --solo-guion` (dice quién habla). `dialogo.py` lleva cada voz a -19 dBFS (una sola ganancia
por persona, la voz no se toca), pone cada toma en su escena con un respiro corto y un fundido de
12 ms en las puntas, y avisa si una toma empieza o termina con sonido fuerte (palabra cortada).
`--oidas` le pasa a `voz.py` los tiempos de cada palabra de la transcripción original: con ruido de
fondo whisper no oye todo y los subtítulos se adelantaban. **El `vo` de cada escena es lo que dice
de verdad** (los subtítulos son literales): si no se entiende una frase, se transcribe ese tramo
solo y se compara con otro reconocedor (`voz.py` usa whisper de transformers; `transcribir.py`,
parakeet + whisper de sherpa); "¿Cómo así que...?" se oía "con lo así que". Si el reconocedor
corre una palabra (la ubica antes de que suene, o la estira sobre un silencio), se corrige su
tiempo en el JSON de la transcripción y se vuelve a cortar: así se recuperaron el "Bueno," de Tor y
el "vez? ¡Che!" de Passa. Antes de grabar conviene transcribir la pista armada y comparar escena por
escena con el guion. Lo que uno no grabó a propósito (Víctor no leyó "compártele este video a un
amigo que consume BCAA") no va en el `vo`, pero la escena de acción sigue con su animación.

**La plantilla de las colaboraciones:** `colabora: { titulo: ['PASSA', 'TRAINER'], arroba:
'@passa_trainer', redes: ['instagram', 'tiktok'], Figura }` en `REELS.registrar` (o en `PS.video`)
pone al invitado en 2D junto a Tor en la escena de acción (los dos sacando bíceps) y cambia el
cierre por `MARCA.EscMarcaColab`: tres filas con Torvick (foto, YouTube, Instagram, TikTok y
@eltorvick), Entrena con Tor (Instagram y TikTok) y el invitado (su avatar 2D, su nombre, sus redes
y su arroba), y "SÍGUENOS PARA MÁS". `Figura` es el componente 2D del invitado (por defecto
`TOR.Passa`); para un creador nuevo se hace su avatar 3D (`quien`), su versión 2D y se llena
`colabora`. Solo los videos de colaboración llevan `colabora`; los demás siguen con su cierre.
En `tor-passa.jsx` además acompañan lo que se dice: el "¡CÁLLATE!" de la interrupción, un
marcador TOR : PASSA arriba a la derecha que suma un punto cuando alguien gana un argumento, y
globos de historieta ("!" de Tor enojado, "¿?" de Passa ofendido).

**APOCALIPSIS FIT, la serie de zombis con Passa** (pedido del autor, diciembre de 2026: "un mundo
postapocalíptico con zombies, Passa y Tor sobreviviendo", lo absurdo y divertido con educación fitness).
Tres capítulos en plano secuencia de 60 s como máximo, cada uno con un tema núcleo y su estudio:
`zombis-1.jsx` CORRE (resistencia: base aeróbica y los intervalos 4x4 de Helgerud 2007; en la calle con
autos), `zombis-2.jsx` LEVANTA (fuerza: bisagra de cadera, lanzar, el agarre de Leong 2015 y qué comer en
el fin del mundo; en el súper abandonado) y `zombis-3.jsx` APUNTA (agilidad y coordinación: el zigzag, los
esguinces de tobillo de Hübscher 2010, apuntar-respirar-disparar, saltar un muro y cómo entrenarlo; en el
gimnasio abandonado). Las reglas de la serie:

- **Suspenso de serie y el público decide:** cada capítulo termina en un cliffhanger con `ZB.Decide` (la
  meta de likes, o comentar una palabra: ABRIR o HUIR) y el siguiente abre con `ZB.Anterior` ("en el
  capítulo anterior" + lo que ganó). Por eso el 2 y el 3 salen en **dos versiones** del mismo archivo
  (`variante 'a'` / `'b'`, ids `zombis-2` / `zombis-2b`): misma voz (`voz: 'zombis-2'`) y misma animación,
  solo cambia esa tarjeta; se sube la que corresponda a lo que pasó. Cuando ya se sabe lo que decidió el
  público, el capítulo se reescribe para eso y queda una sola versión (el 2, desde la versión 3).
- **Ganchos que rompen el molde:** un zombi que golpea la pantalla desde adentro, un zombi haciendo press de
  banca, la flecha que le da a la cámara (`Grieta`: el vidrio roto en un punto fijo de la pantalla; un punto
  3D cerca de la cámara se mueve con el temblor). La cuarta pared, siempre que se pueda.
- **Sin sangre:** el zombi que cae se deshace en polvo verde (`ZB.Deshace`); las armas son de caricatura
  (la ballesta y su virote). Passa sigue sin barba; mordido se pone verde (`cara.color` verde) y le salen
  los ojos en espiral.
- **Zombis** (`quien: 'zombi'` en TOR3D: piel verde, un ojo grande y otro chico, boca torcida con dos
  dientes, ropa rota de `ZB.ROPA`): `TOR3D.zombi(fase, { x, z, largo, ataque, lado })` es la caminata
  (brazos adelante, cabeza caída, bamboleo) y `ZB.zombi(x, z, ang, fase, o)` la gira hacia `ang`. En el
  capítulo 3, `zp` suma `embiste` (se lanza contra el que pasa), `estira` (por encima del muro), `agacha`
  y `muerde`. Los zombis van con `encuadre: false` (la cámara sigue a Tor y a Passa) y no atraviesan a
  nadie: esperan en su lugar hasta que la escena los manda.
- **Objetos nuevos:** `auto` (`color`, `ladea`: la rueda pinchada, `roto`), `bidon` (`inclina`, `ladea`,
  `giro`: para lanzarlo), `estanteria` (`cae` 0..1), `lata` (`'atun'` o `'alta'`), `ballesta` (`de` la
  culata, `a` la punta, `cargada`), `virote` (`p`, `dir`), `muro` (`ancho` x `alto`, 0,3 de grueso) y
  `cajon` (el cajón pliométrico). Una barra que se suelta en el piso lleva `encuadre: false` (si no, el
  encuadre automático aleja la cámara para que entren sus discos).
- **Escenarios abandonados:** `{ tipo: 'gym', abandonado: true }` (oscuro, ventanas tapiadas, neones rotos,
  espejo roto; `ZB.Parpadeo` es la luz que falla) y `{ tipo: 'super', abandonado: true }` (neveras apagadas
  y la puerta del almacén, de donde sale el golpe del final del 2).
- **Capítulo 1, versión 2** (diciembre de 2026, correcciones de Edgar: "más intercambio, más líneas técnicas para
  lo que yo hablo"): 14 líneas en ping-pong; Passa explica la técnica (aguantar el ritmo, las mitocondrias y los
  capilares con Holloszy y Coyle 1984 y Andersen y Henriksson 1977, el 4 x 4 y la semana) y Tor ancla los datos y
  le sigue el chiste. Se graba con las voces reales de los dos (el guion está en el Drive); `voces/zombis-1.js` se
  borró (tenía la voz clonada vieja) y vuelve a armarse con esa grabación. Edgar pidió además, para el capítulo 2,
  la parte de comida: proteína para no perder músculo, carbohidratos para la energía, grasas como reserva y que Tor
  mencione su video anterior de nutrición.
- **Capítulo 2, versión 3** (diciembre de 2026, con las notas de Edgar; el capítulo 1 llegó a los 50 likes): 17
  líneas en tres tomas con `cortes`. (1) La calle: sigue donde terminó el 1, Tor arriba del muro sube a Passa de la
  mano ("¡llegamos a los cincuenta likes!", el corazón que cuenta de 47 a 50 y el confeti) y saltan al otro lado
  (`subeMuro` y `salto`, aparte de `trepa`, que es para la estantería de 2,13 m). (2) El súper: el gancho de la
  estantería con la espalda redonda, la bisagra de cadera con el bidón y su lanzamiento, el **pollo asado** (en vez
  del atún, pedido de Edgar: "consume proteína para que no pierdas músculo") que Passa le tira a Tor y de pasada
  tumba a un zombi, Longland 2016, la horda, el agarre con Leong 2015 (tres íconos dibujados), carbohidratos y
  grasas (4 y 9 kcal/g) y Tor que manda a sus videos de grasas y carbohidratos (dos portadas). (3) El escombro:
  un bloque del techo atrapa a Tor; Passa se coloca con la misma bisagra y, en "empujo con las piernas", **la
  imagen se congela** (la vista y la cámara se quedan en ese instante: `quieto(T)` y la deriva deshecha; todo el
  3D en gris con un `div` `mixBlendMode: 'saturation'` al comienzo de `encima`, las tarjetas y los subtítulos en
  color encima) y vota el público: 60 likes y Passa lo levanta. Objetos nuevos: `pollo` (dorado, con los huesitos
  de los muslos; `p` es la base) y `escombro` (bloque de concreto con pedazos, varillas y grietas: `ancho`, `alto`,
  `fondo`). Con `cortes`, el fundido de poses de `vistaSuave` ya no cruza un corte (otra toma, otro lugar).
- **Las voces:** borrador con las voces clonadas de los dos (`voz.py ... --voces passa=...`); se publica
  así solo con el permiso de Edgar y marcado como hecho con IA, o se graba con las voces reales y se
  sincroniza (como `tor-passa.jsx`).

