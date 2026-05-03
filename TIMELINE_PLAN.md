# 📅 TIMELINE - AEROCIUDAD AUTOMATION

## FASE 0: PREPARACIÓN (SEMANA 1)

### ✅ COMPLETADO (Marcel)
- [x] Crear estructura carpetas Google Drive (local de momento)
- [x] Crear Landing Page HTML profesional
- [x] Crear CSS responsive
- [x] Crear JavaScript lógica
- [x] Crear documentación técnica

### ⏳ PENDIENTE (Valeria)
- [ ] Proporcionar información (SETUP_VALERIA_CHECKLIST.md)
- [ ] Compartir Google Drive con Marcel
- [ ] Crear carpeta AEROCIUDAD en su Drive
- [ ] Verificar autenticación 2 pasos Google

---

## SEMANA 1-2: SETUP TÉCNICO

### Marcel (Developer)
- [ ] Recibir credenciales de Valeria (seguro)
- [ ] Acceder a Google Drive de Valeria
- [ ] Crear Google Sheet "Control Panel" con:
  - [ ] Hoja Tarifas
  - [ ] Hoja Testimonios
  - [ ] Hoja Respuestas Templates
  - [ ] Hoja Histórico Consultas
- [ ] Obtener Google Sheet ID + API Key
- [ ] Configurar Google Cloud Console:
  - [ ] Habilitar Sheets API
  - [ ] Habilitar Gmail API
  - [ ] Crear credenciales de servicio

### Valeria (Empresa)
- [ ] Llenar Google Sheet "Control Panel" con:
  - [ ] Todas las tarifas
  - [ ] Testimonios clientes
  - [ ] Respuestas templates
- [ ] Crear carpeta /AEROCIUDAD en Drive con:
  - [ ] /Contenido (videos, fotos)
  - [ ] /Reportes (analytics)
  - [ ] /Templates (respuestas)

---

## SEMANA 2-3: IMPLEMENTACIÓN FASE 2

### Google Apps Script (Marcel)
**Módulo 1: Webhook Receptor**
- [ ] Crear `main_webhook.gs` - recibe consultas
- [ ] Función `doPost()` - parsea WhatsApp/Form/IG
- [ ] Conectar a Google Sheets

**Módulo 2: Respuesta WhatsApp**
- [ ] Crear `whatsapp_handler.gs`
- [ ] Integrar Twilio API (o Meta API)
- [ ] Enviar respuestas automáticas
- [ ] Adjuntar Excel tarifas

**Módulo 3: Respuesta Email**
- [ ] Crear `email_handler.gs`
- [ ] Usar Gmail API
- [ ] Generar HTML profesional
- [ ] Incluir adjuntos

**Módulo 4: Instagram Post**
- [ ] Crear `instagram_handler.gs`
- [ ] Integrar Meta API
- [ ] Generar captions automáticos
- [ ] Publicar posts

**Módulo 5: Logging**
- [ ] Crear `sheets_connector.gs`
- [ ] Guardar histórico consultas
- [ ] Dashboard para Valeria

### Valeria (Empresa)
- [ ] Proporcionar fotos/videos para posts IG
- [ ] Revisar respuestas templates
- [ ] Validar información tarifas
- [ ] Prueba básica de sistemas

---

## SEMANA 3: INTEGRACIONES & TESTING

### Marcel (Developer)
**APIs Externas**
- [ ] Configurar WhatsApp Business API
  - [ ] Obtener token de acceso
  - [ ] Verificar número Valeria
  - [ ] Crear webhook

- [ ] Configurar Instagram/Meta API
  - [ ] Crear app Meta
  - [ ] Obtener access token
  - [ ] Verificar cuenta business

- [ ] Configurar Google Forms webhook
  - [ ] Crear Google Form
  - [ ] Conectar a Apps Script
  - [ ] Probar envío

**Testing**
- [ ] Test 1: Landing page funciona en navegador
- [ ] Test 2: WhatsApp recibe y responde
- [ ] Test 3: Email se envía automáticamente
- [ ] Test 4: Instagram publica posts
- [ ] Test 5: Histórico se registra en Sheets
- [ ] Test 6: Formulario web funciona

