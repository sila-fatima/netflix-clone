
const prev = document.getElementById("prev");
const next = document.getElementById("next");
let slider = document.getElementById("cardslider");
let movingspace = slider.clientWidth;

next.addEventListener('click', () => {
    slider.scrollBy({ left: movingspace, top: 0, behavior: 'smooth' });
  
    prev.style.transform = "translateX(0)";
    prev.style.opacity = "1";
    next.style.transform = "translateX(100px)";
    next.style.opacity = "0";
  
});

prev.addEventListener('click', () => {
    slider.scrollBy({ left: -movingspace, top: 0, behavior: 'smooth' });
    
    prev.style.transform = "translateX(-100px)";
    prev.style.opacity = "0";
    next.style.transform = "translateX(0)";
    next.style.opacity = "1";
});
let startbtn=document.getElementsByClassName('btn2')[0];
let selectfrombtn= document.querySelectorAll('input')[0];
startbtn.addEventListener('click',(event)=>{event.preventDefault()
    if (selectfrombtn.value.trim()==="") {
        selectfrombtn.focus();

    }
})
let onemorebtn=document.getElementById('onemorebtn');
let onemorebox=document.getElementById('onemorebox');
onemorebtn.addEventListener('click',(event)=>{event.preventDefault()
    if (onemorebox.value.trim()==="") {
        onemorebox.focus();

    }
})
  let popupbox = document.getElementById('cookie-popup-container');


function popup() {
    popupbox.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // disable background scroll
}

// Listen for a message from the iframe
window.addEventListener('message', (event) => {
    // optionally check event.origin if cookie.html is on another domain
    if (event.data === 'close-popup') {
        popupbox.style.display = 'none';
        document.body.style.overflow = ''; // enable scroll again
    }
});
window.addEventListener('message', (event) => {
    // optionally check event.origin if cookie.html is on another domain
    if (event.data === 'save-popup') {
        popupbox.style.display = 'none';
        document.body.style.overflow = ''; // enable scroll again
    }
})


