# 🚕 AEROCIUDAD - Landing Page

Landing page profesional y automatizada para AEROCIUDAD (Transportes & Tours).

## 📋 Estructura del Proyecto

```
aerociudad/
├── index.html           # Página principal (HTML5)
├── assets/
│   ├── style.css       # Estilos CSS
│   └── script.js       # Lógica JavaScript
├── config.json         # Configuración
├── README.md           # Este archivo
└── scripts/            # Scripts Google Apps (próximamente)
```

## 🎨 Secciones Incluidas

- **Header/Navbar**: Logo, navegación, CTA WhatsApp
- **Hero**: Título principal, imagen, CTA
- **Servicios**: 8 cards de servicios principales
- **Testimonios**: Slider de testimonios (carga desde Google Sheets)
- **Tarifas**: Tabla de precios aproximados (carga desde Google Sheets)
- **Galería**: Grid de imágenes/videos
- **Contacto**: Información de contacto + formulario
- **Footer**: Links, copyright

## 🚀 Inicio Rápido

### 1. Abrir en navegador
```bash
# Simplemente abre index.html en tu navegador
# O usa un servidor local:
python -m http.server 8000
# Luego: http://localhost:8000
```

### 2. Configurar Google Sheets (próximo paso)

**Necesario para datos dinámicos:**

1. Crear Google Sheet con estas hojas:
   - `Testimonios` (columnas: Nombre, Comentario, Rating)
   - `Tarifas` (columnas: Servicio, Personas, Precio)

2. Obtener:
   - Google Sheet ID (de la URL)
   - Google API Key (de Google Cloud Console)

3. Actualizar `config.json` y `script.js`:
```javascript
CONFIG.googleSheetId = 'YOUR_SHEET_ID';
CONFIG.googleApiKey = 'YOUR_API_KEY';
```

### 3. Deploy en Vercel

```bash
# Push a GitHub
git init
git add .
git commit -m "Initial commit: AEROCIUDAD landing page"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/aerociudad.git
git push -u origin main

# En Vercel:
# 1. Conectar GitHub
# 2. Seleccionar repo
# 3. Deploy (automático)
```

## 📱 Características

✅ **Responsive Design**: Funciona en desktop, tablet y mobile
✅ **SEO Optimizado**: Meta tags, títulos descriptivos
✅ **Google Sheets Integration**: Datos dinámicos sin servidor
✅ **WhatsApp CTA**: Integración con API WhatsApp
✅ **Email Ready**: Formularios listos para Google Forms/Sheets
✅ **Fast Loading**: CSS/JS optimizados
✅ **Accesible**: HTML5 semántico, contraste de colores

## 🔧 Customización

### Colores
Editar `:root` en `assets/style.css`:
```css
:root {
    --primary-color: #0066cc;      /* Azul principal */
    --secondary-color: #00aaff;    /* Cyan */
    --accent-color: #ff6600;       /* Naranja */
}
```

### Servicios
Editar array `CONFIG.servicios` en `script.js`:
```javascript
{
    icon: '🚕',
    nombre: 'Tu Servicio',
    descripcion: 'Descripción breve'
}
```

### WhatsApp
Cambiar número en:
- `index.html`: Links href con `+56986615708`
- `script.js`: Configuración

## 🔐 Datos Sensibles

⚠️ **IMPORTANTE**: Nunca pushear a GitHub:
- Google API Keys
- Números teléfono reales
- Emails sin permiso

Usar `.env` o configuración en servidor.

## 📊 Próximos Pasos

1. ✅ Landing Page HTML/CSS (DONE)
2. ⏳ Google Apps Script (webhook)
3. ⏳ Google Sheets configuración
4. ⏳ Integración WhatsApp API
5. ⏳ Integración Instagram API
6. ⏳ Deploy en Vercel

## 🤝 Soporte

- WhatsApp: +56986615708
- Email: aerociudad3100@gmail.com
- Instagram: @dyvtour

---

**Creado con ❤️ para AEROCIUDAD - De ciudad a cielo ✈️**
