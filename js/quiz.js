// Общий тренажёр для уроков: разметка как в уроке 1 (#quizPrompt, #quizOptions,
// #quizFeedback, #quizScore, #nextQuizBtn). nextQuestion() возвращает
// { prompt, options: [строки], answer: индекс, explain, speak? } — speak озвучивается
// после ответа (должен быть в audio/manifest.json).
window.createQuiz = function (nextQuestion) {
  const $ = (id) => document.getElementById(id);
  let score = 0;
  let answered = 0;
  let current = null;
  let locked = false;

  function render() {
    current = nextQuestion();
    locked = false;
    $('quizPrompt').innerHTML = current.prompt;
    $('quizFeedback').textContent = 'Выберите правильный вариант.';
    $('quizFeedback').style.color = 'var(--muted)';
    $('quizOptions').innerHTML = '';
    current.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'opt-btn';
      b.lang = 'el';
      b.textContent = opt;
      b.addEventListener('click', () => answer(i, b));
      $('quizOptions').appendChild(b);
    });
    $('quizScore').textContent = `Счёт: ${score} / ${answered}`;
  }

  function answer(i, btn) {
    if (locked) return;
    locked = true;
    answered++;
    document.querySelectorAll('#quizOptions .opt-btn').forEach((b, j) => {
      b.disabled = true;
      if (j === current.answer) b.classList.add('correct');
    });
    const fb = $('quizFeedback');
    if (i === current.answer) {
      score++;
      fb.textContent = 'Верно! ' + (current.explain || '');
      fb.style.color = 'var(--ok)';
    } else {
      btn.classList.add('wrong');
      fb.textContent = 'Не совсем. ' + (current.explain || '');
      fb.style.color = 'var(--err)';
    }
    if (current.speak) speakGreek(current.speak);
    $('quizScore').textContent = `Счёт: ${score} / ${answered}`;
  }

  $('nextQuizBtn').addEventListener('click', render);
  render();
};

// Перемешанная копия массива.
window.shuffled = function (arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Очередь вопросов без повторов, пока не пройдены все.
window.questionDeck = function (items) {
  let deck = [];
  return () => {
    if (!deck.length) deck = shuffled(items);
    return deck.pop();
  };
};
