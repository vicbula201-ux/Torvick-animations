/* ============================================================
   TOR — window.TOR: el avatar de Torvick (la figura de frente de B.Frente)
   con la pose de doble biceps, que se usa en los videos de nutricion y
   en la foto de perfil.

   TOR.pose({ x=600, piso=1500, flex=0 })  pose de B.Frente: flex 0 brazos
       al costado -> 1 doble biceps (brazos afuera, puños a la altura de la
       cabeza). El brazo sube y el antebrazo gira por afuera, sin cruzar el
       torso.
   <TOR.Tor s flex musc muscGris muscRojo boca pose sinPiso fondo agarre extra ropa ojos gesto panza />
       B.Frente + el pico del biceps (se abomba con flex; amarillo con
       musc.bic). extra(g) se dibuja encima de todo, como children.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var B = global.B, P = global.P;
  var clamp = global.clamp, Easing = global.Easing;
  var U = B.util;
  var C = P.C;
  var BLANCO = '#ffffff';
  var GRAD = Math.PI / 180;

  // brazo: angulos desde la vertical hacia abajo, positivos hacia afuera
  var BRAZO0 = Math.atan2(38, 194) / GRAD, BRAZO1 = 84;
  var ANTE0 = Math.atan2(18, 192) / GRAD, ANTE1 = 180 + Math.atan2(35, 190) / GRAD;
  var L_BRAZO = Math.hypot(38, 194), L_ANTE = Math.hypot(18, 192);

  function pose(o) {
    o = o || {};
    var p = B.poseFrente.depie({ x: o.x, piso: o.piso });
    var g = B.geoFrente({ pose: p });
    var k = Easing.easeInOutCubic(clamp(o.flex || 0, 0, 1));
    ['izq', 'der'].forEach(function (lado, i) {
      var l = i ? 1 : -1, S = g[lado].hombro;
      var a = (BRAZO0 + (BRAZO1 - BRAZO0) * k) * GRAD;
      var b = (ANTE0 + (ANTE1 - ANTE0) * k) * GRAD;
      // flexionado el brazo se ve un poco mas largo: deja lugar al biceps despues del deltoides
      var lb = L_BRAZO * (1 + 0.2 * k), la = L_ANTE * (1 + 0.04 * k);
      var E = U.suma(S, [l * Math.sin(a) * lb, Math.cos(a) * lb]);
      var H = U.suma(E, [l * Math.sin(b) * la, Math.cos(b) * la]);
      p[lado].codo = E;
      p[lado].mano = H;
    });
    return p;
  }

  // biceps contraido: un bulto sobre el brazo (hombro -> codo) que crece hacia arriba
  function Pico(props) {
    var g = props.g, q = g[props.lado], h = props.h, v = props.v;
    if (h < 2) return null;
    var S = q.hombro, E = q.codo, L = U.largo(U.resta(E, S));
    var d = U.unidad(U.resta(E, S));
    var n = U.por([d[1], -d[0]], q.lado);           // normal hacia arriba del brazo
    var en = function (u, w) { return U.suma(U.suma(S, U.por(d, u * L)), U.por(n, w)); };
    var arriba = 'M ' + U.pt(en(0.48, 28)) + ' C ' + U.pt(en(0.56, 40 + 1.6 * h)) + ' ' +
      U.pt(en(0.8, 40 + 1.6 * h)) + ' ' + U.pt(en(0.88, 22));
    var forma = arriba + ' C ' + U.pt(en(0.82, -26)) + ' ' + U.pt(en(0.56, -30)) + ' ' + U.pt(en(0.48, 28)) + ' Z';
    var fibra = 'M ' + U.pt(en(0.55, 10)) + ' Q ' + U.pt(en(0.68, 24 + 0.8 * h)) + ' ' + U.pt(en(0.82, 8));
    return (
      <g>
        <path d={forma} fill={BLANCO} />
        {v > 0 ? <path d={forma} fill={props.color} opacity={v} /> : null}
        <path d={fibra} fill="none" stroke={C.GRY} strokeWidth={11} strokeLinecap="round" opacity={Math.min(1, 2.2 * v)} />
        <path d={forma} fill="none" stroke={C.INK} strokeWidth={11} strokeLinejoin="round" />
        <path d={arriba} fill="none" stroke={C.INK} strokeWidth={14} strokeLinecap="round" />
      </g>
    );
  }

  function nivel(m, k) {
    var v = (m || {})[k];
    return v == null ? 0 : (typeof v === 'number' ? v : Math.max(v[0], v[1]));
  }

  function Tor(props) {
    var flex = props.flex || 0;
    var p = props.pose || pose({ x: props.x, piso: props.piso, flex: flex });
    var h = 40 * clamp((flex - 0.45) / 0.55, 0, 1);
    var rojo = nivel(props.muscRojo, 'bic'), am = nivel(props.musc, 'bic');
    var color = rojo > 0 ? C.RED : C.YEL;
    var v = rojo > 0 ? rojo : am;
    // con el brazo flexionado el biceps lo dibuja el pico entero
    var sinBic = function (m) { return h > 2 && m ? Object.assign({}, m, { bic: 0 }) : m; };
    return (
      <B.Frente s={props.s} pose={p} boca={props.boca} sinPiso={props.sinPiso} parpadeo={props.parpadeo} ropa={props.ropa} ojos={props.ojos}
        gesto={props.gesto} panza={props.panza}
        musc={sinBic(props.musc)} muscGris={props.muscGris} muscRojo={sinBic(props.muscRojo)}
        fondo={props.fondo} agarre={props.agarre}
        children={function (g) {
          return (
            <g>
              <Pico g={g} lado="izq" h={h} v={v} color={color} />
              <Pico g={g} lado="der" h={h} v={v} color={color} />
              {props.extra ? props.extra(g) : null}
            </g>
          );
        }} />
    );
  }

  /* Passa (Passa Trainer, colaborador) en 2D: Tor con su copete, cejas gruesas, musculosa y short negros,
     guantes y la medalla con la P (como su avatar 3D). Mismos props que Tor. */
  var PELO = '#2B2623';
  function Passa(props) {
    var ropa = { camiseta: PELO, mangas: false, short: C.INK, cuello: C.INK };
    return (
      <Tor {...props} ropa={ropa} extra={function (g) {
        var c = g.cabeza, pe = g.pecho;
        return (
          <g>
            {/* guantes */}
            {['izq', 'der'].map(function (l) { var m = g[l].mano; return <circle key={l} cx={m[0]} cy={m[1]} r={27} fill={PELO} stroke={C.INK} strokeWidth={10} />; })}
            {/* la medalla con su cordon */}
            <path d={'M ' + (g.cuello[0] - 42) + ' ' + (g.cuello[1] + 8) + ' L ' + pe[0] + ' ' + (pe[1] - 30) + ' L ' + (g.cuello[0] + 42) + ' ' + (g.cuello[1] + 8)}
              fill="none" stroke={C.INK} strokeWidth={7} strokeLinejoin="round" />
            <circle cx={pe[0]} cy={pe[1]} r={30} fill={C.YEL} stroke={C.INK} strokeWidth={8} />
            <text x={pe[0]} y={pe[1] + 13} textAnchor="middle" fontFamily="'Archivo Black', sans-serif" fontSize={36} fill={C.INK}>P</text>
            {/* el copete y el jopo, y las cejas gruesas */}
            <g transform={'translate(' + c[0] + ' ' + c[1] + ')'}>
              <path d="M -72 -14 C -78 -70 -42 -102 2 -102 C 40 -102 66 -84 72 -50 C 74 -36 72 -24 70 -14 C 54 -40 26 -50 -6 -48 C -38 -46 -60 -34 -72 -14 Z"
                fill={PELO} stroke={C.INK} strokeWidth={12} strokeLinejoin="round" />
              <path d="M -38 -84 C -30 -132 34 -146 66 -104 C 40 -112 10 -108 -8 -88 C -18 -84 -30 -82 -38 -84 Z"
                fill={PELO} stroke={C.INK} strokeWidth={11} strokeLinejoin="round" />
              <path d="M -48 -30 L -14 -22 M 14 -22 L 48 -30" stroke={C.INK} strokeWidth={13} strokeLinecap="round" />
            </g>
            {props.extra ? props.extra(g) : null}
          </g>
        );
      }} />
    );
  }

  /* el Dr. Emmanuel (colaboracion, diciembre de 2026) en 2D: Tor con la pijama medica negra (cuello en V,
     mangas cortas y pantalon largo), pelo corto oscuro con volumen arriba, gafas de marco grueso, bigote fino
     y candado, el estetoscopio colgado del cuello, el pin rojo con la cruz y el reloj en la muneca izquierda
     (el lado der de la imagen). Mismas props que TOR.Tor. */
  function Emmanuel(props) {
    var ropa = { camiseta: PELO, short: PELO, cuello: PELO };
    var en = function (g, x, y) { return g.local([x, y]); };
    var P2 = function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); };
    var linea = function (g, pts) { return 'M ' + P2(en(g, pts[0][0], pts[0][1])) + ' C ' + [1, 2, 3].map(function (i) { return P2(en(g, pts[i][0], pts[i][1])); }).join(' '); };
    // el pantalon: de la mitad del short hasta arriba de la zapatilla (el borde de arriba no se traza)
    var pantalon = function (g) {
      return ['izq', 'der'].map(function (l) {
        var q = g[l], T0 = U.lerpP(q.cadera, q.rodilla, 0.28);
        var K = q.rodilla, A = U.suma(q.tobillo, U.por(U.unidad(U.resta(q.rodilla, q.tobillo)), 24));
        var d1 = U.unidad(U.resta(K, T0)), d2 = U.unidad(U.resta(A, K));
        var n1 = [-d1[1], d1[0]], n2 = [-d2[1], d2[0]], nk = U.unidad(U.suma(n1, n2));
        var a = [U.suma(T0, U.por(n1, 78)), U.suma(K, U.por(nk, 66)), U.suma(A, U.por(n2, 62))];
        var b = [U.suma(T0, U.por(n1, -78)), U.suma(K, U.por(nk, -66)), U.suma(A, U.por(n2, -62))];
        var borde = 'M ' + a.map(P2).join(' L ') + ' L ' + b.slice().reverse().map(P2).join(' L ');
        return (
          <g key={l}>
            <path d={borde + ' Z'} fill={PELO} />
            <path d={borde} fill="none" stroke={C.INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" />
          </g>
        );
      });
    };
    return (
      <Tor {...props} ropa={ropa} agarre={function (g) { return <g>{pantalon(g)}{props.agarre ? props.agarre(g) : null}</g>; }} extra={function (g) {
        var c = g.cabeza, q = g.der;
        // el reloj, en el antebrazo cerca de la mano
        var d = U.unidad(U.resta(q.mano, q.codo)), n = [-d[1], d[0]], w = U.suma(q.codo, U.por(U.resta(q.mano, q.codo), 0.74));
        var reloj = [U.suma(w, U.por(n, 40)), U.suma(w, U.por(n, -40))];
        var y0 = en(g, 92, -238);
        return (
          <g>
            {/* el cuello en V de la pijama, mas hondo que el de la camiseta, y el bolsillo del pecho */}
            {(function () {
              var a = en(g, -62, -368), v = en(g, 0, -286), b = en(g, 62, -368), arr = en(g, 0, -420);
              var bo = [[66, -190], [126, -190], [124, -136], [68, -136]].map(function (q) { return P2(en(g, q[0], q[1])); });
              return (
                <g>
                  <path d={'M ' + P2(a) + ' L ' + P2(v) + ' L ' + P2(b) + ' L ' + P2(arr) + ' Z'} fill="#ffffff" />
                  <path d={'M ' + P2(a) + ' L ' + P2(v) + ' L ' + P2(b)} fill="none" stroke={C.INK} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
                  <path d={'M ' + bo.join(' L ') + ' Z'} fill="none" stroke={C.GRY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
                </g>
              );
            })()}
            {/* el estetoscopio: la manguera sale de atras del cuello y cuelga a los dos lados */}
            {[[[-74, -362], [-98, -328], [-106, -268], [-98, -214]], [[74, -362], [98, -328], [104, -282], [92, -238]]].map(function (pts, i) {
              var dd = linea(g, pts);
              return <g key={'m' + i}><path d={dd} fill="none" stroke={C.INK} strokeWidth={26} strokeLinecap="round" /><path d={dd} fill="none" stroke={C.GRY} strokeWidth={12} strokeLinecap="round" /></g>;
            })}
            {(function () { var cp = en(g, -98, -196); return <g><circle cx={cp[0]} cy={cp[1]} r={22} fill="#ffffff" stroke={C.INK} strokeWidth={8} /><circle cx={cp[0]} cy={cp[1]} r={11} fill={C.GRY} /></g>; })()}
            {[[76, -192], [110, -192]].map(function (e, i) {
              var f = en(g, e[0], e[1]), dd = 'M ' + P2(y0) + ' L ' + P2(f);
              return (
                <g key={'o' + i}>
                  <path d={dd} stroke={C.INK} strokeWidth={14} strokeLinecap="round" />
                  <path d={dd} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
                  <circle cx={f[0]} cy={f[1]} r={8} fill={C.INK} />
                </g>
              );
            })}
            <circle cx={y0[0]} cy={y0[1]} r={9} fill={C.GRY} stroke={C.INK} strokeWidth={6} />
            {/* el pin rojo con la cruz blanca */}
            {(function () { var pp = en(g, 124, -232); return (
              <g transform={'translate(' + P2(pp) + ')'}>
                <circle r={18} fill={C.RED} stroke={C.INK} strokeWidth={7} />
                <path d="M -9 0 L 9 0 M 0 -9 L 0 9" stroke="#ffffff" strokeWidth={6} />
              </g>
            ); })()}
            {/* el reloj negro en la muneca izquierda */}
            <path d={'M ' + P2(reloj[0]) + ' L ' + P2(reloj[1])} stroke={C.INK} strokeWidth={26} strokeLinecap="round" />
            {/* pelo corto con volumen arriba, patillas, cejas, gafas de marco grueso, bigote fino y candado */}
            <g transform={'translate(' + c[0] + ' ' + c[1] + ')'}>
              <path d="M -71 -4 C -80 -52 -64 -84 -42 -98 C -36 -120 -10 -126 4 -112 C 18 -128 46 -126 54 -104 C 76 -100 84 -66 72 -6 C 66 -30 54 -44 36 -50 C 22 -42 4 -44 -8 -52 C -26 -44 -48 -40 -62 -26 C -66 -20 -69 -12 -71 -4 Z"
                fill={PELO} stroke={C.INK} strokeWidth={12} strokeLinejoin="round" />
              <path d="M -69 -10 L -60 -10 L -60 16 L -66 18 Z M 69 -10 L 60 -10 L 60 16 L 66 18 Z" fill={PELO} />
              {props.gesto && props.gesto.cejas ? null : <path d="M -50 -30 L -12 -27 M 12 -27 L 50 -30" stroke={C.INK} strokeWidth={11} strokeLinecap="round" />}
              <g fill="none" stroke={C.INK} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
                <rect x={-60} y={-19} width={52} height={38} rx={10} />
                <rect x={8} y={-19} width={52} height={38} rx={10} />
                <path d="M -8 -6 Q 0 -11 8 -6 M -60 -10 L -71 -6 M 60 -10 L 71 -6" />
              </g>
              <path d="M -20 40 Q 0 35 20 40" stroke={PELO} strokeWidth={8} strokeLinecap="round" fill="none" />
              <path d="M -13 70 Q 0 76 13 70 L 10 80 Q 0 86 -10 80 Z" fill={PELO} stroke={PELO} strokeWidth={4} strokeLinejoin="round" />
            </g>
            {props.extra ? props.extra(g) : null}
          </g>
        );
      }} />
    );
  }

  global.TOR = { pose: pose, Tor: Tor, Passa: Passa, Emmanuel: Emmanuel };
})(window);
