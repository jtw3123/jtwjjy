let yesButton = document.getElementById("yes");
let noButton = document.getElementById("no");
let questionText = document.getElementById("question");
let mainImage = document.getElementById("mainImage");

let clickCount = 0;

const noTexts = [
    "？你认真的吗…",
    "要不再想想？",
    "不许选这个！",
    "我会很伤心…",
    "不行:("
];

const moods = ["shocked", "think", "angry", "crying", "crying"];

noButton.addEventListener("click", function () {
    clickCount++;

    const yesSize = 1 + clickCount * 0.85;
    yesButton.style.transform = `scale(${yesSize})`;

    const noScale = Math.max(0.08, Math.pow(0.82, clickCount));
    const noOffset = clickCount * 30;
    noButton.style.transform = `translateX(${noOffset}px) scale(${noScale})`;

    const moveUp = clickCount * 18;
    mainImage.style.transform = `translateY(-${moveUp}px)`;
    questionText.style.transform = `translateY(-${moveUp}px)`;

    if (clickCount <= noTexts.length) {
        noButton.innerText = noTexts[clickCount - 1];
    }

    mainImage.className = `image-stage ${moods[Math.min(clickCount - 1, moods.length - 1)]}`;
});

yesButton.addEventListener("click", function () {
    document.body.innerHTML = `
        <div class="yes-screen">
            <h1 class="yes-text">!!!喜欢你!! ( >᎑<)♡︎ᐝ</h1>
            <img src="yongbao-cutout.png" alt="猫和羊拥抱" class="yes-image">
        </div>
    `;

    document.body.style.overflow = "hidden";
});
