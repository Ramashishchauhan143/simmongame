// let gameseq=[];
// let userseq=[];
// let started = false;
// let level= 0;
// let h2= document.querySelector("h2");
// let btns= ["yellow","red","purple","green"];
// document.addEventListener("keydown",function(){
//     if(started==false){
//     console.log("game stated");
//     started=true; 
//     }
// });



// function btnflash(btn) {
//     btn.classList.add("flash");
//     setTimeout(function() {
//         btn.classList.remove("flash");
//     }, 500);
// }



// function levelUp(){
//     level++;
//     h2.innerText = `Level ${level}`;

//     let raninx=Math.floor(Math.random()*4);
//     let rancolor=btns[raninx];
//     let randbtn=document.querySelector('.${rancolor}');
//     btnflash(randbtn);

// }

let gameseq = [];
let userseq = [];
let started = false;
let level = 0;
let h2 = document.querySelector("h2");
let btns = ["yellow", "red", "purple", "green"];

document.addEventListener("keydown", function () {
  if (started == false) {
    console.log("game started");
    started = true;
    levelUp();
  }
});

function gameflash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 500);
}

function levelUp() {
  userseq=[];
  level++;
  h2.innerText = `Level ${level}`;
  let raninx = Math.floor(Math.random() * 4);
  let rancolor = btns[raninx];
  let randbtn = document.querySelector(`.${rancolor}`);
  gameflash(randbtn);
  gameseq.push(rancolor);
  console.log(gameseq); 
}
function userbtnflash(btn) {
  btn.classList.add("userbtnflash");
  setTimeout(function () {
    btn.classList.remove("userbtnflash");
  }, 500);
}

function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}    
function checkAns(currentIndex){
    // console.log("curr level",level);
    // // let inx=level-1;
    if (userseq[currentIndex]===gameseq[currentIndex]){
        if(userseq.length===gameseq.length){
            setTimeout(levelUp,1000);
        }

    }else{
        h2.innerHTML=`game over! your score was <b>${level}</b> <br> press any key to start again`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },400);
        reset();
    }
}

// function checkAns(currentIndex) {
//   if (userseq[currentIndex] === gameseq[currentIndex]) {
//     // check if user finished full sequence
//     if (userseq.length === gameseq.length) {
//       setTimeout(levelUp, 1000);
//     }
//   } else {
//     h2.innerText = `Game Over! Press any key to start again`;
//     reset();
//   }
// }


function btnpress(){
   console.log (this);
   let btn= this;
   userbtnflash(btn); 
   let usercolor=btn.getAttribute("id");
   console.log(usercolor);
   userseq.push(usercolor);
   checkAns(userseq.length-1 );
}

let allbtn= document.querySelectorAll(".btn");
for(btn of allbtn){
    btn.addEventListener("click",btnpress);
}

