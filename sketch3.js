  let angle = 0;

function setup() {
  createCanvas(720, 420);
  rectMode(CENTER);
  strokeWeight(10);
  stroke(95, 0, 219);
}

function draw() {
  translate(width / 2, height / 2);
  background(95, 0, 219);
  
      
  rotate(angle);
  rect(0, 0, 400, 400);
  angle = angle + 0.001;
  rotate(angle);
  rect(0, 0, 375, 375);
  angle = angle + 0.001;  
  rotate(angle);
  rect(0, 0, 350, 350);
  angle = angle + 0.001;  
  rotate(angle);
  rect(0, 0, 325, 325);
  angle = angle + 0.001;
  rotate(angle);
  rect(0, 0, 300, 300);
  angle = angle + 0.001;
  rotate(angle);
  rect(0, 0, 275, 275);
  angle = angle + 0.001; 
  rotate(angle);
  rect(0, 0, 250, 250);
  angle = angle + 0.001; 
  rotate(angle);
  rect(0, 0, 225, 225);
  angle = angle + 0.001; 
  rotate(angle);
  rect(0, 0, 200, 200);
  angle = angle + 0.001;
  rotate(angle);
  rect(0, 0, 175, 175);
  angle = angle + 0.001;  
  rotate(angle);
  rect(0, 0, 150, 150);
  angle = angle + 0.001;  
  rotate(angle);
  rect(0, 0, 125, 125);
  angle = angle + 0.001;
  rotate(angle);
  rect(0, 0, 100, 100);
  angle = angle + 0.001;
  rotate(angle);
  rect(0, 0, 75, 75);
  angle = angle + 0.001; 
  rotate(angle);
  rect(0, 0, 50, 50);
  angle = angle + 0.001; 
  rotate(angle);
  rect(0, 0, 25, 25);
  angle = angle + 0.001; 
  
  
}