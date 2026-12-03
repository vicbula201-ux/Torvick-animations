/* =========================================================
   ENLACES Y PRECIOS DE LA TIENDA: lo único que hay que llenar antes de publicar.
   Lo usan las tres páginas: index.html (la tienda), 7-errores.html (la página de
   los anuncios) y gracias-7-errores.html (después de comprar la guía).

   - sitio: la dirección donde quede publicada la carpeta tienda/, terminada en /
     (por ejemplo https://entrenacontor.com/). Sirve para armar los links que se
     comparten (referidos) y para comprobar los que salen del PDF y de los correos.
   - checkout: el link de pago de cada producto en Hotmart
     (Hotmart > Productos > tu producto > Herramientas > Links / Checkout).
     Mientras un link esté vacío, el botón lleva a la sección del producto.
   - precios: lo que dice cada botón y cada tarjeta. Si cambias un precio en
     Hotmart, cámbialo también aquí. El de la rutina no se muestra por ahora
     (pedido del autor): a quien compró la guía se le ofrece con su descuento.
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
   - formulario: la URL de tu herramienta de correo (Brevo, MailerLite...) que
     recibe los suscriptores. Se manda por POST con los campos nombre, email,
     interes y acepta (el permiso para escribirle).
   - referidos.reclamar: dónde te escriben para pedir el cupón.
   - medicion: los identificadores para medir los anuncios. Vacíos = no se carga
     nada. metaPixel (el número del píxel de Meta), tiktokPixel (el código del
     píxel de TikTok), cloudflare (el token de Cloudflare Web Analytics, para
     contar visitas sin cookies).
   ========================================================= */
var ENLACES = {
  sitio: 'https://entrenacontor.netlify.app/',
  checkout: {
    errores: '',       // Los 7 errores (US$3,99 de lanzamiento, luego US$6,99)      https://pay.hotmart.com/XXXXXXXX
    rutinas: '',       // Rutina de 12 semanas          https://pay.hotmart.com/YYYYYYYY
    pack: '',          // (catálogo, oculto en el piloto)
    biomecanica: '',
    nutricion: '',
    plantilla: '',
    asesoria: ''       // un formulario de solicitud o tu WhatsApp
  },
  precios: {
    errores: 'US$3,99',   // el precio de lanzamiento (ver lanzamiento)
    rutinas: 'US$9,99',   // no se muestra en la tienda por ahora
    pack: 'US$34,90',
    biomecanica: 'US$14,90',
    nutricion: 'US$12,90',
    plantilla: 'US$9,90'
  },
  redes: {
    instagram: 'https://www.instagram.com/entrenacontor/',
    tiktok: 'https://www.tiktok.com/@entrenacontor',
    youtube: 'https://www.youtube.com/@eltorvick'
  },
  lanzamiento: {
    errores: { hasta: '2026-12-31T23:59:59-05:00', despues: 'US$6,99' }
  },
  compradores: { cupon: '', reclamar: 'https://www.instagram.com/entrenacontor/' },
  legal: { terminos: 'terminos.html', privacidad: 'privacidad.html', reembolsos: 'reembolsos.html' },
  formulario: '',
  referidos: { descuento: 25, reclamar: 'https://www.instagram.com/entrenacontor/' },
  medicion: { metaPixel: '', tiktokPixel: '', cloudflare: '' }
};
