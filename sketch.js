let bob 
let anchor
let rl=200
let velocity
let  k= 0.01 
let gravity

function setup() {
  createCanvas(400, 400);
  bob = createVector(350,100)
  anchor = createVector(300,0)
  velocity=createVector(0,0)
  gravity = createVector(0,0.1)
  
}

function draw() {
  background(220)
  fill(45,55,20)
  line(bob.x,bob.y,anchor.x,anchor.y)
  circle(anchor.x,anchor.y,20)
  circle(bob.x,bob.y,64)
  
  
  if (mouseIsPressed){
    bob.x = mouseX
    bob.y= mouseY
    velocity.set(0,0)
  }
  
  let force= p5.Vector.sub(bob,anchor)
  let x = force.mag() - rl
  force.normalize()
  force.mult(-1*k*x);
  
  velocity.add(gravity);
  velocity.add(force);
  bob.add(velocity)
  velocity.mult(0.99)
  
}