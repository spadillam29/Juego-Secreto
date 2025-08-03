    let numeroSecreto = 0;
    let intentos = 0;
    let listaNumerosSorteados = [];
    let numeroMaximo = 10;

    function asignarTextoElemento(elemento, texto) {
        let elementoHTML = document.querySelector(elemento);
        elementoHTML.innerHTML = texto;
        return;
    }

    function verificarIntento() { 
        let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

        if (numeroDeUsuario === numeroSecreto) {
            //asignarTextoElemento('p',`Acertaste el numero en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`);
            asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`);
            document.getElementById('reiniciar').removeAttribute('disabled');
            } else {
                //El usuario se ha equivocado
            if (numeroDeUsuario > numeroSecreto) {
                asignarTextoElemento('p', 'El número secreto es menor');
            }  else {
                asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
        }
        return;
    }

    function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
    }

    function generarNumeroSecreto() {
        let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

        console.log(numeroGenerado);
        console.log(listaNumerosSorteados);
        //Si ya se jugaron todos los números posibles
        if (listaNumerosSorteados.length == numeroMaximo) {
            asignarTextoElemento('p', 'Ya no hay más números para jugar');

        } else {
        //Si el número ya ha sido sorteado, se genera otro
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto(); 
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
    }
}
}

    function condicionesIniciales() {
        asignarTextoElemento('h1', 'Juego del Número Secreto');
        asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
        numeroSecreto = generarNumeroSecreto();
        intentos = 1;
    }

    function reiniciarJuego() {
        limpiarCaja();
        condicionesIniciales();
        document.querySelector('#reiniciar').disabled = true;   
    }
    
    condicionesIniciales();
    