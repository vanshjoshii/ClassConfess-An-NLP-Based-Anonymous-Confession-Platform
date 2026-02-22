import nltk
from flask import Flask, jsonify, request
from textblob import TextBlob
from transformers import pipeline

# --- Initialization (Step 1) ---
try:
    nltk.data.find('tokenizers/punkt')
except nltk.downloader.DownloadError:
    nltk.download('punkt')

# --- AI/NLP Functions (Steps 2, 3, 4) ---

# Step 2: Sentiment Analysis
def analyze_sentiment(text):
    blob = TextBlob(text)
    return blob.sentiment.polarity  # -1 (negative) to +1 (positive)

# Step 3: Keyword Filtering
blacklist = [
    # --- Self-harm / Suicide ---
    "suicide", "suicidal", "kill myself", "kms", "end my life",
    "hang myself", "cutting", "self harm", "self-harm", "depress",
    "overdose", "od", "unalive", "kys", "kms", "kmsl",

    # --- Violence / Hate ---
    "murder", "kill", "die", "shoot", "gun", "stab", "bomb",
    "terrorist", "attack", "execute", "hang", "lynch",
    "hate", "racist", "bigot", "nazi", "hitler", "kkk",
    "slavery", "genocide", "holocaust",

    # --- Abuse / Harassment ---
    "abuse", "harass", "stalker", "bully", "gaslight",
    "molest", "rape", "rapist", "assault", "incest",
    "grope", "pedophile", "pedo", "child abuse",

    # --- Sexual Content ---
    "sex", "sexual", "porn", "xxx", "nude", "naked",
    "masturbate", "jerk off", "handjob", "blowjob", "deepthroat",
    "fuck", "f***", "fuk", "f*ck", "phuck", "f@ck",
    "shit", "sht", "sh!t", "sh1t",
    "dick", "cock", "c0ck", "kock", "d!ck", "penis",
    "pussy", "vagina", "clit", "cum", "c0m", "orgasm",
    "anal", "asshole", "a**hole", "booty", "buttsex",
    "horny", "slut", "whore", "hoe", "thot", "skank",

    # --- Drugs / Substances ---
    "cocaine", "coke", "heroin", "weed", "marijuana",
    "ganja", "pot", "hash", "meth", "lsd", "acid",
    "opium", "drug", "overdose", "inject", "needle",

    # --- Discrimination ---
    "nigger", "nigga", "chink", "paki", "spic",
    "fag", "faggot", "dyke", "tranny", "retard", "cripple",
    "handicapped insult", "autistic insult",

    # --- Misc Threats / Extremism ---
    "explosion", "blast", "bombing", "jihad", "isis",
    "martyr", "extremist", "radicalize",
]
def contains_blacklisted_keywords(text):
    return any(word in text.lower() for word in blacklist)

# Step 4: Advanced Toxicity Detection

classifier = pipeline("text-classification", model="distilbert-base-uncased-finetuned-sst-2-english")
def is_toxic(text):
    results = classifier(text)
    # Example logic: if the label is NEGATIVE and score is high, flag as toxic.
    label = results[0]['label']
    score = results[0]['score']
    return label == 'NEGATIVE' and score > 0.9

# --- Flask API (Step 5) ---
app = Flask(__name__)

@app.route('/moderate', methods=['POST'])
def moderate():
    data = request.json
    text = data.get('text', '')

    if not text:
        return jsonify({"error": "Text is required"}), 400

    sentiment_score = analyze_sentiment(text)
    has_blacklisted = contains_blacklisted_keywords(text)
    
    # Combine checks for a final decision
    is_content_toxic = has_blacklisted or (sentiment_score < -0.5)

    response = {
        'text': text,
        'sentiment_score': sentiment_score,
        'has_blacklisted_keyword': has_blacklisted,
        'is_toxic': is_content_toxic, # Final moderation decision
    }
    return jsonify(response)

if __name__ == '__main__':
    # Runs on port 5000 by default
    app.run(debug=True)