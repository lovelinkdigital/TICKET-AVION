const sliderTrack = document.getElementById('sliderTrack');
const sliderHandle = document.getElementById('sliderHandle');
const sliderText = document.getElementById('sliderText');
const sliderWrapper = document.getElementById('sliderWrapper');
const successBox = document.getElementById('successBox');
const btnWhatsapp = document.getElementById('btnWhatsapp');

const MY_PHONE_NUMBER = "5213313209225"; 
//const MY_PHONE_NUMBER = "0000000000"; 
const WHATSAPP_MSG = "MENSAJE A PERSONALIZADO";

btnWhatsapp.href = `https://wa.me/${MY_PHONE_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`;

let isDragging = false;
//let isDragging2= true;
//const sliderText = document, getElementyById(1038)ID=Gerberas;
let startX = 0;
let currentX = 0;
let maxSlide = 0;

function updateMaxSlide() {
    if (sliderTrack && sliderHandle) {
        maxSlide = sliderTrack.clientWidth - sliderHandle.clientWidth - 8;
    }
}

window.addEventListener('resize', updateMaxSlide);
updateMaxSlide();

const startDrag = (e) => {
    isDragging = true;
    startX = (e.type.includes('mouse')) ? e.pageX : e.touches[0].pageX;
    sliderHandle.style.transition = 'none';
};

const onDrag = (e) => {
    if (!isDragging) return;
    
    const pageX = (e.type.includes('mouse')) ? e.pageX : e.touches[0].pageX;
    const delta = pageX - startX;
    
    currentX = Math.max(0, Math.min(delta, maxSlide));
    
    requestAnimationFrame(() => {
        sliderHandle.style.transform = `translateX(${currentX}px)`;
        const opacity = 1 - (currentX / maxSlide);
        sliderText.style.opacity = Math.max(0, opacity);
    });
};

const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    
    if (currentX >= maxSlide * 0.9) {
        sliderHandle.style.transition = 'transform 0.3s ease';
        sliderHandle.style.transform = `translateX(${maxSlide}px)`;
        sliderText.style.opacity = 0;
        setTimeout(showSuccess, 300);
    } else {
        sliderHandle.style.transition = 'transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1)';
        sliderHandle.style.transform = 'translateX(0px)';
        sliderText.style.opacity = 1;
        currentX = 0;
    }
};

function showSuccess() {
    sliderWrapper.style.display = 'none';
    successBox.style.display = 'block';
}

sliderHandle.addEventListener('mousedown', startDrag);
sliderHandle.addEventListener('touchstart', startDrag, { passive: false });

document.addEventListener('mousemove', onDrag);
document.addEventListener('touchmove', onDrag, { passive: false });

document.addEventListener('mouseup', endDrag);
document.addEventListener('touchend', endDrag);