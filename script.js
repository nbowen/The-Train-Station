//Press a button to choose your path
//See the README file for more information

/* VARIABLES */
let enterButton;
let a1Button;
let a2Button;
let b1Button;
let b2Button;
let screen = 0;
let acrossview, emptystation, lady;

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(600, 400);
  textAlign(CENTER);
  textSize(20);
  noStroke();

  bg1 = loadImage('assets/emptystation.jpg');
  bg2 = loadImage('assets/acrossview.jpg');
  bg3 = loadImage('assets/ladyHypo.jpg');

  //resizing
  bg2.resize(400, 200);


  // Set up the home screen
  background(bg1);
  textFont('Bernard MT');
  fill('#ffff00');
  text(
    "Welcome to screen 0. This is the home screen.",
    width / 2,
    height / 2 - 100
  );

  // Create buttons for all screens
  enterButton = new Sprite(width/2, height/2 + 100);
  enterButton.collider = 'k';
  
  a1Button = new Sprite(width - width -50, height - height - 50);
  a1Button.collider = 'k';
  
  a2Button = new Sprite(width - width - 50, height - height - 50);
  a2Button.collider = 'k';
  
  b1Button = new Sprite(-100, -100);

  b2Button = new Sprite(-150, -150);
  
  
}

/* DRAW LOOP REPEATS */
function draw() {
  if (screen == 0) {
    showBg();
  }
  
  // Display enter button
  enterButton.w = 100;
  enterButton.h = 50; 
  enterButton.collider = 'k';
  enterButton.color = 'white';
  enterButton.text = 'ENTER';
  
  //changes screen
  if (enterButton.mouse.presses()) {
    print('pressed');
    showScreen1();
    screen = 1;
  }

  //takes you to screen 2, gets rid of enterButton
  if (screen == 1) {
    if(a1Button.mouse.presses()) {
      print("display screen 2");
      showScreen2();
      screen = 2;
      
      //takes you to screen 5, deleting a1 and a2
    } else if (a2Button.mouse.presses()) {
      print("display screen 5");
      showScreen5();
      screen = 5;
    }
  }else if (screen == 2) {
    if (b1Button.mouse.presses()) {
      showScreen3();
    } else if (b2Button.mouse.presses()) {
      showScreen4();
    }
  }
  print(screen);
  // Check enter button

}

/* FUNCTIONS TO DISPLAY SCREENS */

function showBg() {
  background(bg1);
  textFont('Times New Roman Bold');
  fill('#fcbe11');
  textSize(45);
  text(
    "THE TRAIN\nSTATION", width / 2, height /2 - 50);
}

function showScreen1() {
  background(bg1);
  fill(' #fcbe11 ');
  textSize(16);
  text("You enter the subway station running,\n attempting to reach transportation before it leaves\n you. You are supposed to meet your friend\n at a cafe and don't want to risk being late.\n You see the door about to close as you are\n a few feet away. Do you throw yourself onto\n the train or do you accept defeat?", width/2, height/2 -100);
  enterButton.pos = {x: -100, y: -100};

  // Add A1 button
  a1Button.pos = {x: width/2 -100, y: height/2 + 100};
  a1Button.w = 175;
  a1Button.h = 50;
  a1Button.color = 'white';
  a1Button.text = 'Attempt the Train';

  // Add A2 button
  a2Button.pos = {x: width/2 + 100, y:height/2 + 100};
  a2Button.w = 150;
  a2Button.h = 50;
  a2Button.collider = 'k';
  a2Button.color = 'white';
  a2Button.text = 'Accept Defeat';
}



function showScreen2() {
  background(bg3);
  fill('#ffd32c');
  text("You made it onto the train safely, but you bag\n is stuck. It's freed with a rough tug. Though, once you\n tug and hold your bag close to you, you see a person wit\nh no face standing in front of you. They're\n wearing a hoodie and baggy sweatpants and are\n ghastly white. It gives you the chills as the train slowly starts to\n move. Once the person was out of your sight, you turn\n around to see no one on the cart but a middle-aged lady. You sit across\n from her and feel like sparking a conversation.\n Do you?", width/2, height/2 - 125);
  a1Button.pos = {x: -50, y: -50};
  a2Button.pos = {x: -50, y: -50};

  //add b1 button
  b1Button.pos = {x: width/2 -50, y: height/2 + 100};
  b1Button.w = 50;
  b1Button.h = 50; 
  b1Button.collider = 'k';
  b1Button.color = 'white';
  b1Button.text = 'Yes';

  //add b2 button
  b2Button.pos = {x: width/2 +50, y: height/2 + 100};
  b2Button.w = 50;
  b2Button.h = 50;
  b2Button.collider = 'k';
  b2Button.color = 'white';
  b2Button.text = 'No';
  
}

function showScreen3() {
  // characterizes screen 3
  background(bg3);
  fill('#ffd32c');
  text("You stare at the lady across from you and see a troubled\n look on her face. You ask her if shes okay and add\n that she seems like shes seen a ghost. You don't expect\n her to agree with your statement but she does.\n She says that she practically has. You ask her\n what she could have meant by that and she\n talks about the man with no face in baggy clothes.\n The same man you saw at when you tugged your bag\n from between the train doors. The lady adds that\n seeing him could mean the death of a loved one. This\n conversation puts you extremely on edge and you\n attempt to end the conversation quickly. The lady seems\n to sense your unease and ends the conversation with one last sentence.\n 'You may want to check on your loved ones. You never know who..\n or how many.' ", width/2, height/4 - 50);
  //moves b1 and b2 buttons 
  b1Button.pos = {x: -100, y: -150};
  b2Button.pos = {x: -100, y: -150};
}

function showScreen4() {
  //characterization
  background(bg3);
  fill('#ffd32c');
  text("You stare at the lady across from you and\n see a troubled look on her face. Though, you\n decide to say nothing and try to get your mind\n off of what you previously saw. You text your\n friend, asking if she's made it to the cafe\n yet, and look up after pressing send. When you\n look up, the lady is staring at you, with a single\n tear rolling down her face. You ask if the lady\n is okay; she replies immediately. She tells you 'she' is dead. \n You feel confused. 'Who?' you ask worriedly. \n'You saw the faceless man right?'\n 'What?'\n 'Your friend is gone.' ", width/2, height/4);

  //hides b buttons
  b1Button.pos = {x: -100, y: -150}
  b2Button.pos = {x: -100, y: -150}
}

function showScreen5() {
  background(bg2);
  text("You let out a defeated sigh as you watch\n the doors close and watch the train leave you behind.\nYou hear someone laugh behind you; you can\n feel their breath on your neck. You turn around\n ready to confront them, but you are faced with\n nothing-- there wasn't a soul behind you. You get \ngoosebumps from the encounter, but you try to move\n on and figure out how you will meet your destination\n and your friend. It doesn't stop you from\n exiting the station paranoid.", width/2, height/2 -100 );
  a1Button.pos = {x: -50, y: -50};
  a2Button.pos = {x: -50, y: -50};
}