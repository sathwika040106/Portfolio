/* ==========================================
        TYPING ANIMATION
========================================== */

const words = [

    "Software Engineer",

    "Java Developer",

    "AI Enthusiast",

    "Full Stack Developer",

    "Python Programmer"

];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let currentLetters = "";
let isDeleting = false;

function type() {

    currentWord = words[wordIndex];

    if (!isDeleting) {

        currentLetters = currentWord.substring(0, letterIndex + 1);

        letterIndex++;

    } else {

        currentLetters = currentWord.substring(0, letterIndex - 1);

        letterIndex--;

    }

    document.getElementById("typing").textContent = currentLetters;

    if (!isDeleting && letterIndex === currentWord.length) {

        isDeleting = true;

        setTimeout(type, 1500);

        return;

    }

    if (isDeleting && letterIndex === 0) {

        isDeleting = false;

        wordIndex++;

        if (wordIndex === words.length)

            wordIndex = 0;

    }

    setTimeout(type, isDeleting ? 60 : 120);

}

type();


/* ==========================================
        SMOOTH NAVIGATION
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});


/* ==========================================
        NAVBAR ACTIVE LINK
========================================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", ()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") == "#" + current){

            link.classList.add("active");

        }

    });

});


/* ==========================================
        NAVBAR SHADOW
========================================== */

window.addEventListener("scroll",()=>{

    const header = document.querySelector("header");

    if(window.scrollY > 60){

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.4)";

    }

    else{

        header.style.boxShadow = "none";

    }

});


/* ==========================================
        SCROLL REVEAL
========================================== */

const revealElements = document.querySelectorAll(

".card,.skill-card,.project-card,.timeline-box,.certificate-card,.contact-form,.contact-info"

);

function reveal(){

    const windowHeight = window.innerHeight;

    revealElements.forEach(element=>{

        const top = element.getBoundingClientRect().top;

        if(top < windowHeight - 120){

            element.style.opacity = "1";

            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(el=>{

    el.style.opacity = "0";

    el.style.transform = "translateY(40px)";

    el.style.transition = "all .8s ease";

});

window.addEventListener("scroll",reveal);

reveal();


/* ==========================================
        CONTACT FORM
========================================== */

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("✅ Thank you for contacting me!\n\nI'll get back to you soon.");

    form.reset();

});

}


/* ==========================================
        SCROLL TO TOP BUTTON
========================================== */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.right = "25px";
topBtn.style.bottom = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.cursor = "pointer";
topBtn.style.background = "#2563eb";
topBtn.style.color = "white";
topBtn.style.fontSize = "22px";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 10px 20px rgba(0,0,0,.3)";
topBtn.style.zIndex = "999";

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/* ==========================================
        CONSOLE MESSAGE
========================================== */

console.log("🚀 Portfolio Loaded Successfully");

console.log("Developed by Sathwika");