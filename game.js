const box= document.getElementById("box");
const bestText = document.getElementById("bestText");
const resetBtn = document.getElementById("resetBtn");

const STORAGE_KEY ="reflex_best_ms";
let mode="idle";
let timerId =null;
let startTime= 0;
let bestMs= null;

box.addEventListener("click", function () {
    if(mode==="idle"){
        mode="ready";
        box.className ="box ready";
        box.textContent ="Wait for green...";
        const delay = 1000 + Math.random() * 2500;
        timerId= setTimeout(function (){
            box.className="box go";
            mode="go";
            box.textContent="Click Now!";
            startTime =performance.now();

        },delay);
    }else if( mode==="ready"){
        clearTimeout(timerId);
        box.className="box";
        timerId=null;
        mode="idle";
        box.textContent = "Too Early! Click to start";
    }else if(mode==="go"){
        const ms=Math.round(performance.now() - startTime);
        if(bestMs===null || ms< bestMs){
            bestMs=ms;
            localStorage.setItem(STORAGE_KEY, String(bestMs));
            bestText.textContent="Best: " + bestMs + " ms";
            box.className="box";

        }
        mode="idle";
        box.textContent= ms + "ms - Click to play again";

    }
});
resetBtn.addEventListener("click",function (){
    clearTimeout(timerId);
    timerId=null;
    mode="idle";
    bestMs=null;
    localStorage.removeItem(STORAGE_KEY);
    bestText.textContent = "Best: --";
    box.className= "box";
    box.textContent = "Click to Start";
});