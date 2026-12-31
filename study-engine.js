/* KUNDA'S AI — OFFLINE STUDY ENGINE
   No APIs, API keys, network calls, or external AI services.
   This is a small rule-based study assistant with built-in explanations.
*/
(function () {
  "use strict";

  const lessons = [
    {
      subject: "Mathematics", terms: ["logarithm", "log", "logs"],
      title: "Logarithms",
      answer: "A logarithm tells us the power to which a base must be raised to obtain a number.\n\nFor example, log₂(16) = 4 because 2⁴ = 16.\n\nUseful rule: logₐ(b) = c means aᶜ = b. The base a must be positive and not equal to 1, and b must be positive."
    },
    {
      subject: "Mathematics", terms: ["factorisation", "factorization", "factorise", "factorize"],
      title: "Factorisation",
      answer: "Factorisation means writing an expression as a product of simpler factors.\n\nExample: x² + 5x + 6 = (x + 2)(x + 3), because 2 × 3 = 6 and 2 + 3 = 5.\n\nTo factorise a quadratic x² + bx + c, look for two numbers whose product is c and whose sum is b."
    },
    {
      subject: "Mathematics", terms: ["linear equation", "equation", "solve for x"],
      title: "Solving equations",
      answer: "An equation is a statement that two expressions are equal. To solve it, keep the equation balanced by doing the same operation to both sides.\n\nExample: 3x + 5 = 20\nSubtract 5: 3x = 15\nDivide by 3: x = 5.\n\nCheck: 3(5) + 5 = 20."
    },
    {
      subject: "Mathematics", terms: ["indices", "index", "powers", "exponents"],
      title: "Indices",
      answer: "An index (power or exponent) tells how many times a number is multiplied by itself.\n\nExamples: 2³ = 2 × 2 × 2 = 8.\n\nLaws: aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0); (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1 (a ≠ 0)."
    },
    {
      subject: "Mathematics", terms: ["percentage", "percent", "profit", "loss", "simple interest"],
      title: "Percentages and simple interest",
      answer: "A percentage is a fraction out of 100. To find p% of an amount, calculate (p ÷ 100) × amount.\n\nSimple interest: I = (P × R × T) ÷ 100, where P is principal, R is annual rate (%) and T is time in years.\n\nTotal amount = principal + interest."
    },
    {
      subject: "Mathematics", terms: ["bearing", "bearings"],
      title: "Bearings",
      answer: "A bearing is a direction measured clockwise from north. It is written using three digits, from 000° to 360°.\n\nFor example, east is 090°, south is 180°, west is 270°, and north is 000° or 360°."
    },
    {
      subject: "Biology", terms: ["photosynthesis", "chlorophyll"],
      title: "Photosynthesis",
      answer: "Photosynthesis is the process by which green plants use light energy to make glucose from carbon dioxide and water. Oxygen is released.\n\nWord equation:\ncarbon dioxide + water → glucose + oxygen\n\nIt takes place mainly in chloroplasts, which contain chlorophyll."
    },
    {
      subject: "Biology", terms: ["respiration", "aerobic respiration"],
      title: "Aerobic respiration",
      answer: "Aerobic respiration releases energy from glucose using oxygen.\n\nWord equation:\nglucose + oxygen → carbon dioxide + water + energy\n\nIt occurs mainly in mitochondria."
    },
    {
      subject: "Biology", terms: ["mitosis", "cell division"],
      title: "Mitosis",
      answer: "Mitosis is cell division that produces two genetically identical daughter cells with the same chromosome number as the parent cell.\n\nIt is important for growth, repair and replacement of cells."
    },
    {
      subject: "Biology", terms: ["cell", "organelle", "nucleus", "mitochondria"],
      title: "Cell structures",
      answer: "A cell is the basic structural and functional unit of living organisms.\n\nNucleus: contains genetic material and controls cell activities.\nCell membrane: controls what enters and leaves.\nCytoplasm: where many chemical reactions occur.\nMitochondria: release energy during aerobic respiration.\nPlant cells also have a cellulose cell wall, chloroplasts and a large permanent vacuole."
    },
    {
      subject: "Chemistry", terms: ["ionic bond", "ionic bonding", "covalent bond", "bonding"],
      title: "Chemical bonding",
      answer: "Ionic bonding involves transfer of electrons, usually from a metal atom to a non-metal atom. The oppositely charged ions attract each other.\n\nCovalent bonding involves atoms sharing pairs of electrons, usually between non-metals.\n\nExample: sodium chloride is ionic; a water molecule has covalent bonds."
    },
    {
      subject: "Chemistry", terms: ["atom", "proton", "neutron", "electron"],
      title: "Structure of the atom",
      answer: "An atom has a central nucleus containing protons and neutrons. Electrons occupy shells or energy levels around the nucleus.\n\nProton: charge +1.\nNeutron: charge 0.\nElectron: charge −1.\n\nAtomic number = number of protons. In a neutral atom, protons = electrons."
    },
    {
      subject: "Chemistry", terms: ["acid", "alkali", "base", "ph"],
      title: "Acids, alkalis and pH",
      answer: "Acids produce hydrogen ions (H⁺) in aqueous solution. Alkalis are soluble bases that produce hydroxide ions (OH⁻) in water.\n\nAt 25°C, pH below 7 is acidic, pH 7 is neutral, and pH above 7 is alkaline.\n\nAn indicator changes colour depending on pH."
    },
    {
      subject: "Chemistry", terms: ["combustion", "burning"],
      title: "Combustion",
      answer: "Combustion is a chemical reaction in which a substance burns in oxygen and releases energy, usually as heat and light.\n\nComplete combustion of a hydrocarbon produces carbon dioxide and water. Incomplete combustion can produce carbon monoxide and/or soot."
    },
    {
      subject: "Physics", terms: ["density", "mass", "volume"],
      title: "Density",
      answer: "Density is mass per unit volume.\n\nFormula: density = mass ÷ volume.\n\nCommon units include kg/m³ and g/cm³.\n\nExample: if a block has mass 60 g and volume 20 cm³, density = 60 ÷ 20 = 3 g/cm³."
    },
    {
      subject: "Physics", terms: ["force", "newton", "gravity", "weight"],
      title: "Force, mass and weight",
      answer: "A force is a push or pull that can change an object's motion or shape.\n\nWeight is the gravitational force on an object: W = m × g.\nMass is measured in kilograms (kg); weight is measured in newtons (N)."
    },
    {
      subject: "Physics", terms: ["current", "voltage", "resistance", "ohm", "ohms law"],
      title: "Electric current and Ohm's law",
      answer: "Electric current is the rate of flow of electric charge and is measured in amperes (A).\n\nPotential difference is measured in volts (V), and resistance in ohms (Ω).\n\nOhm's law: V = I × R, for a conductor at constant temperature."
    },
    {
      subject: "Physics", terms: ["sound", "vacuum", "wave"],
      title: "Sound waves",
      answer: "Sound is a mechanical wave produced by vibrations. It needs a medium such as a solid, liquid or gas, so it cannot travel through a vacuum.\n\nIn air, sound travels as a longitudinal wave."
    },
    {
      subject: "ICT", terms: ["cpu", "processor", "computer hardware"],
      title: "Computer hardware",
      answer: "Hardware means the physical parts of a computer that can be seen and touched.\n\nCPU: processes instructions.\nRAM: temporarily stores data and programs currently in use.\nStorage: keeps data for later use.\nInput devices send data into a computer; output devices present processed information."
    },
    {
      subject: "ICT", terms: ["internet", "web", "browser", "website"],
      title: "Internet and the World Wide Web",
      answer: "The internet is a global network of connected computer networks. The World Wide Web is a service that uses the internet to access linked pages and resources.\n\nA browser is software used to view websites. A search engine helps users find online information."
    },
    {
      subject: "Civic Education", terms: ["constitution", "law", "rights", "responsibilities"],
      title: "Constitution and rights",
      answer: "A constitution is the fundamental set of rules and principles by which a country is governed. It explains how government institutions work and sets out citizens' rights and responsibilities.\n\nRights should be respected alongside the responsibilities people have to others and their community."
    },
    {
      subject: "English Language", terms: ["noun", "verb", "adjective", "parts of speech"],
      title: "Parts of speech",
      answer: "A noun names a person, place, thing or idea. A verb expresses an action or state. An adjective describes a noun. An adverb modifies a verb, adjective or another adverb.\n\nExample: 'The careful student writes neatly.' Careful is an adjective; writes is a verb; neatly is an adverb."
    }
  ];

  const greetings = ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"];
  const normalise = value => String(value || "").toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9\s²³⁴⁻]/g, " ").replace(/\s+/g, " ").trim();

  function answer(question) {
    const raw = String(question || "").trim();
    const q = normalise(raw);
    if (!q) return "Type a question or a topic you would like to study.";

    if (greetings.some(g => q === g || q.startsWith(g + " "))) {
      return "Hello! I'm Kunda's offline study companion. Ask me about Mathematics, Biology, Chemistry, Physics, ICT, Civic Education or English Language.";
    }
    if (q.includes("what can you do") || q.includes("your subjects") || q === "help") {
      return "I can help with these subjects: Mathematics, Biology, Chemistry, Physics, ICT, Civic Education and English Language. Ask a question or type a topic, for example: 'Explain density' or 'What is photosynthesis?'.";
    }

    let best = null, bestScore = 0;
    for (const lesson of lessons) {
      let score = 0;
      for (const term of lesson.terms) {
        const t = normalise(term);
        if (q.includes(t)) score += Math.max(2, t.split(" ").length * 2);
      }
      if (q.includes(normalise(lesson.title))) score += 3;
      if (score > bestScore) { best = lesson; bestScore = score; }
    }
    if (best && bestScore > 0) {
      return best.title + " (" + best.subject + ")\n\n" + best.answer +
        "\n\nWould you like a worked example or practice questions on this topic?";
    }

    if (q.includes("quiz") || q.includes("practice question") || q.includes("test me")) {
      return "Sure. Choose a subject and topic, or type a topic such as 'density', 'indices', 'photosynthesis' or 'chemical bonding'. I can then give you practice questions.";
    }

    return "I don't have a reliable built-in explanation for that exact question yet. Try asking with a clear topic name, such as 'density', 'logarithms', 'ionic bonding', 'mitosis', 'Ohm's law' or 'computer hardware'. I won't invent an answer when I'm unsure.";
  }

  window.KundaStudy = Object.freeze({
    answer,
    subjects: ["Mathematics", "Biology", "Chemistry", "Physics", "ICT", "Civic Education", "English Language"],
    lessonTitles: lessons.map(x => x.title)
  });
})();
