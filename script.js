// validar teléfono /ejercicio 1
document.getElementById('telefono').addEventListener('input', function() {
    var telefono = this.value;
    var mensaje = document.getElementById('msgTelefono');
    
    // expresion regular: 10 dígitos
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

// validar URL
document.getElementById('url').addEventListener('input', function() {
    var url = this.value;
    var mensaje = document.getElementById('msgUrl');
    
    // expresion regular: requerimientos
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

// validar contraseña
document.getElementById('contrasena').addEventListener('input', function() {
    var contrasena = this.value;
    var mensaje = document.getElementById('msgContrasena');
    
    // verificar longitud
    var tieneLongitud = contrasena.length >= 8;
    // verificar mayúscula
    var tieneMayuscula = /[A-Z]/.test(contrasena);
    // verificar número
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

// ej 2 contador de dias para navidad

// Obtener los inputs de fecha
var fechaInicial = document.getElementById('fechaInicial');
var fechaFinal = document.getElementById('fechaFinal');

// Función para calcular días
function calcularDiferencia() {
    var fecha1 = fechaInicial.value;
    var fecha2 = fechaFinal.value;
    
    // Verificar que ambas fechas estén seleccionadas
    if (fecha1 && fecha2) {
        // Crear objetos Date
        var inicio = new Date(fecha1);
        var fin = new Date(fecha2);
        
        // Calcular diferencia en milisegundos
        var diferencia = fin - inicio;
        
        // Convertir a días
        var dias = Math.round(diferencia / (1000 * 60 * 60 * 24));
        
        // Mostrar resultado
        document.getElementById('contador').textContent = dias;
    } else {
        document.getElementById('contador').textContent = '-';
    }
}

// Ejecutar cuando cambie alguna fecha
fechaInicial.addEventListener('change', calcularDiferencia);
fechaFinal.addEventListener('change', calcularDiferencia);

// ejercicio 3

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