import { funfact, intervene, KeyActions , TVController , Hands} from "./!extorters.js";

let temp = null;
let intervention = null;
const GLYPHS = '█▓▒░#@%&$?!/\\<>[]{}=+*~';
const helper_object = document.getElementById("helper-object")
const muteagent = document.getElementById("slidecheck")
const main = document.getElementById("main")
const tvimage = document.getElementById("tvimage")
const tvsection = document.getElementById("section-tv")
const channellist = [ `<video src="./finishprod.webm" alt="remake" autoplay muted >`,`<img src="./history.gif" alt="History" class="h-full w-full object-contain scale-150">`, `<img src="./chred.gif" alt="Chred" class="h-full w-full object-contain scale-125">`,`<img src="./cecesgif-cecesgifs.gif" alt="Cecesgifs" class="h-full w-full object-contain">`,`<img src="./alpha.gif" alt="Alpha" class="h-full w-full object-contain">`,`<img src="./don't-think-so-guy.gif" alt="Don't Think So Guy" class="h-full w-full object-contain">`,`<img src="./skeleton-meme-skeleton.gif" alt="Skeleton Meme Skeleton" class="h-full w-full object-contain">` ]
const beautifulhands = document.getElementById("myhand")
const audio = document.getElementById("audio")
const makesomenoice = document.querySelectorAll(".makesomenoice");
const dontclick = document.getElementById("dontclick")
let canceler = cancelshow()



// class invocations

const tvcontroller = new TVController(channellist, tvimage, tvsection , temp_intervention);
const hands = new Hands(beautifulhands);

// event listeners

muteagent.addEventListener("change", (e) => {
   audio.muted = !e.target.checked
})

document.addEventListener("keydown", (e) => {

   if (animationvalue() < 100) return;

   const action = KeyActions[e.key] || null;

   if (action) {
      switch (action) {
         case "up":
            hands.click("./ezgifup.gif");
            tvcontroller.zoomUP();
            break;
         case "down":
            hands.click("./ezgifdown.gif");
            tvcontroller.zoomDOWN();
            break;
         case "left":
            hands.click("./ezgifleft.gif");
            tvcontroller.channelchanger(-1);
            break;
         case "right":
            hands.click("./ezgifright.gif");
            tvcontroller.channelchanger(1);
            break;
         case "active":
            hands.click("./ezgifactive.gif");
            playsound("./tvon.mp3");
            if (tvcontroller.isON) {
               tvcontroller.turnOff();
            } else {
               tvcontroller.turnON();
            }
            break;   
         default:
            console.log("no action matched")
            break;
      }
   }
   else {
      temp_intervention("failure")
   }

})


main.addEventListener("scroll", () => {

   document.getElementById("tracker").innerText = `${animationvalue()}%`

   if (animationvalue() < 100) {
      reset();
   }
   else {
      showFact();
   }

})

makesomenoice.forEach((element) => {
   element.addEventListener("click",()=>{
      temp_intervention("makesomenoice")
   })
  }
)

dontclick.addEventListener("click",startheshow)

// function definitions


function startheshow(){
    let timeout = 2000
    
    if(showruner.isFinished){
       showruner.run()
    }

    canceler(timeout)
}

var showruner = {
    isFinished:true,
    cancelkey:null,
    run(){
      this.isFinished = false
      this.cancelkey = setTimeout(()=>{console.log("done with the show",this); this.isFinished = true;},4000)
    },
    stop(){
      this.isFinished = true;
      clearTimeout(this.cancelkey)
    }

}

function cancelshow(func){

  let timer;

  return (timeout)=>{
    clearTimeout(timer);
    console.log
    timer = setTimeout(()=>{ console.log("event canceled keep clicking to maintain");showruner.stop()},timeout)
  }
}

function glitchTo(el, html, ms = 700) {
    el.innerHTML = html;
    const nodes = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) nodes.push([walker.currentNode, walker.currentNode.data]);
    const t0 = performance.now();
    clearInterval(el._g);
    el._g = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / ms);
      nodes.forEach(([n, s]) => {
        n.data = [...s].map((c) => (/\s/.test(c) || Math.random() < p ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
      });
      if (p >= 1) clearInterval(el._g);
    }, 45);
}


function temp_intervention(input) {

   clearTimeout(intervention);
   clearInterval(temp)

   if (!input) return;

   const help = intervene[input];

   if (!help) return;

   helper_object.animate(
      [
         { transform: "translateX(0)" },
         { transform: "translateX(5px)" },
         { transform: "translateX(-5px)" },
         { transform: "translateX(5px)" },
         { transform: "translateX(0)" }
      ],
      {
         duration: 300,
         easing: "linear"
      }
   );

   helper_object.innerHTML = help.text;

   //console.log("intervention called with ", help)

   intervention = setTimeout(() => {
      showFact();
   }, 2000)

}


function showFact() {

   clearInterval(temp);

   helper_object.innerHTML = ("🎹use A W S D and Enter to interact with the TV")

   temp = setInterval(() => {
      const factIndex = Math.floor(Math.random() * funfact.length);
      const fact = funfact[factIndex];
      helper_object.innerHTML = fact;
   }, 5000);

}

function animationvalue() {
   
   const scrollableHeight = main.scrollHeight - main.clientHeight
   const progress = scrollableHeight > 0
      ? (main.scrollTop / scrollableHeight) * 100
      : 0

   return Math.min(100, Math.max(0, progress)).toFixed(0)
}

function playsound(src) {
   audio.src = src;
   audio.play();
}

function reset() {

   clearInterval(temp);
   clearTimeout(intervention);
   clearTimeout(hands.clear);

   tvcontroller.turnOff();
   helper_object.innerHTML = `<span class="mr-2"> ↓ </span> Scroll down`
}