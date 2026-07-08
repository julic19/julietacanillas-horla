# Horla Producciones

Sitio web de e-commerce para servicios audiovisuales. Los usuarios pueden explorar el catálogo, agregar servicios al carrito y comprar. Los administradores tienen un panel para gestionar productos, cupones y el equipo.

---

## Tecnologías

- React 18
- React Router DOM
- Firebase (Authentication + Firestore)
- Imgbb API
- CSS Modules

---

## Requisitos

- Node.js v18 o superior
- Cuenta en [Firebase](https://firebase.google.com/)
- Cuenta en [Imgbb](https://imgbb.com/)

---

## Cómo correrlo localmente

1. Cloná el repositorio:

```bash
git clone https://github.com/tu-usuario/horla-producciones.git
cd horla-producciones
```

2. Instalá las dependencias:

```bash
npm install
```

3. Creá un archivo `.env` en la raíz con tus credenciales de Firebase:
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id


4. Levantá el proyecto:

```bash
npm run dev
```

Abrí `http://localhost:5173` en el navegador.

---

## Funcionalidades

- Registro y login con Firebase Authentication
- Rutas protegidas por rol (usuario / admin)
- Catálogo con filtro por categoría y vista de detalle
- Carrito con agregar, eliminar y finalizar compra
- Panel de admin para gestionar productos, cupones y equipo
- Subida de imágenes con Imgbb

---

## Estructura
src/
├── componentes/
├── context/
│ ├── AuthContext.jsx
│ └── CartContext.jsx
├── firebase/
│ └── config.js
└── App.jsx


---

## Configuración de Firebase

1. Creá un proyecto en [Firebase Console](https://console.firebase.google.com/)
2. Activá Authentication con Email/Password
3. Creá las colecciones en Firestore: `productos`, `cupones`, `usuarios`, `equipo`
4. Configurá las reglas de seguridad:
rules_version = '2';
service cloud.firestore {
match /databases/{database}/documents {
match /usuarios/{userId} {
allow read, write: if request.auth != null && request.auth.uid == userId;
}
match /productos/{document=} {
allow read: if true;
allow write: if request.auth != null;
}
match /cupones/{document=} {
allow read, write: if request.auth != null;
}
match /equipo/{document=**} {
allow read: if true;
allow write: if request.auth != null;
}
}
}

---

## Autor

Horla Producciones — 2026