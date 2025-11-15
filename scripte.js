const convertButton = document.querySelector(".convert-button");
const currencySelectTo = document.querySelector(".currency-select1"); // Para onde vai
const currencySelectFrom = document.querySelector(".currency-select2"); // De onde vem

function convertvalues() {

  const from = currencySelectFrom.value; 
  const to = currencySelectTo.value;     
  const inputValue = Number(document.querySelector(".currency-value").value);

  const currency1 = document.querySelector(".currency-1");
  const currency2 = document.querySelector(".currency-2");

  const rates = {
    real: 1,
    dolar: 5.50,
    euro: 6.50,
    libra: 7.10,
    bitcoin: 602776.91
  };

  // Formata moeda de origem
  currency1.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: from === "dolar" ? "USD" :
              from === "euro" ? "EUR" :
              from === "libra" ? "GBP" :
              from === "bitcoin" ? "BTC" : "BRL"
  }).format(inputValue);

  const valueInReal = inputValue * rates[from];
  const convertedValue = valueInReal / rates[to];

  const currencyCode =
    to === "dolar" ? "USD" :
    to === "euro" ? "EUR" :
    to === "libra" ? "GBP" :
    to === "bitcoin" ? "BTC" : "BRL";

  currency2.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: currencyCode
  }).format(convertedValue);
}


// ---------------------------
// Atualiza DESTINO
// ---------------------------

function changeCurrency(){

  const currencyName = document.querySelector(".currencyname-2");
  const imgcurrency = document.querySelector(".img-dolar");

  if(currencySelectTo.value == "dolar"){
    currencyName.innerHTML = "Dólar Americano";
    imgcurrency.src="./assets.img/estados-unidos (1).png";
  }

  if(currencySelectTo.value == "euro"){
    currencyName.innerHTML = "Euro";
    imgcurrency.src="./assets.img/euro 3.png";
  }

  if(currencySelectTo.value == "libra"){
    currencyName.innerHTML = "Libra";
    imgcurrency.src="./assets.img/libra 1.png";
  }

  if(currencySelectTo.value == "bitcoin"){
    currencyName.innerHTML = "Bitcoin";
    imgcurrency.src="./assets.img/bitcoin 1.png";
  }

  if(currencySelectTo.value == "real"){
    currencyName.innerHTML = "Real Brasileiro";
    imgcurrency.src="./assets.img/brasil 2.png";
  }

  convertvalues();
}



// ---------------------------
// Atualiza ORIGEM
// ---------------------------

function Currencychange(){

  const currency = document.querySelector(".currencyname");
  const img = document.querySelector(".img-real");

  if(currencySelectFrom.value == "dolar"){
    currency.innerHTML = "Dólar Americano";
    img.src="./assets.img/estados-unidos (1).png";
  }

  if(currencySelectFrom.value == "euro"){
    currency.innerHTML = "Euro";
    img.src="./assets.img/euro 3.png";
  }

  if(currencySelectFrom.value == "libra"){
    currency.innerHTML = "Libra";
    img.src="./assets.img/libra 1.png";
  }

  if(currencySelectFrom.value == "bitcoin"){
    currency.innerHTML = "Bitcoin";
    img.src="./assets.img/bitcoin 1.png";
  }

  if(currencySelectFrom.value == "real"){
    currency.innerHTML = "Real Brasileiro";
    img.src="./assets.img/brasil 2.png";
  }

  convertvalues();
}



// ---------------------------
// EVENTOS CORRETOS
// ---------------------------

currencySelectTo.addEventListener("change", changeCurrency);
currencySelectFrom.addEventListener("change", Currencychange);

convertButton.addEventListener("click", convertvalues);
