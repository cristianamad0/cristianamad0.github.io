// Datos públicos del proyecto de Firebase. No son una clave secreta: el acceso a los libros lo deciden las reglas de Firestore.
// Con null, la página funciona sin cuentas y guarda los libros en el navegador.
export default {
  apiKey: 'AIzaSyA2siM2oWqQNFaBDgvadEpO7Nb81KXSDzk',
  authDomain: 'mi-libreria-digital-cde5b.firebaseapp.com',
  projectId: 'mi-libreria-digital-cde5b',
  appId: '1:682713371967:web:90ddece49aa22ef45d6f8a',
};

// Clave de Google Books, opcional: suma sinopsis en español. Puede ser la misma apiKey de Firebase si tiene activada Books API.
export const claveLibros = '';
