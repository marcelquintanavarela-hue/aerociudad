// AEROCIUDAD - Landing Page Scripts
// Este archivo carga datos dinámicamente de Google Sheets

// Configuración
const CONFIG = {
    googleSheetId: 'YOUR_GOOGLE_SHEET_ID', // Se configura después
    googleApiKey: 'YOUR_GOOGLE_API_KEY',   // Se configura después
    servicios: [
        {
            icon: '🚕',
            nombre: 'Transfer Aeropuerto',
            descripcion: 'Transportación cómoda y segura desde/hacia el aeropuerto, 24/7'
        },
        {
            icon: '🏔️',
            nombre: 'Tours Montaña',
            descripcion: 'Viajes a Farellones, Valle Nevado y otras montañas de la región'
        },
        {
            icon: '🍷',
            nombre: 'Tours Viñedos',
            descripcion: 'Recorridos por las viñas de Viña del Mar y Valparaíso'
        },
        {
            icon: '🚌',
            nombre: 'Transfers Grupales',
            descripcion: 'Transportación para grupos de hasta 50 personas'
        },
        {
            icon: '🏢',
            nombre: 'Transporte Corporativo',
            descripcion: 'Servicios de transporte para empresas y ejecutivos'
        },
        {
            icon: '🎉',
            nombre: 'Eventos Especiales',
            descripcion: 'Tours y transfers para bodas, cumpleaños y celebraciones'
        },
        {
            icon: '🐕',
            nombre: 'Transporte de Mascotas',
            descripcion: 'Servicios seguros para transportar tus mascotas'
        },
        {
            icon: '📱',
            nombre: 'Radio Taxi 24/7',
            descripcion: 'Llamadas de emergencia y servicios urgentes disponibles siempre'
        }
    ]
};

// Función: Cargar Servicios
function cargarServicios() {
    const grid = document.getElementById('servicios-grid');
    
    CONFIG.servicios.forEach(servicio => {
        const card = document.createElement('div');
        card.className = 'servicio-card';
        card.innerHTML = `
            <div class="icon">${servicio.icon}</div>
            <h3>${servicio.nombre}</h3>
            <p>${servicio.descripcion}</p>
        `;
        grid.appendChild(card);
    });
}

// Función: Cargar Testimonios desde Google Sheets
async function cargarTestimonios() {
    try {
        // URL para obtener datos de Google Sheets (CSV format)
        // Necesitas:
        // 1. Sheet ID
        // 2. Rango: A1:D (nombre, comentario, rating, foto)
        
        const sheetUrl = `https://docs.google.com/spreadsheets/d/${CONFIG.googleSheetId}/gviz/tq?tqx=out:csv&sheet=Testimonios`;
        
        const response = await fetch(sheetUrl);
        const data = await response.text();
        const lineas = data.split('\n').slice(1); // Skip header
        
        const slider = document.getElementById('testimonios-slider');
        
        lineas.forEach(linea => {
            if (linea.trim()) {
                // Parse CSV
                const [nombre, comentario, rating] = linea.split(',').map(s => s.trim());
                
                if (nombre && comentario) {
                    const card = document.createElement('div');
                    card.className = 'testimonio-card';
                    
                    const stars = '⭐'.repeat(parseInt(rating) || 5);
                    
                    card.innerHTML = `
                        <div class="stars">${stars}</div>
                        <p>"${comentario}"</p>
                        <div class="author">- ${nombre}</div>
                    `;
                    slider.appendChild(card);
                }
            }
        });
    } catch (error) {
        console.log('Testimonios (cargará cuando Google Sheets esté configurado)');
        // Mostrar testimonios de ejemplo
        mostrarTestimoniosEjemplo();
    }
}

