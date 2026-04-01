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





fetch("annunci.json")
.then((response) => response.json() )
.then((data) => {
    
    console.log(data);
    
    let categoriesWrapper = document.querySelector("#categoriesWrapper");
    let cardWrapper = document.querySelector("#cardWrapper");
    
    function setCategoryFilter(){
        let categories = data.map((annuncio) => annuncio.category)       
        let uniqueCategory = []
        categories.forEach((category) => {
            if(!uniqueCategory.includes(category)){
                uniqueCategory.push(category)
            }
        });
        
        uniqueCategory.forEach((categoria)=>{
            let div = document.createElement('div');
            div.classList.add("form-check");
            div.innerHTML = `
    <input class="form-check-input" type="radio" name="category" id="${categoria}">
                                    <label class="form-check-label" for="${categoria}">
                                        ${categoria}
                                    </label>`
            categoriesWrapper.appendChild(div)
        });
    }
    
    setCategoryFilter()
    
    
    function showCards(array){
        
        array.sort((a,b) => b.price - a.price)
        
        cardWrapper.innerHTML ='';
        
        array.forEach((annuncio) => {
            let div = document.createElement("div");
            
            div.classList.add("col-12" , "col-md-8" , "col-lg-3" ,"mt-5");
            
            div.innerHTML =  `
    <div class="card h-100 w-100">
        <img src="${annuncio.image}" class="card-img-top h-100 w-100 img-card" alt="...">
        <div class="card-body">
          <h5 class="card-title">${annuncio.name}</h5>
          <p class="card-text"> ${annuncio.category}</p>
          <p class="myauto">€ ${annuncio.price}</p>
          <a href="#" class="btn d-flex justify-content-center mx-auto">Acquista</a>
        </div>
      </div>
    `
            cardWrapper.appendChild(div)
        })
    }
   
    showCards(data)
    
    let radios = document.querySelectorAll('.form-check-input');
        
    function filterByCategory(array){
        
        let checked = Array.from(radios).find((button)=> button.checked)
        let categoria = checked.id
        if(categoria != "all"){
            let filtered = array.filter((annuncio) => annuncio.category == categoria)
            return filtered
        } else {
            return array
        }
    }
    
    radios.forEach((buttom) => {
        buttom.addEventListener("click",() => {
            globalFilter(radios)
        })
    })

    //FILTRO PREZZO
    
    let priceInput=document.querySelector("#priceInput");
    let priceNumber= document.querySelector("#priceNumber")
    
    function setPriceInput() {
        let maxPrice = data [0].price
        
        priceInput.max = maxPrice;
        priceInput.value = maxPrice;
        priceNumber.innerHTML = `€ ${maxPrice}`;
    }
    
    setPriceInput()
    
    priceInput.addEventListener("input", () => {
        priceNumber.innerHTML = `€ ${priceInput.value}`;
        globalFilter()
    })
    
    
    function filterByPrice(array) {
        let filtered = array.filter((annuncio) => +annuncio.price <= +priceInput.value)
        return filtered
    }
    
    let wordInput = document.querySelector("#wordInput");
    wordInput.addEventListener("input", () => {
        globalFilter()
    })
    
    //FILTRO PAROLA
    
    function filterByWord(array){
        let filtered = array.filter((annuncio) => annuncio.name.toLowerCase().includes(wordInput.value.toLowerCase()))
        return filtered
    }
    
    
    //FILTRO GLOBALE quando i filtri funzionano tutti insieme in maniera simultanea. Seguenza di filtraggio: categoria = data / prezzo = data filtrata per categoria / parola = data filtrata per categoria e prezzo
    
    function globalFilter(){
        let filterCategory =filterByCategory(data);
        let filterPrice = filterByPrice(filterCategory);
        let filterWord = filterByWord(filterPrice);
        showCards(filterWord)
    }
})
