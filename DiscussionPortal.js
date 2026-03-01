let topdiv = createtopdiv();
document.body.appendChild(topdiv);
function createtopdiv(){
    let div = document.createElement("div");
    div.className = "h-20 bg-[#0F172A] text-white text-4xl pt-5 w-full text-center font-serif font-semibold shadow-2xl transition-all hover:shadow-xl";
    div.style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.2), 0 2px 4px -1px rgba(0, 0, 0, 0.1)";
    div.style.transition = "all 0.3s ease";
    div.textContent = "DISCUSSION PORTAL";
    return div;
}
document.body.style.backgroundColor = "#F8FAFC";
document.body.style.margin = "0";
document.body.style.padding = "0";
document.body.style.fontFamily = "'Inter', sans-serif";
let maindiv=createmainDiv();
document.body.appendChild(maindiv);
function createmainDiv(){
    let div=document.createElement("div");
 div.className = "flex w-full bg-[#F8FAFC] mx-auto max-w-7xl px-4 py-6";
    div.style.minHeight = "calc(100vh - 80px)";    return div;
}
let lftdiv=createlftdiv();
maindiv.appendChild(lftdiv);
function createlftdiv(){
    let ldiv=document.createElement("div");
    ldiv.className = "w-1/2 overflow-auto pr-4";
    return ldiv;
}
let rtdiv=creatertdiv();
maindiv.appendChild(rtdiv);
function creatertdiv(){
    let rtdiv=document.createElement("div");
    rtdiv.className = "w-1/2 pl-4";
    return rtdiv;
}
let rightmaindiv=createrightmaindiv();
rtdiv.appendChild(rightmaindiv);
function createrightmaindiv(){
    let div=document.createElement("div");
   div.className = "my-4 mx-4 w-[90%] h-auto text-lg space-y-6 bg-white p-6 rounded-xl shadow-lg border border-gray-200";
    div.style.display="none";
    return div;
}
let heading=document.createElement("h1");
heading.textContent="WELCOME TO THE DISCUSSION PORTAL!"
heading.className = "text-center text-3xl mt-6 font-bold text-gray-800";
heading.style.textShadow = "0 1px 2px rgba(0, 0, 0, 0.1)";
rightmaindiv.appendChild(heading);

let line=document.createElement("h6");
line.textContent="Enter a subject and question to get started."
line.className = "text-center text-lg mt-2 text-gray-500";
rightmaindiv.appendChild(line);

let subject = createsubjectbox();
rightmaindiv.appendChild(subject);

function createsubjectbox() {
  let subject = document.createElement("input");
  subject.type = "text";
  subject.placeholder = "SUBJECT";
  subject.className = "w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all";
    subject.style.boxShadow = "0 1px 2px 0 rgba(0, 0, 0, 0.05)";
    return subject;
}

let ques = createquesbox();
rightmaindiv.appendChild(ques);
function createquesbox() {
  let quesb = document.createElement("textarea");
quesb.placeholder = "question";
  quesb.className = "w-full px-4 py-3 h-40 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-all";
    quesb.style.boxShadow = "0 1px 2px 0 rgba(0, 0, 0, 0.05)";
    return quesb;
}

let submitbtn=createsubmit();
rightmaindiv.appendChild(submitbtn);
function createsubmit(){
    let btn=document.createElement("button");
   btn.className = "w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-all transform hover:scale-[1.01] active:scale-[0.99]";
    btn.textContent = "Post Question";
    btn.style.transition = "all 0.2s ease";
    return btn;
}
let lmaindiv = createlmaindiv();
lftdiv.appendChild(lmaindiv);
function createlmaindiv(){
    let div=document.createElement("div");
  div.className = "bg-white p-4 rounded-xl shadow-md mb-4 flex justify-between items-center";
    div.style.boxShadow = "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)";
    return div;
}
let newqfbtn=createnewqfbtn();
lmaindiv.appendChild(newqfbtn);
function createnewqfbtn(){
  let btn=document.createElement("button");
    btn.className = "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer shadow transition-colors";
    btn.textContent="New Question ➕";
    return btn;
}
let srchbox=createsrchbox();
lmaindiv.appendChild(srchbox);
function createsrchbox(){
    let srch=document.createElement("input");
    srch.className = "px-4 py-2 border border-gray-300 rounded-lg w-64 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500";
srch.placeholder="SEARCH"
    return srch;
}
let savec = JSON.parse(localStorage.getItem("cards")) || [];
savec.forEach((cards,ind )=> createcards(cards.subjects,cards.questionss,ind));
submitbtn.onclick=()=>{
    let subjectvalue=subject.value.trim();
    let questionvalue=ques.value.trim();
    subject.value="";
    ques.value="";
if(!subjectvalue|| !questionvalue){
    alert("BOTH FIELDS ARE REQUIRED!");
    return;
}
 rightmaindiv.style.display="none";
 let cards = JSON.parse(localStorage.getItem("cards")) || [];
 cards.push({subjects: subjectvalue, questionss: questionvalue,responses:[],fav:false});
 localStorage.setItem("cards", JSON.stringify(cards));
createcards(subjectvalue,questionvalue,cards.length-1);
}

