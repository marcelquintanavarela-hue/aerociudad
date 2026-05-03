# 📋 INSTRUCCIONES PARA MARCEL - QUÉ HACER CON LA INFORMACIÓN DE VALERIA

## 1️⃣ CUANDO RECIBAS LA INFORMACIÓN DE VALERIA

### Paso 1: Verificar Integridad
- [ ] Revisar que TODOS los campos estén completos
- [ ] Si faltan datos, enviar checklist nuevamente
- [ ] Guardar en lugar SEGURO (carpeta encriptada, 1Password, etc.)

### Paso 2: Organizar Datos
```
Crear carpeta: C:\Users\dante\aerociudad\DATOS_VALERIA\
├── credenciales.txt (Google, WhatsApp, etc.)
├── tarifas.xlsx (copiar datos de Valeria)
├── testimonios.xlsx (copiar testimonios)
├── fotos/ (descargar fotos de Valeria)
├── videos/ (descargar videos de Valeria)
└── plantillas/ (respuestas templates)
```

### Paso 3: Validar Accesos
- [ ] Probar credenciales Google Drive
- [ ] Probar credenciales Gmail
- [ ] Probar credenciales Instagram (si aplica)
- [ ] Probar credenciales WhatsApp/Meta (si aplica)

---

## 2️⃣ CONFIGURACIÓN GOOGLE CLOUD

### A. Crear Google Cloud Project
```
1. Ir a: https://console.cloud.google.com
2. Crear nuevo proyecto: "AEROCIUDAD"
3. Esperar a que se cree
4. Seleccionar proyecto
```

### B. Habilitar APIs Necesarias
```
1. Buscar: "Google Sheets API"
   - Click Habilitar
   
2. Buscar: "Gmail API"
   - Click Habilitar
   
3. Buscar: "Google Apps Script API"
   - Click Habilitar
   
4. Buscar: "Google Forms API"
   - Click Habilitar (opcional)
```

### C. Crear Credenciales de Servicio
```
1. Ir a: Credenciales
2. Click: "Crear credenciales"
3. Seleccionar: "Cuenta de servicio"
4. Nombre: "aerociudad-app"
5. Crear
6. En la cuenta de servicio:
   - Ir a Claves
   - Crear JSON
   - Descargar y guardar en lugar SEGURO
```

### D. Obtener API Key
```
1. Ir a: Credenciales
2. Click: "Crear credenciales"
3. Seleccionar: "API Key"
4. Copiar y guardar en config.json
```

---

## 3️⃣ CONFIGURAR GOOGLE SHEETS (VALERIA'S DRIVE)

### A. Crear Estructura en Drive de Valeria

Una vez tengas acceso a su Drive:

```
AEROCIUDAD/
├── 00_Configuración/
│   ├── TARIFAS_GRUPOS.xlsx
│   │   Columnas:
│   │   - Servicio
│   │   - Cantidad Personas
│   │   - Precio CLP
│   │
│   ├── TESTIMONIOS_CLIENTES.xlsx
│   │   Columnas:
│   │   - Nombre Cliente
│   │   - Comentario
│   │   - Rating (1-5)
│   │   - Fecha
│   │
│   ├── RESPUESTAS_TEMPLATES.xlsx
│   │   Columnas:
│   │   - Tipo Servicio
│   │   - Respuesta ES
│   │   - Respuesta EN
│   │   - Respuesta PT
│   │
│   └── SETTINGS.xlsx
│       Columnas:
│       - Setting
│       - Valor
│       (WhatsApp number, email, etc.)
│
├── 01_Contenido/
│   ├── Videos/
│   ├── Fotos/
│   └── Contenido_Generado/
│
├── 02_Scripts/
│   └── (Deploy de Google Apps Script aquí)
│
├── 03_Reportes/
│   ├── Consultas_Clientes.xlsx
│   └── Analytics.xlsx
│
└── 04_Templates/
    ├── Email_Template.html
    ├── WhatsApp_Template.txt
    └── Instagram_Template.txt
```

### B. Llenar Google Sheets con Datos de Valeria
- [ ] Pasar tarifas de Valeria a TARIFAS_GRUPOS.xlsx
- [ ] Pasar testimonios de Valeria a TESTIMONIOS_CLIENTES.xlsx
- [ ] Crear respuestas templates en RESPUESTAS_TEMPLATES.xlsx
- [ ] Guardar datos de configuración en SETTINGS.xlsx

