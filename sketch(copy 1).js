//i first changed the background to a colour blue before i added a row of circles at the top.
//then afterwards, i wanted to have a shape to contrast the circles, thus the square in the middle.
//then, the waves came below to balance the curvature of the above circles and make the drawing more cohesive.


function setup() {
    createCanvas(500,300);
    frameRate(10);
    noFill();
}

function draw() {
    background(233, 244, 255);

    // background
    stroke(9);
    var standardDeviation = 600;
    for (var i = 0; i < 5000; i++) {
        var backDist = randomGaussian(0, standardDeviation);
        var b = createVector(backDist, random(-height, height));
        point(b.x, b.y);
    }

    // circle
    stroke(250, 174, 181);
    translate(width /20, height / 10);
    for (var i = 0; i < 5000; i++) {
        var cirDist = (max(random(0, 1), random(0, 1)) * width) / 10;
        var angle = random(0, PI * 2);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }
    // circle
    stroke(250, 174, 181);
    translate(width /5, height / 80);
    for (var i = 0; i < 5000; i++) {
        var cirDist = (max(random(0, 1), random(0, 1)) * width) / 10;
        var angle = random(0, PI * 2);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }
        // circle
    stroke(250, 174, 181);
    translate(width /5, height / 80);
    for (var i = 0; i < 5000; i++) {
        var cirDist = (max(random(0, 1), random(0, 1)) * width) / 10;
        var angle = random(0, PI * 2);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }
    // circle
    stroke(250, 174, 181);
    translate(width /5, height / 80);
    for (var i = 0; i < 5000; i++) {
        var cirDist = (max(random(0, 1), random(0, 1)) * width) / 10;
        var angle = random(0, PI * 2);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }
    // circle
    stroke(250, 174, 181);
    translate(width /5, height / 80);
    for (var i = 0; i < 5000; i++) {
        var cirDist = (max(random(0, 1), random(0, 1)) * width) / 10;
        var angle = random(0, PI * 2);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }
    // circle
    stroke(250, 174, 181);
    translate(width /5, height / 80);
    for (var i = 0; i < 5000; i++) {
        var cirDist = (max(random(0, 1), random(0, 1)) * width) / 10;
        var angle = random(0, PI * 2);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }
  // square
    push(); 
    resetMatrix(); // Fixed typo from 'rest'
    translate(width / 2, height / 2); 
    rotate(PI / 4); // Fixed: Changed PI/0 to PI/4 (45 degrees)
    stroke(215, 174, 250);
    
    for (var i = 0; i < 10500; i++) {
        var sqX = random(-120, 120); 
        var sqY = random(-120, 120);
        point(sqX, sqY);
    }
    pop(); 
    
    // wave yellow
    push();
    resetMatrix(); // Fixed typo from 'restMatrix'
    stroke(251, 255, 117);
    translate(10, height / 2 + 10);
    var amp = 20;
    for (var i = 0; i < 2000; i++) {
        var waveX = random(0, width);
        var waveY = cos((waveX / width) * (PI * 6)) * amp;
        waveY += random(-2, 10);
        point(waveX, waveY);
    }
    pop();
     // wave yellow
    push();
    resetMatrix(); // Fixed typo from 'restMatrix'
    stroke(251, 255, 117);
    translate(10, height / 1.2);
    var amp = 20;
    for (var i = 0; i < 2000; i++) {
        var waveX = random(0, width);
        var waveY = cos((waveX / width) * (PI * 6)) * amp;
        waveY += random(-2, 10);
        point(waveX, waveY);
    }
    pop();

}
