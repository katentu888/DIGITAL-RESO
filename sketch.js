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

    //// top line
    //stroke(0, 157, 244);
    //for (var i = 0; i < 500; i++) {
    //    var lineX = random(80, 350);
    //    var lineY = random(20 - 10, 20 + 10);
    //    point(lineX, lineY);
    //}

    //// bottom line
    //for (var i = 0; i < 2000; i++) {
    //    var lineX = random(80, 350);
    //    var lineY = random(320 - 10, 320 + 10);
    //    point(lineX, lineY);
    //}

    //// left & right lines
    //for (var i = 0; i < 1000; i++) {
    //    var leftLineX = random(90 - 10, 90 + 10);
    //    var leftLineY = max(random(10, 330), random(10, 330));
    //    point(leftLineX, leftLineY);

    //    var rightLineX = random(340 - 10, 340 + 10);
    //    var rightLineY = max(random(10, 330), random(10, 330));
    //    point(rightLineX, rightLineY);
    //}

    //// square shadow
    //stroke(126, 145, 115);
    //for (var i = 0; i < 5000; i++) {
    //    var sqBX = min(random(100, 250), random(100, 250));
    //    var sqBY = max(random(80, 230), random(80, 230));
    //    push();
    //    rotate(-PI / 8);
    //    point(sqBX, sqBY);
    //    pop();
    //}

    
    // wave yellow
    //push();
    //stroke(215, 174, 250);
    //translate(1, height / 1);
    //var amp = 20;
    //for (var i = 0; i < 5000; i++) {
    //    var waveX = random(0, width);
    //    var waveY = cos((waveX / width) * PI * 6) * amp;
    //    waveY += random(-15, 15);
    //    point(waveX, waveY);
    //}
    //pop();
}
