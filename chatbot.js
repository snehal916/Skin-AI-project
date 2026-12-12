
 // ==========================================
 // 1. GET HTML ELEMENTS
 // ==========================================

const chatForm = document.getElementById("chatForm");
const userMessage = document.getElementById("userMessage");
const chatMessages = document.getElementById("chatMessages");


// ==========================================
// 2. DISPLAY CHAT MESSAGES
// ==========================================

function addMessage(message, sender) {

    const messageWrapper = document.createElement("div");
    messageWrapper.className = "mb-3 d-flex";

    const messageBox = document.createElement("div");
    messageBox.className = "p-3 rounded-3 shadow-sm";

    messageBox.style.maxWidth = "85%";
    messageBox.style.whiteSpace = "pre-wrap";

    if (sender === "user") {
        messageWrapper.classList.add("justify-content-end");
        messageBox.style.background = "#13b8b0";
        messageBox.style.color = "white";
    } else {
        messageWrapper.classList.add("justify-content-start");
        messageBox.style.background = "white";
        messageBox.style.color = "#082b49";
    }

    messageBox.textContent = message;

    messageWrapper.appendChild(messageBox);
    chatMessages.appendChild(messageWrapper);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// ==========================================
// 3. GENERATE CHATBOT RESPONSE
// ==========================================

function getBotResponse(question) {

    const message = question.toLowerCase().trim();

    // GENERAL QUESTIONS

    if (
        message.includes("hello") ||
        message === "hi" ||
        message.includes("hey")
    ) {
        return "Hello! 😊 Welcome to SkinAI. I can help you with general skin-health information and common skin conditions. What would you like to know?";
    }

    else if (
        message.includes("what is skin") ||
        message.includes("about skin")
    ) {
        return "Skin is the largest organ of the human body. It protects the body from external damage, helps control temperature, and provides sensation.";
    }

    else if (
        message.includes("healthy skin") ||
        message.includes("maintain healthy skin")
    ) {
        return "Here are some tips to maintain healthy skin:\n\n1. Wash your face gently.\n2. Apply sunscreen outdoors.\n3. Keep your skin moisturized.\n4. Drink enough water.\n5. Eat a balanced diet.\n6. Avoid harsh skincare products.\n7. Get enough sleep.";
    }

    else if (
        message.includes("skincare routine") ||
        message.includes("skin care routine") ||
        message.includes("daily skin care")
    ) {
        return "A basic skincare routine includes:\n\nMorning:\n1. Gentle cleanser.\n2. Moisturizer.\n3. Broad-spectrum SPF 30+ sunscreen.\n\nNight:\n1. Gentle cleanser.\n2. Moisturizer.\n\nChoose products suitable for your skin type.";
    }

    else if (
        message.includes("acne") ||
        message.includes("pimple") ||
        message.includes("pimples")
    ) {
        return "Acne is a common skin condition that occurs when hair follicles become blocked with oil and dead skin cells. It can cause pimples, blackheads and whiteheads. Gentle cleansing and suitable skincare may help. Consult a dermatologist if acne is persistent or severe.";
    }

    else if (message.includes("blackhead")) {
        return "Blackheads are small dark spots caused by clogged pores. Avoid squeezing them. Gentle cleansing and suitable skincare products may help.";
    }

    else if (message.includes("whitehead")) {
        return "Whiteheads are clogged pores covered by a thin layer of skin. Avoid picking them and follow a gentle skincare routine.";
    }

    else if (message.includes("dry skin")) {
        return "Dry skin may feel rough, tight, or flaky. Use a gentle cleanser and moisturizer. Avoid very hot showers and harsh soaps.";
    }

    else if (message.includes("oily skin")) {
        return "Oily skin produces excess sebum. Use a gentle cleanser and lightweight, non-comedogenic moisturizer. Avoid excessive washing.";
    }

    else if (message.includes("sensitive skin")) {
        return "Sensitive skin may react with redness, itching, or burning. Choose fragrance-free products and test new products on a small area first.";
    }

    else if (
        message.includes("itching") ||
        message.includes("itchy skin")
    ) {
        return "Skin itching can be caused by dryness, allergies, infections, or other conditions. Avoid scratching and consult a dermatologist if it continues or becomes severe.";
    }

    else if (
        message.includes("redness") ||
        message.includes("red skin")
    ) {
        return "Skin redness can occur due to irritation, allergies, inflammation, or infection. A dermatologist can help identify the cause.";
    }

    else if (
        message.includes("skin allergy") ||
        message.includes("allergic reaction") ||
        message.includes("allergy")
    ) {
        return "Skin allergies may cause redness, itching, swelling, or rashes. Avoid suspected triggers. Seek urgent medical help if you experience breathing difficulty or swelling of the lips or tongue.";
    }

    else if (
        message.includes("sunscreen") ||
        message.includes("sun protection") ||
        message.includes("protect skin from sun")
    ) {
        return "Use broad-spectrum SPF 30 or higher sunscreen. Reapply approximately every two hours when outdoors and after swimming or sweating. Wearing protective clothing can also help.";
    }

    else if (
        message.includes("dark spots") ||
        message.includes("pigmentation") ||
        message.includes("hyperpigmentation")
    ) {
        return "Dark spots may develop due to sun exposure, acne, or inflammation. Sunscreen helps prevent further darkening. A dermatologist can suggest suitable treatment.";
    }

    else if (
        message.includes("skin rash") ||
        message.includes("rashes")
    ) {
        return "Skin rashes can result from allergies, infections, irritation, or inflammatory conditions. Avoid unknown creams and consult a dermatologist if the rash persists, spreads, or becomes painful.";
    }

    else if (message.includes("hair fall")) {
        return "Hair fall can have many causes, including genetics, stress, nutritional deficiencies, and medical conditions. Consult a dermatologist if it is sudden or excessive.";
    }

    else if (
        message.includes("drink water") ||
        message.includes("hydration")
    ) {
        return "Drinking enough water supports general health. However, drinking extra water alone does not cure skin diseases.";
    }

    else if (message.includes("face wash")) {
        return "Choose a gentle face wash suitable for your skin type. Avoid harsh products and excessive washing, as they can irritate your skin.";
    }

    else if (message.includes("skin infection")) {
        return "Skin infections can be caused by bacteria, fungi, or viruses. Symptoms may include redness, swelling, pain, itching, or blisters. Consult a healthcare professional for proper diagnosis.";
    }


    // ATOPIC DERMATITIS

    else if (message.includes("atopic dermatitis symptoms")) {
        return "Common symptoms of atopic dermatitis include dry skin, intense itching, redness, and sometimes cracked or thickened skin.";
    }

    else if (message.includes("atopic dermatitis causes")) {
        return "Atopic dermatitis is associated with skin-barrier problems, immune-system activity, and genetic factors. Irritants and environmental triggers may worsen symptoms.";
    }

    else if (message.includes("atopic dermatitis treatment")) {
        return "Management may include regular moisturizing, avoiding triggers, and doctor-prescribed treatments. Consult a dermatologist for a suitable treatment plan.";
    }

    else if (message.includes("atopic dermatitis")) {
        return "Atopic dermatitis is a long-term inflammatory skin condition. It commonly causes dry, itchy, and inflamed skin.";
    }


    // ECZEMA

    else if (message.includes("eczema symptoms")) {
        return "Eczema symptoms may include itching, dry skin, redness, scaling, and sometimes small fluid-filled blisters.";
    }

    else if (message.includes("eczema causes")) {
        return "Eczema can be associated with genetics, skin-barrier problems, immune-system activity, and environmental triggers.";
    }

    else if (message.includes("eczema treatment")) {
        return "Eczema management may include regular moisturizing, avoiding triggers, and prescribed medicines. Consult a dermatologist for suitable treatment.";
    }

    else if (message.includes("eczema contagious")) {
        return "No. Eczema is not contagious. It cannot spread from one person to another through touching.";
    }

    else if (message.includes("eczema")) {
        return "Eczema is a group of conditions that cause inflamed, itchy, and irritated skin. Atopic dermatitis is the most common type of eczema.";
    }


    // FUNGAL INFECTIONS

    else if (
        message.includes("fungal infection prevention") ||
        message.includes("prevent fungal infection")
    ) {
        return "To help prevent fungal infections:\n\n1. Keep skin clean and dry.\n2. Change sweaty clothes.\n3. Wear breathable footwear.\n4. Avoid sharing towels.\n5. Keep feet dry.";
    }

    else if (message.includes("fungal infection contagious")) {
        return "Some fungal skin infections can spread through direct contact or shared items such as towels, clothing, and footwear.";
    }

    else if (message.includes("ringworm")) {
        return "Ringworm is a fungal skin infection. It often appears as an itchy, circular, scaly rash. Despite its name, it is not caused by a worm.";
    }

    else if (
        message.includes("athlete foot") ||
        message.includes("athlete's foot")
    ) {
        return "Athlete's foot is a fungal infection that commonly affects the skin between the toes. It may cause itching, burning, scaling, and cracking.";
    }

    else if (
        message.includes("fungal infection") ||
        message.includes("skin fungus")
    ) {
        return "Fungal skin infections are caused by fungi. They may cause itching, scaling, redness, or ring-shaped patches. Medical evaluation helps identify the correct treatment.";
    }


    // PSORIASIS

    else if (message.includes("psoriasis symptoms")) {
        return "Common psoriasis symptoms include raised patches, dry skin, silvery scales, itching, and sometimes cracked or painful skin.";
    }

    else if (message.includes("psoriasis causes")) {
        return "Psoriasis is associated with immune-system activity and genetic factors. Stress, infections, and certain medicines may trigger or worsen symptoms.";
    }

    else if (message.includes("psoriasis treatment")) {
        return "Psoriasis treatments may include prescribed topical medicines, phototherapy, or other medical treatments depending on severity. Consult a dermatologist.";
    }

    else if (message.includes("psoriasis contagious")) {
        return "No. Psoriasis is not contagious. It cannot spread through touching, sharing clothes, or physical contact.";
    }

    else if (message.includes("psoriasis")) {
        return "Psoriasis is a chronic immune-mediated skin condition. It causes skin cells to build up quickly, producing thick, raised patches with scaling.";
    }


    // SEBORRHEIC KERATOSIS

    else if (message.includes("seborrheic keratosis symptoms")) {
        return "Seborrheic keratosis often appears as a raised, waxy, rough, or brown growth on the skin.";
    }

    else if (message.includes("seborrheic keratosis treatment")) {
        return "Treatment is often unnecessary unless the growth is irritated or bothersome. A dermatologist can confirm the diagnosis and discuss removal.";
    }

    else if (message.includes("seborrheic keratosis")) {
        return "Seborrheic keratosis is a common, usually non-cancerous skin growth. It may look waxy, rough, or stuck onto the skin.";
    }


    // VIRAL INFECTIONS

    else if (message.includes("viral infection treatment")) {
        return "Treatment depends on the specific virus. Some viral infections resolve on their own, while others may require prescribed antiviral medicines.";
    }

    else if (message.includes("viral infection")) {
        return "Viral skin infections are caused by viruses. They may produce warts, blisters, or rashes. Symptoms and treatment depend on the virus.";
    }

    else if (message.includes("warts")) {
        return "Warts are small skin growths commonly caused by certain types of human papillomavirus (HPV). Some can spread through direct contact.";
    }

    else if (message.includes("cold sores")) {
        return "Cold sores are usually caused by herpes simplex virus. They often appear as painful blisters around the lips and can spread through close contact.";
    }


    // OTHER SKIN QUESTIONS

    else if (
        message.includes("skin cancer") ||
        message.includes("changing mole")
    ) {
        return "Watch for skin spots or moles that change in size, shape, or color, bleed, or do not heal. Arrange a dermatologist examination for suspicious changes.";
    }

    else if (
        message.includes("painful skin") ||
        message.includes("skin swelling")
    ) {
        return "Painful or swollen skin may indicate inflammation or infection. Seek medical advice, especially if symptoms worsen or are accompanied by fever.";
    }

    else if (
        message.includes("dermatologist") ||
        message.includes("skin doctor")
    ) {
        return "A dermatologist is a doctor who specializes in skin, hair, and nail conditions. You can explore the Nashik doctor directory on the right side of this page.";
    }

    else if (
        message.includes("thank you") ||
        message.includes("thanks")
    ) {
        return "You're welcome! 😊 Feel free to ask me more questions about skin health.";
    }

    else if (
        message.includes("bye") ||
        message.includes("goodbye")
    ) {
        return "Goodbye! Take care of your skin. Thank you for using SkinAI.";
    }

    else {
        return "Sorry, I don't have an answer for that question yet. You can ask me about acne, eczema, psoriasis, fungal infections, atopic dermatitis, seborrheic keratosis, viral infections, allergies, or general skincare. For personal symptoms, consult a dermatologist.";
    }
}


// ==========================================
// 4. SEND MESSAGE
// ==========================================

function sendMessage(message) {

    const question = message.trim();

    if (question === "") {
        return;
    }

    addMessage(question, "user");

    const response = getBotResponse(question);

    setTimeout(function () {
        addMessage(response, "bot");
    }, 400);

    userMessage.value = "";
}


// ==========================================
// 5. FORM SUBMIT
// ==========================================

if (chatForm) {

    chatForm.addEventListener("submit", function (event) {

        event.preventDefault();

        sendMessage(userMessage.value);

    });

}


// ==========================================
// 6. SUGGESTED QUESTIONS
// ==========================================

function sendQuestion(question) {

    sendMessage(question);

}


// ==========================================
// 7. NASHIK DOCTOR DIRECTORY
// ==========================================

const doctors = [

    {
        name: "Dr. Sneha Bhavsar Banerjee",
        clinic: "Dr. Sneha's Skin and Allergy Clinic",
        location: "Govind Nagar, Nashik",
        specialization: "Dermatologist and Trichologist",
        services: "Acne, psoriasis, eczema, vitiligo, pigmentation, hair fall and skin allergies.",
        concerns: ["acne", "eczema", "psoriasis", "allergy", "pigmentation", "hair"],
        profile: "https://www.practo.com/nashik/dermatologist"
    },

    {
        name: "Dr. Trupti Desale Surana",
        clinic: "NiTi Clinics",
        location: "Nashik Road, Nashik",
        specialization: "Dermatologist",
        services: "Dermatology, cosmetology, pigmentation and general skin consultations.",
        concerns: ["acne", "eczema", "allergy", "pigmentation"],
        profile: "https://www.practo.com/nashik/dermatologist"
    },

    {
        name: "Dr. Pritesh Ashok Ostwal",
        clinic: "Dr. Ostwal Skin & Dental Clinic",
        location: "Pandit Colony, Nashik",
        specialization: "Dermatologist",
        services: "Acne, fungal infections, psoriasis, eczema, vitiligo and pigmentation.",
        concerns: ["acne", "eczema", "psoriasis", "allergy", "pigmentation", "hair"],
        profile: "https://www.google.com/maps/search/?api=1&query=Dr+Ostwal+Skin+Dental+Clinic+Nashik"
    },

    {
        name: "Dr. Roopam Mayur Gangurde",
        clinic: "Dr. Roopam's Skinacea Skin & Hair Clinic",
        location: "College Road, Nashik",
        specialization: "Dermatology and Trichology",
        services: "Acne, acne scars, pigmentation, hair loss and skin care.",
        concerns: ["acne", "pigmentation", "hair"],
        profile: "https://www.google.com/maps/search/?api=1&query=Skinacea+Nashik"
    },

    {
        name: "Dr. Nishant Ghodake",
        clinic: "SkinAccess Clinics",
        location: "College Road, Nashik",
        specialization: "Dermatologist",
        services: "Medical dermatology, hair and scalp concerns, nail disorders and skin care.",
        concerns: ["acne", "eczema", "psoriasis", "allergy", "pigmentation", "hair"],
        profile: "https://www.google.com/maps/search/?api=1&query=SkinAccess+Clinics+Nashik"
    },

    {
        name: "Dr. Sanket Nehete",
        clinic: "Nehete Skin and Hair Clinic",
        location: "Gangapur Road, Nashik",
        specialization: "Dermatologist",
        services: "Skin, hair and nail consultations and dermatology procedures.",
        concerns: ["acne", "eczema", "allergy", "pigmentation", "hair"],
        profile: "https://www.google.com/maps/search/?api=1&query=Nehete+Skin+and+Hair+Clinic+Nashik"
    },

    {
        name: "Dr. Snehal Kalantri",
        clinic: "Snehal Kalantri's Skin Care Solutions",
        location: "Sharanpur Road, Nashik",
        specialization: "Dermatologist",
        services: "Skin care, hair care, laser and cosmetology consultations.",
        concerns: ["acne", "eczema", "allergy", "pigmentation", "hair"],
        profile: "https://www.google.com/maps/search/?api=1&query=Snehal+Kalantri+Skin+Care+Solutions+Nashik"
    },

    {
        name: "Dr. Jitendra Patil",
        clinic: "Dr. Jitendra Patil Skin & Hair Clinic",
        location: "Nashik",
        specialization: "Dermatologist",
        services: "Vitiligo, eczema, psoriasis, urticaria, hair and scalp concerns.",
        concerns: ["eczema", "psoriasis", "allergy", "pigmentation", "hair"],
        profile: "https://www.google.com/maps/search/?api=1&query=Dr+Jitendra+Patil+Skin+Hair+Clinic+Nashik"
    },

    {
        name: "Dr. Vaishali Nahata",
        clinic: "Belle' Skin Care & Laser Clinic",
        location: "Mumbai Naka, Nashik",
        specialization: "Dermatologist",
        services: "Dermatology consultation, skin care and laser-related services.",
        concerns: ["acne", "pigmentation", "hair"],
        profile: "https://www.google.com/maps/search/?api=1&query=Belle+Skin+Care+Laser+Clinic+Nashik"
    },

    {
        name: "Dr. Shriya Desai",
        clinic: "All Skin Clinic",
        location: "Yeolekar Mala, Nashik",
        specialization: "Dermatologist",
        services: "Acne, acne scars, pigmentation, fungal infections, eczema and skin care.",
        concerns: ["acne", "eczema", "allergy", "pigmentation"],
        profile: "https://www.google.com/maps/search/?api=1&query=All+Skin+Clinic+Nashik"
    }

];


// ==========================================
// 8. GET DOCTOR HTML ELEMENTS
// ==========================================

const doctorList = document.getElementById("doctorList");
const doctorFilter = document.getElementById("doctorFilter");
const noDoctors = document.getElementById("noDoctors");


// ==========================================
// 9. DISPLAY DOCTORS
// ==========================================

function displayDoctors(filter = "all") {

    if (!doctorList) {
        return;
    }

    doctorList.innerHTML = "";

    let count = 0;

    doctors.forEach(function (doctor) {

        // Check disease filter

        if (
            filter !== "all" &&
            !doctor.concerns.includes(filter)
        ) {
            return;
        }

        count++;

        // Doctor card

        const details = document.createElement("details");
        details.className = "doctor-item mb-3 p-3 rounded-3";
        details.style.background = "#f4f8fa";

        // Doctor name

        const summary = document.createElement("summary");
        summary.className = "fw-bold text-primary";
        summary.style.cursor = "pointer";
        summary.textContent = "🩺 " + doctor.name;

        // Doctor information

        const information = document.createElement("div");
        information.className = "mt-3 small";

        function addInfo(label, value) {

            const paragraph = document.createElement("p");

            const strong = document.createElement("strong");
            strong.textContent = label + ": ";

            paragraph.appendChild(strong);
            paragraph.appendChild(
                document.createTextNode(value)
            );

            information.appendChild(paragraph);
        }

        addInfo("Clinic", doctor.clinic);
        addInfo("Location", doctor.location);
        addInfo("Specialization", doctor.specialization);
        addInfo("Services", doctor.services);

        // Profile link

        const link = document.createElement("a");

        link.href = doctor.profile;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "doctor-link";
        link.textContent = "View Clinic / Doctor Information ↗";

        information.appendChild(link);

        details.appendChild(summary);
        details.appendChild(information);

        doctorList.appendChild(details);

    });

    if (noDoctors) {
        noDoctors.style.display = count === 0 ? "block" : "none";
    }

}


// ==========================================
// 10. FILTER DOCTORS BY SKIN CONCERN
// ==========================================

if (doctorFilter) {

    doctorFilter.addEventListener("change", function () {

        displayDoctors(doctorFilter.value);

    });

}


// ==========================================
// 11. LOAD DOCTORS
// ==========================================

displayDoctors();
