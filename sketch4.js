  let angle = 0;

function setup() {
  createCanvas(720, 420);
  background(30, 20, 96);
  rectMode(CENTER);
  strokeWeight(25);
  stroke(235, 7, 227, 20);
}

function draw() {
  translate(width / 2, height / 2);
  //background(220);
  rotate(angle);
  
  translate(mouseX, mouseY); 
  angle = angle +0.01;
  rotate(angle);
  rect(300, 250, 300);
  fill(30, 20, 96);
  rotate(angle);
  rect(300, 250, 300);
  fill(30, 20, 96);
  rotate(angle);
  rect(300, 250, 300);
  fill(30, 20, 96);
  rotate(angle);
  rect(300, 250, 300);
  fill(30, 20, 96);
  rotate(angle);
  rect(300, 250, 300);
  fill(30, 20, 96);
  rotate(angle);
  rect(300, 250, 300);
  fill(30, 20, 96);
  
  
  
}