document.addEventListener('DOMContentLoaded', function() {
    const burger = document.getElementById('burgerToggle');
    const nav = document.getElementById('mainNav');

    if (burger && nav) {
        burger.addEventListener('click', function() {
            burger.classList.toggle('active');
            nav.classList.toggle('active');
            // Prevent scrolling when mobile menu is open
            if (nav.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }
});