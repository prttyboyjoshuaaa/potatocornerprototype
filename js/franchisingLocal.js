document.querySelectorAll('.file-upload').forEach(div => {
    div.addEventListener('click', function () {
        this.querySelector('input[type="file"]').click();
    });

    const input = div.querySelector('input[type="file"]');
    input.addEventListener('change', function () {
        if (this.files.length > 0) {
            const fileNames = Array.from(this.files).map(f => f.name).join(', ');
            div.querySelector('p').textContent = `✓ ${fileNames}`;
            div.style.background = '#e8f5e9';
        }
    });
});
document.getElementById('franchiseForm').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Thank you for your application! We will review your submission and contact you within 1-2 business days.');
    this.reset();

    document.querySelectorAll('.file-upload p').forEach(p => {
        p.textContent = '📁 Click to upload or drag and drop';
    });

    document.querySelectorAll('.file-upload').forEach(div => {
        div.style.background = '';
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
