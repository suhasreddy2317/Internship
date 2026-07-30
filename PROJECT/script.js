// FOOTER YEAR UPDATION
const footerYear = document.querySelector(".footer-year");
if(footerYear){
    footerYear.textContent = new Date().getFullYear();
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click",()=>{
    navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded");
    navLinks.classList.contains("open");
})

// THEME TOGGLE 
const themebtn = document.querySelector(".theme-toggle");
if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light-theme");
    themebtn.textContent = "☀️";
}else{
    themebtn.textContent = "🌕";
}
themebtn.addEventListener("click", ()=>{
    document.body.classList.toggle("light-theme");
    if(document.body.classList.contains("light-theme")){
        themebtn.textContent = "☀️";
    }else{
        themebtn.textContent = "🌕";
        localStorage.setItem("theme", "dark")
    }
});