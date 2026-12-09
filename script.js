
// Smooth navigation and active link feedback

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.nav-links a').forEach(item => {
            item.style.color = '';
        });

        link.style.color = '#00d9ff';
    });
});

console.log("Kalpana's ECE Portfolio Loaded Successfully!");
