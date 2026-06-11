const modelButtons = document.querySelectorAll('.model-option');
const selectedModel = document.getElementById('selectedModel');
const predictionLabel = document.getElementById('predictionLabel');
const confidenceValue = document.getElementById('confidenceValue');
const confidenceMeter = document.getElementById('confidenceMeter');
const resultExplanation = document.getElementById('resultExplanation');
const analyzeBtn = document.getElementById('analyzeBtn');
const articleText = document.getElementById('articleText');

let currentModel = 'Logistic Regression';

const demoResults = {
  'Logistic Regression': {
    prediction: 'Fake',
    confidence: 91.4,
    explanation: 'The prototype highlights clickbait-style wording such as “breaking” and “you won’t believe” as possible fake-news signals.'
  },
  'LSTM': {
    prediction: 'Fake',
    confidence: 89.2,
    explanation: 'The prototype keeps this demo consistent across models and highlights the same clickbait-style wording as a possible fake-news signal.'
  },
  'BERT': {
    prediction: 'Fake',
    confidence: 96.8,
    explanation: 'The prototype represents how a fine-tuned transformer could use contextual wording to produce a classification.'
  }
};

function updateResult() {
  const result = demoResults[currentModel];
  selectedModel.textContent = currentModel;
  predictionLabel.textContent = `Prediction: ${result.prediction}`;
  confidenceValue.textContent = `${result.confidence.toFixed(1)}%`;
  confidenceMeter.style.width = `${result.confidence}%`;
  resultExplanation.textContent = result.explanation;
}

modelButtons.forEach((button) => {
  button.addEventListener('click', () => {
    modelButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    currentModel = button.dataset.model;
    updateResult();
  });
});

analyzeBtn.addEventListener('click', () => {
  const text = articleText.value.trim();
  if (!text) {
    resultExplanation.textContent = 'Add sample text to preview the visual prototype output. This is not connected to model inference.';
    return;
  }
  updateResult();
  analyzeBtn.textContent = 'Demo Updated';
  setTimeout(() => { analyzeBtn.textContent = 'Analyze Article'; }, 1200);
});

// Image fallback: use repository images first; if opened standalone, use bundled assets.
document.querySelectorAll('img[data-fallback]').forEach((img) => {
  img.addEventListener('error', () => {
    const fallback = img.getAttribute('data-fallback');
    if (fallback && img.src.indexOf(fallback) === -1) {
      img.src = fallback;
    }
  });
});

updateResult();
