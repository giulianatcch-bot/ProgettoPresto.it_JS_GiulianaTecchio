// JSON: JAVA SCRIPT OBJECT Notification
// trasforma un oggetto in un tipodi dato primitivo, in questo caso una stringa
//1.connettermi al json e portarmi il json suk progetto
//2.convertire il json in un oggetto js
//3.prendere i dati che mi servono e utilzzare l'oggetto
//attraverso una chiamata asincrona: fetch che si occupa di collegare il mio foglio di lavoro con file esterni
//API sono degli indirizzi che permettono di accedere a dei dati esterni
//dopo aver fatto la chiamata e passato l'indirizzo alla fetch questa la legge e ci restituisce una promessa che è un oggetto che rappresenta il risultato di un'operazione asincrona, in questo caso stringa



//creare un filtro per categoria tramite un array e poi creare un radio button
//includes è un metodo degli array che verifica se un elemento è presente all'interno dell'array stesso e restituisce t o f

let categoriesWrapper = document.querySelector("#categoriesWrapper");
let cardWrapper = document.querySelector("#cardWrapper");
let radios = document.querySelectorAll(".form-check-input")

fetch("annunci.json")
.then((response) => response.json() )
.then((data) => {
    console.log(data);
    setcategoryFilter(data);
    showCards(data);
});


function setcategoryFilter(data){
    let categories = data.map((annunci) => annunci.category)
    
    let uniqueCategory = []
    categories.forEach((category) => {
        if(!uniqueCategory.includes(category)){
            uniqueCategory.push(category)
        }
    })
    uniqueCategory.forEach((category) => {
        let div = document.createElement('div')
        div.classList.add("form-check")
        div.innerHTML = `
    <input class="form-check-input" type="radio" name="category" id="${category}" checked>
                                    <label class="form-check-label" for="${category}">
                                        ${category}
                                    </label>
                                    `
        categoriesWrapper.appendChild(div)
    })
}


function showCards(array){
cardWrapper.innerHTML =""

    array.forEach((annuncio) => {
        let div = document.createElement("div")
        div.classList.add("col-12" , "col-md-4")
        div.innerHTML =  `
    <div class="card h-100" style="width: 18rem;">
    <img src="${annuncio.image}" class="card-img-top h-100" alt="...">
    <div class="card-body">
        <h5 class="card-title contenitore-cards">${annuncio.name}</h5>
        <p class="card-text contenitore-cards">${annuncio.category}</p>
         <p class="card-text contenitore-cards">${annuncio.price}</p>
        <a href="#" class="btn btn-primary">Acquista</a>
    </div>
</div>
    `
        cardWrapper.appendChild(div)
    })
}

