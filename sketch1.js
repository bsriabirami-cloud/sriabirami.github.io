function setup() {
  createCanvas(700, 600);
  background(90, 60, 80);
  stroke(0, 255, 0);
  noStroke();
}

function draw() {
  
  fill(150, 80, 90);
  ellipse(200, 150, 200, 200);
  
  fill(150, 20, mouseX);
  rect(400, mouseY, 200, 40);
  
  fill(50, 80, 90);
  ellipse(mouseX, mouseY, 90, 50);
  
  fill(50, mouseX, 0);
  ellipse(mouseX, 50, mouseY, 150);
  
  fill(10, 0, 90);
  rect(450, 250, mouseX, 50);
  
  fill(150, mouseY, 45);
  ellipse(mouseY, 100, 100, mouseX);
}