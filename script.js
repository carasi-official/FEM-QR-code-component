let accordionHeader = document.querySelector('.accordion-header');
let accordionContent = document.querySelector('.accordion-content');
let arrow = document.querySelector('#arrow');


accordionHeader.addEventListener('click', e => {
    if (accordionContent.style.display === 'block'){
        arrow.classList.remove('rotated');
        accordionContent.style.display = 'none';
    }else{
        arrow.classList.add('rotated');
        accordionContent.style.display = 'block';
    }

})