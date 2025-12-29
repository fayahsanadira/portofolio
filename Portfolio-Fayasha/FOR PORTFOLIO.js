const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');
const menuIcon = menuToggle.querySelector('i');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Perubahan ikon (bars ke times)
    if (navLinks.classList.contains('active')) {
        menuIcon.classList.replace('fa-bars', 'fa-times');
        document.body.classList.add('menu-open'); // Mengunci scroll body
    } else {
        menuIcon.classList.replace('fa-times', 'fa-bars');
        document.body.classList.remove('menu-open');
    }
});

// Otomatis tutup menu saat link diklik
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuIcon.classList.replace('fa-times', 'fa-bars');
        document.body.classList.remove('menu-open');
    });
});

// MEDIAAA
const mediaItems = document.querySelectorAll(".media-item");

mediaItems.forEach((item) => {
    item.addEventListener("click", () => {
        const title = item.querySelector("img").alt;
        alert(
            "Membuka Media: " +
            title +
            "\n(Anda bisa mengintegrasikan library Lightbox di sini)"
        );
    });
});