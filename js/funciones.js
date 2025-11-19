class funcionesaimplementar {

    // Contar el número total de palabras
    contarPalabras(dato){
        let contador = 0;
        let palabra = false;

        for (let i = 0; i < dato.length; i++){
            if (dato[i] != ' ' && dato[i] != `\n`){
                if(!palabra){
                    contador++;
                    palabra = true;
                }
            } else {
                palabra = false;
            }
        }
        return {contador: contador}; // Devuelve el número de palabras

    }


    // Contar los signos de puntuación
    signospuntuacion(dato){
        let contador = 0;

        for (let i = 0; i < dato.length; i++){
            if (dato[i] === `.` || dato[i] === `,` ||  dato[i] === `:` || dato[i] === `;` || dato[i] === `!` || dato[i] === `?` || 
                dato[i] === `'` || dato[i] === `"` || dato[i] === `-` || dato[i] === `(` || dato[i] === `)` || dato[i] === `_` || 
                dato[i] === `¡` || dato[i] === `¿` ){
                contador++;
            }
        
        }
        return {contador: contador}; // Devuelve el número de signos de puntuación
    }


    // Contar las vocales
    contarvocales(dato){
        let vocales = [`a`,`e`,`i`,`o`,`u`,`A`,`E`,`I`,`O`,`U`];
        let contador = 0;

        for (let i = 0; i < dato.length; i++){
            for(let j = 0; j < vocales.length; j++){
                if(dato[i] === vocales[j]){
                    contador++;
                }
            }
        }
        return {contador: contador}; // Devuelve el número de vocales
    }


    // Contar las consonantes
    contarconsonantes(dato){
        let vocales = [`a`,`e`,`i`,`o`,`u`,`A`,`E`,`I`,`O`,`U`];
        let contador = 0;

        for (let i = 0; i < dato.length; i++){
            let c = dato[i];
            let consonante = false;
            let vocal = false;

            if( (c >= `A` && c <= `Z`) || (c >= `a` && c <= `z`) ){
                consonante = true;
            }

            for (let j = 0; j < vocales.length; j++){
                if(c == vocales[j]){
                    vocal = true;
                }
            }

            if(consonante && !vocal){
                contador++;
            }
        }
        return {contador: contador}; // Devuelve el número de consonantes
    }


    // Contar los digitos
    contardigitos(dato){
        let contador = 0;

        for(let i = 0; i < dato.length; i++){
            if(dato[i] >= `0` && dato[i] <= `9`){
                contador++;
            }
        }
        return {contador: contador}; // Devuelve el número de dígitos
    }



    // Contar palabras que empiezan en mayúscula
    palabrasmayusculas(dato){
        let contador = 0;
        let palabra = false;

        for(let i = 0; i < dato.length; i++){
            if(dato[i] != ` ` && dato[i] != `\n`){
                if(!palabra){
                    if(dato[i] >= `A` && dato[i] <= `Z`){
                        contador++;
                    }
                    palabra = true;
                }
            } else {
                palabra = false;
            }
        }
        return {contador: contador}; // Devuelve el número de palabras que empiezan en mayúscula
    }


    // Contar palabras que empiezan en minúscula
    palabrasminusculas(dato){
        let contador = 0;
        let palabra = false;

        for(let i = 0; i < dato.length; i++){
            if(dato[i] != ` ` && dato[i] != `\n`){
                if(!palabra){
                    if(dato[i] >= `a` && dato[i] <= `z`){
                        contador++;
                    }
                    palabra = true;
                }
            } else {
                palabra = false;
            }
        }
        return {contador: contador}; // Devuelve el número de palabras que empiezan en minúscula
    }


    // contar parrafos
    contarParrafos(dato) {
        let contador = 1;

        for (let i=0; i < dato.length; i++) {
            if (dato[i] === `\n`) {
                contador++;
            }
        }
        return {contador: contador}; // devuelve el numero de parrafos
    }
    

    // invertir texto completo
    invertirTexto(dato) {
        let nuevoTexto = []; // para almacenar el texto invertido

        for (let i = dato.length - 1; i >=0; i--) {
            nuevoTexto.push(dato[i]);
        }
        
        let invertido = "";
        for (let i = 0; i < nuevoTexto.length; i++) { // convierte el arreglo en texto
            invertido += nuevoTexto[i];
        }
        return {resultado: invertido}; // devuelve el texto invertido
    }


    // contador todos los caracteres
    contarCaracteres(dato) {
        let contador = 0;
        for (let i=0; i < dato.length; i++) {
            contador ++;
        }
        return {contador: contador}; // devuelve el numero de caracteres
    }


    // buscar una palabra en el texto
    buscarPalabra(dato, palabra) {
        let palabraActual = [];
        let encontrado = false;

        for (let i = 0; i < dato.length && !encontrado; i++) {
            if (dato[i] !== ' ' && dato[i] !== '\n') {
                palabraActual.push(dato[i]);
            } else {
                let texto = "";  // Convertir palabraActual a texto.
                for (let j = 0; j < palabraActual.length; j++) {
                    texto += palabraActual[j];
                }
                if (texto === palabra) {
                    encontrado = true;
                }
                palabraActual = []; // reiniciar palabra, es decir, la borra
            }
        }
        if (!encontrado) { // Revisar la última palabra (porque no tenía espacio al final)
            let texto = "";
            for (let j = 0; j < palabraActual.length; j++) {
                texto += palabraActual[j];
            }
            if (texto === palabra) {
                encontrado = true;
            }
        }
        return {existe: encontrado}; // devuelve si la palabra existe o no
    }


    // contar un caracter en el texto
    contarcaracterestexto(dato, caracter) {
        let contador = 0;
        for (let i=0; i < dato.length; i++) {
            if (dato[i] === caracter) {
                contador ++;
            }
        }
        return {contador: contador}; // devuelve el numero de caracteres
    }


    // contar caracteres en posiciones pares
    contarCaracteresPares(dato) {
        let contador =0;

        for (let i=0; i < dato.length; i++) {
            if (i % 2 === 0) {
                contador ++;
            }
        }
        return {contador: contador}; // devuelve el numero de caracteres en posiciones pares
    }


    // contar carateres en posiciones impares
    contarCaracteresImpares(dato) {
        let contador = 0;
        for (let i=0; i < dato.length; i++) {
            if (i % 2 === 1) {
                contador ++;
            }
        }
        return {contador: contador}; // devuelve el numero de caracteres en posiciones impares
    }


    // Añadir un texto al inicio o al final
    añadirTexto(dato, nuevoFragmento) {
        let inicio = "";
        let final = "";

        for (let i=0; i < nuevoFragmento.length; i++) {
            inicio += nuevoFragmento[i];
        }
        inicio += " "; // espacio entre el fragmento y el texto original

        for (let i=0; i < dato.length; i++) {
            inicio += dato[i];
        }

        for (let i=0; i < dato.length; i++) {
            final += dato[i];
        }
        final += " "; // espacio entre el fragmento y el texto original

        for (let i=0; i < nuevoFragmento.length; i++) {
            final += nuevoFragmento[i];
        }
        return {alInicio: inicio, alFinal: final}; // devuelve el texto con el fragmento añadido al inicio y al final
    }
    

}

