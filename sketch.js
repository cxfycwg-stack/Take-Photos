let video;
let button;
let snapshots = [];

function setup() {

  createCanvas(320, 240);
  background(220);
   video = createCapture(VIDEO);
   video.size(320,240);
   //video.hide();
   button = createButton('拍!')
   button.mousePressed(takesnap);
}
function takesnap(){
snapshots.push(video.get());
}

function draw() {
for(let i =0; i < snapshots.length; i++){
  tint(0,200,200,50);
  image(snapshots[i], 0,0);
}
}
