const cards = document.querySelectorAll(".card");
const imageCard = document.getElementsByClassName("card-back");
const moves = document.getElementById("move-count");
const restart = document.getElementById("restart");
const Win = document.getElementById("win");

let newCards = [];
let move = 0;
let winCount = 0;

const Image = [
  {
    img: "img/butterfly.png",
  },
  {
    img: "img/lens.jpg",
  },
  {
    img: "img/laptop.png",
  },
  {
    img: "img/Tree.png",
  },
  {
    img: "img/panda.jpg",
  },
  {
    img: "img/sun.jpg",
  },
  {
    img: "img/elephant.jpg",
  },
  {
    img: "mg/flower.png",
  },
];

//Image fliped function
for (var i = 0; i < cards.length; i++) {
  cards[i].addEventListener('click', function() {
    this.classList.add('fliped');

    //store recently click card
    newCards.push(this);

    // CRITICAL FIX: Only run comparison when 2 cards are flipped
    if (newCards.length === 2) { 
        let lastImageflip = 
          newCards[newCards.length - 2].querySelector(".card-back").src;
        let recentImageflip = this.querySelector(".card-back").src;

        if (lastImageflip !== recentImageflip) {
          // No match: unflip both cards
          newCards.forEach(function (event) {
            setTimeout(() => {
              event.classList.remove("fliped");
            }, 500);
          });
          newCards.length = 0;
          move++;
        } else {
          // Match: leave flipped
          newCards.length = 0;
          move++;
          winCount++;
        }
    } else if (newCards.length > 2) {
        // Prevent flipping more than two cards at a time
        this.classList.remove('fliped'); 
        newCards.pop();
        return; 
    }

    moves.innerText = `Moves:${move}`;

    //win counter (Should be 4 for 8 cards/4 pairs)
    if (winCount === 4) {
      Win.innerHTML = `Congratulations!!! You won the game in ${move} moves.`;
    }
  });
}

//restart function
const restartGame = () => {
  // CRITICAL FIX: Changed "card-fliped" to "fliped"
  let flipedCard = document.getElementsByClassName("fliped"); 

  //random image generate
  Image.sort(() => Math.random() - 0.5);

  Object.values(flipedCard).forEach(function (event) {
    setTimeout(() => {
      event.classList.remove("fliped");
    }, 100);
  });
  newCards.length = 0;
  move = 0;
  winCount = 0;
  Win.innerHTML = '';
  moves.innerText = `Moves: ${move}`;
  let images = document.getElementsByClassName("card-back");
  Object.values(images).forEach((event, index) => {
    event.src = Image[index % Image.length].img; // Use modulo to map 8 card slots to 8 images
  });
};
restart.addEventListener("click", restartGame);