let funciones = new funcionesaimplementar();

function resultado(){

    let dato = document.getElementById("dato").innerText || "";
    let nuevoFragmento = document.getElementById("fragmento").value || "";
    let palabra = document.getElementById("palabra").value || "";
    let caracter = document.getElementById("caracter").value || "";


    // Llamar a las funciones y obtener los resultados
    let func1 = funciones.contarPalabras(dato); 
    let func2 = funciones.signospuntuacion(dato);
    let func3 = funciones.contarvocales(dato);
    let func4 = funciones.contarconsonantes(dato);
    let func5 = funciones.contardigitos(dato);
    let func6 = funciones.palabrasmayusculas(dato);
    let func7 = funciones.palabrasminusculas(dato);
    let func8 = funciones.contarParrafos(dato);
    let func9 = funciones.invertirTexto(dato);
    let func10 = funciones.contarCaracteres(dato);
    let func11 = funciones.buscarPalabra(dato, palabra);
    let func12 = funciones.contarcaracterestexto(dato, caracter);
    let func13 = funciones.contarCaracteresPares(dato);
    let func14 = funciones.contarCaracteresImpares(dato);
    let func15 = funciones.añadirTexto(dato, nuevoFragmento);

    // Mostrar los resultados en el HTML
    document.getElementById(`resultado`).innerHTML = `
    Palabras: ${func1.contador} <br>
    Signos de puntuación: ${func2.contador} <br>
    Vocales: ${func3.contador} <br>
    Consonantes: ${func4.contador} <br>
    Dígitos: ${func5.contador} <br>
    Palabras con iniciales en Mayúscula: ${func6.contador} <br>
    Palabras con iniciales en Minúscula: ${func7.contador} <br>
    Párrafos: ${func8.contador} <br>
    Texto Invertido:  ${func9.resultado} <br>
    Total de Caracteres: ${func10.contador} <br>
    ¿La palabra existe?: ${func11.existe} <br>
    Número de veces que aparece el caracter: ${func12.contador} <br>
    Caracteres en posiciones pares: ${func13.contador} <br>
    Caracteres en posiciones impares: ${func14.contador} <br>
    Texto con fragmento añadido al inicio: ${func15.alInicio} <br>
    Texto con fragmento añadido al final: ${func15.alFinal} <br>
    `;

}

