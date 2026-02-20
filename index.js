// ---------------- Birthstone Guide ----------------
function showBirthstone() {
  const input = document.getElementById("birthday").value;
  if (!input) {
    alert("Please enter your birthday!");
    return;
  }
  const date = new Date(input);
  const month = date.getMonth() + 1;

  const birthstones = {
    1: { name: "Garnet", desc: "Energetic and protective", css: "birthstone-garnet" },
    2: { name: "Amethyst", desc: "Creative and spiritual", css: "birthstone-amethyst" },
    3: { name: "Sapphire", desc: "Calm and courageous", css: "birthstone-sapphire" },
    4: { name: "Diamond", desc: "Strong and pure", css: "birthstone-diamond" },
    5: { name: "Emerald", desc: "Loving and wise", css: "birthstone-emerald" },
    6: { name: "Ruby", desc: "Passionate and bold", css: "birthstone-ruby" },
    7: { name: "Ruby", desc: "Passionate and bold", css: "birthstone-ruby" },
    8: { name: "Peridot", desc: "Joyful and vibrant", css: "birthstone-peridot" },
    9: { name: "Sapphire", desc: "Loyal and wise", css: "birthstone-sapphire" },
    10: { name: "Opal", desc: "Playful and mystical", css: "birthstone-opal" },
    11: { name: "Topaz", desc: "Confident and warm", css: "birthstone-topaz" },
    12: { name: "Turquoise", desc: "Adventurous and lucky", css: "birthstone-turquoise" }
  };

  const resultDiv = document.getElementById("birthstoneResult");
  resultDiv.className = ""; // reset previous glow
  const stone = birthstones[month];
  resultDiv.innerText = `Your birthstone: ${stone.name} — ${stone.desc}`;
  resultDiv.classList.add(stone.css);
}

// ---------------- Carousel ----------------
const items = document.querySelectorAll('.carousel-item');
const dotsContainer = document.querySelector('.carousel-dots');
let currentIndex = 0;

// Create dots dynamically
items.forEach((_, i) => {
  const dot = document.createElement('span');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => {
    const direction = i > currentIndex ? 'next' : 'prev';
    currentIndex = i;
    showItem(currentIndex, direction);
  });
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll('span');

function showItem(index, direction = 'next') {
  items.forEach((item, i) => {
    item.classList.remove('active', 'slide-next', 'slide-prev');
    if (i === index) {
      item.classList.add('active');
      item.classList.add(direction === 'next' ? 'slide-next' : 'slide-prev');
    }
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

document.querySelector('.carousel-btn.prev').addEventListener('click', () => {
  const newIndex = (currentIndex - 1 + items.length) % items.length;
  showItem(newIndex, 'prev');
  currentIndex = newIndex;
});

document.querySelector('.carousel-btn.next').addEventListener('click', () => {
  const newIndex = (currentIndex + 1) % items.length;
  showItem(newIndex, 'next');
  currentIndex = newIndex;
});

// Initialize
showItem(currentIndex);

// error till here
window.onload = function() {
  // now the DOM is ready
  const form = document.getElementById("quizForm");

  // attach the function to the button instead of inline onclick
  const button = form.querySelector("button");
  button.addEventListener("click", calculateGem);
};

function calculateGem() {
  const form = document.getElementById("quizForm");
  if (!form) {
    console.error("Quiz form not found!");
    return;
  }

  const inputs = form.querySelectorAll("input[type=radio]:checked");
  const answers = [];

  inputs.forEach(input => answers.push(input.value));

  if (answers.length < 5) {
    alert("Please answer all questions!");
    return;
  }

  // Count frequency
  const counts = {};
  answers.forEach(gem => {
    counts[gem] = (counts[gem] || 0) + 1;
  });

  // Find highest
  let resultGem = null;
  let maxCount = 0;
  for (const gem in counts) {
    if (counts[gem] > maxCount) {
      maxCount = counts[gem];
      resultGem = gem;
    }
  }

  const gemDescriptions = {
    ruby: "Ruby — Passionate and bold!",
    emerald: "Emerald — Calm and wise!",
    diamond: "Diamond — Strong and pure!",
    sapphire: "Sapphire — Loyal and thoughtful!",
    topaz: "Topaz — Confident and warm!",
    amethyst: "Amethyst — Creative and spiritual!",
    opal: "Opal — Playful and mystical!",
    turquoise: "Turquoise — Adventurous and lucky!",
    garnet: "Garnet — Energetic and protective!"
  };

  const resultDiv = document.getElementById("quizResult");
  resultDiv.innerText = gemDescriptions[resultGem];
}