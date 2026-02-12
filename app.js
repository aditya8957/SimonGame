/* Step1. When key press then game will start and level 1 come and btnFlesh
ek game seuence track hoga and ek user sequence hoga 
when btn press then check user == game seq if true then level++ otherwise end
*/

let gameSeq = [];
let userSeq = [];

let btns = ["red","yellow","purple","blue"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");
document.addEventListener("keypress", function(){
    if(started == false){
    console.log("Game Started")
    started = true

    levelUp();
}
});

function gameFlesh(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userFlesh(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

// btnflesh and level Up:-
function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    // random button choose
    let randIdx = Math.floor(Math.random() * 3);//3 is no of index
    //random idx pr random clr choose kr lo 
    let randColor = btns[randIdx];
    let randbtn = document.querySelector(`.${randColor}`)
    // console.log(randbtn);
    // console.log(randIdx);
    // console.log(randColor);
    gameSeq.push(randColor);
    console.log(gameSeq)
    gameFlesh(randbtn);
}

function checkAns(idx){
    // console.log("current level", level)

    if(userSeq[idx] == gameSeq[idx]){
        // console.log("same value")
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp(),1000);
        }
    }else{
        h2.innerHTML = `Game Over! Your Score was <b>${level}</b>  <br> Press any key to restart.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
        document.querySelector("body").style.backgroundColor = "white";
        },150)
        reset();
    }

}

function btnPress(){
    let btn = this;  //this telss that kon sa btn pressed hua h
    userFlesh(btn);

    userColor = btn.getAttribute("id");
    // console.log(userColor)
    userSeq.push(userColor);

    checkAns(userSeq.length-1)

}

let allBtns = document.querySelectorAll(".btn") //jinke pass bhi class btn hai wo select hojayenge
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

// reset function
function reset(){
    gameSeq = [];
    userSeq = [];
    started = false;
    level = 0;
}