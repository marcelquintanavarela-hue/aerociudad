/**
 * AEROCIUDAD - Google Apps Script Configuration
 * Archivo: config.gs
 * Descripción: Configuración centralizada de credenciales y URLs
 */

const CONFIG = {
  // ==== INFORMACIÓN EMPRESA ====
  COMPANY_NAME: 'AEROCIUDAD',
  COMPANY_EMAIL: 'aerociudad3100@gmail.com',
  COMPANY_WHATSAPP: '+56986615708',
  
  // ==== GOOGLE SHEETS ====
  // SE ACTUALIZA CUANDO VALERIA PROPORCIONE EL SHEET ID
  GOOGLE_SHEET_ID: 'ACTUALIZAR_CON_SHEET_ID_DE_VALERIA',
  
  // Nombres de hojas en Google Sheets
  SHEET_NAMES: {
    TARIFAS: 'Tarifas',
    TESTIMONIOS: 'Testimonios',
    RESPUESTAS: 'Respuestas_Templates',
    CONSULTAS: 'Consultas_Clientes',
    SETTINGS: 'Settings'
  },
  
  // ==== TWILIO (WhatsApp) ====
  // CONFIGURAR CUANDO TENGAS CUENTA TWILIO
  TWILIO: {
    ACCOUNT_SID: 'ACTUALIZAR',
    AUTH_TOKEN: 'ACTUALIZAR',
    WHATSAPP_FROM: 'whatsapp:+14155238886', // Sandbox de Twilio
    WHATSAPP_TO: 'whatsapp:+56986615708'     // Número de Valeria
  },
  
  // ==== META API (Instagram) ====
  // CONFIGURAR CUANDO TENGAS META BUSINESS
  META: {
    ACCESS_TOKEN: 'ACTUALIZAR',
    INSTAGRAM_ACCOUNT_ID: 'ACTUALIZAR',
    BUSINESS_ACCOUNT_ID: 'ACTUALIZAR'
  },
  
  // ==== GMAIL ====
  GMAIL: {
    FROM_EMAIL: 'aerociudad3100@gmail.com',
    FROM_NAME: 'AEROCIUDAD',
    REPLY_TO: 'aerociudad3100@gmail.com'
  },
  
  // ==== IDIOMAS ====
  LANGUAGES: ['ES', 'EN', 'PT'],
  DEFAULT_LANGUAGE: 'ES',
  
  // ==== TIMEOUTS ====
  TIMEOUT_WHATSAPP: 30000,      // 30 segundos
  TIMEOUT_EMAIL: 60000,         // 60 segundos
  TIMEOUT_INSTAGRAM: 120000,    // 2 minutos
  
  // ==== LOGGING ====
  DEBUG_MODE: true,
  LOG_TO_SHEET: true,
  
  // ==== PLANTILLAS (Default) ====
  TEMPLATES: {
    WELCOME_MESSAGE: {
      ES: 'Hola {{nombre}}! 👋 Bienvenido a AEROCIUDAD. ¿En qué te puedo ayudar?',
      EN: 'Hi {{nombre}}! 👋 Welcome to AEROCIUDAD. How can I help you?',
      PT: 'Oi {{nome}}! 👋 Bem-vindo ao AEROCIUDAD. Como posso ajudá-lo?'
    },
    
    SENDING_TARIFFS: {
      ES: 'Te envío nuestras tarifas. Consulta con nosotros para promociones especiales 💰',
      EN: 'Here are our rates. Ask us about special promotions 💰',
      PT: 'Aqui estão nossas tarifas. Pergunte sobre promoções especiais 💰'
    },
    
    CLOSING_MESSAGE: {
      ES: '¿Algo más en lo que pueda ayudarte? Estoy aquí 24/7 😊',
      EN: 'Anything else I can help you with? I\'m here 24/7 😊',
      PT: 'Posso ajudá-lo com mais alguma coisa? Estou aqui 24/7 😊'
    }
  }
};

/**
 * Log utility - Para debugging
 */
const LOG = {
  log: function(message, level = 'INFO') {
    if (CONFIG.DEBUG_MODE) {
      const timestamp = new Date().toISOString();
      const logMessage = `[${timestamp}] [${level}] ${message}`;
      console.log(logMessage);
      
      if (CONFIG.LOG_TO_SHEET) {
        // Guardar en Google Sheets (implementar después)
        // appendToSheet('Logs', [timestamp, level, message]);
      }
    }
  },
  
  info: function(msg) { this.log(msg, 'INFO'); },
  warn: function(msg) { this.log(msg, 'WARN'); },
  error: function(msg) { this.log(msg, 'ERROR'); },
  debug: function(msg) { this.log(msg, 'DEBUG'); }
};

/**
 * Test - Verificar configuración
 */
function testConfig() {
  LOG.info('🧪 Testing AEROCIUDAD Configuration...');
  LOG.info(`Company: ${CONFIG.COMPANY_NAME}`);
  LOG.info(`Email: ${CONFIG.COMPANY_EMAIL}`);
  LOG.info(`WhatsApp: ${CONFIG.COMPANY_WHATSAPP}`);
  LOG.info(`Sheet ID: ${CONFIG.GOOGLE_SHEET_ID}`);
  LOG.info(`✅ Configuration loaded successfully`);
  
  // Alert en Google Apps Script console
  console.log('Config test completed. Check logs above.');
}
