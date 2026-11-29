const convertButton = document.querySelector(".myButton")
const currencySelect = document.querySelector(".currency-select")

function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert") // Valor em Real
    const currencyValueConverted = document.querySelector(".currency-value") // Outras moedas

    const dolarToday = 5.91
    const euroToday = 6.47
    const bitcoinToday = 350906.08
    const libraToday = 7.74

    if (currencySelect.value == "dolar") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue / dolarToday)
    }

    if (currencySelect.value == "euro") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / euroToday)
    }

    if (currencySelect.value == "libra") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue / libraToday)
    }

    if (currencySelect.value == "bitcoin") {
        currencyValueConverted.innerHTML = "₿" + new Intl.NumberFormat("en-us", {
            maximumFractionDigits: 8,
            minimumFractionDigits: 2
        }).format(inputCurrencyValue / bitcoinToday)
    }

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)
}

function changeCurrency (){

    const currencyName = document.getElementById("currency-name")
    const currencyImg = document.querySelector(".currency-img")


    if(currencySelect.value == "dolar") {
         currencyName.innerHTML = "Dólar Americano"
           currencyImg.src = "./img/estados-unidos (1) 1.png"
    }

     if(currencySelect.value == "euro") {
         currencyName.innerHTML = "Euro"
         currencyImg.src = "./img/Design sem nome 3.png"
    }

    if(currencySelect.value == "libra") {
         currencyName.innerHTML = "Libra"
           currencyImg.src = "./img/libra 1.png"
    }
     if(currencySelect.value == "bitcoin") {
         currencyName.innerHTML = "BITCOIN"
           currencyImg.src = "./img/bitcoin 1.png"
    }
    convertValues ()
}



currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)
