const prompt = require('prompt-sync')()
const numero = Number(prompt("Digite um número: "))
resultado = Math.sqrt(numero)
if (Number.isInteger(resultado)) {
    console.log("Raiz: " + resultado)
} else {
    console.log("Não há raiz existente para: " + numero)
}