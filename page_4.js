
// ======================================
// 0. ตรวจสอบ Username ก่อนเข้า Page 3
// ======================================

const savedName = sessionStorage.getItem("username");

if (!savedName || savedName.trim() === "") {
    window.location.replace("Christmas_Tree_Desing.html");
}

// แสดงชื่อผู้ใช้บนหน้า 3
const displayUsername = document.getElementById("display-username");

if (displayUsername && savedName) {
    displayUsername.textContent = savedName;
}

// ======================================
// เลือก Element ที่ต้องใช้งาน
// ======================================

const decorations = document.querySelectorAll(".decoration-item");
const decorationLayer = document.getElementById("decoration-layer");
const trashBin = document.getElementById("trash-bin");
const sizeSlider = document.getElementById("decoration-size");
const sizeValue = document.getElementById("size-value");

// Finish Design Settings
const finishDesignButton = document.querySelector(".finish-design-btn");

const decorationCountMessage = document.getElementById(
    "decoration-count-message"
);

const MIN_DECORATIONS = 6;
// ======================================
// 1. Drag Start
// ======================================

if (decorationLayer) {
    decorations.forEach(item => {
        item.setAttribute("draggable", "true");

        item.addEventListener("dragstart", function(event) {
            const light = event.currentTarget.querySelector(".light-preview");
            const image = event.currentTarget.querySelector(".decoration-image");

            let dragData;

            if (light) {
                dragData = { type: "light" };
            } else if (image) {
                dragData = {
                    type: "image",
                    src: image.getAttribute("src"),
                    alt: image.getAttribute("alt") || "Christmas decoration"
                };
            } else {
                event.preventDefault();
                return;
            }

            event.dataTransfer.clearData();
            event.dataTransfer.setData(
                "text/plain",
                JSON.stringify(dragData)
            );

            event.dataTransfer.effectAllowed = "copy";
        });
    });
}

// ======================================
// 2. Drag Over
// ======================================

if (decorationLayer) {
    decorationLayer.addEventListener("dragover", function(event) {
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
    });
}

// ======================================
// 3. Drop Decoration
// ======================================

if (decorationLayer) {
    decorationLayer.addEventListener("drop", function(event) {
        event.preventDefault();

        let dragData;

        try {
            dragData = JSON.parse(
                event.dataTransfer.getData("text/plain")
            );
        } catch {
            return;
        }

        if (!dragData) return;

        const rect = decorationLayer.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        // ตรวจสอบว่าปล่อยภายในพื้นที่ต้นไม้หรือไม่
        if (
            x < 0 ||
            y < 0 ||
            x > rect.width ||
            y > rect.height
        ) {
            return;
        }

        // สร้างของตกแต่ง: รูปภาพ PNG หรือไฟประดับ
        let newDecoration;

        if (dragData.type === "image") {
            newDecoration = document.createElement("img");

            newDecoration.className =
                "placed-decoration placed-image";

            newDecoration.src = dragData.src;
            newDecoration.alt =
                dragData.alt || "Christmas decoration";

            newDecoration.draggable = false;
            newDecoration.style.width = "40px";
            newDecoration.style.height = "40px";

            // แจ้งเตือนกรณี path รูปภาพไม่ถูกต้อง
            newDecoration.addEventListener("error", function() {
                console.error("ไม่พบไฟล์รูปภาพ:", dragData.src);
                newDecoration.remove();
            }, { once: true });

        } else if (dragData.type === "light") {
            newDecoration = document.createElement("span");

            newDecoration.className =
                "placed-decoration placed-light";

            newDecoration.style.fontSize = "40px";

        } else {
            return;
        }

        newDecoration.style.left =
            (x / rect.width * 100) + "%";

        newDecoration.style.top =
            (y / rect.height * 100) + "%";

        decorationLayer.appendChild(newDecoration);
    });
}

// ======================================
// 4. Select, Move, Delete and Resize
// ======================================

let selectedDecoration = null;
let isDragging = false;

let dragStartX = 0;
let dragStartY = 0;
let initialX = 0;
let initialY = 0;

// =====================================
// 4.1 Change Light Color
// =====================================

const lightColors = document.querySelectorAll(".light-color");

lightColors.forEach(button => {

    button.addEventListener("click", function() {

        if (
            !selectedDecoration ||
            !selectedDecoration.classList.contains("placed-light")
        ) {
            return;
        }

        const color = this.dataset.color;

        selectedDecoration.style.setProperty(
            "--light-color",
            color
        );

    });

});

// =====================================
// 4.2 Select and Start Drag
// =====================================

