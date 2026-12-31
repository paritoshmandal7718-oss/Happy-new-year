
const PASSWORD = "01012027";

const chapters = [
  {
    label: "A NEW BEGINNING",
    title: "একটা নতুন শুরু...",
    message: "জানো Mekhla, নতুন বছর শুরু হলে সবাই কত কিছু ভাবে। আমিও অনেক কিছু ভাবি। তবে আজ তোমাকে খুব বেশি কিছু বলতে চাই না। শুধু চাই, 2027 তোমার জীবনে অনেক সুন্দর মুহূর্ত নিয়ে আসুক। তুমি ভালো থেকো, হাসিখুশি থেকো। Happy New Year! ❤️"
  },
  {
    label: "JUST A SMALL THOUGHT",
    title: "তোমার জন্য একটু কিছু...",
    message: "এই website-টা বানানোর সময় বারবার ভাবছিলাম, তুমি যখন এটা খুলবে তখন তোমার reaction কেমন হবে! হয়তো হাসবে, হয়তো একটু অবাক হবে। জানি না। তবে একটা কথা, এটা শুধু একটা website নয়, তোমার জন্য আমার নিজের মতো করে বানানো ছোট্ট একটা gift."
  },
  {
    label: "YOUR SMILE",
    title: "তোমার হাসিটা থাকুক...",
    message: "তোমার মুখের হাসিটা যেন কোনো কারণে হারিয়ে না যায়। আর কোনো দিন মন খারাপ থাকলে নিজেকে একটু সময় দিও। সবকিছু সবসময় perfect হবে না, কিন্তু তার মানে এই নয় যে ভালো দিন আসবে না। Keep smiling, Mekhla. ❤️"
  },
  {
    label: "A LITTLE PRAYER",
    title: "একটা ছোট্ট প্রার্থনা...",
    message: "প্রতিদিন হয়তো তোমার জন্য কিছু না কিছু ভালো চাই। 2027-এও সেটাই চাইব। তুমি যেখানেই থাকো, ভালো থেকো। তোমার প্রতিটা দিন যেন সুন্দর কাটে। আর যেসব চিন্তা তোমাকে বিরক্ত করে, সেগুলো যেন আস্তে আস্তে কমে যায়।"
  },
  {
    label: "YOUR FAMILY",
    title: "তোমার পরিবারও আমার wishes-এ আছে...",
    message: "শুধু তুমি নয়, তোমার family-র প্রত্যেকটা মানুষ ভালো থাকুক। সবাই সুস্থ থাকুক, হাসিখুশি থাকুক। বাড়িতে যেন সবসময় শান্তি থাকে। তোমাদের সবার জন্য রইল অনেক ভালোবাসা আর New Year wishes. ❤️"
  },
  {
    label: "GOOD HEALTH",
    title: "সবাই সুস্থ থেকো...",
    message: "নতুন বছরে তোমার আর তোমার পরিবারের সবার সুস্বাস্থ্য কামনা করি। কাজের ব্যস্ততা, পড়াশোনা, হাজার রকম চিন্তার মাঝেও নিজের যত্ন নিতে ভুলে যেও না। Health comes first. ঈশ্বর তোমাদের সবাইকে ভালো রাখুন। 🙏"
  },
  {
    label: "YOUR DREAMS",
    title: "তোমার স্বপ্নগুলো পূরণ হোক...",
    message: "তোমার মনে যত স্বপ্ন আছে, সেগুলো একদিন সত্যি হোক। যেগুলোর জন্য এত চেষ্টা করছো, সেগুলোর ফল যেন পাও। মাঝপথে কখনও কঠিন লাগলে হাল ছেড়ো না। তোমার নিজের ওপর বিশ্বাস রেখো।"
  },
  {
    label: "TAKE A BREAK",
    title: "নিজের জন্যও সময় রেখো...",
    message: "সবসময় সবকিছু সামলাতে হবে এমন কোনো কথা নেই। কখনও ক্লান্ত লাগলে একটু rest নিও। নিজের পছন্দের কাজ করো, গান শোনো, একটু নিজের মতো থাকো। তুমি ভালো থাকলে তোমার চারপাশটাও ভালো লাগে।"
  },
  {
    label: "LITTLE HAPPINESS",
    title: "ছোট ছোট আনন্দ...",
    message: "বড় কিছু পাওয়ার অপেক্ষায় ছোট ছোট happiness-গুলো miss করে যেও না। পছন্দের খাবার, favourite গান, family-র সঙ্গে গল্প, হঠাৎ কোনো সুন্দর মুহূর্ত — এগুলোও অনেক দামি। Hope 2027 brings you lots of little happiness."
  },
  {
    label: "THANK YOU",
    title: "কিছু কথা বলা হয়নি...",
    message: "কিছু কথা মুখে বলা হয় না, তাই আজ লিখে রাখলাম। তোমার সঙ্গে কাটানো ছোট ছোট মুহূর্তগুলো, তোমার কথা, তোমার হাসি — অনেক কিছুই মনে থাকে। সবকিছুর জন্য একটা simple thank you. ❤️"
  },
  {
    label: "OLD MEMORIES",
    title: "পুরনো স্মৃতিগুলো...",
    message: "পুরনো বছরের ভালো স্মৃতিগুলো মনে রেখো। যেগুলো ভালো লাগেনি, সেগুলো নিয়ে নিজেকে বেশি কষ্ট দিও না। সেখান থেকেও কিছু শেখা যায়। এবার নতুন বছর, নতুন কিছু স্মৃতি তৈরি হোক।"
  },
  {
    label: "BE HAPPY",
    title: "শুধু ভালো থাকার চেষ্টা করো...",
    message: "আমি চাই না তোমার happiness শুধু কোনো special day-তে থাকুক। সাধারণ দিনগুলোতেও যেন তুমি ভালো থাকার কারণ খুঁজে পাও। প্রতিদিন হয়তো অনেক কিছু হবে না, তবু ছোট একটা হাসির কারণ থাকুক।"
  },
  {
    label: "BE YOURSELF",
    title: "তুমি যেমন, তেমনই থেকো...",
    message: "অন্যদের মতো হওয়ার কোনো দরকার নেই। নিজের মতো থেকো, নিজের পছন্দগুলোকে গুরুত্ব দিও। সবাই কী ভাবছে সেটা নিয়ে সবসময় ভাবতে যেও না। নিজের happiness-টাও important. Never forget that."
  },
  {
    label: "SPECIAL MOMENTS",
    title: "অনেক সুন্দর মুহূর্ত আসুক...",
    message: "এই বছর তোমার প্রতিটা special day সুন্দর কাটুক। Birthday হোক বা ছোট্ট কোনো celebration, সবকিছুতে যেন আনন্দ থাকে। এমন অনেক মুহূর্ত আসুক যেগুলো পরে মনে করে তুমি নিজেই হেসে ফেলবে।"
  },
  {
    label: "PEACE",
    title: "মনে একটু শান্তি থাকুক...",
    message: "সবকিছুর উত্তর সবসময় সঙ্গে সঙ্গে পাওয়া যায় না। তাই অযথা বেশি চিন্তা কোরো না। কিছু বিষয় সময়ের ওপর ছেড়ে দাও। তোমার মনটা ভালো থাকুক, মাথার ওপর অযথা pressure কম থাকুক।"
  },
  {
    label: "NEW POSSIBILITIES",
    title: "নতুন সুযোগ আসুক...",
    message: "2027-এ তোমার জীবনে নতুন নতুন ভালো সুযোগ আসুক। এমন কিছু করো যাতে বছরের শেষে ফিরে তাকিয়ে নিজের ওপর proud feel করতে পারো। তোমার পরিশ্রম যেন বৃথা না যায়। All the very best!"
  },
  {
    label: "GOOD PEOPLE",
    title: "ভালো মানুষ পাশে থাকুক...",
    message: "তোমার জীবনে এমন মানুষ থাকুক যারা তোমাকে সম্মান করবে, বুঝবে এবং তোমার ভালো চাইবে। সম্পর্কগুলোতে যেন বিশ্বাস থাকে, care থাকে, আর একে অপরের প্রতি সম্মান থাকে।"
  },
  {
    label: "SUCCESS",
    title: "তোমার success দেখতে চাই...",
    message: "তুমি জীবনে যা করতে চাও, সেখানে ভালো কিছু করো। পড়াশোনা, কাজ, নিজের goals — সবকিছুতেই এগিয়ে যাও। নিজের ছোট ছোট achievements-ও celebrate করো। I wish you lots of success!"
  },
  {
    label: "UNEXPECTED HAPPINESS",
    title: "কিছু সুন্দর surprise আসুক...",
    message: "এই বছর এমন কিছু ভালো ঘটনা ঘটুক যেগুলো তুমি আগে থেকে ভাবোনি। হঠাৎ পাওয়া happiness, সুন্দর খবর, নতুন অভিজ্ঞতা — সব মিলিয়ে বছরটা যেন তোমার কাছে খুব special হয়ে থাকে।"
  },
  {
    label: "LESS STRESS",
    title: "চিন্তা একটু কম করো...",
    message: "জীবনে সবকিছু নিজের ইচ্ছেমতো হবে না, এটা আমরা সবাই জানি। কিন্তু সবকিছু নিয়ে নিজেকে এতটা চিন্তায় রেখো না। ধীরে ধীরে এগিয়ে যেও। Take care of yourself, Mekhla."
  },
  {
    label: "KEEP GROWING",
    title: "নিজের মতো এগিয়ে যাও...",
    message: "নিজের journey-টা অন্য কারও সঙ্গে compare কোরো না। কে কতদূর গেল সেটা বড় কথা নয়। তুমি নিজের জায়গা থেকে কতটা এগোচ্ছো সেটাই important. নিজের ওপর বিশ্বাস রেখো।"
  },
  {
    label: "FAMILY TIME",
    title: "পরিবারের সঙ্গে সুন্দর সময়...",
    message: "তোমার family-র সঙ্গে অনেক সুন্দর সময় কাটুক। একসঙ্গে হাসি, গল্প, ঘুরতে যাওয়া, ভালো খাবার — এই ছোট ছোট জিনিসগুলো আরও বেশি হোক। বাড়ির সবাই ভালো থাকুক। ❤️"
  },
  {
    label: "MY WISHES",
    title: "অনেক অনেক শুভকামনা...",
    message: "তোমার জন্য আমার wishes-এর কোনো শেষ নেই। তুমি ভালো থেকো, সুস্থ থেকো, নিজের স্বপ্নগুলো পূরণ করো। জীবনে ভালোবাসা, সম্মান, শান্তি আর আনন্দ যেন সবসময় থাকে।"
  },
  {
    label: "12 MONTHS",
    title: "একটা পুরো বছর তোমার জন্য...",
    message: "January থেকে December, বছরের প্রতিটা মাসে কিছু না কিছু ভালো থাকুক। কখনও নতুন কিছু শেখা, কখনও নতুন জায়গায় যাওয়া, কখনও পরিবারের সঙ্গে সুন্দর সময়। Make every month count!"
  },
  {
    label: "WHY THIS WEBSITE",
    title: "জানো কেন বানালাম?",
    message: "আসলে তোমাকে একটা সাধারণ New Year message পাঠিয়ে শেষ করতে ইচ্ছে করছিল না। একটু আলাদা কিছু করতে চেয়েছিলাম। তাই এতগুলো page, এত লেখা, এত আয়োজন। সবকিছু নিজের হাতে সাজানোর চেষ্টা করেছি। আশা করি তোমার ভালো লাগবে।"
  },
  {
    label: "ALMOST THE END",
    title: "আর একটা কথা...",
    message: "অনেক কথা লিখলাম, কিন্তু হয়তো সব বলা হলো না। তবু চাই তুমি জানো, তোমার নতুন বছরটা ভালো কাটুক — এটা সত্যিই মন থেকে চাই। তোমার family-র সবাই ভালো থাকুক। Stay blessed, Mekhla."
  },
  {
    label: "ONE LAST WISH",
    title: "Happy New Year, Mekhla! ❤️",
    message: "এই নতুন বছরে তোমার জীবনে অনেক ভালো কিছু আসুক। তোমার সব স্বপ্ন পূরণ হোক, পরিবার ভালো থাকুক, আর প্রতিটা দিন সুন্দর কাটুক। Thank you for reading all these pages. এবার শেষের একটা ছোট্ট প্রশ্ন আছে তোমার জন্য..."
  }
];


