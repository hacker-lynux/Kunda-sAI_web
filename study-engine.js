/* KUNDA'S AI
   ZAMBIAN FORM 2 MATHEMATICS STUDY ENGINE
   Offline educational knowledge base
*/

window.KundaStudy = (() => {

  const lessons = [

    {
      title: "Index Notation",
      keywords: ["indices", "index notation", "laws of indices",
        "negative indices", "fractional indices", "zero index",
        "powers", "exponents", "exponential notation"],
      answer: `FORM 2 MATHEMATICS: INDEX NOTATION

An index (or exponent) tells us how many times a number is multiplied by itself.

Example:
2³ = 2 × 2 × 2 = 8

IMPORTANT LAWS OF INDICES

1. Multiplication:
aᵐ × aⁿ = aᵐ⁺ⁿ

Example:
2³ × 2² = 2⁵ = 32

2. Division:
aᵐ ÷ aⁿ = aᵐ⁻ⁿ

Example:
5⁴ ÷ 5² = 5² = 25

3. Power of a power:
(aᵐ)ⁿ = aᵐⁿ

Example:
(2²)³ = 2⁶ = 64

4. Zero index:
a⁰ = 1, where a ≠ 0.

Example:
7⁰ = 1

5. Negative index:
a⁻ⁿ = 1/aⁿ

Example:
2⁻³ = 1/8

6. Fractional index:
a¹/ⁿ = ⁿ√a

Example:
16¹/² = √16 = 4

WORKED EXAMPLE

Simplify 3² × 3³.

Step 1: Same base, so add the powers.
3²⁺³

Step 2:
3⁵ = 243

Answer: 243

PRACTICE

Simplify 2⁴ × 2³.

Answer: 2⁷ = 128.

Remember: When multiplying powers with the same base, add the indices.` 
    },

    {
      title: "Number Bases",
      keywords: ["number bases", "base two", "base five",
        "base eight", "binary", "octal", "convert bases",
        "binary numbers", "denary"],
      answer: `FORM 2 MATHEMATICS: NUMBER BASES

A number base tells us how many different digits are used in a number system.

COMMON NUMBER SYSTEMS

Base 2: Binary
Digits: 0 and 1

Base 5:
Digits: 0, 1, 2, 3, 4

Base 8: Octal
Digits: 0 to 7

Base 10: Denary
Digits: 0 to 9

PLACE VALUES

In base 2, place values from right to left are:
1, 2, 4, 8, 16, 32...

In base 8:
1, 8, 64, 512...

CONVERTING BINARY TO DENARY

Example: Convert 1011₂ to base 10.

Step 1: Write the place values.

8   4   2   1

Step 2: Multiply each digit by its place value.

1×8 + 0×4 + 1×2 + 1×1

Step 3: Add.

8 + 0 + 2 + 1 = 11

Answer: 1011₂ = 11₁₀

CONVERTING DENARY TO BINARY

Example: Convert 13 to binary.

13 = 8 + 4 + 1

Therefore:
13₁₀ = 1101₂

ADDING IN BINARY

Remember:
0 + 0 = 0
0 + 1 = 1
1 + 0 = 1
1 + 1 = 10

PRACTICE

Convert 1010₂ to denary.

Answer:
8 + 0 + 2 + 0 = 10.` 
    },

    {
      title: "Equations and Inequalities",
      keywords: ["equations", "inequalities", "linear equations",
        "solve for x", "simultaneous equations", "elimination",
        "substitution method", "changing the subject",
        "number line inequality"],
      answer: `FORM 2 MATHEMATICS: EQUATIONS AND INEQUALITIES

An equation is a mathematical statement showing that two expressions are equal.

Example:
3x + 2 = 11

SOLVING LINEAR EQUATIONS

Step 1:
3x + 2 = 11

Step 2: Subtract 2 from both sides.
3x = 9

Step 3: Divide both sides by 3.
x = 3

Answer: x = 3.

INEQUALITIES

Inequalities compare values.

Symbols:
< means less than.
> means greater than.
≤ means less than or equal to.
≥ means greater than or equal to.

Example:
x + 4 > 9

Subtract 4:
x > 5

IMPORTANT:
When multiplying or dividing an inequality by a negative number, reverse the inequality sign.

SIMULTANEOUS EQUATIONS

Example:
x + y = 10
x - y = 2

Add the equations:
2x = 12

x = 6

Substitute into x + y = 10:
6 + y = 10

y = 4

Answer:
x = 6, y = 4.

CHANGING THE SUBJECT

Example:
v = u + at

To make a the subject:

Subtract u:
v - u = at

Divide by t:
a = (v - u)/t

PRACTICE

Solve:
2x + 5 = 17

Answer:
2x = 12
x = 6.` 
    },

    {
      title: "Algebra",
      keywords: ["algebra", "factorisation", "factorization",
        "factor theorem", "remainder theorem", "algebraic fractions",
        "cubic expressions", "polynomial division",
        "synthetic division", "quadratic expression"],
      answer: `FORM 2 MATHEMATICS: ALGEBRA

Algebra uses letters and symbols to represent numbers.

BASIC TERMS

Variable: A letter representing an unknown value.
Coefficient: The number multiplying a variable.
Constant: A number without a variable.
Expression: A mathematical combination of numbers and variables.

Example:
5x + 3

5 is the coefficient.
x is the variable.
3 is the constant.

FACTORISATION

Factorisation means expressing an expression as a product of factors.

Example:
6x + 12

Both terms share a factor of 6.

6x + 12 = 6(x + 2)

DIFFERENCE OF TWO SQUARES

a² - b² = (a - b)(a + b)

Example:
x² - 25 = (x - 5)(x + 5)

FACTORISING BY GROUPING

Example:
ax + ay + bx + by

Group terms:
a(x + y) + b(x + y)

Factorise:
(a + b)(x + y)

ALGEBRAIC FRACTIONS

Example:
2/x + 3/x = 5/x

The denominators are already the same, so add the numerators.

REMAINDER THEOREM

When a polynomial f(x) is divided by (x - a), the remainder is f(a).

Example:
f(x) = x² + 3x + 2

Find the remainder when divided by (x - 1).

f(1) = 1² + 3(1) + 2
= 1 + 3 + 2
= 6

Remainder = 6.

FACTOR THEOREM

If f(a) = 0, then (x - a) is a factor of f(x).

PRACTICE

Factorise:
x² - 16

Answer:
(x - 4)(x + 4).`
    },

    {
      title: "Matrices",
      keywords: ["matrices", "matrix", "matrix addition",
        "matrix multiplication", "determinant", "inverse matrix",
        "transpose", "identity matrix", "zero matrix"],
      answer: `FORM 2 MATHEMATICS: MATRICES

A matrix is a rectangular arrangement of numbers in rows and columns.

Example:

A = [1  2]
    [3  4]

This matrix has 2 rows and 2 columns.
Its order is 2 × 2.

TYPES OF MATRICES

Row matrix: One row.
Column matrix: One column.
Square matrix: Equal numbers of rows and columns.
Zero matrix: All entries are zero.
Identity matrix: Ones on the main diagonal and zeros elsewhere.
Diagonal matrix: Non-zero entries may only appear on the main diagonal.

MATRIX ADDITION

Add corresponding entries.

Example:

A = [1  2]    B = [3  4]
    [3  4]        [5  6]

A + B = [4   6]
        [8  10]

MATRIX SUBTRACTION

Subtract corresponding entries.

MATRIX SCALAR MULTIPLICATION

Multiply every entry by the given number.

Example:

2 × [1  3] = [2  6]
    [2  4]   [4  8]

TRANSPOSE

The transpose changes rows into columns.

DETERMINANT OF A 2 × 2 MATRIX

For:

A = [a  b]
    [c  d]

det(A) = ad - bc

Example:

A = [1  2]
    [3  4]

det(A) = (1×4) - (2×3)
= 4 - 6
= -2

INVERSE OF A 2 × 2 MATRIX

A⁻¹ = 1/(ad - bc) [d  -b]
                    [-c  a]

The inverse exists only when the determinant is not zero.

PRACTICE

Find the determinant:

[2  3]
[1  4]

Answer:
(2×4) - (3×1) = 5.`
    },

    {
      title: "Variation",
      keywords: ["variation", "direct variation",
        "inverse variation", "joint variation",
        "partial variation", "varies directly",
        "varies inversely", "constant of variation"],
      answer: `FORM 2 MATHEMATICS: VARIATION

Variation describes how one quantity changes in relation to another.

1. DIRECT VARIATION

If y varies directly as x:

y = kx

k is the constant of variation.

Example:
y = 12 when x = 3.

Find k.

12 = 3k
k = 4

Therefore:
y = 4x

2. INVERSE VARIATION

If y varies inversely as x:

y = k/x

Example:
y = 6 when x = 2.

6 = k/2
k = 12

Therefore:
y = 12/x

3. JOINT VARIATION

A quantity varies jointly as two or more quantities.

Example:
z varies jointly as x and y.

z = kxy

4. PARTIAL VARIATION

A quantity may vary partly as another quantity and have a constant term.

Example:
y = mx + c

PRACTICE

If y varies directly as x and y = 20 when x = 5, find y when x = 8.

Solution:

y = kx

20 = 5k
k = 4

y = 4 × 8

Answer: y = 32.`
    },

    {
      title: "Mensuration",
      keywords: ["mensuration", "three dimensional shapes",
        "3d shapes", "surface area", "volume of a cone",
        "volume of cylinder", "volume of pyramid",
        "triangular prism", "prism", "pyramid", "cylinder",
        "cone", "nets of solids"],
      answer: `FORM 2 MATHEMATICS: MENSURATION

Mensuration deals with measurements such as length, area, surface area and volume.

THREE-DIMENSIONAL SHAPES

Examples:
- Cubes
- Prisms
- Cylinders
- Cones
- Pyramids

IMPORTANT FORMULAS

1. CUBOID

Volume = length × width × height

2. CUBE

Volume = side³

3. CYLINDER

Volume = πr²h

Curved surface area = 2πrh

Total surface area = 2πr² + 2πrh

4. CONE

Volume = (1/3)πr²h

Curved surface area = πrl

5. PYRAMID

Volume = (1/3) × base area × perpendicular height

6. TRIANGULAR PRISM

Volume = cross-sectional area × length

Example:

A cylinder has radius 3 cm and height 5 cm.

Find its volume.

Formula:
V = πr²h

Substitute:
V = π × 3² × 5

V = 45π

Using π = 3.14:

V = 141.3 cm³

IMPORTANT:
Area is measured in square units.
Volume is measured in cubic units.

PRACTICE

Find the volume of a cylinder with radius 2 cm and height 7 cm.

Answer:
V = π × 2² × 7
V = 28π
Approximately 87.92 cm³.`
    },

    {
      title: "Symmetry",
      keywords: ["symmetry", "line symmetry",
        "rotational symmetry", "plane symmetry",
        "order of rotational symmetry", "axis of symmetry",
        "planes of symmetry"],
      answer: `FORM 2 MATHEMATICS: SYMMETRY

Symmetry describes balance and matching parts in shapes.

1. LINE SYMMETRY

A shape has line symmetry when a line divides it into two matching halves.

The line is called the line of symmetry.

Examples:
- A square has 4 lines of symmetry.
- An equilateral triangle has 3.
- A rectangle has 2.

2. ROTATIONAL SYMMETRY

A shape has rotational symmetry if it looks the same after being turned through an angle less than 360 degrees.

The order of rotational symmetry is the number of times it matches itself during one complete turn.

Example:
A square has rotational symmetry of order 4.

Its smallest angle of rotation is:

360° ÷ 4 = 90°.

3. SYMMETRY IN SOLIDS

Three-dimensional objects can have planes of symmetry.

A plane of symmetry divides a solid into two matching halves.

Examples include cubes and spheres.

PRACTICE

What is the order of rotational symmetry of a square?

Answer: 4.`
    },

    {
      title: "Probability",
      keywords: ["probability", "independent events",
        "mutually exclusive", "tree diagrams",
        "sample space", "favourable outcomes",
        "possible outcomes", "random events",
        "certain event", "impossible event"],
      answer: `FORM 2 MATHEMATICS: PROBABILITY

Probability measures how likely an event is to happen.

The probability of an event is between 0 and 1.

0 = Impossible.
1 = Certain.

BASIC FORMULA

P(Event) =
Number of favourable outcomes
÷
Total number of equally likely outcomes

Example:

A fair coin is tossed.

Possible outcomes:
Heads or Tails.

Probability of heads:

P(H) = 1/2

PROBABILITY WITH A DIE

A fair die has six possible outcomes:
1, 2, 3, 4, 5, 6.

Find the probability of rolling a 4.

Favourable outcomes = 1
Total outcomes = 6

P(4) = 1/6

COMPLEMENTARY EVENTS

P(not A) = 1 - P(A)

MUTUALLY EXCLUSIVE EVENTS

These events cannot happen at the same time.

P(A or B) = P(A) + P(B)

INDEPENDENT EVENTS

The occurrence of one event does not affect the probability of the other.

P(A and B) = P(A) × P(B)

TREE DIAGRAMS

Tree diagrams show possible outcomes of multiple events.

Example:

A coin is tossed twice.

Possible outcomes:
HH, HT, TH, TT.

Probability of two heads:

P(HH) = 1/4

PRACTICE

A fair die is rolled.

What is the probability of getting an even number?

Even outcomes: 2, 4, 6.

Favourable outcomes = 3.
Total outcomes = 6.

Answer:
3/6 = 1/2.`
    }

  ];

  function answer(question) {
    const q = String(question || "")
      .toLowerCase()
      .replace(/[?!.,]/g, " ")
      .trim();

    if (!q) return "Please enter a Mathematics question.";

    if (/^(hi|hello|hey)\b/.test(q)) {
      return "Hello! I'm Kunda's AI Mathematics tutor. Which Form 2 topic would you like to study?";
    }

    if (q.includes("list topics") ||
        q.includes("mathematics topics") ||
        q.includes("what can you teach")) {
      return "ZAMBIAN FORM 2 MATHEMATICS\n\n" +
        lessons.map((lesson, i) =>
          `${i + 1}. ${lesson.title}`
        ).join("\n") +
        "\n\nAsk me to explain any topic.";
    }

    // Find the strongest keyword match.
    let bestLesson = null;
    let bestScore = 0;

    for (const lesson of lessons) {
      for (const keyword of lesson.keywords) {
        if (q.includes(keyword)) {
          const score = keyword.length;

          if (score > bestScore) {
            bestScore = score;
            bestLesson = lesson;
          }
        }
      }
    }

    if (bestLesson) {
      return bestLesson.answer;
    }

    return "I haven't learned that Mathematics question yet.\n\n" +
      "I currently cover:\n" +
      lessons.map((lesson, i) =>
        `${i + 1}. ${lesson.title}`
      ).join("\n") +
      "\n\nTry asking about one of these topics. More detailed lessons will be added as we develop Kunda's AI.";
  }

  return {
    answer,
    lessons
  };

})();
