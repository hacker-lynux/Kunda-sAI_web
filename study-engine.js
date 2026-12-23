
/* KUNDA'S AI - OFFLINE STUDY ENGINE */

const KundaStudy = (() => {

  const lessons = [
    {
      topic: "photosynthesis",
      keywords: ["photosynthesis", "plant food"],
      answer: "Photosynthesis is how green plants make food using sunlight, water and carbon dioxide. Chlorophyll captures light energy. Oxygen is released as a by-product."
    },
    {
      topic: "density",
      keywords: ["density", "mass and volume"],
      answer: "Density is mass per unit volume.\n\nFormula: Density = Mass ÷ Volume.\n\nSI unit: kg/m³."
    },
    {
      topic: "gravity",
      keywords: ["gravity", "gravitation"],
      answer: "Gravity is the force of attraction between objects with mass. Earth's gravity pulls objects towards its centre."
    },
    {
      topic: "algebra",
      keywords: ["algebra", "solve for x"],
      answer: "Algebra uses letters to represent unknown numbers.\n\nExample: 3x + 2 = 11\nSubtract 2: 3x = 9\nDivide by 3: x = 3."
    },
    {
      topic: "atoms",
      keywords: ["atom", "atomic structure"],
      answer: "An atom is the basic unit of an element. It contains protons and neutrons in its nucleus, with electrons occupying regions around the nucleus."
    },
    {
      topic: "mitosis",
      keywords: ["mitosis", "cell division"],
      answer: "Mitosis is cell division that produces two genetically identical daughter cells. It supports growth and tissue repair."
    },
    {
      topic: "encryption",
      keywords: ["encryption", "cipher"],
      answer: "Encryption converts readable information into coded information to protect it from unauthorised access. Decryption converts it back."
    },
    {
      topic: "ict",
      keywords: ["ict", "computer"],
      answer: "ICT means Information and Communication Technology. It involves using technology to create, process, store and communicate information."
    },
    {
      topic: "fractions",
      keywords: ["fraction", "fractions"],
      answer: "A fraction represents part of a whole. The numerator is the top number and the denominator is the bottom number."
    }
  ];

  function answer(question) {
    const q = String(question || "").toLowerCase().trim();

    if (!q) return "Please enter a question.";

    if (/^(hi|hello|hey)\b/.test(q)) {
      return "Hello! I'm Kunda's AI, your study companion. What subject shall we explore today?";
    }

    if (q.includes("subjects") || q.includes("what can you teach")) {
      return "I can help you study Mathematics, Biology, Chemistry, Physics, ICT, English and Civic Education. Ask me about a topic!";
    }

    const match = lessons.find(lesson =>
      lesson.keywords.some(word => q.includes(word))
    );

    if (match) return match.answer;

    return "I haven't learned that topic yet. Try another school question. More Zambian curriculum lessons will be added as we develop Kunda's AI.";
  }

  return { answer };

})();
