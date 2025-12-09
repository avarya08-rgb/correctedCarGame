var car;
var road, blocksGroup;;
var road2;
var bg;
var spawnBlocks;
function preload(){
    SUNimg=loadImage("car.jpeg");
    roadimg=loadImage("road - Copy.jpeg");
    road2img=loadImage("road - Copy.jpeg");
    blockimg=loadImage("block.jpeg");
    coneimg=loadImage("cone.jpeg");
    bgimg=loadImage("cargbg.webp");
    leftimg=loadImage("left.png");
    rightimg=loadImage("right.png");
}
function setup(){
    createCanvas(windowWidth,windowHeight);
     bg=createSprite(800,500,1200,1200);
     road=createSprite(790,450,100,height+1000);

   road2=createSprite(763,1200,100,height+1000);
    car=createSprite(780,625,20,20);
   car.addImage("img", SUNimg);
    road.addImage("img", roadimg);
    road.x=width/2
   road2.addImage("img", road2img);
    bg.addImage("img", bgimg);
    wallInv=createSprite(350,25,5,height+1000);
    wall2Inv=createSprite(1220,25,5,height+1000);
    left=createSprite(140,630,10,10);
    right=createSprite(1430,630,10,10);
    
    left.addImage("img", leftimg);
    right.addImage("img", rightimg);
    left.scale=0.6;
    right.scale=0.6;
    car.scale=1;
    road.scale=5.2;
   road2.scale=5.2;
    bg.scale=3.35;
car.depth=road2.depth;
    blocksGroup = new Group();
    
   
    
    
}
function draw(){
    background("gray");
    road2.depth=road.depth;
   road2.depth=road2.depth+1;
  // road2.velocityY=7;
    road.velocityY=7;
    if (road.y>400){
    road.y=road.width/2;
    }
    
    if (keyDown("left")){
    car.x=car.x-150;
    }
    if (keyDown("right")){
    car.x=car.x+120;
    }
    car.collide(wallInv);
    car.collide(wall2Inv);
     drawSprites();
    spawnBlocks();
   
    
}
function spawnBlocks(){
    if (frameCount%130 == 0){
     var block = createSprite(0, 50, 20, 20);
    block.x=random(450,1000);
    block.addImage("img",blockimg);
    block.scale=0.75;
   block.velocityY=7;
  //  block.depth=road.depth+1;
  block.depth=road2.depth;
    road.depth=+1;
     block.lifetime = 300;

        blocksGroup.add(block);
    }
}