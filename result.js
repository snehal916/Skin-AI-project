
const uploadedImage = document.getElementById("uploadedImage");

const imageMessage = document.getElementById("imageMessage");


// Display Uploaded Image

const savedImage = localStorage.getItem("skinaiImage");

if (savedImage) {

    uploadedImage.src = savedImage;

    imageMessage.innerText = "Your selected image is displayed above.";

} else {

    uploadedImage.style.display = "none";

    imageMessage.innerText =
        "No uploaded image found. Please upload an image first.";

}


// Download Demo Report

const downloadButton = document.getElementById("downloadReport");

downloadButton.addEventListener("click", function () {

    const report = `
SKINAI - SKIN DISEASE DETECTION

--------------------------------

SAMPLE PREDICTION RESULT

Disease: Psoriasis

Demo Confidence Score: 78.6%

Top 3 Sample Predictions:

1. Psoriasis - 78.6%
2. Eczema - 12.4%
3. Fungal Infection - 5.2%

--------------------------------

IMPORTANT:

This report contains illustrative sample data.

It is not an actual machine learning prediction
and must not be used for medical diagnosis.

Please consult a qualified dermatologist.
`;

    const blob = new Blob([report], {
        type: "text/plain"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "SkinAI_Demo_Report.txt";

    link.click();

    URL.revokeObjectURL(link.href);

});