### Valeria (Empresa)
- [ ] Probar enviando mensajes WhatsApp
- [ ] Revisar emails recibidos
- [ ] Chequear posts Instagram
- [ ] Verificar histórico en Google Sheets
- [ ] Reportar cualquier error

---

## SEMANA 4: GO LIVE & CAPACITACIÓN

### Deploy (Marcel)
- [ ] Push a GitHub
- [ ] Deploy en Vercel (landing page)
- [ ] Conectar dominio aerociudad.vercel.app
- [ ] Integrar Google Analytics

### Capacitación (Marcel → Valeria)
- [ ] Cómo acceder a Google Sheets Control Panel
- [ ] Cómo editar tarifas (se actualizan automáticas)
- [ ] Cómo personalizar respuestas WhatsApp
- [ ] Cómo revisar histórico consultas
- [ ] Cómo actualizar contenido (fotos, videos)
- [ ] Cómo leer analytics

### Valeria (Empresa)
- [ ] Recibir capacitación
- [ ] Entender cómo funciona
- [ ] Comenzar a usar sistema

---

## 📊 CHECKLIST RÁPIDO

### ANTES DE EMPEZAR
- [ ] Marcel: Landing page ✅
- [ ] Valeria: Información completada
- [ ] Valeria: Drive compartida con Marcel
- [ ] Marcel: Credenciales recibidas (seguro)

### DURANTE IMPLEMENTACIÓN
- [ ] Comunicación regular (1x por semana)
- [ ] Testing constante
- [ ] Feedback rápido
- [ ] Documentación actualizada

### AL FINALIZAR
- [ ] Sistema funcionando 24/7
- [ ] Valeria capacitada
- [ ] Manual documentado
- [ ] Soporte post-launch (2 semanas)

---

## 💰 PRESUPUESTO ESTIMADO

| Item | Costo | Notas |
|------|-------|-------|
| Google Drive | $0 | 15GB gratis, upgrade opcional $20/año |
| Vercel | $0 | Hosting gratis para landing |
| GitHub | $0 | Repositorio público gratis |
| Google Apps Script | $0 | Incluido con Drive |
| WhatsApp Business | $0-50/mes | Depende volumen mensajes |
| Meta API | $0 | Gratis si tienes Instagram |
| Dominio | $12/año (opcional) | Namecheap, GoDaddy, etc |
| **TOTAL** | **$0-50/mes** | Sin servidor pago, sin diseñador |

---

## 🚨 RIESGOS & MITIGACIÓN

| Riesgo | Impacto | Mitigación |
|--------|---------|-----------|
| Valeria no comparte Drive a tiempo | Retraso 1 semana | Recordar después de 3 días |
| API WhatsApp rechaza número | Sistema incompleto | Usar Twilio en lugar de Meta |
| Google Sheets tiene errores | Datos incorrectos | Validar antes de implementar |
| Formulario web no se conecta | No recibe consultas web | Usar Google Forms como respaldo |

---

## 📞 CONTACTO & SOPORTE

**Durante Implementación (Marcel):**
- Disponible por: WhatsApp, Email, Llamada
- Respuesta típica: 24-48 horas
- Status updates: 1x por semana

**Post-Launch Support (2 semanas):**
- Soporte técnico incluido
- Problemas críticos: respuesta 24 horas
- Preguntas: respuesta 48-72 horas

**Después (Valeria es independiente):**
- Manual de usuario incluido
- FAQ documentado
- Consultas puntuales: disponible

---

## ✨ RESULTADO FINAL

```
ANTES (Valeria):
├── Responder WhatsApp manualmente (24/7)
├── Enviar tarifas por email manualmente
├── Publicar en Instagram manualmente
└── Sin histórico de consultas

DESPUÉS (Con AEROCIUDAD Automation):
├── ✅ Respuestas WhatsApp automáticas 24/7
├── ✅ Tarifas enviadas automáticamente
├── ✅ Posts Instagram automáticos
├── ✅ Histórico de todas las consultas
├── ✅ Landing page profesional
├── ✅ Sin necesidad de programador
└── ✅ Costo: casi $0/mes
```

---

**¿PREGUNTAS? Escribe a Marcel en WhatsApp** 📱

*Timeline creado: 2024-05-02*  
*Proyecto: AEROCIUDAD*  
*Versión: 1.0*
