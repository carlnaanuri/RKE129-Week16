window.onload = () => {
    fetch('person.json')
        .then(response => response.json())
        .then(data => {

            const updateField = (className, value) => {
                document.querySelectorAll('.' + className).forEach(el => {
                    el.textContent = value;
                });
            };

            updateField('fName', data.fName);
            updateField('lName', data.lName);
            updateField('birth', data.birth);
            updateField('mobile', data.mobile);
            updateField('email', data.email);
            updateField('location', data.location);

            const fillList = (selector, skills) => {
                document.querySelectorAll(selector).forEach(list => {
                    list.innerHTML = "";
                    skills.forEach(skill => {
                        let li = document.createElement('li');
                        li.textContent = skill;
                        list.appendChild(li);
                    });
                });
            };

            fillList('.technical-skills', data.technicalSkills);
            fillList('.soft-skills', data.softSkills);
        })
        .catch(err => console.error("Andmete laadimise viga:", err));

    const images = ['dude.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'];
    const profileImages = document.querySelectorAll('.profile-img');
    let i = 1;

    profileImages.forEach(img => {
        img.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            profileImages.forEach(p => p.style.opacity = '0');
            setTimeout(() => {
                if (i >= images.length) i = 0;
                const newSrc = 'images/' + images[i];
                profileImages.forEach(p => {
                    p.src = newSrc;
                    p.onload = () => p.style.opacity = '1';
                });
                i++;
            }, 200);
        });
    });
};