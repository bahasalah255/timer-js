
let countsecondes = 0
let countminutes = 0
let counthours = 0
let time = null;
function Start(){
    
    countsecondes++
    if(countsecondes >= 60){
        countsecondes = 0
        countminutes++
    }
    if(countminutes >= 60){
        countminutes = 0
        countsecondes = 0
        counthours++
    }
    if(counthours >= 24){
        counthours = 0
        countminutes = 0
        countsecondes = 0
    }
    const hours = counthours.toString().padStart(2,0);
    const minutes = countminutes.toString().padStart(2,0);
    const secondes = countsecondes.toString().padStart(2,0);
    const timestring = `${hours}:${minutes}:${secondes}`;
    document.getElementById("chrono").textContent = timestring;
    document.getElementById("result").textContent = `The Timer has started ✅`
}
function StratChrono(){
    if (time !== null ) return;
    time = setInterval(Start,1000)
}
function stop(){
    
    clearInterval(time)
    time = null
    document.getElementById("result").textContent = `The Timer has stoped ✅`
}
function Reset(){
    clearInterval(time)
    time = null;
    counthours = 0
    countminutes = 0
    countsecondes = 0
     const hours = counthours.toString().padStart(2,0);
    const minutes = countminutes.toString().padStart(2,0);
    const secondes = countsecondes.toString().padStart(2,0);
    const timestring = `${hours}:${minutes}:${secondes}`;
    document.getElementById("chrono").textContent = timestring;
    document.getElementById("result").textContent = `The Timer has restarted ✅`
}

