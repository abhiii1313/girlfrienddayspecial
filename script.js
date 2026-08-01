// ===============================
// ELEMENTS
// ===============================

const gift = document.querySelector(".gift");
const lid = document.querySelector(".lid");

const giftScreen = document.getElementById("giftScreen");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("music");

const typewriter = document.getElementById("typewriter");

const heartsContainer = document.querySelector(".hearts");
const starsContainer = document.querySelector(".stars");

const slideImage = document.getElementById("slideImage");

const surpriseBtn = document.getElementById("surpriseBtn");

// 👇 NEW
const heroPhoto = document.getElementById("heroPhoto");


// ===============================
// TYPEWRITER
// ===============================

const message = `Happy Girlfriend Day ❤️

You are my sunshine,
my happiness,
my favorite person,
and my forever love.

I Love You So Much ❤️`;

let index = 0;

function typeEffect(){

    if(index < message.length){

        typewriter.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeEffect,70);

    }

}


// ===============================
// STARS
// ===============================

function createStars(){

    for(let i=0;i<180;i++){

        const star=document.createElement("div");

        star.className="star";

        star.style.left=Math.random()*100+"%";

        star.style.top=Math.random()*100+"%";

        star.style.animationDelay=Math.random()*3+"s";

        star.style.opacity=Math.random();

        starsContainer.appendChild(star);

    }

}

createStars();


// ===============================
// HEARTS
// ===============================

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"%";

    heart.style.fontSize=(18+Math.random()*24)+"px";

    heart.style.animationDuration=(5+Math.random()*4)+"s";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,350);


// ===============================
// PHOTO SLIDESHOW
// ===============================

const photos=[

"images/photo1.jpg",
"images/photo2.jpg",
"images/photo3.jpg",
"images/photo4.jpg"

];

let photoIndex=0;

function nextPhoto(){

    photoIndex++;

    if(photoIndex>=photos.length){

        photoIndex=0;

    }

    slideImage.style.opacity=0;

    setTimeout(()=>{

        slideImage.src=photos[photoIndex];

        slideImage.style.opacity=1;

    },300);

}

setInterval(nextPhoto,3000);
// ===============================
// GIFT OPEN + HERO PHOTO
// ===============================

gift.addEventListener("click",()=>{

    // Open Gift Lid
    lid.style.transform="rotate(-130deg)";

    // Play Music
    music.play();

    // Fade Gift Screen
    setTimeout(()=>{

        giftScreen.style.opacity="0";

    },900);

    // Hide Gift Screen
    setTimeout(()=>{

        giftScreen.style.display="none";

        // Show Hero Photo
        heroPhoto.style.display="flex";

    },1500);

    // Hero Photo 3 Seconds
    setTimeout(()=>{

        heroPhoto.style.opacity="0";

    },4200);

    // Open Website
    setTimeout(()=>{

        heroPhoto.style.display="none";

        heroPhoto.style.opacity="1";

        mainContent.style.display="block";

        document.body.style.overflowY="auto";

        typewriter.innerHTML="";

        index=0;

        typeEffect();

    },5000);

});
// ===============================
// ROSES
// ===============================

function createRose(){

    const rose=document.createElement("div");

    rose.className="rose";

    rose.innerHTML="🌹";

    rose.style.left=Math.random()*100+"%";

    rose.style.fontSize=(25+Math.random()*30)+"px";

    rose.style.animationDuration=(6+Math.random()*4)+"s";

    document.body.appendChild(rose);

    setTimeout(()=>{

        rose.remove();

    },10000);

}

setInterval(createRose,900);


// ===============================
// MOUSE SPARKLES
// ===============================

document.addEventListener("mousemove",(e)=>{

    const spark=document.createElement("div");

    spark.className="spark";

    spark.style.left=e.clientX+"px";

    spark.style.top=e.clientY+"px";

    document.body.appendChild(spark);

    setTimeout(()=>{

        spark.remove();

    },1200);

});


// ===============================
// SURPRISE BUTTON
// ===============================

surpriseBtn.addEventListener("click",()=>{

    const bigHeart=document.createElement("div");

    bigHeart.className="bigHeart";

    bigHeart.innerHTML="❤️";

    document.body.appendChild(bigHeart);

    // Lots of Hearts
    for(let i=0;i<300;i++){

        setTimeout(()=>{

            createHeart();

        },i*20);

    }

    // Lots of Roses
    for(let i=0;i<100;i++){

        setTimeout(()=>{

            createRose();

        },i*60);

    }

    // Spark Explosion
    for(let i=0;i<200;i++){

        const spark=document.createElement("div");

        spark.className="spark";

        spark.style.left=(window.innerWidth/2)+"px";

        spark.style.top=(window.innerHeight/2)+"px";

        spark.style.transform=
        `translate(${(Math.random()-0.5)*900}px,
        ${(Math.random()-0.5)*900}px)`;

        spark.style.animationDuration=
        (0.5+Math.random())+"s";

        document.body.appendChild(spark);

        setTimeout(()=>{

            spark.remove();

        },1800);

    }

    // Final Message
    setTimeout(()=>{

        alert(`❤️ Happy Girlfriend Day ❤️

You are the most beautiful part
of my life.

Thank You For Everything.

I Love You Forever ❤️🌹`);

    },1800);

});