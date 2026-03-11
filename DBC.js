document.addEventListener("DOMContentLoaded", function() {
    const header = document.querySelector('.header');
    const body = document.body;

const lastCrumb = document.querySelector('.breadcrumbs span:last-child');
    if (lastCrumb) {
        lastCrumb.innerText = document.title;
    }

    window.addEventListener('scroll', function() {
        // Если проскроллили больше 60px - захлопываем
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
            body.classList.add('scrolled-body');
        } 
        // Если вернулись почти в самый верх (меньше 10px) - открываем
        else if (window.scrollY < 10) {
            header.classList.remove('scrolled');
            body.classList.remove('scrolled-body');
        }
    });
});