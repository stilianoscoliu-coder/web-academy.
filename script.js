/* =====================================
   QUESTION DATABASE
===================================== */

const tests = {

    /* =================================
       HTML
    ================================= */

    html: [

        {
            question: "Çfarë është HTML?",
            answers: [
                "Gjuhë programimi",
                "Gjuhë markup për strukturën e faqeve web",
                "Sistem operativ",
                "Database"
            ],
            correct: 1
        },

        {
            question: "Cila është struktura bazë e një dokumenti HTML?",
            answers: [
                "<html>, <head>, <body>",
                "<css>, <js>, <php>",
                "<header>, <footer>",
                "<div>, <span>"
            ],
            correct: 0
        },

        {
            question: "Cili element përdoret për titullin më të madh?",
            answers: [
                "<h6>",
                "<title>",
                "<h1>",
                "<heading>"
            ],
            correct: 2
        },

        {
            question: "Cili element përdoret për të krijuar një paragraf?",
            answers: [
                "<text>",
                "<p>",
                "<paragraph>",
                "<para>"
            ],
            correct: 1
        },

        {
            question: "Si krijohet një link në HTML?",
            answers: [
                "<link href='...'>",
                "<a href='...'>",
                "<url='...'>",
                "<href='...'>"
            ],
            correct: 1
        },

        {
            question: "Cili atribut përdoret për përshkrimin alternativ të një imazhi?",
            answers: [
                "src",
                "title",
                "alt",
                "description"
            ],
            correct: 2
        },

        {
            question: "Cili element krijon një listë të pa renditur?",
            answers: [
                "<ol>",
                "<list>",
                "<ul>",
                "<li>"
            ],
            correct: 2
        },

        {
            question: "Cili element krijon një listë të renditur?",
            answers: [
                "<ul>",
                "<ol>",
                "<li>",
                "<order>"
            ],
            correct: 1
        },

        {
            question: "Cili element përdoret për një rresht të tabelës?",
            answers: [
                "<td>",
                "<th>",
                "<tr>",
                "<table-row>"
            ],
            correct: 2
        },

        {
            question: "Cili është ndryshimi kryesor midis id dhe class?",
            answers: [
                "Nuk ka ndryshim",
                "id zakonisht identifikon një element unik, class mund të përdoret në disa elemente",
                "class është vetëm për JavaScript",
                "id përdoret vetëm për ngjyra"
            ],
            correct: 1
        },

        {
            question: "Për çfarë përdoret <div>?",
            answers: [
                "Për video",
                "Për grupimin dhe organizimin e përmbajtjes",
                "Për database",
                "Për password"
            ],
            correct: 1
        },

        {
            question: "Për çfarë përdoret <span>?",
            answers: [
                "Për të grupuar tekst ose përmbajtje inline",
                "Për krijimin e tabelave",
                "Për krijimin e formularëve",
                "Për video"
            ],
            correct: 0
        },

        {
            question: "Cili element përdoret për të krijuar një formular?",
            answers: [
                "<input>",
                "<form>",
                "<data>",
                "<fields>"
            ],
            correct: 1
        },

        {
            question: "Cili input përdoret për checkbox?",
            answers: [
                "<input type='check'>",
                "<input type='checkbox'>",
                "<checkbox>",
                "<input check='true'>"
            ],
            correct: 1
        },

        {
            question: "Cili element përdoret për dropdown?",
            answers: [
                "<dropdown>",
                "<select>",
                "<options>",
                "<list>"
            ],
            correct: 1
        },

        {
            question: "Cili është një element semantic?",
            answers: [
                "<div>",
                "<span>",
                "<header>",
                "<box>"
            ],
            correct: 2
        },

        {
            question: "Cili kombinim përmban elemente semantic?",
            answers: [
                "<header>, <nav>, <main>, <footer>",
                "<div>, <span>, <b>, <i>",
                "<box>, <section2>, <text>",
                "<style>, <script>, <link>"
            ],
            correct: 0
        },

        {
            question: "Cili element përdoret për të vendosur video?",
            answers: [
                "<movie>",
                "<media>",
                "<video>",
                "<mp4>"
            ],
            correct: 2
        },

        {
            question: "Cili është elementi më i përshtatshëm për seksionin e navigimit?",
            answers: [
                "<navigation>",
                "<nav>",
                "<menu-bar>",
                "<links>"
            ],
            correct: 1
        },

        {
            question: "Cila nga këto është një praktikë e mirë për një Contact Us form?",
            answers: [
                "Të përdorësh input për emër dhe email",
                "Të vendosësh të gjitha të dhënat në një <h1>",
                "Të mos përdorësh label",
                "Të përdorësh vetëm <div>"
            ],
            correct: 0
        }

    ],


    /* =================================
       CSS
    ================================= */

    css: [

        {
            question: "Çfarë është CSS?",
            answers: [
                "Gjuhë database",
                "Gjuhë për stilimin dhe dizajnimin e HTML",
                "Gjuhë për server",
                "Sistem operativ"
            ],
            correct: 1
        },

        {
            question: "Cilat janë 3 mënyrat kryesore për të përdorur CSS?",
            answers: [
                "HTML, PHP, SQL",
                "Inline, Internal, External",
                "Header, Body, Footer",
                "Class, ID, Tag"
            ],
            correct: 1
        },

        {
            question: "Çfarë është një selector në CSS?",
            answers: [
                "Mënyra për të zgjedhur elementet HTML që do stilohen",
                "Një file HTML",
                "Një database",
                "Një image"
            ],
            correct: 0
        },

        {
            question: "Cili selector përdoret për një class?",
            answers: [
                "#class",
                ".class",
                "@class",
                "*class"
            ],
            correct: 1
        },

        {
            question: "Cili selector përdoret për një id?",
            answers: [
                ".id",
                "#id",
                "@id",
                "$id"
            ],
            correct: 1
        },

        {
            question: "Si ndryshohet ngjyra e tekstit?",
            answers: [
                "text-color: red;",
                "font-color: red;",
                "color: red;",
                "letter-color: red;"
            ],
            correct: 2
        },

        {
            question: "Cila property vendos background?",
            answers: [
                "background",
                "bg",
                "back",
                "background-color-only"
            ],
            correct: 0
        },

        {
            question: "Cila property ndryshon madhësinë e tekstit?",
            answers: [
                "text-size",
                "font-size",
                "size-text",
                "letter-size"
            ],
            correct: 1
        },

        {
            question: "Cila property vendos border?",
            answers: [
                "line",
                "border",
                "outline-box",
                "box-border-style-only"
            ],
            correct: 1
        },

        {
            question: "Cilat janë pjesët kryesore të Box Model?",
            answers: [
                "Content, Padding, Border, Margin",
                "HTML, CSS, JS, PHP",
                "Width, Height, Color, Font",
                "Header, Main, Footer, Nav"
            ],
            correct: 0
        },

        {
            question: "Çfarë bën padding?",
            answers: [
                "Krijon hapësirë jashtë elementit",
                "Krijon hapësirë midis content dhe border",
                "Ndryshon ngjyrën",
                "Ndryshon fontin"
            ],
            correct: 1
        },

        {
            question: "Çfarë bën margin?",
            answers: [
                "Krijon hapësirë jashtë elementit",
                "Ndryshon tekstin",
                "Vendos background",
                "Krijon border"
            ],
            correct: 0
        },

        {
            question: "Cila vlerë e display e bën elementin block?",
            answers: [
                "display: block;",
                "display: box;",
                "display: full;",
                "display: element;"
            ],
            correct: 0
        },

        {
            question: "Cila nga këto është vlerë e position?",
            answers: [
                "absolute",
                "horizontal",
                "center",
                "flexbox"
            ],
            correct: 0
        },

        {
            question: "Cila property përdoret shpesh për Flexbox?",
            answers: [
                "display: flex;",
                "display: box;",
                "flex: true;",
                "position: flex;"
            ],
            correct: 0
        },

        {
            question: "Si qendrohet horizontalisht dhe vertikalisht me Flexbox?",
            answers: [
                "align: center;",
                "justify-content: center; align-items: center;",
                "center: true;",
                "position: center;"
            ],
            correct: 1
        },

        {
            question: "Cila teknologji përdoret për të krijuar Grid Layout?",
            answers: [
                "display: grid;",
                "display: table-only;",
                "grid: true;",
                "layout: grid;"
            ],
            correct: 0
        },

        {
            question: "Si krijohen 3 kolona me CSS Grid?",
            answers: [
                "grid-columns: 3;",
                "grid-template-columns: repeat(3, 1fr);",
                "columns: grid 3;",
                "grid: 3 columns;"
            ],
            correct: 1
        },

        {
            question: "Cili pseudo-class përdoret kur mouse është mbi një element?",
            answers: [
                ":click",
                ":hover",
                ":mouse",
                ":over"
            ],
            correct: 1
        },

        {
            question: "Çfarë është Media Query?",
            answers: [
                "Mënyrë për ta bërë CSS responsive sipas madhësisë së ekranit",
                "Një database",
                "Një JavaScript function",
                "Një HTML tag"
            ],
            correct: 0
        }

    ],


    /* =================================
       JAVASCRIPT
    ================================= */

    js: [

        {
            question: "Çfarë është JavaScript?",
            answers: [
                "Gjuhë programimi",
                "Gjuhë markup",
                "Database",
                "Sistem operativ"
            ],
            correct: 0
        },

        {
            question: "Si lidhet JavaScript me HTML?",
            answers: [
                "Me <script>",
                "Me <javascript>",
                "Me <codejs>",
                "Me <program>"
            ],
            correct: 0
        },

        {
            question: "Cila deklaratë përdoret për një variable që mund të ndryshojë?",
            answers: [
                "const",
                "let",
                "fixed",
                "variable"
            ],
            correct: 1
        },

        {
            question: "Cila deklaratë përdoret për një vlerë që nuk duhet të ri-caktohet?",
            answers: [
                "let",
                "change",
                "const",
                "static-var"
            ],
            correct: 2
        },

        {
            question: "Cila nga këto është një data type në JavaScript?",
            answers: [
                "String",
                "HTML",
                "CSS",
                "Selector"
            ],
            correct: 0
        },

        {
            question: "Cila është mënyra e saktë për të ruajtur emrin?",
            answers: [
                "let name = 'Stelio';",
                "name := 'Stelio';",
                "string name = Stelio;",
                "variable name = Stelio;"
            ],
            correct: 0
        },

        {
            question: "Çfarë bën operatori + me dy numra?",
            answers: [
                "I mbledh",
                "I shumëzon",
                "I ndan",
                "I fshin"
            ],
            correct: 0
        },

        {
            question: "Për çfarë përdoret if / else?",
            answers: [
                "Për kushte",
                "Për CSS",
                "Për krijimin e HTML",
                "Për database"
            ],
            correct: 0
        },

        {
            question: "Cili operator kontrollon nëse një numër është më i madh se 0?",
            answers: [
                "<",
                ">",
                "=",
                "!="
            ],
            correct: 1
        },

        {
            question: "Si kontrollojmë nëse mosha është 18 ose më shumë?",
            answers: [
                "age > 18",
                "age >= 18",
                "age = 18",
                "age <= 18"
            ],
            correct: 1
        },

        {
            question: "Çfarë është for loop?",
            answers: [
                "Përsërit një pjesë të kodit",
                "Krijon HTML",
                "Ndryshon CSS",
                "Fshin variables"
            ],
            correct: 0
        },

        {
            question: "Cili loop mund të shfaqë numrat 1 deri në 10?",
            answers: [
                "for(let i=1; i<=10; i++)",
                "loop(1,10)",
                "repeat 1-10",
                "for(10)"
            ],
            correct: 0
        },

        {
            question: "Çfarë është function?",
            answers: [
                "Një bllok kodi që mund të ekzekutohet",
                "Një HTML element",
                "Një CSS selector",
                "Një image"
            ],
            correct: 0
        },

        {
            question: "Cila function mbledh dy numra?",
            answers: [
                "function add(a,b){ return a+b; }",
                "function add = a+b",
                "add(a,b) = a+b",
                "sum function a,b"
            ],
            correct: 0
        },

        {
            question: "Çfarë është array?",
            answers: [
                "Koleksion vlerash",
                "Një HTML tag",
                "Një CSS property",
                "Një browser"
            ],
            correct: 0
        },

        {
            question: "Si merret elementi i parë i një array?",
            answers: [
                "array[0]",
                "array[1]",
                "array.first",
                "array.start"
            ],
            correct: 0
        },

        {
            question: "Çfarë është object?",
            answers: [
                "Strukturë që ruan të dhëna në properties dhe values",
                "Një image",
                "Një HTML page",
                "Një CSS file"
            ],
            correct: 0
        },

        {
            question: "Çfarë është DOM?",
            answers: [
                "Modeli që JavaScript përdor për të punuar me dokumentin HTML",
                "Database",
                "CSS framework",
                "Sistem operativ"
            ],
            correct: 0
        },

        {
            question: "Cila metodë mund të ndryshojë tekstin e një elementi?",
            answers: [
                "element.textContent",
                "element.changeTextOnly",
                "element.text",
                "element.writeHTMLOnly"
            ],
            correct: 0
        },

        {
            question: "Si mund të reagojë JavaScript kur klikohet një button?",
            answers: [
                "Me event listener",
                "Me CSS vetëm",
                "Me database",
                "Me <click>"
            ],
            correct: 0
        }

    ]

};


