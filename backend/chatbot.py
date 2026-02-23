def chatbot_response(message: str):
    message = message.lower()
    if message in ["hi", "hello"]:
        return "Hello 👋 How can I help you?"
    return "I only understand hi or hello 😄"