const questions = [
    {
        title: "Frage 1: Rathaus und Oberbürgermeisterwahl",
        type: "selection",
        question: `Alle 8 Jahre wird in Ravensburg der Oberbürgermeister gewählt. Bei der letzten Wahl verteilten sich 28.000 gültige Stimmen auf vier Kanditaten. Der Sieger konnte schließlich 2.000, 4.000 bzw. 6.000 Stimmen mehr auf sich vereinigen als seine drei Konkurrenten.
Wie viele Stimmen hat der neue Oberbürgermeister erhalten?`,
        answers: ["6000", "8000", "10000", "12000"],
        solutions: ["10000"],
        explanation: `Es gab vier OB Kanditanten A, B, C, und D. A hat die Wahl gewonnen.
(1) A+B+C+D = 28000 (Es wurden 28.000 Stimmen für alle Kandidaten abgegeben)
(2) A = B+2000 (Kandidat A hat 2000 Stimmen mehr geholt wir Kandidat B)
(3) A = C+4000 (Kandidat A hat 4000 Stimmen mehr geholt wir Kandidat C)
(4) A = D+6000 (Kandidat A hat 6000 Stimmen mehr geholt wir Kandidat D)
Nun setzt man die Gleichungen (2)-(4) in Gleichung (1) ein:
A+(A-2000)+(A-4000)+(A-6000)=28000
Die Kandiaten haben folgende Anzahl an Stimmen erhalten:
A=10000; B=8000; C=6000; D=4000`
    },
    {
        title: "Frage 2: Sparkasse Ravensburg / Waagehaus",
        type: "selection",
        question: `Auf einer gewöhnlichen Balkenwaage sind folgende Gegenstände im Gleichgewicht:
TODO: Beschreibung als Bilder
- Quadrat mit Kreis und zwei Dreieck
- Kreis mit Dreieck und Fünfeck
- Quadrat mit zwei Fünfecken
Bei welchen Gegenständen ist die Balkenwaage ebenfalls in der Waage?`,
        answers: ["Kreis und drei Dreiecke","Quadrat und drei Dreiecke","Fünfeck und drei Dreiecke","Quadrat und drei Kreise"],
        solutions: ["Fünfeck und drei Dreiecke"],
        explanation: `Aus der Frage ergeben sich folgende Gleichungen:
(1) Q  = K+2D   (Quadrat mit Kreis und zwei Dreieck)
(2) K  = D+F    (Kreis mit Dreieck und Fünfeck)
(3) Q = 2F      (Quadrat mit zwei Fünfecken)
Nach ineinander einsetzen und umformen ergibt sich:
2F = Q = K+2D = 3D+F  
→ F = 3D,
→ K = 4D,
→ Q = 6D,
→ 2Q = 3K`
    },
    {
        title: "Frage 3: Hexenhammer",
        type: "selection",
        question: `Im Jahr 1484 leitete der päpstliche Inquisitor Heinrich Kramer in Ravensburg eine der ersten systematischen Hexenverfolgungen in Deutschland. Auf seinen Aufruf hin wurden sechs Frauen verhaftet und unter Folter befragt – ihnen wurde unter anderem vorgeworfen, Hagelunwetter und Überschwemmungen herbeigezaubert zu haben. Zwei der Frauen – Agnes Bader und Anna Mindelheimer – gestanden den Teufelspakt und wurden vor dem Stadtgericht zum Tod auf dem Scheiterhaufen verurteilt.
Diese Ravensburger Prozesse markierten den Auftakt zu einer größeren Welle der Hexenverfolgung im Bodenseeraum. Insgesamt kamen mindestens 48 Frauen im Zuge dieser frühen Verfolgungen ums Leben.
Aus seinen Erfahrungen in Ravensburg zog Kramer Schlüsse und verarbeitete diese im berüchtigten Buch Malleus Maleficarum (Hexenhammer), das 1486 erstmals erschien. Das Werk diente als Handbuch für Hexenjäger und beeinflusste die Verfolgungspraxis in Europa für Jahrhunderte.
Sie stehen nun auf dem Holzmarkt. Finden Sie in der näheren Umgebung einen Hinweis auf folgende Frage: Wo wurden Agnes Bader und Anna Mindelheimer gefangen gehalten?
(Hinweis: Beschränken Sie sich auf die historischen Gebäude.)`,
        answers: ["Grüner Turm", "Frauentor", "Bauhütte", "Untere Mang"],
        solutions: ["Grüner Turm"],
        explanation: `Siehe Hinweistafel am Grünen Turm: Vom Mittelalter bis 1942 wurde der Turm als Gefängnis genutzt.
        TODO: Bild der Hinweistafel`
    },
    {
        title: "Frage 4: Zehntscheuer – Peter Pux",
        type: "number",
        question: `Beim Konzert von Peter Pux in der Zehntscheuer in Ravensburg nahmen 140 Gäste Getränke, 100 Gäste Essen, wobei 70 Gäste sowohl Getränke als auch Essen nahmen. 10 Gäste nahmen weder Getränke noch Essen.
Wie viele Zuschauer waren insgesamt anwesend?`,
        answers: [],
        solutions: ["180"],
        explanation: `A = 140 Gäste nehmen Getränke
B = 100 Gäste nehmen Essen
AB = 70 Gäste nehmen Essen und Getränke
C = 10 nehmen weder Essen noch Getränke
Anzahl der Gäste gesamt = (A-AB)+(B-AB)+AB+C = (140-70)+(100-70)+70+10 = 180`
    },
    {
        title: "Frage 5: St. Jodok",
        type: "selection",
        question: `An welches schicksalhaftes Jahr erinnert ein Denkmal bei der Sankt Jodok Kirche?`,
        answers: ["1929", "1943", "1956", "1978"],
        solutions: ["1943"],
        explanation: `Die Gedenktafel vor der Jodok Kirche erinnert an die 29 Ravensburger, die am 13.03.1943 in das Konzentrationslager Ausschwitz-Birkenau deportiert und in den Jahren 1943 und 1944 ermordet wurden.`,
        explanationImage: "IMG_Jodok_Kirche.jpg"
    },
    {
        title: "Frage 6: Schwabenkinder",
        type: "selection",
        question: `Im 17. bis frühen 20. Jahrhundert wurden jedes Frühjahr tausende Kinder aus armen Bergregionen wie Tirol, Vorarlberg und der Schweiz nach Oberschwaben geschickt, um dort als Saisonarbeitskräfte – sogenannte Schwabenkinder – zu arbeiten. In Ravensburg fand einer der wichtigsten Vermittlungsmärkte statt.
Ein Kunstwerk des Bildhauers Peter Lenk erinnert heute in der Bachstraße an dieses Kapitel der Geschichte.
Welche Personengruppen werden in der Skulptur Ravensburger Kindermarkt (Schwabenkinder) von Peter Lenk dargestellt?`,
        answers: ["Schwabenkinder, Mönche und Adelige", "Schwabenkinder, Lehrer und Stadtwächter", "Schwabenkinder, Bauern und Viehhändler", "Schwabenkinder, Kaufleute und Fabrikarbeiter"],
        solutions: ["Schwabenkinder, Bauern und Viehhändler"],
        explanation: `Bild XY`,
        explanationImage: "IMG_Schwabenkinder.jpg"
    },
    {
        title: "Frage 7: Bachstraße - GPS Kontrollpunkt",
        type: "selection",
        question: `Ein GPS-Kontrollpunkt befindet sich in der Bachstraße.
Du möchtest zu einem bestimmten Zielpunkt navigieren, dessen GPS-Koordinaten 47 Grad 46.910 Min N, 9 Grad 36.841 Min E sind.
In welche Richtung musst du dich vom Kontrollpunkt bewegen, um dieses Ziel zu erreichen?
(Wähle die Himmelsrichtung aus, in die du dich am weiteesten bewegst.)`,
        answers: ["Norden", "Osten", "Süden", "Westen"],
        solutions: ["Osten"],
        explanation: `GPS-Koordinaten der beiden Punkte:
- Kontrollpunkt Bachstraße: 47 Grad 46.8799 Min N, 9 Grad 36.6539 Min E
- Ravensburg-Puzzel von dem Rathaus Ravensburg: 47 Grad 46.910 Min N, 9 Grad 36.841 Min E
Schritt 1: Vergleich der Breitengrade (Nord/Süd-Richtung)
→ 47 Grad 46.8799 Min N ist kleiner als 47 Grad 46.910 Min N → Ravensburg-Puzzel liegt 0.031 Min nördlich vom Kontrollpunkt.
Schritt 2: Vergleich der Längengrade (Ost/West-Richtung)
→ 9 Grad 36.6539 Min E ist kleiner als 9 Grad 36.841 Min E → Ravensburg-Puzzel liegt 0.1871 Min östlich vom Kontrollpunkt.
Vom Kontrollpunkt in der Bachstraße musst du nach Nordosten gehen, um zum Ravensburg-Puzzel zu gelangen.
Da der Ravensburg-Puzzel deutlich weiter im Osten liegt als im Norden lautet die Antwort:
Man muss nach Osten gehen.`
    },
    {
        title: "Frage 8: Seelenhaus",
        type: "number",
        question: `Es ist das frühe 15. Jahrhundert in Ravensburg. Pilger ziehen durch die Stadt – sie sind auf dem Weg nach Santiago de Compostela. Doch nicht jeder hat Geld für eine Unterkunft.
Genau hier tritt Fridrich Holbain, ein wohlhabender Patrizier (Erklärung!), auf den Plan.
Er beschließt, ein Haus zu stiften, in dem diese Pilger Unterkunft finden – bezahlen sollen sie nicht mit Münzen, sondern mit Gebeten für seine Seele und die seiner Familie.
So entsteht das Seelenhaus, ein Gebäude mitten in der Altstadt, das bis heute an diese Tradition erinnert. Die Inschrift an der Fassade verrät uns Details zum Gebäude.
In welchem Jahr wurde das Seelenhaus von Fridrich Holbain gestiftet?
(Warum wurde für ihn gebetet? Seelenhaus oder Seelhaus?)`,
        answers: [],
        solutions: ["1408"],
        explanation: `Auf der Hinweisstafel an der Südseite des Seelenhauses steht:
„Im Jahr 1408 nach Christi Geburt wurde dieses Haus von Fridrich Holbain begonnen und gestiftet.
Im Jahr 1410 nach Christi Geburt starb Fridrich Holbain, der Stifter dieses Hauses, am Festtag der heiligen Apostel Peter und Paul.
Betet zu Gott für ihn, dass er ihm gnädig sei. Amen.
Renoviert im Jahr 1933, restauriert im Jahr 1934.“`
    },
    {
        title: "Frage 9: Ravensburger Puzzel",
        type: "number",
        question: `Ravensburg ist bekannt als die Stadt der Puzzle. Ein besonderes Puzzle hat genauso viele Innenteile wie Randteile. Wie viele Teile hat dieses besondere Puzzle?
(Hinweis: Es gibt zwei Lösungen. Hier ist aber nur nach einer der beiden gesucht.)`,
        answers: [],
        solutions: ["48", "60"],
        explanation: `Seien n und m die Längen der Puzzleseiten. Für n, m>=2 gilt:
Anzahl der Innenteile = (n-2)(m-2)
Anzahl der Randteile  = 2n+2m-4
Gleichsetzen und umformulieren liefert
(n-4)(m-4) = 8
Die möglichen Faktorisierungen von 8 sind:
8 = 1x8: n=5, m=12
8 = 2x4: n=6, m=8
8 = 4x2: n=8, m=6
8 = 8x1: n=12, m=5
Es gibt also nur zwei Puzzles mit gleich vielen Innen- wie Außenteilen: 12x5 und 8x6.
Diese Puzzel haben 60 bzw. 48 Teile.`
    },
    {
        title: "Frage 10: Ratsstube",
        type: "number",
        question: `Herr und Frau Schmidt gehen zusammen mit drei befreundeten Ehepaaren auf eine Party in die Ratsstube. Bei der allgemeinen Begrüßung geben sich alle Freunde die Hand. Selbstverständlich gibt niemand sich selbst oder seinem Ehepartner die Hand.
Wie oft kommt es zu einem Handschlag?`,
        answers: [],
        solutions: ["24"],
        explanation: `Das erste Paar gibt dem zweiten, dritten und vierten Paar die Hand, also kommt es 12 mal zu einem Handschlag.
Das zweite Paar gibt noch zusätzlich noch dem dritten und viertem Paar die Hand, also kommt es zusätzlich zu 8 mal zu einem Handschlag.
Das dritte Paar gibt noch zusätzlich noch dem viertem Paar die Hand, also kommt es zusätzlich zu 4 mal zu einem Handschlag.
Das vierte Paar hat bereits dem ersten, zweiten und viertem Paar die Hand gegeben.
Also kommt es insgesamt zu 12+8+4=24 mal zu einem Handschlag.`
    },
    {
        title: "Frage 11: Kornhaus/Bücherei",
        type: "number",
        question: `Wie viele Fenster hat die Bücherei auf der Seite die zum Rathaus zeigt?`,
        answers: [],
        solutions: ["15"],
        explanation: `Bild XY`
    },
    {
        title: "Frage 12: Humpis Quartier",
        type: "selection",
        question: `Die Familie Humpis war im Spätmittelalter eine der einflussreichsten Fernhandelsfamilien in Ravensburg.
Um 1380 schlossen sie sich mit anderen Familien zur Großen Ravensburger Handelsgesellschaft zusammen.
Diese Gesellschaft betrieb Handel mit Tüchern und Stoffen bis nach Spanien und Italien und war damit eine der größten deutschen Handelsgesellschaften dieser Zeit.
Die Humpis waren dabei die bedeutendsten Mitglieder und prägten die Geschichte der Reichsstadt Ravensburg nachhaltig.
Welches Wappentier repräsentiert die Familie Humpis und dient als Maskottchen des Museums?
(Kontrollieren, dass das Wappen außen hängt)`,
        answers: ["Löwe", "Windhund", "Adler", "Bär"],
        solutions: ["Windhund"],
        explanation: `Der Name Humpis leitet sich vom mittelhochdeutschen Huntpize ab, was so viel wie Hundebiss bedeutet.
Im Familienwappen der Humpis sind drei Windhunde abgebildet – ein Symbol für Adel, Schnelligkeit und Durchsetzungsvermögen.
Diese edlen Jagdhunde galten im Mittelalter als Ausdruck noblen Selbstbewusstseins.
Der Windhund ist daher nicht nur ein Wappentier, sondern auch das Maskottchen des Museums Humpis-Quartier in Ravensburg.`
    },
    {
        title: "Frage 13: Ravensburger Heimatlied",
        type: "selection",
        question: `Welches Wort kommt im Ravensburger Heimatlied am häufigsten vor?`,
        answers: ["Ravensburg", "Stadt", "tausendmal", "Schussental"],
        solutions: ["tausendmal"],
        explanation: `Bild XY mit Zählung der Wörter`
    },
    {
        title: "Frage 14: Mehlsack",
        type: "number",
        question: `Der Mehlsack-Turm ist 51 Meter hoch und hat 253 Stufen bis zur Plattform.
Ein Besucher steigt den Turm in einem wiederholten Rhythmus:
Erst 1 Stufe, dann 2 Stufen, danach 3 Stufen,
und wiederholt diesen Zyklus, bis er die Plattform erreicht.
Frage: Wie viele Schritte muss der Besucher insgesamt machen, um die Plattform zu erreichen?`,
        answers: [],
        solutions: ["127"],
        explanation: `Ein kompletter Zyklus hat 1 + 2 + 3 = 6 Stufen. Jeder Zyklus hat 3 Schritte.
253 ÷ 6 = 42 volle Zyklen → 42 × 6 = 252 Stufen
Rest = 253 − 252 = 1 Stufe → benötigt 1 weiteren Schritt
42 Zyklen × 3 Schritte pro Zyklus + ein Schritt = 127 Schritte
Der Besucher benötigt 127 Schritte, um die Plattform des Mehlsacks zu erreichen.`
    },
    {
        title: "Frage 15: Veitsburg – Heinrich der Löwe",
        type: "number",
        question: `Bei einem Turnier, bei dem sich Ritter mit der Lanze aus dem Sattel stoßen, tritt jeder Ritter gegen jeden der anderen genau einmal an.
Nach den erfolgten 36 Waffengängen wird Ritter Kunibert vom Berg einmal mehr zum Sieger gekürt.
Sein jüngerer Bruder, Ritter Eberhart der Rote, der zum ersten Mal bei dem Turnier mitmachte, belegte leider nur den vorletzten Platz.
Auf welchem Platz genau war Eberhart?`,
        answers: [],
        solutions: ["8"],
        explanation: `Sei n die Anzahl der Teilnehmer. Teilnehmer n tritt gegen (n-1) Konkurrenten an; Teilnehmer (n-1) gegen (n-2) Konkurrenten (den Waffengang gegen Teilnehmer n haben wir bei diesem schon mitgezählt), Teilnehmer (n-2) gegen (n-3) Konkurrenten, usw. Insgesamt gibt es also
(n-1)+(n-2)+(n-3)+...+2+1 = n(n-1)/2 = 36
n(n-1)/2 = 36
n2-n-72 = 0
n = 1/2+sqrt(1/4+72) = 9
Es nehmen also genau 9 Ritter an dem Turnier teil; Ritter Eberhart wurde also Achter.`
    }
];

