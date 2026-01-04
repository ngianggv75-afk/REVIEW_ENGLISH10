const quizData = [
    { q: "You look great in this new dress. – ________.", options: ["With pleasure", "Not at all", "I am glad you like it", "Do not say anything"], correct: 2, hint: "Cách đáp lại lời khen lịch sự." },
    { q: "Technological inventions _______ our lives for the last 20 years.", options: ["changed", "have changed", "was changed", "have been changed"], correct: 1, hint: "Dấu hiệu 'for the last 20 years' dùng Hiện tại hoàn thành." },
    { q: "Each nation has many people who _______ to take care of others.", options: ["volunteer", "volunteered", "voluntary", "voluntarily"], correct: 0, hint: "Cần một động từ sau đại từ quan hệ 'who'." },
    { q: "The invention of the internet has revolutionized the way we communicate ________ each other.", options: ["to", "for", "with", "on"], correct: 2, hint: "Cấu trúc: communicate with someone." },
    { q: "Luckily, I got some _______ advice on how to make a presentation.", options: ["useless", "useful", "usefulness", "uselessness"], correct: 1, hint: "Tính từ useful (hữu ích) bổ nghĩa cho danh từ advice." },
    { q: "I _______ in my backyard when suddenly I ______ the thunder.", options: ["stood – heard", "stood – was hearing", "was standing – heard", "was standing – was hearing"], correct: 2, hint: "Hành động đang xảy ra (was standing) thì hành động khác xen vào (heard)." },
    { q: "__________ new ideas, some scientists have to stay in their laboratory for days.", options: ["Developing", "To develop", "Develop", "Development"], correct: 1, hint: "Dùng To-V để chỉ mục đích." },
    { q: "Many people use computers to surf the _________ for information.", options: ["e-book", "internet", "laptop", "smartphone"], correct: 1, hint: "Cụm từ: surf the internet." },
    { q: "In many countries, the government provides _______ to help disadvantaged families.", options: ["volunteer", "donations", "assistance", "benefit"], correct: 2, hint: "Assistance có nghĩa là sự hỗ trợ/giúp đỡ." },
    { q: "She ______ some old clothes to the charity while she ______ her room.", options: ["gave - cleaned", "was giving - cleaned", "gave - was cleaning", "was giving - was cleaning"], correct: 2, hint: "Hành động xen vào (gave) hành động đang diễn ra (was cleaning)." },
    { q: "Traditional musical ________ are preserved as part of national heritage.", options: ["instruments", "equipment", "tools", "devices"], correct: 0, hint: "Musical instruments: nhạc cụ." },
    { q: "It is ________ to help people in need.", options: ["meaningless", "meaningful", "meaning", "meaningfully"], correct: 1, hint: "Cấu trúc It is + adj: Meaningful (có ý nghĩa)." },
    { q: "While I ________ for the bus, it started to rain heavily.", options: ["wait", "waited", "was waiting", "am waiting"], correct: 2, hint: "Quá khứ tiếp diễn sau 'While'." },
    { q: "AI can help doctors ________ diseases more accurately.", options: ["treat", "treatment", "treatable", "treated"], correct: 0, hint: "Help + V nguyên mẫu (điều trị)." },
    { q: "We ________ many volunteer activities since last summer.", options: ["organized", "have organized", "organize", "are organizing"], correct: 1, hint: "Dấu hiệu 'since' dùng Hiện tại hoàn thành." },
    { q: "Antonym (Trái nghĩa): He is very **generous** as he donates a lot of money.", options: ["kind", "mean", "helpful", "careful"], correct: 1, hint: "Generous (hào phóng) >< Mean (keo kiệt)." },
    { q: "Synonym (Đồng nghĩa): We need to **reduce** the amount of plastic waste.", options: ["increase", "cut down on", "keep", "produce"], correct: 1, hint: "Reduce = Cut down on (cắt giảm)." },
    { q: "AI systems can analyze large amounts of data to find ________.", options: ["patterns", "mistakes", "humans", "sectors"], correct: 0, hint: "AI tìm ra các quy luật (patterns) từ dữ liệu." },
    { q: "He stopped ______ the piano to listen to the news.", options: ["play", "playing", "to play", "played"], correct: 1, hint: "Stop + V-ing: dừng hẳn hành động đang làm." },
    { q: "I am interested in ______ volunteer work at the local hospital.", options: ["doing", "to do", "do", "did"], correct: 0, hint: "Giới từ + V-ing." },
    { q: "The ______ of the light bulb was a turning point in history.", options: ["invent", "inventor", "invention", "inventive"], correct: 2, hint: "Cần danh từ: invention (sự phát minh)." },
    { q: "We should ______ awareness about environmental protection.", options: ["rise", "raise", "lift", "height"], correct: 1, hint: "Cụm từ: raise awareness (nâng cao nhận thức)." },
    { q: "They ______ to the museum yesterday morning.", options: ["go", "went", "have gone", "were going"], correct: 1, hint: "Dấu hiệu 'yesterday' dùng Quá khứ đơn." },
    { q: "This robot is capable ______ performing surgery.", options: ["in", "for", "of", "with"], correct: 2, hint: "Cấu trúc: capable of (có khả năng)." },
    { q: "Many young people join green ______ to clean up their neighborhoods.", options: ["projects", "plans", "ways", "works"], correct: 0, hint: "Green projects: dự án xanh." },
    { q: "AI is being used in ______ to create personalized learning paths.", options: ["finance", "healthcare", "education", "transport"], correct: 2, hint: "Lộ trình học cá nhân thuộc lĩnh vực giáo dục." },
    { q: "Stress: Choose the word with a different stress pattern.", options: ["machine", "robot", "laptop", "smartphone"], correct: 0, hint: "ma'chine (âm 2), còn lại âm 1." },
    { q: "Stress: Choose the word with a different stress pattern.", options: ["volunteer", "engineer", "afternoon", "computer"], correct: 3, hint: "com'puter (âm 2), còn lại âm 3." },
    { q: "You can use your ______ to take high-quality photos.", options: ["laptop", "smartphone", "e-book", "charger"], correct: 1, hint: "Smartphone chụp ảnh tiện lợi." },
    { q: "We ______ our homework when the electricity went out.", options: ["did", "was doing", "were doing", "have done"], correct: 2, hint: "Hành động đang xảy ra chia Quá khứ tiếp diễn." },
    { q: "What is the main idea: 'AI helps diagnosis, finance, but brings displacement'?", options: ["AI in health", "Benefits & challenges", "Privacy", "How to use AI"], correct: 1, hint: "Đoạn văn nói về cả mặt tốt và mặt xấu của AI." },
    { q: "In which sector does AI help detect fraud?", options: ["Education", "Healthcare", "Finance", "Agriculture"], correct: 2, hint: "Phát hiện gian lận thuộc lĩnh vực Tài chính." },
    { q: "The word 'diagnosis' is closest in meaning to:", options: ["treatment", "identification", "surgery", "medicine"], correct: 1, hint: "Diagnosis = chẩn đoán/nhận diện bệnh." },
    { q: "According to the text, what is one challenge of AI?", options: ["Better education", "Job displacement", "Fast computers", "New inventions"], correct: 1, hint: "Mất việc làm (job displacement) là một thách thức." },
    { q: "The word 'it' (AI helps diagnosis...) refers to:", options: ["Healthcare", "AI", "Sector", "Diagnosis"], correct: 1, hint: "It thay thế cho chủ ngữ AI." }
];