// PAGE ELEMENTS

const gate = document.getElementById("gate");
const story = document.getElementById("story");
const finalPage = document.getElementById("finalPage");
const celebrationPage = document.getElementById("celebrationPage");

const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("password");
const passwordMessage = document.getElementById("passwordMessage");

const nextButton = document.getElementById("nextButton");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

const buttonArea = document.getElementById("buttonArea");
const finalMessage = document.getElementById("finalMessage");

let chapterIndex = 0;
let tapCount = 0;
let attempts = 0;


// SHOW ONLY ONE PAGE

function showPage(page) {
  [gate, story, finalPage, celebrationPage].forEach(section => {
    section.classList.add("hidden");
  });

  page.classList.remove("hidden");
}


// LOAD CHAPTER

function loadChapter() {

  const chapter = chapters[chapterIndex];

  document.getElementById("chapterLabel").textContent =
    chapter.label;

  document.getElementById("chapterTitle").textContent =
    chapter.title;

  document.getElementById("chapterMessage").textContent =
    chapter.message;

  document.getElementById("chapterNumber").textContent =
    String(chapterIndex + 1).padStart(2, "0");

  document.getElementById("chapterCounter").textContent =
    `${String(chapterIndex + 1).padStart(2, "0")} / 27`;

  document.getElementById("tapCounter").textContent =
    `TAP ${String(tapCount).padStart(2, "0")} / 28`;

  document.getElementById("progressBar").style.width =
    `${((chapterIndex + 1) / 27) * 100}%`;

  nextButton.textContent =
    chapterIndex === 26
      ? "ONE LAST SURPRISE ✨"
      : "NEXT PAGE →";
}


