console.log("SCRIPT IS RUNNING");

// subtle body jitter (VHS feel)
setInterval(() => {
  document.body.style.transform = `translate(${Math.random()*2}px, ${Math.random()*2}px)`;
  setTimeout(() => {
    document.body.style.transform = "translate(0,0)";
  }, 50);
}, 3000);


// get all windows ONCE (you had this twice)
const windows = document.querySelectorAll('.window');


// bring clicked window to front
windows.forEach(win => {
  win.addEventListener('click', () => {
    windows.forEach(w => w.style.zIndex = 1);
    win.style.zIndex = 10;
  });
});


// playful glitch function
function playfulGlitch() {
  const win = windows[Math.floor(Math.random() * windows.length)];

  const glitchTypes = ['glitch-jump', 'glitch-color'];
  const chosen = glitchTypes[Math.floor(Math.random() * glitchTypes.length)];

  win.classList.add(chosen);

  // optional text glitch
  const text = win.querySelector('.glitch-text');
  if (text && Math.random() > 0.5) {
    text.classList.add('glitching');
    setTimeout(() => text.classList.remove('glitching'), 200);
  }

  setTimeout(() => {
    win.classList.remove(chosen);
  }, 300);
}


// main glitch loop (playful frequency)
setInterval(() => {
  if (Math.random() > 0.4) {
    playfulGlitch();
  }
}, 2500);


// occasional double-glitch (extra personality)
setInterval(() => {
  if (Math.random() > 0.8) {
    playfulGlitch();
      setTimeout(playfulGlitch, 200);
  }
}, 5000);

async function loadTumblrFeed() {
  const feedContainer = document.getElementById("tumblr-feed");
  if (!feedContainer) return;

  try {
    const response = await fetch("feed.json");
    const data = await response.json();

    let html = "";

    data.posts.forEach(post => {
      html += `
        <div class="post">
          <iframe
            src="https://embed.tumblr.com/embed/post/thestaticroom/${post.id}"
            width="100%"
            height="500"
            style="border:none;">
          </iframe>
        </div>
      `;
    });

    feedContainer.innerHTML = html;

  } catch (error) {
    console.error(error);
    feedContainer.innerHTML = "feed failed to load…";
  }
}

loadTumblrFeed();

document.addEventListener("DOMContentLoaded", () => {

  const tracks = [
    {
      name: "public-ACCESS.mp3",
      url: "https://files.catbox.moe/r14eep.mp3"
    },
    {
      name: "cant stop the signal.mp3",
      url: "https://files.catbox.moe/e0vgt7.mp3"
    },
    {
      name: "Psychic Narwhal Messiah.mp3",
      url: "https://files.catbox.moe/7qoukk.mp3"
    },
    {
      name: "Wolves in the Static.mp3",
      url: "https://files.catbox.moe/3ottml.mp3"
    }
  ];

  const player =
  document.getElementById("radio-player");

const trackLabel =
  document.getElementById("track-name");

  let currentTrack =
    Math.floor(Math.random() * tracks.length);

  function loadTrack(index) {

    player.src = tracks[index].url;

    trackLabel.textContent =
      "> now playing: " + tracks[index].name;

    player.load();
  }

  if (player && trackLabel) {

    loadTrack(currentTrack);

    player.addEventListener("ended", () => {

      currentTrack++;

      if (currentTrack >= tracks.length) {
        currentTrack = 0;
      }

      loadTrack(currentTrack);

      player.play()
        .catch(error => {
          console.log("Autoplay blocked:", error);
        });

    });

  }

});

function openWindow(id) {
  document.getElementById(id)
    .classList.remove("hidden");
}

function closeWindow(id) {
  document.getElementById(id)
    .classList.add("hidden");
}

function updateClock() {

    const now = new Date();

    document.getElementById("clock-time")
        .textContent =
        now.toLocaleTimeString();

    document.getElementById("clock-date")
        .textContent =
        now.toLocaleDateString(undefined, {
            weekday: 'long',
            month: 'long',
            day: 'numeric'
        });
}

updateClock();
setInterval(updateClock, 1000);