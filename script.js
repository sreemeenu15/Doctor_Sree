// =====================================
// 1. GET ALL SCREEN ELEMENTS
// =====================================

const openingScreen = document.getElementById("openingScreen");
const examinationScreen = document.getElementById("examinationScreen");
const diagnosisScreen = document.getElementById("diagnosisScreen");
const investigationScreen = document.getElementById("investigationScreen");
const finalDiagnosisScreen = document.getElementById("finalDiagnosisScreen");
const prescriptionScreen = document.getElementById("prescriptionScreen");

const startButton = document.getElementById("startButton");
const diagnosisButton = document.getElementById("diagnosisButton");
const investigationButton = document.getElementById("investigationButton");
const finalDiagnosisButton = document.getElementById("finalDiagnosisButton");
const prescriptionButton = document.getElementById("prescriptionButton");

const diagnosisOptions = document.querySelectorAll(".diagnosis-option");
const diagnosisResponse = document.getElementById("diagnosisResponse");

let selectedDiagnosis = null;


// =====================================
// 2. SCREEN TRANSITION FUNCTION
// =====================================

const screens = [
    openingScreen,
    examinationScreen,
    diagnosisScreen,
    investigationScreen,
    finalDiagnosisScreen,
    prescriptionScreen
];

function showScreen(screenToShow) {

    screens.forEach(function (screen) {
        screen.hidden = true;
    });

    screenToShow.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =====================================
// 3. OPENING → EXAMINATION
// =====================================

startButton.addEventListener("click", function () {
    showScreen(examinationScreen);
});


// =====================================
// 4. EXAMINATION → DIAGNOSIS
// =====================================

diagnosisButton.addEventListener("click", function () {
    showScreen(diagnosisScreen);
});


// =====================================
// 5. MEDICAL REPORT DATA
// =====================================

const medicalReports = [

    // Diagnosis A — Happiness
    {
        ecg: {
            finding: "Resting heart rate: 72 BPM | Emotional response variation: +12%",
            observation: "Mild elevation in cardiac activity during pleasant interactions.",
            conclusion: "Benign excitement response. The patient appears unusually happy."
        },

        mri: {
            finding: "Thought-space occupancy: 38%",
            observation: "Occasional recurring thoughts about a particular individual.",
            conclusion: "Mild cognitive preoccupation detected. No concern at this stage."
        },

        blood: {
            finding: "Affection index: 76% | Happiness markers: Elevated",
            observation: "Positive emotional indicators appear above baseline.",
            conclusion: "A harmless but rather pleasant condition."
        }
    },


    // Diagnosis B — Missing someone
    {
        ecg: {
            finding: "Resting heart rate: 74 BPM | Longing-associated variation: +21%",
            observation: "Cardiac activity increases when the patient misses someone.",
            conclusion: "Separation-associated emotional response detected."
        },

        mri: {
            finding: "Thought-space occupancy: 67%",
            observation: "Repeated recall of conversations and shared memories.",
            conclusion: "Persistent cognitive preoccupation with one individual."
        },

        blood: {
            finding: "Affection index: 91% | Longing markers: Elevated",
            observation: "Emotional attachment indicators remain consistently high.",
            conclusion: "Chronic missing-someone syndrome is strongly suspected."
        }
    },


    // Diagnosis C — Doctor involved
    {
        ecg: {
            finding: "Resting heart rate: 73 BPM | Doctor-triggered variation: +29%",
            observation: "Significant emotional response associated with the attending physician.",
            conclusion: "Doctor-specific cardiac excitement detected. Very suspicious."
        },

        mri: {
            finding: "Doctor-related thought occupancy: 82%",
            observation: "Attending physician appears repeatedly in the patient's thoughts.",
            conclusion: "The physician may be contributing to the condition."
        },

        blood: {
            finding: "Affection index: 98% | Doctor-dependency markers: Highly positive",
            observation: "Elevated affection levels appear specifically associated with Dr. Alfred.",
            conclusion: "Doctor involvement is no longer a theory. It is the leading diagnosis."
        }
    }

];


// =====================================
// 6. HANDLE DIAGNOSIS SELECTION
// =====================================

diagnosisOptions.forEach(function (option, index) {

    option.addEventListener("click", function () {

        // Store the diagnosis he selected
        selectedDiagnosis = index;

        // Disable all options after selection
        diagnosisOptions.forEach(function (button) {
            button.disabled = true;
        });

        // Response based on his choice
        if (index === 0) {

            diagnosisResponse.textContent =
                "A very optimistic diagnosis, Doctor. Unfortunately, the symptoms appear rather persistent.";

        } else if (index === 1) {

            diagnosisResponse.textContent =
                "A reasonable diagnosis. The patient does appear to miss someone quite excessively.";

        } else if (index === 2) {

            diagnosisResponse.textContent =
                "Doctor... your clinical judgment is suspiciously accurate. We may need to investigate YOU as well.";

        }

        // Reveal the investigation button
        investigationButton.hidden = false;

    });

});


// =====================================
// 7. DIAGNOSIS → INVESTIGATIONS
// =====================================

investigationButton.addEventListener("click", function () {

    // Get the report matching his diagnosis
    const report = medicalReports[selectedDiagnosis];


    // ECG REPORT
    document.getElementById("ecgFinding").textContent =
        report.ecg.finding;

    document.getElementById("ecgObservation").textContent =
        report.ecg.observation;

    document.getElementById("ecgConclusion").textContent =
        report.ecg.conclusion;


    // MRI REPORT
    document.getElementById("mriFinding").textContent =
        report.mri.finding;

    document.getElementById("mriObservation").textContent =
        report.mri.observation;

    document.getElementById("mriConclusion").textContent =
        report.mri.conclusion;


    // BLOOD REPORT
    document.getElementById("bloodFinding").textContent =
        report.blood.finding;

    document.getElementById("bloodObservation").textContent =
        report.blood.observation;

    document.getElementById("bloodConclusion").textContent =
        report.blood.conclusion;


    // Move to investigations screen
    showScreen(investigationScreen);

});


// =====================================
// 8. INVESTIGATIONS → FINAL DIAGNOSIS
// =====================================

finalDiagnosisButton.addEventListener("click", function () {
    showScreen(finalDiagnosisScreen);
});


// =====================================
// 9. FINAL DIAGNOSIS → PRESCRIPTION
// =====================================

prescriptionButton.addEventListener("click", function () {
    showScreen(prescriptionScreen);
});


// =====================================
// 10. INITIAL SCREEN
// =====================================

showScreen(openingScreen);
