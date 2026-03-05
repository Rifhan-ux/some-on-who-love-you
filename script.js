let t1 = gsap.timeline({ paused: true });
let flap = CSSRulePlugin.getRule(".envelope:before");

t1.to(flap, {
  duration: 0.5,
  cssRule: {
    rotateX: 180,
  },
})
  .set(flap, {
    cssRule: {
      zIndex: 10,
    },
  })
  .to(".letter", {
    translateY: -200,
    duration: 0.9,
    ease: "back.inOut(1.5)",
  })
  .set(".letter", {
    zIndex: 40,
  })
  .to(".flip-container", {
    duration: 0.7,
    ease: "back.out(.4)",
    scale: window.innerWidth < 768 ? 1.2 : 1.5,
    height: window.innerWidth < 768 ? "400px" : "400px",
    translateY: 120,
    onStart: () => {
      document.querySelector(".letter").style.overflow = "visible";
      document.querySelector(".flip-container").style.zIndex = "50";
    },
  });

let t2 = gsap.timeline({ paused: true });
t2.to(".shadow", {
  delay: 1.4,
  width: 450,
  boxShadow: "-75px 150px 10px 5px #80808025",
  ease: "back.out(.2)",
  duration: 0.7,
});

function openCard(e) {
  t1.play();
  t2.play();
  spawnHeartsFromEnvelope();
}

function closeCard(e) {
  document.querySelector(".letter").style.overflow = "hidden";
  t2.reverse();
  t1.reverse();

  // หน่วงเวลา 500 มิลลิวินาที (0.5 วินาที) ก่อนเปลี่ยน z-index
  setTimeout(() => {
    document.querySelector(".flip-container").style.zIndex = "15";
  }, 1000);
}

function spawnHeartsFromEnvelope() {
  const envelope = document.querySelector('.envelope');
  const rect = envelope.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  for (let i = 0; i < 50; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = ["💖", "💕", "❤️", "💓", "💘"][Math.floor(Math.random() * 5)];

    heart.style.left = `${originX}px`;
    heart.style.top = `${originY}px`;

    // กระจายทั่วหน้าจอแบบสุ่ม
    const angle = Math.random() * Math.PI * 2; // 0–360 องศา
    const distance = Math.random() * (window.innerWidth * 2);

    const xOffset = Math.cos(angle) * distance;
    const yOffset = Math.sin(angle) * distance - Math.random() * (window.innerHeight * 0.3 + 100); // ลอยขึ้นเล็กน้อย

    heart.style.setProperty('--x', `${xOffset}px`);
    heart.style.setProperty('--y', `${yOffset}px`);
    heart.style.fontSize = `${Math.random() * 18 + 14}px`;

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3200);
  }
}

function flipCard() {
  const flipper = document.querySelector(".flipper");
  if (flipper) {
    flipper.classList.toggle("flipped");
  }
}