function createcards(subjectvalue,questionvalue,ind){
  let container=document.createElement("div");
container.className = "card bg-white p-6 rounded-xl shadow-md mb-4 cursor-pointer hover:shadow-lg transition:all transform hover:translate-y-0.5";
    container.style.border = "1px solid #E5E7EB";
    container.style.transition = "all 0.2s ease";
    
    let subjectelm=document.createElement("h2");
    subjectelm.className = "text-xl font-bold mb-2 text-gray-800";
    subjectelm.innerText=subjectvalue;

    let questionel=document.createElement("p");
    questionel.className = "text-gray-600 mb-4";
    questionel.innerText=questionvalue;

let clike = document.createElement("icon");
    let cdlike = document.createElement("icon");
    let fav = document.createElement("icon");
 let cards = JSON.parse(localStorage.getItem("cards")) || [];
  let clikecount = cards[ind].likes || 0;
  let cdlikecount = cards[ind].dislike || 0;
   clike.innerHTML = clikecount === 0 ? "👍🏻" : `👍🏻${clikecount}`;
 cdlike.innerHTML = cdlikecount === 0 ? "👎🏻" : `👎🏻${cdlikecount}`;
 fav.innerHTML="🩷";
    clike.className = "text-xl cursor-pointer";
    cdlike.className = "text-xl cursor-pointer";
    fav.className = "text-xl cursor-pointer";
let isfv = cards[ind]?.fav || false;
fav.style.filter = isfv?"brightness(1.8)" : "brightness(0.6)";
fav.onclick = () => {
    isfv = !isfv;
    fav.style.filter = isfv ? "brightness(1.8)" : "brightness(0.6)";
    let cards = JSON.parse(localStorage.getItem("cards")) || [];
    if (cards[ind]) {
        cards[ind].fav = isfv;
        localStorage.setItem("cards", JSON.stringify(cards));
    }
};
 clike.onclick = () => {
     let cards = JSON.parse(localStorage.getItem("cards")) || [];
   if (cards[ind]) {
      cards[ind].likes = (cards[ind].likes || 0) + 1;
    localStorage.setItem("cards", JSON.stringify(cards));
     clike.innerHTML = `👍🏻${cards[ind].likes}`;
        }
    };

    cdlike.onclick = () => {
        let cards = JSON.parse(localStorage.getItem("cards")) || [];
        if (cards[ind]) {
            cards[ind].dislike = (cards[ind].dislike || 0) + 1;
            localStorage.setItem("cards", JSON.stringify(cards));
            cdlike.innerHTML = `👎🏻${cards[ind].dislike}`;
        }
    };

    let likebox = document.createElement("div");
    likebox.className =  "flex items-center space-x-3";
      likebox.appendChild(fav);
    likebox.appendChild(clike);
    likebox.appendChild(cdlike);

let cmntbtn=createcmntbtn();
function createcmntbtn(){
let cmntbtn = document.createElement("button");
    cmntbtn.className = "px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 cursor-pointer shadow-inner transition-colors";
cmntbtn.textContent="COMMENTs💬";
return cmntbtn;}

    container.appendChild(subjectelm);
    container.appendChild(questionel);
    container.appendChild(likebox);
    container.appendChild(cmntbtn)
    lftdiv.appendChild(container);

    cmntbtn.onclick=()=>{
      rightmaindiv.style.display="none";
      createresponesection(subjectelm,questionel,ind);
    }

}

