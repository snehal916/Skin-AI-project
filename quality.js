
const qualityImage = document.getElementById("qualityImage");
const qualityPreview = document.getElementById("qualityPreview");
const previewSection = document.getElementById("qualityPreviewSection");
const resultsSection = document.getElementById("qualityResults");

const checkButton = document.getElementById("checkQuality");
const resetButton = document.getElementById("resetQuality");

let selectedQualityFile = null;


// 1. Select Image
qualityImage.addEventListener("change", function () {

    const file = qualityImage.files[0];

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        qualityImage.value = "";
        return;
    }

    if (file.size > 8 * 1024 * 1024) {
        alert("Image size must be less than 8 MB.");
        qualityImage.value = "";
        return;
    }

    selectedQualityFile = file;

    const reader = new FileReader();

    reader.onload = function (event) {
        qualityPreview.src = event.target.result;
        previewSection.style.display = "block";
        resultsSection.style.display = "none";
    };

    reader.readAsDataURL(file);
});


// 2. Check Image Quality
checkButton.addEventListener("click", function () {

    if (!selectedQualityFile) {
        alert("Please select an image first.");
        return;
    }

    const image = new Image();

    image.onload = function () {

        const width = image.width;
        const height = image.height;

        // File information
        document.getElementById("fileName").textContent =
            selectedQualityFile.name;

        document.getElementById("fileFormat").textContent =
            selectedQualityFile.type || "Unknown";

        document.getElementById("fileSize").textContent =
            (selectedQualityFile.size / 1024).toFixed(2) + " KB";

        document.getElementById("imageDimensions").textContent =
            width + " × " + height + " pixels";

        // Calculate average brightness
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        canvas.width = 100;
        canvas.height = 100;

        context.drawImage(image, 0, 0, 100, 100);

        const imageData = context.getImageData(0, 0, 100, 100);
        const pixels = imageData.data;

        let totalBrightness = 0;

        for (let i = 0; i < pixels.length; i += 4) {

            const red = pixels[i];
            const green = pixels[i + 1];
            const blue = pixels[i + 2];

            const brightness =
                (red + green + blue) / 3;

            totalBrightness += brightness;
        }

        const averageBrightness = totalBrightness / 10000;

        let brightnessText;

        if (averageBrightness < 70) {
            brightnessText = "Too Dark";
        }
        else if (averageBrightness > 200) {
            brightnessText = "Too Bright";
        }
        else {
            brightnessText = "Normal";
        }

        document.getElementById("imageBrightness").textContent =
            brightnessText + " (" + averageBrightness.toFixed(1) + ")";

        // Basic resolution feedback
        let feedback;

        if (width < 300 || height < 300) {
            feedback = "Low resolution. Try a larger image.";
        }
        else if (averageBrightness < 70 || averageBrightness > 200) {
            feedback = "Check lighting and upload a clearer image.";
        }
        else {
            feedback = "Basic checks passed. Review the image manually.";
        }

        document.getElementById("qualityFeedback").textContent =
            feedback;

        resultsSection.style.display = "block";
    };

    image.onerror = function () {
        alert("Unable to read this image. Please select another file.");
    };

    image.src = qualityPreview.src;
});


// 3. Reset Image
resetButton.addEventListener("click", function () {

    qualityImage.value = "";
    qualityPreview.src = "";

    selectedQualityFile = null;

    previewSection.style.display = "none";
    resultsSection.style.display = "none";
});
