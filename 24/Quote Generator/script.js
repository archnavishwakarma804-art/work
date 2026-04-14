const quotes = [
  "Believe you can and you're halfway there.",
  "Stay positive, work hard, make it happen.",
  "Every day is a fresh start.",
  "Dream big and dare to fail.",
  "You are stronger than you think.",
  "Success begins with self-belief.",
  "Keep going, you're doing great!",
  "Small steps lead to big results."
];

function generaterQuote(){

    const text = document.getElementById("quote");
    // console.log(text);
    const index = Math.floor(Math.random()*quotes.length)
    text.textContent=quotes[index];

}
// generaterQuote();
setInterval(generaterQuote,5000)