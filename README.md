# Fake News Detection using NLP

An academic NLP portfolio project that compares three machine learning approaches — Logistic Regression, LSTM, and BERT — for classifying news articles as real or fake.

---

## Problem Statement

Misinformation is a growing challenge in digital media. This project investigates whether NLP techniques can be used to automatically detect fake news articles by analyzing their text content. The work is exploratory and dataset-specific; it is not intended as a production system or real-world deployment.

---

## Dataset

The project uses two CSV files:

| File        | Description                         |
|-------------|-------------------------------------|
| `Fake.csv`  | Fake news articles (label = 0)      |
| `True.csv`  | Real news articles (label = 1)      |

These files are **not included** in this repository due to file size. Place them inside the `data/` folder before running the notebook. See [`data/README.md`](data/README.md) for details on where to obtain them.

Dataset source:  [Fake and Real News Dataset by Clement Bisaillon on Kaggle](https://www.kaggle.com/datasets/clmentbisaillon/fake-and-real-news-dataset).

After downloading and extracting the dataset, place the files as follows:

```text
data/
├── Fake.csv
├── True.csv
└── README.md
```

---

## Team Division (6 Members)


| Member            | Role | Main Responsibility | Key Deliverables |
|-------------------|------|---------------------|------------------|
| Mariam Adel       | Data Collection & Data Understanding | Select, load, inspect, clean, and explore the dataset | Clean dataset, dataset statistics, EDA visualizations |
| Sara Mohamed      | Text Preprocessing | Clean and normalize the article text before modelling | Preprocessed dataset, reusable preprocessing functions |
| Shahd AbdElhay    | Feature Engineering (TF-IDF) | Convert cleaned text into numerical machine-learning features | TF-IDF matrix, train/test split, model-ready data |
| Adam Fadel        | Baseline Model (Logistic Regression) | Build and evaluate the baseline classifier | Predictions, evaluation metrics, confusion matrix |
| Jomana El-Saghier | Advanced Model (BERT / LSTM) | Implement and evaluate a deep learning model | Advanced model results, comparison with baseline model |
| Jana Ahmed        | Explainability & Pattern Analysis | Interpret predictions and extract fake/real news patterns | Important-word analysis, keyword charts, word clouds |

### Mariam Adel: Data Collection & Data Understanding

**Responsibilities**

- Select the dataset.
- Perform dataset exploration and initial analysis.

**Detailed Tasks**

1. **Dataset Selection**
   - Use the **Fake and Real News Dataset** from Kaggle.

2. **Data Loading**
   - Load the dataset using `pandas.read_csv()`.
   - Merge `Fake.csv` and `True.csv` if needed.
   - Add labels:
     - Fake news: `0`
     - Real news: `1`

3. **Data Inspection**
   - Display sample rows using `head()`.
   - Check column names and label values.
   - Verify the dataset size and shape.

4. **Initial Data Cleaning**
   - Remove missing values.
   - Remove duplicate rows.

5. **Exploratory Data Analysis (EDA)**
   - Count fake news samples.
   - Count real news samples.
   - Calculate the percentage of fake vs real samples.
   - Analyze article text length:
     - Average text length
     - Minimum text length
     - Maximum text length

6. **Visualization**
   - Plot class distribution.
   - Plot text length distribution.

**Tools**

- Python
- Pandas
- Matplotlib

**Deliverables**

- Clean dataset.
- Fake vs real sample statistics and percentages.
- EDA visualizations.

---

### Sara Mohamed: Text Preprocessing

**Responsibilities**

- Clean, normalize, and prepare text data for feature extraction and modelling.

**Detailed Tasks**

1. **Lowercasing**
   - Convert all article text to lowercase.

2. **Noise Removal**
   - Remove punctuation.
   - Remove special characters.
   - Remove numbers if needed.

3. **Stopword Removal**
   - Use NLTK stopwords.
   - Remove common words that do not add useful meaning.

4. **Tokenization**
   - Split text into individual word tokens.

5. **Optional Processing**
   - Apply either:
     - Stemming, or
     - Lemmatization

6. **Rebuild Clean Text**
   - Convert the cleaned tokens back into a processed text string.

**Tools**

- NLTK
- Regular expressions

**Deliverables**

- Preprocessed dataset.
- Reusable text preprocessing functions.

---

### Shahd AbdElhay: Feature Engineering (TF-IDF)

**Responsibilities**

- Convert cleaned text into numerical features that can be used by machine-learning models.

**Detailed Tasks**

1. **TF-IDF Vectorization**
   - Use `TfidfVectorizer`.

2. **Parameter Tuning**
   - Set `max_features`, for example between `5000` and `10000`.
   - Use `ngram_range=(1, 2)` to include unigrams and bigrams.

3. **Train-Test Split**
   - Split the dataset into:
     - 80% training data
     - 20% testing data

4. **Transform Data**
   - Fit the TF-IDF vectorizer on the training data only.
   - Transform both the training and testing datasets.

**Tools**

- Scikit-learn

**Deliverables**

- TF-IDF feature matrix.
- Train/test split.
- Model-ready dataset.

---

### Adam Fadel: Baseline Model (Logistic Regression)

**Responsibilities**

- Build and evaluate the baseline fake news classification model.

**Detailed Tasks**

1. **Model Training**
   - Train a Logistic Regression model using the TF-IDF features.

2. **Prediction**
   - Predict labels on the test dataset.

3. **Evaluation Metrics**
   - Compute:
     - Accuracy
     - Precision
     - Recall
     - F1-score

4. **Confusion Matrix**
   - Generate the confusion matrix.
   - Analyze false positives and false negatives.

5. **Optional Hyperparameter Tuning**
   - Adjust the Logistic Regression regularization parameter.

**Tools**

- Scikit-learn

**Deliverables**

- Model predictions.
- Evaluation metrics.
- Confusion matrix.
- Error analysis notes.

---

### Jomana El-Saghier: Advanced Model (BERT / LSTM)

**Responsibilities**

- Implement a deep learning model and compare its performance with the baseline model.

**Option A: BERT Recommended**

1. **Load Pretrained Model**
   - Use `bert-base-uncased`.

2. **BERT Tokenization**
   - Convert text into BERT-compatible inputs:
     - `input_ids`
     - `attention_mask`
     - labels

3. **Training**
   - Fine-tune BERT on the fake news dataset.

4. **Evaluation**
   - Compute:
     - Accuracy
     - Precision
     - Recall
     - F1-score

**Option B: LSTM Alternative**

- Use an embedding layer.
- Build a sequential LSTM model.
- Train and evaluate the model on the same train/test split.

5. **Performance Comparison**
   - Compare the advanced model results with Logistic Regression.
   - Analyze whether the advanced model improves performance.

**Tools**

- HuggingFace Transformers
- PyTorch or TensorFlow/Keras

**Deliverables**

- Advanced model results.
- Evaluation metrics.
- Performance comparison with Logistic Regression.

---

### Jana Ahmed: Explainability & Pattern Analysis

**Responsibilities**

- Explain model predictions and extract linguistic patterns from fake and real news articles.

**Detailed Tasks**

1. **Explain Predictions**
   - Extract important words using:
     - TF-IDF scores
     - Logistic Regression model coefficients

   Example output:

   ```text
   Prediction: Fake
   Reason: Important words include "breaking", "shocking", "you won't believe"
   ```

2. **Pattern Detection**

   Fake news patterns may include:

   - Exaggerated or emotional words.
   - Clickbait phrases.
   - Sensational wording.

   Real news patterns may include:

   - Formal language.
   - Informative tone.
   - Use of facts, numbers, dates, and named entities.

3. **Keyword Extraction**
   - Extract top words in fake news articles.
   - Extract top words in real news articles.

4. **Visualization**
   - Create fake vs real word clouds.
   - Create frequent-word charts.
   - Create bar plots for important terms.

**Tools**

- Matplotlib
- WordCloud
- Scikit-learn

**Deliverables**

- Explainable prediction examples.
- Fake vs real pattern insights.
- Keyword visualizations.
- Word clouds and bar plots.

---

## Models Used

All three models were implemented and evaluated in the notebook:

| Model               | Description                                                              |
|---------------------|--------------------------------------------------------------------------|
| Logistic Regression | Baseline model trained on TF-IDF features (8,000 features, bigrams)     |
| LSTM                | Sequence model using Keras Embedding + LSTM layers (TensorFlow/Keras)   |
| BERT                | Fine-tuned `bert-base-uncased` via HuggingFace Transformers              |

---

## Methods & Techniques

- **Text preprocessing:** lowercasing, special character removal, stopword removal, tokenization, lemmatization (NLTK)
- **Feature engineering:** TF-IDF vectorization with bigrams (`TfidfVectorizer`, max 8,000 features)
- **Semantic embeddings:** `all-MiniLM-L6-v2` via `sentence-transformers`; approximate nearest-neighbour search via FAISS
- **Model training:** scikit-learn (LR), TensorFlow/Keras (LSTM), HuggingFace Trainer API (BERT)
- **Evaluation:** accuracy, precision, recall, F1-score, confusion matrix, classification report
- **Visualization:** class distribution, text length histogram, word clouds, TF-IDF bar charts, per-class pattern analysis

---

## Results

Results below are taken directly from notebook cell outputs.

### Individual Model Metrics

| Model               | Accuracy | Precision | Recall  | F1-Score |
|---------------------|----------|-----------|---------|----------|
| Logistic Regression | 97.73%   | 97.13%    | 98.18%  | 97.66%   |
| LSTM                | 98.77%   | 98.29%    | 99.17%  | 98.73%   |
| BERT                | 99.95%   | 99.95%    | 99.95%  | 99.95%   |

### Model Comparison Chart

![Model Comparison](images/results/model_comparison.png)

### Confusion Matrices

| Logistic Regression | LSTM | BERT |
|---|---|---|
| ![LR CM](images/results/confusion_matrix_lr.png) | ![LSTM CM](images/results/confusion_matrix_lstm.png) | ![BERT CM](images/results/confusion_matrix_bert.png) |

### Word Clouds

| All Text | Fake News | Real News |
|---|---|---|
| ![All](images/results/wordcloud_all.png) | ![Fake](images/results/wordcloud_fake.png) | ![Real](images/results/wordcloud_real.png) |

---

## Project Report

A detailed academic report is available in the `reports/` folder:

[View Project Report](reports/NLP_Fake_News_Detection_Report.pdf)

---

## Presentation UI Prototype

A static presentation-only UI mockup is included in the `docs/` folder.

Live demo: https://adamfadel.github.io/fake-news-detection-nlp/

This UI is designed only to demonstrate how the notebook-based fake news detection system could look in a future application. It is not connected to live model inference, a backend, an API, or a deployed prediction system.

The actual model training, evaluation, and predictions are implemented in the notebook:

```text
notebooks/fake_news_detection_nlp.ipynb
```

---

## Repository Structure

```

fake-news-detection-nlp/
├── README.md
├── requirements.txt
├── .gitignore
├── notebooks/
│   └── fake_news_detection_nlp.ipynb
├── data/
│   └── README.md                  ← Dataset placement instructions
├── images/
│   ├── README.md
│   └── results/                   ← Exported plots from notebook outputs
├── models/
│   └── README.md                  ← Model artifact instructions
├── reports/
│   └── NLP_Fake_News_Detection_Report.pdf
└── docs/
    ├── index.html                 ← Presentation-only UI mockup
    ├── styles.css
    ├── script.js
    └── README.md
```

---

## How to Run

### 1. Clone the repository
```bash
git clone https://github.com/AdamFadel/fake-news-detection-nlp.git
cd fake-news-detection-nlp
```

### 2. Install dependencies
```bash
pip install -r requirements.txt
```

### 3. Download the dataset
Place `Fake.csv` and `True.csv` inside the `data/` folder. See [`data/README.md`](data/README.md) for the source.

### 4. Open and run the notebook

From the project root, move into the `notebooks/` folder and start Jupyter Notebook:

```bash
cd notebooks
jupyter notebook fake_news_detection_nlp.ipynb
```

Run all cells in order.

The notebook is located inside the `notebooks/` folder and uses relative paths such as `../data/`, `../models/`, and `../images/results/`. Before running, make sure `Fake.csv` and `True.csv` are placed inside the `data/` folder.

BERT training requires a GPU and was tested successfully on Google Colab with GPU support.

For full BERT training, Google Colab with GPU is recommended. Local execution is possible if all dependencies are installed, but it may be slow or impractical on CPU-only machines.


> **Note:** The notebook was originally developed in Google Colab. Google Drive mount cells have been removed, and paths were updated to be repository-relative. Some cells, especially BERT training and FAISS indexing, are computationally expensive and may take significant time on CPU.

---

## Development Note

This project was developed as an academic team project. The notebook was originally developed and tested in Google Colab, then adapted to use repository-relative paths for easier local and GitHub usage.

AI tools were used to assist with repository organization, documentation refinement, and debugging environment/runtime issues. The final notebook was tested successfully in Google Colab with GPU support before upload.

---

## Limitations

- **Dataset-specific results:** The high accuracy figures (97–99%) were obtained on a well-known benchmark dataset. These results should not be generalised to real-world or unseen news sources without external validation.
- **No external validation:** The models were only evaluated on a held-out split of the same dataset. No cross-domain or temporal evaluation was performed.
- **BERT note:** The near-perfect BERT score (99.95%) is likely a product of dataset characteristics rather than true generalisation ability. Fake news detection in the wild is considerably harder.
- **No live deployment:** This is a notebook-based academic project. The included UI is a static presentation mockup only and is not connected to live model inference, an API, or a backend.
- **Data leakage risk:** The FAISS semantic index is built on the full dataset before splitting in some cells. This does not affect the classification metrics, but should be noted.

---

## Future Improvements

- Evaluate on an out-of-distribution or cross-domain news dataset
- Add cross-validation instead of a single train/test split
- Experiment with lighter models such as DistilBERT or RoBERTa
- Address potential data leakage in the FAISS index construction
- Add explainability tools (e.g., SHAP, LIME) for individual predictions
- Build a reproducible training script (`train.py`) separate from the notebook

---

## Contributors

| Member   | Name               | GitHub                                             | LinkedIn                                                       |
|----------|--------------------|----------------------------------------------------|----------------------------------------------------------------|
| Member 1 | Mariam Adel        | [GitHub](https://github.com/MariamAdel1)           | [LinkedIn](https://www.linkedin.com/in/mariam-adel-9a6978333/) |
| Member 2 | Sara Mohamed       | [GitHub](https://github.com/sara400m)              | [LinkedIn](https://www.linkedin.com/in/sara-mohammed-aa23b32a6/) |
| Member 3 | Shahd AbdElhay     | [GitHub](https://github.com/shahd-abdelhay)        | [LinkedIn](https://www.linkedin.com/in/shahd-abdelhay-3538022a2/) |
| Member 4 | Adam Fadel         | [GitHub](https://github.com/AdamFadel)             | [LinkedIn](https://www.linkedin.com/in/adam-fadel/) |
| Member 5 | Jomana El-Saghier  | [GitHub](https://github.com/Jomana-ElSaghier)      | [LinkedIn](https://www.linkedin.com/in/jomana-el-saghier-a602512ba/) |
| Member 6 | Jana Ahmed         | [GitHub](https://github.com/janaahmeed)            | [LinkedIn](https://www.linkedin.com/in/jana-ahmed-mostafa-1216972a5/) |

---

## Disclaimer

This is a portfolio/academic project. The models are trained and evaluated on a specific benchmark dataset and are not validated for real-world fake news detection.
