const notesContainer = document.querySelector(".notes-container");
const creatBtn = document.querySelector(".btn");
// const notes = document.querySelectorAll(".input-box");

function showNotes(){
    notesContainer.innerHTML = localStorage.getItem("notes") || "";
}
showNotes();

function updateStorage(){
    localStorage.setItem("notes", notesContainer.innerHTML);
}

creatBtn.addEventListener("click",()=>{
    let inputBox = document.createElement("p");
    let img = document.createElement("img");
    inputBox.className = "input-box";
    inputBox.setAttribute("contenteditable", true);
    img.src = "images/delete.png";
    notesContainer.appendChild(inputBox).appendChild(img);
    updateStorage();
})

notesContainer.addEventListener("click", function(e){
    if(e.target.tagName === "IMG"){
        e.target.parentElement.remove();
        updateStorage();
    } 
})
notesContainer.addEventListener("keyup", event =>{
    updateStorage();
})

document.addEventListener("keydown", event =>{
    if(event.key === "Enter"){
       document.execCommand("insertLineBreak");
       event.preventDefault(); 
    }
})
