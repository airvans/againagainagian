import {
  funfact,
  intervene,
  KeyActions,
  TVController,
  Hands,
} from "./!extorters.js";

let temp = null;
let intervention = null;
const GLYPHS = "█▓▒░#@%&$?!/\\<>[]{}=+*~";
const helper_object = document.getElementById("helper-object");
const muteagent = document.getElementById("slidecheck");
const main = document.getElementById("main");
const tvimage = document.getElementById("tvimage");
const tvsection = document.getElementById("section-tv");
const channellist = [
  `<video src="./finishprod.webm" alt="remake" autoplay muted >`,
  `<img src="./history.gif" alt="History" class="h-full w-full object-contain scale-150">`,
  `<img src="./chred.gif" alt="Chred" class="h-full w-full object-contain scale-125">`,
  `<img src="./cecesgif-cecesgifs.gif" alt="Cecesgifs" class="h-full w-full object-contain">`,
  `<img src="./alpha.gif" alt="Alpha" class="h-full w-full object-contain">`,
  `<img src="./don't-think-so-guy.gif" alt="Don't Think So Guy" class="h-full w-full object-contain">`,
  `<img src="./skeleton-meme-skeleton.gif" alt="Skeleton Meme Skeleton" class="h-full w-full object-contain">`,
];
const beautifulhands = document.getElementById("myhand");
const audio = document.getElementById("audio");
const makesomenoice = document.querySelectorAll(".makesomenoice");
const dontclick = document.getElementById("dontclick");
const home = document.getElementById("section-home")
const lines = home.querySelectorAll("p")
const veil1 = document.getElementById("veil-1")
const veil2 = document.getElementById("veil-2")
const veil3 = document.getElementById("veil-3")
const mobile_buttons = document.getElementById("mobile-tv-buttons")
const popups = localStorage.getItem("popups");
const restore = home.innerHTML
let canceler = cancelshow();
const script = [
  {
    callback(){
      home.classList.add("veil-glitch")
      veil1.classList.add("veil-line")
      veil2.classList.add("veil-heavy")
      this.text.forEach((value,index)=>{
            glitchTo(lines[index],value,700)
       })
    },
    text: [
      `Hi, I'm Evan`,
      "I hide things under the web",
      "stop asking questions<br />never questions me<br />respect my authoritah",
    ],
  },
  {
    callback(){
      this.text.forEach((value,index)=>{
            glitchTo(lines[index],value,700)
       })
    },
    text: [
      `Hi, I'm not 💨🚚 `,
      "I know you're still clicking",
      "Curious little bugger, aren’t you, Not gonna lie it's not worth your time <br /> for the end is just the beginning ",
    ],
  },
  {
    callback(){
      this.text.forEach((value,index)=>{
            glitchTo(lines[index],value,700)
       })
    },
    text: [
      `Hi, I'm still Evan`,
      "I guess you dont listen",
      "there is no back button, there was never a back button<br /> maybe the real treasure was the journey all along(Bulls**t)",
    ],
  },
  {
    callback(){
      this.text.forEach((value,index)=>{
            glitchTo(lines[index],value,700)
       })
    },
    text: ["no no no", "NO NO NO NO NO", "no no no no no no no no no"],
    heavy: true,
  },
  {callback(){
      if (!veil3.matches(":popover-open"))veil3.showPopover()
  },},
];
const restoreline = [
  `Hi, I'm <span class="lora-111">Evan</span>`,
  "I build things for the web",
  `I'm a full-stack developer, blending logic and artistry to conjure
        <br />
        digital experiences that captivate and inspire`,
]

if (popups && popups.length > 0) {
  dontclick.classList.remove("hidden");
}

// class invocations

const tvcontroller = new TVController(
  channellist,
  tvimage,
  tvsection,
  temp_intervention,
);
const hands = new Hands(beautifulhands);

// event listeners

muteagent.addEventListener("change", (e) => {
  audio.muted = !e.target.checked;
});

