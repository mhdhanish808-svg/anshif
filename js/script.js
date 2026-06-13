document.addEventListener('DOMContentLoaded', () => {
    // --- Loader ---
    const loader = document.querySelector('.loader-wrapper');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1500);

    // --- Reveal Elements on Scroll ---
    const reveals = document.querySelectorAll('.reveal');

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger initially

    // --- Countdown Timer ---
    // Set target date to October 24, 2026
    const countDownDate = new Date("Oct 24, 2026 18:00:00").getTime();

    const timerInterval = setInterval(function() {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

        // If countdown is over
        if (distance < 0) {
            clearInterval(timerInterval);
            document.getElementById("countdown").innerHTML = "<h3>It's time to celebrate!</h3>";
        }
    }, 1000);

    // --- RSVP Form Submission ---
    const rsvpForm = document.getElementById('rsvpForm');
    const formMessage = document.getElementById('form-message');

    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = rsvpForm.querySelector('button');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'Sending...';
        submitBtn.disabled = true;

        const name = document.getElementById('name').value;
        const attendanceValue = document.getElementById('attendance').value;
        const guests = document.getElementById('guests').value;

        let attendance = "";
        if (attendanceValue === "yes") {
            attendance = "joyfully accept";
        } else if (attendanceValue === "no") {
            attendance = "regretfully decline";
        }

        const formData = new FormData();
        formData.append('entry.1677062363', name);
        formData.append('entry.1393439586', attendance);
        if (guests) {
            formData.append('entry.265197651', guests);
        }

        fetch('https://docs.google.com/forms/u/0/d/e/1FAIpQLSemIdpl3ScNFCg2CR3-ZvvKylP2nLEScwZkfhe6cEcxVNFUpQ/formResponse', {
            method: 'POST',
            body: formData,
            mode: 'no-cors'
        })
        .then(() => {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
            
            formMessage.innerText = "Thank you! Your RSVP has been received.";
            formMessage.style.color = "#2e7d32";
            formMessage.classList.add('success');
            rsvpForm.reset();
            
            setTimeout(() => {
                formMessage.classList.remove('success');
                formMessage.innerText = "";
            }, 5000);
        })
        .catch(error => {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
            
            formMessage.innerText = "Error sending RSVP. Please try again later.";
            formMessage.style.color = "red";
            formMessage.classList.add('success'); // So it becomes block
        });
    });
});
