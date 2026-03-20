function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    
    // Random position across the width
    heart.style.left = Math.random() * 100 + "vw";
    
    // Random speed for variety
    const duration = Math.random() * 3 + 2; // Between 2 and 5 seconds
    heart.style.animationDuration = duration + "s";
    
    document.body.appendChild(heart);
    
    // Remove heart after animation ends to keep the site fast
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Start generating hearts every 300 milliseconds
setInterval(createHeart, 300);

function nextPage(pageNumber) {
    // For now, we'll just log it so you can see it works
    console.log("Moving to page: " + pageNumber);
    
    // Logic to hide current page and show next will go here 
    // once we build Page 2!
}

// --- 1. NAVIGATION LOGIC (The "Bridge" between pages) ---
function nextPage(pageNumber) {
    console.log("Moving to page: " + pageNumber);
    
    // Find the current page and the next one
    const currentScreen = document.querySelector('.screen.active');
    const nextScreen = document.getElementById('page' + pageNumber);

    if (currentScreen && nextScreen) {
        // Fade out current
        currentScreen.style.opacity = '0';
        
        setTimeout(() => {
            currentScreen.classList.remove('active');
            currentScreen.style.display = 'none';

            // Show and fade in next
            nextScreen.style.display = 'flex';    
            nextScreen.classList.add('active');
            
            setTimeout(() => {
                nextScreen.style.opacity = '1';
            }, 50);
        }, 800); 
    } else {
        console.error("Check your HTML! ID 'page" + pageNumber + "' not found.");
    }
}

// --- 2. MUSIC LOGIC (The "Soundtrack" interaction) ---
function playSong(songId) {
    // This connects to the onclick="playSong()" in your HTML
    console.log("Song selected: " + songId);
    
    // We will add the actual MP3 player code here in the next step!
}

// --- 3. THE HEARTS (Your background animation) ---
// Keep your createHeart() function here at the bottom...

function openLetter(message) {
    const modal = document.getElementById('letter-modal');
    const text = document.getElementById('letter-text');
    
    text.innerText = message;
    modal.style.display = 'flex';
}

function closeLetter() {
    document.getElementById('letter-modal').style.display = 'none';
}




// 1. DATA
const myLetter = `Happy Birthday, Poet!

It is finally here your birthday! I know you are happy and smiling with your whole heart today, and I am so happy for you. I mean, look at you sometimes I close my eyes and thank God for giving me a friend like you.

Every word written for you is less than you deserve. You are the sunshine during the spring of my life, and I could not ask for a better woman to be my best friend. Yes, I know we are far away, but this distance does not matter at all. I wish that you get everything you dream of, because you deserve every single thing.

I believe I can never meet someone like you ever again. Even just talking to you makes my stress go away. Even if you ever doubt yourself, do not forget what a great woman you are. I wish you get everything you want to eat today; I do not want that tummy of yours to ever be empty! And at last, just a tasty ice cream to end the day.

All I want for you is to be happy. Do not be sad and do not worry; just live your life at its absolute best.

Happy Birthday!`;

// 2. THE NAVIGATION (Simple & Direct)
function nextPage(pageNumber) {
    // Hide ALL screens first to be safe
    const allScreens = document.querySelectorAll('.screen');
    allScreens.forEach(screen => {
        screen.style.display = 'none';
        screen.classList.remove('active');
        screen.style.opacity = '0';
    });

    // Show the specific page requested
    const next = document.getElementById('page' + pageNumber);
    if (next) {
        next.style.display = 'flex';
        next.classList.add('active');
        // Small delay to ensure display:flex is registered before opacity
        setTimeout(() => {
            next.style.opacity = '1';
            
            // If it's the final page, start typing
            if (pageNumber === 4) {
                startTypewriter();
            }
        }, 50);
    }
}

// 3. THE TYPEWRITER
function startTypewriter() {
    const box = document.getElementById('typewriter-text');
    const sig = document.getElementById('final-signature');
    
    if (!box) return; 

    let i = 0;
    box.innerHTML = ""; 

    function type() {
        if (i < myLetter.length) {
            box.innerHTML += myLetter.charAt(i) === "\n" ? "<br>" : myLetter.charAt(i);
            i++;
            setTimeout(type, 30); 
        } else {
            if (sig) sig.style.opacity = "1";
        }
    }
    type();
}



let currentAudio = null; // This acts like a single record player

function playSong(songId) {
    // 1. If a song is already playing, stop it first so they don't overlap
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0; // Rewind to the beginning
    }

    // 2. This line builds the file path automatically
    // It takes 'song1' from your HTML and turns it into 'assets/music/song1.mp3'
    currentAudio = new Audio('assets/music/' + songId + '.mp3');

    // 3. Play the music
    currentAudio.play().catch(error => {
        console.log("Browser blocked autoplay. Try clicking the card again!");
    });
}