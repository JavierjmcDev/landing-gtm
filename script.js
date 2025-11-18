document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const messageElement = document.getElementById('message');

    form.addEventListener('submit', function(event) {
        // Detiene el envío real del formulario (comportamiento por defecto)
        event.preventDefault();

        // 1. Obtener los datos del formulario (ejemplo)
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;

        // 2. Validación simple (puedes añadir más si lo necesitas)
        if (nombre.trim() === '' || email.trim() === '') {
            messageElement.textContent = 'Por favor, completa los campos obligatorios (Nombre y Email).';
            messageElement.style.color = '#e74c3c'; // Rojo
            return;
        }

        // 3. Simulación de envío exitoso
        console.log('Datos a enviar:');
        console.log(`Nombre: ${nombre}`);
        console.log(`Email: ${email}`);
        // Nota: Aquí iría la lógica para enviar los datos a un servidor (fetch, XMLHttpRequest, etc.)

        // 4. Mostrar mensaje de éxito
        messageElement.textContent = `¡Gracias, ${nombre}! Tu solicitud ha sido enviada. Te contactaremos pronto a ${email}.`;
        messageElement.style.color = '#2ecc71'; // Verde

        // Opcional: Resetear el formulario después de un breve tiempo
        setTimeout(() => {
            form.reset();
            messageElement.textContent = '';
        }, 5000);
    });
});