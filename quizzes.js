
function submitAnswers() {
    const total = 12;
    let score = 0;

    const answers = ["a", "a", "b", "b", "a", "a","b", "b", "a", "a", "b", "b"]; 

    let userAnswers = [];

    for (let i = 1; i <= total; i++) {
        const selected = document.forms["QuizForm"]["q" + i].value;

        if (selected === "") {
            let error = document.getElementById("error");

            error.innerHTML = `
                <div style="background-color:red; color:lightgray;
                text-align:center; font-size:150%;">
                    <p>You Forgot Question ${i}</p>
                </div>`;

            window.scrollTo(0, 0);
            return false;
        }

        userAnswers.push(selected);
    }

    for (let i = 0; i < total; i++) {
        if (userAnswers[i] === answers[i]) {
            score++;
        }
    }

    const results = document.getElementById("score");
    results.innerHTML = `<h1>You scored ${score} out of ${total}</h1>`;

    return false;
}
