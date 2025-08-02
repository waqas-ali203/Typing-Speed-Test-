let randomText = document.getElementById("randomText");
let textInput = document.getElementById("textInput");
let result = document.getElementById("result");
let btn = document.getElementById("btn");

var data = [
  "After a long day at work, she sat by the window, sipping her coffee and watching the raindrops race down the glass, feeling a strange sense of peace.",
  "The project deadline was approaching fast, but the team stayed calm, focused, and determined to deliver the best product they could create, no matter how late they had to work.",
  "He stood on the edge of the cliff, the wind blowing through his hair, thinking about how far he had come and all the battles he had fought to get there.",
  "Even though things didn’t go as planned, she smiled, knowing that failure is just a stepping stone toward something greater, something she hadn’t imagined yet.",
  "They gathered around the campfire, telling stories from their childhood, laughing until tears filled their eyes, and the stars sparkled above like diamonds.",
  "In a world full of noise and distractions, sometimes the greatest power lies in silence, in listening to your thoughts and understanding your own voice.",
  "He opened the old dusty journal, and with each page he turned, memories from the past came rushing back like waves crashing against a forgotten shore.",
  "She didn’t know where life was taking her, but deep inside, she believed that every step, every fall, and every lesson was leading to something beautiful.",
  "The city was alive with lights and sounds, but in the middle of the chaos, he found a quiet café where he could sit, reflect, and feel like himself again.",
  "Although the path was unclear and full of challenges, he kept walking, driven by a vision that only he could see, and a fire that only he could feel.",
];

let randonNumber = Math.random() * data.length;
let randomValue = Math.floor(randonNumber);
// console.log(data[randomValue]);
let startTime;
let endTime;
const myFunc = () => {
  let wordLength = textInput.value.split(" ").length; // split function will convert array into string ...& (" ") means after space they will convert every word into one string
  //   console.log(wordLength);
  var time = new Date();
  endTime = time.getTime();
  var completeTime = Math.floor((endTime - startTime)/1000);
  console.log(completeTime)
  let speed = Math.floor((wordLength/completeTime)*60);
  result.innerHTML = "You write " + wordLength + " words in " +completeTime+" Seconds : Your typing speed is " + speed + " word per minute" ;
};

btn.addEventListener("click", function () {
  if (btn.innerText == "Start") {
    btn.innerText = "Done";
    var time = new Date();
    startTime = time.getTime();
    // console.log(startTime);
    textInput.disabled = false;
    textInput.style.backgroundColor = "white";
    randomText.innerHTML = data[randomValue];
  } else if (btn.innerText == "Done") {
    btn.innerText = "Start";
    textInput.disabled = true;
    textInput.style.backgroundColor = " rgb(230, 230, 230)";
    myFunc();
  }
});
