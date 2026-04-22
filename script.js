// Academy State Management - Startup Master Edition
let studentName = "";
let completedClasses = new Set();
let currentPronounceIndex = 0;
let currentQuizIndex = 0;
let quizScore = 0;

const LESSON_DATA = {
    1: {
        title: "Class 1: Master the Basics - Articles",
        content: `
            <h1 class="lesson-h">English Articles Made Easy</h1>
            <p>Articles help us understand if we are talking about something in general or something specific.</p>
            
            <h3 class="lesson-sub">Using A and AN (عام پہچان)</h3>
            <p>We use <b>A</b> for consonant sounds and <b>AN</b> for vowel sounds (a, e, i, o, u).</p>
            <table class="vocab-table">
                <tr><th>English</th><th>Urdu Translation</th></tr>
                <tr><td>A book</td><td>ایک کتاب</td></tr>
                <tr><td>An apple</td><td>ایک سیب</td></tr>
                <tr><td>A teacher</td><td>ایک استاد</td></tr>
                <tr><td>An orange</td><td>ایک مالٹا</td></tr>
                <tr><td>A house</td><td>ایک گھر</td></tr>
                <tr><td>An hour</td><td>ایک گھنٹہ</td></tr>
            </table>

            <h3 class="lesson-sub">Using THE (خاص پہچان)</h3>
            <p>We use <b>The</b> when we talk about something specific or unique in the world.</p>
            <div class="example-box">
                <p>1. <b>The</b> Sun is bright. (سورج روشن ہے)</p>
                <p>2. I saw a bird. <b>The</b> bird was blue. (میں نے ایک پرندہ دیکھا۔ پرندہ نیلا تھا۔)</p>
            </div>
        `
    },
    2: {
        title: "Class 2: The Tense Hub - Present & Past",
        content: `
            <h1 class="lesson-h">Simple Tenses for Beginners</h1>
            <p>Let's learn how to talk about today and yesterday simply.</p>

            <h3 class="lesson-sub">Present Indefinite (تا ہے، تی ہے)</h3>
            <table class="vocab-table">
                <tr><th>English Example</th><th>Urdu Meaning</th></tr>
                <tr><td>He eats.</td><td>وہ کھاتا ہے۔</td></tr>
                <tr><td>She sings.</td><td>وہ گاتی ہے۔</td></tr>
                <tr><td>They play.</td><td>وہ کھیلتے ہیں۔</td></tr>
                <tr><td>I run.</td><td>میں بھاگتا ہوں۔</td></tr>
                <tr><td>We study.</td><td>ہم پڑھتے ہیں۔</td></tr>
                <tr><td>Birds fly.</td><td>پرندے اڑتے ہیں۔</td></tr>
            </table>

            <h3 class="lesson-sub">Past Indefinite (ماضی - الف، یے)</h3>
            <table class="vocab-table">
                <tr><th>English Example</th><th>Urdu Meaning</th></tr>
                <tr><td>He ate.</td><td>اس نے کھایا۔</td></tr>
                <tr><td>She sang.</td><td>اس نے گایا۔</td></tr>
                <tr><td>They played.</td><td>وہ کھیلے۔</td></tr>
                <tr><td>I ran.</td><td>میں بھاگا۔</td></tr>
                <tr><td>We studied.</td><td>ہم نے پڑھا۔</td></tr>
                <tr><td>It rained.</td><td>بارش ہوئی۔</td></tr>
            </table>
        `
    },
    3: {
        title: "Class 3: Vocabulary Hub - Nature",
        content: `
            <h1 class="lesson-h">Fruits, Vegetables & Birds</h1>
            
            <h3 class="lesson-sub">Fruits (پھل)</h3>
            <table class="vocab-table">
                <tr><th>English Name</th><th>Urdu Name</th></tr>
                <tr><td>Apple</td><td>سیب</td></tr>
                <tr><td>Banana</td><td>کیلا</td></tr>
                <tr><td>Mango</td><td>آم</td></tr>
                <tr><td>Grapes</td><td>انگور</td></tr>
                <tr><td>Orange</td><td>مالٹا</td></tr>
                <tr><td>Peach</td><td>آڑو</td></tr>
            </table>

            <h3 class="lesson-sub">Vegetables (سبزیاں)</h3>
            <table class="vocab-table">
                <tr><th>English Name</th><th>Urdu Name</th></tr>
                <tr><td>Potato</td><td>آلو</td></tr>
                <tr><td>Onion</td><td>پیاز</td></tr>
                <tr><td>Tomato</td><td>ٹماٹر</td></tr>
                <tr><td>Carrot</td><td>گاجر</td></tr>
                <tr><td>Garlic</td><td>لہسن</td></tr>
                <tr><td>Ginger</td><td>ادرک</td></tr>
            </table>
        `
    },
    4: {
        title: "Class 4: Living World & Tools",
        content: `
            <h1 class="lesson-h">Animals, Birds & Tools</h1>
            
            <h3 class="lesson-sub">Animals (جانور)</h3>
            <table class="vocab-table">
                <tr><th>English</th><th>Urdu</th></tr>
                <tr><td>Lion</td><td>شیر</td></tr>
                <tr><td>Elephant</td><td>ہاتھی</td></tr>
                <tr><td>Horse</td><td>گھوڑا</td></tr>
                <tr><td>Cat</td><td>بلی</td></tr>
                <tr><td>Dog</td><td>کتا</td></tr>
                <tr><td>Rabbit</td><td>خرگوش</td></tr>
            </table>

            <h3 class="lesson-sub">Tools (اوزار)</h3>
            <table class="vocab-table">
                <tr><th>English</th><th>Urdu</th></tr>
                <tr><td>Hammer</td><td>ہتھوڑا</td></tr>
                <tr><td>Saw</td><td>آری</td></tr>
                <tr><td>Scissors</td><td>کینچی</td></tr>
                <tr><td>Nail</td><td>کیل</td></tr>
                <tr><td>Wrench</td><td>رینچ</td></tr>
            </table>
        `
    },
    5: {
        title: "Class 5: Short Command Sentences",
        content: `
            <h1 class="lesson-h">2-Word Sentences for Daily Use</h1>
            <p>Start speaking English instantly with these short phrases.</p>
            <table class="vocab-table">
                <tr><th>English Phrase</th><th>Urdu Translation</th></tr>
                <tr><td>Come here</td><td>یہاں آؤ</td></tr>
                <tr><td>Go there</td><td>وہاں جاؤ</td></tr>
                <tr><td>Speak up</td><td>اونچا بولو</td></tr>
                <tr><td>Sit down</td><td>بیٹھ جاؤ</td></tr>
                <tr><td>Stand up</td><td>کھڑے ہو جاؤ</td></tr>
                <tr><td>Stop it</td><td>اسے روکو</td></tr>
                <tr><td>Think again</td><td>دوبارہ سوچو</td></tr>
                <tr><td>Move aside</td><td>ایک طرف ہو جاؤ</td></tr>
            </table>
        `
    },
    6: {
        title: "Class 6: Everyday Conversations",
        content: `
            <h1 class="lesson-h">Common English Dialogues</h1>
            <table class="vocab-table">
                <tr><th>English</th><th>Urdu</th></tr>
                <tr><td>How are you?</td><td>آپ کیسے ہیں؟</td></tr>
                <tr><td>I am fine.</td><td>میں ٹھیک ہوں۔</td></tr>
                <tr><td>Where do you live?</td><td>آپ کہاں رہتے ہیں؟</td></tr>
                <tr><td>Nice to meet you.</td><td>آپ سے مل کر خوشی ہوئی۔</td></tr>
                <tr><td>Please help me.</td><td>براہ کرم میری مدد کریں۔</td></tr>
            </table>
        `
    },
    7: {
        title: "Class 7: Basic Grammar Rules",
        content: `
            <h1 class="lesson-h">Nouns and Pronouns</h1>
            <p>Learn how to name things and people correctly.</p>
            <div class="example-box">
                <b>Noun:</b> Name of a person, place, or thing (e.g., Ahmed, Lahore, Pen).
                <br><b>Pronoun:</b> Words used instead of names (e.g., He, She, They, I).
            </div>
        `
    },
    8: {
        title: "Class 8: Graduation & Speaking Pro",
        content: `
            <h1 class="lesson-h">The Public Podium</h1>
            <p>Congratulations! You have mastered the startup level of English communication.</p>
            <div class="example-box">
                <p>Speak with confidence and keep practicing every day!</p>
            </div>
        `
    }
};

