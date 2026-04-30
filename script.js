const board = document.getElementById("board");
const infoTurn = document.getElementById("infoTurn");

let player = 1;
let selected = null;

let pieces = [

    // PLAYER 1
    {x:0,y:0,type:"rook",player:1,icon:"🛡️"},
    {x:1,y:0,type:"knight",player:1,icon:"🐎"},
    {x:2,y:0,type:"bishop",player:1,icon:"🧙"},
    {x:3,y:0,type:"queen",player:1,icon:"👸"},
    {x:4,y:0,type:"king",player:1,icon:"👑"},
    {x:5,y:0,type:"bishop",player:1,icon:"🧙"},
    {x:6,y:0,type:"knight",player:1,icon:"🐎"},
    {x:7,y:0,type:"rook",player:1,icon:"🛡️"},

    {x:0,y:1,type:"pawn",player:1,icon:"⚔️"},
    {x:1,y:1,type:"pawn",player:1,icon:"⚔️"},
    {x:2,y:1,type:"pawn",player:1,icon:"⚔️"},
    {x:3,y:1,type:"pawn",player:1,icon:"⚔️"},
    {x:4,y:1,type:"pawn",player:1,icon:"⚔️"},
    {x:5,y:1,type:"pawn",player:1,icon:"⚔️"},
    {x:6,y:1,type:"pawn",player:1,icon:"⚔️"},
    {x:7,y:1,type:"pawn",player:1,icon:"⚔️"},

    // PLAYER 2
    {x:0,y:7,type:"rook",player:2,icon:"🛡️"},
    {x:1,y:7,type:"knight",player:2,icon:"🐎"},
    {x:2,y:7,type:"bishop",player:2,icon:"🧙"},
    {x:3,y:7,type:"queen",player:2,icon:"👸"},
    {x:4,y:7,type:"king",player:2,icon:"👑"},
    {x:5,y:7,type:"bishop",player:2,icon:"🧙"},
    {x:6,y:7,type:"knight",player:2,icon:"🐎"},
    {x:7,y:7,type:"rook",player:2,icon:"🛡️"},

    {x:0,y:6,type:"pawn",player:2,icon:"⚔️"},
    {x:1,y:6,type:"pawn",player:2,icon:"⚔️"},
    {x:2,y:6,type:"pawn",player:2,icon:"⚔️"},
    {x:3,y:6,type:"pawn",player:2,icon:"⚔️"},
    {x:4,y:6,type:"pawn",player:2,icon:"⚔️"},
    {x:5,y:6,type:"pawn",player:2,icon:"⚔️"},
    {x:6,y:6,type:"pawn",player:2,icon:"⚔️"},
    {x:7,y:6,type:"pawn",player:2,icon:"⚔️"}
];

function draw(){
    board.innerHTML="";

    for(let y=0;y<8;y++){
        for(let x=0;x<8;x++){

            let cell=document.createElement("div");
            cell.classList.add("cell");

            if((x+y)%2===0){
                cell.classList.add("white");
            } else {
                cell.classList.add("black");
            }

            let p=pieces.find(pc=>pc.x===x && pc.y===y);

            if(p){
                cell.innerHTML=p.icon;
            }

            if(selected && selected.x===x && selected.y===y){
                cell.classList.add("selected");
            }

            cell.onclick=()=>clickCell(x,y);

            board.appendChild(cell);
        }
    }

    infoTurn.innerHTML=`Giliran: Player ${player}`;
}

function clickCell(x,y){

    let p=pieces.find(pc=>pc.x===x && pc.y===y);

    if(!selected){
        if(p && p.player===player){
            selected=p;
            draw();
        }
        return;
    }

    move(selected,x,y);
    selected=null;
}

function move(p,x,y){

    let dx=Math.abs(p.x-x);
    let dy=Math.abs(p.y-y);

    let valid=false;

    if(p.type==="king"){
        valid=dx<=1 && dy<=1;
    }
    else if(p.type==="queen"){
        valid=dx===dy || dx===0 || dy===0;
    }
    else if(p.type==="rook"){
        valid=dx===0 || dy===0;
    }
    else if(p.type==="bishop"){
        valid=dx===dy;
    }
    else if(p.type==="knight"){
        valid=(dx===2 && dy===1)||(dx===1 && dy===2);
    }
    else if(p.type==="pawn"){
        if(p.player===1){
            valid=(y===p.y+1 && dx===0);
        } else {
            valid=(y===p.y-1 && dx===0);
        }
    }

    if(!valid){
        alert("Gerakan tidak valid!");
        return;
    }

    let target=pieces.find(pc=>pc.x===x && pc.y===y);

    if(target && target.player===p.player){
        alert("Tidak bisa makan teman!");
        return;
    }

    if(target){
        pieces=pieces.filter(pc=>pc!==target);

        if(target.type==="king"){
            alert(`♟ SKAK MAT! Player ${p.player} MENANG`);
        }
    }

    p.x=x;
    p.y=y;

    player = player===1 ? 2 : 1;

    draw();
}

draw();

function restartGame(){

    player = 1;
    selected = null;

    pieces = [

        // PLAYER 1
        {x:0,y:0,type:"rook",player:1,icon:"🛡️"},
        {x:1,y:0,type:"knight",player:1,icon:"🐎"},
        {x:2,y:0,type:"bishop",player:1,icon:"🧙"},
        {x:3,y:0,type:"queen",player:1,icon:"👸"},
        {x:4,y:0,type:"king",player:1,icon:"👑"},
        {x:5,y:0,type:"bishop",player:1,icon:"🧙"},
        {x:6,y:0,type:"knight",player:1,icon:"🐎"},
        {x:7,y:0,type:"rook",player:1,icon:"🛡️"},

        {x:0,y:1,type:"pawn",player:1,icon:"⚔️"},
        {x:1,y:1,type:"pawn",player:1,icon:"⚔️"},
        {x:2,y:1,type:"pawn",player:1,icon:"⚔️"},
        {x:3,y:1,type:"pawn",player:1,icon:"⚔️"},
        {x:4,y:1,type:"pawn",player:1,icon:"⚔️"},
        {x:5,y:1,type:"pawn",player:1,icon:"⚔️"},
        {x:6,y:1,type:"pawn",player:1,icon:"⚔️"},
        {x:7,y:1,type:"pawn",player:1,icon:"⚔️"},

        // PLAYER 2
        {x:0,y:7,type:"rook",player:2,icon:"🛡️"},
        {x:1,y:7,type:"knight",player:2,icon:"🐎"},
        {x:2,y:7,type:"bishop",player:2,icon:"🧙"},
        {x:3,y:7,type:"queen",player:2,icon:"👸"},
        {x:4,y:7,type:"king",player:2,icon:"👑"},
        {x:5,y:7,type:"bishop",player:2,icon:"🧙"},
        {x:6,y:7,type:"knight",player:2,icon:"🐎"},
        {x:7,y:7,type:"rook",player:2,icon:"🛡️"},

        {x:0,y:6,type:"pawn",player:2,icon:"⚔️"},
        {x:1,y:6,type:"pawn",player:2,icon:"⚔️"},
        {x:2,y:6,type:"pawn",player:2,icon:"⚔️"},
        {x:3,y:6,type:"pawn",player:2,icon:"⚔️"},
        {x:4,y:6,type:"pawn",player:2,icon:"⚔️"},
        {x:5,y:6,type:"pawn",player:2,icon:"⚔️"},
        {x:6,y:6,type:"pawn",player:2,icon:"⚔️"},
        {x:7,y:6,type:"pawn",player:2,icon:"⚔️"}
    ];

    draw();
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}