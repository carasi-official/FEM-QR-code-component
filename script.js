let accordionHeader = document.querySelector('.accordion-header');
let accordionContent = document.querySelector('.accordion-content');
let arrow = document.querySelector('#arrow');


accordionHeader.addEventListener('click', e => {
    if (accordionContent.style.visibility === 'visible'){
        arrow.classList.remove('rotated');
        accordionContent.style.visibility = 'hidden';
    }else{
        arrow.classList.add('rotated');
        accordionContent.style.visibility = 'visible';
    }

})