### C. Obtener Sheet ID
```javascript
// La URL de Google Sheets se ve así:
https://docs.google.com/spreadsheets/d/[SHEET_ID_AQUI]/edit

// Copiar [SHEET_ID_AQUI] y guardar en:
// - config.json
// - script.js
```

---

## 4️⃣ ACTUALIZAR LANDING PAGE CON DATOS REALES

### En `assets/script.js`

```javascript
// Actualizar CONFIG
CONFIG.googleSheetId = 'SHEET_ID_DE_VALERIA';
CONFIG.googleApiKey = 'TU_API_KEY';

// Los testimonios y tarifas cargarán automáticamente desde Google Sheets
```

### En `index.html`

```html
<!-- Reemplazar placeholders con datos reales -->
<a href="https://wa.me/+56986615708?text=...">
<!-- Usar número de Valeria -->
```

### En `assets/style.css` (opcional)

```css
/* Ajustar colores si Valeria quiere otros */
:root {
    --primary-color: #0066cc;      /* Cambiar si es necesario */
    --secondary-color: #00aaff;
    --accent-color: #ff6600;
}
```

---

## 5️⃣ CONFIGURAR GOOGLE APPS SCRIPT

### A. Crear Apps Script en Drive de Valeria
```
1. En Google Drive de Valeria
2. Nuevo → Google Apps Script
3. Nombre: "AEROCIUDAD_Automation"
4. Copiar el código de:
   - main_webhook.gs
   - whatsapp_handler.gs
   - email_handler.gs
   - instagram_handler.gs
   - sheets_connector.gs
   - config.gs
```

### B. En config.gs - Guardar Credenciales
```javascript
const CONFIG = {
    WHATSAPP_NUMBER: '+56986615708',
    EMAIL: 'aerociudad3100@gmail.com',
    SHEET_ID: 'ID_DE_GOOGLE_SHEETS',
    SHEET_NAME_TARIFAS: 'Tarifas',
    SHEET_NAME_TESTIMONIOS: 'Testimonios',
    SHEET_NAME_RESPUESTAS: 'Respuestas_Templates',
    SHEET_NAME_CONSULTAS: 'Consultas_Clientes',
    
    // APIs
    TWILIO_ACCOUNT_SID: 'TU_TWILIO_SID',
    TWILIO_AUTH_TOKEN: 'TU_TWILIO_TOKEN',
    TWILIO_WHATSAPP_NUMBER: 'whatsapp:+14155238886',
    
    // Meta/Instagram
    META_ACCESS_TOKEN: 'TU_META_TOKEN',
    INSTAGRAM_ACCOUNT_ID: 'ID_CUENTA',
    
    // Gmail
    GMAIL_USER: 'aerociudad3100@gmail.com'
};
```

### C. Desplegar Apps Script
```
1. Click: Desplegar → Nuevo despliegue
2. Tipo: Aplicación web
3. Usuario que ejecuta: Valeria
4. Quién tiene acceso: Cualquiera
5. Copiar URL del webhook:
   https://script.google.com/macros/d/[ID]/usercopy
```

---

## 6️⃣ CONFIGURAR APIs EXTERNAS

### WhatsApp Business API (Twilio o Meta)

#### Opción A: Twilio (Recomendado para empezar)
```
1. Crear cuenta: https://www.twilio.com
2. Obtener:
   - Account SID
   - Auth Token
   - WhatsApp Number (sandbox)
3. Guardar en config.gs
4. Probar webhook
```

#### Opción B: Meta API (Si ya tiene Instagram Business)
```
1. Ir a: https://developers.facebook.com
2. Crear app
3. Agregar "WhatsApp Business"
4. Obtener:
   - Access Token
   - Phone Number ID
   - Business Account ID
5. Guardar en config.gs
```

### Instagram/Meta API

```
1. Ya debe tener Instagram Business (convertir de Personal si es necesario)
2. Crear app Meta en Meta Developer
3. Agregar "Instagram Graph API"
4. Obtener:
   - Access Token
   - IG Account ID
5. Guardar en config.gs
```

---

## 7️⃣ TESTING ANTES DE GO LIVE

