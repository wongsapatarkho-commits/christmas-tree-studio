
// ===============================
// 1. Get Saved Data
// ===============================

// ดึงชื่อผู้ใช้จากหน้า 3
const savedName = sessionStorage.getItem("christmasTreeUsername");

// ดึงของตกแต่งต้นคริสต์มาส
const savedDecorations = sessionStorage.getItem("christmasTreeDecorations");


// ===============================
// 2. Select HTML Elements
// ===============================

const displayUsername = document.getElementById("display-username");

const finalDecorationLayer = document.getElementById(
    "final-decoration-layer"
);


// ===============================
// 3. Display Username
// ===============================

if (displayUsername && savedName) {
    displayUsername.textContent = savedName;
}


// ===============================
// 4. Display Christmas Decorations
// ===============================

if (finalDecorationLayer && savedDecorations) {
    finalDecorationLayer.innerHTML = savedDecorations;
}




// =====================================
// View Design Overlay
// =====================================

const viewDesignBtn = document.getElementById("view-design-btn");
const designOverlay = document.getElementById("design-overlay");
const closeDesignBtn = document.getElementById("close-design-btn");
const modalDecorationLayer = document.getElementById("modal-decoration-layer");

// Open Overlay
viewDesignBtn.addEventListener("click", function () {

    designOverlay.style.display = "flex";

    // Copy user's decorations
    modalDecorationLayer.innerHTML = finalDecorationLayer.innerHTML;

});

// Close with X Button
closeDesignBtn.addEventListener("click", function () {

    designOverlay.style.display = "none";

});

// Close when clicking outside the modal
designOverlay.addEventListener("click", function (event) {

    if (event.target === designOverlay) {
        designOverlay.style.display = "none";
    }

});

// Display Username in View Design Overlay

const modalUsername = document.getElementById("modal-username");

if (modalUsername && savedName) {
    modalUsername.textContent = savedName;
}




/* =====================================
   Back to Home Confirmation
===================================== */

const backHomeBtn = document.getElementById("back-home-btn");

backHomeBtn.addEventListener("click", function () {

    // Show warning message
    const confirmBack = confirm(
        "Warning!\n\n" +
        "If you return to Page 1, all your decorations and design data will be deleted.\n\n" +
        "Are you sure you want to continue?"
    );

    // If user confirms
    if (confirmBack) {

        // Clear all session data
        sessionStorage.clear();

        // Return to Page 1
        window.location.href = "Christmas_Tree_Studio.html";

    }

});

// =====================================
// Snow Effect
// =====================================

const snowContainer = document.getElementById("snow-container");

for (let i = 0; i < 50; i++) {

    const snow = document.createElement("div");

    snow.classList.add("snowflake");

    const size = Math.random() * 5 + 3;
    const duration = Math.random() * 8 + 7;
    const delay = Math.random() * 10;

    snow.style.width = size + "px";
    snow.style.height = size + "px";

    snow.style.left = Math.random() * 100 + "%";

    snow.style.animationDuration = duration + "s";
    snow.style.animationDelay = "-" + delay + "s";

    snowContainer.appendChild(snow);

}
