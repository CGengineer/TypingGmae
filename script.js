const storyTexts = [
    "女の子は森に迷い込んでしまいました。森の奥へ進むにはタイピングの力が必要です。",
    "森の中で不思議な声が聞こえます。「この言葉を打てたら、先へ進めるよ」",
    "少し明るい場所に出ました。もう少しで森を抜けられそうです。",
    "女の子は森を抜け出し、無事に家へ帰ることができました！"
];

const typingQuestions = [
    "もりのなか",
    "ふしぎなこえ",
    "ひかりのさすみち"
];

let currentStage = 0;

const storyDiv = document.getElementById('story');
const questionP = document.getElementById('question');
const answerInput = document.getElementById('answer');
const submitBtn = document.getElementById('submit');
const resultDiv = document.getElementById('result');

function showStage() {
    storyDiv.textContent = storyTexts[currentStage];
    if (currentStage < typingQuestions.length) {
        questionP.textContent = `タイピングしてください: 「${typingQuestions[currentStage]}」`;
        answerInput.value = '';
        answerInput.disabled = false;
        submitBtn.disabled = false;
        resultDiv.textContent = '';
    } else {
        questionP.textContent = '';
        answerInput.style.display = 'none';
        submitBtn.style.display = 'none';
        resultDiv.textContent = "ゲームクリア！おめでとう！";
    }
}

submitBtn.addEventListener('click', () => {
    const userAnswer = answerInput.value.trim();
    if (userAnswer === typingQuestions[currentStage]) {
        currentStage++;
        showStage();
    } else {
        resultDiv.textContent = "間違っています。もう一度挑戦してみてください。";
    }
});

answerInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        submitBtn.click();
    }
});

showStage();