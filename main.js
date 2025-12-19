const popup = document.getElementById("popup");
const homeSection = document.getElementById("homeSection");
const moodSection = document.getElementById("moodSection");
const chatbotPopup = document.getElementById("chatbotPopup");
const closeChatbotBtn = document.getElementById("closeChatbot");

let currentMood = null;
let moodData = {
  mood: null,
  energy: "medium",
  sleep: "okay",
  reason: ""
};

// Load saved data from localStorage
const savedData = localStorage.getItem("moodData");
if (savedData) {
  moodData = JSON.parse(savedData);
  updateChartValues();
}

// Default view - show home section
homeSection.style.display = "block";
moodSection.style.display = "none";

function hideAllSections() {
  homeSection.style.display = "none";
  moodSection.style.display = "none";
  popup.classList.remove("show");
  if (chatbotPopup) {
    chatbotPopup.classList.remove("show");
  }
}

// Navigation handler
document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => {
    const section = item.dataset.text;
    hideAllSections();

    if (item.classList.contains("home")) {
      homeSection.style.display = "block";
      return;
    }

    if (section === "Mood") {
      moodSection.style.display = "block";
      return;
    }

    if (section === "Listen") {
      showMusic();
      return;
    }

    if (section === "Talk") {
      openChatbot();
      return;
    }

    if (section === "Suggestion") {
      showSuggestion();
      return;
    }
  });
});

// Mood emoji selection
document.querySelectorAll("#emojiMood span").forEach(emoji => {
  emoji.addEventListener("click", () => {
    currentMood = emoji.dataset.mood;
    document.querySelectorAll("#emojiMood span").forEach(e => e.classList.remove("active"));
    emoji.classList.add("active");
  });
});

// Save mood data
const submitBtn = document.getElementById("submitMood");
if (submitBtn) {
  submitBtn.addEventListener("click", () => {
    if (!currentMood) {
      alert("Please select a mood first! 🌿");
      return;
    }

    moodData = {
      mood: currentMood,
      energy: document.getElementById("energyInput").value,
      sleep: document.getElementById("sleepInput").value,
      reason: document.getElementById("reasonInput").value
    };

    localStorage.setItem("moodData", JSON.stringify(moodData));
    updateChartValues();
    alert("Mood check-in saved! 🌿");

    moodSection.style.display = "none";
    homeSection.style.display = "block";
  });
}

// Update chart values based on mood data
function updateChartValues() {
  const moodScores = {
    happy: { happiness: 85, calm: 70, stress: 20, energy: 80 },
    neutral: { happiness: 60, calm: 55, stress: 35, energy: 50 },
    sad: { happiness: 30, calm: 40, stress: 60, energy: 35 },
    stressed: { happiness: 40, calm: 25, stress: 80, energy: 45 }
  };

  const energyBonus = { low: -10, medium: 0, high: 15 };
  const sleepBonus = { bad: -15, okay: 0, good: 10 };

  if (moodData.mood) {
    const base = moodScores[moodData.mood];
    const eBonus = energyBonus[moodData.energy] || 0;
    const sBonus = sleepBonus[moodData.sleep] || 0;

    const happinessEl = document.getElementById("happinessVal");
    const calmEl = document.getElementById("calmVal");
    const stressEl = document.getElementById("stressVal");
    const energyEl = document.getElementById("energyVal");

    if (happinessEl) happinessEl.textContent = Math.max(0, Math.min(100, base.happiness + eBonus + sBonus));
    if (calmEl) calmEl.textContent = Math.max(0, Math.min(100, base.calm + sBonus));
    if (stressEl) stressEl.textContent = Math.max(0, Math.min(100, base.stress - eBonus - sBonus));
    if (energyEl) energyEl.textContent = Math.max(0, Math.min(100, base.energy + eBonus));
  }
}

