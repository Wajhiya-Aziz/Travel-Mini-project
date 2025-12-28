var contacticon = document.querySelector('#contacticon')
var searchicon = document.querySelector('#searchicon')
var closemenu = document.querySelector('#closemenu')
var search = document.querySelector('.search-bar-container')

searchicon.addEventListener("click" , function(){
    search.style.top = "90%"; 
})

closemenu.addEventListener("click" , function(){
    search.style.top = "-100%"; 
})
var typed = new Typed('#element', {
    strings: ['Travel Tourism', 'Explore Your World'],
    typeSpeed: 150,
    loop: true,
  });

  AOS.init({
    offset: 120, 
    delay: 0,
    duration: 450, 
    easing: 'ease',
});





 const menuToggle = document.getElementById("menu-toggle");
  const navbarItems = document.getElementById("navbaritems");

  menuToggle.addEventListener("click", () => {
    navbarItems.classList.toggle("active");
  });


  