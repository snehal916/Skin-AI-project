
// Get HTML elements
const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");
const previewContainer = document.getElementById("previewContainer");
const analyzeBtn = document.getElementById("analyzeBtn");
const clearBtn = document.getElementById("clearBtn");
const uploadArea = document.getElementById("uploadArea");

// Store selected image information
let selectedFile = null;
let imageData = null;


// 1. Select Image
imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    if (!file) {
        return;
    }

    // Validate image format
    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file.");
        imageInput.value = "";
        return;
    }

    // Validate image size (8 MB)
    if (file.size > 8 * 1024 * 1024) {
        alert("Image size must be less than 8 MB.");
        imageInput.value = "";
        return;
    }

    selectedFile = file;

    // Read image file
    const reader = new FileReader();

    reader.onload = function (event) {

        imageData = event.target.result;

        // Show image preview
        imagePreview.src = imageData;
        previewContainer.style.display = "block";

        // Enable analyze button
        analyzeBtn.disabled = false;
    };

    reader.readAsDataURL(file);
});


// 2. Drag and Drop Image
uploadArea.addEventListener("dragover", function (event) {
    event.preventDefault();
    uploadArea.classList.add("drag-over");
});

uploadArea.addEventListener("dragleave", function () {
    uploadArea.classList.remove("drag-over");
});

uploadArea.addEventListener("drop", function (event) {

    event.preventDefault();
    uploadArea.classList.remove("drag-over");

    const file = event.dataTransfer.files[0];

    if (!file) {
        return;
    }

    // Validate image format
    if (!file.type.startsWith("image/")) {
        alert("Please drop a valid image file.");
        return;
    }

    // Validate image size
    if (file.size > 8 * 1024 * 1024) {
        alert("Image size must be less than 8 MB.");
        return;
    }

    selectedFile = file;

    // Update file input
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    imageInput.files = dataTransfer.files;

    const reader = new FileReader();

    reader.onload = function (event) {

        imageData = event.target.result;

        imagePreview.src = imageData;
        previewContainer.style.display = "block";

        analyzeBtn.disabled = false;
    };

    reader.readAsDataURL(file);
});


// 3. Clear Selected Image
clearBtn.addEventListener("click", function () {

    selectedFile = null;
    imageData = null;

    imageInput.value = "";
    imagePreview.src = "";

    previewContainer.style.display = "none";
    analyzeBtn.disabled = true;

    localStorage.removeItem("skinaiImage");
});


// 4. Analyze Image and Save History
analyzeBtn.addEventListener("click", function () {

    if (!selectedFile || !imageData) {
        alert("Please select an image first.");
        return;
    }

    // Save uploaded image
    localStorage.setItem("skinaiImage", imageData);

    // Get existing history
    let history = JSON.parse(localStorage.getItem("skinaiHistory")) || [];

    // Create new history record
    const record = {
        id: Date.now(),
        image: imageData,
        fileName: selectedFile.name,
        date: new Date().toLocaleString()
    };

    // Add latest record at the beginning
    history.unshift(record);

    // Save history
    localStorage.setItem("skinaiHistory", JSON.stringify(history));

    // Go to result page
    window.location.href = "result.html";
});


// Initial button state
analyzeBtn.disabled = true;
