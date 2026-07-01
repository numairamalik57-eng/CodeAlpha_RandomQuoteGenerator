const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { text: "Do not wait for the perfect moment. Take the moment and make it perfect.", author: "Unknown" },
  { text: "Learning never exhausts the mind.", author: "Leonardo da Vinci" },
  { text: "A little progress each day adds up to big results.", author: "Unknown" },
  { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson" },
  { text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
  { text: "Quality means doing it right when no one is looking.", author: "Henry Ford" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
  { text: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn" }
];

let lastIndex = -1;

const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');

function getRandomIndex(){
  if(quotes.length === 1) return 0;
  let index;
  do{
    index = Math.floor(Math.random() * quotes.length);
  } while(index === lastIndex);
  return index;
}

function showQuote(){
  quoteText.classList.add('fade');
  quoteAuthor.classList.add('fade');

  setTimeout(() => {
    const index = getRandomIndex();
    lastIndex = index;
    const q = quotes[index];
    quoteText.textContent = q.text;
    quoteAuthor.textContent = q.author;
    quoteText.classList.remove('fade');
    quoteAuthor.classList.remove('fade');
  }, 200);
}

newQuoteBtn.addEventListener('click', showQuote);

showQuote();