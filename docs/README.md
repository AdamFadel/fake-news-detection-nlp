# Presentation UI Prototype

This folder contains a static presentation-only UI prototype for the academic project **Fake News Detection using NLP**.

The prototype demonstrates how the notebook-based fake-news detection workflow could be represented in a future user-facing interface.

## Scope

This UI is a static front-end mockup built with HTML, CSS, and JavaScript. It is not connected to live model inference, a backend, an API, or a deployed prediction service.

The actual preprocessing, model training, evaluation, and prediction logic are implemented in:

```text
notebooks/fake_news_detection_nlp.ipynb
````

## Files

```text
docs/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/results/
```

## Result Images

The UI displays selected result images from the project outputs. It first tries to load images from:

```text
../images/results/
```

If opened outside the full repository, it can use fallback images from:

```text
assets/results/
```

## How to Open Locally

From the repository root, open:

```text
docs/index.html
```

Or run a local static server:

```bash
cd docs
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## GitHub Pages

This folder can be used as the GitHub Pages source for the live presentation demo.

Recommended GitHub Pages settings:

```text
Source: Deploy from a branch
Branch: main
Folder: /docs
```

The live demo will be available at:

```text
https://adamfadel.github.io/fake-news-detection-nlp/
```

## Limitations

* This is a static presentation prototype.
* It does not perform real-time fake-news detection.
* It does not load the dataset.
* It does not call trained model files.
* It is not a production system.
* Reported model scores are dataset-specific and should not be generalized without external validation.

