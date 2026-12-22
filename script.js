// =============================
// NAVBAR
// =============================

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("show");
}


// =============================
// KOTAK CERITA
// =============================

const stories = [
    {
        title: "Biji",
        emoji: "🫘",
        text: "Petualangan tumbuhan dimulai dari biji. Di dalam biji terdapat calon tumbuhan kecil yang disebut embrio dan cadangan makanan. Biji dapat tumbuh jika memperoleh air, udara, dan suhu yang sesuai.",
        fact: "💡 Biji kacang hijau berukuran kecil, tetapi di dalamnya terdapat calon tumbuhan baru."
    },
    {
        title: "Perkecambahan",
        emoji: "🌱",
        text: "Ketika mendapatkan air dan kondisi yang sesuai, biji mulai berkecambah. Kulit biji terbuka, akar kecil biasanya muncul lebih dahulu, kemudian tunas tumbuh ke atas.",
        fact: "💡 Akar muda membantu menyerap air dan menambatkan tumbuhan pada tanah."
    },
    {
        title: "Tanaman Muda",
        emoji: "🌿",
        text: "Tunas berkembang menjadi tanaman muda. Akar bertambah panjang, batang tumbuh, dan daun mulai terbuka. Daun membantu tumbuhan membuat makanan dengan bantuan cahaya matahari.",
        fact: "💡 Daun hijau memiliki zat hijau daun yang disebut klorofil."
    },
    {
        title: "Tanaman Dewasa",
        emoji: "🪴",
        text: "Tanaman terus tumbuh. Batang menjadi lebih kuat dan daun semakin banyak. Ketika cukup dewasa, tanaman dapat membentuk bunga sebagai bagian dari proses perkembangbiakan.",
        fact: "💡 Air, cahaya matahari, udara, dan unsur hara membantu tumbuhan tumbuh dengan baik."
    },
    {
        title: "Berbunga",
        emoji: "🌼",
        text: "Pada tumbuhan berbunga, bunga menjadi tempat berlangsungnya proses perkembangbiakan. Serbuk sari dapat berpindah ke kepala putik melalui bantuan angin, serangga, atau hewan lain. Proses ini disebut penyerbukan.",
        fact: "💡 Lebah dan kupu-kupu dapat membantu penyerbukan saat mengunjungi bunga."
    },
    {
        title: "Berbuah dan Menghasilkan Biji",
        emoji: "🍈",
        text: "Setelah proses perkembangbiakan, pada banyak tumbuhan bunga berkembang menjadi buah yang di dalamnya terdapat biji. Biji dapat tersebar dan tumbuh menjadi tumbuhan baru. Siklus hidup pun berulang.",
        fact: "💡 Biji yang dihasilkan dapat menjadi awal kehidupan tumbuhan generasi berikutnya."
    }
];

let currentStory = 0;
let openedStories = new Set();

function initStories() {
    const grid = document.getElementById("storyGrid");

    if (!grid) return;

    grid.innerHTML = "";

    stories.forEach((story, index) => {
        const box = document.createElement("button");

        box.className = "story-box";
        box.innerHTML = `
            <span>${story.emoji}</span>
            <strong>${story.title}</strong>
            <small>${openedStories.has(index) ? "✓ Sudah dibuka" : "Buka kotak " + (index + 1)}</small>
        `;

        box.onclick = () => showStory(index);

        grid.appendChild(box);
    });

    showStory(0);
}

function showStory(index) {
    if (!document.getElementById("storyTitle")) return;

    currentStory = index;
    openedStories.add(index);

    const story = stories[index];

    document.getElementById("storyEmoji").textContent = story.emoji;
    document.getElementById("storyTitle").textContent = story.title;
    document.getElementById("storyText").textContent = story.text;
    document.getElementById("storyFact").textContent = story.fact;

    document.querySelector(".story-content .label").textContent =
        `KOTAK CERITA ${index + 1} DARI 6`;

    document.getElementById("storyProgress").textContent =
        `${openedStories.size} dari 6 kotak telah dibuka`;

    document.getElementById("storyBar").style.width =
        (openedStories.size / 6 * 100) + "%";

    const boxes = document.querySelectorAll(".story-box");

    boxes.forEach((box, i) => {
        box.classList.toggle("selected", i === index);
        box.querySelector("small").textContent =
            openedStories.has(i) ? "✓ Sudah dibuka" : "Buka kotak " + (i + 1);
    });
}

