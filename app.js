
const chat = document.getElementById("chat");
const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");

function addMessage(sender, message) {
  const bubble = document.createElement("div");
  bubble.className = "message " + sender;

  const name = document.createElement("strong");
  name.textContent = sender === "bot" ? "skelAI" : "YOU";

  const text = document.createElement("p");
  text.textContent = message;

  bubble.appendChild(name);
  bubble.appendChild(text);
  chat.appendChild(bubble);

  chat.scrollTop = chat.scrollHeight;
}

function getResponse(message) {
  const text = message.toLowerCase().trim();

  if (!text) return "Send me something and let's talk.";

  if (/^(hi|hello|hey|yoo|yo)\b/.test(text)) {
    return "Yooo! I'm skelAI. What's on your mind?";
  }

  if (text.includes("your name")) {
    return "I'm skelAI, your personal AI assistant.";
  }

  if (text.includes("who are you")) {
    return "I'm skelAI. A personal assistant built from scratch, one step at a time.";
  }

  if (text.includes("help")) {
    return "I can chat, generate simple text, and help you brainstorm. My abilities are still growing!";
  }

  if (text.includes("thank")) {
    return "Anytime! That's what I'm here for.";
  }

  if (text.includes("time")) {
    return "Your device's current time is " +
      new Date().toLocaleTimeString() + ".";
  }

  if (text.includes("date")) {
    return "Today's date is " +
      new Date().toLocaleDateString() + ".";
  }

  if (text.includes("remember")) {
    const note = message.replace(/remember/ig, "").trim();

    if (note) {
      const notes = JSON.parse(
        localStorage.getItem("skelAI_notes") || "[]"
      );

      notes.push(note);
      localStorage.setItem("skelAI_notes", JSON.stringify(notes));

      return "Saved to my local notes: " + note;
    }
  }

  if (text.includes("what do you remember")) {
    const notes = JSON.parse(
      localStorage.getItem("skelAI_notes") || "[]"
    );

    return notes.length
      ? "Here's what I have saved:\n" + notes.join("\n")
      : "I don't have any saved notes yet.";
  }

  if (text.includes("clear my notes")) {
    localStorage.removeItem("skelAI_notes");
    return "Your saved notes have been cleared.";
  }

  if (window.skelModel) {
    const generated = window.skelModel.generate(text);

    if (generated.split(" ").length > 2) {
      return "I'm still learning, but here's what I can generate: " +
        generated;
    }
  }

  return "I'm still learning how to answer that. Tell me more!";
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const message = input.value.trim();

  if (!message) return;

  addMessage("user", message);
  input.value = "";

  const response = getResponse(message);

  setTimeout(function() {
    addMessage("bot", response);
  }, 250);
});
