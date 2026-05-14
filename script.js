const bars = document.querySelector('.bars');
const navMenu = document.querySelector('.nav-menu');

//Mobile Menu
bars.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    

    const icon = menu.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = bars.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});