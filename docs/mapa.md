# Mapa de archivos

> Sacado tal cual de CLAUDE.md (diciembre de 2026) para no cargarlo en cada sesión. Las reglas generales siguen en CLAUDE.md.

```
index.html        estructura, fuentes, React UMD, Babel standalone
motor.js          reloj de autor, Easing, animate, interpolate, clamp,
                  useComposition, Shot, Stage
primitivas.jsx    window.M (helpers de movimiento) + window.P (piezas SVG)
app.jsx           UI, llamada al modelo, transpilación, montaje, ajuste
cuerpo.jsx        window.B: espalda, estación de polea, overlays SVG
perfil.jsx        B.Perfil: figura de perfil articulada + poses
frente.jsx        B.Frente: figura de frente + poses
equipo.jsx        mancuerna, banco, barra, barra libre con discos, colchoneta, sombra
tor.jsx           window.TOR: Tor, el avatar de la marca (pose de doble bíceps)
novia.jsx         window.NOVIA: la novia de Tor (de frente, y capas para B.Perfil)
muebles.jsx       window.MU: escenografía (farol, cama, sofá, tele, tacho, despertador)
nutricion.jsx     window.N: comida, plato, balanza y dial (videos de nutrición)
marca.jsx         window.MARCA: firma de Torvick (nombre, redes, sello, cierre)
reel.jsx          window.REELS: armazón común de los reels verticales
plantillas.jsx    window.PL: escenas armadas con datos para los videos con Tor
vivo.jsx          window.V: el estilo 2 (cámara viva, parpadeo, efectos, rótulos)
marca/torvick.jpg la foto de Torvick para el cierre del estilo 2
reels.html        abre los reels: lienzo 9:16 + guion + selector de video
face-pull.jsx, sentadilla-sumo.jsx, elevacion-piernas.jsx,
press-banca.jsx, dominadas.jsx   un archivo por video (solo escenas)
silla-extensora.jsx, fondos.jsx, flexiones.jsx, remo-t.jsx,
encogimientos.jsx, jalon.jsx, curl-barra.jsx, fondos-banco.jsx,
pantorrilla.jsx                  reels cortos de ejercicios (formato actual, ~30 s)
proteinas.jsx, hierro.jsx, grasas.jsx, carbohidratos.jsx,
minerales.jsx, objetivos.jsx     reels cortos con Tor (nutrición y temas de entreno)
curl-mancuernas.jsx              primer reel del ESTILO 2 (el formato de ahora en adelante)
triceps-polea.jsx, bulgara.jsx,
abduccion.jsx, plancha.jsx,
hip-thrust.jsx, remo-bajo.jsx,
elevacion-lateral.jsx,
triceps-frances.jsx,
sentadilla-maquina.jsx,
prensa-piernas.jsx, abdominal.jsx,
press-militar.jsx, peso-muerto.jsx,
zancada.jsx, abdominal-polea.jsx,
flexion-pecho.jsx                reels de ejercicios en estilo 2 (con V.escena)
peptidos.jsx, cristiano.jsx,
kane.jsx, lebron.jsx,
marihuana.jsx, creatina.jsx,
porno.jsx                        reels con Tor en estilo 2 (con PL.escena2)
biceps-top3.jsx                  top 3 de bíceps (perfil, estilo 2, ~15 s + acción)
top3.jsx                         window.TOP3: el formato "top 3 según la ciencia" (gancho + ejercicio)
espalda-top3.jsx, pecho-top3.jsx,
triceps-top3.jsx, abdominales-top3.jsx (con Tor),
gluteos-top3.jsx, isquios-top3.jsx,
cuadriceps-top3.jsx (con la novia de Tor)   top 3 por músculo, ~16 s + acción
remo-serrucho.jsx                primer reel del ESTILO FLUIDO (halo, destellos, desenfoque)
tor3d.jsx                        window.TOR3D: Tor en 3D (three.js), el mismo trazo con volumen
escena3d.jsx                     window.E3: armador de escenas 3D, rotulos pulidos, formato top 3 en 3D
remo-mancuernas-3d.jsx           primer reel con Tor 3D (remo inclinado con dos mancuernas)
press-militar-3d.jsx, flexiones-3d.jsx,
zancada-3d.jsx, abdominal-polea-3d.jsx,
pecho-top3-3d.jsx, triceps-top3-3d.jsx,
abdominales-top3-3d.jsx, gluteos-top3-3d.jsx,
isquios-top3-3d.jsx, cuadriceps-top3-3d.jsx,
cerveza-3d.jsx, ex-3d.jsx, vape-3d.jsx,
chatarra-3d.jsx, novato-avanzado-3d.jsx   los mismos videos rehechos en 3D (mismo guion)
tabla-nutricional-3d.jsx         video nuevo en 3D: como leer la tabla nutricional
plancha-3d.jsx, abduccion-3d.jsx los primeros grabados con la voz real de Víctor
                                 (sincronizar.py); la abducción usa la máquina 'abductora'
curl-mancuernas-3d.jsx, peso-muerto-3d.jsx,
peptidos-3d.jsx, creatina-3d.jsx,
calistenia-gym-3d.jsx            rehechos en 3D con el guion como lo grabó Víctor (su voz,
                                 sincronizada); el de calistenia en 3D no lleva la escena
                                 de flexibilidad (no la grabó)
remo-serrucho-3d.jsx             el remo serrucho en 3D (mismo guion que el fluido): rodilla y
                                 mano en el banco, una sola mancuerna (pesas { I: null, D })
fondos-3d.jsx (parque),
triceps-polea-3d.jsx,
hierro-3d.jsx (cocina),
grasas-3d.jsx (super),
carbohidratos-3d.jsx             los que faltaban en 3D, armados con el guion como lo grabo Victor
                                 (noviembre de 2026: 27 audios, todos con su voz sincronizada)
plano.jsx                        window.PS: el formato PLANO SECUENCIA (videos de concepto con pregunta,
                                 un solo plano, Tor que habla, gimnasio detras, subtitulos, tarjetas)
pesado-liviano.jsx, fallo.jsx,
cardio-musculo.jsx,
maquinas-libre.jsx, parciales.jsx  los primeros 5 en plano secuencia (con la voz clonada de Victor)
contar-calorias.jsx (cocina),
maraton-sin-parar.jsx,
liviano-sin-parar.jsx            plano secuencia nuevos (noviembre de 2026): ¿contar calorias?, y dos
                                 "absurdos" (¿y si corres una maraton y nunca paras? ¿y si levantas un
                                 peso liviano y nunca paras?): el tiempo vuela con un contador
primera-dominada.jsx,
primer-muscle-up.jsx,
primer-l-sit.jsx (parque),
que-es-peor.jsx, crush-gym.jsx,
isla.jsx, ironman.jsx,
veganos.jsx (super)              la tanda de 8 plano secuencia (noviembre de 2026): los tres "como lograr
                                 tu primer..." (40 s como maximo), ¿que es peor? (dos Tors), el crush del
                                 gym (con la novia de Tor), la isla (Tor naufrago con barba y Wilson),
                                 el Ironman (tres Tors: piscina, bici y caminadora) y veganos
voces/<id>.js                    la voz de cada plano secuencia: duraciones, palabras con su tiempo y
                                 volumen (sin audio; lo genera herramientas/voz.py)
tor-passa.jsx                    colaboración con Passa Trainer (Edgar Martínez, @passa_trainer):
                                 Tor y Passa discuten sobre los BCAA, dos personajes y dos voces
zombis.jsx                       window.ZB: las piezas de la serie APOCALIPSIS FIT (zombis con Passa)
zombis-1.jsx, zombis-2.jsx,
zombis-3.jsx                     sus 3 capítulos (la calle, el súper y el gimnasio abandonados); el 3 en dos
                                 versiones (zombis-3b) según lo que decidió el público; el 2 ya va en su versión 3
                                 (el capítulo 1 llegó a los 50 likes)
plantilla.jsx                    window.PT: la plantilla de concepto de la fábrica (PT.concepto: un plano
                                 secuencia entero a partir de una lista de líneas, sin escribir escenas)
frecuencia.jsx                   el primer video hecho solo con datos (PT.concepto): ¿basta con una vez por semana?
cinturon.jsx                     ¿para qué sirve el cinturón? (PT.concepto con la voz de Víctor; `figura: { cinto: true }`
                                 es el cinturón de pesas de Tor, justo encima del short; con él, el abdomen encendido sube)
rodilla-doc.jsx                  colaboración con el Dr. Emmanuel (borrador): ¿te tronó la rodilla? (el cruzado
                                 anterior, el VAR con la repetición en cámara lenta; en la cancha)
beso.jsx, que-prefieres.jsx,
erecciones.jsx, espalda-polea.jsx,
iceberg-gym.jsx, delicioso.jsx,
tecnica-ejercicios.jsx,
review-huevo.jsx, cobra-sofa.jsx,
siete-tipos.jsx,
ranking-satira.jsx               la tanda de las 12 ideas (diciembre de 2026, PT.concepto): ver "La tanda de
                                 las 12 ideas" más abajo
siete-tipos-pulido.jsx           7 tipos con cortes (prueba): ver "La versión pulida de 7 tipos" más abajo
relojes.jsx                      window.RJ: los relojes dibujados (redondo de entrenamiento y cuadrado inteligente, sin logos)
garmin.jsx, apple-garmin.jsx     los videos de relojes (diciembre de 2026): ¿quieres comprarte un Garmin? y Apple Watch
                                 versus Garmin (PT.concepto, un minuto como máximo; ver "Los videos de relojes")
hyrox.jsx                        ¿quieres hacer un HYROX? (diciembre de 2026): el ESTILO ARENA, el de ahora en adelante
                                 (imita un video que el autor hizo con ChatGPT; ver "El estilo arena")
cine-tor.jsx, cine3d.jsx, cine-luz.jsx, cine-mundo.jsx, cine-hud.jsx
                                 el ESTILO CINE (diciembre de 2026): Tor esculpido con volumen, sol, arena, tela y
                                 desenfoque; ver docs/3d.md
marathon-sables.jsx              el Marathon des Sables en 40 tomas (la referencia del estilo cine)
cine-tomas.jsx, cine-lugares.jsx, cine-deportes.jsx, cine-maquinas.jsx
                                 el taller de tomas, los lugares (público, tribuna, palmeras, red), las poses de cada
                                 deporte y las máquinas (bici, monoplazas, kart); ver docs/3d.md
cine-gym.jsx, cine-sitios.jsx     ejercicios y equipo; lugares y `C.kit` para videos de gimnasio y consejos
cine-malecon.jsx, malecon-3d.jsx  el Malecon del Rio de Barranquilla: el paseo, el rio, Shakira, Sofia Vergara, la Luna del Rio,
                                 la Aleta del Tiburon, el Caiman, canchas, parque, comida, el mapa y la maqueta
cine-quilla.jsx                   la glorieta de la Aleta, la Puerta de Oro, el Caiman por dentro, cumbia, marimondas y sus instrumentos
cine-mando.jsx, navy-seals-3d.jsx equipo de comando y de buzo, poses (flexion, dominada, tronco, remo, buceo, señas, binoculares),
                                 utileria (bote, lancha, tronco, diana, linterna, mapa, radio, paracaidas) y lugares (costa, patio, cuarto, fondo)
cine-cosas.jsx, siete-errores-3d.jsx, siete-errores-img.js
                                 cosas para vender y explicar (celular y portátil con una página real, libro, hojas, balanza, cama y
                                 alcoba que amanece, espejo) y el video que promociona la guía de los 7 errores; las pantallas las
                                 saca `herramientas/pantallas.js`
cinturon-3d.jsx, review-huevo-3d.jsx, delicioso-3d.jsx, primer-l-sit-3d.jsx, que-es-peor-3d.jsx
                                 cinco videos con la voz de Victor rehechos en estilo cine con `C.kit`
cine-barra.jsx, primera-dominada-3d.jsx, primer-muscle-up-3d.jsx
                                 poses de barra y paralelas, y los dos comienzos en estilo cine que salen en el teléfono de la tienda
red-bull-400.jsx, ultraman.jsx, formula-1.jsx
                                 tres reels cine a partir de videos de ChatGPT del autor (diciembre de 2026)
cine-aire, cine-agua, cine-ola, cine-arena, cine-via, cine-octagono, cine-templo, cine-selva, cine-estadio, cine-apalaches (.jsx)
                                  los mundos de deporte: cual usa cada video, en docs/3d.md ("Los mundos de deporte")
cine-agarre.jsx                  las manos que agarran (lapiz, hoja, cigarro, mechero, mango, borde), escribir, el gesto de loco, señalar a la camara
cine-andes.jsx                   llantas de verdad, nevados y la carretera en zetas
cine-estilo.jsx                  EL ESTILO DE TORVICK: camViva, girando, lento, camaras, solLado, contraluz, gotas, rayosSol
paracaidismo, skysurf, buceo, nazare, sandboard, badwater, ticlio, ufc, shaolin, lanceros, goggins, decatlon, barkley, letras-libano (-3d.jsx)
                                  un video cada uno; letras-libano-3d usa la voz clonada de Victor (prueba)
herramientas/nombres.js           avisa si dos modulos cine definen el mismo nombre en C o G
cine-montana.jsx                 lo que crece y se construye en los Andes (cafetos, platanos, helechos, frailejones, casas de
                                 balcón, chiva, letreros, nubes, lluvia, nieve, vaho); las plantas van con `linea: 0`
alto-de-letras.jsx               la subida al Alto de Letras en bici (carretera de montaña con `via`, maqueta en relieve)
cine-nieve.jsx                   la alta montaña: `cordillera` (picos tallados cara por cara), seracs, escalera de aluminio, carpas,
                                 piolet, banderas de oración, puente colgante, yaks, avioneta, helicóptero, pueblo sherpa
everest.jsx                      el Monte Everest por etapas (de Lukla a la cumbre y el regreso), con la ropa de altura de cine-tor
voy-pa-adentro.jsx               la parodia cantada: Tor entra al gimnasio al ritmo de una base de dembow ORIGINAL
                                 (audio.dembow) con la letra a tiempo (herramientas/cancion.py)
fabrica/panel.html               la fuente del panel de la fábrica de Tor (un Artifact de claude.ai: cola de
                                 ideas y catálogo de videos; ver "La fábrica de Tor")
novato-avanzado.jsx,
calistenia-gym.jsx               pantalla dividida: los dos Tors en paralelo
gluteos.jsx                      con la novia de Tor (público femenino)
cerveza.jsx, ex.jsx, gta6.jsx,
vape.jsx, chatarra.jsx           la fórmula del de la marihuana: tema tabú + Tor en un
                                 estado ridículo + cierre de parodia (para compartir)
identidad.jsx/.html  foto de perfil y portadas de destacadas (PNG en identidad/)
tor-hoja.jsx/.html   hoja de modelo de Tor 3D (frente, press inclinado 3/4, perfil con bíceps)
                     en 1920x1080, por acabado; node herramientas/tor-hoja.js -> identidad/
                     (?quien=emmanuel o --quien emmanuel --salida <carpeta>: la del doctor)
identidad/torvicksports/  los logos de TorvickSports y de sus grupos de WhatsApp (SVG)
tienda/           la tienda de Entrena con Tor (HTML estático): index.html (la tienda),
                  7-errores.html (la página de los anuncios, con el contador del lanzamiento), gracias-7-errores.html
                  (después de pagar), torvicksports.html (la comunidad, con su formulario); links de pago, precios, lanzamiento, redes y píxeles en enlaces.js
ebooks/           los e-books en A4 (HTML -> PDF): ebook.css, 7-errores.html (la guía de 24
                  hojas, con su edición regalo), img/ (láminas de los reels); la rutina va
                  en ebooks/privado/ (fuera de git)
face-pull.html    redirige a reels.html#face-pull
pruebas/          "7 tipos" rehecho con Remotion y con HyperFrames, para comparar (ver "Pruebas con Remotion
                  y HyperFrames"); no es parte de la app
largo.html        videos largos de YouTube (16:9): el video con cortes + capas encima
largo.jsx         window.LARGOS: cámara, texto detrás de la persona, escenas, textos, tarjetas, CTA, sonidos
largo-iconos.jsx  LARGOS.I: íconos de línea de los largos (prueba-largos.html los muestra)
largo-plantillas.jsx  LARGOS.X: escenas armadas con datos para los largos
largo-vertical.jsx    LARGOS.vertical: clips 9:16 de un largo (largos/<id>/verticales.jsx; ver LARGOS.md)
largos/<id>/      un video largo: plan.jsx + transcripcion.* (+ media/, fuera de git)
miniaturas.html   miniaturas de YouTube de un largo (largos/<id>/miniaturas.jsx)
largos/perfil.jpg     foto de perfil del botón de suscripción
LARGOS.md         guía de estilo y flujo de los videos largos
compilar.js       regenera los .js desde los .jsx
prueba-piezas.html  verificación: motor + las 21 piezas + las piezas de B
herramientas/     grabar.js (exporta MP4 con música y efectos; --voz dobla; --tiempos y
                  --pista graban con una voz ya hecha; --look vivo, la prueba del look vivo;
                  --fluido, el desenfoque de movimiento del 3D),
                  fabrica.sh (la cadena de la fábrica: voz, video y copia para el panel),
                  tirones.js (saltos de un cuadro en un video cine, antes de grabar)
                  choques.js (manos y antebrazos que se meten en el cuerpo)
                  sincronizar.py (TU voz grabada:
                  elige tomas, corta y sincroniza), dialogo.py (dos voces grabadas por
                  separado en una colaboración), voz.py (la voz del plano secuencia:
                  clonada o la tuya, con subtitulos y boca), cancion.py (la voz de un
                  video cantado: la letra a la semicorchea sobre la base de dembow), locutor.py
                  (la voz de Torvick: perfil y líneas), audio.py
                  (sintetiza la música y los efectos), imagenes.js (exporta
                  los PNG de identidad.html) y las de los largos: transcribir.py,
                  persona.py (la silueta), revisar-largo.js, textos-largo.js, grabar-largo.js, tramos.py,
                  seguir-cara.py y grabar-vertical.js (los clips verticales),
                  recorte-foto.py y miniaturas.js (las miniaturas de YouTube),
                  sincronizar-mic.py (la voz de un micrófono aparte, alineada con la cámara);
                  no son parte de la app
```