newqfbtn.onclick=()=>{
 rtdiv.innerHTML = "";
  rtdiv.appendChild(rightmaindiv);
  rightmaindiv.style.display = "inline-block";

}
function createresponesection(subjectelm,questionel,ind){
rtdiv.innerHTML = "";
rtdiv.appendChild(rightmaindiv); 
rightmaindiv.style.display = "none";

  let responsediv=document.createElement("div");
   responsediv.className="border-2 h-full w-full";
  

  let qh=document.createElement("h1");
  qh.textContent="QUESTION";
    qh.className="font-[TIMES_NEW_ROMAN] mt-3 ml-3 text-3xl text-[#0D47A1]";

  let qbox=document.createElement("div");
    qbox.className="border-3 h-20 mt-3 ml-3 w-100";

  let subj=document.createElement("h3");
    subj.textContent=subjectelm.textContent;
    subj.className="font-[TIMES_NEW_ROMAN] text-xl text-center text-[#1976D2]";
    qbox.appendChild(subj);

let qu=document.createElement("p");
    qu.textContent=questionel.textContent;
    qu.className="ml-3 text-[#374151]";
    qbox.appendChild(qu);

let resolvebtn = document.createElement("button");
    resolvebtn.className = "h-10 w-32 border-2 mt-4 ml-110 bg-[#1976D2] text-white text-lg rounded hover:bg-[#1565C0] cursor-pointer";
resolvebtn.textContent="RESOLVE";

resolvebtn.onclick=()=>{
  if(!confirm("ARE U SURE U WANT TO RESOLVE/DELETE THIS QUESTION !!")){
    return;
  }
let cards = JSON.parse(localStorage.getItem("cards")) || [];
cards.splice(ind, 1);
localStorage.setItem("cards", JSON.stringify(cards));
location.reload();
}
let rh=document.createElement("h1");
  rh.textContent="RESPONSE";
    rh.className="font-[TIMES_NEW_ROMAN] ml-3 text-3xl text-[#0D47A1]";

let rbox=document.createElement("div");
    rbox.className="border-0  mt-3 ml-3 w-120 overflow-auto";

  let cards = JSON.parse(localStorage.getItem("cards")) || [];
  if (cards[ind]?.responses) {

    cards[ind].responses.forEach(res => {
      let box = document.createElement("div");
     box.className = "border p-2 rounded bg-[#F3F4F6]";
      let cname = document.createElement("h3");
      cname.className = "font-semibold text-blue-900";
      cname.textContent = res.name;
      let ctext = document.createElement("p");
      ctext.textContent = res.comment;
      let timeElem = document.createElement("p");
timeElem.className = "text-sm text-gray-500 ml-85";
timeElem.innerText = timeago(res.time);
box.appendChild(timeElem);
      let likebtn=document.createElement("icon");
      let likeby=res.likes || 0;
      if(likeby === 0){
        likebtn.innerHTML="👍🏻";
      }
      else{
    likebtn.innerHTML=`👍🏻${likeby}`;}
            likebtn.className="cursor-pointer ml-80 text-xl text-[#1976D2]";
    let dlikebtn=document.createElement("icon");
    let dlikeby=res.dislike || 0;
    if(dlikeby===0){
        dlikebtn.innerHTML=`👎🏻`;
      }
      else{
    dlikebtn.innerHTML=`👎🏻${dlikeby}`;}
            dlikebtn.className="cursor-pointer ml-3 text-xl text-[#6B7280]";
      box.appendChild(cname);
      box.appendChild(ctext);
      box.appendChild(likebtn);
       box.appendChild(dlikebtn);
      rbox.appendChild(box);

likebtn.onclick = () => {
    let cards = JSON.parse(localStorage.getItem("cards")) || [];
    if (cards[ind] && cards[ind].responses) {
   cards[ind].responses.forEach((resp, i) => {
   if (resp.name === res.name && resp.comment === res.comment) {
  resp.likes = (resp.likes || 0) + 1;
  localStorage.setItem("cards", JSON.stringify(cards));
likebtn.innerHTML = `👍🏻${resp.likes}`;}
        });
    }
};
dlikebtn.onclick = () => {
    let cards = JSON.parse(localStorage.getItem("cards")) || [];
    if (cards[ind] && cards[ind].responses) {
   cards[ind].responses.forEach((resp, i) => {
   if (resp.name === res.name && resp.comment === res.comment) {
  resp.dislike = (resp.dislike || 0) + 1;
  localStorage.setItem("cards", JSON.stringify(cards));
dlikebtn.innerHTML = `👎🏻${resp.dislike}`;}
        });
    }
};
  });
  }

  let arh=document.createElement("h1");
  arh.textContent="ADD RESPONSE";
    arh.className="font-[TIMES_NEW_ROMAN] ml-3 mt-2 text-3xl text-[#0D47A1]";

  let addrespbox=createaddresponse(rbox,ind);

 

  responsediv.appendChild(qh);
  responsediv.appendChild(qbox);
  responsediv.appendChild(resolvebtn);
  responsediv.appendChild(rh);
  responsediv.appendChild(rbox);
  responsediv.appendChild(arh);
  responsediv.appendChild(addrespbox);
  rtdiv.appendChild(responsediv);
}

