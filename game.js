// Daftar kata yang mungkin muncul
const words = ["Mr Taher", "Buk Nita", "Bapack Chai", "Bro Lukman", "Bapack Jay", "Babeh", "Bapack Lala"];

const wordElement = document.getElementById("word");
const input = document.getElementById("input");
const player = document.getElementById("player");
const track = document.getElementById("track");

// Fungsi untuk memilih kata acak
function getRandomWord() {
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
}

// Set kata pertama
wordElement.innerText = getRandomWord();

let currentTop = 560;
input.addEventListener("keyup", function() {
  if (input.value === wordElement.innerText) {
    currentTop -= 10;
    // Kata benar, maju 50px
    player.style.top = currentTop + "px";
    
    // Reset input
    input.value = "";
    
    // Ganti kata target dengan kata acak baru
    wordElement.innerText = getRandomWord();
    
    // Cek garis finish
    if (currentTop <= 0) {
      clearInterval(computerInterval);
      alert("Congrats, you beat the Jebon! 🎉");
    }
  }
});

// Komputer naik otomatis
const computerInterval = setInterval(() => {
  computer.style.top = (computer.offsetTop - 8) + "px"; // naik 8px tiap 1 detik
  if (computer.offsetTop <= 0) {
    clearInterval(computerInterval);
    alert("To bad, AI beat the Jebon first 😔");
  }
}, 2500)