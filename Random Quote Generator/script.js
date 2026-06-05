const motivationalQuotes = [
  "I have only two options: win or win.",
  "Giving up is a luxury I cannot afford.",
  "I am not here to participate; I am here to dominate.",
  "Burn the ships; there is no looking back.",
  "Excuses don't build empires.",
  "I will either find a way or make one.",
  "Pain is temporary; quitting is forever.",
  "They look at me for inspiration, not excuses.",
  "My only competition is the person I was yesterday.",
  "Suffer the pain of discipline or suffer the pain of regret.",
  "Losers look for an out; winners look for a way.",
  "I didn't come this far to only come this far.",
  "Success isn't given; it is earned on the battlefield.",
  "While they sleep, I execute.",
  "Doubt is fuel; failure is a lesson.",
  "I am the master of my fate and the captain of my soul.",
  "If it was easy, everyone would do it.",
  "Comfort is the enemy of progress.",
  "I am building a legacy, not a temporary moment.",
  "There is no plan B because plan A must work.",
  "I am not stopping until I am done.",
  "Second place is just the first loser.",
  "If you want to beat me, you will have to outwork me.",
  "I don't wait for opportunity; I create it.",
  "The goal is not to be liked; the goal is to be undeniable.",
  "I am built to survive any storm.",
  "Fear is just a green light to push harder.",
  "I don't look at the clock; I look at the target.",
  "They laughed at my dreams; now they work for them.",
  "My work ethic makes talent look lazy.",
  "You cannot defeat someone who refuses to quit.",
  "I am addicted to progress, not comfort.",
  "The price of regret is far heavier than the price of hard work.",
  "I choose the pain of growth over the ease of staying the same.",
  "I don't need a guarantee; I just need a chance.",
  "My ambition doesn't respect excuses.",
  "I am the architect of my own destiny.",
  "They want the prize; I want the battle.",
  "I didn't come to fit in; I came to take over.",
  "Every setback is just a setup for a massive comeback."
];


const quote = document.querySelector('h1');
const button = document.querySelector('button');
button.addEventListener('click',()=>{
    const index =Math.floor(Math.random()*40);
quote.innerText=motivationalQuotes[index];
})