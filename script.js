const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-menu');

menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.classList.toggle('is-open', isOpen);
    menuButton.setAttribute('aria-expanded', isOpen.toString());
});