// Playlist recommendations based on mood
const playlists = {
  stressed: [
    { name: "Calm Lofi Beats", url: "https://open.spotify.com/search/calm%20lofi" },
    { name: "Nature Sounds", url: "https://open.spotify.com/search/nature%20sounds" },
    { name: "Peaceful Piano", url: "https://open.spotify.com/search/peaceful%20piano" }
  ],
  sad: [
    { name: "Comfort Acoustic", url: "https://open.spotify.com/search/comfort%20acoustic" },
    { name: "Soft Piano Music", url: "https://open.spotify.com/search/soft%20piano" },
    { name: "Healing Music", url: "https://open.spotify.com/search/healing%20music" }
  ],
  happy: [
    { name: "Chill Vibes", url: "https://open.spotify.com/search/chill%20vibes" },
    { name: "Feel Good Hits", url: "https://open.spotify.com/search/feel%20good" },
    { name: "Uplifting Music", url: "https://open.spotify.com/search/uplifting%20music" }
  ],
  neutral: [
    { name: "Focus Music", url: "https://open.spotify.com/search/focus%20music" },
    { name: "Ambient Sounds", url: "https://open.spotify.com/search/ambient" },
    { name: "Reading Music", url: "https://open.spotify.com/search/reading%20music" }
  ]
};

// Show music recommendations popup
function showMusic() {
  if (!moodData.mood) {
    popup.innerHTML = `
      <h2>🎧 Music Recommendations</h2>
      <p>Please complete your mood check-in first to get personalized music recommendations!</p>
    `;
    popup.classList.add("show");
    return;
  }

  const list = playlists[moodData.mood] || playlists.neutral;
  const chosen = list[Math.floor(Math.random() * list.length)];

  popup.innerHTML = `
    <h2>🎧 Music for Your Mood</h2>
    <p style="margin: 20px 0; font-size: 18px;">Based on your current mood, we recommend:</p>
    <a href="${chosen.url}" target="_blank" rel="noopener noreferrer">
      🎵 ${chosen.name}
    </a>
  `;
  popup.classList.add("show");
}

// Open chatbot popup
function openChatbot() {
  if (chatbotPopup) {
    chatbotPopup.classList.add("show");
  }
}

// Close chatbot with X button
if (closeChatbotBtn) {
  closeChatbotBtn.addEventListener("click", () => {
    chatbotPopup.classList.remove("show");
    homeSection.style.display = "block";
  });
}

// Close chatbot on overlay click
if (chatbotPopup) {
  chatbotPopup.addEventListener("click", (e) => {
    if (e.target === chatbotPopup) {
      chatbotPopup.classList.remove("show");
      homeSection.style.display = "block";
    }
  });
}

// Show personalized suggestion popup
function showSuggestion() {
  let suggestion = "";

  if (!moodData.mood) {
    suggestion = "Complete your mood check-in to get personalized suggestions! 🌿";
  } else {
    const suggestions = {
      stressed: "Take a break and try some deep breathing exercises. A short walk in nature can also help reset your mind. 🌱",
      sad: "It's okay to feel this way. Consider talking to someone you trust or writing down your thoughts. Remember, you're not alone. 🤍",
      happy: "Great to see you're feeling good! Keep this positive energy flowing by doing activities you enjoy and sharing kindness with others. ✨",
      neutral: "You're doing fine! This is a great time to focus on your goals or try something new that interests you. 🌿"
    };
    suggestion = suggestions[moodData.mood] || "Keep taking care of yourself! 🌿";
  }

  popup.innerHTML = `
    <h2>💡 Personalized Suggestion</h2>
    <p style="margin: 20px 0; font-size: 18px; line-height: 1.6;">${suggestion}</p>
  `;
  popup.classList.add("show");
}

// Close popup on outside click
popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.classList.remove("show");
    homeSection.style.display = "block";
  }
});

// Close popups with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    popup.classList.remove("show");
    if (chatbotPopup) {
      chatbotPopup.classList.remove("show");
    }
    homeSection.style.display = "block";
    moodSection.style.display = "none";
  }
});


