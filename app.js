var icon = document.querySelector(".hamburger");
var Links = document.querySelector(".Links");

icon.addEventListener('click', ()=>{
    Links.classList.toggle("show");
    console.log(Links);
})

