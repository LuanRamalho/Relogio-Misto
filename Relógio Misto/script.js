
/* =========================================
   ELEMENTOS DO RELÓGIO
========================================= */

const minuteMarks = document.getElementById("minuteMarks");
const hourNumbers = document.getElementById("hourNumbers");

const hourHand = document.getElementById("hourHand");
const minuteHand = document.getElementById("minuteHand");
const secondHand = document.getElementById("secondHand");

const digitalTime = document.getElementById("digitalTime");
const digitalDate = document.getElementById("digitalDate");
const timeZone = document.getElementById("timeZone");


/* =========================================
   CONFIGURAÇÕES DO MOSTRADOR
========================================= */

const centerX = 200;
const centerY = 200;

const outerRadius = 173;


/* =========================================
   CRIAR AS 60 MARCAÇÕES DOS MINUTOS
========================================= */

function createMinuteMarks() {

    const namespace = "http://www.w3.org/2000/svg";

    for (let i = 0; i < 60; i++) {

        // Cada marcação corresponde a 6 graus.
        const angle = (i * 6) - 90;

        const radians = angle * Math.PI / 180;

        // A cada 5 marcações temos uma hora.
        const isHourMark = i % 5 === 0;

        // As marcações das horas são maiores.
        const innerRadius = isHourMark ? 153 : 163;

        const x1 = centerX + Math.cos(radians) * innerRadius;
        const y1 = centerY + Math.sin(radians) * innerRadius;

        const x2 = centerX + Math.cos(radians) * outerRadius;
        const y2 = centerY + Math.sin(radians) * outerRadius;


        // Criar linha SVG.
        const mark = document.createElementNS(
            namespace,
            "line"
        );

        mark.setAttribute("x1", x1);
        mark.setAttribute("y1", y1);

        mark.setAttribute("x2", x2);
        mark.setAttribute("y2", y2);

        mark.setAttribute(
            "class",
            isHourMark ? "tick tick-hour" : "tick tick-minute"
        );

        minuteMarks.appendChild(mark);

    }

}


/* =========================================
   CRIAR OS NÚMEROS DE 1 ATÉ 12
========================================= */

function createHourNumbers() {

    const namespace = "http://www.w3.org/2000/svg";

    const numberRadius = 128;

    for (let hour = 1; hour <= 12; hour++) {

        // Cada hora equivale a 30 graus.
        const angle = (hour * 30) - 90;

        const radians = angle * Math.PI / 180;

        const x = centerX + Math.cos(radians) * numberRadius;
        const y = centerY + Math.sin(radians) * numberRadius;


        const number = document.createElementNS(
            namespace,
            "text"
        );

        number.setAttribute("x", x);
        number.setAttribute("y", y);

        number.setAttribute("class", "hour-number");

        number.textContent = hour;

        hourNumbers.appendChild(number);

    }

}


/* =========================================
   FORMATAR NÚMEROS
========================================= */

function pad(value) {

    return String(value).padStart(2, "0");

}


/* =========================================
   ATUALIZAR OS PONTEIROS
========================================= */

function updateHands(date) {

    const milliseconds = date.getMilliseconds();

    // Segundos incluindo a fração do segundo atual.
    const seconds =
        date.getSeconds() + milliseconds / 1000;

    // Minutos incluindo os segundos.
    const minutes =
        date.getMinutes() + seconds / 60;

    // Horas incluindo minutos.
    const hours =
        (date.getHours() % 12) + minutes / 60;


    // Converter os valores em ângulos.
    const secondAngle = seconds * 6;
    const minuteAngle = minutes * 6;
    const hourAngle = hours * 30;


    // Rotacionar os ponteiros em torno do centro.
    hourHand.setAttribute(
        "transform",
        `rotate(${hourAngle}, 200, 200)`
    );

    minuteHand.setAttribute(
        "transform",
        `rotate(${minuteAngle}, 200, 200)`
    );

    secondHand.setAttribute(
        "transform",
        `rotate(${secondAngle}, 200, 200)`
    );

}


/* =========================================
   ATUALIZAR O RELÓGIO DIGITAL
========================================= */

function updateDigitalClock(date) {

    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());


    // Horário no formato 24 horas.
    digitalTime.textContent =
        `${hours}:${minutes}:${seconds}`;


    // Data em português.
    let formattedDate = date.toLocaleDateString(
        "pt-BR",
        {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        }
    );


    // Deixar a primeira letra maiúscula.
    formattedDate =
        formattedDate.charAt(0).toUpperCase() +
        formattedDate.slice(1);


    digitalDate.textContent = formattedDate;

}


/* =========================================
   ATUALIZAR FUSO HORÁRIO
========================================= */

function updateTimeZone() {

    const zone = Intl.DateTimeFormat()
        .resolvedOptions()
        .timeZone;

    timeZone.textContent = zone || "Local";

}


/* =========================================
   FUNÇÃO PRINCIPAL
========================================= */

function updateClock() {

    const now = new Date();

    updateHands(now);

    updateDigitalClock(now);

    requestAnimationFrame(updateClock);

}


/* =========================================
   INICIALIZAR O RELÓGIO
========================================= */

createMinuteMarks();

createHourNumbers();

updateTimeZone();

updateClock();
