// Basic interactive behavior: mobile menu, smooth scroll, reservation form handling
document.addEventListener('DOMContentLoaded', () => {

  // set current year in footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  navToggle && navToggle.addEventListener('click', () => {
    navList.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', navList.classList.contains('show'));
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
        // close mobile nav if open
        if(navList.classList.contains('show')) navList.classList.remove('show');
      }
    });
  });

  // Reservation form handling (client-side only)
  const form = document.getElementById('reserveForm');
  const msg = document.getElementById('reserveMessage');

  form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = '';
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const date = form.date.value;
    const time = form.time.value;
    const people = form.people.value;

    // basic validation
    if (!name || !phone || phone.length < 10 || !date || !time || !people) {
      msg.style.color = '#ffb3b3';
      msg.textContent = 'Please fill all fields correctly.';
      return;
    }

    // simple future-date check
    const selected = new Date(date + 'T' + time);
    const now = new Date();
    if (selected < now) {
      msg.style.color = '#ffb3b3';
      msg.textContent = 'Please choose a future date and time.';
      return;
    }

    // success — show confirmation (in real app you'd send to server)
    msg.style.color = '#c7f6d9';
    msg.textContent = `Thanks ${name}! Your table for ${people} on ${date} at ${time} is requested. We'll call ${phone} to confirm.`;

    // optional: clear form
    form.reset();
    setTimeout(()=> msg.textContent = '', 8000);
  });

});
document.addEventListener("DOMContentLoaded", () => {

  /* ---------------- REVIEWS DATA ---------------- */
  const reviews = [
    {
      img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=300&q=60",
      name: "Aarav Sharma",
      text: "Amazing ambience and the best coffee in town!",
      stars: "★★★★★"
    },
    {
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=60",
      name: "Rohan Malhotra",
      text: "Their cheesecake is a must try!",
      stars: "★★★★★"
    },
    {
      img: "https://images.unsplash.com/photo-1529626455594-9eab3c0f9acb?auto=format&fit=crop&w=300&q=60",
      name: "Shreya Verma",
      text: "Perfect place to chill and work!",
      stars: "★★★★★"
    }
  ];

  let current = 0;

  const img = document.getElementById("reviewImg");
  const nameEl = document.getElementById("reviewName");
  const textEl = document.getElementById("reviewText");
  const starsEl = document.getElementById("reviewStars");

  function loadReview(i){
    const r = reviews[i];
    img.src = r.img;
    nameEl.textContent = r.name;
    textEl.textContent = r.text;
    starsEl.textContent = r.stars;
  }
  loadReview(current);

  /* --------------- SLIDER BUTTONS ---------------- */
  document.getElementById("prevReview").onclick = () => {
    current = (current - 1 + reviews.length) % reviews.length;
    loadReview(current);
  };
  document.getElementById("nextReview").onclick = () => {
    current = (current + 1) % reviews.length;
    loadReview(current);
  };

  /* --------------- AUTO SLIDE ---------------- */
  setInterval(() => {
    current = (current + 1) % reviews.length;
    loadReview(current);
  }, 4000);

  /* --------------- USER SUBMIT REVIEW ---------------- */
  document.getElementById("submitReview").onclick = () => {
    const n = userName.value.trim();
    const t = userReview.value.trim();
    const s = userStars.value;

    if(n !== "" && t !== ""){
      reviews.push({
        img: "https://cdn-icons-png.flaticon.com/512/1946/1946429.png",
        name: n,
        text: t,
        stars: "★".repeat(s) + "☆".repeat(5 - s)
      });

      userName.value = "";
      userReview.value = "";

      alert("Review added!");
    }
  };

  /* ----------------- FLOATING STARS ------------------ */
  function createStar(){
    const star = document.createElement("span");
    star.textContent = "★";
    star.style.left = Math.random() * 100 + "%";
    star.style.animationDuration = 3 + Math.random() * 3 + "s";
    document.querySelector(".floating-stars").appendChild(star);

    setTimeout(() => star.remove(), 5000);
  }
  setInterval(createStar, 600);

  /* ----------------- 3D TILT EFFECT ------------------ */
  const tiltCard = document.querySelector(".tilt");
  tiltCard.addEventListener("mousemove", (e) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top - rect.height/2;
    tiltCard.style.transform = `rotateY(${x/25}deg) rotateX(${-y/25}deg)`;
  });
  tiltCard.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "rotateY(0) rotateX(0)";
  });

  /* ---------------- DARK-LIGHT MODE ------------------ */
  const toggle = document.getElementById("themeToggle");
  toggle.onclick = () => {
    document.body.classList.toggle("light-mode");
    toggle.textContent = document.body.classList.contains("light-mode") ? "☀️" : "🌙";
  };

});