function changeStory(direction) {
    let next = currentStory + direction;

    if (next < 0) next = 0;
    if (next >= stories.length) next = 0;

    showStory(next);
}


// =============================
// PERMAINAN URUTAN
// =============================

const sortData = [
    { name: "Biji", answer: 1 },
    { name: "Perkecambahan", answer: 2 },
    { name: "Tanaman muda", answer: 3 },
    { name: "Tanaman dewasa", answer: 4 },
    { name: "Berbunga", answer: 5 },
    { name: "Berbuah dan menghasilkan biji", answer: 6 }
];

function resetSort() {
    const list = document.getElementById("sortList");

    if (!list) return;

    list.innerHTML = "";

    const shuffled = [...sortData].sort(() => Math.random() - 0.5);

    shuffled.forEach(item => {
        const row = document.createElement("div");

        row.className = "sort-item";
        row.dataset.answer = item.answer;

        row.innerHTML = `
            <strong>${item.name}</strong>
            <select aria-label="Urutan ${item.name}">
                <option value="">Pilih urutan</option>
                ${[1, 2, 3, 4, 5, 6].map(number =>
                    `<option value="${number}">${number}</option>`
                ).join("")}
            </select>
        `;

        list.appendChild(row);
    });

    document.getElementById("sortFeedback").textContent = "";
}

function checkSort() {
    const rows = document.querySelectorAll(".sort-item");

    if (!rows.length) return;

    let complete = true;
    let correct = true;

    rows.forEach(row => {
        const selected = row.querySelector("select").value;

        if (selected === "") {
            complete = false;
        }

        if (Number(selected) !== Number(row.dataset.answer)) {
            correct = false;
        }
    });

    const feedback = document.getElementById("sortFeedback");

    if (!complete) {
        feedback.textContent = "✏️ Lengkapi semua urutan terlebih dahulu!";
        feedback.style.color = "#b45b36";
    } else if (correct) {
        feedback.textContent = "🎉 Hebat! Semua jawabanmu benar!";
        feedback.style.color = "#16845b";
    } else {
        feedback.textContent = "💪 Belum tepat. Coba periksa kembali urutannya!";
        feedback.style.color = "#b45b36";
    }
}


// =============================
// KUIS INTERAKTIF
// =============================

const questions = [
    {
        question: "Tahap pertama dalam siklus hidup tumbuhan adalah ...",
        options: ["Bunga", "Biji", "Buah"],
        answer: 1,
        explanation: "Benar! Siklus pada contoh ini dimulai dari biji."
    },
    {
        question: "Bagian yang biasanya muncul lebih dahulu saat perkecambahan adalah ...",
        options: ["Akar", "Bunga", "Buah"],
        answer: 0,
        explanation: "Tepat! Akar muda biasanya muncul lebih dahulu."
    },
    {
        question: "Apa yang dibutuhkan tumbuhan untuk tumbuh dengan baik?",
        options: [
            "Mainan dan buku",
            "Hanya batu",
            "Air dan cahaya matahari"
        ],
        answer: 2,
        explanation: "Betul! Tumbuhan memerlukan air, cahaya, udara, dan unsur hara."
    },
    {
        question: "Perpindahan serbuk sari ke kepala putik disebut ...",
        options: ["Perkecambahan", "Penyerbukan", "Penguapan"],
        answer: 1,
        explanation: "Benar! Peristiwa itu disebut penyerbukan."
    },
    {
        question: "Cara menjaga kelestarian tumbuhan adalah ...",
        options: [
            "Menginjak tanaman",
            "Mencabut semua daun",
            "Menyiram dan merawat tanaman"
        ],
        answer: 2,
        explanation: "Hebat! Merawat dan menanam tumbuhan membantu menjaga kelestariannya."
    }
];

