window.onload = () => {
    const images = ['dude.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'];
    
    // Vali KÕIK pildid (nii desktopi kui mobiili omad)
    const allProfileImages = document.querySelectorAll('.cv-photo-static, .profile-img');
    let i = 1;

    allProfileImages.forEach(img => {
        img.addEventListener('click', () => {
            // Muudame kõik pildid korraga läbipaistvaks, et vahetus oleks sujuv
            allProfileImages.forEach(p => p.style.opacity = '0');

            setTimeout(() => {
                if (i >= images.length) i = 0;
                const newSrc = '/images/' + images[i];

                // Uuendame pildi allikat kõigil pildielementidel
                allProfileImages.forEach(p => {
                    p.src = newSrc;
                    p.onload = () => p.style.opacity = '1';
                });
                i++;
            }, 200);
        });
    });
};