let current = 0;
let score = 0;

const login = document.getElementById("login");
document.title = "Escape Ravensburg";
document.getElementById("loginTitle").textContent = "Escape Ravensburg";
document.getElementById("loginText").textContent = "";
document.getElementById("code").style.display = "none";
login.querySelector("button").textContent = "Quiz starten";

function showLogin() {
    login.style.display = "none";
    document.getElementById("quiz").style.display = "block";
    showQuestion();
}

function showQuestion() {
    const question = questions[current];
    const box = document.getElementById("questionAnswers");
    document.getElementById("questionTitle").textContent = question.title;
    document.getElementById("questionContext").textContent = "";
    document.getElementById("questionText").innerHTML = question.question.replace(/\n/g, "<br>");
    box.innerHTML = "";

    if (question.type === "selection") {
        question.answers.forEach((answer) => {
            const button = document.createElement("button");
            button.className = "answer";
            button.textContent = answer;
            button.onclick = () => submitAnswer(answer, button);
            box.appendChild(button);
        });
    } else {
        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = "Antwort eingeben";
        input.setAttribute("aria-label", "Antwort eingeben");
        const button = document.createElement("button");
        button.className = "answer";
        button.textContent = "Antwort prüfen";
        button.onclick = () => submitAnswer(input.value);
        input.addEventListener("keydown", (event) => {
            if (event.key === "Enter") button.click();
        });
        box.append(input, button);
    }

    document.getElementById("bar").style.width = `${((current + 1) / questions.length) * 100}%`;
}

