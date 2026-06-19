/* Mobile Menu */

const menuBtn =
document.getElementById("menuBtn");

const navMenu =
document.getElementById("navMenu");

menuBtn.addEventListener("click",()=>{

    navMenu.classList.toggle("active");

});


/* Smooth Scroll */

document.querySelectorAll('a[href^="#"]')
.forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        const target=
        document.querySelector(
        this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});
/* =======================
SCROLL REVEAL ANIMATION
======================= */

const reveals =
document.querySelectorAll(".reveal");


function revealOnScroll(){

    reveals.forEach(item=>{

        const top =
        item.getBoundingClientRect().top;

        const windowHeight =
        window.innerHeight;

        if(top < windowHeight - 80){

            item.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();
/* ======================
MVR DUMMY DATA
====================== */

const mvrData = {

    "Patna": {

        offices: ["Patna Sadar","Danapur"],

        circles: ["Patna","Phulwari"]

    },

    "Supaul": {

        offices: ["Supaul","Birpur"],

        circles: ["Supaul","Pipra"]

    },

    "Madhepura": {

        offices: ["Madhepura"],

        circles: ["Madhepura","Bihariganj"]

    },

    "Saharsa": {

        offices: ["Saharsa"],

        circles: ["Saharsa","Simri Bakhtiyarpur"]

    }

};


/* District Change */

const district =
document.getElementById("district");

const office =
document.getElementById("office");

const circle =
document.getElementById("circle");


if(district){

    district.addEventListener("change",()=>{

        office.innerHTML =
        '<option>कार्यालय चुनें</option>';

        circle.innerHTML =
        '<option>सर्किल चुनें</option>';

        const data =
        mvrData[district.value];

        if(data){

            data.offices.forEach(item=>{

                office.innerHTML +=
                `<option>${item}</option>`;

            });

            data.circles.forEach(item=>{

                circle.innerHTML +=
                `<option>${item}</option>`;

            });

        }

    });

}


/* Search Button */

const mvrSearchBtn =
document.getElementById("mvrSearchBtn");

if(mvrSearchBtn){

    mvrSearchBtn.addEventListener("click",()=>{

        if(
            district.value &&
            office.value &&
            circle.value
        ){

            window.location.href =
            `mvr-result.html?district=${encodeURIComponent(district.value)}&office=${encodeURIComponent(office.value)}&circle=${encodeURIComponent(circle.value)}`;

        }

        else{

            alert(
                "कृपया District, Office और Circle चुनें।"
            );

        }

    });

}
/* FAQ Accordion */

document
.querySelectorAll(".faq-question")
.forEach(item=>{

    item.addEventListener("click",()=>{

        const answer =
        item.nextElementSibling;

        answer.classList.toggle("open");

    });

});
/* =======================
FAQ Accordion
======================= */

document.querySelectorAll(".faq-question")
.forEach(button=>{

    button.addEventListener("click",()=>{

        const answer =
        button.nextElementSibling;

        answer.classList.toggle("open");

    });

});


/* =======================
DARK MODE
======================= */

const themeToggle =
document.getElementById("themeToggle");

if(themeToggle){

    themeToggle.addEventListener("click",()=>{

        document.body.classList.toggle("dark-mode");

        const dark =
        document.body.classList.contains(
            "dark-mode"
        );

        localStorage.setItem(
            "theme",
            dark ? "dark" : "light"
        );

        themeToggle.innerHTML =
            dark ? "☀️" : "🌙";

    });


    const savedTheme =
    localStorage.getItem("theme");

    if(savedTheme==="dark"){

        document.body.classList.add(
            "dark-mode"
        );

        themeToggle.innerHTML="☀️";
    }

}


/* =======================
PWA SERVICE WORKER
======================= */

if("serviceWorker" in navigator){

    window.addEventListener("load",()=>{

        navigator.serviceWorker
        .register("service-worker.js")
        .then(()=>{

            console.log(
                "Service Worker Registered"
            );

        })
        .catch(error=>{

            console.log(error);

        });

    });

}
document.querySelectorAll(".faq-question")
.forEach(button=>{

    button.addEventListener("click",()=>{

        button.classList.toggle("active");

        button.nextElementSibling.classList.toggle("open");

    });

});