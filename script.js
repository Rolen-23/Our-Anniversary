const START_DATE = new Date(2022, 7, 23, 11, 10);

function updateCounter(){
    const now = new Date(); 

    let months = (now.getFullYear() - START_DATE.getFullYear()) * 12
               +(now.getMonth() - START_DATE.getMonth()); 

    let anchor = new Date(START_DATE);
    anchor.setMonth(anchor.getMonth() + months);

    if (anchor > now){
        months--;
        anchor = new Date(START_DATE);
        anchor.setMonth(anchor.getMonth() + months)
    }

    let remainderMs = now - anchor;
    const days = Math.floor(remainderMs / 86400000);
    const hours = Math.floor((remainderMs % 86400000) / 3600000);
    const mins = Math.floor((remainderMs % 3600000) / 60000);

    document.getElementById('c-months').textContent = months;
    document.getElementById('c-days').textContent = days;
    document.getElementById('c-hours').textContent = hours;
    document.getElementById('c-mins').textContent = mins;
}

updateCounter();
setInterval(updateCounter, 1000 * 30);

const LETTER_TEXT = 'In these years and counting, in the name of Jesus, I hope our relationship continues to seek growth, understanding, and a healthy connection, not only physically but also mentally. I pray that He protects us from people with bad intentions who could possibly ruin our relationship. I dont want anybody else, even if you push me toward others. I’m still choosing you because, of course, I love you hehe , nasayu na ang lahat love so wla nang rason para mag hanap pa ng iba heehhe iloveyousomuch!'

document.getElementById('letter-text').textContent = LETTER_TEXT;

const envelope = document.getElementById('envelope');
const overlay = document.getElementById('modal-overlay');
const closeBtn = document.getElementById('close-btn');

function openLetter(){
    envelope.classList.add('open');
    setTimeout(function(){
        overlay.classList.add('show');
    }, 450);
}

function closeLetter(){
    overlay.classList.remove('show');
    setTimeout(function(){
        envelope.classList.remove('open')
    }, 300);
}

envelope.addEventListener('click', openLetter);

envelope.addEventListener('keydown', function(e){
    if (e.key === 'Enter' || e.key === ' '){openLetter();}
});

closeBtn.addEventListener('click', closeLetter);

overlay.addEventListener('click', function(e){
    if (e.target === overlay) { closeLetter();}
})



// ---- Floating hearts background ----
const heartField = document.getElementById('heart-field');
const heartChars = ['♥', '♡'];

function spawnHeart(){
  const h = document.createElement('span');
  h.className = 'drift-heart';
  h.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];

  h.style.left = Math.random() * 100 + 'vw';
  h.style.setProperty('--drift-x', (Math.random() * 80 - 40) + 'px');
  h.style.fontSize = (14 + Math.random() * 16) + 'px';
  h.style.animationDuration = (7 + Math.random() * 6) + 's';

  heartField.appendChild(h);

  setTimeout(function(){
    h.remove();
  }, 14000);
}

setInterval(spawnHeart, 900);

for (let i = 0; i < 6; i++){
  setTimeout(spawnHeart, i * 300);
}


// ---- Music toggle ----
const musicBtn = document.getElementById('music-toggle');
const music = document.getElementById('bg-music');
let playing = false;

musicBtn.addEventListener('click', function(){
  if (playing){
    music.pause();
    musicBtn.textContent = '♪';
  } else {
    music.play();
    musicBtn.textContent = '❚❚';
  }
  playing = !playing;
});