function normalizeAnswer(answer, type) {
    const normalized = answer.trim().toLocaleLowerCase("de");
    return type === "number" ? normalized.replace(/[.,\s]/g, "") : normalized;
}

function submitAnswer(answer, selectedButton) {
    const question = questions[current];
    const normalizedAnswer = normalizeAnswer(answer, question.type);
    if (!normalizedAnswer) return;

    const isCorrect = question.solutions.some(
        (solution) => normalizeAnswer(solution, question.type) === normalizedAnswer
    );
    const box = document.getElementById("questionAnswers");

    box.querySelectorAll("button, input").forEach((control) => {
        control.disabled = true;
    });

    if (selectedButton) {
        selectedButton.style.background = isCorrect ? "green" : "red";
        if (!isCorrect) {
            box.querySelectorAll(".answer").forEach((button) => {
                if (question.solutions.includes(button.textContent)) {
                    button.style.background = "green";
                }
            });
        }
    }

    if (isCorrect) score++;

    const feedback = document.createElement("div");
    const answerFeedback = isCorrect
        ? "Richtig!"
        : `Nicht ganz. Richtige Antwort: ${question.solutions.join(" oder ")}`;
    feedback.innerHTML = `<p><strong>${answerFeedback}</strong></p><p>${question.explanation.replace(/\n/g, "<br>")}</p>`;
    if (question.explanationImage) {
        const image = document.createElement("img");
        image.className = "explanation-image";
        image.src = question.explanationImage;
        image.alt = "Hinweisbild zur Erklärung";
        image.loading = "lazy";
        feedback.appendChild(image);
    }
    box.appendChild(feedback);

    const nextButton = document.createElement("button");
    nextButton.textContent = current === questions.length - 1 ? "Ergebnis anzeigen" : "Weiter";
    nextButton.onclick = next;
    box.appendChild(nextButton);
}

function next() {
    current++;
    if (current >= questions.length) {
        finish();
    } else {
        showQuestion();
    }
}

function finish() {
    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";
    document.getElementById("resultTitle").textContent = "Quiz abgeschlossen";
    document.getElementById("resultText").innerHTML = `<p>Du hast <strong>${score} von ${questions.length} Fragen</strong> richtig beantwortet.</p>`;
}
