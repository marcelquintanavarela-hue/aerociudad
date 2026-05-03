# 🔑 GOOGLE CLOUD SETUP - PASO A PASO

**Para:** Marcel
**Objetivo:** Configurar APIs necesarias para AEROCIUDAD
**Tiempo estimado:** 20-30 minutos

---

## PASO 1: Crear Google Cloud Project

### 1.1 Acceder a Google Cloud Console
```
1. Ir a: https://console.cloud.google.com
2. Login con tu cuenta Google (la que usas para Drive)
3. Si es primera vez, aceptar términos
```

### 1.2 Crear nuevo proyecto
```
1. Click en el selector de proyecto (arriba a la izquierda)
2. Click en "NEW PROJECT"
3. Nombre: "AEROCIUDAD"
4. Click "CREATE"
5. Esperar a que se cree (2-3 minutos)
6. Seleccionar el nuevo proyecto
```

---

## PASO 2: Habilitar APIs Necesarias

### 2.1 Habilitar Google Sheets API
```
1. En el buscador (arriba): buscar "Google Sheets API"
2. Hacer click en el primer resultado
3. Click en botón "ENABLE"
4. Esperar a que se habilite
```

### 2.2 Habilitar Gmail API
```
1. Buscador: "Gmail API"
2. Click en resultado
3. Click "ENABLE"
```

### 2.3 Habilitar Google Apps Script API
```
1. Buscador: "Google Apps Script API"
2. Click en resultado
3. Click "ENABLE"
```

### 2.4 Habilitar Google Forms API (opcional)
```
1. Buscador: "Google Forms API"
2. Click "ENABLE"
```

---

## PASO 3: Crear Credenciales de Servicio

### 3.1 Ir a Credenciales
```
1. Menú izquierdo → "Credentials"
2. Click en "CREATE CREDENTIALS"
3. Seleccionar: "Service Account"
```

### 3.2 Crear Service Account
```
1. Service account name: "aerociudad-app"
2. Service account ID: (auto-generado, dejar igual)
3. Click "CREATE AND CONTINUE"
```

### 3.3 Crear Key JSON
```
1. En la página de la Service Account
2. Tab: "KEYS"
3. Click "ADD KEY" → "Create new key"
4. Tipo: "JSON"
5. Click "CREATE"
6. Se descargará un archivo .json
7. **IMPORTANTE:** Guardar en lugar seguro (no en GitHub)
```

**Contenido del archivo JSON:**
```
{
  "type": "service_account",
  "project_id": "aerociudad-xxxxx",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...",
  "client_email": "aerociudad-app@aerociudad-xxxxx.iam.gserviceaccount.com",
  "client_id": "...",
  ...
}
```

---

## PASO 4: Crear API Key

### 4.1 Crear API Key
```
1. Volver a "Credentials"
2. Click "CREATE CREDENTIALS"
3. Seleccionar "API Key"
```

### 4.2 Copiar la API Key
```
1. Se mostrará una clave (copiar inmediatamente)
2. Guardar en lugar seguro
3. Luego Click "RESTRICT KEY"
```

### 4.3 Restringir la API Key (Seguridad)
```
1. API restrictions:
   - Seleccionar "Google Sheets API"
   - Seleccionar "Gmail API"
   - Seleccionar "Google Apps Script API"

2. Application restrictions:
   - Seleccionar "HTTP referrers"
   - Agregar: "https://aerociudad.vercel.app/*"
   - Agregar: "http://localhost:*"

3. Click "SAVE"
```

---

## PASO 5: Guardar Credenciales

### 5.1 Crear archivo `.env.local` (NO COMMITEAR)

En `C:\Users\dante\aerociudad\` crear archivo `.env.local`:

```bash
# NO SUBIR A GITHUB
GOOGLE_API_KEY=TU_API_KEY_AQUI
GOOGLE_SHEET_ID=AQUI_DESPUES
GOOGLE_SERVICE_ACCOUNT=ruta/a/service-account.json
```

### 5.2 Actualizar config.json

```json
{
  "googleSheetId": "SE_ACTUALIZA_DESPUES",
  "googleApiKey": "YOUR_API_KEY_HERE",
  "whatsappNumber": "+56986615708",
  "email": "aerociudad3100@gmail.com",
  ...
}
```

---

## PASO 6: Test - Verificar que funciona

### 6.1 Test Google Sheets API

En Google Apps Script (próximo paso), probar:
```javascript
function testSheetsAPI() {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet();
    Logger.log("✅ Google Sheets API funciona");
  } catch(e) {
    Logger.log("❌ Error: " + e);
  }
}
```

### 6.2 Test Gmail API

```javascript
function testGmailAPI() {
  try {
    var threads = GmailApp.search("from:aerociudad");
    Logger.log("✅ Gmail API funciona");
  } catch(e) {
    Logger.log("❌ Error: " + e);
  }
}
```

---

## ✅ CHECKLIST FINAL

- [ ] Google Cloud Project creado
- [ ] Google Sheets API habilitado
- [ ] Gmail API habilitado
- [ ] Google Apps Script API habilitado
- [ ] Service Account creado
- [ ] JSON descargado y guardado (seguro)
- [ ] API Key creada y restringida
- [ ] .env.local creado
- [ ] config.json actualizado
- [ ] Tests pasados

---

## 🎉 LISTO

Cuando completes esto:
```
✅ Google Cloud configurado
✅ APIs habilitadas
✅ Credenciales seguras
→ Listo para Google Apps Script
```

**Tiempo estimado:** 20-30 minutos

---

## ⚠️ SEGURIDAD - MUY IMPORTANTE

**NUNCA hagas esto:**
```
❌ Commitar .json a GitHub
❌ Compartir API keys por email
❌ Subir .env a repositorio
❌ Dejar credenciales en código
```

**HAZLO ASÍ:**
```
✅ Guardar en carpeta segura local
✅ Usar variables de entorno
✅ Vercel tiene secretos integrados
✅ .gitignore protege archivos sensibles
```

---

## 📞 PRÓXIMO PASO

Una vez completes esto:
→ Ir a GOOGLE_APPS_SCRIPT_BASE.md