### Test 1: Landing Page
```bash
cd C:\Users\dante\aerociudad
python -m http.server 8000
# Abrir: http://localhost:8000
- [ ] Página carga correctamente
- [ ] Testimonios aparecen
- [ ] Tarifas se cargan desde Google Sheets
- [ ] Formulario funciona
```

### Test 2: WhatsApp Webhook
```javascript
// En Google Apps Script:
1. Abrir Logs
2. Ir a: Despliegues → URL de despliegue
3. Probar POST con curl:

curl -X POST "WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [{
      "from": "56986615708",
      "text": "Hola, quiero un transfer"
    }]
  }'

- [ ] Script recibe la consulta
- [ ] Script responde con mensaje automático
- [ ] WhatsApp recibe la respuesta
```

### Test 3: Email Automático
```javascript
// En Google Apps Script, probar:
1. Enviar mensaje por WhatsApp
2. Verificar que se envíe email
3. Abrir email en Gmail de Valeria
- [ ] Email llega dentro de 5 minutos
- [ ] Email tiene tarifas
- [ ] Email es profesional
```

### Test 4: Instagram Post
```javascript
// En Google Apps Script:
1. Simular nueva consulta
2. Verificar que se genere post
3. Abrir Instagram de Valeria
- [ ] Post aparece en feed
- [ ] Post tiene caption + hashtags
- [ ] Imagen se ve bien
```

### Test 5: Histórico en Google Sheets
```
1. Abrir Google Sheets de Valeria
2. Ir a "Consultas_Clientes"
- [ ] Aparecen todas las consultas
- [ ] Datos correctos (nombre, teléfono, servicio)
- [ ] Timestamps correctos
```

---

## 8️⃣ DEPLOYMENT

### GitHub
```bash
cd C:\Users\dante\aerociudad

# Inicializar git
git init
git add .
git commit -m "Initial commit: AEROCIUDAD landing page + scripts"

# Crear repo en GitHub
# Luego:
git remote add origin https://github.com/TU_USUARIO/aerociudad.git
git branch -M main
git push -u origin main
```

### Vercel
```
1. Ir a: https://vercel.com
2. Conectar GitHub
3. Seleccionar repo: aerociudad
4. Deploy
5. Obtener URL: https://aerociudad.vercel.app
6. Opcional: Conectar dominio personalizado
```

---

## 9️⃣ CAPACITACIÓN VALERIA

### Documento para Valeria: MANUAL_VALERIA.md

Crear documento simple con:
- [ ] Cómo acceder a Google Sheets (Control Panel)
- [ ] Cómo editar tarifas (se actualizan automáticas)
- [ ] Cómo personalizar respuestas WhatsApp
- [ ] Cómo revisar histórico de consultas
- [ ] Cómo ver analytics
- [ ] Cómo actualizar fotos/videos
- [ ] FAQ: Problemas comunes

---

## 🔟 CHECKLIST FINAL

### Antes de decir "READY"
- [ ] Landing page funciona (http://localhost:8000)
- [ ] Google Sheets configurado con datos
- [ ] Google Apps Script deployado
- [ ] WhatsApp webhook funciona
- [ ] Email automático funciona
- [ ] Instagram post automático funciona
- [ ] Histórico se registra en Sheets
- [ ] GitHub repo creado
- [ ] Vercel deploy completado
- [ ] Manual para Valeria creado
- [ ] Valeria capacitada

### Status Final
- [ ] Todo está GREEN ✅
- [ ] Valeria entiende cómo usar
- [ ] Sistema funciona 24/7

---

## 📞 NOTAS IMPORTANTES

### Seguridad
- NUNCA guardar credenciales en GitHub (usar .env)
- NUNCA commitear Google API keys
- Cambiar contraseñas después de testing
- Valeria debe activar 2FA en Google

### Backup
- Valeria debe hacer backup de Google Drive
- Guardar copia de Google Sheets en local
- Documentar todas las contraseñas en lugar seguro

### Soporte Post-Launch
- Disponible 2 semanas para bugs
- Después: Valeria es independiente
- Manual incluido para troubleshooting

---

**Documento de referencia para Marcel**  
*Versión: 1.0*  
*Fecha: 2024-05-02*  
*Proyecto: AEROCIUDAD*
