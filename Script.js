const allQuestions = {
    'boy-boy': [
      "Would you trust your friend with a personal secret?",
      "Can you rely on your friend during tough times?",
      "Would you confront your friend if they made a mistake?",
      "Do you both support each other’s goals?",
      "How often do you check in with each other?"
    ],
    'girl-girl': [
      "Do you share important life updates with each other?",
      "Would you forgive your friend for a mistake?",
      "Do you feel emotionally supported by your friend?",
      "Would you stand by your friend even in conflict?",
      "Do you respect each other's opinions?"
    ],
    'boy-girl': [
      "Do you feel your friend values your presence?",
      "Can you have deep conversations with your friend?",
      "Would you be honest with each other in difficult situations?",
      "Do you respect each other’s boundaries?",
      "Is your friendship free from jealousy and ego?"
    ]
  };

  const optionsList = [
    ["Absolutely", "Sometimes", "Rarely", "Not sure"],
    ["Yes, without a doubt", "Most likely", "Depends", "Probably not"],
    ["100%", "Maybe", "Not really", "No"],
    ["Of course", "I think so", "Not always", "Hard to say"],
    ["Strongly agree", "Agree", "Disagree", "Strongly disagree"]
  ];

  const scoreMap = {
    "Absolutely": 25,
    "Sometimes": 20,
    "Rarely": 10,
    "Not sure": 5,

    "Yes, without a doubt": 25,
    "Most likely": 20,
    "Depends": 10,
    "Probably not": 5,

    "100%": 25,
    "Maybe": 20,
    "Not really": 10,
    "No": 5,

    "Of course": 25,
    "I think so": 20,
    "Not always": 10,
    "Hard to say": 5,

    "Strongly agree": 25,
    "Agree": 20,
    "Disagree": 10,
    "Strongly disagree": 5
  };

  let selectedQuestions = [];
  let current = 0;
  let score = 0;

  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function startTest() {
    const yourName = document.getElementById('yourName').value.trim();
    const friendName = document.getElementById('friendName').value.trim();
    const yourGender = document.getElementById('yourGender').value;
    const friendGender = document.getElementById('friendGender').value;

    if (!yourName || !friendName || !yourGender || !friendGender) {
      return alert("Please fill in all fields.");
    }

    let key = `${yourGender}-${friendGender}`;
    if (!allQuestions[key]) key = `${friendGender}-${yourGender}`;
    selectedQuestions = shuffleArray([...allQuestions[key]]).slice(0, 3);

    document.getElementById('intro').style.display = 'none';
    document.getElementById('questionSection').style.display = 'block';
    showQuestion();
  }

  function showQuestion() {
    const q = selectedQuestions[current];
    document.getElementById('questionText').innerText = q;
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';

    const currentOptions = optionsList[current];
    currentOptions.forEach((opt) => {
      const btn = document.createElement('button');
      btn.innerText = opt;
      btn.onclick = () => {
        score += scoreMap[opt] || 0;
        nextQuestion();
      };
      optionsDiv.appendChild(btn);
    });
  }

  function nextQuestion() {
    current++;
    if (current >= selectedQuestions.length) {
      document.getElementById('questionSection').style.display = 'none';
      document.getElementById('resultSection').style.display = 'block';
      const finalScore = Math.min(score, 100);
      document.getElementById('score').innerText = `${finalScore}%`;

      let emoji = finalScore > 80 ? "💖" : finalScore > 60 ? "😊" : "🤔";
      let message = finalScore > 80 ? 
        "Your friendship is rock-solid and inspiring!" : 
        finalScore > 60 ? "Good bond, just nurture it more!" : 
        "Needs work. Spend more quality time together.";
      let tip = finalScore < 80 ? "Tip: Open communication helps!" : "Tip: Keep being amazing friends!";

      document.getElementById('emoji').innerText = emoji;
      document.getElementById('resultMessage').innerText = message;
      document.getElementById('tip').innerText = tip;
    } else {
      showQuestion();
    }
  }

  function goBack() {
    current = 0;
    score = 0;
    document.getElementById('questionSection').style.display = 'none';
    document.getElementById('intro').style.display = 'block';
  }

