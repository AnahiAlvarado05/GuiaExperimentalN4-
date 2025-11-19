function cambiarTamaño(tipo) {
    let seleccion = window.getSelection();
    
    if (seleccion.toString().length === 0) {
        alert("Por favor, selecciona texto primero");
        return;
    }
    
    if (seleccion.rangeCount === 0) return;
    
    let rango = seleccion.getRangeAt(0);
    let contenedor = rango.commonAncestorContainer;
    
    // Si es nodo de texto, obtener el padre
    if (contenedor.nodeType === 3) {
        contenedor = contenedor.parentElement;
    }
    
    let tamaño = parseInt(window.getComputedStyle(contenedor).fontSize) || 16;
    
    if (tipo === "increase") tamaño += 3;
    if (tipo === "decrease") tamaño = Math.max(8, tamaño - 3);
    
    // Aplicar directamente al elemento existente o crear uno nuevo
    if (contenedor.style.fontSize) {
        contenedor.style.fontSize = tamaño + "px";
    } else {
        let span = document.createElement("span");
        span.style.fontSize = tamaño + "px";
        try {
            rango.surroundContents(span);
        } catch (e) {
            let contenido = rango.extractContents();
            span.appendChild(contenido);
            rango.insertNode(span);
        }
    }
}