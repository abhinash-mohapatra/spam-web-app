import sys
import joblib

# Load saved model and vectorizer
model = joblib.load("model.pkl")
vectorizer = joblib.load("vectorizer.pkl")

# Get input from Node
email = sys.argv[1]

# Transform and predict
vector = vectorizer.transform([email])
prediction = model.predict(vector)[0]
probability=model.predict_proba(vector)[0][1]
print( prediction, probability,sep=" ")