// PASSWORD CHECK

passwordForm.addEventListener("submit", function(event) {

  event.preventDefault();

  if (passwordInput.value.trim() !== PASSWORD) {

    passwordMessage.textContent =
      "Oops! Wrong secret code. Try again. 🤫";

    passwordInput.value = "";
    passwordInput.focus();

    return;
  }

  passwordMessage.textContent = "";

  chapterIndex = 0;
  tapCount = 1;

  loadChapter();

  showPage(story);

});


// NEXT BUTTON

nextButton.addEventListener("click", function() {

  if (chapterIndex < 26) {

    chapterIndex++;
    tapCount++;

    loadChapter();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  } else {

    // 28th tap: reveal final question
    tapCount = 28;

    attempts = 0;

    resetButtons();

    showPage(finalPage);

  }

});


// RESET BUTTONS

function resetButtons() {

  yesButton.style.left = "15%";
  yesButton.style.top = "55px";
  yesButton.style.right = "auto";

  noButton.style.left = "auto";
  noButton.style.right = "15%";
  noButton.style.top = "55px";

  yesButton.textContent = "YES ❤️";
  noButton.textContent = "NO 🙈";

  finalMessage.textContent =
    "Choose your answer, Mekhla. 😉";

}


// MOVE BOTH BUTTONS