const pronounceWords = ["Apple", "Mango", "Lion", "Hammer", "Knowledge", "Success"];
const eliteQuizzes = [
    { question: "Urdu of 'Garlic'?", options: ["ادرک", "لہسن"], correct: 1 },
    { question: "Identify: 'He reads'", options: ["Present Simple", "Past Simple"], correct: 0 }
];

// App Core Logic
function startApp() {
    try {
        const input = document.getElementById('user-name');
        if (!input || !input.value.trim()) {
            alert("Please enter your name!");
            return;
        }
        studentName = input.value.trim();
        
        // Safety checks for UI updates
        const displayName = document.getElementById('display-name');
        const welcomeTitle = document.getElementById('welcome-title');
        const welcomeScreen = document.getElementById('welcome-screen');
        const mainContent = document.getElementById('main-content');

        if(displayName) displayName.innerText = studentName;
        if(welcomeTitle) welcomeTitle.innerText = `Welcome to the Academy, ${studentName}`;
        
        if(welcomeScreen) welcomeScreen.classList.add('hidden');
        if(mainContent) mainContent.style.display = "block";
        
        updatePronounceWord();
        updateProgress();
        console.log("Academy Started for:", studentName);
    } catch (e) {
        console.error("Critical Error during startApp:", e);
        alert("There was an issue starting the academy. Please check the console.");
    }
}