if (decorationLayer) {
    decorationLayer.addEventListener("pointerdown", function(event) {

        const target = event.target instanceof Element
            ? event.target.closest(".placed-decoration")
            : null;

        if (!target) {

            if (selectedDecoration) {
                selectedDecoration.classList.remove(
                    "selected-decoration"
                );
            }

            selectedDecoration = null;
            isDragging = false;

            return;
        }

        event.preventDefault();

        if (selectedDecoration) {
            selectedDecoration.classList.remove(
                "selected-decoration"
            );
        }

        selectedDecoration = target;

        selectedDecoration.classList.add(
            "selected-decoration"
        );

        isDragging = true;

        dragStartX = event.clientX;
        dragStartY = event.clientY;

        const layerRect =
            decorationLayer.getBoundingClientRect();

        const itemRect =
            selectedDecoration.getBoundingClientRect();

        initialX = (
            itemRect.left + itemRect.width / 2 - layerRect.left
        ) / layerRect.width * 100;

        initialY = (
            itemRect.top + itemRect.height / 2 - layerRect.top
        ) / layerRect.height * 100;

    });
}

// =====================================
// 5. Move Decoration
// =====================================

document.addEventListener("pointermove", function(event) {

    if (!selectedDecoration || !isDragging) return;

    const rect = decorationLayer.getBoundingClientRect();

    const deltaX = event.clientX - dragStartX;
    const deltaY = event.clientY - dragStartY;

    // คำนวณตำแหน่งใหม่
    const newX = Math.max(
        0,
        Math.min(initialX + deltaX / rect.width * 100, 100)
    );

    const newY = Math.max(
        0,
        Math.min(initialY + deltaY / rect.height * 100, 100)
    );

    selectedDecoration.style.left = newX + "%";
    selectedDecoration.style.top = newY + "%";

    // ตรวจสอบว่ากำลังลากอยู่เหนือถังขยะหรือไม่
    if (!trashBin) return;

    const trashRect = trashBin.getBoundingClientRect();

    const isOverTrash =
        event.clientX >= trashRect.left &&
        event.clientX <= trashRect.right &&
        event.clientY >= trashRect.top &&
        event.clientY <= trashRect.bottom;

    trashBin.classList.toggle("drag-over", isOverTrash);

});

// =====================================
// 6. Finish Drag / Delete Decoration
// =====================================

function finishDecorationDrag(event) {

    if (!isDragging) return;

    if (trashBin) {

        const trashRect = trashBin.getBoundingClientRect();

        const isOverTrash =
            event.clientX >= trashRect.left &&
            event.clientX <= trashRect.right &&
            event.clientY >= trashRect.top &&
            event.clientY <= trashRect.bottom;

        if (selectedDecoration && isOverTrash) {

            selectedDecoration.remove();
            selectedDecoration = null;

            if (sizeSlider && sizeValue) {
                sizeValue.textContent =
                    sizeSlider.value + " px";
            }

        }

        trashBin.classList.remove("drag-over");

    }

    isDragging = false;

}

document.addEventListener("pointerup", finishDecorationDrag);
document.addEventListener("pointercancel", finishDecorationDrag);

// ======================================
// 7. Resize Selected Decoration
// ======================================

if (sizeSlider) {

    if (sizeValue) {
        sizeValue.textContent =
            sizeSlider.value + " px";
    }

    sizeSlider.addEventListener("input", function() {

        const size = Number(this.value);

        if (sizeValue) {
            sizeValue.textContent = size + " px";
        }

        if (
            !selectedDecoration ||
            !Number.isFinite(size)
        ) {
            return;
        }

        // รูปภาพปรับด้วย width/height ส่วนไฟใช้ font-size
        if (selectedDecoration.classList.contains("placed-image")) {

            selectedDecoration.style.width = size + "px";
            selectedDecoration.style.height = size + "px";

        } else {

            selectedDecoration.style.fontSize = size + "px";

        }

    });

}

// ======================================
// 8. Snow Effect
// ======================================

const snowContainer =
    document.getElementById("snow-container");

if (snowContainer) {

    for (let i = 0; i < 50; i++) {

        const snowflake =
            document.createElement("div");

        snowflake.classList.add("snowflake");

        // Random horizontal position
        snowflake.style.left =
            Math.random() * 100 + "%";

        // Random size
        const size = Math.random() * 4 + 2;

        snowflake.style.width = size + "px";
        snowflake.style.height = size + "px";

        // Random speed
        snowflake.style.animationDuration =
            Math.random() * 8 + 12 + "s";

        // Random delay
        snowflake.style.animationDelay =
            Math.random() * 5 + "s";

        snowContainer.appendChild(snowflake);

    }

}


// =====================================
// 8. Check Minimum Decoration Items
// =====================================

function updateFinishDesignButton() {

    if (!finishDesignButton || !decorationLayer) return;

    const decorationCount = decorationLayer.querySelectorAll(
        ".placed-decoration"
    ).length;

    if (decorationCount >= MIN_DECORATIONS) {

        finishDesignButton.classList.remove("is-disabled");
        finishDesignButton.setAttribute("aria-disabled", "false");

        if (decorationCountMessage) {
            decorationCountMessage.textContent =
                "Great! Your tree is ready to finish.";
        }

    } else {

        finishDesignButton.classList.add("is-disabled");
        finishDesignButton.setAttribute("aria-disabled", "true");

        if (decorationCountMessage) {
            decorationCountMessage.textContent =
                `You need ${MIN_DECORATIONS - decorationCount} more items to finish your design.`;
        }
    }
}


