"use strict";
const button = document.querySelector("#clickButton");
let audio;
function clickSound() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audio ||= new Audio();
    const play = () => {
      const t = audio.currentTime;
      const osc = audio.createOscillator();
      const amp = audio.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1450, t);
      osc.frequency.exponentialRampToValueAtTime(340, t + .035);
      amp.gain.setValueAtTime(.0001, t);
      amp.gain.exponentialRampToValueAtTime(.3, t + .002);
      amp.gain.exponentialRampToValueAtTime(.0001, t + .045);
      osc.connect(amp);
      amp.connect(audio.destination);
      osc.start(t);
      osc.stop(t + .05);
      osc.onended = () => {osc.disconnect();amp.disconnect();};
    };
    if(audio.state === "running") play();
    else audio.resume().then(play).catch(() => {});
  } catch (_) { /* Sound availability varies with device settings. */ }
}
button.addEventListener("click", () => {
  clickSound();
  const on = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(on));
  button.textContent = on ? "On" : "Tap me";
});
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(console.warn);
}