function openLesson(id) {
    const v = document.getElementById('lesson-viewer');
    const b = document.getElementById('lesson-body');
    if (LESSON_DATA[id]) {
        b.innerHTML = LESSON_DATA[id].content + `<div style="text-align:center;margin-top:3rem"><button class="btn-elite" onclick="markCompleted(${id})">Complete Class</button></div>`;
        v.style.display = "block";
        document.body.style.overflow = "hidden";
    }
}

function closeLesson() { document.getElementById('lesson-viewer').style.display="none"; document.body.style.overflow="auto"; }

function markCompleted(id) {
    completedClasses.add(id);
    updateProgress();
    closeLesson();
    const cards = document.querySelectorAll('.elite-card');
    if (cards[id-1]) cards[id-1].style.borderColor = "var(--accent)";
}

function updateProgress() {
    const p = Math.round((completedClasses.size / 8) * 100);
    const bar = document.getElementById('progress-bar');
    const text = document.getElementById('progress-text');
    if(bar) bar.style.width = p + "%";
    if(text) text.innerText = p + "%";
    if (p === 100 && document.getElementById('download-cert')) {
        document.getElementById('download-cert').style.display = "block";
    }
}

function updatePronounceWord() { 
    const p = document.getElementById('pronounce-word');
    if(p) p.innerText = pronounceWords[currentPronounceIndex]; 
}

function nextWord() {
    currentPronounceIndex = (currentPronounceIndex + 1) % pronounceWords.length;
    updatePronounceWord();
    const s = document.getElementById('practice-status');
    if(s) s.innerText = "Ready!";
}

function listenToWord() { 
    try {
        const u = new SpeechSynthesisUtterance(pronounceWords[currentPronounceIndex]); 
        u.lang='en-US'; 
        window.speechSynthesis.speak(u); 
    } catch(e) { console.error(e); }
}

function speakWord() {
    try {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) {
            alert("Speech recognition is not supported in this browser.");
            return;
        }
        const r = new SpeechRec();
        r.lang = 'en-US';
        const s = document.getElementById('practice-status');
        if(s) s.innerText = "Listening...";
        r.onresult = (e) => {
            if (e.results[0][0].transcript.toLowerCase().includes(pronounceWords[currentPronounceIndex].toLowerCase())) {
                if(s) s.innerText = "Excellent!";
                setTimeout(() => { nextWord(); }, 1000);
            } else { 
                if(s) s.innerText = "Try again!"; 
            }
        };
        r.start();
    } catch (e) { console.error(e); }
}

function loadQuiz() {
    const container = document.getElementById('quiz-container');
    if (currentQuizIndex >= eliteQuizzes.length) {
        if(container) container.innerHTML = `<div style="text-align:center;"><h2>Your Score: ${quizScore}/${eliteQuizzes.length}</h2><button class="btn-elite" onclick="location.reload()">Start Over</button></div>`;
        return;
    }
    const q = eliteQuizzes[currentQuizIndex];
    const qText = document.getElementById('quiz-question');
    const o = document.getElementById('quiz-options');
    if(qText) qText.innerText = q.question;
    if(o) {
        o.innerHTML = "";
        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.innerText = opt; btn.className = "btn-elite";
            btn.onclick = () => { if (idx === q.correct) quizScore++; currentQuizIndex++; loadQuiz(); };
            o.appendChild(btn);
        });
    }
}
window.startQuiz = () => { currentQuizIndex=0; quizScore=0; loadQuiz(); };

function downloadCertificate() {
    const w = window.open('', '_blank');
    w.document.write(`<html><head><title>Certificate</title><style>body{background:#0f172a;color:white;text-align:center;padding:100px;font-family:sans-serif}.cert{border:10px solid #6366f1;padding:50px;border-radius:20px}h1{color:#eab308;font-size:50px}</style></head><body><div class="cert"><h2>Official Certificate</h2><h1>${studentName}</h1><p>Master of Beginner English Academy</p></div><script>setTimeout(()=>window.print(),500)</script></body></html>`);
}
