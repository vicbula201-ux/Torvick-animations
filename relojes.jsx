/* ============================================================
   RELOJES — window.RJ: los relojes dibujados de los videos de relojes deportivos
   (diciembre de 2026: garmin.jsx y apple-garmin.jsx).
   Dibujos genericos, sin logos ni pantallas copiadas (regla de las marcas: se nombran,
   no se copia su arte): el redondo es un reloj de entrenamiento (caja oscura, bisel con
   marcas y cinco botones) y el cuadrado un reloj inteligente (caja blanca con trazo INK,
   corona y boton). Las dos pantallas estan centradas en 0,0: el redondo tiene radio 124,
   el cuadrado 216 x 266. Paleta de cinco.

     <RJ.Redondo s correa pantalla='amoled'|'mip'>{lo que va en la pantalla}</RJ.Redondo>
     <RJ.Cuadrado s correa>{...}</RJ.Cuadrado>
     <RJ.Suelto T cuando hasta x y s tipo='redondo'|'cuadrado' ...>   un reloj suelto en pantalla (entra con rebote)
     <RJ.Icono tipo s color />   corazon, luna, rayo, pesa, zapatilla, montana, sol, telefono, mensaje, apps,
                                 bateria (p 0..1), mapa, satelite, nota
     <RJ.Chip x y icono texto color k />   una pastilla con un icono y una palabra
     RJ.arco(r, a0, a1)          el camino de un arco (grados, 0 arriba, sentido del reloj)
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var P = global.P, M = global.M, PS = global.PS, A = global.REELS.ayudas;
  var Easing = global.Easing, clamp = global.clamp;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif", NUM = "'Archivo Black', sans-serif";
  var COLOR = { amarillo: C.YEL, rojo: C.RED, verde: C.GRN, gris: C.GRY, tinta: C.INK, blanco: '#ffffff' };
  function col(c) { return COLOR[c] || c || C.YEL; }

  function arco(r, a0, a1) {
    var p = function (a) { var t = (a - 90) * Math.PI / 180; return [r * Math.cos(t), r * Math.sin(t)]; };
    var q0 = p(a0), q1 = p(a1), largo = Math.abs(a1 - a0) > 180 ? 1 : 0;
    return 'M ' + q0[0].toFixed(1) + ' ' + q0[1].toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + largo + ' 1 ' + q1[0].toFixed(1) + ' ' + q1[1].toFixed(1);
  }

  // el reloj de entrenamiento: redondo, oscuro, con el bisel marcado y sus cinco botones
  function Redondo(props) {
    var s = props.s || 1, co = props.correa == null ? 1 : props.correa, lc = 150 * co;
    var mip = props.pantalla === 'mip';
    var marcas = [];
    for (var i = 0; i < 12; i++) {
      var a = i * 30 * Math.PI / 180, r0 = i % 3 ? 140 : 134;
      marcas.push(<line key={i} x1={r0 * Math.sin(a)} y1={-r0 * Math.cos(a)} x2={152 * Math.sin(a)} y2={-152 * Math.cos(a)} stroke={C.INK} strokeWidth={i % 3 ? 4 : 7} strokeLinecap="round" />);
    }
    return (
      <g transform={'scale(' + s + ')'}>
        {co > 0 ? (
          <g>
            <rect x={-82} y={-150 - lc} width={164} height={lc + 40} rx={36} fill={C.INK} />
            <rect x={-82} y={110} width={164} height={lc + 40} rx={36} fill={C.INK} />
            {[0.45, 0.7].map(function (q, j) { return <circle key={j} cx={0} cy={150 + lc * q} r={9} fill={C.GRY} />; })}
          </g>
        ) : null}
        {[-64, 0, 64].map(function (y, j) { return <rect key={'bi' + j} x={-182} y={y - 18} width={36} height={36} rx={10} fill={C.GRY} stroke={C.INK} strokeWidth={7} />; })}
        {[-42, 42].map(function (y, j) { return <rect key={'bd' + j} x={146} y={y - 18} width={36} height={36} rx={10} fill={C.GRY} stroke={C.INK} strokeWidth={7} />; })}
        <circle r={164} fill={C.INK} />
        <circle r={146} fill={C.GRY} />
        {marcas}
        <circle r={126} fill={mip ? C.GRY : C.INK} stroke={C.INK} strokeWidth={8} />
        <g>{props.children}</g>
      </g>
    );
  }

  // el reloj inteligente: cuadrado con las puntas redondas, caja blanca, corona y boton al costado
  function Cuadrado(props) {
    var s = props.s || 1, co = props.correa == null ? 1 : props.correa, lc = 150 * co;
    var estrias = [];
    for (var i = 0; i < 4; i++) estrias.push(<line key={i} x1={138 + i * 8} y1={-78} x2={138 + i * 8} y2={-30} stroke={C.INK} strokeWidth={3} />);
    return (
      <g transform={'scale(' + s + ')'}>
        {co > 0 ? (
          <g>
            <rect x={-92} y={-150 - lc} width={184} height={lc + 40} rx={44} fill={C.GRY} stroke={C.INK} strokeWidth={8} />
            <rect x={-92} y={110} width={184} height={lc + 40} rx={44} fill={C.GRY} stroke={C.INK} strokeWidth={8} />
          </g>
        ) : null}
        <rect x={124} y={-84} width={42} height={60} rx={14} fill={C.GRY} stroke={C.INK} strokeWidth={7} />
        {estrias}
        <rect x={126} y={8} width={28} height={76} rx={12} fill={C.GRY} stroke={C.INK} strokeWidth={7} />
        <rect x={-136} y={-160} width={272} height={320} rx={80} fill="#ffffff" stroke={C.INK} strokeWidth={11} />
        <rect x={-112} y={-136} width={224} height={272} rx={60} fill={C.INK} />
        <g>{props.children}</g>
      </g>
    );
  }

  // los iconos (centrados en 0,0, unos 100 px de alto con s 1)
  function Icono(props) {
    var s = props.s || 1, c = col(props.color), t = props.tipo, k = { stroke: C.INK, strokeWidth: 9, strokeLinejoin: 'round', strokeLinecap: 'round' };
    var dib = null;
    if (t === 'corazon') dib = <path d="M 0 40 C -70 -6 -54 -58 -20 -54 C -6 -52 0 -40 0 -32 C 0 -40 6 -52 20 -54 C 54 -58 70 -6 0 40 Z" fill={props.color ? c : C.RED} {...k} />;
    else if (t === 'luna') dib = <path d="M 18 -48 A 50 50 0 1 0 46 22 A 40 40 0 1 1 18 -48 Z" fill={props.color ? c : C.YEL} {...k} />;
    else if (t === 'rayo') dib = <path d="M 12 -54 L -34 8 L -2 8 L -14 54 L 34 -10 L 2 -10 Z" fill={props.color ? c : C.YEL} {...k} />;
    else if (t === 'pesa') dib = (
      <g>
        <rect x={-34} y={-7} width={68} height={14} rx={6} fill={C.GRY} {...k} />
        <rect x={-58} y={-30} width={26} height={60} rx={9} fill={props.color ? c : C.INK} {...k} />
        <rect x={32} y={-30} width={26} height={60} rx={9} fill={props.color ? c : C.INK} {...k} />
      </g>
    );
    else if (t === 'zapatilla') dib = (
      <g>
        <path d="M -58 20 L -54 -30 Q -40 -34 -30 -24 Q -10 -4 20 2 Q 56 8 58 24 L 58 32 L -58 32 Z" fill={props.color ? c : '#ffffff'} {...k} />
        <line x1={-58} y1={20} x2={58} y2={20} {...k} />
        <line x1={-26} y1={-14} x2={-14} y2={-24} {...k} strokeWidth={6} />
        <line x1={-12} y1={-4} x2={0} y2={-14} {...k} strokeWidth={6} />
      </g>
    );
    else if (t === 'montana') dib = (
      <g>
        <path d="M -60 40 L -14 -40 L 10 0 L 26 -22 L 60 40 Z" fill={props.color ? c : C.GRY} {...k} />
        <path d="M -27 -18 L -14 -40 L -1 -18 L -9 -12 L -16 -20 Z" fill="#ffffff" {...k} strokeWidth={6} />
      </g>
    );
    else if (t === 'sol') {
      var rayos = [];
      for (var i = 0; i < 8; i++) { var a = i * 45 * Math.PI / 180; rayos.push(<line key={i} x1={36 * Math.cos(a)} y1={36 * Math.sin(a)} x2={54 * Math.cos(a)} y2={54 * Math.sin(a)} {...k} />); }
      dib = <g>{rayos}<circle r={24} fill={props.color ? c : C.YEL} {...k} /></g>;
    } else if (t === 'telefono') dib = <path d="M -36 -48 L -18 -50 L -8 -22 L -22 -12 Q -10 14 12 22 L 22 8 L 50 18 L 48 36 Q 40 50 22 46 Q -38 30 -50 -28 Q -50 -44 -36 -48 Z" fill={props.color ? c : C.GRN} {...k} />;
    else if (t === 'mensaje') dib = (
      <g>
        <path d="M -54 -40 L 54 -40 L 54 22 L -6 22 L -30 46 L -28 22 L -54 22 Z" fill={props.color ? c : '#ffffff'} {...k} />
        <line x1={-32} y1={-18} x2={32} y2={-18} {...k} strokeWidth={6} />
        <line x1={-32} y1={2} x2={14} y2={2} {...k} strokeWidth={6} />
      </g>
    );
    else if (t === 'apps') dib = (
      <g>
        {[[-1, -1, C.YEL], [1, -1, C.GRN], [-1, 1, C.RED], [1, 1, '#ffffff']].map(function (q, j) { return <rect key={j} x={q[0] * 27 - 22} y={q[1] * 27 - 22} width={44} height={44} rx={13} fill={q[2]} {...k} strokeWidth={7} />; })}
      </g>
    );
    else if (t === 'bateria') {
      var pb = clamp(props.p == null ? 1 : props.p, 0, 1);
      dib = (
        <g>
          <rect x={-58} y={-28} width={106} height={56} rx={10} fill="#ffffff" {...k} />
          <rect x={52} y={-12} width={10} height={24} rx={3} fill={C.INK} />
          {pb > 0.02 ? <rect x={-50} y={-20} width={90 * pb} height={40} rx={5} fill={props.color ? c : (pb > 0.5 ? C.GRN : pb > 0.25 ? C.YEL : C.RED)} /> : null}
        </g>
      );
    } else if (t === 'mapa') dib = (
      <g>
        <path d="M -56 -36 L -20 -46 L 20 -34 L 56 -44 L 56 36 L 20 46 L -20 34 L -56 44 Z" fill={props.color ? c : '#ffffff'} {...k} />
        <line x1={-20} y1={-46} x2={-20} y2={34} {...k} strokeWidth={6} />
        <line x1={20} y1={-34} x2={20} y2={46} {...k} strokeWidth={6} />
        <path d="M -40 20 Q -10 -10 8 6 Q 24 20 42 -18" fill="none" stroke={C.RED} strokeWidth={7} strokeLinecap="round" strokeDasharray="2 12" />
      </g>
    );
    else if (t === 'satelite') dib = (
      <g>
        <rect x={-62} y={-20} width={36} height={40} rx={4} fill={C.GRY} {...k} strokeWidth={7} />
        <rect x={26} y={-20} width={36} height={40} rx={4} fill={C.GRY} {...k} strokeWidth={7} />
        <line x1={-26} y1={0} x2={26} y2={0} {...k} strokeWidth={7} />
        <rect x={-16} y={-24} width={32} height={48} rx={8} fill={props.color ? c : C.YEL} {...k} />
        <path d="M 14 34 Q 30 30 34 14" fill="none" {...k} strokeWidth={6} />
        <path d="M 16 50 Q 46 44 50 16" fill="none" {...k} strokeWidth={6} />
      </g>
    );
    else if (t === 'nota') dib = (
      <g>
        <path d="M -12 30 L -12 -42 L 40 -52 L 40 20" fill="none" {...k} />
        <ellipse cx={-26} cy={32} rx={18} ry={13} fill={props.color ? c : C.YEL} {...k} />
        <ellipse cx={26} cy={22} rx={18} ry={13} fill={props.color ? c : C.YEL} {...k} />
      </g>
    );
    return <g transform={'scale(' + s + ')'}>{dib}</g>;
  }

  // una pastilla con un icono y una palabra (k 0..1: la entrada con rebote)
  function Chip(props) {
    var k = props.k == null ? 1 : props.k;
    if (k <= 0.001) return null;
    var e = Easing.easeOutBack(clamp(k, 0, 1)), px = props.px || 40;
    var w = props.w || (PS.medir(props.texto, px) + (props.icono ? 120 : 50)), h = props.h || 84, c = col(props.color);
    var claro = props.color === 'amarillo' || props.color === 'blanco' || !props.color;
    return (
      <g opacity={clamp(k * 2, 0, 1)} transform={'translate(' + props.x + ' ' + props.y + ') scale(' + (0.6 + 0.4 * e).toFixed(3) + ')'}>
        <rect x={-w / 2 + 7} y={-h / 2 + 7} width={w} height={h} rx={h / 2} fill={C.INK} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={c} stroke={C.INK} strokeWidth={6} />
        {props.icono ? <g transform={'translate(' + (-w / 2 + 50) + ' 0)'}><Icono tipo={props.icono} s={0.5} color={props.colorIcono} /></g> : null}
        <text x={props.icono ? -w / 2 + 92 : 0} y={px * 0.36} textAnchor={props.icono ? 'start' : 'middle'} fontFamily={FUENTE} fontWeight={800} fontSize={px} fill={claro ? C.INK : '#ffffff'} letterSpacing={1}>{props.texto}</text>
      </g>
    );
  }

  // un reloj suelto en pantalla: entra con rebote, flota y se va
  function Suelto(props) {
    var T = props.T, e = M.pop(T, props.cuando, 0.45);
    if (props.hasta != null) e = A.junta(e, A.sale(T, props.hasta));
    if (e.opacity < 0.01) return null;
    var dy = M.life(T, 3.2, 8, props.fase || 0), gi = props.giro || 0;
    var Comp = props.tipo === 'cuadrado' ? Cuadrado : Redondo;
    return (
      <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
        <g opacity={e.opacity} transform={'translate(' + props.x + ' ' + (props.y + dy) + ') rotate(' + gi + ') scale(' + e.scale.toFixed(3) + ')'}>
          <Comp s={props.s || 1} correa={props.correa} pantalla={props.pantalla}>{props.children}</Comp>
        </g>
      </svg>
    );
  }

  global.RJ = { Redondo: Redondo, Cuadrado: Cuadrado, Suelto: Suelto, Icono: Icono, Chip: Chip, arco: arco, FUENTE: FUENTE, NUM: NUM };
})(window);
