// Datos públicos del proyecto de Firebase. No son una clave secreta: el acceso a los libros lo deciden las reglas de Firestore.
// Con null, la página funciona sin cuentas y guarda los libros en el navegador.
export default {
  apiKey: 'AIzaSyA2siM2oWqQNFaBDgvadEpO7Nb81KXSDzk',
  authDomain: 'mi-libreria-digital-cde5b.firebaseapp.com',
  projectId: 'mi-libreria-digital-cde5b',
  appId: '1:682713371967:web:90ddece49aa22ef45d6f8a',
  // Cliente web de OAuth del mismo proyecto. La dirección de la página debe estar en sus URIs de redireccionamiento.
  clienteGoogle: '682713371967-pe0s7grue46231rtqlo74m17b5sr8j4o.apps.googleusercontent.com',
};

// Clave de Google Books: suma sinopsis en español. Es la misma apiKey pública de Firebase, con Books API activada.
export const claveLibros = 'AIzaSyA2siM2oWqQNFaBDgvadEpO7Nb81KXSDzk';
