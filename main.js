document.addEventListener("DOMContentLoaded", () => {

const $ = (id) => document.getElementById(id);

//============================
// Live Preview
//============================

const inputName = $("input-name");
const inputTitle = $("input-title");
const inputEmail = $("input-email");
const inputSummary = $("input-summary");
const inputSkills = $("input-skills");

const viewName = $("view-name");
const viewTitle = $("view-title");
const viewEmail = $("view-email");

function updatePreview(){

    if(viewName) viewName.textContent =
    inputName.value || "Your Name";

    if(viewTitle) viewTitle.textContent =
    inputTitle.value || "Professional Title";

    if(viewEmail)
    viewEmail.innerHTML =
    `<i class="fa-solid fa-envelope"></i> ${
        inputEmail.value || "example@gmail.com"
    }`;

}

[inputName,inputTitle,inputEmail].forEach(input=>{
    if(input)
    input.addEventListener("input",()=>{
        updatePreview();
        saveData();
    });
});

// Summary Preview

if(inputSummary){

inputSummary.addEventListener("input",()=>{

let section=document.querySelector(".resume-section p");

if(section)
section.textContent=inputSummary.value;

saveData();

});

}

//============================
// Skills
//============================

if(inputSkills){

inputSkills.addEventListener("keyup",()=>{

const grid=document.querySelector(".skills-visual-grid");

if(!grid) return;

grid.innerHTML="";

inputSkills.value
.split(",")
.map(skill=>skill.trim())
.filter(skill=>skill!="")
.forEach(skill=>{

const row=document.createElement("div");

row.className="skill-row";

row.innerHTML=`
<span>${skill}</span>
<div class="bar-fill" style="width:${70+Math.random()*25}%"></div>
`;

grid.appendChild(row);

});

saveData();

});

}

//============================
// AI Skill Chips
//============================

document.querySelectorAll(".chip").forEach(chip=>{

chip.addEventListener("click",()=>{

let value=chip.textContent.replace("+","").trim();

if(!inputSkills.value.includes(value)){

if(inputSkills.value!="")
inputSkills.value+=", ";

inputSkills.value+=value;

inputSkills.dispatchEvent(new Event("keyup"));

}

});

});

//============================
// AI Summary
//============================

const generateBtn=$("generate-summary");

if(generateBtn){

generateBtn.onclick=()=>{

inputSummary.value=
"Passionate software developer with strong problem-solving skills, hands-on experience in web development, modern JavaScript technologies, responsive UI design, and creating scalable applications. Seeking opportunities to contribute innovative solutions while continuously learning new technologies.";

inputSummary.dispatchEvent(new Event("input"));

};

}

//============================
// Theme Toggle
//============================

const themeBtn=$("theme-toggle");

if(themeBtn){

themeBtn.onclick=()=>{

document.body.classList.toggle("dark-theme");

themeBtn.innerHTML=document.body.classList.contains("dark-theme")
?
'<i class="fa-solid fa-sun"></i> Light Mode'
:
'<i class="fa-solid fa-moon"></i> Dark Mode';

};

}

//============================
// Template Switcher
//============================

const templateSelector=$("template-selector");

if(templateSelector){

templateSelector.onchange=()=>{

const resume=$("resume-preview");

resume.className="resume-paper";

resume.classList.add(templateSelector.value);

};

}

//============================
// Accent Color
//============================

document.querySelectorAll(".color-swatch").forEach(btn=>{

btn.onclick=()=>{

document.querySelectorAll(".color-swatch")
.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

document.documentElement.style.setProperty(
"--primary",
btn.dataset.color
);

};

});

//============================
// Profile Image
//============================

const imageInput=$("profile-image");

if(imageInput){

imageInput.onchange=(e)=>{

const file=e.target.files[0];

if(!file) return;

const reader=new FileReader();

reader.onload=function(){

let img=document.querySelector(".resume-photo");

if(!img){

img=document.createElement("img");

img.className="resume-photo";

document.querySelector(".resume-header")
.prepend(img);

}

img.src=reader.result;

};

reader.readAsDataURL(file);

};

}

//============================
// Download PDF
//============================

const pdfBtn=$("download-pdf-btn");

if(pdfBtn){

pdfBtn.onclick=()=>{

html2pdf().from($("resume-preview")).save("Resume.pdf");

};

}

//============================
// Print
//============================

document.querySelector(".action-btn")?.addEventListener("click",()=>{

window.print();

});

//============================
// Share
//============================

const actionBtns=document.querySelectorAll(".action-btn");

if(actionBtns[1]){

actionBtns[1].onclick=()=>{

if(navigator.share){

navigator.share({

title:"AI Resume",

text:"Check my Resume",

url:location.href

});

}else{

alert("Sharing not supported.");

}

};

}

//============================
// Copy Link
//============================

if(actionBtns[2]){

actionBtns[2].onclick=()=>{

navigator.clipboard.writeText(location.href);

alert("Resume link copied.");

};

}

//============================
// Export JSON
//============================

const exportBtn=$("btn-export");

if(exportBtn){

exportBtn.onclick=()=>{

const data={

name:inputName.value,

title:inputTitle.value,

email:inputEmail.value,

summary:inputSummary.value,

skills:inputSkills.value

};

const blob=new Blob(

[JSON.stringify(data,null,2)],

{type:"application/json"}

);

const a=document.createElement("a");

a.href=URL.createObjectURL(blob);

a.download="resume.json";

a.click();

};

}

//============================
// Import JSON
//============================

const importBtn=$("btn-import");

if(importBtn){

importBtn.onclick=()=>{

const file=document.createElement("input");

file.type="file";

file.accept=".json";

file.onchange=e=>{

const reader=new FileReader();

reader.onload=()=>{

const data=JSON.parse(reader.result);

inputName.value=data.name||"";
inputTitle.value=data.title||"";
inputEmail.value=data.email||"";
inputSummary.value=data.summary||"";
inputSkills.value=data.skills||"";

updatePreview();

inputSummary.dispatchEvent(new Event("input"));

inputSkills.dispatchEvent(new Event("keyup"));

};

reader.readAsText(e.target.files[0]);

};

file.click();

};

}

//============================
// Auto Save
//============================

function saveData(){

const data={

name:inputName.value,
title:inputTitle.value,
email:inputEmail.value,
summary:inputSummary.value,
skills:inputSkills.value

};

localStorage.setItem(
"resumeData",
JSON.stringify(data)
);

}

function loadData(){

const data=JSON.parse(localStorage.getItem("resumeData"));

if(!data) return;

inputName.value=data.name||"";
inputTitle.value=data.title||"";
inputEmail.value=data.email||"";
inputSummary.value=data.summary||"";
inputSkills.value=data.skills||"";

updatePreview();

inputSummary.dispatchEvent(new Event("input"));

inputSkills.dispatchEvent(new Event("keyup"));

}

loadData();

//============================
// Reset
//============================

$("btn-reset")?.addEventListener("click",()=>{

if(confirm("Reset Resume?")){

localStorage.removeItem("resumeData");

location.reload();

}

});

//============================
// Undo Redo
//============================

document.getElementById("btn-undo")?.addEventListener("click",()=>{

document.execCommand("undo");

});

document.getElementById("btn-redo")?.addEventListener("click",()=>{

document.execCommand("redo");

});

//============================
// View Buttons
//============================

document.querySelectorAll(".view-btn").forEach((btn,index)=>{

btn.onclick=()=>{

document.querySelectorAll(".view-btn")
.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

const preview=document.querySelector(".resume-scroll-container");

preview.classList.remove("desktop","tablet","mobile");

if(index==0) preview.classList.add("desktop");

if(index==1) preview.classList.add("tablet");

if(index==2) preview.classList.add("mobile");

};

});

updatePreview();

});