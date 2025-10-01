// Validar teléfono
document.getElementById('telefono').addEventListener('input', function() {
    var telefono = this.value;
    var mensaje = document.getElementById('msgTelefono');
    
    // Expresión regular: 10 dígitos
    var regex = /^\d{10}$/;
    
    if (telefono == '') {
        mensaje.style.display = 'none';
    } else if (regex.test(telefono)) {
        mensaje.textContent = 'Teléfono válido';
        mensaje.className = 'mensaje correcto';
        mensaje.style.display = 'block';
    } else {
        mensaje.textContent = 'Teléfono inválido. Debe tener 10 números';
        mensaje.className = 'mensaje incorrecto';
        mensaje.style.display = 'block';
    }
});

// Validar URL
document.getElementById('url').addEventListener('input', function() {
    var url = this.value;
    var mensaje = document.getElementById('msgUrl');
    
    // Expresión regular: debe empezar con http:// o https://
    var regex = /^https?:\/\/.+/;
    
    if (url == '') {
        mensaje.style.display = 'none';
    } else if (regex.test(url)) {
        mensaje.textContent = 'URL válida';
        mensaje.className = 'mensaje correcto';
        mensaje.style.display = 'block';
    } else {
        mensaje.textContent = 'URL inválida. Debe empezar con http:// o https://';
        mensaje.className = 'mensaje incorrecto';
        mensaje.style.display = 'block';
    }
});

// Validar contraseña
document.getElementById('contrasena').addEventListener('input', function() {
    var contrasena = this.value;
    var mensaje = document.getElementById('msgContrasena');
    
    // Verificar longitud
    var tieneLongitud = contrasena.length >= 8;
    // Verificar mayúscula
    var tieneMayuscula = /[A-Z]/.test(contrasena);
    // Verificar número
    var tieneNumero = /[0-9]/.test(contrasena);
    
    if (contrasena == '') {
        mensaje.style.display = 'none';
    } else if (tieneLongitud && tieneMayuscula && tieneNumero) {
        mensaje.textContent = 'Contraseña válida';
        mensaje.className = 'mensaje correcto';
        mensaje.style.display = 'block';
    } else {
        mensaje.textContent = 'Contraseña inválida. Necesita: 8 caracteres, 1 mayúscula, 1 número';
        mensaje.className = 'mensaje incorrecto';
        mensaje.style.display = 'block';
    }
});

// EJERCICIO 2: CONTADOR DE DÍAS PARA NAVIDAD

function contarDias() {
    // Obtener fecha actual
    var hoy = new Date();
    
    // Crear fecha de navidad
    var navidad = new Date(hoy.getFullYear(), 11, 25);
    
    // Si ya pasó navidad, calcular para el próximo año
    if (hoy > navidad) {
        navidad.setFullYear(navidad.getFullYear() + 1);
    }
    
    // Calcular diferencia en días
    var diferencia = navidad - hoy;
    var dias = Math.ceil(diferencia / (1000 * 60 * 60 * 24));
    
    // Mostrar resultado
    document.getElementById('contador').textContent = dias;
}

// Ejecutar al cargar la página
contarDias();

// EJERCICIO 3: DRAG AND DROP (KANBAN)

var tareas = document.querySelectorAll('.tarea');
var columnas = document.querySelectorAll('.columna');
var tareaArrastrada = null;

// Cuando empieza a arrastrar
tareas.forEach(function(tarea) {
    tarea.addEventListener('dragstart', function() {
        tareaArrastrada = this;
        this.style.opacity = '0.5';
    });

    tarea.addEventListener('dragend', function() {
        this.style.opacity = '1';
    });
});

// Para las columnas donde se puede soltar
columnas.forEach(function(columna) {
    columna.addEventListener('dragover', function(e) {
        e.preventDefault();
    });

    columna.addEventListener('drop', function(e) {
        e.preventDefault();
        if (tareaArrastrada) {
            this.appendChild(tareaArrastrada);
        }
    });
});