let currentIdx = 0;
let scoreCorrect = 0;
let scoreWrong = 0;

function init() { loadQuestion(); }

function loadQuestion() {
    if (currentIdx >= quizData.length) { showResult(); return; }
    const data = quizData[currentIdx];
    document.getElementById('current-pos').innerText = currentIdx + 1;
    document.getElementById('question').innerText = data.q;
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    
    data.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = `${String.fromCharCode(65+idx)}. ${opt}`;
        btn.onclick = () => handleAnswer(idx);
        optionsDiv.appendChild(btn);
    });
}

function handleAnswer(choice) {
    const correct = quizData[currentIdx].correct;
    const msg = document.getElementById('monkey-message');
    const sndCorrect = document.getElementById('snd-correct');
    const sndWrong = document.getElementById('snd-wrong');

    if (choice === correct) {
        scoreCorrect++;
        document.getElementById('score-correct').innerText = scoreCorrect;
        if(sndCorrect) sndCorrect.play();
        msg.innerText = "Giỏi quá! 🐒🍌 " + quizData[currentIdx].hint;
        msg.style.borderColor = "var(--success-color)";
    } else {
        scoreWrong++;
        document.getElementById('score-wrong').innerText = scoreWrong;
        if(sndWrong) sndWrong.play();
        msg.innerText = "Học sinh Lập Nghiệp lưu ý: " + quizData[currentIdx].hint;
        msg.style.borderColor = "var(--error-color)";
    }
    currentIdx++;
    setTimeout(loadQuestion, 2500);
}

function showResult() {
    document.getElementById('quiz-section').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';
    const finalScore = (scoreCorrect / quizData.length * 10).toFixed(1);
    document.getElementById('final-stats').innerHTML = `Đúng: ${scoreCorrect} | Sai: ${scoreWrong} <br> <b>Điểm số: ${finalScore}/10</b>`;
    document.getElementById('final-message').innerText = scoreCorrect >= 28 ? 
        "Học sinh THPT LẬP NGHIỆP quá xuất sắc! 🌟" : 
        "Hãy luyện tập thêm cùng Khỉ con nhé! 💪";
}

function restartGame() {
    currentIdx = 0; scoreCorrect = 0; scoreWrong = 0;
    document.getElementById('score-correct').innerText = 0;
    document.getElementById('score-wrong').innerText = 0;
    document.getElementById('quiz-section').style.display = 'block';
    document.getElementById('result-screen').style.display = 'none';
    init();
}

window.onload = init;