// Función: Testimonios de Ejemplo (mientras no hay Google Sheets)
function mostrarTestimoniosEjemplo() {
    const testimonios = [
        { nombre: 'María González', comentario: 'Excelente servicio, conductor muy profesional', rating: 5 },
        { nombre: 'Carlos Rodríguez', comentario: 'Puntual, cómodo y seguro. Lo recomiendo', rating: 5 },
        { nombre: 'Patricia López', comentario: 'El mejor transfer que he usado en Santiago', rating: 5 },
        { nombre: 'Juan Martínez', comentario: 'Tour increíble a Valle Nevado, no me arrepiento', rating: 5 }
    ];
    
    const slider = document.getElementById('testimonios-slider');
    
    testimonios.forEach(t => {
        const card = document.createElement('div');
        card.className = 'testimonio-card';
        const stars = '⭐'.repeat(t.rating);
        card.innerHTML = `
            <div class="stars">${stars}</div>
            <p>"${t.comentario}"</p>
            <div class="author">- ${t.nombre}</div>
        `;
        slider.appendChild(card);
    });
}

// Función: Cargar Tarifas desde Google Sheets
async function cargarTarifas() {
    try {
        // URL para obtener tarifas de Google Sheets
        const sheetUrl = `https://docs.google.com/spreadsheets/d/${CONFIG.googleSheetId}/gviz/tq?tqx=out:csv&sheet=Tarifas`;
        
        const response = await fetch(sheetUrl);
        const data = await response.text();
        const lineas = data.split('\n').filter(l => l.trim());
        
        if (lineas.length > 1) {
            const headers = lineas[0].split(',');
            const tarifasDiv = document.getElementById('tarifas-table');
            
            let html = '<table><thead><tr>';
            headers.forEach(h => {
                html += `<th>${h.trim()}</th>`;
            });
            html += '</tr></thead><tbody>';
            
            for (let i = 1; i < lineas.length; i++) {
                const valores = lineas[i].split(',');
                html += '<tr>';
                valores.forEach(v => {
                    html += `<td>${v.trim()}</td>`;
                });
                html += '</tr>';
            }
            
            html += '</tbody></table>';
            tarifasDiv.innerHTML = html;
        }
    } catch (error) {
        console.log('Tarifas (cargará cuando Google Sheets esté configurado)');
        // Mostrar tarifas de ejemplo
        mostrarTarifasEjemplo();
    }
}

// Función: Tarifas de Ejemplo
function mostrarTarifasEjemplo() {
    const tarifasDiv = document.getElementById('tarifas-table');
    const html = `
        <table>
            <thead>
                <tr>
                    <th>Servicio</th>
                    <th>Personas</th>
                    <th>Precio Aproximado</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Transfer Aeropuerto</td>
                    <td>1-4</td>
                    <td>$25,000 - $35,000</td>
                </tr>
                <tr>
                    <td>Transfer Aeropuerto</td>
                    <td>5-10</td>
                    <td>$45,000 - $60,000</td>
                </tr>
                <tr>
                    <td>Tour Montaña (Farellones)</td>
                    <td>1-4</td>
                    <td>$80,000 - $120,000</td>
                </tr>
                <tr>
                    <td>Tour Viñedos</td>
                    <td>1-4</td>
                    <td>$90,000 - $150,000</td>
                </tr>
                <tr>
                    <td>Transfer Grupal</td>
                    <td>10-30</td>
                    <td>$150,000 - $300,000</td>
                </tr>
            </tbody>
        </table>
    `;
    tarifasDiv.innerHTML = html;
}

// Función: Manejar Formulario de Contacto
function configurarFormulario() {
    const form = document.getElementById('contacto-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const nombre = form.querySelector('input[placeholder="Tu nombre"]').value;
            const email = form.querySelector('input[placeholder="Tu email"]').value;
            const telefono = form.querySelector('input[placeholder="Tu teléfono"]').value;
            const servicio = form.querySelector('select').value;
            const mensaje = form.querySelector('textarea').value;
            
            // Enviar por WhatsApp (de momento)
            const textoWhatsApp = encodeURIComponent(
                `Hola! Soy ${nombre}\n` +
                `Email: ${email}\n` +
                `Teléfono: ${telefono}\n` +
                `Servicio: ${servicio}\n` +
                `Mensaje: ${mensaje}`
            );
            
            window.open(`https://wa.me/56986615708?text=${textoWhatsApp}`, '_blank');
            
            // Limpiar formulario
            form.reset();
            alert('¡Gracias por tu consulta! Se abrirá WhatsApp para continuar.');
        });
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 AEROCIUDAD Landing Page Cargada');
    cargarServicios();
    cargarTestimonios();
    cargarTarifas();
    configurarFormulario();
});
