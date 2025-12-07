let flower

function preload(){
  flower = 
    loadImage("sketch03.png");
}
function setup() {
  createCanvas(720, 420);
flower.resize(720, 420);
}

function draw() {
  background(220);
  
  let c;

  tint(0, 0, 255, 200);
  image(sketch03, 0, 0);
  tint(255, 0, 0, 100);
  image(sketch03, mouseX-200, 0);
 
}
