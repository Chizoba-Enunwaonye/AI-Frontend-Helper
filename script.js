let currentCode = "";

function personalize(){

let name = document.getElementById("username").value;

if(name === ""){
alert("Please enter your name");
}else{
document.getElementById("welcomeText").innerText =
"Welcome " + name + " to AI Frontend Helper";
}

}



function generateTip(){

let tips = [

"Use Flexbox or Grid for responsive layouts.",
"Keep UI components reusable.",
"Bootstrap speeds up frontend development.",
"Separate HTML, CSS and JavaScript.",
"Optimize images for better performance."

];

let randomTip = tips[Math.floor(Math.random()*tips.length)];

document.getElementById("aiTip").innerText = randomTip;

}



function navbarTool(){

currentCode = `<nav class="navbar navbar-light bg-light">
<a class="navbar-brand">Generated Navbar</a>
</nav>`;

document.getElementById("generatedContent").innerHTML = currentCode;

document.getElementById("codeDisplay").textContent = currentCode;

}



function cardTool(){

currentCode = `<div class="card">
<div class="card-body">
<h5>Generated Card</h5>
<p>This is a sample generated card.</p>
</div>
</div>`;

document.getElementById("generatedContent").innerHTML = currentCode;

document.getElementById("codeDisplay").textContent = currentCode;

}



function formTool(){

currentCode = `<form>
<input type="text" placeholder="Name" class="form-control mb-2">
<input type="email" placeholder="Email" class="form-control mb-2">
<button class="btn btn-primary">Submit</button>
</form>`;

document.getElementById("generatedContent").innerHTML = currentCode;

document.getElementById("codeDisplay").textContent = currentCode;

}



function copyCode(){

navigator.clipboard.writeText(currentCode);

alert("Code copied!");

}



function toggleDarkMode(){

document.getElementById("body").classList.toggle("dark-mode");

}