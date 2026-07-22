alert("Hola, vamos a revisar tu nivel de estres, sigue los pasos que te indicaremos")
console.log("Bienvenido a tu consulta de salud!");
let estres = prompt("Digita tu nivel de estres (1-100) o (cancelar) para salir:")
let estresNum;
while (estres !== "cancelar") {
    estresNum = parseInt(estres)
    console.log("Tu nivel de estres es: " + estresNum)

    if (estresNum >= 1 && estresNum <= 29) {
        alert("Tu nivel de estres es bajo, sigue asi!")
    } else if (estresNum >= 30 && estresNum <= 59) {
        alert("Tu nivel de estres es normal")
    } else if (estresNum >= 60 && estresNum <= 79) {
        alert("Tu nivel de estres es intermedio, debes cuidarte")
    } else if (estresNum >= 80 && estresNum <= 100) {
        alert("Tu nivel de estres es alto, tomate unos segundos para respirar")
        let respiracion;
        let i = 10;
        do {
            respiracion = prompt("Necesitas unos segundos para respirar, puedes hacerlo? (si/no)")
            if (respiracion === "si") {
                alert("Excelente, vamos a contener la respiracion durante 10 segundos y luego exhalamos lentamente")
                while (i >= 0) {
                    console.log("Mantenemos " + i + " segundos ");
                    i--;
                }
                console.log("Puedes soltar el aire! Vuelve a chequearte")
                alert("perfecto, este ejercicio ayuda a normalizar tus niveles de estres, revisa tu nivel de estres y dinos")
            } else if (respiracion === "no") {
                alert("No te preocupes, tomate tu tiempo, cuando estes listo puedes continuar")
            } else {
                alert("El valor ingresado no es valido, ingresa si o no")
            }
        } while (respiracion !== "si" && respiracion !== "no");
    } else {
        alert("El valor ingresado no es valido, ingresa un numero entre 1 y 100");
    }
    estres = prompt("Digita tu nivel de estres (1-100) o (cancelar) para salir:")
}

//valores: bajos 1-29 normal 30-59 intermedio 60-79 alto 80-100 >