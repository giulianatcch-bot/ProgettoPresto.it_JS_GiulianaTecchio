//quando scrolli in basso la navbar e i suoi elementi cambiano
let navbar = document.querySelector('#navbar');
let links = document.querySelectorAll('.nav-link');
let logo = document.querySelector('.logo');
let brandTitle = document.querySelector('.navbar-brand h1');
console.dir(logo);

window.addEventListener('scroll',()=> {
    
    if ( window.scrollY > 0 )  {
        navbar.classList.remove('bg-s');
        navbar.classList.add('bg-black');
        
        brandTitle.classList.remove('text-p');
        brandTitle.classList.add('text-a');
        
        logo.src = 'logo1.png';
        
        
        
        links.forEach(link => {
            link.classList.remove('text-p');
            link.classList.add('text-a');
            
        });
        
    } else {
        navbar.classList.remove('text-a');
        navbar.classList.add('text-p');
        navbar.classList.remove('bg-black');
        navbar.classList.add('bg-s');
        
        
        brandTitle.classList.remove('text-a');
        brandTitle.classList.add('text-p');
        
        logo.src = 'logo.png';
        
        links.forEach(link => {
            link.classList.remove('text-s');
            link.classList.add('text-p');
        });
    }
});


//Chiamate asincrone per movimentare la sezione numeri
let productsCounter = document.querySelector('#productsCounter')
let vendorsCounter = document.querySelector('#vendorsCounter')
let usersCounter = document.querySelector('#usersCounter')

function createInterval(finalNumber, element, speed){
    let counter = 0
    
    let interval = setInterval(() => {
        if(counter < finalNumber){
            counter++
            element.innerHTML = counter
        } else {
            clearInterval(interval)
        }
    }, speed);
}

let isEntered = false
createInterval(500, productsCounter, 20)
createInterval(200, vendorsCounter, 30)
createInterval(700, usersCounter, 10)

//come intercettare un elemento quando ci troviamo in quel punto della schermata INTERSECTION OBSERVER(asincrono)

let observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if(entry.isIntersecting == true && isEntered == false){
            createInterval(500, productsCounter, 20)
            createInterval(300, vendorsCounter, 30)
            createInterval(700, usersCounter, 10)
            isEntered = true
        } else {
            setTimeout(() => {
                isEntered = false 
            }, 10000);  
        }
    })
})

observer.observe(productsCounter)

//AOS