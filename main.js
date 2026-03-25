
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