/* =====================================
   VARIABLES
===================================== */

let currentTest = "";

let currentQuestion = 0;

let selectedAnswers = [];

let timer;

let timeLeft = 20 * 60;


/* =====================================
   START TEST
===================================== */

function startTest(testName) {

    currentTest = testName;

    currentQuestion = 0;

    selectedAnswers =
        new Array(tests[testName].length).fill(null);

    timeLeft = 20 * 60;

    document
        .getElementById("home")
        .classList.add("hidden");

    document
        .getElementById("tests")
        .classList.add("hidden");

    document
        .getElementById("about")
        .classList.add("hidden");

    document
        .getElementById("quiz-section")
        .classList.remove("hidden");

    document
        .getElementById("result-section")
        .classList.add("hidden");

    window.scrollTo(0, 0);

    startTimer();

    showQuestion();
}


/* =====================================
   SHOW QUESTION
===================================== */

function showQuestion() {

    const questionData =
        tests[currentTest][currentQuestion];

    const total =
        tests[currentTest].length;

    document.getElementById("question").textContent =
        questionData.question;

    document.getElementById("question-number").textContent =
        `Pyetja ${currentQuestion + 1} / ${total}`;

    const percent =
        Math.round(
            ((currentQuestion) / total) * 100
        );

    document.getElementById("progress-percent").textContent =
        `${percent}%`;

    document.getElementById("progress").style.width =
        `${percent}%`;

    let category = "";

    if (currentTest === "html") {
        category = "HTML";
    }

    if (currentTest === "css") {
        category = "CSS";
    }

    if (currentTest === "js") {
        category = "JAVASCRIPT";
    }

    document.getElementById("category-label").textContent =
        category;


    const answersContainer =
        document.getElementById("answers");

    answersContainer.innerHTML = "";


    questionData.answers.forEach(
        (answer, index) => {

            const button =
                document.createElement("button");

            button.className = "answer";

            button.textContent =
                `${String.fromCharCode(65 + index)}. ${answer}`;


            if (
                selectedAnswers[currentQuestion] === index
            ) {
                button.classList.add("selected");
            }


            button.onclick = () => {

                selectedAnswers[currentQuestion] =
                    index;

                showQuestion();

            };


            answersContainer.appendChild(button);

        }
    );


    document.getElementById("prev-btn").style.visibility =
        currentQuestion === 0
            ? "hidden"
            : "visible";


    if (currentQuestion === total - 1) {

        document.getElementById("next-btn").textContent =
            "Përfundo testin ✓";

    } else {

        document.getElementById("next-btn").textContent =
            "Tjetër →";

    }

}


