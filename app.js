let gameseq = [];
let userseq = [];

let btns = ["yellow", "blue", "red", "purple"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("Game Started!!!");
        started = true;

        levelup();
    }
})

function btnflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 1000)

}
function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 1000)

}

function levelup() {


    userseq = [];
    level++;
    h2.innerText = `level${level}`;
    let radidx = Math.floor(Math.random() * btns.length);
    let radcolor = btns[radidx];
    let radbtn = document.querySelector(`.${radcolor}`);
    gameseq.push(radcolor);
    console.log(gameseq);
    // console.log(radidx);
    // console.log(radcolor);
    //     console.log(radbtn);


    btnflash(radbtn);



}
function checkAns(idx) {

    if (userseq[idx] == gameseq[idx]) {
        if (userseq.length == gameseq.length) {
            setTimeout(levelup, 1000);
        }
    }
    else {
        h2.innerHTML = `Game over!! Your score was <b>${level}</b> <br /> Press any key to start over`;
        reset();
    }

}
function btnpress() {
    // console.log(this);
    let btn = this;
    userflash(btn);
    let usercolor = btn.getAttribute("id");
    userseq.push(usercolor);

    checkAns(userseq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
    btn.addEventListener("click", btnpress);
}

function reset() {
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
}
