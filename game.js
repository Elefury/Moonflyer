//var cvs = document.getElementById("canvas");
var cvs = document.querySelector("canvas"); 
var ctx = cvs.getContext("2d"); //указывает вид игры - 2D;

// добавляем картинки и звуки в канвас

var background = new Image(); background.src="images/background.png";
var frontground = new Image(); frontground.src="images/fg.jpg";
var player = new Image(); player.src="images/player.png";
var upper_stalactite = new Image(); upper_stalactite.src = "images/upper_stalactite.png";
var bottom_stalactite = new Image(); bottom_stalactite.src = "images/bottom_stalactite.png";
var star = new Image(); star.src = "images/star.png";

var game_over = new Audio(); game_over.src = "sounds/end.wav";
var point1 = new Audio(); point1.src = "sounds/1point.mp3";
var point2 = new Audio(); point2.src = "sounds/2points.mp3";
var point3 = new Audio(); point3.src = "sounds/3points.mp3"; 
var point4 = new Audio(); point4.src = "sounds/4points.mp3"; 

var safe_zone=180;
var xPos=45;
var yPos=225;
var score=0;


function fly() {
    yPos -= 50;
}

document.addEventListener('keydown', function(event) {
    if (event.code == 'ArrowUp'|| event.code == 'Space' || event.code=='KeyW') {
        fly();
    }
});


//созданием массив для препятствий и первое препятствие 

var obstacle = [];
obstacle[0]= {
    x: cvs.width,
    y: -250
}

function draw () {
    ctx.drawImage(background, 0, 0);

    for (var i=0; i<obstacle.length; i++) {
    ctx.drawImage(upper_stalactite, obstacle[i].x, obstacle[i].y);
    ctx.drawImage(bottom_stalactite, obstacle[i].x, obstacle[i].y+upper_stalactite.height + safe_zone);
    obstacle[i].x-=2;
    if (obstacle[i].x==350) {
        obstacle.push({x:cvs.width, y:Math.floor(Math.random()*upper_stalactite.height)-upper_stalactite.height-50})
    }
   

    if (xPos+player.width >= obstacle[i].x && xPos <= obstacle[i].x+ upper_stalactite.width && (yPos <= obstacle[i].y+upper_stalactite.height || yPos + player.height >= obstacle[i].y+upper_stalactite.height + safe_zone) || yPos + player.height >= cvs.height || yPos  <= 0) {
        // function sleep(ms) {
        //     var time = new Date();
        //     time.setTime(time.getTime() + ms);
        //     while (new Date().getTime() < time.getTime()) {}
        // }
        // sleep(1000);
        
        game_over.play();
        var x=0;
        var ln=0;
        var num=score;
        if (num==0) {ln++;}
        while(num>=1){
            num/=10;
            ln++;
        }
        function draw_timer () { //создал таймер через многократное использование requestAnimationFrame(draw_timer);
            ctx.drawImage(background, 0, 0);
            ctx.fillStyle = "#ff0000";
            ctx.font = "28px Verdana";
            ctx.fillText("[" + "Game Over" + "]", cvs.width/2-79, cvs.height/2-60);
            ctx.fillStyle = "#DB5720";
            ctx.font = "24px Verdana";
            ctx.drawImage(star, cvs.width/2-25-8*ln, cvs.height/2-25);
            ctx.fillText("(" + score + ")", cvs.width/2+25-8*ln, cvs.height/2+7);
            x++; if (x>=100) { //через 100 проходов можно перезапускать игру
            ctx.fillStyle = "#ff0000";
            ctx.font = "16px Verdana";
            ctx.fillText("Press any key to restart", cvs.width/2-79, 475);
            document.addEventListener ("keydown", restart);
            function restart (){
                location.reload();
            }return 0;}
            requestAnimationFrame(draw_timer);
        }
        draw_timer();
        return 0;
    }


    if (obstacle[i].x==0) {
    if (obstacle[i].y<=-459) {
       score+=4;
       point4.play();
    } else if (obstacle[i].y<=-451||obstacle[i].y>=-53)  {
        score+=3;
        point3.play();
    } else if (obstacle[i].y<=-436||obstacle[i].y>=-62) {
        score+=2;
        point2.play();
    } else {
        score++;
        point1.play();
    }}





    if (obstacle[i].x%200==0) {
    console.log (obstacle[i].y);
}
    }
    ctx.drawImage(player, xPos, yPos);
    yPos+=4;
    ctx.fillStyle = "#DB5720";;
    ctx.font = "24px Verdana";
    ctx.drawImage(star, 590, 442);
    ctx.fillText("(" + score + ")", 640, 475);

    requestAnimationFrame(draw);
    if (obstacle.length > 2){  // удаляем из массива уже преодоленные препятствия
        obstacle.shift();
    }
}

bottom_stalactite.onload = draw;
