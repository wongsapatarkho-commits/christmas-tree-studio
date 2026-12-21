
// ======================================
// 1. ตรวจสอบ Username
// ======================================

function checkUsername() {

    const savedName = sessionStorage.getItem("username");

    if (!savedName || savedName.trim() === "") {

        // กลับไปหน้าแรก
        window.location.replace("Christmas_Tree_Studio.html");

        return false;
    }

    return true;
}


// ======================================
// 2. แสดง Username
// ======================================

if (checkUsername()) {

    const displayUsername = document.getElementById("display-username");

    const savedName = sessionStorage.getItem("username");

    displayUsername.textContent = savedName;

}


// ======================================
// 3. ปุ่ม Start Design
// ======================================

const startDesign = document.getElementById("startDesign");


startDesign.addEventListener("click", function() {

    if (!checkUsername()) return;

    // เริ่มเอฟเฟกต์จางออก
    document.body.classList.add("fade-out");

    // รอให้เอฟเฟกต์ทำงานก่อนเปลี่ยนหน้า
    setTimeout(function() {
        window.location.href = "Christmas_Tree_Studio_Page_3.html";
    }, 500);

});
