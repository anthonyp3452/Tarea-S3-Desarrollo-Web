document.addEventListener('DOMContentLoaded', function() {
    
    var botonProyectos = document.getElementById('cta-button');
    var botonContacto = document.getElementById('contact-button');
    
    function mostrarInfoUniversidad() {
        alert('Universidad Mariano Gálvez\n\nFundada en 1966, es una institución comprometida con la excelencia académica y la formación integral de sus estudiantes.');
    }
    
    function mostrarInfoContacto() {
        var info = 'Información de Contacto:\n\n';
        info += 'Email: estudiante@umg.edu.gt\n';
        info += 'Teléfono: +502 1234 5678\n';
        info += 'Universidad: Mariano Gálvez\n';
        info += 'Carrera: Desarrollo Web\n\n';
        info += 'Gracias por tu interés!';
        alert(info);
    }
    
    function hacerScrollSuave() {
        var enlaces = document.querySelectorAll('.nav-menu a');
        
        for (var i = 0; i < enlaces.length; i++) {
            enlaces[i].onclick = function(e) {
                e.preventDefault();
                
                var destino = this.getAttribute('href');
                var seccion = document.querySelector(destino);
                
                if (seccion) {
                    seccion.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            };
        }
    }
    
    botonProyectos.onclick = function() {
        mostrarInfoUniversidad();
    };
    
    botonContacto.onclick = function() {
        mostrarInfoContacto();
    };
    
    hacerScrollSuave();
    
    console.log('Página cargada correctamente');
}); 