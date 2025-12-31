const screens=document.querySelectorAll(".screen");
const music=document.getElementById("music");

function go(id){
  screens.forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function openGift(){
  music.play();
  go("password");
}

/* password */
const pass=document.getElementById("pass");
const boxes=document.querySelectorAll(".pin-box");

pass.addEventListener("input",()=>{
  boxes.forEach((b,i)=>{
    b.textContent=pass.value[i]?"💖":"";
  });
});

function checkPass(){
  if(pass.value==="130442"){
    go("menu");
  }else{
    document.getElementById("error").innerText="รหัสไม่ถูกนะ 🥺";
  }
}

/* love time */
const start=new Date(2025,8,8);

setInterval(()=>{
  const now=new Date();
  const diff=now-start;

  const days=Math.floor(diff/86400000);
  const h=Math.floor(diff/3600000)%24;
  const m=Math.floor(diff/60000)%60;
  const s=Math.floor(diff/1000)%60;

  document.getElementById("days").innerText=days;
  d.innerText=days;
  document.getElementById("h").innerText=h;
  document.getElementById("m").innerText=m;
  document.getElementById("s").innerText=s;
},1000);
function focusPass(){
  document.getElementById("pass").focus();
}

const questions = [
  {
    q: "เราไปเที่ยวด้วยกันครั้งแรกที่ไหน?",
    a: ["ภูเขา", "ทะเล", "คาเฟ่", "ดูหนัง"],
    correct: 2
  },
  {
    q: "อาหารมื้อแรกที่เค้าทำให้เธอกิน?",
    a: ["ผัดผัก", "ผัดกะเพรา", "สปาเก็ตตี้", "ยำวุ้นเส้น"],
    correct: 1
  },
  {
    q: "วงดนตรีที่เราชอบเหมือนกัน?",
    a: ["Tattoo color", "Potato", "Cocktail", "ETC"],
    correct: 2
  },
  {
    q: "สถานที่ที่เราตกลงเป็นแฟนกัน?",
    a: ["เชียงใหม่", "น้ำตก", "พัทยา", "เขาใหญ่"],
    correct: 3
  },
  {
    q: "อยากจะข้ามปีใหม่ไปกับเค้าในทุก ๆ ปีไหมครับ?",
    a: ["อยากมากที่สุด", "อยากมากที่สุดๆๆ", "อยากมากที่สุดๆๆๆๆ", "ทุกข้อเลย 💖"],
    correct: -1
  }
];

let qIndex = 0;

function showQuestion(){
  document.getElementById("q-title").innerText = `คำถามที่ ${qIndex + 1}`;
  document.getElementById("q-text").innerText = questions[qIndex].q;
  document.getElementById("q-msg").innerText = "";

  const btns = document.querySelectorAll(".option");
  btns.forEach((btn, i) => {
    btn.innerText = questions[qIndex].a[i];
    btn.disabled = false;
  });

  document.querySelector(".options").style.display = "grid";
}

function answer(choice){
  const msg = document.getElementById("q-msg");

  const isLastFree =
    questions[qIndex].correct === -1;

  if(isLastFree || choice === questions[qIndex].correct){
    msg.innerText = "💖 ถูกต้องแล้ว เก่งมากเลย";
    msg.style.color = "#6fcf97";

    qIndex++;

    setTimeout(() => {
      if(qIndex < questions.length){
        showQuestion();
      }else{
        document.getElementById("q-title").innerText = "🎉 เก่งมากเลย 💖";
        document.getElementById("q-text").innerText =
          "แฟนเค้าเก่งที่สุดเลย\nขอบคุณที่อยู่ข้ามปีไปด้วยกันนะ 🤍";
        msg.innerText = "รักทับทิมที่สุดเลย 💕";
        msg.style.color = "#f29ab2";
        document.querySelector(".options").style.display = "none";
      }
    }, 800);

  }else{
    msg.innerText = "🥺 ยังไม่ถูกน้า ลองใหม่อีกครั้งนะ";
    msg.style.color = "#e86b8a";
  }
}

/* โหลดคำถามเมื่อเปิดหน้า */
document.addEventListener("DOMContentLoaded", showQuestion);

let memIndex = 0;

const memoryTexts = [
  {
    title:"💖 ครั้งแรกที่เราได้เจอกัน",
    text:"วันนี้เป็นวันที่เราได้เจอกันตัวจริงครั้งแรก เค้าตื่นเต้นมากเลยนะ เป็นวันที่เค้ามีความสุขมาก แต่ว่าเธอป่วยจนเค้าต้องเช็ดตัวให้ทั้งคืนเลย"
  },
  {
    title:"🌸 เราไปทะเลด้วยกันครั้งแรก",
    text:"เป็นทริปที่สนุกมากกก ทุกครั้งที่ไปกับเธอจะเป็นการเที่ยวที่มีความสุขที่สุดเลย "
  },
  {
    title:"📸 วันที่เราตกลงเป็นแฟนกัน",
    text:"เค้าตั้งใจจะทำเซอร์ไพรส์ขอเธอเป็นแฟน แต่เธอก็รู้ทันตลอด แต่สุดท้ายเธอก็ตกลงเป็นแฟน เป็นวันที่เค้าดีใจมากกก"
  },
  {
    title:"💞 ออกกำลังกายด้วยกัน",
    text:"ถึงจะเดือนเดียว แต่เป็นกิจกรรมที่สนุกมากก ได้เทรนเธอออกกำลังกาย จำได้เลยว่าปวดตัวกลับบ้านทุกวันเลย"
  },
  {
    title:"💞 เชียงใหม่ครั้งแรกด้วยกันนน",
    text:"เป็นทริปที่เค้าชอบมากกก ได้ไปเชียงใหม่ด้วยกัน สนุกสุดๆ สวยสุดๆ เกิดเรื่องเฉียดตายด้วยกันเลยทีเดียว55555"
  },
  {
    title:"💞 ทุกวันครบรอบ",
    text:"เราจะไปกินกุ้งถังด้วยกันทุกๆวันครบรอบเลย ของโปรดของเธอเลย อร่อยสุดๆ"
  },
  {
    title:"💞 คู่รักนักถ่ายรูป",
    text:"ไม่ว่าที่ไหนมีตู้ถ่ายรูป เราจะต้องถ่ายกันตลอด เสียเงินไปกับตู้เยอะมาก แต่ก็ชอบเพราะได้ถ่ายด้วยกัน"
  },
  {
    title:"💞 เชฟประจำตัว",
    text:"เธอรู้ว่าเค้าชอบทำอาหารมาก ความฝันของเค้าคืออยากเป็นเชฟเลย เวลาเค้าทำอาหารให้คนที่รักเค้ามีความสุขมากๆ และเธอก็ชมตลอดว่าอาหารที่เค้าทำอร่อยสุดๆ ดีใจนะที่ได้ทำอาหารให้เธอกิน"
  },
  {
    title:"💞 ต่อไป ไม่มีจบ",
    text:"เราไว้ไปเที่ยวด้วยกันอีกหลายๆที่เลยนะ อยู่ด้วยกันไปตลอดเลย ขอบคุณที่อยู่ข้างๆคอยให้กำลังใจในวันที่เค้าล้ม รักทับทิมนะ"
  }
];

function slideMemories(dir){
  const track = document.getElementById("memoriesTrack");
  const viewport = document.querySelector(".memories-viewport");
  const caption = document.getElementById("memoryCaption");

  const maxIndex = memoryTexts.length - 1;

  memIndex += dir;
  if(memIndex < 0) memIndex = 0;
  if(memIndex > maxIndex) memIndex = maxIndex;

  track.style.transform =
    `translateX(-${viewport.clientWidth * memIndex}px)`;

  caption.classList.add("fade");

  setTimeout(()=>{
    document.getElementById("captionTitle").innerText =
      memoryTexts[memIndex].title;
    document.getElementById("captionText").innerText =
      memoryTexts[memIndex].text;
    caption.classList.remove("fade");
  },300);
}
function openLightbox(img){
  const box = document.getElementById("lightbox");
  const boxImg = document.getElementById("lightboxImg");

  boxImg.src = img.src;
  box.classList.add("show");
}

function closeLightbox(){
  document.getElementById("lightbox").classList.remove("show");
}
let musicStarted = false;

function openGift() {
  const music = document.getElementById("bgMusic");

  if (!musicStarted) {
    music.volume = 0.4;   // ปรับความดังได้
    music.play();
    musicStarted = true;
  }

  // เปลี่ยนหน้าไป Password หรือ Menu
  go('password'); // หรือ go('menu')
}



