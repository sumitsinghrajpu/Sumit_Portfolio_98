// smooth scroll

document.querySelectorAll("nav a").forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault()

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
})

})

})


// navbar glow when scrolling

window.addEventListener("scroll", function(){

let nav = document.querySelector("nav")

if(window.scrollY > 50){

nav.style.boxShadow="0 0 20px #00f2ff"

}else{

nav.style.boxShadow="0 0 5px rgba(0,255,255,0.3)"

}

})


// skill click animation

document.querySelectorAll(".skill").forEach(skill => {

skill.addEventListener("click", ()=>{

skill.style.transform="scale(1.3)"

setTimeout(()=>{
skill.style.transform="scale(1)"
},200)

})

})