mobile_buttons.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    formobile(action)
  });
});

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
        console.log("no action matched");
        break;
    }
  } else {
    temp_intervention("failure");
  }
});

main.addEventListener("scroll", () => {
  document.getElementById("tracker").innerText = `${animationvalue()}%`;

  if (animationvalue() < 100) {
    reset();
  } else {
    showFact();
  }
});

makesomenoice.forEach((element) => {
  element.addEventListener("click", () => {
    temp_intervention("makesomenoice");
  });
});

dontclick.addEventListener("click", startheshow);

// function definitions

function startheshow() {
  let timeout = 700;

  if (showruner.isFinished) {
    showruner.run();
  }
  
  canceler(timeout);
}

var showruner = {
  isFinished: true,
  cancelkey: null,
  count:0,
  run() {
    this.isFinished = false;
    this.cancelkey = setInterval(() => {

       if(this.count >= script.length){
          this.stop();
          return;
       }

       script[this.count].callback();

       this.count++;

    }, 2000);

  },
  stop() {
    clearInterval(this.cancelkey);
    restoreall()
    this.count = 0
    this.isFinished = true;
  },
};

function cancelshow(func) {
  let timer;

  return (timeout) => {
    clearTimeout(timer);
    console.log;
    timer = setTimeout(() => {
      console.log("event canceled keep clicking to maintain");
      showruner.stop();
    }, timeout);
  };
}

function glitchTo(el, html, ms = 700) {
  el.innerHTML = html;
  const nodes = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walker.nextNode())
    nodes.push([walker.currentNode, walker.currentNode.data]);
  const t0 = performance.now();
  clearInterval(el._g);
  el._g = setInterval(() => {
    const p = Math.min(1, (performance.now() - t0) / ms);
    nodes.forEach(([n, s]) => {
      n.data = [...s]
        .map((c) =>
          /\s/.test(c) || Math.random() < p
            ? c
            : GLYPHS[(Math.random() * GLYPHS.length) | 0],
        )
        .join("");
    });
    if (p >= 1) clearInterval(el._g);
  }, 45);
}

function restoreall() {

    if(veil3.matches(":popover-open")){
      console.log("veil3 popover is open, closing it")
      veil3.hidePopover()
    }

    home.classList.remove("veil-glitch")
    veil1.classList.remove("veil-line")
    veil2.classList.remove("veil-heavy")

    restoreline.forEach((line, index) => {
      glitchTo(lines[index], line, 700);
    });

}

function temp_intervention(input) {
  clearTimeout(intervention);
  clearInterval(temp);

  if (!input) return;

  const help = intervene[input];

  if (!help) return;

  helper_object.animate(
    [
      { transform: "translateX(0)" },
      { transform: "translateX(5px)" },
      { transform: "translateX(-5px)" },
      { transform: "translateX(5px)" },
      { transform: "translateX(0)" },
    ],
    {
      duration: 300,
      easing: "linear",
    },
  );

  helper_object.innerHTML = help.text;

  //console.log("intervention called with ", help)

  intervention = setTimeout(() => {
    showFact();
  }, 2000);
}

function showFact() {
  clearInterval(temp);

  helper_object.innerHTML = "🎹use A W S D and Enter to interact with the TV";

  temp = setInterval(() => {
    const factIndex = Math.floor(Math.random() * funfact.length);
    const fact = funfact[factIndex];
    helper_object.innerHTML = fact;
  }, 5000);
}

function animationvalue() {
  const scrollableHeight = main.scrollHeight - main.clientHeight;
  const progress =
    scrollableHeight > 0 ? (main.scrollTop / scrollableHeight) * 100 : 0;

  return Math.min(100, Math.max(0, progress)).toFixed(0);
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
  helper_object.innerHTML = `<span class="mr-2"> ↓ </span> Scroll down`;
}

function formobile(action){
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
        console.log("no action matched");
        break;
    }
  } else {
    temp_intervention("failure");
  }
}
