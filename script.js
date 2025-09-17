//create audio context
const audioCtx=new(window.AudioContext || window.webkitAudioContext)();

//Select all piano keys
const keys=document.querySelectorAll(".key");

keys.forEach(key=>{
     key.addEventListener("click",()=>{
          let frequenct=parseFloat(key.getAttribute("data-freq"));
          playNote(frequency);
     });
});

function playNote(freq){
     const osc=audioCtx.createOscillator();
     const gainNode=audioCtx.createGain();

     osc.type="sine";
     osc.frequency.value=freq

     osc.connect(gainNode);
     gainNode.connect(audioCtx.destination);

     osc.start();

     gainNode.gain.setValueAtTime(1,audioCtx.currentTime);
     gainNode.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.5);
     osc.stop(audioCtx.currentTime+0.5);
}