const usernameInput = document.getElementById("username");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click",function(){

    const name = usernameInput.value.trim();

    if(name === ""){
        alert("Please enter your name!");
        return;
    }

    sessionStorage.setItem("username",name);

    window.location.href = "Christmas_Tree_Studio_Page_2.html";

});

const privacyNotice = document.getElementById("privacyNotice");
const privacyAccept = document.getElementById("privacyAccept");

privacyAccept.addEventListener("click",function() {

    privacyNotice.style.display = "none";

});