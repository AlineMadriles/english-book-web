/* ===== PORTADA ===== */
function startLearning() {
    window.location.href = "intro-profile.html";
}

/* ===== INTRO PROFILE ===== */
function goToUnit1() {
    window.location.href = "unit1.html";
}

/* ===== UNIT 1 ===== */
function goToGreetings() {
    window.location.href = "unit1-greetings.html";
}

/* ================= GREETINGS ACTIVITY ================= */
function checkGreetings() {
    let score = 0;

    const answers = {
        q1: ["hello", "greeting"],
        q2: ["bye", "farewell"],
        q3: ["intro", "greeting"]
    };

    if (answers.q1.includes(document.getElementById("q1").value)) score++;
    if (answers.q2.includes(document.getElementById("q2").value)) score++;
    if (answers.q3.includes(document.getElementById("q3").value)) score++;

    const result = document.getElementById("result");
    const nextBtn = document.getElementById("nextBtn");

    if (score === 3) {
        result.textContent = "✔️ Excellent! All answers are correct.";
        result.style.color = "green";
        nextBtn.disabled = false;
    } else {
        result.textContent = "❌ Some answers are incorrect. Try again.";
        result.style.color = "red";
    }
}

/* ================= ALPHABET ACTIVITY ================= */
function checkAlphabet() {
    let score = 0;

    if (document.getElementById("a1").value === "vowel") score++;
    if (document.getElementById("a2").value === "consonant") score++;
    if (document.getElementById("a3").value === "vowel") score++;

    const result = document.getElementById("result");

    if (score === 3) {
        result.textContent = "✔️ Great job! All answers are correct.";
        result.style.color = "green";
    } else {
        result.textContent = "❌ Some answers are incorrect. Try again.";
        result.style.color = "red";
    }
}