let questionIndex = 0;
let quizScore = 0;
let hasAnswered = false;

function initQuiz() {
    if (!document.getElementById("questionText")) return;

    questionIndex = 0;
    quizScore = 0;

    showQuestion();
}

function showQuestion() {
    const question = questions[questionIndex];

    hasAnswered = false;

    document.getElementById("quizNumber").textContent =
        `PERTANYAAN ${questionIndex + 1} DARI ${questions.length}`;

    document.getElementById("quizBar").style.width =
        ((questionIndex + 1) / questions.length * 100) + "%";

    document.getElementById("questionText").textContent =
        question.question;

    document.getElementById("quizFeedback").textContent = "";

    document.getElementById("nextQuestion").disabled = true;

    const options = document.getElementById("answerOptions");

    options.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "answer";
        button.textContent = String.fromCharCode(65 + index) + ". " + option;

        button.onclick = () => chooseAnswer(index, button);

        options.appendChild(button);
    });
}

function chooseAnswer(index, button) {
    if (hasAnswered) return;

    hasAnswered = true;

    const question = questions[questionIndex];
    const buttons = document.querySelectorAll(".answer");

    buttons.forEach((item, i) => {
        item.disabled = true;

        if (i === question.answer) {
            item.classList.add("correct");
        }
    });

    const feedback = document.getElementById("quizFeedback");

    if (index === question.answer) {
        quizScore++;

        feedback.textContent = "🌟 " + question.explanation;
        feedback.style.color = "#16845b";
    } else {
        button.classList.add("wrong");

        feedback.textContent = "Belum tepat. " + question.explanation;
        feedback.style.color = "#b45b36";
    }

    document.getElementById("nextQuestion").disabled = false;
}

function nextQuestion() {
    if (!hasAnswered) return;

    if (questionIndex < questions.length - 1) {
        questionIndex++;
        showQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    document.getElementById("quizNumber").textContent = "HASIL KUIS";

    document.getElementById("questionText").textContent =
        `Kuis selesai! Nilaimu ${quizScore} dari ${questions.length}.`;

    document.getElementById("answerOptions").innerHTML =
        quizScore === 5
        ? "<div class='fact-box'>🏆 Sempurna! Kamu Penjelajah Tumbuhan yang hebat!</div>"
        : "<div class='fact-box'>🌱 Terus berlatih, ya! Kamu pasti bisa lebih baik lagi.</div>";

    document.getElementById("quizFeedback").textContent =
        "Terima kasih sudah mengikuti kuis!";

    document.getElementById("nextQuestion").disabled = true;
}

function restartQuiz() {
    initQuiz();
}


// =============================
// KEBUN MINI
// =============================

let careCount = 0;

function carePlant(type) {
    const plant = document.getElementById("gardenPlant");

    if (!plant) return;

    const feedback = document.getElementById("gardenFeedback");

    careCount++;

    if (type === "water") {
        plant.textContent = "🌿";
        feedback.textContent =
            "💧 Bagus! Air membantu tumbuhan menjalankan kehidupannya.";
    }

    if (type === "sun") {
        plant.textContent = "🌳";
        feedback.textContent =
            "☀️ Hebat! Cahaya matahari membantu tumbuhan membuat makanan.";
    }

    if (type === "care") {
        plant.textContent = "🌻";
        feedback.textContent =
            "🌱 Terima kasih sudah merawat tanah dan lingkungan tanaman!";
    }

    if (careCount >= 3) {
        feedback.textContent =
            "🏆 Hebat! Kamu sudah melakukan tiga kegiatan baik untuk merawat tanaman.";
    }
}


// =============================
// MENJALANKAN FUNGSI SESUAI HALAMAN
// =============================

document.addEventListener("DOMContentLoaded", function () {
    const page = document.body.dataset.page;

    if (page === "cerita") {
        initStories();
    }

    if (page === "permainan") {
        resetSort();
    }

    if (page === "kuis") {
        initQuiz();
    }
});