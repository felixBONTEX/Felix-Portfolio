const heroTitle = document.querySelector('#hero-title');

if (heroTitle){ 
    const text = heroTitle.textContent;
    const hoverText = 'Welcome to Sir-Felix Portfolio';

    heroTitle.addEventListener('mouseover', () =>  {
        heroTitle.textContent = hoverText;
        heroTitle.style.color = 'brown';
    });

    heroTitle.addEventListener('mouseout', () =>  {
        heroTitle.textContent = text;
        heroTitle.style.color = 'brown';
    });
}

const contactForm = document.querySelector('form');

if (contactForm){ 
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = contactForm.querySelector('#name');
        const email = contactForm.querySelector('#email');
        const message = contactForm.querySelector('#message');
        const submitButton =contactForm.querySelector('button[type="submit"]');

            if (!name.value.trim() || !email.value.trim() || !message.value.trim()){
              alert('please complete every field before sending your message.');
              return;
            }

            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';

            window.setTimeout( () => {
                contactForm.reset();
                submitButton.disabled = false;
                submitButton.textContent = 'Send Message';

                const successMessage = document.createElement('p');
                successMessage.textContent = 'Thanks for contacting us your message is sent.';
                successMessage.style.marginTop = '1rem';
                successMessage.style.fontWeight = '700';
                contactForm.appendChild(successMessage);

                window.setTimeout( () => {
                    successMessage.remove();
                }, 5000);
                 },800)

                });

            }




 

    