function createaddresponse(rbox,ind) {
    let box = document.createElement("div");
    box.className = " mt-2 ml-3  p-3";

    let addname = document.createElement("input");
    addname.type = "text";
    addname.placeholder = "ENTER NAME";
    addname.className = "h-10 w-72 border-2 mt-2 px-3 text-lg rounded border-[#B0BEC5] text-[#374151]";
    box.appendChild(addname);

    let cmnt = document.createElement("textarea");
    cmnt.placeholder = "ENTER YOUR COMMENT";
    cmnt.className = "h-24 w-full border-2 mt-3 px-3 py-2 text-base rounded resize-none border-[#B0BEC5] text-[#374151]";
    box.appendChild(cmnt);

    let cmbtn = document.createElement("button");
    cmbtn.className = "h-10 w-36 mt-3 bg-[#1976D2] text-white text-lg rounded hover:bg-[#1565C0] cursor-pointer";
    cmbtn.textContent = "COMMENT!";
    box.appendChild(cmbtn);

    cmbtn.onclick = () => {
    let namev = addname.value.trim();
    let cmntv = cmnt.value.trim();
    if (!namev || !cmntv) {
      alert("Please enter both name and comment");
      return;
    }
    
    let box = document.createElement("div");
        box.className = "border p-2 rounded bg-gray-100";
   let timest = new Date().toISOString();
let timeElem = document.createElement("p");
timeElem.className = "text-sm text-gray-500 ml-85";
timeElem.innerText = timeago(timest);

    let cname = document.createElement("h3");
    cname.className = "font-semibold text-blue-900";
    cname.textContent = namev;
    let ctext = document.createElement("p");
    ctext.textContent = cmntv;

    let likebtn=document.createElement("icon");
        likebtn.innerHTML="👍🏻";
    likebtn.className="cursor-pointer ml-80 text-xl";
    let dlikebtn=document.createElement("icon");
        dlikebtn.innerHTML=`👎🏻`;
    dlikebtn.className="cursor-pointer ml-3 text-xl";
box.appendChild(timeElem);
    box.appendChild(cname);
    box.appendChild(ctext);
    box.appendChild(likebtn);
    box.appendChild(dlikebtn);
    rbox.appendChild(box);
    let cards = JSON.parse(localStorage.getItem("cards")) || [];
  if (cards[ind]) {
    if (!cards[ind].responses) cards[ind].responses = [];
    cards[ind].responses.push({ name: namev, comment: cmntv, likes: 0, dislike: 0,favlike:0,fav:false,time:timest});
    localStorage.setItem("cards", JSON.stringify(cards));
  }

   likebtn.onclick = () => {
    let cards = JSON.parse(localStorage.getItem("cards")) || [];
    if (cards[ind] && cards[ind].responses) {
      cards[ind].responses.forEach(resp => {
        if (resp.name === namev && resp.comment === cmntv) {
          resp.likes = (resp.likes || 0) + 1;
          localStorage.setItem("cards", JSON.stringify(cards));
          likebtn.innerHTML = `👍🏻${resp.likes}`;
        }
      });
    }
  };

   dlikebtn.onclick = () => {
    let cards = JSON.parse(localStorage.getItem("cards")) || [];
    if (cards[ind] && cards[ind].responses) {
      cards[ind].responses.forEach(resp => {
        if (resp.name === namev && resp.comment === cmntv) {
        resp.dislike = (resp.dislike || 0) + 1;
    localStorage.setItem("cards", JSON.stringify(cards));
          dlikebtn.innerHTML = `👎🏻${resp.dislike}`;
        }
      });
    }
  };

    addname.value = "";
    cmnt.value = "";
  };

    return box;
}

srchbox.oninput=()=>{
   let word = srchbox.value.trim();
   let allcards = lftdiv.querySelectorAll(".card");

  allcards.forEach(card => {
    let s=card.querySelector("h2").innerText;
    let q=card.querySelector("p").innerText;

    if (s.includes(word) || q.includes(word)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}


function timeago(time) {
const seconds = Math.floor((new Date() - new Date(time)) / 1000);
if (seconds < 60)
   return `few seconds ago`;
const minutes = Math.floor(seconds / 60);
if (minutes < 60) 
  return `${minutes} minutes ago`;
const hours = Math.floor(minutes / 60);
if (hours < 24) 
  return `${hours} hours ago`;
const days = Math.floor(hours / 24);
return `${days} days ago`;
}