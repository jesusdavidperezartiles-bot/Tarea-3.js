const num1 = document.querySelector("#numero_1")
const num2 = document.querySelector("#numero_2")
const buttonSuma = document.querySelector("#btnSuma")
const buttonResta = document.querySelector("#btnResta")
const buttonMultiplicar = document.querySelector("#btnMultiplicar")
const buttonDivide = document.querySelector("#btnDivide")
const resultado = document.querySelector("#resultado")

buttonSuma.addEventListener("click", () => {
    const res = suma(num1.value, num2.value)
    resultado.textContent = res
    limpiar()
})

buttonResta.addEventListener("click", () => {
    const res = resta(num1.value, num2.value)
    resultado.textContent = res
    limpiar()
})

buttonMultiplicar.addEventListener("click", () => {
    const res = multiplicar(num1.value, num2.value)
    resultado.textContent = res
    limpiar()
})

buttonDivide.addEventListener("click", () => {
    const res = dividir(num1.value, num2.value)
    resultado.textContent = res
    limpiar()
})

function suma(a, b) {
    return parseFloat(a) + parseFloat(b)
}

function resta(a, b) {
    return parseFloat(a) - parseFloat(b)
}

function multiplicar(a, b) {
    return parseFloat(a) * parseFloat(b)
}

function dividir(a, b) {
    return parseFloat(a) / parseFloat(b)
}

function limpiar() {
    num1.value = ""
    num2.value = ""
}