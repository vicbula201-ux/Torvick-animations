/* =========================================================
   ENLACES Y PRECIOS DE LA TIENDA: lo único que hay que llenar antes de publicar.
   Lo usan las tres páginas: index.html (la tienda), 7-errores.html (la página de
   los anuncios) y gracias-7-errores.html (después de comprar la guía).

   - sitio: la dirección donde quede publicada la carpeta tienda/, terminada en /
     (por ejemplo https://entrenacontor.com/). Sirve para armar los links que se
     comparten (referidos) y para comprobar los que salen del PDF y de los correos.
   - checkout: el link de pago de cada producto en Hotmart
     (Hotmart > Productos > tu producto > Herramientas > Links / Checkout).
     Mientras un link esté vacío, el botón lleva a la lista de espera.
   - precios: lo que dice cada botón y cada tarjeta. Si cambias un precio en
     Hotmart, cámbialo también aquí. No se anuncia el precio de una guía que
     todavía no está a la venta.
   - lanzamiento: el precio de lanzamiento es de verdad: vale hasta la fecha 'hasta'
     y después la guía cuesta 'despues'. El contador de 7-errores.html cuenta hasta
     esa fecha y, al pasarla, todas las páginas muestran solo 'despues'. ESE DÍA HAY
     QUE SUBIR EL PRECIO EN HOTMART (si no, la página y el pago no coinciden). Para
     alargar el lanzamiento, se cambia 'hasta' antes de que llegue la fecha, nunca
     después (un contador que vuelve a empezar es un engaño).
   - compradores: el descuento especial de quien compró la guía, para su próxima
     compra. 'cupon' es el código del cupón creado en Hotmart (Productos > tu
     producto > Cupones); vacío = el comprador lo pide por mensaje directo.
   - redes, legal: tus perfiles y las páginas legales.
   - formulario: la URL de tu herramienta de correo (Brevo, MailerLite...) para el
     acompañamiento de gracias-7-errores.html. Se manda por POST con los campos nombre,
     email, interes y acepta (el permiso para escribirle). La lista de espera de la
     tienda NO usa esto: la guarda Netlify (Forms > lista-de-espera).
   - comunidad.whatsapp: el link de invitación a la comunidad de TorvickSports (en
     WhatsApp: la comunidad > Invitar > Copiar enlace). Vacío = quien se inscribe en
     torvicksports.html queda en la lista y se le manda la invitación al correo; con
     el link, al terminar el formulario sale el botón para entrar. Este archivo es
     público: deja activada la aprobación de personas nuevas en la comunidad.
   - referidos.reclamar: dónde te escriben para pedir el cupón.
   - medicion: los identificadores para medir los anuncios. Vacíos = no se carga
     nada. metaPixel (el número del píxel de Meta), tiktokPixel (el código del
     píxel de TikTok), cloudflare (el token de Cloudflare Web Analytics, para
     contar visitas sin cookies).
   ========================================================= */
var ENLACES = {
  sitio: 'https://www.entrenacontor.com/',
  checkout: {
    errores: 'https://pay.hotmart.com/C108698676L',   // Los 7 errores (US$3,99 de lanzamiento, luego US$6,99)
    // las que vienen: mientras estén vacías, su tarjeta dice "Avísame" y lleva a la lista de espera;
    // al poner el link (y su precio abajo) pasa sola a "La quiero"
    hyrox: '',         // Cómo prepararte para un HYROX
    ironman: '',       // Cómo prepararte para un Ironman
    ultraman: '',      // Cómo prepararte para un Ultraman
    garmin: '',        // Cómo elegir tu Garmin según tu deporte
    rutinas: ''        // Rutina de 12 semanas
  },
  precios: {
    errores: 'US$3,99',   // el precio de lanzamiento (ver lanzamiento)
    hyrox: '', ironman: '', ultraman: '', garmin: '',   // se llenan el día que salgan
    rutinas: ''           // sin precio publicado por ahora (pedido del autor)
  },
  redes: {
    instagram: 'https://www.instagram.com/entrenacontor/',
    tiktok: 'https://www.tiktok.com/@entrenacontor',
    youtube: 'https://www.youtube.com/@eltorvick'
  },
  lanzamiento: {
    errores: { hasta: '2027-01-07T23:59:59-05:00', despues: 'US$6,99' }
  },
  compradores: { cupon: '', reclamar: 'https://www.instagram.com/entrenacontor/' },
  legal: { terminos: 'terminos.html', privacidad: 'privacidad.html', reembolsos: 'reembolsos.html' },
  formulario: '',
  comunidad: { whatsapp: 'https://chat.whatsapp.com/FfdkJ7AkxI0FmHEnf2Jjco' },
  referidos: { descuento: 25, reclamar: 'https://www.instagram.com/entrenacontor/' },
  medicion: { metaPixel: '', tiktokPixel: '', cloudflare: '' }
};
