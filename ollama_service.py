import requests

def ask_ai(message):

    try:
        response = requests.post(
            "http://localhost:11434/api/chat",
            json={
                "model": "mistral",
                "stream": False,
                "messages": [
                    {
                        "role": "system",
                        "content": """
You are SmartAI Study Assistant.

Rules:
- Answer only the user's question.
- For normal questions, give simple explanation only.
- Do not give programming code unless the user clearly asks for code.
- Do not give Python, Java, C, C++, HTML, CSS, or JavaScript examples unless asked.
- Do not add code snippets for general questions.
"""
                    },
                    {
                        "role": "user",
                        "content": message
                    }
                ],
                "options": {
                    "temperature": 0,
                    "num_predict": 250
                }
            }
        )

        data = response.json()
        return data["message"]["content"]

    except Exception as e:
        return f"Ollama error: {str(e)}"