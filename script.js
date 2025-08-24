const texts = [
    "I am a frontend developer",
    "मैं एक फ्रंट-एंड डेवलपर हूँ",
    "Я фронтенд-разработчик",
    "私はフロントエンド開発者です",
    "Je suis un développeur frontend",
    "Ich bin ein Frontend-Entwickler"
]

let currentIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type(){
    const current = texts[currentIndex];
    const element = document.querySelector(".text");

    if(!isDeleting){
        element.innerHTML = current.substring(0, charIndex);
        charIndex++;
        if(charIndex>current.length){
            isDeleting=true;
            setTimeout(type, 1000);
            return;
        }
    }
    else{
        element.innerHTML=current.substring(0, charIndex);
        charIndex--;
        if(charIndex<0){
            isDeleting=false;
            currentIndex=(currentIndex+ 1) % texts.length;
            charIndex=0;
        }
    }
    const speed = isDeleting ? 50 : 100;
    setTimeout(type, speed);
}
type();