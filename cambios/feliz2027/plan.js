/* GENERADO por compilar.js desde cambios/feliz2027/plan.jsx — no editar a mano. */
/* Espontáneo · feliz 2027 (P4-P5-P6): el autor camina al parque y cuenta qué logró en 2026 y qué quiere
   para 2027. Minimalista, sin sonidos ni emojis. Abre con una frase del final («me da una pena increíble»)
   y sigue con el saludo: es para gente que no lo conoce. Corte: cambios/feliz2027/corte.json; las tomas de
   apoyo (podcast, entrevistas, columna, flexiones, Tor en 3D y la gráfica de suscriptores) salen de
   cambios/2027/media/ con tarjetas.py y grafica.py. */
(function (global) {
  var C = global.CAMBIOS,
    p = C.plan;
  var id = 'feliz2027';
  var t = C.buscador(id);
  var CARA = [0.5, 0.5];
  // lo que esta en pantalla se va justo antes del cambio de toma que sigue a esa frase
  function corte(frase) {
    return t.corte(t(frase)) - 0.24;
  }
  function plano(ini, fin) {
    return p.camara(ini, fin, {
      zoom: 1.12,
      foco: CARA,
      mov: 'corte'
    });
  }
  C.registrar({
    id: id,
    titulo: 'Espontáneo · Feliz 2027',
    video: 'cambios/' + id + '/media/fuente.mp4',
    lectura: 2,
    sonidos: false,
    firma: {
      estilo: 'grande',
      ini: t.fin('sígueme para más contenido') + 0.1
    },
    subs: {
      y: 1470,
      marcadas: ['pena', '2027', 'espontáneo', 'perfeccionista', '500', '1300', 'podcast', 'entrevistas', 'columna', 'flexión', 'ansiedad', 'inseguridad', 'impostor', 'espontaneidad', 'mismo', 'sígueme']
    },
    plan: [
    // el gancho (viene del final)
    p.titulo(-0.5, corte('pena increíble'), 'ME DA PENA\nGRABARME', {
      pos: [540, 300],
      borde: true
    }), plano(t('me da una pena') - 0.1, t.fin('pena increíble') + 0.02), p.etiqueta(t('año nuevo') - 0.1, corte('este video'), '@eltorvick', {
      estilo: 'blanco',
      minus: true,
      letra: 'texto',
      tam: 56,
      pos: [540, 300]
    }),
    // cambios de plano secos en los cortes, para que no se sienta una sola toma
    plano(t('bueno por una') - 0.1, t('siempre he sido') - 0.1), plano(t('tener el ambiente') - 0.06, t('2026') - 0.9), plano(t('me atreví a compartir') - 0.1, t('y abrir sobre') - 0.06), p.etiqueta(t('hasta el día de hoy') - 0.02, corte('Entrenacontor'), 'Entrena con Tor · +3.300 seguidores', {
      estilo: 'blanco',
      minus: true,
      letra: 'texto',
      tam: 50,
      pos: [540, 200]
    }),
    // lo que siente por dentro, cada cosa cuando la dice
    p.lista(t('ansiedad social') - 0.4, corte('mismo tiempo'), {
      pos: [540, 210, 'c', 's'],
      tam: 54,
      sinSigno: true,
      items: [{
        texto: 'Ansiedad social',
        busca: 'ansiedad social'
      }, {
        texto: 'Inseguridad',
        busca: 'inseguridad'
      }, {
        texto: 'Síndrome del impostor',
        busca: 'síndrome'
      }]
    }), p.titulo(t('ser uno mismo') - 0.1, corte('ser uno mismo'), 'SER UNO MISMO', {
      pos: [540, 300],
      borde: true
    }), plano(t('tengo varios') - 0.1, t('van a ir') - 0.1)]
  });
})(window);
