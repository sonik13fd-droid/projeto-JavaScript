
const convertButton = document.querySelector(".myButton")

const currencySelect = document.querySelector(".currency-select")

const currencyInput = document.querySelector(".currency-input")


// COTAÇÕES ORIGINAIS - NÃO ALTERADAS

const currencies = {

    real: {
        name: "Real Brasileiro",
        code: "BRL",
        locale: "pt-BR",
        rate: 1,
        image: "./img/brasil 2.png"
    },

    dolar: {
        name: "Dólar Americano",
        code: "USD",
        locale: "en-US",
        rate: 5.91,
        image: "./img/estados-unidos (1) 1.png"
    },

    euro: {
        name: "Euro",
        code: "EUR",
        locale: "de-DE",
        rate: 6.47,
        image: "./img/Design sem nome 3.png"
    },

    libra: {
        name: "Libra",
        code: "GBP",
        locale: "en-GB",
        rate: 7.74,
        image: "./img/libra 1.png"
    },

    bitcoin: {
        name: "BITCOIN",
        code: "BTC",
        locale: "en-US",
        rate: 350906.08,
        image: "./img/bitcoin 1.png"
    }

}


// FORMATAÇÃO DAS MOEDAS

function formatCurrency(value, currency) {

    if (currency.code === "BTC") {

        return "₿" + new Intl.NumberFormat("en-US", {
            maximumFractionDigits: 8,
            minimumFractionDigits: 2
        }).format(value)

    }

    return new Intl.NumberFormat(currency.locale, {
        style: "currency",
        currency: currency.code
    }).format(value)

}


// ALTERAÇÃO DOS NOMES E IMAGENS

function changeCurrency() {

    const fromCurrency = currencies[currencyInput.value]

    const toCurrency = currencies[currencySelect.value]


    // PRIMEIRA MOEDA

    const currencyNameFrom = document.querySelector(".currency-name-from")

    const currencyImgFrom = document.querySelector(".currency-img-from")


    // SEGUNDA MOEDA

    const currencyNameTo = document.querySelector("#currency-name")

    const currencyImgTo = document.querySelector(".currency-img")


    // ALTERANDO PRIMEIRA MOEDA

    currencyNameFrom.innerHTML = fromCurrency.name

    currencyImgFrom.src = fromCurrency.image


    // ALTERANDO SEGUNDA MOEDA

    currencyNameTo.innerHTML = toCurrency.name

    currencyImgTo.src = toCurrency.image


    convertValues()

}


// CONVERSÃO DOS VALORES

function convertValues() {

    const inputValue = Number(
        document.querySelector(".input-currency").value
            .trim()
            .replace(/\./g, "")
            .replace(",", ".")
    )


    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")

    const currencyValueConverted = document.querySelector(".currency-value")


    const fromCurrency = currencies[currencyInput.value]

    const toCurrency = currencies[currencySelect.value]


    // VERIFICANDO O VALOR DIGITADO

    if (!Number.isFinite(inputValue) || inputValue < 0) {

        alert("Digite um valor válido!")

        return

    }


    // CONVERTENDO PRIMEIRO PARA REAL

    const valueInReal = inputValue * fromCurrency.rate


    // CONVERTENDO REAL PARA A MOEDA ESCOLHIDA

    const convertedValue = valueInReal / toCurrency.rate


    // MOSTRANDO VALOR ORIGINAL

    currencyValueToConvert.innerHTML = formatCurrency(
        inputValue,
        fromCurrency
    )


    // MOSTRANDO VALOR CONVERTIDO

    currencyValueConverted.innerHTML = formatCurrency(
        convertedValue,
        toCurrency
    )

}


// EVENTOS DOS DOIS SELECTS

currencySelect.addEventListener("change", changeCurrency)

currencyInput.addEventListener("change", changeCurrency)

convertButton.addEventListener("click", convertValues)


// INICIALIZAÇÃO

changeCurrency()