/* =====================================
   NEXT
===================================== */

function nextQuestion() {

    const total =
        tests[currentTest].length;


    if (
        selectedAnswers[currentQuestion] === null
    ) {

        alert("Zgjidh një përgjigje përpara se të vazhdosh.");

        return;

    }


    if (currentQuestion < total - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        finishTest();

    }

}


/* =====================================
   PREVIOUS
===================================== */

function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();

    }

}


/* =====================================
   TIMER
===================================== */

function startTimer() {

    clearInterval(timer);

    updateTimer();

    timer = setInterval(() => {

        timeLeft--;

        updateTimer();


        if (timeLeft <= 0) {

            clearInterval(timer);

            alert(
                "Koha përfundoi! Testi do të dorëzohet automatikisht."
            );

            finishTest();

        }

    }, 1000);

}


function updateTimer() {

    const minutes =
        Math.floor(timeLeft / 60);

    const seconds =
        timeLeft % 60;


    document.getElementById("timer").textContent =
        `⏱️ ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}


/* =====================================
   FINISH TEST
===================================== */

function finishTest() {

    clearInterval(timer);

    const questions =
        tests[currentTest];

    let correct = 0;


    questions.forEach(
        (question, index) => {

            if (
                selectedAnswers[index] ===
                question.correct
            ) {

                correct++;

            }

        }
    );


    const total =
        questions.length;

    const wrong =
        total - correct;

    const percentage =
        Math.round(
            (correct / total) * 100
        );


    document
        .getElementById("quiz-section")
        .classList.add("hidden");

    document
        .getElementById("result-section")
        .classList.remove("hidden");


    document.getElementById("score").textContent =
        `${percentage}%`;

    document.getElementById("correct").textContent =
        correct;

    document.getElementById("wrong").textContent =
        wrong;

    document.getElementById("total").textContent =
        total;


    let message = "";

    if (percentage >= 90) {

        message =
            "🏆 Shkëlqyeshëm! Ke njohuri shumë të mira.";

    } else if (percentage >= 75) {

        message =
            "👏 Shumë mirë! Je në rrugën e duhur.";

    } else if (percentage >= 60) {

        message =
            "👍 Mirë! Por ke ende disa tema për të përsëritur.";

    } else {

        message =
            "📚 Duhet të përsërisësh disa nga temat e kursit.";

    }


    document.getElementById("result-message").textContent =
        message;

    window.scrollTo(0, 0);

}


/* =====================================
   RESTART
===================================== */

function restartTest() {

    startTest(currentTest);

}


/* =====================================
   EXIT
===================================== */

function exitQuiz() {

    clearInterval(timer);

    goHome();

}


/* =====================================
   HOME
===================================== */

function goHome() {

    clearInterval(timer);

    document
        .getElementById("quiz-section")
        .classList.add("hidden");

    document
        .getElementById("result-section")
        .classList.add("hidden");

    document
        .getElementById("home")
        .classList.remove("hidden");

    document
        .getElementById("tests")
        .classList.remove("hidden");

    document
        .getElementById("about")
        .classList.remove("hidden");

    window.scrollTo(0, 0);

}