// =====================================
// 8.1 Observe Decoration Changes
// =====================================

if (decorationLayer) {

    const decorationObserver = new MutationObserver(function () {
        updateFinishDesignButton();
    });

    decorationObserver.observe(decorationLayer, {
        childList: true,
        subtree: true
    });
}


// =====================================
// 8.2 Finish Design and Save Data
// =====================================

if (finishDesignButton) {

    finishDesignButton.addEventListener("click", function(event) {

        event.preventDefault();

        const decorationCount = decorationLayer
            ? decorationLayer.querySelectorAll(".placed-decoration").length
            : 0;

        // ตรวจสอบจำนวนของตกแต่ง
        if (decorationCount < MIN_DECORATIONS) {

            updateFinishDesignButton();

            alert(
                `Please add ${MIN_DECORATIONS - decorationCount} more decorations before finishing!`
            );

            return;
        }

        // ตรวจสอบ Username
        if (!savedName || savedName.trim() === "") {

            alert("Username not found. Please return to the homepage.");

            return;
        }

        // บันทึก Username
        sessionStorage.setItem(
            "christmasTreeUsername",
            savedName
        );

        // บันทึกของตกแต่งทั้งหมด
        sessionStorage.setItem(
            "christmasTreeDecorations",
            decorationLayer.innerHTML
        );

        // บันทึกสถานะการออกแบบ
        sessionStorage.setItem(
            "christmasTreeCompleted",
            "true"
        );

        // ไปยังหน้า Congratulations
        window.location.href = "Christmas_Tree_Studio_Page_4.html";

    });
}


// =====================================
// 8.3 Initial Check
// =====================================

updateFinishDesignButton();


// =====================================
// 9. Touch Support - Mobile Decoration
// =====================================

// เก็บข้อมูลของตกแต่งที่ผู้ใช้แตะเลือก
let selectedPaletteData = null;

// ตรวจสอบว่าเป็นอุปกรณ์ที่รองรับการสัมผัสหรือไม่
const isTouchDevice = window.matchMedia(
    "(hover: none) and (pointer: coarse)"
).matches;


// 9.1 แตะเลือกของตกแต่งจากแถบด้านข้าง
if (isTouchDevice) {

    decorations.forEach(item => {

        item.addEventListener("pointerdown", function(event) {

            if (event.pointerType !== "touch") return;

            event.preventDefault();
            event.stopPropagation();

            const light = item.querySelector(".light-preview");
            const image = item.querySelector(".decoration-image");

            if (light) {

                selectedPaletteData = {
                    type: "light"
                };

            } else if (image) {

                selectedPaletteData = {
                    type: "image",
                    src: image.getAttribute("src"),
                    alt: image.getAttribute("alt") || "Christmas decoration"
                };

            }

            // แสดงกรอบให้รู้ว่ากำลังเลือกชิ้นไหน
            decorations.forEach(decoration => {
                decoration.style.outline = "none";
            });

            item.style.outline = "3px solid #eeb043";

        });

    });


    // 9.2 แตะพื้นที่ต้นไม้เพื่อวางของตกแต่ง
    decorationLayer.addEventListener("pointerdown", function(event) {

        if (event.pointerType !== "touch") return;

        if (!selectedPaletteData) return;

        // ถ้าแตะของตกแต่งที่วางอยู่แล้ว ไม่สร้างชิ้นใหม่
        if (
            event.target instanceof Element &&
            event.target.closest(".placed-decoration")
        ) {
            return;
        }

        event.preventDefault();

        const rect = decorationLayer.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        // สร้างของตกแต่ง
        let newDecoration;

        if (selectedPaletteData.type === "image") {

            newDecoration = document.createElement("img");

            newDecoration.className =
                "placed-decoration placed-image";

            newDecoration.src = selectedPaletteData.src;
            newDecoration.alt = selectedPaletteData.alt;

            newDecoration.draggable = false;

            newDecoration.style.width = "40px";
            newDecoration.style.height = "40px";

        } else if (selectedPaletteData.type === "light") {

            newDecoration = document.createElement("span");

            newDecoration.className =
                "placed-decoration placed-light";

            newDecoration.style.fontSize = "40px";

        }

        if (!newDecoration) return;

        // กำหนดตำแหน่งบนต้นไม้
        newDecoration.style.left =
            (x / rect.width * 100) + "%";

        newDecoration.style.top =
            (y / rect.height * 100) + "%";

        decorationLayer.appendChild(newDecoration);

        // ยกเลิกการเลือกหลังวางสำเร็จ
        selectedPaletteData = null;

        decorations.forEach(item => {
            item.style.outline = "none";
        });

    });

}
