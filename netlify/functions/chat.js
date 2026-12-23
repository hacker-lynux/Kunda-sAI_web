
exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json"
  };

  const respond = (statusCode, data) => ({
    statusCode,
    headers,
    body: JSON.stringify(data)
  });

  if (event.httpMethod !== "POST") {
    return respond(405, {
      error: "Method not allowed"
    });
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const messages = body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return respond(400, {
        error: "Please send a question."
      });
    }

    const lastMessage = messages[messages.length - 1];
    const question = String(lastMessage?.content || "")
      .trim()
      .toLowerCase();

    if (!question) {
      return respond(400, {
        error: "Your question is empty."
      });
    }

    const lessons = [
      {
        keywords: ["photosynthesis", "plants make food"],
        reply:
          "Photosynthesis is the process by which green plants make their food. They use sunlight, water and carbon dioxide, with chlorophyll helping to capture light energy. Oxygen is released. The word equation is: carbon dioxide + water → glucose + oxygen."
      },
      {
        keywords: ["mitosis", "cell division"],
        reply:
          "Mitosis is a type of cell division that produces two genetically identical daughter cells. It is important for growth, repair and replacement of cells."
      },
      {
        keywords: ["gravity", "gravitation"],
        reply:
          "Gravity is the force of attraction between objects that have mass. Earth's gravity pulls objects towards its centre and gives them weight."
      },
      {
        keywords: ["density"],
        reply:
          "Density describes how much mass is contained in a given volume. Formula: Density = Mass ÷ Volume. Common units include kg/m³ and g/cm³."
      },
      {
        keywords: ["atoms", "atomic structure"],
        reply:
          "An atom is a basic unit of an element. It contains protons and neutrons in a central nucleus, with electrons occupying regions around the nucleus."
      },
      {
        keywords: ["fraction", "fractions"],
        reply:
          "A fraction represents part of a whole. Its numerator is the top number and its denominator is the bottom number. To add fractions, first make their denominators the same."
      },
      {
        keywords: ["algebra"],
        reply:
          "Algebra uses letters to represent numbers. For example, in 3x + 2 = 11, subtract 2 from both sides to get 3x = 9, then divide by 3. Therefore x = 3."
      },
      {
        keywords: ["safety", "laboratory safety"],
        reply:
          "Laboratory safety means following rules that prevent accidents. Follow your teacher's instructions, wear appropriate protective equipment, never taste chemicals and report spills or accidents immediately."
      },
      {
        keywords: ["computer", "ict", "information technology"],
        reply:
          "ICT means Information and Communication Technology. It involves using digital devices and systems to create, process, store and communicate information."
      },
      {
        keywords: ["encryption"],
        reply:
          "Encryption changes readable information (plaintext) into coded information (ciphertext) using a method called a cipher and, in modern systems, a key. It helps protect information from unauthorised access."
      }
    ];

    const match = lessons.find(lesson =>
      lesson.keywords.some(keyword => question.includes(keyword))
    );

    let reply;

    if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(question)) {
      reply = "Hello! I'm Kunda's AI Study Companion. I can help you learn school subjects, understand concepts and practise questions. What are you studying today?";
    } else if (question.includes("help")) {
      reply = "I can help with school learning in Mathematics, English, Biology, Chemistry, Physics, ICT and Civic Education. Ask me a specific school question to get started.";
    } else if (match) {
      reply = match.reply;
    } else {
      reply = "I don't have a prepared lesson for that question yet. I'm currently a basic offline-style study engine, not a full AI model. Try asking about Mathematics, Biology, Chemistry, Physics, ICT or another school topic. More lessons can be added as we build the curriculum.";
    }

    return respond(200, { reply });

  } catch (error) {
    console.error("Study engine error:", error);

    return respond(500, {
      error: "Something went wrong while processing your question."
    });
  }
};

