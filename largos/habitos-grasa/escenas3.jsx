/* ============================================================
   8 HABITOS — escenas 3: habitos 6 (sueno), 7 (entorno, con la Odisea), 8 (constancia) y el cierre
   Usa las ayudas de escenas.jsx y escenas2.jsx (window.HG)
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var L = global.LARGOS, E = L.E, K = L.K, mov = L.mov, HG = global.HG;
  var MU = global.MU, MARCA = global.MARCA;
  var Easing = global.Easing, clamp = global.clamp;
  var INK = '#14110F', YEL = '#FFD400', RED = '#E03A2F', GRN = '#16A06A', GRY = '#C9C3B8', BLANCO = '#FFFFFF', TENUE = L.TENUE;
  var F = L.F, F_MONO = L.F_MONO;
  var prog = mov.prog, entra = mov.entra, sale = mov.sale, junta = mov.junta, deriva = mov.deriva;
  var sonido = L.sonido;
  var lerp = HG.lerp, tramo = HG.tramo, ePop = HG.ePop;
  var Svg = HG.Svg, Traza = HG.Traza, Pop = HG.Pop, Comida = HG.Comida, Com = HG.Com, Ficha = HG.Ficha, Tor = HG.Tor, Suelo = HG.Suelo, Casilla = HG.Casilla, DIAS = HG.DIAS, Camina = HG.Camina, Persona = HG.Persona;

  function rayos(T, r0, r1, n) {
    var out = [];
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2 + T * 0.25; out.push(<path key={i} d={'M ' + r0 * Math.cos(a) + ' ' + r0 * Math.sin(a) + ' L ' + r1 * Math.cos(a) + ' ' + r1 * Math.sin(a)} stroke={INK} strokeWidth={11} strokeLinecap="round" />); }
    return out;
  }
  function Sol(props) { return <g transform={'translate(' + props.x + ' ' + props.y + ') scale(' + (props.s || 1) + ')'} opacity={props.op}><g>{rayos(props.T, 112, 146, 12)}</g><circle r={86} fill={YEL} stroke={INK} strokeWidth={11} /></g>; }
  function Luna(props) { return <g transform={'translate(' + props.x + ' ' + props.y + ') scale(' + (props.s || 1) + ')'} opacity={props.op}><path d="M 30 -92 A 96 96 0 1 0 92 40 A 78 78 0 0 1 30 -92 Z" fill={YEL} stroke={props.borde || INK} strokeWidth={11} strokeLinejoin="round" /></g>; }
  function Zzz(props) {
    var T = props.T;
    return <g>{[0, 1, 2].map(function (i) { var u = ((T * 0.42 + i / 3) % 1); return <text key={i} x={props.x + u * 110 + Math.sin(u * 7) * 14} y={props.y - u * 190} fontFamily={F} fontWeight={900} fontSize={40 + 46 * u} fill={props.color || BLANCO} opacity={Math.sin(Math.PI * u)}>z</text>; })}</g>;
  }

  /* =========================================================
     HABITO 6: DORMIR
     ========================================================= */

  // el dia entero en un plano: amanece, anochece y la buena manana depende de como cerraste el dia
  function EscDia(props) {
    var T = props.T, at = props.at;
    var sube = tramo(T, at, props.cSin - 0.3, Easing.easeOutCubic), baja = tramo(T, props.cSin - 0.2, props.cTerm + 0.2, Easing.easeInOutCubic);
    var noche = tramo(T, props.cSin + 0.4, props.cTerm + 0.3), alba = tramo(T, props.cManana - 0.8, props.cManana + 0.5), osc = noche * (1 - alba);
    var a = lerp(200, 262, sube) + 98 * baja, sx = 960 + 760 * Math.cos(a * Math.PI / 180), sy = 860 + 660 * Math.sin(a * Math.PI / 180);
    var am = lerp(170, 262, tramo(T, props.cSin + 0.7, props.cTerm + 1.2, Easing.easeOutCubic)) + 100 * alba, mx = 960 + 760 * Math.cos(am * Math.PI / 180), my = 860 + 660 * Math.sin(am * Math.PI / 180);
    var a2 = lerp(180, 262, alba), s2x = 960 + 760 * Math.cos(a2 * Math.PI / 180), s2y = 860 + 660 * Math.sin(a2 * Math.PI / 180);
    var cama = tramo(T, props.cTerm - 0.5, props.cTerm + 0.3), dorm = cama > 0.5 && alba < 0.45;
    var claro = osc > 0.5 ? BLANCO : INK;
    return (
      <E.Escena T={T} at={at} dur={props.dur} empuje={0.02}>
        <div style={{ position: 'absolute', inset: -60, background: 'linear-gradient(180deg, #14110F 0%, #2A2522 78%)', opacity: osc }} />
        <Svg op={osc}>{[[210, 180], [420, 330], [660, 130], [1260, 120], [1500, 300], [1730, 170], [1650, 480], [250, 500]].map(function (q, i) { return <circle key={i} cx={q[0]} cy={q[1]} r={5 + 3 * Math.sin(T * 2.4 + i * 1.9)} fill={BLANCO} />; })}</Svg>
        <Svg>
          <path d="M 200 860 A 760 660 0 0 1 1720 860" fill="none" stroke={osc > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(20,17,15,0.16)'} strokeWidth={7} strokeDasharray="4 24" strokeLinecap="round" />
          <Sol T={T} x={sx} y={sy} op={1 - tramo(T, props.cSin + 0.6, props.cTerm - 0.3)} />
          <Luna x={mx} y={my} s={1.1} op={noche * (1 - tramo(T, props.cManana - 0.4, props.cManana + 0.3))} borde={INK} />
          {alba > 0 ? <Sol T={T} x={s2x} y={s2y} op={alba} /> : null}
          <path d="M -40 880 L 1960 880" stroke={claro} strokeWidth={10} />
        </Svg>
        <Tor T={T} x={960} y={882} s={0.42} c={at + 0.05} flex={cama > 0.3 ? 0 : tramo(T, props.cExito - 0.2, props.cExito + 0.4)} musc={{ bic: tramo(T, props.cExito, props.cExito + 0.5) * (1 - cama) }}
          brazos={cama > 0.3 && alba > 0.4 ? HG.gestos(T, [{ b: HG.QUIETO }, { c: props.cManana - 0.3, b: { I: [152, 170], D: [152, 170] }, d: 0.7 }]) : null}
          ojos={dorm ? 'dormido' : undefined} boca="sonrisa" gesto={null} fondo={cama > 0 ? function () { return <g opacity={cama}>{MU.cama()}</g>; } : null}
          extra={cama > 0 ? function () { return <g transform={'translate(0 ' + (520 * (1 - cama) + 130 * alba).toFixed(0) + ')'} opacity={cama * (1 - alba * 0.0)}>{MU.manta()}{dorm ? <g stroke={INK} strokeWidth={9} strokeLinecap="round"><path d="M 0 0" /></g> : null}</g>; } : null} />
        {dorm ? <Svg><Zzz T={T} x={1010} y={350} /></Svg> : null}
        <E.Titulo T={T} x={110} y={225} c={props.cEmp} s={props.cSin - 0.1} ancla="izq" tam={0.95} marcadas={['Empezar']}>{'Empezar\nbien el día'}</E.Titulo>
        <E.Titulo T={T} x={110} y={225} c={props.cTerm} s={props.cManana - 0.3} ancla="izq" tam={1.05} color="blanco" marcadas={['Terminar']}>{'Terminar\nbien el día'}</E.Titulo>
        <E.Titulo T={T} x={110} y={225} c={props.cManana + 0.2} ancla="izq" tam={1.05} marcadas={['mañana:verde']}>{'Una buena\nmañana'}</E.Titulo>
      </E.Escena>
    );
  }

  // Tasali 2022: 80 adultos, dormir mas, 270 kcal menos al dia, sin dieta
  function EscTasali(props) {
    var T = props.T, at = props.at, X2 = 2900, X3 = 4840;
    var tomas = [{ x: 960, y: 540, z: 1 }, { c: at + 0.4, d: props.c80 - at - 0.9, x: 960, y: 540, z: 1.06, ease: Easing.easeInOutSine }, { c: props.c80 - 0.75, d: 1.1, x: X2, y: 540, z: 1, ease: Easing.easeInOutQuart },
      { c: props.cGrupo - 0.2, d: 1.4, x: X2, y: 560, z: 1.04 }, { c: props.c270 - 0.95, d: 1.1, x: X3, y: 540, z: 1, ease: Easing.easeInOutQuart }];
    var parte = tramo(T, props.cGrupo, props.cGrupo + 1.0, Easing.easeInOutQuart);
    var kC = tramo(T, props.c270 - 0.3, props.c270 + 0.6, Easing.easeOutQuart), kB = tramo(T, props.c270 + 0.1, props.c270 + 1.2, Easing.easeInOutCubic);
    return (
      <E.Escena T={T} at={at} dur={props.dur} empuje={0}>
        <K.Viaje T={T} tomas={tomas}>
          <K.Estudio T={T} x={960} y={540} w={1380} c={at + 0.1} revista="JAMA INTERNAL MEDICINE" ano="2022" tipo="ENSAYO ALEATORIZADO" fs={50} rot={-1}
            titulo="Effect of Sleep Extension on Objectively Assessed Energy Intake Among Adults With Overweight in Real-life Settings: A Randomized Clinical Trial"
            resaltar={[{ txt: 'Sleep Extension', c: at + 1.0 }, { txt: 'Energy Intake', c: at + 1.8 }]} autores="Tasali E et al." doi="10.1001/jamainternmed.2021.8098" />
          <E.Titulo T={T} x={X2 - 850} y={130} c={props.c80} ancla="izq" tam={1.0} marcadas={['80']}>80 adultos con sobrepeso</E.Titulo>
          <Svg>
            {Array.apply(null, { length: 80 }).map(function (_, i) {
              var cx = i % 16, f = Math.floor(i / 16), der = cx >= 8, c = props.c80 - 0.25 + (cx + f) * 0.03, k = Easing.easeOutBack(clamp((T - c) / 0.35, 0, 1));
              if (k <= 0) return null;
              var x = X2 - 700 + cx * 93 + (der ? 95 : -95) * parte, y = 330 + f * 118 + Math.sin(T * 2.6 + i) * 2.5;
              return <g key={i} transform={'translate(' + x + ' ' + y + ') scale(' + (0.86 * k).toFixed(3) + ')'}><Persona x={0} y={0} color={der && parte > 0.5 ? YEL : BLANCO} /></g>;
            })}
          </Svg>
          <E.Rot T={T} x={X2} y={955} c={props.cMenos} s={props.cGrupo - 0.1} dir="ninguna" tam={1.4} fondo="rojo">Dormían menos de 6,5 horas</E.Rot>
          <E.Rot T={T} x={X2 - 468} y={955} c={props.cGrupo + 0.6} dir="arriba" tam={1.2} fondo="blanco">Siguieron igual</E.Rot>
          <E.Rot T={T} x={X2 + 468} y={955} c={props.cGrupo + 0.4} dir="arriba" tam={1.2} fondo="amarillo">Durmieron más</E.Rot>
          <Svg>
            <Traza T={T} c={props.c270 - 0.4} d={'M ' + (X3 - 850) + ' 880 L ' + (X3 + 10) + ' 880'} g={9} />
            {[[X3 - 640, 1, GRY], [X3 - 220, 1 - 0.2 * kB, YEL]].map(function (q, i) { var h = 560 * kC * q[1]; return h > 8 ? <rect key={i} x={q[0] - 120} y={880 - h} width={240} height={h} rx={16} fill={q[2]} stroke={INK} strokeWidth={9} /> : null; })}
            {kB > 0.05 ? <g opacity={clamp(kB * 4, 0, 1)}><rect x={X3 - 340} y={320} width={240} height={560 * 0.2 * kB} rx={14} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="6 18" strokeLinecap="round" />
              <path d={'M ' + (X3 - 220) + ' 335 L ' + (X3 - 220) + ' ' + (306 + 560 * 0.2 * kB) + ' m -28 -30 l 28 30 l 28 -30'} fill="none" stroke={GRN} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g> : null}
          </Svg>
          <E.Texto T={T} x={X3 - 640} y={930} c={props.c270 - 0.1} tam={0.9} peso={700} quieto>Grupo control</E.Texto>
          <E.Texto T={T} x={X3 - 220} y={930} c={props.c270} tam={0.9} peso={700} quieto>Durmieron más</E.Texto>
          <E.Num T={T} x={X3 + 40} y={330} c={props.c270} desde={0} hasta={270} prefijo="−" tam={1.8} color="verde" dur={1.0} ancla="izq" />
          <E.Titulo T={T} x={X3 + 50} y={490} c={props.c270 + 0.7} ancla="izq" tam={0.76}>calorías al día</E.Titulo>
          <Ficha T={T} x={X3 + 50} y={650} ancla="izq" c={props.cDieta} txt="Sin dieta restrictiva" ico="plato" tam={1.15} sonido="pop" />
          <Ficha T={T} x={X3 + 50} y={780} ancla="izq" c={props.cMismo} txt="Mismo estilo de vida" ico="casa" tam={1.15} sonido="pop" />
          <E.Texto T={T} x={X3 + 850} y={1012} c={props.c270 + 0.9} ancla="der" mono tam={0.56} color={TENUE} quieto>Tasali et al., JAMA Internal Medicine, 2022 · barras ilustrativas</E.Texto>
        </K.Viaje>
      </E.Escena>
    );
  }

  // pila de energia: k 0..1
  function Pila(props) {
    var k = clamp(props.k, 0, 1), col = k < 0.22 ? RED : k < 0.45 ? YEL : GRN, w = props.w || 300, h = props.h || 140;
    return <g transform={'translate(' + props.x + ' ' + props.y + ')'} opacity={props.op}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.22} fill={BLANCO} stroke={INK} strokeWidth={h * 0.085} /><rect x={w / 2 + h * 0.05} y={-h * 0.2} width={h * 0.14} height={h * 0.4} rx={h * 0.05} fill={INK} />
      <rect x={-w / 2 + h * 0.13} y={-h / 2 + h * 0.13} width={Math.max(0, (w - h * 0.26) * k)} height={h * 0.74} rx={h * 0.12} fill={col} /></g>;
  }

  // el telefono cargado al 30 % y Tor que durmio poco: se apagan a la misma hora
  function EscBateria(props) {
    var T = props.T, at = props.at;
    var carga = 0.3 * tramo(T, props.cCarg, props.c30 + 0.3, Easing.easeInOutSine), gasta = tramo(T, props.cLit, props.cMitad + 0.2, Easing.easeInOutSine);
    var k = Math.max(0, carga * (1 - gasta)), muerto = T >= props.cMitad + 0.25;
    var hora = lerp(7, 12, gasta), hh = Math.floor(hora), mm = Math.floor((hora - hh) * 60 / 5) * 5;
    var der = tramo(T, props.cLit - 0.5, props.cLit + 0.4, Easing.easeInOutQuart);
    var tomas = [{ x: 500, y: 580, z: 1.22 }, { c: props.cCarg - 0.5, d: 1.0, x: 780, y: 540, z: 1.1, ease: Easing.easeInOutQuart }, { c: props.cLit - 0.6, d: 1.2, x: 960, y: 540, z: 1 }];
    return (
      <E.Escena T={T} at={at} dur={props.dur} empuje={0}>
        <K.Viaje T={T} tomas={tomas}>
          <E.Pos x={500} y={560} e={entra(T, at + 0.02, { dy: 120, dur: 0.7 })} rot={-3 + (muerto ? Math.sin(T * 60) * 2 * Math.exp(-(T - props.cMitad - 0.25) * 6) : 0)}>
            <div style={{ width: 420, height: 800, borderRadius: 66, background: INK, padding: 20, boxSizing: 'border-box', boxShadow: L.SOMBRA }}>
              <div style={{ width: '100%', height: '100%', borderRadius: 48, background: muerto ? '#0c0a09' : BLANCO, position: 'relative', overflow: 'hidden' }}>
                <svg width={380} height={760} viewBox="0 0 380 760" style={{ position: 'absolute', left: 0, top: 0 }}>
                  {muerto ? <g stroke={RED} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round"><rect x={69} y={344} width={230} height={112} rx={24} /><path d="M 316 384 L 316 416" strokeWidth={16} /><path d="M 98 372 L 98 428" strokeWidth={18} opacity={0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.cos((T - props.cMitad - 0.25) * 6), 2)} /></g>
                    : <Pila x={184} y={400} w={230} h={112} k={k} />}
                  {T > props.cCarg && T < props.c30 + 0.5 ? <path d="M 198 474 L 168 536 L 190 536 L 176 588 L 214 520 L 192 520 L 206 474 Z" fill={YEL} stroke={INK} strokeWidth={7} strokeLinejoin="round" /> : null}
                </svg>
                <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: 116, letterSpacing: '-0.05em', color: muerto ? RED : INK }}>{muerto ? '0 %' : Math.round(k * 100) + ' %'}</div>
              </div>
            </div>
          </E.Pos>
          <E.Titulo T={T} x={800} y={420} c={props.cCarg - 0.1} s={props.cLit - 0.4} ancla="izq" tam={0.98} marcadas={['30']}>{'Cargado solo\nhasta un 30 %'}</E.Titulo>
          {der > 0 ? (
            <div style={{ position: 'absolute', inset: 0, opacity: der, transform: 'translateX(' + (220 * (1 - der)).toFixed(1) + 'px)' }}>
              <Suelo x={1420} y={952} w={480} />
              <Tor T={T} x={1420} y={952 + (muerto ? 8 : 0)} s={0.5} boca={muerto ? 'triste' : k < 0.15 ? 'ondulada' : 'sonrisa'} gesto={{ cejas: muerto ? 'triste' : undefined }} ojos={muerto ? 'x' : undefined}
                brazos={{ I: [lerp(13, 5, gasta), lerp(8, 2, gasta)], D: [lerp(13, 5, gasta), lerp(8, 2, gasta)] }} rot={muerto ? 3 * Math.sin(T * 1.6) : 0} extra={function () { return <Pila x={600} y={742} w={190} h={92} k={muerto ? 0 : k * 1.0} />; }} />
              <E.Titulo T={T} x={960} y={470} c={props.cLit} tam={1.7} quieto>≈</E.Titulo>
              <E.Rot T={T} x={1420} y={200} c={props.cLit + 0.2} dir="ninguna" tam={1.35} fondo="amarillo">Tú, durmiendo poco</E.Rot>
              <E.Pos x={960} y={760} e={entra(T, props.cLit + 0.4, { dy: 30 })}><div style={{ fontFamily: F_MONO, fontWeight: 600, fontSize: 66, color: muerto ? RED : INK, background: BLANCO, borderRadius: 20, padding: '14px 26px 16px', boxShadow: L.SOMBRA_CHICA }}>{(hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm}</div></E.Pos>
              <E.Rot T={T} x={960} y={890} c={props.cMitad} dir="arriba" tam={1.15} fondo="rojo">Mitad del día</E.Rot>
            </div>
          ) : null}
        </K.Viaje>
      </E.Escena>
    );
  }

  // comer pesado antes de dormir: noche mala y barriga al despertar (dividida, camara izq)
  function EscNoche(props) {
    var T = props.T, at = props.at, X = 1340;
    var dia = tramo(T, props.cDesp - 0.4, props.cDesp + 0.5), osc = 1 - dia;
    var late = 0.5 + 0.5 * Math.sin(T * 7), dolor = tramo(T, props.cDolor - 0.2, props.cDolor + 0.3);
    var entranC = [['hamburguesa', props.cUltra, 1090, 330], ['pizza', props.cPes, 1330, 260], ['fritas', props.cPes + 0.2, 1580, 330]];
    var cae = function (i) { return tramo(T, props.cJusto - 0.1 + i * 0.14, props.cJusto + 0.5 + i * 0.14, Easing.easeInCubic); };
    return (
      <E.Escena T={T} at={at} dur={props.dur} dividida>
        <div style={{ position: 'absolute', left: 860, top: 110, width: 960, height: 860, borderRadius: 40, overflow: 'hidden', background: 'linear-gradient(180deg, #14110F, #2A2522)', opacity: prog(T, at + 0.04, 0.4), boxShadow: L.SOMBRA }}>
          <div style={{ position: 'absolute', inset: 0, background: '#F6F4EF', opacity: dia }} />
          <div style={{ position: 'absolute', left: -860, top: -110, width: 1920, height: 1080 }}>
            <Svg op={osc}>{[[930, 190], [1120, 160], [1700, 420], [1500, 150], [940, 480]].map(function (q, i) { return <circle key={i} cx={q[0]} cy={q[1]} r={4 + 2.5 * Math.sin(T * 2.4 + i * 2)} fill={BLANCO} />; })}<Luna x={1700} y={240} s={0.8} /></Svg>
            <Svg op={dia}><Sol T={T} x={1660} y={270} s={0.8} /></Svg>
            <Tor T={T} x={X} y={1010} s={0.42} c={at + 0.06} ojos={dia > 0.5 ? undefined : T > props.cInter ? 'x' : 'dormido'} boca={dia > 0.5 ? 'triste' : T > props.cJusto ? 'ondulada' : 'sonrisa'} gesto={{ cejas: dia > 0.5 ? 'triste' : undefined, cara: { color: GRN, v: 0.35 * dolor } }} panza={0.35 * tramo(T, props.cJusto + 0.3, props.cJusto + 0.8)}
              brazos={HG.gestos(T, [{ b: HG.QUIETO }, { c: props.cDolor - 0.3, b: { I: [26, -74], D: [26, -74] } }])} rot={dia < 0.5 && T > props.cInter ? Math.sin(T * 5) * 4 : 0}
              fondo={function () { return <g opacity={1 - dia}>{MU.cama()}</g>; }} extra={function () { return <g><g transform={'translate(0 ' + (620 * dia).toFixed(0) + ')'} opacity={1 - dia}>{MU.manta()}</g>{dolor > 0 ? <g stroke={RED} strokeWidth={13} fill="none" strokeLinecap="round" opacity={dolor}><circle cx={600} cy={835} r={90 + 36 * late} opacity={1 - late * 0.7} /><path d="M 560 800 L 610 830 L 580 846 L 640 880" /></g> : null}</g>; }} />
            {entranC.map(function (q, i) {
              if (T < q[1] - 0.1) return null;
              var v = cae(i), e = ePop(T, q[1] - 0.1, 0.45);
              return v < 1 ? <div key={i} style={{ position: 'absolute', left: lerp(q[2], X, v) - 85, top: lerp(q[3], 640, v) - 85 - Math.sin(Math.PI * v) * 70, opacity: e.opacity, transform: 'scale(' + (e.escala * (1 - 0.6 * v)).toFixed(3) + ')' }}><Com n={q[0]} tam={170} /></div> : null;
            })}
            {T > props.cInter - 0.1 && dia < 1 ? <Svg op={osc}><path d={(function () { var d = ''; for (var i = 0; i <= 60 * tramo(T, props.cInter, props.cInter + 1.6); i++) d += (i ? ' L ' : 'M ') + (920 + i * 14) + ' ' + (330 + Math.sin(i * 0.9 + T) * 26 * Math.sin(i * 0.37) - (i % 9 === 0 ? 60 : 0)).toFixed(1); return d; })()} fill="none" stroke={RED} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" /></Svg> : null}
          </div>
        </div>
        <E.Tacha T={T} x={1790} y={150} c={props.cJusto + 0.2} s={props.cInter - 0.2} tam={140} />
        <E.Rot T={T} x={X} y={925} c={props.cInter} s={props.cDesp - 0.2} dir="ninguna" tam={1.2} fondo="rojo">Peor calidad de sueño</E.Rot>
        <E.Rot T={T} x={X} y={925} c={props.cDolor} dir="ninguna" tam={1.25} fondo="amarillo">Dolor de barriga</E.Rot>
      </E.Escena>
    );
  }

  // el otro video: la piramide del fitness y sus tres pilares
  function EscPilares(props) {
    var T = props.T, at = props.at, cx = 410, base = 850;
    // el orden es el de su propia piramide (alimentacion abajo, entrenamiento en la punta); se encienden como los nombra
    var ps = [['Nutrición', props.cNut, GRN], ['Descanso', props.cDes, BLANCO], ['Entrenamiento', props.cEnt, YEL]];
    var vs = [[props.a, at + 0.1], [props.b, props.cEnt - 0.12], [props.d, props.cNut - 0.12], [props.e, props.cDes - 0.12], [props.f, props.cProf - 0.5]];
    var abre = tramo(T, props.cPir - 0.7, props.cPir + 0.4, Easing.easeInOutQuart);
    var niv = function (i) { var y0 = base - i * 190, y1 = y0 - 180, w = function (y) { return (y - 262) * 0.62; }; return 'M ' + (cx - w(y0)) + ' ' + y0 + ' L ' + (cx + w(y0)) + ' ' + y0 + ' L ' + (cx + w(y1)) + ' ' + y1 + ' L ' + (cx - w(y1)) + ' ' + y1 + ' Z'; };
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        <E.Titulo T={T} x={110} y={150} c={props.cPir} s={props.cAqui - 0.15} ancla="izq" tam={0.86} marcadas={['pirámide']}>La pirámide del fitness</E.Titulo>
        <Svg>
          {ps.map(function (q, i) { var k = ePop(T, props.cPir + 0.15 + i * 0.12, 0.45), on = T >= q[1] - 0.1; return k.opacity > 0 ? <path key={i} d={niv(i)} fill={on ? q[2] : 'rgba(255,255,255,0.7)'} stroke={INK} strokeWidth={11} strokeLinejoin="round" opacity={k.opacity} transform={'translate(0 ' + k.y.toFixed(1) + ')'} /> : null; })}
        </Svg>
        {ps.map(function (q, i) { return <E.Rot key={i} T={T} x={cx} y={base - i * 190 - 88} c={q[1] - 0.05} dir="ninguna" tam={1.0}>{q[0]}</E.Rot>; })}
        {vs.map(function (q, i) {
          if (vs[i + 1] && T > vs[i + 1][1] + 1.1) return null;
          return <K.Ventana key={i} T={T} x={lerp(960, 1290, abre)} y={lerp(545, 600, abre)} w={i === 0 && abre < 1 ? lerp(1240, 980, abre) : 980} c={q[1]} titulo="@eltorvick · YouTube" clip={q[0]} cClip={q[1]} rot={[-1.5, 1.2, -0.8, 1.4, -1][i]} />;
        })}
        <E.Flecha T={T} de={[1540, 250]} a={[1845, 70]} c={props.cAqui} curva={-0.25} grosor={15} />
        <K.Nota T={T} c={props.cAqui + 0.1} x={1500} y={150} ancla="der" tam={1.4} rot={-3} color="tinta">te lo dejo por aquí</K.Nota>
      </E.Escena>
    );
  }

  /* =========================================================
     HABITO 7: TU ENTORNO (y la Odisea)
     ========================================================= */

  // barba y laurel sobre la cabeza de Tor: Homero y Odiseo
  function Barba(props) {
    var osc = props.color === INK, ab = props.boca === 'abierta', d = props.boca === 'dientes';
    return <g>
      <path d="M 531 404 Q 528 500 560 546 Q 600 592 640 546 Q 672 500 669 404 Q 658 444 636 450 Q 600 434 564 450 Q 542 444 531 404 Z" fill={props.color || GRY} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {osc ? null : <path d="M 578 520 Q 584 540 580 556 M 604 526 Q 606 546 600 566 M 628 516 Q 628 536 620 552" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.5} />}
      {ab ? <path d="M 578 468 Q 600 460 622 468 Q 622 504 600 504 Q 578 504 578 468 Z" fill={osc ? RED : INK} stroke={osc ? BLANCO : INK} strokeWidth={6} />
        : d ? <g><rect x={572} y={464} width={56} height={26} rx={10} fill={BLANCO} stroke={osc ? BLANCO : INK} strokeWidth={5} /><path d="M 586 464 L 586 490 M 600 464 L 600 490 M 614 464 L 614 490" stroke={INK} strokeWidth={5} /></g>
          : <path d="M 578 474 Q 600 490 622 474" fill="none" stroke={osc ? BLANCO : INK} strokeWidth={8} strokeLinecap="round" />}
    </g>;
  }
  function Tunica() {
    return <g strokeLinejoin="round" strokeLinecap="round"><path d="M 500 850 Q 600 880 700 850 L 742 1150 Q 706 1130 672 1152 Q 636 1130 600 1152 Q 564 1130 528 1152 Q 494 1130 458 1150 Z" fill={BLANCO} stroke={INK} strokeWidth={14} />
      <path d="M 552 910 L 532 1120 M 600 910 L 600 1120 M 648 910 L 668 1120" stroke={GRY} strokeWidth={11} fill="none" /><path d="M 494 838 Q 600 872 706 838 L 708 886 Q 600 918 492 886 Z" fill={YEL} stroke={INK} strokeWidth={12} /></g>;
  }
  function Laurel() {
    return <g>{[-1, 1].map(function (l) { return [0, 1, 2, 3].map(function (i) { var a = (-90 + l * (20 + i * 22)) * Math.PI / 180, x = 600 + 82 * Math.cos(a), y = 372 + 92 * Math.sin(a); return <ellipse key={l + ':' + i} cx={x} cy={y} rx={30} ry={13} fill={GRN} stroke={INK} strokeWidth={8} transform={'rotate(' + (-90 + l * (20 + i * 22) + 90 + l * 18) + ' ' + x + ' ' + y + ')'} />; }); })}</g>;
  }

  // Homero, el griego (pip)
  function EscHomero(props) {
    var T = props.T, at = props.at;
    var kA = tramo(T, props.cAnos - 1.2, props.cAnos + 0.5, Easing.easeInOutCubic), ano = Math.round(3000 * kA / 50) * 50;
    var f2 = tramo(T, props.cHom - 0.35, props.cHom + 0.25), quita = tramo(T, props.cHom2 - 0.35, props.cHom2 + 0.1);
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - f2, transform: 'translateX(' + (-200 * f2).toFixed(0) + 'px)' }}>
          <Svg>
            <g transform="translate(420 560)">
              <path d={'M -210 ' + (-300 * prog(T, at, 0.6)) + ' L 210 ' + (-300 * prog(T, at, 0.6)) + ' L 210 ' + (300 * prog(T, at, 0.6)) + ' L -210 ' + (300 * prog(T, at, 0.6)) + ' Z'} fill={BLANCO} stroke={INK} strokeWidth={11} />
              {[-1, 1].map(function (l) { return <g key={l} transform={'translate(0 ' + (l * 300 * prog(T, at, 0.6)) + ')'}><rect x={-240} y={-34} width={480} height={68} rx={34} fill={YEL} stroke={INK} strokeWidth={11} /><circle cx={-256} cy={0} r={22} fill={INK} /><circle cx={256} cy={0} r={22} fill={INK} /></g>; })}
              {[0, 1, 2, 3, 4].map(function (i) { return <Traza key={i} T={T} c={at + 0.35 + i * 0.12} dur={0.5} d={'M -140 ' + (-190 + i * 84) + ' q 35 -26 70 0 t 70 0 t 70 0 t ' + (i === 4 ? 20 : 70) + ' 0'} g={9} color={GRY} />; })}
            </g>
          </Svg>
          <E.Titulo T={T} x={780} y={300} c={at + 0.25} ancla="izq" tam={0.9}>Escrita hace casi</E.Titulo>
          <E.Pos x={780} y={470} e={entra(T, props.cAnos - 1.2, { dy: 40 })} ancla="izq"><div style={{ fontFamily: F, fontWeight: 900, fontSize: 230, letterSpacing: '-0.05em', color: INK, lineHeight: 1, whiteSpace: 'nowrap' }}>{String(ano).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}</div></E.Pos>
          <E.Titulo T={T} x={780} y={640} c={props.cAnos - 0.1} ancla="izq" tam={0.9} marcadas={['años']}>años</E.Titulo>
        </div>
        {f2 > 0 ? (
          <div style={{ position: 'absolute', inset: 0, opacity: f2 }}>
            <E.Titulo T={T} x={640} y={300} c={props.cHom} ancla="izq" tam={1.75}>Homero</E.Titulo>
            {quita < 1 ? <div style={{ position: 'absolute', inset: 0, opacity: 1 - quita, transform: 'translateY(' + (300 * quita * quita).toFixed(0) + 'px) rotate(' + (7 * quita).toFixed(1) + 'deg)' }}>
              <E.Titulo T={T} x={640} y={500} c={props.cSim} ancla="izq" tam={1.75}>Simpson</E.Titulo>
              <E.Tachon T={T} x={990} y={506} w={760} c={props.cSim + 0.35} rot={-3} />
              <Comida T={T} n="dona" x={330} y={500} tam={330} c={props.cSim - 0.05} sonido="pop" />
            </div> : null}
            <Suelo x={330} y={960} w={460} op={quita} />
            {T >= props.cHom2 - 0.2 ? <Tor T={T} x={330} y={960} s={0.52} c={props.cHom2 - 0.2} ropa={{ camiseta: BLANCO, short: BLANCO }} brazos={HG.gestos(T, [{ b: HG.QUIETO }, { c: props.cHom2 + 0.2, b: { I: [12, 8], D: [62, 150] } }])} extra={function () { return <g><Tunica /><Barba /><Laurel /></g>; }} /> : null}
            <E.Titulo T={T} x={640} y={500} c={props.cGri} ancla="izq" tam={1.0} marcadas={['griego']}>{'el escritor griego'}</E.Titulo>
          </div>
        ) : null}
      </E.Escena>
    );
  }

  /* ---- el mar, el barco, las sirenas ---- */
  function ola(T, y, amp, largo, vel, x0, x1) {
    var d = 'M ' + x0 + ' ' + y;
    for (var x = x0; x <= x1; x += 40) d += ' L ' + x + ' ' + (y + Math.sin(x / largo + T * vel) * amp + Math.sin(x / largo * 2.3 - T * vel * 0.7) * amp * 0.35).toFixed(1);
    return d;
  }
  function Mar(props) {
    var T = props.T, x0 = props.x0, x1 = props.x1;
    return <g>
      <path d={ola(T, props.y, 13, 110, 1.5, x0, x1) + ' L ' + x1 + ' ' + (props.hasta || 1500) + ' L ' + x0 + ' ' + (props.hasta || 1500) + ' Z'} fill={props.atras ? '#E9E5DD' : '#F3F0EA'} stroke={INK} strokeWidth={props.atras ? 8 : 11} strokeLinejoin="round" />
      {props.atras ? null : [0, 1, 2].map(function (i) { return <path key={i} d={ola(T + i * 2, props.y + 70 + i * 62, 9, 90, 1.2, x0, x1)} fill="none" stroke={GRY} strokeWidth={9} strokeLinecap="round" strokeDasharray={(110 + i * 40) + ' ' + (170 + i * 50)} strokeDashoffset={-T * 40 * (i + 1)} />; })}
    </g>;
  }
  function Nota8(props) { return <g transform={'translate(' + props.x + ' ' + props.y + ') rotate(' + (props.rot || 0) + ') scale(' + (props.s || 1) + ')'} opacity={props.op}><path d="M 0 0 L 0 -92 L 58 -106 L 58 -16" fill="none" stroke={props.color || INK} strokeWidth={13} strokeLinejoin="round" /><ellipse cx={-17} cy={3} rx={21} ry={16} fill={props.color || INK} /><ellipse cx={41} cy={-13} rx={21} ry={16} fill={props.color || INK} /></g>; }
  function Sirena(props) {
    var T = props.T, m = props.mala || 0, canta = 0.5 + 0.5 * Math.sin(T * 6 + props.fase), b = Math.sin(T * 1.8 + props.fase) * 4;
    return (
      <g transform={'translate(' + props.x + ' ' + (props.y + Math.sin(T * 1.4 + props.fase) * 4) + ') scale(' + ((props.espejo ? -1 : 1) * (props.s || 1)) + ' ' + (props.s || 1) + ')'}>
        <path d="M 74 -150 Q 100 -40 92 40 Q 40 70 -62 40 Q -100 -40 -66 -160 Z" fill={INK} />
        <path d="M -46 -10 Q -66 90 30 112 Q 130 130 176 62 L 226 78 L 206 26 L 240 -14 L 186 0 Q 130 66 62 30 Q 52 12 46 -10 Z" fill={GRN} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M -44 4 Q -50 -70 -26 -92 L 28 -92 Q 52 -70 46 4 Q 0 26 -44 4 Z" fill={BLANCO} stroke={INK} strokeWidth={10} />
        <path d="M -48 -84 Q -56 -24 -34 6 Q -4 -40 -6 -92 Z M 48 -84 Q 58 -24 38 6 Q 8 -40 6 -92 Z" fill={INK} />
        <path d={'M 40 -74 Q 90 -60 ' + (112 + b) + ' ' + (-118 + b)} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={'M 40 -74 Q 90 -60 ' + (112 + b) + ' ' + (-118 + b)} fill="none" stroke={BLANCO} strokeWidth={14} strokeLinecap="round" />
        <circle cx={0} cy={-142} r={52} fill={BLANCO} stroke={INK} strokeWidth={10} />
        <path d="M -54 -140 Q -60 -210 0 -208 Q 62 -210 54 -138 Q 34 -178 0 -178 Q -36 -178 -54 -140 Z" fill={INK} />
        {m > 0.5 ? <g><path d="M -34 -158 L -10 -148 M 34 -158 L 10 -148" stroke={INK} strokeWidth={8} strokeLinecap="round" /><circle cx={-20} cy={-138} r={8} fill={RED} /><circle cx={20} cy={-138} r={8} fill={RED} />
          <path d="M -30 -122 L 30 -122 Q 24 -92 0 -92 Q -24 -92 -30 -122 Z" fill={INK} /><path d="M -24 -121 L -15 -108 L -6 -121 Z M 6 -121 L 15 -108 L 24 -121 Z" fill={BLANCO} /></g>
          : <g><path d="M -28 -142 Q -20 -152 -12 -142 M 12 -142 Q 20 -152 28 -142" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /><ellipse cx={0} cy={-115} rx={9 + 3 * canta} ry={6 + 9 * canta} fill={RED} stroke={INK} strokeWidth={6} /></g>}
      </g>
    );
  }
  function Roca(props) {
    var T = props.T, m = props.mala || 0;
    return <g transform={'translate(' + props.x + ' ' + props.y + ')'}>
      <Sirena T={T} x={-230} y={-190} s={1.15} fase={0} mala={m} espejo />
      <path d="M -520 130 L -440 -60 L -330 -120 L -200 -90 L -110 -260 L 20 -330 L 140 -250 L 230 -60 L 380 -110 L 480 130 Z" fill={GRY} stroke={INK} strokeWidth={13} strokeLinejoin="round" />
      <path d="M -110 -260 L -60 -120 L -130 20 M 140 -250 L 90 -90 M 380 -110 L 330 20" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
      <Sirena T={T} x={30} y={-390} s={1.25} fase={2} mala={m} espejo />
      <Sirena T={T} x={330} y={-170} s={1.1} fase={4} mala={m} espejo />
      {m > 0 ? <g opacity={m} transform="translate(-330 60)"><path d="M -60 20 L 60 -10 M -50 -14 L 54 26" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M -60 20 L 60 -10 M -50 -14 L 54 26" stroke={BLANCO} strokeWidth={16} strokeLinecap="round" /><circle cx={0} cy={-56} r={44} fill={BLANCO} stroke={INK} strokeWidth={10} /><circle cx={-16} cy={-60} r={10} fill={INK} /><circle cx={16} cy={-60} r={10} fill={INK} /><path d="M -12 -32 L 12 -32" stroke={INK} strokeWidth={8} strokeLinecap="round" /></g> : null}
    </g>;
  }
  // el barco: rema (0..1 cuanta fuerza), tapones 0..1, cuerda 0..1, jala 0..1 (Odiseo forcejea), encanto 0..1
  function Barco(props) {
    var T = props.T, bob = Math.sin(T * 1.5) * 9, incl = Math.sin(T * 1.1) * 1.4, J = props.jala || 0;
    var rem = Math.sin(T * 3.1), gente = [-370, -250, -130, 130, 250, 370];
    var tiro = J * (Math.sin(T * 11) * 7 + Math.sin(T * 5) * 9);
    var vueltas = [655, 712, 769, 826, 883, 1140, 1196];
    return (
      <div style={{ position: 'absolute', left: 0, top: 0, transform: 'translate(' + props.x + 'px,' + (props.y + bob) + 'px) rotate(' + incl.toFixed(2) + 'deg)' }}>
        <svg width={10} height={10} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
          <path d="M 0 20 L 0 -640" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d="M 0 20 L 0 -640" stroke={BLANCO} strokeWidth={22} strokeLinecap="round" />
          <path d={'M -300 -600 Q 0 -640 300 -600 Q ' + (330 + 14 * Math.sin(T * 1.7)) + ' -500 286 -408 Q 0 -452 -286 -408 Q ' + (-318 + 14 * Math.sin(T * 1.7)) + ' -500 -300 -600 Z'} fill={YEL} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
          <path d="M -150 -621 Q -128 -520 -146 -430 M 150 -621 Q 172 -520 146 -430" fill="none" stroke={INK} strokeWidth={8} opacity={0.5} />
          <path d="M -330 -602 L 330 -602" stroke={INK} strokeWidth={22} strokeLinecap="round" />
        </svg>
        <div style={{ position: 'absolute', left: -960 + tiro, top: 0 }}>
          <Tor T={T} x={960} y={22} s={0.315} boca={props.boca || 'sonrisa'} ojos={props.ojos} gesto={props.gesto} ropa={{ camiseta: BLANCO, short: BLANCO }} rot={J * Math.sin(T * 7) * 5}
            brazos={props.cuerda > 0.05 ? { I: [5, 2], D: [5, 2] } : props.brazos || HG.QUIETO} extra={function () {
              return <g><Tunica /><Barba color={INK} boca={props.boca} /><path d="M 516 372 Q 600 340 684 372" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M 518 372 Q 600 341 682 372" fill="none" stroke={YEL} strokeWidth={14} strokeLinecap="round" />{vueltas.map(function (y, i) {
                var k = clamp(props.cuerda * vueltas.length - i, 0, 1); if (k <= 0) return null;
                var a = i < 5 ? 348 : 470, b = i < 5 ? 852 : 730, d = 'M ' + a + ' ' + (y - 8) + ' Q 600 ' + (y + 40) + ' ' + b + ' ' + (y - 8);
                return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={40} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} /><path d={d} stroke={GRY} strokeWidth={20} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} /></g>;
              })}</g>;
            }} />
        </div>
        <svg width={10} height={10} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
          {gente.map(function (x, i) {
            var dx = rem * 9 * (props.rema == null ? 1 : props.rema), tp = clamp((props.tapones || 0) * 6 - i, 0, 1), tpE = tp > 0 ? Easing.easeOutBack(tp) : 0;
            return <g key={i} transform={'translate(' + (x + dx) + ' -36)'}>
              <path d="M -46 90 Q -48 6 0 4 Q 48 6 46 90 Z" fill={BLANCO} stroke={INK} strokeWidth={10} /><circle cx={0} cy={-44} r={42} fill={BLANCO} stroke={INK} strokeWidth={10} />
              <circle cx={4} cy={-50} r={5} fill={INK} /><circle cx={28} cy={-50} r={5} fill={INK} /><path d={tp > 0.5 ? 'M 4 -28 Q 16 -18 28 -28' : 'M 6 -26 L 26 -26'} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
              {tpE > 0 ? <g transform={'translate(-24 -44) scale(' + tpE.toFixed(3) + ')'}><path d="M 0 -20 Q 6 -64 34 -54" fill="none" stroke={INK} strokeWidth={9} /><circle r={24} fill={YEL} stroke={INK} strokeWidth={9} /></g> : null}
            </g>;
          })}
          <path d="M -520 20 Q -640 -30 -650 -170 Q -590 -130 -560 -60 L 560 -60 Q 610 -140 680 -210 Q 690 -60 560 70 Q 470 170 300 176 L -300 176 Q -450 170 -520 20 Z" fill={BLANCO} stroke={INK} strokeWidth={14} strokeLinejoin="round" />
          <path d="M -548 -20 L 582 -20" stroke={YEL} strokeWidth={26} /><path d="M -556 -4 L 590 -4 M -500 60 L 566 60" stroke={INK} strokeWidth={7} />
          <g transform="translate(500 34)"><path d="M -46 0 Q 0 -44 46 0 Q 0 34 -46 0 Z" fill={BLANCO} stroke={INK} strokeWidth={9} /><circle r={13} fill={INK} /></g>
          {gente.map(function (x, i) { var a = 24 + rem * 20 * (props.rema == null ? 1 : props.rema), r = a * Math.PI / 180, x2 = x - Math.sin(r) * 270, y2 = 20 + Math.cos(r) * 270; return <g key={i}><path d={'M ' + x + ' 20 L ' + x2 + ' ' + y2} stroke={INK} strokeWidth={15} strokeLinecap="round" /><ellipse cx={x2} cy={y2} rx={18} ry={44} fill={YEL} stroke={INK} strokeWidth={8} transform={'rotate(' + a + ' ' + x2 + ' ' + y2 + ')'} /></g>; })}
        </svg>
      </div>
    );
  }
  function Canto(props) {
    // notas que van de la roca al barco
    var T = props.T, out = [], n = 9;
    for (var i = 0; i < n; i++) {
      var u = ((T - props.c) * 0.24 + i / n) % 1; if ((T - props.c) * 0.24 < i / n * 0.9 && T - props.c < 4) continue;
      var x = lerp(props.de[0], props.a[0], u), y = lerp(props.de[1], props.a[1], u) + Math.sin(u * 9 + i) * 70;
      out.push(<Nota8 key={i} x={x} y={y} s={1.1 + 0.4 * Math.sin(Math.PI * u)} rot={Math.sin(T * 3 + i) * 14} color={i % 3 === 0 ? YEL : i % 3 === 1 ? INK : RED} op={Math.sin(Math.PI * u) * (props.op == null ? 1 : props.op)} />);
    }
    return <g>{out}</g>;
  }

  // parte 1: el paso de las sirenas y el plan (pip)
  function EscOdisea1(props) {
    var T = props.T, at = props.at, XR = 3050;
    var xb = lerp(540, 720, tramo(T, at, props.cSir, Easing.easeInOutSine));
    var mala = tramo(T, props.cTrampa, props.cTrampa + 0.35), cuerda = tramo(T, props.cAmarra - 0.1, props.cAmarra + 1.8, Easing.linear);
    var tomas = [{ x: 960, y: 470, z: 0.86 }, { c: props.cSir - 0.7, d: 1.5, x: XR - 120, y: 480, z: 1.0, ease: Easing.easeInOutQuart }, { c: props.cTent - 0.5, d: 1.5, x: 2000, y: 480, z: 0.6 }, { c: props.cTrampa - 0.4, d: 1.0, x: XR - 60, y: 430, z: 1.12 },
      { c: props.cAntes - 0.8, d: 1.5, x: 1010, y: 480, z: 0.95, ease: Easing.easeInOutQuart }, { c: props.cAmarra - 0.6, d: 1.3, x: 1020, y: 480, z: 1.5 }];
    var ordena = T > props.cAntes && T < props.cAmarra;
    return (
      <E.Escena T={T} at={at} dur={props.dur} empuje={0}>
        <K.Viaje T={T} tomas={tomas}>
          <Svg><Mar T={T} y={740} x0={-1400} x1={5200} atras /></Svg>
          <Svg><Roca T={T} x={XR} y={800} mala={mala} /></Svg>
          <Barco T={T} x={xb} y={690} cuerda={cuerda} boca={T > props.cNada ? 'abierta' : ordena ? 'abierta' : 'sonrisa'} gesto={T > props.cAmarra - 0.5 ? { cejas: 'enojo' } : null}
            brazos={HG.gestos(T, [{ b: HG.QUIETO }, { c: props.cAntes, b: { I: [14, 10], D: [82, 112] } }])} />
          <Svg><Mar T={T} y={850} x0={-1400} x1={5200} />{T > props.cSir ? <Canto T={T} c={props.cSir + 0.2} de={[XR - 320, 420]} a={[xb + 200, 330]} op={1 - tramo(T, props.cTrampa - 0.3, props.cTrampa)} /> : null}</Svg>
          <E.Burbuja T={T} x={xb + 430} y={372} c={props.cAntes + 0.4} s={props.cAmarra - 0.6} tam={1.15}>¡Átenme al mástil!</E.Burbuja>
        </K.Viaje>
        <E.Rot T={T} x={110} y={140} c={at + 0.3} s={props.cSir - 0.5} ancla="izq" dir="ninguna" tam={1.4} fondo="amarillo">Odiseo y su tripulación</E.Rot>
        <E.Titulo T={T} x={110} y={150} c={props.cSir + 0.1} s={props.cTent - 0.3} ancla="izq" tam={1.1}>Las sirenas</E.Titulo>
        <E.Titulo T={T} x={110} y={150} c={props.cTent} s={props.cTrampa - 0.2} ancla="izq" tam={1.2} marcadas={['tentación']}>La tentación</E.Titulo>
        <E.Titulo T={T} x={110} y={150} c={props.cTrampa} s={props.cAntes - 0.5} ancla="izq" tam={1.35} marcadas={['Es', 'una', 'trampa'].map(function (w) { return w + ':rojo'; })}>Es una trampa</E.Titulo>
        <E.Titulo T={T} x={1000} y={200} c={props.cNada} ancla="izq" tam={0.96} marcadas={['nada']}>{'Por nada del mundo\nme suelten'}</E.Titulo>
      </E.Escena>
    );
  }

  // parte 2: escucha todo, quiere soltarse y no puede
  function EscOdisea2(props) {
    var T = props.T, at = props.at, xb = 1100, XRr = lerp(3000, 2400, tramo(T, at, at + props.dur, Easing.linear));
    var jala = tramo(T, props.cQuer - 0.3, props.cQuer + 0.4), tap = tramo(T, props.cTap - 0.2, props.cTap + 0.9, Easing.linear);
    var tomas = [{ x: 873, y: 430, z: 1.5 }, { c: props.cTrip - 0.3, d: 1.3, x: 900, y: 640, z: 1.45, ease: Easing.easeInOutQuart }, { c: props.cRem - 0.3, d: 1.6, x: 1740, y: 500, z: 0.82, ease: Easing.easeInOutQuart },
      { c: props.cQuer - 0.6, d: 1.3, x: 888, y: 430, z: 1.6, ease: Easing.easeInOutQuart }, { c: props.cNoP - 0.4, d: 1.6, x: 905, y: 405, z: 2.0 }];
    return (
      <E.Escena T={T} at={at} dur={props.dur} empuje={0}>
        <K.Viaje T={T} tomas={tomas}>
          <Svg><Mar T={T} y={740} x0={-1400} x1={5200} atras /></Svg>
          <Svg><Roca T={T} x={XRr} y={800} mala={0} /></Svg>
          <Barco T={T} x={xb} y={690} cuerda={1} jala={jala} tapones={tap} ojos={T > props.cEsc + 0.3 && T < props.cQuer ? 'corazon' : T >= props.cQuer ? 'espiral' : undefined} boca={jala > 0.3 ? 'dientes' : 'abierta'} />
          <Svg><Mar T={T} y={850} x0={-1400} x1={5200} /><Canto T={T} c={at - 5} de={[XRr - 320, 420]} a={[xb + 60, 330]} /></Svg>
        </K.Viaje>
        <E.Titulo T={T} x={110} y={150} c={props.cEsc} s={props.cTrip - 0.2} ancla="izq" tam={1.2} marcadas={['escucha']}>{'Él escucha\ntodo'}</E.Titulo>
        <E.Titulo T={T} x={110} y={150} c={props.cTap} s={props.cRem - 0.1} ancla="izq" tam={1.1} marcadas={['protectores']}>{'Ellos, con\nprotectores'}</E.Titulo>
        <E.Titulo T={T} x={110} y={150} c={props.cQuer} s={props.cNoP - 0.15} ancla="izq" tam={1.2}>{'Quería\nsoltarse…'}</E.Titulo>
        <E.Titulo T={T} x={110} y={150} c={props.cNoP} ancla="izq" tam={1.45} marcadas={['podía:rojo']}>{'…y no\npodía'}</E.Titulo>
      </E.Escena>
    );
  }

  // un trato con otra persona: si no cumplo, pago (pip)
  function EscApuesta(props) {
    var T = props.T, at = props.at, f = tramo(T, props.cCrea - 0.4, props.cCrea + 0.3, Easing.easeInOutQuart);
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - f, transform: 'translateX(' + (-400 * f).toFixed(0) + 'px) rotate(' + (-6 * f).toFixed(1) + 'deg)' }}>
          <E.Tarjeta T={T} x={740} y={530} w={1040} h={820} radio={18} c={at - 0.06} rot={-1.5}>
            <div style={{ padding: '56px 70px' }}>
              <div style={{ fontFamily: F, fontWeight: 900, fontSize: 92, letterSpacing: '-0.04em', color: INK }}>El trato</div>
              <div style={{ height: 12, width: 250, background: YEL, marginTop: 10 }} />
            </div>
          </E.Tarjeta>
          <Ficha T={T} x={320} y={450} ancla="izq" c={props.cMeta} ico="diana" txt="Mi meta de este mes" tam={1.25} fondo="amarillo" sonido="pop" />
          <Ficha T={T} x={320} y={600} ancla="izq" c={props.cDin} ico="dinero" txt="Si no la cumplo, pago" tam={1.25} fondo="rojo" sonido="error" g={0.15} />
          <Svg><Traza T={T} c={props.cDin + 0.8} dur={0.9} d="M 330 830 C 380 730 420 730 410 810 C 400 880 350 860 400 800 C 450 750 470 790 480 830 C 500 780 540 770 545 830 C 560 790 600 790 640 820" g={9} />
            <Traza T={T} c={props.cDin + 1.2} dur={0.9} d="M 810 830 C 860 760 880 740 880 830 C 890 780 930 760 940 830 C 980 760 1000 800 990 840 C 1040 800 1060 800 1120 815" g={9} />
            <path d="M 320 868 L 660 868 M 800 868 L 1140 868" stroke={GRY} strokeWidth={6} strokeLinecap="round" opacity={prog(T, at + 0.08, 0.4)} /></Svg>
          <E.Texto T={T} x={490} y={904} c={at + 0.12} mono tam={0.62} color={TENUE} quieto>TÚ</E.Texto>
          <E.Texto T={T} x={970} y={904} c={at + 0.16} mono tam={0.62} color={TENUE} quieto>OTRA PERSONA</E.Texto>
        </div>
        {f > 0 ? (
          <div style={{ position: 'absolute', inset: 0, opacity: f }}>
            <E.Icono T={T} n="bombillo" x={400} y={520} c={props.cCrea - 0.1} tam={420} grosor={7} />
            <Svg>{T > props.cCrea ? Array.apply(null, { length: 9 }).map(function (_, i) { var a = (-180 + i * 22.5) * Math.PI / 180, p = 0.5 + 0.5 * Math.sin(T * 5 + i); return <path key={i} d={'M ' + (400 + 250 * Math.cos(a)) + ' ' + (460 + 250 * Math.sin(a)) + ' L ' + (400 + (290 + 26 * p) * Math.cos(a)) + ' ' + (460 + (290 + 26 * p) * Math.sin(a))} stroke={YEL} strokeWidth={16} strokeLinecap="round" />; }) : null}</Svg>
            <E.Titulo T={T} x={730} y={400} c={props.cCrea} ancla="izq" tam={1.15} marcadas={['creativo']}>Sé creativo</E.Titulo>
            <E.Titulo T={T} x={730} y={600} c={props.cPlan} ancla="izq" tam={1.15} marcadas={['plan:verde']}>{'Invéntate\nun plan'}</E.Titulo>
          </div>
        ) : null}
      </E.Escena>
    );
  }

  // llegas cansado: el camino largo (cocinar) contra el corto (pedir a domicilio)
  function EscDomicilio(props) {
    var T = props.T, at = props.at;
    var f = tramo(T, props.cQue - 0.5, props.cQue + 0.5, Easing.easeInOutQuart), va = tramo(T, props.cSeg - 0.4, props.cSeg + 1.6, Easing.easeInOutSine);
    var n = (T - at) * 1.25, llega = clamp((T - at) / (props.cNada - at), 0, 1);
    var largo = 'M 420 560 C 520 260 640 260 700 420 C 760 600 880 600 940 400 C 1000 220 1120 220 1180 400 C 1230 540 1330 520 1380 380';
    var corto = 'M 420 700 L 1370 800';
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        <div style={{ position: 'absolute', inset: 0, opacity: 1 - f, transform: 'scale(' + (1 - 0.08 * f).toFixed(3) + ')' }}>
          <Svg>
            <path d="M -40 900 L 1960 900" stroke={INK} strokeWidth={11} />
            {/* nevera vacia */}
            <g transform="translate(1420 0)" opacity={prog(T, at + 0.2, 0.4)}>
              <rect x={0} y={270} width={330} height={620} rx={26} fill={BLANCO} stroke={INK} strokeWidth={13} />
              {T > props.cNada - 0.3 ? <g><rect x={26} y={296} width={278} height={568} rx={12} fill="rgba(255,212,0,0.28)" stroke={INK} strokeWidth={8} /><path d="M 26 440 L 304 440 M 26 590 L 304 590 M 26 740 L 304 740" stroke={INK} strokeWidth={8} />
                <path d={'M 330 270 L ' + (330 + 190 * tramo(T, props.cNada - 0.3, props.cNada + 0.2)) + ' 320 L ' + (330 + 190 * tramo(T, props.cNada - 0.3, props.cNada + 0.2)) + ' 850 L 330 890 Z'} fill={BLANCO} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
                <path d={'M ' + (120 + Math.sin(T * 5) * 30) + ' ' + (520 + Math.cos(T * 6) * 26) + ' q 10 -14 20 0 q 10 -14 20 0'} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
                : <path d="M 290 420 L 290 560" stroke={INK} strokeWidth={14} strokeLinecap="round" />}
            </g>
          </Svg>
          <Camina T={T} x={220} y={904} s={0.5} w={200} n={Math.min(n, 5.0)} inclina={13} cabeza={-14} braceo={12} alto={36} c={at + 0.02} />
          <Svg op={prog(T, props.cHam - 0.1, 0.3)}><g transform={'translate(' + (440 + Math.min(n, 5) * 100) + ' 235)'}><path d="M -110 40 Q -130 -70 -10 -76 Q 120 -84 126 6 Q 128 86 20 86 Q -80 90 -110 40 Z" fill={BLANCO} stroke={INK} strokeWidth={10} /><circle cx={-60} cy={118} r={16} fill={BLANCO} stroke={INK} strokeWidth={8} /><circle cx={-78} cy={152} r={9} fill={BLANCO} stroke={INK} strokeWidth={7} /></g></Svg>
          <Comida T={T} n="hamburguesa" x={448 + Math.min(n, 5) * 100} y={240} tam={130} c={props.cHam} sonido="pop" amp={1} />
          <Ficha T={T} x={110} y={130} ancla="izq" c={props.cCan} ico="bateria" txt="Cansado" tam={1.2} sonido="pop" />
          <Ficha T={T} x={110} y={250} ancla="izq" c={props.cHam} ico="plato" txt="Con hambre" tam={1.2} />
          <E.Rot T={T} x={1585} y={200} c={props.cNada} dir="ninguna" tam={1.3} fondo="rojo">Nada preparado</E.Rot>
        </div>
        {f > 0 ? (
          <div style={{ position: 'absolute', inset: 0, opacity: f, transform: 'scale(' + (1.08 - 0.08 * f).toFixed(3) + ')' }}>
            <E.Titulo T={T} x={110} y={130} c={props.cQue} ancla="izq" tam={0.95} s={props.cSeg - 0.2}>¿Qué es más probable?</E.Titulo>
            <E.Titulo T={T} x={110} y={130} c={props.cSeg} ancla="izq" tam={0.95} marcadas={['segunda:rojo']}>La segunda opción</E.Titulo>
            <Svg>
              <Traza T={T} c={props.cPrep} dur={1.4} d={largo} g={34} color={GRY} /><Traza T={T} c={props.cPedir - 0.1} dur={0.5} d={corto} g={34} color={YEL} />
            </Svg>
            <Tor T={T} x={lerp(300, 1240, va)} y={lerp(860, 950, va)} s={0.36} boca={va > 0.9 ? 'sonrisa' : 'triste'} rot={va > 0 && va < 1 ? Math.sin(T * 13) * 4 : 0} />
            <Pop T={T} x={1600} y={350} c={props.cPrep + 0.2} sonido="pop"><div style={{ width: 400, height: 330, background: BLANCO, borderRadius: 34, boxShadow: L.SOMBRA_CHICA, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 1 - 0.45 * va }}><E.Ico n="olla" p={1} tam={190} grosor={8.5} /><div style={{ fontFamily: F, fontWeight: 800, fontSize: 42, color: INK, marginTop: 6 }}>Cocinar desde cero</div></div></Pop>
            <Pop T={T} x={1600} y={800} c={props.cPedir} sonido="pop" esc={1 + 0.08 * va}><div style={{ width: 400, height: 330, background: BLANCO, borderRadius: 34, boxShadow: L.SOMBRA_CHICA, border: va > 0.02 ? '12px solid ' + YEL : undefined, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}><div style={{ display: 'flex', alignItems: 'center' }}><E.Ico n="celular" p={1} tam={150} grosor={9} /><Com n="pizza" tam={150} /></div><div style={{ fontFamily: F, fontWeight: 800, fontSize: 42, color: INK, marginTop: 10 }}>Pedir a domicilio</div></div></Pop>
          </div>
        ) : null}
      </E.Escena>
    );
  }

  // 3 a 4 platos habituales (pip)
  function EscPlatos34(props) {
    var T = props.T, at = props.at;
    var pl = [['pollo', 'arroz', 'brocoli'], ['pescado', 'papa', 'espinaca'], ['huevo', 'pan', 'aguacate'], ['legumbres', 'arroz', 'manzana']];
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        <E.Titulo T={T} x={110} y={150} c={props.c34} ancla="izq" tam={1.05} marcadas={['3', 'a', '4']}>3 a 4 platos de siempre</E.Titulo>
        {pl.map(function (p, i) {
          var c = props.c34 + 0.1 + i * 0.22, x = 260 + i * 330, come = ePop(T, c, 0.45); if (T >= c) sonido('pop', c, 0.25);
          return (
            <Pop key={i} T={T} x={x} y={470} c={at - 0.02 + i * 0.08} rot={0}>
              <div style={{ position: 'relative', width: 300, height: 300, opacity: i === 3 ? 0.98 : 1 }}>
                <svg width={300} height={300} viewBox="0 0 300 300" style={{ position: 'absolute', overflow: 'visible' }}><ellipse cx={150} cy={296} rx={130} ry={14} fill="rgba(20,17,15,0.13)" /><circle cx={150} cy={150} r={142} fill={BLANCO} stroke={INK} strokeWidth={10} strokeDasharray={i === 3 ? '16 22' : undefined} strokeLinecap="round" /><circle cx={150} cy={150} r={108} fill="none" stroke={GRY} strokeWidth={7} /></svg>
                <div style={{ position: 'absolute', inset: 0, opacity: come.opacity, transform: 'translateY(' + come.y.toFixed(1) + 'px) scale(' + come.escala.toFixed(3) + ')' }}><div style={{ position: 'absolute', left: 30, top: 44, transform: 'rotate(-8deg)' }}><Com n={p[0]} tam={132} /></div><div style={{ position: 'absolute', left: 142, top: 50 }}><Com n={p[1]} tam={118} /></div><div style={{ position: 'absolute', left: 92, top: 140 }}><Com n={p[2]} tam={118} /></div></div>
              </div>
            </Pop>
          );
        })}
        {[['Que disfrutes', props.cDis], ['Nutritivos', props.cNut], ['Fáciles de preparar', props.cFac]].map(function (q, i) { return <Ficha key={i} T={T} x={110 + [0, 420, 780][i]} y={800} ancla="izq" c={q[1]} txt={q[0]} fondo={i === 2 ? GRN : i === 1 ? YEL : BLANCO} tam={1.18} sonido="pop" />; })}
      </E.Escena>
    );
  }

  function EscSnack(props) {
    var T = props.T, at = props.at;
    return (
      <E.Escena T={T} at={at} dur={props.dur} fondo="amarillo" puntos={false}>
        <K.Telefono T={T} horizontal x={1290} y={560} w={530} c={at + 0.02} clip={props.clip} cClip={at - 0.1} bucle giro={-7} rot={-2} />
        <E.Titulo T={T} x={90} y={320} c={props.cSnack} ancla="izq" tam={1.0}>{'Un snack\nsaludable'}</E.Titulo>
        <E.Rot T={T} x={90} y={560} c={props.cYog} ancla="izq" dir="ninguna" tam={1.5}>Yogur</E.Rot>
        <E.Rot T={T} x={90} y={668} c={props.cFru} ancla="izq" dir="ninguna" tam={1.5} fondo="blanco">Frutas</E.Rot>
        <E.Titulo T={T} x={90} y={860} c={props.cAns} ancla="izq" tam={0.66}>{'Para cuando\nte dé ansiedad'}</E.Titulo>
      </E.Escena>
    );
  }

  // la manana antes de entrenar: cada paso es una valla entre la cama y el gimnasio. Con la ropa lista desde la noche anterior, dos menos
  var VALLAS = [['alarma', 'Levantarte'], ['gota', 'Lavarte la cara'], ['ducha', 'Bañarte'], ['camiseta', 'Buscar la ropa'], ['zapatilla', 'Ponértela']];
  function EscManana(props) {
    var T = props.T, at = props.at, Y = 820, x0 = 640, paso = 362, G = 2580, corta = props.cCorre != null;
    var quita = tramo(T, props.cQuita - 0.2, props.cQuita + 0.9, Easing.easeInOutCubic);
    var junta2 = corta ? tramo(T, props.cQuita + 0.4, props.cQuita + 1.5, Easing.easeInOutQuart) : 0, gx = G - 2 * paso * junta2;
    var X = function (i) { return x0 + i * paso; };
    var llega = G - 2 * paso + 20, nC = corta && T > props.cCorre ? clamp((T - props.cCorre) / (at + props.dur - 0.3 - props.cCorre), 0, 1) * (llega - 270) / 115 : 0, xT = 270 + nC * 115, entro = xT > llega - 5, mx = corta ? X(1) + 181 : X(3) + 181;
    var brinco = 0; [0, 1, 2].forEach(function (i) { var u = (xT - (X(i) - 190)) / 362; if (u > 0 && u < 1) brinco = Math.max(brinco, Math.pow(Math.sin(Math.PI * u), 0.6)); });
    var suena = !corta && T > at + 0.4 && T < props.cs[0] + 0.6;
    return (
      <E.Escena T={T} at={at} dur={props.dur} empuje={0}>
        <K.Viaje T={T} tomas={props.tomas}>
          <Svg>
            <path d={'M -1400 ' + Y + ' L 5200 ' + Y} stroke={INK} strokeWidth={13} />
            <g transform={'translate(' + gx + ' ' + Y + ')'}>
              <path d="M -230 0 L -230 -560 L 330 -560 L 330 0 Z" fill={YEL} stroke={INK} strokeWidth={15} strokeLinejoin="round" /><rect x={-60} y={-280} width={220} height={280} fill={BLANCO} stroke={INK} strokeWidth={13} />
              <g transform="translate(50 -420) scale(1.35)"><path d="M -70 0 L 70 0" stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d="M -90 -36 L -90 36 M -62 -48 L -62 48 M 90 -36 L 90 36 M 62 -48 L 62 48" stroke={INK} strokeWidth={20} strokeLinecap="round" /></g>
            </g>
          </Svg>
          {VALLAS.map(function (v, i) {
            var c = props.cs[i], q = i >= 3 ? quita : 0;
            if (T < c || q >= 1) return null;
            var e = ePop(T, c, 0.45), W = 326, H = 286;
            return (
              <div key={i} style={{ position: 'absolute', left: X(i) - W / 2, top: Y - H - 6, opacity: e.opacity * (1 - Math.max(0, q - 0.8) * 5), transform: 'translate(' + ((mx - X(i) + (i - 3.5) * 120) * q).toFixed(1) + 'px,' + (e.y - 620 * q).toFixed(1) + 'px) scale(' + (e.escala * (1 - 0.45 * q)).toFixed(3) + ') rotate(' + (22 * q).toFixed(1) + 'deg)', transformOrigin: '50% 100%' }}>
                <div style={{ width: W, height: H, background: BLANCO, border: '12px solid ' + INK, boxSizing: 'border-box', borderRadius: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <E.Ico n={v[0]} T={T} c={c} tam={146} grosor={9} />
                  <div style={{ fontFamily: F, fontWeight: 800, fontSize: 41, color: INK, whiteSpace: 'nowrap', marginTop: 8, letterSpacing: '-0.03em' }}>{v[1]}</div>
                </div>
              </div>
            );
          })}
          {corta ? null : props.cs.map(function (c, i) { sonido('pop', c, 0.2); return null; })}
          {nC > 0 ? (entro ? null : <Camina T={T} x={xT} y={Y + 4 - 330 * brinco} s={0.46} n={nC} fijo inclina={9} braceo={44} codo={64} alto={120} />)
            : <Tor T={T} x={270} y={Y + 4} s={0.46} boca={quita > 0.6 ? 'sonrisa' : 'ondulada'} gesto={quita > 0.6 ? null : { cejas: 'triste' }} ojos={!corta && T < props.cs[0] + 0.2 ? 'dormido' : undefined} />}
          {!corta && T < props.cs[0] + 0.2 ? <Svg><Zzz T={T} x={345} y={250} color={INK} /></Svg> : null}
          {!corta ? <E.Pos x={270} y={125 + (suena ? 6 * Math.sin(T * 50) : 0)} e={junta(ePop(T, at + 0.45, 0.45), sale(T, props.cs[0] - 0.5))}><E.Ico n="alarma" T={T} p={1} tam={180} grosor={9} /></E.Pos> : null}
          {quita > 0 ? <Svg op={quita * (corta ? 1 - tramo(T, props.cCorre - 0.5, props.cCorre + 0.3) : 1)}><Luna x={mx} y={130} s={1.2} /></Svg> : null}
        </K.Viaje>
        {props.titulos.map(function (q, i) { return <E.Titulo key={i} T={T} x={q.der ? 1830 : 110} y={130} c={q.c} s={q.s} ancla={q.der ? 'der' : 'izq'} tam={q.tam || 1.0} marcadas={q.m}>{q.txt}</E.Titulo>; })}
      </E.Escena>
    );
  }

  // la lista del mercado, siempre la misma (pip)
  function EscListaCompras(props) {
    var T = props.T, at = props.at;
    var it = [['huevo', 'Huevos'], ['pollo', 'Pollo'], ['legumbres', 'Legumbres'], ['brocoli', 'Verduras'], ['banana', 'Frutas']];
    var hoja = function (x, y, rot, c, k) {
      return (
        <E.Pos x={x} y={y} e={entra(T, c, { dy: 130, dur: 0.6 })} rot={rot}>
          <div style={{ width: 520, height: 760, background: BLANCO, borderRadius: 14, boxShadow: L.SOMBRA, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 170, top: -22, width: 180, height: 50, background: YEL, transform: 'rotate(-2deg)', opacity: 0.92 }} />
            <div style={{ padding: '64px 46px 0', fontFamily: F, fontWeight: 900, fontSize: 56, letterSpacing: '-0.03em', color: INK }}>{k ? 'Semana ' + k : 'La lista'}</div>
            {it.map(function (q, i) {
              var ci = k > 1 ? c + 0.3 + i * 0.05 : props.cLista + i * 0.16, on = clamp((T - ci) / 0.3, 0, 1);
              return <div key={i} style={{ position: 'absolute', left: 46, top: 168 + i * 112, display: 'flex', alignItems: 'center', gap: 20, opacity: on, transform: 'translateX(' + (30 * (1 - Easing.easeOutCubic(on))).toFixed(1) + 'px)' }}>
                <svg width={52} height={52} viewBox="0 0 52 52"><rect x={5} y={5} width={42} height={42} rx={10} fill={on > 0.9 ? GRN : BLANCO} stroke={INK} strokeWidth={6} /><path d="M 15 27 L 23 35 L 38 17" fill="none" stroke={BLANCO} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={on > 0.9 ? 1 : 0} /></svg>
                <Com n={q[0]} tam={88} /><div style={{ fontFamily: F, fontWeight: 700, fontSize: 42, color: INK }}>{q[1]}</div></div>;
            })}
          </div>
        </E.Pos>
      );
    };
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        {hoja(1170, 590, 5, props.cMismo + 0.35, 3)}{hoja(800, 580, 1.5, props.cMismo, 2)}{hoja(400, 570, -3, at - 0.06, T >= props.cMismo - 0.1 ? 1 : 0)}
        <E.Titulo T={T} x={730} y={260} c={props.cOrg} s={props.cMismo - 0.35} ancla="izq" tam={1.0} marcadas={['compras']}>{'Organiza\ntus compras'}</E.Titulo>
        {T > props.cOrg - 0.3 ? <E.Pos x={lerp(1700, 980, tramo(T, props.cOrg - 0.2, props.cOrg + 0.9, Easing.easeOutQuart)) - 1500 * tramo(T, props.cMismo - 0.7, props.cMismo + 0.1, Easing.easeInCubic)} y={650} e={junta(ePop(T, props.cOrg - 0.2, 0.4), sale(T, props.cMismo + 0.1))}><E.Ico n="carrito" p={1} tam={330} grosor={8} /></E.Pos> : null}
        <E.Rot T={T} x={1010} y={120} c={props.cMismo + 0.2} dir="ninguna" tam={1.5} fondo="amarillo">Siempre lo mismo</E.Rot>
      </E.Escena>
    );
  }

  // cara chica con su peinado
  function Cara(props) {
    var q = props.tipo;
    return (
      <svg width={props.tam} height={props.tam} viewBox="0 0 200 200" style={{ display: 'block', overflow: 'visible' }}>
        <circle cx={100} cy={100} r={92} fill={props.fondo || YEL} stroke={INK} strokeWidth={9} />
        {q === 'mama' ? <path d="M 44 118 Q 34 46 100 44 Q 166 46 156 118 Q 160 146 146 152 L 54 152 Q 40 146 44 118 Z M 100 44 m -24 -6 a 24 22 0 1 1 48 0 Z" fill={INK} /> : null}
        <path d="M 60 100 Q 58 56 100 56 Q 142 56 140 100 Q 138 150 100 152 Q 62 150 60 100 Z" fill={BLANCO} stroke={INK} strokeWidth={8} />
        {q === 'mama' ? <path d="M 60 98 Q 66 62 100 66 Q 134 62 140 98 Q 128 56 100 54 Q 72 56 60 98 Z" fill={INK} /> : null}
        {q === 'papa' ? <g><path d="M 72 122 Q 88 108 100 120 Q 112 108 128 122 Q 112 132 100 126 Q 88 132 72 122 Z" fill={INK} /><path d="M 58 92 Q 60 72 70 68 M 142 92 Q 140 72 130 68" stroke={INK} strokeWidth={12} strokeLinecap="round" fill="none" /></g> : null}
        {q === 'hermano' ? <path d="M 54 88 Q 54 44 100 44 Q 146 44 146 82 L 176 88 Q 176 98 164 98 L 56 96 Z" fill={RED} stroke={INK} strokeWidth={8} strokeLinejoin="round" /> : null}
        {q === 'amigo' ? <path d="M 56 94 Q 48 40 100 42 Q 154 40 144 94 Q 138 66 120 72 Q 104 60 88 72 Q 66 64 56 94 Z" fill={INK} /> : null}
        {q === 'entrenador' ? <g><path d="M 58 84 Q 100 62 142 84" fill="none" stroke={GRN} strokeWidth={14} /><path d="M 84 160 Q 100 184 122 172" fill="none" stroke={INK} strokeWidth={6} /><circle cx={128} cy={170} r={12} fill={YEL} stroke={INK} strokeWidth={6} /></g> : null}
        <circle cx={84} cy={102} r={6} fill={INK} /><circle cx={116} cy={102} r={6} fill={INK} /><path d={q === 'papa' ? 'M 88 138 Q 100 146 112 138' : 'M 84 126 Q 100 140 116 126'} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </svg>
    );
  }
  // pedir ayuda: la gente alrededor de Tor (pip)
  function EscAyuda(props) {
    var T = props.T, at = props.at, X = 760, Y = 940;
    var g = [['entrenador', 'Entrenador', props.cEntr, 250, 330], ['mama', 'Mamá', props.cMama, 250, 700], ['papa', 'Papá', props.cPapa, 560, 200], ['hermano', 'Hermano', props.cHer, 975, 200], ['amigo', 'Un amigo', props.cAmi, 1270, 330]];
    var voz = tramo(T, props.cVoz - 0.1, props.cVoz + 0.4);
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        <Suelo x={X} y={Y} w={480} />
        <Svg>{g.map(function (q, i) { var gr = i === 0, d0 = i === 2 || i === 3 ? 0.5 : 0.26; return <Traza key={i} T={T} c={q[2]} dur={0.4} d={'M ' + lerp(q[3], X, d0) + ' ' + lerp(q[4], 560, d0) + ' L ' + lerp(q[3], X, 0.72) + ' ' + lerp(q[4], 560, 0.72)} g={9} color={gr ? GRY : voz > 0.5 ? GRN : INK} />; })}
          {voz > 0 ? g.slice(1).map(function (q, i) { var u = (T * 0.8 + i * 0.25) % 1; return <circle key={i} cx={lerp(q[3], X, 0.24 + 0.48 * u)} cy={lerp(q[4], 560, 0.24 + 0.48 * u)} r={15} fill={YEL} stroke={INK} strokeWidth={6} opacity={voz * Math.sin(Math.PI * u)} />; }) : null}</Svg>
        <Tor T={T} x={X} y={Y} s={0.44} c={at + 0.05} boca={voz > 0.5 ? 'sonrisa' : 'ondulada'} brazos={T < props.cAcomp - 0.1 ? HG.gestos(T, [{ b: HG.QUIETO }, { c: props.cSolo - 0.1, b: { I: [30, 100], D: [30, 100] } }, { c: props.cEntr - 0.4, b: HG.QUIETO }]) : null} flex={tramo(T, props.cAcomp - 0.1, props.cAcomp + 0.5)} musc={{ bic: tramo(T, props.cAcomp, props.cAcomp + 0.5) }} />
        {g.map(function (q, i) {
          return <React.Fragment key={i}><Pop T={T} x={q[3]} y={q[4]} c={q[2]} sonido="pop"><div style={{ filter: i === 0 ? 'grayscale(0.7)' : undefined }}><Cara tipo={q[0]} tam={196} fondo={i === 0 ? GRY : YEL} /></div></Pop>
            <E.Texto T={T} x={q[3]} y={q[4] + 128} c={q[2] + 0.1} tam={0.95} peso={800} quieto>{q[1]}</E.Texto></React.Fragment>;
        })}
        <E.Rot T={T} x={250} y={530} c={props.cEntr + 0.3} dir="ninguna" tam={0.86} fondo="blanco">No necesariamente</E.Rot>
        <E.Titulo T={T} x={110} y={150} c={props.cSolo} s={props.cPide - 0.1} ancla="izq" tam={1.05}>¿No puedes solo?</E.Titulo>
        <E.Titulo T={T} x={110} y={150} c={props.cPide} s={props.cMama - 0.1} ancla="izq" tam={1.05} marcadas={['ayuda:verde']}>Pide ayuda</E.Titulo>
        <E.Burbuja T={T} x={1130} y={560} c={props.cVoz} tam={1.1}>¡Tú puedes!</E.Burbuja>
      </E.Escena>
    );
  }

  // las decisiones que gastan la voluntad; en la segunda parte cada una ya esta decidida: eso es el entorno
  var DECIDE = [['¿Qué como hoy?', 'Mis 4 platos', 'plato'], ['¿Entreno o no?', 'Lunes, miércoles y viernes', 'mancuerna'], ['¿Qué compro?', 'La lista de siempre', 'carrito'], ['¿Qué me pongo?', 'La ropa ya está lista', 'camiseta'], ['¿Otra serie más?', 'A dormir a la misma hora', 'luna']];
  function EscEntorno(props) {
    var T = props.T, at = props.at, dos = props.fase === 2;
    if (!dos) {
      var gasta = tramo(T, props.cDec, props.cVol + 0.8, Easing.easeInOutSine);
      return (
        <E.Escena T={T} at={at} dur={props.dur}>
          <Suelo x={760} y={960} w={460} />
          <Tor T={T} x={760} y={960} s={0.46} c={at + 0.05} ojos={gasta > 0.75 ? 'espiral' : undefined} boca={gasta > 0.6 ? 'ondulada' : 'sonrisa'} gesto={gasta > 0.5 ? { cejas: 'triste' } : null} brazos={HG.gestos(T, [{ b: HG.QUIETO }, { c: props.cDec + 1.2, b: { I: [34, 158], D: [34, 158] } }])} />
          {DECIDE.map(function (q, i) {
            var c = props.cDec - 0.2 + i * 0.42, a = (i / 5) * Math.PI * 2 + (T - at) * 0.42, x = 760 + 540 * Math.cos(a), y = 480 + 165 * Math.sin(a), atras = Math.sin(a) < 0;
            return <div key={i} style={{ position: 'absolute', inset: 0, zIndex: atras ? 0 : 3 }}><Ficha T={T} x={x} y={y} c={c} txt={q[0]} tam={1.0 + 0.25 * (Math.sin(a) + 1) / 2} fondo={i % 2 ? BLANCO : YEL} sonido="pop" quieto /></div>;
          })}
          <E.Titulo T={T} x={110} y={140} c={at + 0.35} ancla="izq" tam={1.0} marcadas={['decisiones']}>Menos decisiones</E.Titulo>
          <E.Pos x={1640} y={230} e={entra(T, props.cDec + 0.3, { dx: 60, dy: 0 })}><svg width={300} height={140} viewBox="-150 -70 300 140" style={{ overflow: 'visible' }}><Pila x={0} y={0} w={270} h={124} k={1 - 0.94 * gasta} /></svg></E.Pos>
          <E.Texto T={T} x={1640} y={345} c={props.cVol - 0.1} tam={1.0} peso={800} quieto>Fuerza de voluntad</E.Texto>
        </E.Escena>
      );
    }
    var kC = tramo(T, props.cSis - 0.2, props.cSis + 0.7), techo = tramo(T, props.cDis - 0.2, props.cDis + 0.8, Easing.easeInOutCubic);
    var va = tramo(T, props.cDis + 0.5, at + props.dur - 1.6, Easing.linear), dentro = tramo(T, at + props.dur - 1.6, at + props.dur - 1.2, Easing.easeOutCubic), late = Math.sin(Math.PI * dentro);
    return (
      <E.Escena T={T} at={at} dur={props.dur} empuje={0}>
        <K.Viaje T={T} tomas={[{ x: 960, y: 660, z: 1.28 }, { c: props.cDis - 0.5, d: 1.3, x: 960, y: 540, z: 1 }]}>
          {va > 0 && va < 1 ? <Camina T={T} x={-90} y={984} s={0.34} n={va * 9.2} w={250} c={props.cDis + 0.5} /> : null}
          <Svg>
            <path d="M -60 980 L 1980 980" stroke={INK} strokeWidth={11} opacity={techo} />
            <path d="M 560 980 L 560 400 L 1360 400 L 1360 980" fill={BLANCO} stroke={INK} strokeWidth={14} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - techo} fillOpacity={techo} />
            <path d="M 490 410 L 960 130 L 1430 410 Z" fill={YEL} stroke={INK} strokeWidth={14} strokeLinejoin="round" opacity={clamp(techo * 3 - 1.6, 0, 1)} transform={'translate(0 ' + (-160 * (1 - clamp(techo * 1.6 - 0.6, 0, 1))).toFixed(1) + ')'} />
          </Svg>
          {DECIDE.map(function (q, i) {
            var ci = props.cSis + 0.15 + i * 0.3, k = clamp((T - ci) / 0.4, 0, 1), x = 960, y = 478 + i * 104, r0 = (i / 5) * 6.28 + 1, lx = 960 + 560 * Math.cos(r0), ly = 480 + 260 * Math.sin(r0);
            var e = Easing.easeInOutQuart(clamp((T - at - 0.1 - i * 0.05) / 0.8, 0, 1));
            if (k > 0 && k < 1) sonido('ding', ci + 0.2, 0.1);
            return (
              <div key={i} style={{ position: 'absolute', left: lerp(lx, x, e) - 350, top: lerp(ly, y, e) - 44, width: 700, height: 88, transform: 'rotateX(' + (k > 0 && k < 1 ? 90 * Math.sin(Math.PI * k) : 0).toFixed(1) + 'deg)' }}>
                <div style={{ width: '100%', height: '100%', borderRadius: 24, background: k > 0.5 ? GRN : BLANCO, border: '8px solid ' + INK, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', color: k > 0.5 ? BLANCO : INK, fontFamily: F, fontWeight: 800, fontSize: 40, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
                  <E.Ico n={q[2]} p={1} tam={58} grosor={12} tinta={k > 0.5 ? BLANCO : INK} acento={k > 0.5 ? INK : YEL} /><span>{k > 0.5 ? q[1] : q[0]}</span>
                </div>
              </div>
            );
          })}
        </K.Viaje>
        {dentro > 0 ? <E.Check T={T} x={960} y={300} c={at + props.dur - 1.5} tam={170 + 20 * late} /> : null}
        <E.Titulo T={T} x={110} y={130} c={props.cSis} s={props.cDis - 0.2} ancla="izq" tam={1.05} marcadas={['sistema']}>Ten un sistema</E.Titulo>
        <E.Titulo T={T} x={90} y={150} c={props.cDis} ancla="izq" tam={0.82} marcadas={['entorno:verde']}>{'Diseña\ntu entorno'}</E.Titulo>
        <E.Rot T={T} x={1830} y={190} c={props.cGan} ancla="der" dir="ninguna" tam={1.15} fondo="amarillo">Aunque no tengas ganas</E.Rot>
      </E.Escena>
    );
  }

  /* =========================================================
     HABITO 8: CONSTANCIA
     ========================================================= */

  // el lunes que nunca llega: un desliz el jueves y todo se corre a otro lunes, y a otro
  function EscLunes(props) {
    var T = props.T, at = props.desde != null ? props.desde : props.at, w = 178, g = 20, x0 = 960 - (7 * w + 6 * g) / 2;
    var cx = function (d) { return x0 + w / 2 + d * (w + g); }, cy = function (f) { return 470 + f * 240; };
    var des = T >= props.cUltra, kl = tramo(T, props.cLunes - 0.2, props.cLunes + 0.6), lapso = props.cAban - props.cProb, otra = [props.cProb, props.cProb + lapso * 0.32, props.cProb + lapso * 0.64];
    var aban = tramo(T, props.cAban - 0.3, props.cAban + 0.9);
    var tomas = [{ x: 960, y: 440, z: 1.12 }, { c: props.cPiensa - 0.6, d: 1.1, x: 960, y: 500, z: 1.02 }, { c: props.cProb - 0.6, d: 1.3, x: 1010, y: 700, z: 0.86 }, { c: otra[1] - 0.2, d: lapso * 0.6, x: 1010, y: 800, z: 0.93 }];
    var malos = [];   // dias perdidos: viernes a domingo tras el desliz
    [4, 5, 6].forEach(function (d, i) { malos.push([d, 0, props.cLunes - 0.1 + i * 0.12]); });
    otra.forEach(function (c, f) { for (var d = 1; d < 7; d++) malos.push([d, f + 1, c + 0.35 + d * lapso * 0.034]); });
    var salto = function (f, c) {
      var p = tramo(T, c, c + 0.55); if (p <= 0) return null;
      var a = f === 0 ? [cx(3), cy(0) - 40] : [cx(0) - 60, cy(f)], b = [cx(0) - 70, cy(f + 1) - 10];
      return f === 0 ? <Traza key={f} T={T} p={p} d={'M ' + a[0] + ' ' + (cy(0) + 112) + ' C ' + a[0] + ' ' + (cy(0) + 170) + ' ' + cx(0) + ' ' + (cy(0) + 80) + ' ' + cx(0) + ' ' + (cy(1) - 108)} color={RED} g={12} />
        : <Traza key={f} T={T} p={p} d={'M ' + (cx(0) - 96) + ' ' + cy(f) + ' C ' + (cx(0) - 190) + ' ' + (cy(f) + 30) + ' ' + (cx(0) - 190) + ' ' + (cy(f + 1) - 30) + ' ' + (cx(0) - 100) + ' ' + cy(f + 1)} color={RED} g={12} />;
    };
    return (
      <E.Escena T={T} at={props.at} dur={props.dur} empuje={0}>
        <K.Viaje T={T} tomas={tomas}>
          {[0, 1, 2, 3].map(function (f) {
            return DIAS.map(function (d, i) {
              var c = f === 0 ? at + 0.05 + i * 0.05 : f === 1 ? props.cLunes - 0.6 + i * 0.04 : props.cProb - 0.3 + f * 0.1 + i * 0.03;
              if (T < c) return null;
              var ok = f === 0 && i < 3, malo = malos.filter(function (q) { return q[0] === i && q[1] === f; })[0], km = malo ? prog(T, malo[2], 0.3) : 0, lun = i === 0 && f > 0;
              var cl = lun ? prog(T, f === 1 ? props.cLunes : otra[f - 2] + 0.3, 0.3) : 0;
              var cae = aban > 0 ? Math.pow(clamp(aban * 1.8 - ((i * 7 + f * 3) % 11) * 0.07, 0, 1), 2) : 0;
              return (
                <E.Pos key={f + ':' + i} x={cx(i)} y={cy(f) + 900 * cae} e={entra(T, c, { dy: 60 })} rot={cae * ((i * 13 + f * 7) % 9 - 4) * 12}>
                  <Casilla dia={d} w={w} h={200} fondo={ok ? '#D9F0E5' : km > 0.4 ? '#E9E5DD' : cl > 0.5 ? YEL : BLANCO} colorDia={cl > 0.5 ? INK : undefined}>
                    {ok ? <svg width={86} height={86} viewBox="0 0 86 86"><Traza T={T} c={at + 0.3 + i * 0.15} dur={0.3} d="M 14 46 L 36 68 L 74 20" color={GRN} g={15} /></svg> : null}
                    {f === 0 && i === 3 && des ? <div style={{ display: 'flex', transform: 'scale(' + ePop(T, props.cUltra, 0.45).escala.toFixed(3) + ')' }}><Com n="pizza" tam={92} />{T > props.cAlc ? <div style={{ marginLeft: -14, transform: 'scale(' + ePop(T, props.cAlc, 0.45).escala.toFixed(3) + ')' }}><E.Ico n="vaso" p={1} tam={82} grosor={11} /></div> : null}</div> : null}
                    {km > 0.3 ? <svg width={80} height={80} viewBox="0 0 80 80" opacity={km}><path d="M 18 18 L 62 62 M 62 18 L 18 62" stroke={RED} strokeWidth={14} strokeLinecap="round" /></svg> : null}
                  </Casilla>
                </E.Pos>
              );
            });
          })}
          {[0, 1, 2, 3].map(function (f) { return <E.Texto key={'sem' + f} T={T} x={cx(6) + 112} y={cy(f)} c={f === 0 ? props.cProb - 0.2 : otra[f - 1] + 0.1} s={props.cAban - 0.35} ancla="izq" mono tam={0.95} color={f === 0 ? TENUE : RED} quieto>{'SEMANA ' + (f + 1)}</E.Texto>; })}
          <Svg op={1 - aban}>{salto(0, props.cLunes - 0.1)}{salto(1, otra[0])}{salto(2, otra[1])}</Svg>
          <E.Burbuja T={T} x={cx(3) + 120} y={cy(0) - 190} c={props.cPiensa} s={props.cProb - 0.6} tam={1.15}>{T < props.cLunes - 0.2 ? 'Ya la cagué…' : 'Empiezo el lunes'}</E.Burbuja>
        </K.Viaje>
        <E.Titulo T={T} x={110} y={225} c={at + 0.4} s={props.cPiensa - 0.4} ancla="izq" tam={0.9}>Vas bien… hasta que</E.Titulo>
        <E.Titulo T={T} x={960} y={500} c={props.cAban} tam={1.9} marcadas={['Abandono:rojo']}>Abandono</E.Titulo>
        <E.Rot T={T} x={110} y={130} c={props.cFam} s={props.cProb - 0.3} ancla="izq" dir="ninguna" tam={1.3} fondo="amarillo">¿Te suena familiar?</E.Rot>
      </E.Escena>
    );
  }

  // no el lunes: tu siguiente comida (pip)
  function EscSiguiente(props) {
    var T = props.T, at = props.at, k = tramo(T, props.cSig - 0.3, props.cSig + 0.4, Easing.easeInOutQuart);
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        <div style={{ position: 'absolute', inset: 0, transform: 'translateY(' + (-150 * k).toFixed(0) + 'px) scale(' + (1 - 0.35 * k).toFixed(3) + ')', transformOrigin: '110px 200px', opacity: 1 - 0.45 * k }}>
          <E.Titulo T={T} x={110} y={430} c={at + 0.1} ancla="izq" tam={1.7}>El lunes</E.Titulo><E.Tachon T={T} x={470} y={436} w={780} c={props.cLun} rot={-3} />
        </div>
        <E.Titulo T={T} x={110} y={440} c={props.cSig} ancla="izq" tam={1.35} marcadas={['siguiente:verde', 'comida:verde']}>{'Tu siguiente\ncomida'}</E.Titulo>
        {k < 1 ? <div style={{ position: 'absolute', inset: 0, opacity: 1 - k }}><E.Icono T={T} n="calendario" x={1120} y={420} c={at + 0.25} tam={330} grosor={8} /><E.Tacha T={T} x={1290} y={270} c={props.cLun + 0.1} tam={140} /></div> : null}
        <Svg>{k > 0 ? <g transform={'translate(1160 420) scale(' + ePop(T, props.cSig + 0.1, 0.5).escala.toFixed(3) + ')'} opacity={ePop(T, props.cSig + 0.1, 0.5).opacity}><circle r={210} fill={BLANCO} stroke={INK} strokeWidth={12} /><circle r={156} fill="none" stroke={GRY} strokeWidth={8} /></g> : null}</Svg>
        <Comida T={T} n="pollo" x={1110} y={380} tam={170} c={props.cSig + 0.3} sonido="pop" /><Comida T={T} n="brocoli" x={1220} y={420} tam={150} c={props.cSig + 0.42} /><Comida T={T} n="arroz" x={1140} y={500} tam={140} c={props.cSig + 0.54} />
        <E.Check T={T} x={1330} y={250} c={props.cSig + 0.8} tam={130} />
      </E.Escena>
    );
  }

  // el peso sube y baja todos los dias; lo que cuenta es la tendencia y otras senales
  function EscFluctua(props) {
    var T = props.T, at = props.at, X0 = 180, X1 = 1740, N0 = 40;
    var pts = []; for (var i = 0; i <= N0; i++) { var tr = 330 + 300 * (i / N0); pts.push([lerp(X0, X1, i / N0), tr + Math.sin(i * 2.1) * 62 + Math.sin(i * 0.9 + 1) * 44 + ((i * 37) % 11 - 5) * 7]); }
    var k = tramo(T, at - 0.02, props.cHid + 0.6, Easing.easeInOutSine), hasta = k * N0, d = '';
    pts.forEach(function (p, i) { if (i <= hasta) d += (d ? ' L ' : 'M ') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); });
    var kt = tramo(T, props.cTend - 0.1, props.cTend + 1.1, Easing.easeInOutCubic), baja = tramo(T, props.cRend - 0.6, props.cRend + 0.3, Easing.easeInOutQuart);
    var ult = pts[Math.min(N0, Math.floor(hasta))];
    var sen = [['baja', 'Tendencia', props.cTend], ['mancuerna', 'Rendimiento', props.cRend], ['corazon', 'Sensaciones', props.cSen], ['camaraFoto', 'Fotografías', props.cFot]];
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        <div style={{ position: 'absolute', inset: 0, transform: 'translate(0,' + (-20 * baja).toFixed(1) + 'px) scale(' + (1 - 0.2 * baja).toFixed(3) + ')', transformOrigin: '960px 60px' }}>
          <Svg>
            <Traza T={T} c={at} d="M 140 180 L 140 800 L 1790 800" g={9} />
            <path d={d} fill="none" stroke={kt > 0.05 ? GRY : RED} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />
            {k < 1 ? <circle cx={ult[0]} cy={ult[1]} r={18} fill={RED} stroke={INK} strokeWidth={7} /> : null}
            {kt > 0 ? <path d={'M ' + X0 + ' 335 L ' + lerp(X0, X1, kt) + ' ' + lerp(335, 628, kt)} stroke={GRN} strokeWidth={24} strokeLinecap="round" /> : null}
          </Svg>
          <E.Titulo T={T} x={300} y={118} c={props.cFlu} s={props.cObs - 0.2} ancla="izq" tam={0.95} marcadas={['fluctúa:rojo']}>Tu peso fluctúa</E.Titulo>
          <E.Titulo T={T} x={300} y={118} c={props.cObs} s={props.cTend - 0.2} ancla="izq" tam={0.95}>Pesarte todos los días…</E.Titulo>
          <E.Titulo T={T} x={300} y={118} c={props.cTend} ancla="izq" tam={0.95} marcadas={['tendencia:verde']}>Mira la tendencia</E.Titulo>
          {[['gota', 'Hidratación', props.cHid, 560, 290], ['rayo', 'Glucógeno', props.cGlu, 1010, 330], ['plato', 'Comida en tu sistema', props.cCom, 1430, 400]].map(function (q, i) { return <Ficha key={i} T={T} x={q[3]} y={q[4]} c={q[2]} s={props.cTend - 0.3} ico={q[0]} txt={q[1]} tam={1.0} sonido="pop" />; })}
          <E.Texto T={T} x={1790} y={840} c={at + 0.08} ancla="der" mono tam={0.6} color={TENUE} quieto>DÍAS (gráfico ilustrativo)</E.Texto>
        </div>
        {sen.map(function (q, i) {
          if (T < props.cRend - 0.4) return null;
          var c = i === 0 ? props.cRend - 0.4 : q[2];
          return (
            <Pop key={i} T={T} x={330 + i * 420} y={880} c={c} sonido="pop">
              <div style={{ width: 390, height: 240, background: BLANCO, borderRadius: 30, boxShadow: L.SOMBRA_CHICA, borderBottom: '16px solid ' + GRN, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <E.Ico n={q[0]} T={T} c={c} tam={112} grosor={9} /><div style={{ fontFamily: F, fontWeight: 800, fontSize: 42, color: INK, marginTop: 8 }}>{q[1]}</div>
              </div>
            </Pop>
          );
        })}
      </E.Escena>
    );
  }

  // dos personas, cinco perillas en lugares distintos (pip)
  function EscDiferentes(props) {
    var T = props.T, at = props.at;
    var f = [['Genética', props.cGen, 0.3, 0.8], ['Responsabilidades', props.cRes, 0.85, 0.35], ['Ingresos', props.cIng, 0.4, 0.7], ['Entorno', props.cEnt, 0.65, 0.2], ['Estilo de vida', props.cEst, 0.25, 0.75]];
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        <Tor T={T} x={190} y={920} s={0.38} c={at + 0.02} panza={0.5} ropa={{ camiseta: YEL, short: INK }} /><Tor T={T} x={1290} y={600} s={0.33} c={at + 0.1} flex={0.0} />
        <Suelo x={190} y={922} w={320} /><Suelo x={1290} y={602} w={280} />
        {f.map(function (q, i) {
          var y = 170 + i * 172, k = tramo(T, q[1], q[1] + 0.7, Easing.easeOutBack), x0 = 400, W = 680;
          if (T < q[1] - 0.05) return null;
          return (
            <E.Pos key={i} x={x0} y={y} e={entra(T, q[1] - 0.05, { dx: 50, dy: 0 })} ancla="izq" dy={0}>
              <div style={{ width: W }}>
                <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, letterSpacing: '-0.02em', color: INK, marginBottom: 14 }}>{q[0]}</div>
                <div style={{ position: 'relative', height: 26, borderRadius: 13, background: 'rgba(20,17,15,0.12)' }}>
                  <div style={{ position: 'absolute', left: lerp(0.5, q[2], k) * W - 27, top: -14, width: 54, height: 54, borderRadius: 27, background: YEL, border: '8px solid ' + INK, boxSizing: 'border-box' }} />
                  <div style={{ position: 'absolute', left: lerp(0.5, q[3], k) * W - 27, top: -14, width: 54, height: 54, borderRadius: 27, background: BLANCO, border: '8px solid ' + INK, boxSizing: 'border-box' }} />
                </div>
              </div>
            </E.Pos>
          );
        })}
      </E.Escena>
    );
  }

  // mas alla de la estetica: un camino largo que se sigue andando de mayor
  function EscCamino(props) {
    var T = props.T, at = props.at, Y = 820, s = 0.46, w = 250 * s;
    var n = (T - at) * 1.75, X = 300 + n * w;
    var x = function (c) { return 300 + Math.max(0, (c - at)) * 1.75 * w; };
    var viejo = tramo(T, props.cMayor - 0.5, props.cMayor + 0.4);
    var x1 = x(props.cEst) + 330, x2 = Math.max(x(props.cSal) + 330, x1 + 580), x3 = Math.max(x(props.cLon) + 330, x2 + 580);
    var cartel = function (c, xx, txt, fondo, tx) {
      var e = ePop(T, c - 0.15, 0.5); if (e.opacity <= 0) return null;
      return <g transform={'translate(' + xx + ' ' + Y + ') scale(' + e.escala.toFixed(3) + ')'} opacity={e.opacity}><path d="M 0 0 L 0 -300" stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d={'M -210 -430 L 200 -430 L 260 -355 L 200 -280 L -210 -280 Z'} fill={fondo} stroke={INK} strokeWidth={12} strokeLinejoin="round" /><text x={0} y={-332} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={66} letterSpacing="-2" fill={tx || INK}>{txt}</text></g>;
    };
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        <div style={{ position: 'absolute', inset: 0, transform: 'translateX(' + (-(X - 640)).toFixed(1) + 'px)' }}>
          <svg width={9000} height={1080} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
            <path d={'M -900 ' + (Y + 6) + ' L 9000 ' + (Y + 6)} stroke={INK} strokeWidth={11} />
            {Array.apply(null, { length: 24 }).map(function (_, i) { return <path key={i} d={'M ' + (-600 + i * 330) + ' ' + (Y + 60) + ' l 130 0'} stroke={GRY} strokeWidth={11} strokeLinecap="round" />; })}
            {cartel(props.cEst, x1, 'Estética', BLANCO)}{cartel(props.cSal, x2, 'Salud', GRN, BLANCO)}{cartel(props.cLon, x3, 'Longevidad', YEL)}
          </svg>
          <Camina T={T} x={300} y={Y + 6} s={s} n={n} c={at + 0.02} children={viejo > 0 ? function (g) { var c = g && g.cuello || [700, 350]; return <g opacity={viejo}><path d={'M ' + (c[0] - 74) + ' ' + (c[1] - 60) + ' q -14 66 40 74 q 34 -4 40 -40'} fill={GRY} stroke={INK} strokeWidth={11} strokeLinejoin="round" /></g>; } : null} />
        </div>
        <E.Titulo T={T} x={110} y={140} c={props.cAct} s={props.cMayor - 0.2} ancla="izq" tam={1.0} marcadas={['activo:verde']}>Mantenerme activo</E.Titulo>
        <E.Titulo T={T} x={110} y={140} c={props.cMayor} ancla="izq" tam={1.0} marcadas={['mayor']}>También cuando sea mayor</E.Titulo>
      </E.Escena>
    );
  }

  // los habitos se vuelven parte de uno (dividida, camara a la derecha)
  function EscIdentidad(props) {
    var T = props.T, at = props.at, X = 560, Y = 960, s = 0.5;
    var cs = [[props.cVida, 'de mi vida'], [props.cEstilo, 'de mi estilo de vida'], [props.cIden, 'de mi identidad']];
    var k = tramo(T, props.cIden - 0.1, props.cIden + 0.6), pulso = 1 + 0.05 * Math.sin(T * 6) * k;
    var ic = [['plato', props.cVida - 0.6, 150, 420], ['zapatilla', props.cVida - 0.3, 960, 420], ['luna', props.cEstilo - 0.3, 150, 700], ['mancuerna', props.cEstilo, 960, 700]];
    return (
      <E.Escena T={T} at={at} dur={props.dur} dividida>
        <E.Texto T={T} x={90} y={130} c={at + 0.06} ancla="izq" tam={1.3} peso={700}>Que sean parte…</E.Texto>
        {cs.map(function (q, i) { return <E.Titulo key={i} T={T} x={90} y={235} c={q[0]} s={i < 2 ? cs[i + 1][0] - 0.12 : null} ancla="izq" tam={0.98} marcadas={i === 2 ? ['identidad'] : []}>{q[1]}</E.Titulo>; })}
        <Suelo x={X} y={Y} w={460} />
        <Tor T={T} x={X} y={Y} s={s} c={at + 0.04} flex={tramo(T, props.cIden, props.cIden + 0.5)} musc={{ pec: k, bic: k, delt: k, abd: k }} extra={function () { return k > 0 ? <g transform={'translate(600 690) scale(' + (k * pulso * 1.1).toFixed(3) + ')'}><path d="M 0 46 C -76 -6 -56 -66 -20 -58 C -6 -56 0 -44 0 -36 C 0 -44 6 -56 20 -58 C 56 -66 76 -6 0 46 Z" fill={RED} stroke={INK} strokeWidth={11} strokeLinejoin="round" /></g> : null; }} />
        {ic.map(function (q, i) {
          var v = tramo(T, props.cIden - 0.5 + i * 0.08, props.cIden + 0.1 + i * 0.08, Easing.easeInCubic); if (T < q[1] || v >= 1) return null;
          var e = ePop(T, q[1], 0.45);
          return <div key={i} style={{ position: 'absolute', left: lerp(q[2], X, v) - 75, top: lerp(q[3], 580, v) - 75 + deriva(T, i, 6), opacity: e.opacity, transform: 'scale(' + (e.escala * (1 - 0.7 * v)).toFixed(3) + ')' }}><E.Ico n={q[0]} p={1} tam={150} grosor={9} /></div>;
        })}
      </E.Escena>
    );
  }

  // perfecto se rompe; consistente llega (pip)
  function EscConsistente(props) {
    var T = props.T, at = props.at;
    var kp = tramo(T, props.cPer - 0.4, props.cPer + 1.0, Easing.easeInOutSine), rompe = tramo(T, props.cPer + 0.9, props.cPer + 1.5, Easing.easeInCubic), kc = tramo(T, props.cCon - 0.6, props.cFin, Easing.easeInOutSine);
    var pts = [[150, 860], [290, 780], [380, 815], [520, 690], [610, 725], [760, 600], [850, 632], [1000, 470], [1090, 500], [1240, 330]];
    var lon = (pts.length - 1) * kc, d = 'M 150 860', px = pts[0];
    for (var i = 1; i < pts.length; i++) { var u = clamp(lon - i + 1, 0, 1); if (u <= 0) break; px = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; d += ' L ' + px[0].toFixed(1) + ' ' + px[1].toFixed(1); }
    var qx = lerp(150, 560, kp), qy = lerp(860, 300, kp);
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        <Svg>
          <path d="M 110 900 L 1390 900" stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={prog(T, at, 0.4)} />
          <g opacity={kp > 0 ? 1 - 0.55 * rompe : 0}><path d={'M 150 860 L ' + lerp(qx, 400, rompe) + ' ' + lerp(qy, 518, rompe)} stroke={RED} strokeWidth={15} strokeLinecap="round" />{rompe > 0 ? <path d="M 0 0 L 160 -218" stroke={RED} strokeWidth={15} strokeLinecap="round" opacity={1 - tramo(T, props.cPer + 1.3, props.cPer + 1.8)} transform={'translate(' + (400 + 90 * rompe) + ' ' + (518 + 340 * rompe * rompe) + ') rotate(' + (70 * rompe) + ')'} /> : null}</g>
          {kc > 0 ? <path d={d} fill="none" stroke={GRN} strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" /> : null}
          <g transform="translate(1240 330)" opacity={prog(T, at + 0.04, 0.4)}><path d="M 0 0 L 0 -170" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d={'M 0 -170 Q 50 ' + (-190 + 10 * Math.sin(T * 4)) + ' 100 -160 L 100 -96 Q 50 ' + (-116 + 10 * Math.sin(T * 4)) + ' 0 -100 Z'} fill={YEL} stroke={INK} strokeWidth={10} strokeLinejoin="round" /></g>
        </Svg>
        <Tor T={T} x={kc > 0 ? px[0] : lerp(lerp(150, 560, kp), 150, rompe)} y={(kc > 0 ? px[1] : lerp(lerp(860, 300, kp), 860, rompe * rompe)) - 2} s={0.2} c={at - 0.04} flex={tramo(T, props.cFin - 0.2, props.cFin + 0.3)} boca={kc <= 0 && kp > 0.3 ? (rompe > 0 ? 'triste' : 'dientes') : 'sonrisa'} gesto={kc <= 0 && rompe > 0 ? { cejas: 'triste' } : null}
          rot={kc > 0 && kc < 1 ? Math.sin(T * 12) * 4 : rompe > 0 && rompe < 1 ? -360 * rompe : kp > 0 && kp < 1 ? Math.sin(T * 14) * 6 : 0} />
        <E.Texto T={T} x={1300} y={105} c={props.cRes} tam={0.9} peso={800} quieto>Tus resultados</E.Texto>
        <E.Titulo T={T} x={110} y={140} c={props.cPer} s={props.cCon - 0.2} ancla="izq" tam={1.15} marcadas={['Perfecto:rojo']}>Perfecto</E.Titulo>
        <E.Titulo T={T} x={110} y={140} c={props.cCon} ancla="izq" tam={1.3} marcadas={['Consistente:verde']}>Consistente</E.Titulo>
      </E.Escena>
    );
  }

  /* =========================================================
     CIERRE
     ========================================================= */

  // seis meses que avanzan sobre la toma del cambio fisico
  function Meses(props) {
    var T = props.T, X = 190, W = 1540, Y = 985;
    var e = entra(T, props.c, { dy: 60 });
    if (T < props.c) return null;
    var k = tramo(T, props.c + 0.3, props.fin, Easing.easeInOutSine);
    return (
      <E.Pos x={X} y={Y} e={e} ancla="izq">
        <div style={{ width: W, position: 'relative', height: 90 }}>
          <div style={{ position: 'absolute', left: 0, top: 24, width: W, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.35)' }} />
          <div style={{ position: 'absolute', left: 0, top: 24, width: W * k, height: 14, borderRadius: 7, background: YEL }} />
          {[0, 1, 2, 3, 4, 5, 6].map(function (i) { var on = k >= i / 6 - 0.005; return <React.Fragment key={i}><div style={{ position: 'absolute', left: W * i / 6 - 17, top: 14, width: 34, height: 34, borderRadius: 17, background: on ? YEL : '#8b857c', border: '6px solid ' + INK, boxSizing: 'border-box' }} />
            <div style={{ position: 'absolute', left: W * i / 6 - 80, width: 160, top: 58, textAlign: 'center', fontFamily: F_MONO, fontWeight: 600, fontSize: 26, color: BLANCO, textShadow: '0 2px 10px rgba(0,0,0,0.6)' }}>{i ? 'MES ' + i : 'HOY'}</div></React.Fragment>; })}
        </div>
      </E.Pos>
    );
  }

  // todo el mundo muestra el antes y el despues; aca se abre el medio
  function EscMedio(props) {
    var T = props.T, at = props.at, k = tramo(T, props.cMedio - 0.4, props.cMedio + 0.8, Easing.easeInOutQuart);
    var xA = lerp(620, 250, k), xD = lerp(1300, 1670, k), wM = xD - xA - 300;
    var n = 6;
    return (
      <E.Escena T={T} at={at} dur={props.dur}>
        {[[xA, 'Antes', props.cAnt, 0.8, 0], [xD, 'Después', props.cDes, 0, 1]].map(function (q, i) {
          return <React.Fragment key={i}><E.Pos x={q[0]} y={560} e={entra(T, at + 0.0 + i * 0.15, { dy: 80 })}><div style={{ width: 280, height: 560, borderRadius: 30, background: BLANCO, boxShadow: L.SOMBRA_CHICA, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ opacity: 0.32 * (1 - tramo(T, q[2] - 0.1, q[2] + 0.15)), transform: 'scale(' + (1 + 0.04 * Math.sin(T * 2 + i)).toFixed(3) + ')' }}><E.Ico n="camaraFoto" p={tramo(T, at + 0.06 + i * 0.15, at + 1)} tam={130} grosor={9} /></div></div></E.Pos>
            {T >= q[2] ? <Tor T={T} x={q[0]} y={790} s={0.33} c={q[2]} panza={q[3]} musc={q[4] ? { pec: 1, bic: 1, delt: 1, abd: 1, cuad: 1 } : null} /> : null}
            <E.Rot T={T} x={q[0]} y={890} c={q[2] + 0.1} dir="arriba" tam={1.15}>{q[1]}</E.Rot></React.Fragment>;
        })}
        {k > 0.02 ? (
          <div style={{ position: 'absolute', left: xA + 160, top: 280, width: Math.max(0, wM - 20), height: 560, borderRadius: 30, background: YEL, overflow: 'hidden', boxShadow: L.SOMBRA_CHICA }}>
            {Array.apply(null, { length: n }).map(function (_, i) {
              var c = props.cMedio + 0.5 + i * 0.22, e = ePop(T, c, 0.4), ico = ['zapatilla', 'plato', 'mancuerna', 'luna', 'camaraFoto', 'calendario'][i]; if (i % 2 === 0) sonido('pop', c, 0.15);
              return <div key={i} style={{ position: 'absolute', left: 40 + (i % 3) * 348, top: 40 + Math.floor(i / 3) * 250, width: 322, height: 226, borderRadius: 24, background: BLANCO, border: '9px solid ' + INK, boxSizing: 'border-box', opacity: e.opacity, transform: 'scale(' + e.escala.toFixed(3) + ')', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><E.Ico n={ico} p={1} tam={140} grosor={9} /></div>;
            })}
          </div>
        ) : null}
        <E.Titulo T={T} x={960} y={150} c={props.cMedio} s={props.cSin - 0.15} tam={1.15} marcadas={['medio']}>Todo lo del medio</E.Titulo>
        <E.Titulo T={T} x={960} y={150} c={props.cSin} s={props.cTra - 0.15} tam={1.15}>Sin rodeos</E.Titulo>
        <E.Titulo T={T} x={960} y={150} c={props.cTra} tam={1.15} marcadas={['Transparencia', 'total']}>Transparencia total</E.Titulo>
      </E.Escena>
    );
  }

  function EscSigueme(props) {
    var T = props.T, at = props.at;
    return (
      <E.Escena T={T} at={at} dur={props.dur} dividida>
        <E.Titulo T={T} x={90} y={200} c={at + 0.06} ancla="izq" tam={1.15} marcadas={['6', 'meses']}>{'Acompáñame\n6 meses'}</E.Titulo>
        {[['instagram', 'Instagram', props.cIg, 480], ['tiktok', 'TikTok', props.cTt, 690]].map(function (q, i) {
          var toca = tramo(T, q[2] + 0.55, q[2] + 0.7) * (1 - tramo(T, q[2] + 0.7, q[2] + 0.85)), sig = T >= q[2] + 0.72;
          if (T >= q[2]) sonido('click', q[2] + 0.68, 0.35);
          return (
            <E.Pos key={i} x={90} y={q[3]} e={entra(T, q[2], { dx: -80, dy: 0 })} ancla="izq">
              <div style={{ width: 960, height: 172, borderRadius: 36, background: BLANCO, boxShadow: L.SOMBRA_CHICA, display: 'flex', alignItems: 'center', padding: '0 34px', boxSizing: 'border-box', gap: 30 }}>
                <MARCA.Red red={q[0]} s={0.52} />
                <div><div style={{ fontFamily: F, fontWeight: 900, fontSize: 54, letterSpacing: '-0.03em', color: INK, lineHeight: 1.05 }}>@eltorvick</div><div style={{ fontFamily: F_MONO, fontWeight: 500, fontSize: 28, color: TENUE }}>{q[1]}</div></div>
                <div style={{ marginLeft: 'auto', background: sig ? GRN : INK, color: BLANCO, fontFamily: F, fontWeight: 800, fontSize: 38, borderRadius: 22, padding: '20px 34px 22px', transform: 'scale(' + (1 - 0.08 * toca).toFixed(3) + ')' }}>{sig ? 'Siguiendo' : 'Seguir'}</div>
              </div>
            </E.Pos>
          );
        })}
      </E.Escena>
    );
  }

  // cual te cuesta mas? los ocho con su icono (dividida)
  function EscComenta(props) {
    var T = props.T, at = props.at, H = HG.HABITOS;
    var act = Math.floor(clamp((T - props.cCual) / 0.26, 0, 40)) % 8, elige = T > props.cCual - 0.05 && T < props.cEscribe;
    return (
      <E.Escena T={T} at={at} dur={props.dur} dividida>
        <E.Titulo T={T} x={90} y={150} c={at + 0.04} ancla="izq" tam={0.92} marcadas={['más?']}>¿Cuál te cuesta más?</E.Titulo>
        {H.map(function (h, i) {
          var on = elige && act === i;
          return (
            <Pop key={i} T={T} x={320 + (i % 2) * 480} y={300 + Math.floor(i / 2) * 146} c={at + 0.08 + i * 0.06} quieto esc={on ? 1.05 : 1}>
              <div style={{ width: 460, height: 126, borderRadius: 24, background: on ? YEL : BLANCO, boxShadow: L.SOMBRA_CHICA, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box' }}>
                <div style={{ fontFamily: F, fontWeight: 900, fontSize: 58, color: INK, width: 40, letterSpacing: '-0.05em' }}>{i + 1}</div><E.Ico n={h.ico} p={1} tam={76} grosor={10} acento={on ? BLANCO : YEL} />
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 32, color: INK, letterSpacing: '-0.02em', lineHeight: 1.05 }}>{h.txt}</div>
              </div>
            </Pop>
          );
        })}
        <E.Pos x={90} y={930} e={entra(T, props.cEscribe - 0.2, { dy: 40 })} ancla="izq">
          <div style={{ width: 940, height: 104, borderRadius: 52, background: BLANCO, border: '7px solid ' + INK, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 40px', fontFamily: F, fontWeight: 600, fontSize: 40, color: INK }}>
            {'El que más me cuesta es…'.slice(0, Math.floor(clamp((T - props.cEscribe) * 17, 0, 40)))}<span style={{ width: 5, height: 48, background: INK, marginLeft: 5, opacity: Math.sin(T * 9) > 0 ? 1 : 0 }} />
          </div>
        </E.Pos>
      </E.Escena>
    );
  }

  // dos telefonos con la historia de la espalda
  function EscEspalda(props) {
    var T = props.T, at = props.at;
    return (
      <E.Escena T={T} at={at} dur={props.dur} fondo="oscuro">
        <K.Telefono T={T} x={1130} y={550} w={440} c={at + 0.02} clip={props.a} cClip={at - 0.1} bucle velocidad={0.42} giro={10} rot={-4} />
        <K.Telefono T={T} x={1600} y={570} w={440} c={props.cAda - 0.35} clip={props.b} cClip={props.cAda - 0.4} bucle giro={-10} rot={4} />
        <E.Titulo T={T} x={110} y={330} c={props.cEsp} ancla="izq" tam={1.2} color="blanco" marcadas={['espalda']}>Mi espalda</E.Titulo>
        <E.Rot T={T} x={110} y={500} c={props.cCir} ancla="izq" dir="ninguna" tam={1.4} fondo="rojo">Cirugía de columna</E.Rot>
        <E.Titulo T={T} x={110} y={720} c={props.cAda} ancla="izq" tam={0.86} color="blanco" marcadas={['adaptar']}>{'Lo voy a adaptar a\nmis circunstancias'}</E.Titulo>
      </E.Escena>
    );
  }

  Object.assign(HG, {
    Meses: Meses, Barco: Barco, Mar: Mar, Roca: Roca, Canto: Canto, Cara: Cara, Pila: Pila,
    EscDia: EscDia, EscTasali: EscTasali, EscBateria: EscBateria, EscNoche: EscNoche, EscPilares: EscPilares,
    EscHomero: EscHomero, EscOdisea1: EscOdisea1, EscOdisea2: EscOdisea2, EscApuesta: EscApuesta, EscDomicilio: EscDomicilio, EscPlatos34: EscPlatos34, EscSnack: EscSnack, EscManana: EscManana,
    EscListaCompras: EscListaCompras, EscAyuda: EscAyuda, EscEntorno: EscEntorno,
    EscLunes: EscLunes, EscSiguiente: EscSiguiente, EscFluctua: EscFluctua, EscDiferentes: EscDiferentes, EscCamino: EscCamino, EscIdentidad: EscIdentidad, EscConsistente: EscConsistente,
    EscMedio: EscMedio, EscSigueme: EscSigueme, EscComenta: EscComenta, EscEspalda: EscEspalda
  });
})(window);
