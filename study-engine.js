
(function () {
  "use strict";

  /*
   * KUNDA'S AI — OFFLINE STUDY ENGINE
   * No APIs, API keys, external AI services or paid services.
   * All answers are generated from built-in educational knowledge.
   */

  const SUBJECTS = [
    "Mathematics",
    "Biology",
    "Chemistry",
    "Physics",
    "ICT",
    "Civic Education",
    "English Language"
  ];

  const LESSONS = [

    // =====================================================
    // MATHEMATICS
    // =====================================================

    {
      subject: "Mathematics",
      title: "Number systems",
      keywords: ["number system", "natural numbers", "whole numbers", "integers", "rational numbers", "irrational numbers", "real numbers"],
      answer: `A number system is a way of classifying and representing numbers.

Natural numbers: 1, 2, 3, 4, ...
Whole numbers: 0, 1, 2, 3, ...
Integers: ..., -3, -2, -1, 0, 1, 2, ...
Rational numbers: numbers that can be written as a fraction of two integers, such as 1/2 and 0.75.
Irrational numbers: numbers that cannot be expressed as exact fractions, such as √2 and π.
Real numbers: all rational and irrational numbers.

Example: -5 is an integer, 3/4 is rational, and √3 is irrational.`,
      example: "Classify 7, -4, 0.5 and √5."
    },

    {
      subject: "Mathematics",
      title: "Fractions",
      keywords: ["fraction", "numerator", "denominator", "equivalent fractions", "simplify fractions", "adding fractions", "subtracting fractions"],
      answer: `A fraction represents part of a whole.

The numerator is the top number. The denominator is the bottom number.

To add or subtract fractions, first find a common denominator.

Example:
1/4 + 2/4 = 3/4.

For different denominators:
1/2 + 1/3
= 3/6 + 2/6
= 5/6.

To multiply fractions, multiply the numerators and denominators.
To divide fractions, multiply by the reciprocal of the second fraction.`,
      example: "Calculate 2/3 + 1/4. Answer: 8/12 + 3/12 = 11/12."
    },

    {
      subject: "Mathematics",
      title: "Decimals and percentages",
      keywords: ["decimal", "percentage", "percent", "convert decimal", "convert fraction", "percentage increase", "percentage decrease"],
      answer: `A decimal is a number written using a decimal point.

A percentage means a number out of 100.

To convert a percentage to a decimal, divide by 100.
Example: 35% = 0.35.

To convert a decimal to a percentage, multiply by 100.
Example: 0.72 = 72%.

To find a percentage of an amount:
Percentage / 100 × amount.

Example:
20% of 150 = 20/100 × 150 = 30.`,
      example: "Find 15% of 200. Answer: 0.15 × 200 = 30."
    },

    {
      subject: "Mathematics",
      title: "Ratio and proportion",
      keywords: ["ratio", "proportion", "sharing in a ratio", "direct proportion", "equivalent ratio"],
      answer: `A ratio compares quantities.

Example:
The ratio 2:3 means that for every 2 parts of one quantity, there are 3 parts of another.

To simplify a ratio, divide all its terms by their highest common factor.

Example:
12:18 = 2:3.

A proportion states that two ratios are equal.

Direct proportion means that when one quantity increases, the other increases at the same rate, provided the relationship remains constant.`,
      example: "Share K150 in the ratio 2:3. Total parts = 5. First share = K60; second share = K90."
    },

    {
      subject: "Mathematics",
      title: "Algebra",
      keywords: ["algebra", "variable", "constant", "coefficient", "expression", "like terms", "simplify algebra", "expand brackets"],
      answer: `Algebra uses letters and symbols to represent numbers.

A variable is a letter representing an unknown or changing number.
A coefficient is the number multiplying a variable.
A constant is a number without a variable.

Example:
In 5x + 3:
5 is the coefficient, x is the variable, and 3 is the constant.

Like terms have the same variable raised to the same power.

Example:
3x + 5x = 8x.

Expanding brackets:
3(x + 2) = 3x + 6.`,
      example: "Simplify 4x + 3x - 2. Answer: 7x - 2."
    },

    {
      subject: "Mathematics",
      title: "Linear equations",
      keywords: ["equation", "linear equation", "solve for x", "solve equations", "unknown", "make x the subject"],
      answer: `An equation is a mathematical statement showing that two expressions are equal.

To solve an equation, perform the same operation on both sides.

Example:
2x + 4 = 12
Subtract 4 from both sides:
2x = 8
Divide by 2:
x = 4.

Check:
2(4) + 4 = 12.

A linear equation has a variable whose highest power is 1.`,
      example: "Solve 3x - 6 = 9. Add 6: 3x = 15. Divide by 3: x = 5."
    },

    {
      subject: "Mathematics",
      title: "Inequalities",
      keywords: ["inequality", "inequalities", "greater than", "less than", "inequality symbols"],
      answer: `An inequality compares quantities that are not necessarily equal.

Symbols:
< means less than.
> means greater than.
≤ means less than or equal to.
≥ means greater than or equal to.

Example:
x + 3 > 7
Subtract 3:
x > 4.

Important: When multiplying or dividing both sides by a negative number, reverse the inequality sign.`,
      example: "Solve x - 5 ≤ 2. Answer: x ≤ 7."
    },

    {
      subject: "Mathematics",
      title: "Indices",
      keywords: ["indices", "index notation", "powers", "exponents", "laws of indices", "negative indices", "zero index"],
      answer: `An index or exponent tells us how many times a number is multiplied by itself.

Example:
2³ = 2 × 2 × 2 = 8.

Laws of indices:
aᵐ × aⁿ = aᵐ⁺ⁿ
aᵐ ÷ aⁿ = aᵐ⁻ⁿ
(aᵐ)ⁿ = aᵐⁿ
a⁰ = 1, when a is not zero.
a⁻ⁿ = 1/aⁿ.

Example:
2³ × 2² = 2⁵ = 32.`,
      example: "Simplify 3² × 3³. Answer: 3⁵ = 243."
    },

    {
      subject: "Mathematics",
      title: "Number bases",
      keywords: ["number bases", "binary", "base two", "base five", "base eight", "base ten", "base conversion"],
      answer: `A number base tells us how many digits are used in a number system.

Base 10 uses digits 0–9.
Base 2 uses digits 0 and 1 and is called binary.
Base 8 uses digits 0–7.

In binary, each position represents a power of 2.

Example:
101₂ = 1×4 + 0×2 + 1×1 = 5₁₀.

The small number indicates the base.`,
      example: "Convert 110₂ to base ten: 1×4 + 1×2 + 0×1 = 6."
    },

    {
      subject: "Mathematics",
      title: "Matrices",
      keywords: ["matrix", "matrices", "rows", "columns", "matrix addition", "matrix subtraction", "matrix multiplication", "order of a matrix"],
      answer: `A matrix is a rectangular arrangement of numbers in rows and columns.

The order of a matrix is written as rows × columns.

Example:
[1  2]
[3  4]
has order 2 × 2.

Matrices can be added or subtracted when they have the same order. Corresponding entries are operated on.

Matrix multiplication follows special rules: the number of columns in the first matrix must equal the number of rows in the second.`,
      example: "Add [1 2] and [3 4]. Answer: [4 6]."
    },

    {
      subject: "Mathematics",
      title: "Variation",
      keywords: ["variation", "direct variation", "inverse variation", "joint variation"],
      answer: `Variation describes how one quantity changes in relation to another.

Direct variation:
y ∝ x
Therefore y = kx.

Inverse variation:
y ∝ 1/x
Therefore y = k/x.

Here k is the constant of proportionality.

Example:
If y = 12 when x = 3 in direct variation, k = 12/3 = 4.
Therefore y = 4x.`,
      example: "If y varies directly as x and y = 20 when x = 5, find y when x = 8. Answer: k = 4, so y = 32."
    },

    {
      subject: "Mathematics",
      title: "Geometry and angles",
      keywords: ["geometry", "angle", "angles", "acute", "obtuse", "right angle", "straight angle", "reflex angle", "complementary", "supplementary"],
      answer: `Geometry is the study of shapes, sizes, positions and properties of space.

Acute angle: less than 90°.
Right angle: exactly 90°.
Obtuse angle: greater than 90° but less than 180°.
Straight angle: 180°.
Reflex angle: greater than 180° but less than 360°.

Angles on a straight line add up to 180°.
Angles around a point add up to 360°.
Angles in a triangle add up to 180°.
Vertically opposite angles are equal.`,
      example: "Two angles on a straight line are 110° and x. Therefore x = 180° - 110° = 70°."
    },

    {
      subject: "Mathematics",
      title: "Polygons",
      keywords: ["polygon", "polygons", "triangle", "quadrilateral", "pentagon", "hexagon", "octagon", "interior angles", "exterior angles"],
      answer: `A polygon is a closed 2-dimensional shape made from straight line segments.

Triangle: 3 sides.
Quadrilateral: 4 sides.
Pentagon: 5 sides.
Hexagon: 6 sides.
Octagon: 8 sides.

Sum of interior angles:
(n - 2) × 180°.

For a regular polygon, each interior angle is:
((n - 2) × 180°) / n.

The sum of exterior angles of any convex polygon is 360°.`,
      example: "A hexagon has interior angle sum (6 - 2) × 180° = 720°."
    },

    {
      subject: "Mathematics",
      title: "Mensuration",
      keywords: ["mensuration", "area", "perimeter", "volume", "surface area", "rectangle", "square", "triangle", "circle", "cylinder"],
      answer: `Mensuration deals with measuring lengths, areas, surface areas and volumes.

Square:
Area = side × side.
Perimeter = 4 × side.

Rectangle:
Area = length × width.
Perimeter = 2(length + width).

Triangle:
Area = 1/2 × base × height.

Circle:
Area = πr².
Circumference = 2πr.

Cuboid:
Volume = length × width × height.

Cylinder:
Volume = πr²h.

Always use the correct units. Area uses square units and volume uses cubic units.`,
      example: "A rectangle is 8 cm long and 5 cm wide. Area = 8 × 5 = 40 cm²."
    },

    {
      subject: "Mathematics",
      title: "Symmetry",
      keywords: ["symmetry", "line symmetry", "rotational symmetry", "reflection", "order of symmetry"],
      answer: `Symmetry occurs when a shape has matching parts.

Line symmetry means a line divides a shape into two matching halves.

Rotational symmetry means a shape looks the same after being turned through an angle smaller than 360°.

The order of rotational symmetry is the number of times a shape matches itself during one complete turn.`,
      example: "A square has 4 lines of symmetry and rotational symmetry of order 4."
    },

    {
      subject: "Mathematics",
      title: "Probability",
      keywords: ["probability", "chance", "likelihood", "outcomes", "events", "sample space"],
      answer: `Probability measures how likely an event is to happen.

Probability = number of favourable outcomes / total number of equally likely outcomes.

Probability ranges from 0 to 1.

0 means impossible.
1 means certain.
1/2 means an even chance.

The probability of an event not happening is:
1 - probability that it happens.`,
      example: "A fair die has 6 faces. Probability of rolling a 4 = 1/6."
    },

    {
      subject: "Mathematics",
      title: "Statistics",
      keywords: ["statistics", "mean", "median", "mode", "range", "frequency", "data"],
      answer: `Statistics is the collection, organisation, analysis and interpretation of data.

Mean = sum of values / number of values.

Median = middle value after arranging data in order.

Mode = most frequently occurring value.

Range = highest value - lowest value.

Example data: 2, 3, 3, 5, 7.
Mean = 20/5 = 4.
Median = 3.
Mode = 3.
Range = 7 - 2 = 5.`,
      example: "Find the mean of 4, 6, 8 and 10. Answer: 28/4 = 7."
    },

    {
      subject: "Mathematics",
      title: "Simple interest",
      keywords: ["simple interest", "interest", "principal", "rate", "time", "financial mathematics"],
      answer: `Simple interest is calculated only on the original amount borrowed or invested.

Formula:
I = PRT / 100.

I = interest.
P = principal.
R = annual interest rate.
T = time in years.

Total amount = Principal + Interest.

Example:
P = K1,000, R = 10%, T = 2 years.
I = (1000 × 10 × 2)/100 = K200.
Total = K1,200.`,
      example: "Calculate simple interest on K500 at 8% for 3 years. Answer: K120."
    },

    {
      subject: "Mathematics",
      title: "Bearings",
      keywords: ["bearing", "bearings", "compass", "direction", "north", "south", "east", "west", "three figure bearing"],
      answer: `A bearing is a direction measured clockwise from north.

Bearings are written using three digits.

Examples:
North = 000° or 360°.
East = 090°.
South = 180°.
West = 270°.

A bearing of 045° is halfway between north and east.

Always measure clockwise from the north direction.`,
      example: "A direction of 120° is measured clockwise from north."
    },

    {
      subject: "Mathematics",
      title: "Coordinate geometry",
      keywords: ["coordinate geometry", "coordinates", "x axis", "y axis", "origin", "gradient", "slope", "cartesian plane"],
      answer: `Coordinate geometry uses numbers to describe positions on a plane.

A point is written as (x, y).
The x-coordinate is horizontal.
The y-coordinate is vertical.

The origin is (0, 0).

Gradient:
m = (y₂ - y₁)/(x₂ - x₁).

A positive gradient rises from left to right.
A negative gradient falls from left to right.
A horizontal line has gradient zero.`,
      example: "Find the gradient between (1,2) and (3,6): (6-2)/(3-1) = 2."
    },

    {
      subject: "Mathematics",
      title: "Scientific notation",
      keywords: ["scientific notation", "standard form", "powers of ten", "large numbers", "small numbers"],
      answer: `Scientific notation writes a number as a value between 1 and 10 multiplied by a power of 10.

It has the form:
a × 10ⁿ, where 1 ≤ a < 10.

Example:
450000 = 4.5 × 10⁵.
0.0032 = 3.2 × 10⁻³.

Positive powers represent large values.
Negative powers represent small decimal values.`,
      example: "Write 72000 in standard form: 7.2 × 10⁴."
    },

    {
      subject: "Mathematics",
      title: "Quadratic equations",
      keywords: ["quadratic", "quadratic equation", "quadratics", "factorisation", "roots", "discriminant"],
      answer: `A quadratic equation has the general form:
ax² + bx + c = 0, where a is not zero.

It can be solved by factorisation, completing the square or the quadratic formula.

Quadratic formula:
x = (-b ± √(b² - 4ac)) / 2a.

The expression b² - 4ac is called the discriminant.

Example:
x² - 5x + 6 = 0.
Factorise:
(x - 2)(x - 3) = 0.
Therefore x = 2 or x = 3.`,
      example: "Solve x² - 7x + 12 = 0. Answer: (x - 3)(x - 4) = 0, so x = 3 or 4."
    },

    // =====================================================
    // BIOLOGY
    // =====================================================

    {
      subject: "Biology",
      title: "Introduction to biology",
      keywords: ["biology", "life", "living organisms", "characteristics of living things", "mrs gren"],
      answer: `Biology is the scientific study of living organisms.

Living things carry out life processes commonly remembered as MRS GREN:

Movement — changing position.
Respiration — releasing energy from food.
Sensitivity — detecting and responding to changes.
Growth — permanent increase in size or cell number.
Reproduction — producing offspring.
Excretion — removing metabolic waste.
Nutrition — obtaining or making food.

Living organisms include plants, animals, fungi and microorganisms.`,
      example: "A plant shows sensitivity when its shoot grows towards light."
    },

    {
      subject: "Biology",
      title: "Cells",
      keywords: ["cell", "cells", "cell theory", "animal cell", "plant cell", "nucleus", "cytoplasm", "cell membrane", "organelles"],
      answer: `A cell is the basic structural and functional unit of life.

Cell theory states:
1. All living organisms are made of cells.
2. The cell is the basic unit of life.
3. New cells come from existing cells.

Important cell structures:
Nucleus — contains genetic material and controls many cell activities.
Cell membrane — controls movement of substances in and out.
Cytoplasm — where many chemical reactions occur.
Mitochondria — site of aerobic respiration.
Ribosomes — make proteins.

Plant cells also usually have a cellulose cell wall, chloroplasts and a large permanent vacuole.`,
      example: "A root hair cell is adapted for absorbing water and mineral ions."
    },

    {
      subject: "Biology",
      title: "Photosynthesis",
      keywords: ["photosynthesis", "chlorophyll", "plants make food", "carbon dioxide", "glucose"],
      answer: `Photosynthesis is the process by which green plants use light energy to make glucose from carbon dioxide and water.

Word equation:
Carbon dioxide + water → glucose + oxygen.

Conditions include light and chlorophyll.

The balanced symbol equation is:
6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.

Light energy is converted into chemical energy stored in glucose.`,
      example: "A plant kept in darkness for a long time cannot photosynthesise normally because it lacks light."
    },

    {
      subject: "Biology",
      title: "Respiration",
      keywords: ["respiration", "aerobic respiration", "anaerobic respiration", "energy", "glucose"],
      answer: `Respiration is the process by which cells release usable energy from food molecules.

Aerobic respiration uses oxygen:
Glucose + oxygen → carbon dioxide + water + energy.

Anaerobic respiration happens without oxygen.

In human muscles, anaerobic respiration can produce lactic acid.
In yeast, it can produce ethanol and carbon dioxide.

Respiration is different from breathing: breathing is the movement of air into and out of the lungs.`,
      example: "Muscle cells may use anaerobic respiration during intense exercise."
    },

    {
      subject: "Biology",
      title: "Nutrition and digestion",
      keywords: ["nutrition", "digestion", "food groups", "carbohydrates", "proteins", "fats", "vitamins", "minerals", "balanced diet"],
      answer: `Nutrition is the process of obtaining and using nutrients.

Carbohydrates provide energy.
Proteins are needed for growth and repair.
Fats provide stored energy and insulation.
Vitamins help regulate body processes.
Minerals are needed for healthy body functions.
Water is needed for many chemical reactions and transport.
Fibre supports movement of food through the digestive tract.

Digestion breaks large, insoluble food molecules into smaller, soluble molecules that can be absorbed.

A balanced diet contains appropriate amounts of different nutrients.`,
      example: "The small intestine is a major site of digestion and nutrient absorption."
    },

    {
      subject: "Biology",
      title: "Transport in plants",
      keywords: ["transport in plants", "xylem", "phloem", "transpiration", "translocation", "roots"],
      answer: `Plants transport water, mineral ions and manufactured food.

Xylem transports water and mineral ions mainly from roots towards leaves.
Phloem transports sugars and other organic substances around the plant.

Transpiration is the loss of water vapour from plant surfaces, mainly through stomata in leaves.

Translocation is the movement of organic substances through the phloem.`,
      example: "A potometer can be used to investigate water uptake associated with transpiration."
    },

    {
      subject: "Biology",
      title: "Ecology",
      keywords: ["ecology", "ecosystem", "habitat", "population", "community", "food chain", "food web", "producer", "consumer", "decomposer"],
      answer: `Ecology is the study of relationships between organisms and their environment.

A habitat is the place where an organism lives.
A population is a group of organisms of the same species in an area.
A community consists of populations of different species.
An ecosystem includes organisms and their physical environment.

A food chain shows feeding relationships.
Producers make their own food.
Consumers obtain food by eating other organisms.
Decomposers break down dead organic material.

Energy flows through ecosystems.`,
      example: "Grass → grasshopper → frog → snake is an example of a food chain."
    },

    {
      subject: "Biology",
      title: "Cell d