function moveBothButtons() {

  const area = buttonArea.getBoundingClientRect();

  [yesButton, noButton].forEach(button => {

    const maxLeft =
      area.width - button.offsetWidth - 12;

    const maxTop =
      area.height - button.offsetHeight - 12;

    const left =
      6 + Math.random() * Math.max(0, maxLeft - 6);

    const top =
      6 + Math.random() * Math.max(0, maxTop - 6);

    button.style.left = `${left}px`;
    button.style.top = `${top}px`;
    button.style.right = "auto";

  });

}


// YES / NO GAME

function handleAnswer(answer) {

  if (attempts < 2) {

    attempts++;

    moveBothButtons();

    if (attempts === 1) {

      finalMessage.textContent =
        "আরে! দুটো button-ই পালিয়ে গেল! 😂 আবার চেষ্টা করো।";

    } else {

      finalMessage.textContent =
        "আর একবার! এবার দেখি কী হয়... 🙈";

    }

    return;

  }

  if (answer === "yes") {

    showPage(celebrationPage);

    startCelebration();

  } else {

    finalMessage.textContent =
      "ঠিক আছে, তোমার NO-কে সম্মান করা হলো। ❤️";

  }

}


yesButton.addEventListener("click", function() {
  handleAnswer("yes");
});

noButton.addEventListener("click", function() {
  handleAnswer("no");
});


// CELEBRATION EFFECTS

function startCelebration() {

  const colors = [
    "#f5b3e9",
    "#e5c2ff",
    "#f8d99a",
    "#a9dfff",
    "#d7a5ff",
    "#ffb8c8"
  ];

  // BALLOONS

  for (let i = 0; i < 55; i++) {

    setTimeout(() => {

      const balloon = document.createElement("div");

      balloon.className = "balloon";
      balloon.textContent = "2027";

      balloon.style.left =
        `${Math.random() * 95}%`;

      balloon.style.background =
        colors[Math.floor(Math.random() * colors.length)];

      balloon.style.animationDuration =
        `${7 + Math.random() * 8}s`;

      document.body.appendChild(balloon);

      setTimeout(() => balloon.remove(), 16000);

    }, i * 100);

  }


  // CONFETTI

  for (let i = 0; i < 180; i++) {

    const confetti = document.createElement("div");

    confetti.className = "confetti";

    confetti.style.left =
      `${Math.random() * 100}%`;

    confetti.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    confetti.style.animationDuration =
      `${3 + Math.random() * 5}s`;

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 9000);

  }

}


// REPLAY

document.getElementById("replayButton")
.addEventListener("click", function() {

  chapterIndex = 0;
  tapCount = 1;
  attempts = 0;

  resetButtons();

  loadChapter();

  showPage(story);

});


// BACKGROUND STARS

const stars = document.getElementById("stars");

for (let i = 0; i < 60; i++) {

  const star = document.createElement("span");

  star.className = "star";
  star.textContent = "✦";

  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;

  star.style.fontSize =
    `${6 + Math.random() * 10}px`;

  star.style.animationDelay =
    `${Math.random() * 3}s`;

  stars.appendChild(star);

}


// ENSURE FRONT GATE IS FIRST

showPage(gate);
