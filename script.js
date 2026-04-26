const moods = ["Happy", "Sad", "Energetic", "Calm", "Stressed"];

const moodEmojis = {
  Happy: "😊",
  Sad: "😔",
  Energetic: "⚡",
  Calm: "🌊",
  Stressed: "🌀"
};

const toneMessages = {
  Happy: {
    low: "A gentle happiness – savour this quiet joy.",
    mid: "Your happiness is blooming. Share it lightly.",
    high: "Overflowing joy! Let it inspire kindness."
  },
  Sad: {
    low: "It's okay to feel a little down.",
    mid: "This sadness carries depth.",
    high: "Heavy heart. Take a pause."
  },
  Energetic: {
    low: "A spark of energy.",
    mid: "Great momentum!",
    high: "Boundless drive!"
  },
  Calm: {
    low: "A whisper of calm.",
    mid: "You're grounded.",
    high: "Deep serenity."
  },
  Stressed: {
    low: "Slight tension.",
    mid: "Stress is present.",
    high: "Take a deep breath."
  }
};

const quotes = {
  Happy: ["Joy is a form of resistance.", "Let your smile change the world."],
  Sad: ["The night is darkest before dawn.", "Your heart knows the way."],
  Energetic: ["Energy flows where attention goes.", "Rise and shine."],
  Calm: ["Stillness speaks.", "Breathe and be."],
  Stressed: ["You can't pour from an empty cup.", "Pause, you're enough."]
};

const affirmations = {
  Happy: ["I radiate joy.", "Happiness flows through me."],
  Sad: ["This will pass.", "I allow myself to rest."],
  Energetic: ["I am unstoppable.", "Energy fuels me."],
  Calm: ["I am peaceful.", "Stillness is strength."],
  Stressed: ["I release control.", "I am allowed to pause."]
};

const playlists = {
  Happy: [
    { name: "Happy - Pharrell Williams", url: "https://www.youtube.com/watch?v=ZbZSe6N_BXs" },
    { name: "Walking On Sunshine", url: "https://www.youtube.com/watch?v=iPUmE-tne5U" }
  ],
  Sad: [
    { name: "Fix You - Coldplay", url: "https://www.youtube.com/watch?v=k4V3Mo61fJM" },
    { name: "Let It Be - Beatles", url: "https://www.youtube.com/watch?v=QDYfEBY9NM4" }
  ],
  Energetic: [
    { name: "Uptown Funk", url: "https://www.youtube.com/watch?v=OPf0YbXqDm0" },
    { name: "Can't Stop The Feeling", url: "https://www.youtube.com/watch?v=ru0K8uYEZWw" }
  ],
  Calm: [
    { name: "Weightless", url: "https://www.youtube.com/watch?v=UfcAVejslrU" },
    { name: "River Flows In You", url: "https://www.youtube.com/watch?v=7maJOI3QMu0" }
  ],
  Stressed: [
    { name: "Breathe", url: "https://www.youtube.com/watch?v=5i0LylKQH2M" },
    { name: "Sunset Lover", url: "https://www.youtube.com/watch?v=6_uo0jS3dWs" }
  ]
};

// DOM
const moodGrid = document.getElementById("moodGrid");
const intensitySlider = document.getElementById("intensitySlider");
const intensityValue = document.getElementById("intensityValue");
const smartMessage = document.getElementById("smartMessage");
const quoteMini = document.getElementById("quoteMini");
const affirmationDiv = document.getElementById("affirmation");
const playlistLinks = document.getElementById("playlistLinks");
const activeMoodBadge = document.getElementById("activeMoodBadge");
const moodSuggestion = document.getElementById("moodSuggestion");

// STATE
let currentMood = null;

// INTENSITY
function getIntensityLevel(val) {
  if (val <= 3) return "low";
  if (val <= 7) return "mid";
  return "high";
}

// SMART RESPONSE
function updateSmartResponse() {
  const intensity = parseInt(intensitySlider.value);
  const level = getIntensityLevel(intensity);

  const msg = toneMessages[currentMood][level];
  const quote = quotes[currentMood][Math.floor(Math.random() * quotes[currentMood].length)];
  const affirmation = affirmations[currentMood][Math.floor(Math.random() * affirmations[currentMood].length)];

  smartMessage.textContent = msg;
  quoteMini.textContent = "✨ " + quote;
  affirmationDiv.textContent = "✨ " + affirmation;

  activeMoodBadge.textContent = `${moodEmojis[currentMood]} ${currentMood} (${intensity}/10)`;
}

// 🎧 RANDOM SONGS
function updatePlaylist() {
  const songs = playlists[currentMood];

  const shuffled = songs.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 2);

  playlistLinks.innerHTML = selected.map(song => `
    <a href="${song.url}" target="_blank">🎧 ${song.name}</a>
  `).join("");
}

// 💡 SUGGESTION
function updateSuggestion() {
  const suggestions = {
    Happy: "Spread this happiness 💛",
    Sad: "Take it slow 🫶",
    Energetic: "Use this energy 🚀",
    Calm: "Stay present 🌿",
    Stressed: "Breathe deeply 🧘"
  };

  moodSuggestion.textContent = suggestions[currentMood];
}

// BUILD MOOD CARDS
function buildMoodCards() {
  moods.forEach(mood => {
    const card = document.createElement("div");
    card.className = "mood-card";
    card.innerHTML = `<span>${moodEmojis[mood]}</span><h3>${mood}</h3>`;

    card.onclick = () => {
      currentMood = mood;

      document.getElementById("resultPlaceholder").classList.add("hidden");
      document.getElementById("resultContent").classList.remove("hidden");

      updateSmartResponse();
      updatePlaylist();
      updateSuggestion();
    };

    moodGrid.appendChild(card);
  });
}

// SLIDER
intensitySlider.oninput = () => {
  intensityValue.textContent = intensitySlider.value;
  if (currentMood) updateSmartResponse();
};

// INIT
buildMoodCards();