/**
 * Interactive practice content for the Primary 2 Mathematics modules.
 *
 * This is a frontend-only data layer: topics, learning objectives and quiz
 * questions live here, and a learner's progress is kept in the browser's
 * localStorage (see src/hooks/useProgress.ts). There is no backend or API.
 *
 * Scope note: these modules cover SELECTED Primary 2 Mathematics topics for
 * practice. They are not a full Primary 2 syllabus and not an official AEIS
 * product. See the dashboard note and README for details.
 *
 * Colours are anchored in the Intellia360 brand palette (royal violet, blue,
 * amber) and extended with teal and pink so the five modules stay visually
 * distinct. Every value is chosen so white text on it meets AA for bold text.
 */

export type ModuleTone = "violet" | "blue" | "amber" | "teal" | "pink" | "rose" | "sky" | "emerald" | "indigo";
export type Subject = "maths" | "english";

export interface Topic {
  id: string;
  subject: Subject;
  title: string;
  description: string;
  icon: string;
  /** Button-safe accent colour (white bold text on it meets AA). */
  color: string;
  tone: ModuleTone;
  objectives: string[];
  introduction: string;
  simulationType: string;
}

export const subjectMeta: Record<Subject, { label: string; longLabel: string; hint: string; color: string }> = {
  maths: {
    label: "Mathematics",
    longLabel: "Primary 2 Mathematics",
    hint: "Learn by doing: simulations and quizzes for selected P2 maths topics.",
    color: "#6a3cf0",
  },
  english: {
    label: "English",
    longLabel: "Primary 2 English",
    hint: "See it, hear it, say it: visual practice for selected P2 English skills.",
    color: "#db2777",
  },
};

export interface Question {
  id: string;
  topicId: string;
  type: "multiple-choice" | "fill-in-blank" | "numeric";
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: "easy" | "medium" | "challenging";
  hint?: string;
}

export interface QuizResult {
  topicId: string;
  correct: number;
  total: number;
  percentage: number;
  date: string;
  results: {
    questionId: string;
    isCorrect: boolean;
    solvedOnRetry: boolean;
    correctAnswer: string;
    explanation: string;
    studentAnswer: string;
  }[];
}

export interface StudentProgress {
  completedSimulations: string[];
  quizResults: QuizResult[];
  currentModule?: string;
}

export const mathsTopics: Topic[] = [
  {
    id: "place-value",
    subject: "maths",
    title: "Numbers & Place Value",
    description: "Build numbers to 999 with hundreds, tens and ones, and see how they exchange.",
    icon: "blocks",
    color: "#6a3cf0",
    tone: "violet",
    objectives: [
      "Understand numbers up to 1,000",
      "Know the value of hundreds, tens and ones",
      "Find the place value of any digit",
      "Build and break apart numbers",
      "Compare and arrange numbers",
      "Spot number patterns",
    ],
    introduction:
      "Every number is built from hundreds, tens and ones — like building with blocks. A flat block is worth 100, a rod is worth 10, and a small cube is worth 1. Put them together and you can make any number. We start with the blocks you can see, then write what they mean as a number sentence.",
    simulationType: "base-ten-blocks",
  },
  {
    id: "addition-subtraction",
    subject: "maths",
    title: "Addition & Subtraction",
    description: "Add and take away within 1,000, with clear step-by-step regrouping.",
    icon: "plus-minus",
    color: "#3647d4",
    tone: "blue",
    objectives: [
      "Add numbers within 1,000",
      "Subtract numbers within 1,000",
      "Add with regrouping (carrying)",
      "Subtract with regrouping (borrowing)",
      "See how addition and subtraction are linked",
      "Solve simple word problems",
    ],
    introduction:
      "Adding means putting groups together to find the total. Subtracting means taking away to find what is left. Sometimes the ones add up to more than 9 — then we regroup, exchanging 10 ones for 1 ten. We watch it happen with blocks, then write it as a calculation.",
    simulationType: "addition-subtraction-machine",
  },
  {
    id: "multiplication-division",
    subject: "maths",
    title: "Multiplication & Division",
    description: "Discover multiplication as equal groups and division as fair sharing.",
    icon: "grid",
    color: "#c2740f",
    tone: "amber",
    objectives: [
      "Understand multiplication as repeated addition",
      "Create and count equal groups",
      "Learn basic multiplication facts",
      "Understand division as equal sharing",
      "Understand division as grouping",
      "Solve simple word problems",
    ],
    introduction:
      "Multiplication is a quick way to add the same number many times: 3 bags of 4 apples is 4 + 4 + 4 = 12, the same as 3 × 4 = 12. Division is the opposite — sharing equally. 12 apples shared among 3 friends gives 12 ÷ 3 = 4 each. We show the groups first, then write the number sentence.",
    simulationType: "multiplication-division",
  },
  {
    id: "shapes-geometry",
    subject: "maths",
    title: "Shapes & Geometry",
    description: "Explore 2D and 3D shapes, count sides and corners, and find hidden shapes.",
    icon: "shapes",
    color: "#0f766e",
    tone: "teal",
    objectives: [
      "Identify basic 2D shapes (circle, triangle, square, rectangle)",
      "Count sides and corners of shapes",
      "Recognise the five Primary 2 solid shapes",
      "Find shapes inside larger figures",
      "Continue patterns made from shapes",
      "Begin to notice symmetry",
    ],
    introduction:
      "Shapes are all around us — a door is a rectangle, a wheel is a circle, a dice is a cube. Each shape has its own features, like how many sides and corners it has. We look at real shapes, name them, count their parts, and spot them hiding inside bigger figures.",
    simulationType: "shapes-geometry",
  },
  {
    id: "patterns-logic",
    subject: "maths",
    title: "Patterns & Logic",
    description: "Crack number patterns, shape sequences and friendly logic puzzles.",
    icon: "puzzle",
    color: "#db2777",
    tone: "pink",
    objectives: [
      "Spot and continue number patterns",
      "Complete shape pattern sequences",
      "Solve logic puzzles with clues",
      "Find missing numbers in sequences",
      "Identify what does not belong",
      "Use reasoning to solve problems",
    ],
    introduction:
      "Patterns are everywhere — in numbers, in shapes, even in days of the week. When you see 2, 4, 6, 8… you can work out what comes next. We also solve friendly logic puzzles where you use clues like a detective. First we see the pattern, then we explain the rule.",
    simulationType: "patterns-logic",
  },
];

export const mathsQuestions: Question[] = [
  // PLACE VALUE (10)
  { id: "pv-q1", topicId: "place-value", type: "multiple-choice", question: "What is the value of the digit 4 in the number 243?", options: ["4", "40", "400", "24"], correctAnswer: "40", explanation: "The digit 4 is in the tens place, so its value is 4 tens = 40. The second digit from the right always tells us how many tens there are!", difficulty: "easy", hint: "Which column is the 4 sitting in — ones, tens or hundreds?" },
  { id: "pv-q2", topicId: "place-value", type: "multiple-choice", question: "Which number has 3 hundreds, 5 tens and 7 ones?", options: ["375", "357", "537", "753"], correctAnswer: "357", explanation: "3 hundreds = 300, 5 tens = 50, and 7 ones = 7. Put them together: 300 + 50 + 7 = 357!", difficulty: "easy", hint: "Write the hundreds digit first, then the tens, then the ones." },
  { id: "pv-q3", topicId: "place-value", type: "numeric", question: "How many tens are there in the number 482?", correctAnswer: "8", explanation: "In 482, the digit 8 is in the tens place. So there are 8 tens (which equals 80). The tens digit is the second digit from the right!", difficulty: "easy", hint: "Look at the middle digit." },
  { id: "pv-q4", topicId: "place-value", type: "multiple-choice", question: "Which number is the biggest: 198, 219, 189, or 291?", options: ["198", "219", "189", "291"], correctAnswer: "291", explanation: "Compare the hundreds first: 291 and 219 both have 2 hundreds, but 198 and 189 have only 1. Between 291 and 219, compare the tens: 9 tens > 1 ten. So 291 is biggest!", difficulty: "medium", hint: "Start by comparing the hundreds digit of each number." },
  { id: "pv-q5", topicId: "place-value", type: "numeric", question: "What number is 10 more than 356?", correctAnswer: "366", explanation: "Adding 10 means adding 1 more ten. 356 has 5 tens; 5 + 1 = 6 tens. So 356 + 10 = 366. Only the tens digit changes!", difficulty: "medium", hint: "Adding 10 changes just one digit. Which one?" },
  { id: "pv-q6", topicId: "place-value", type: "multiple-choice", question: "What is 500 + 30 + 8?", options: ["835", "538", "583", "308"], correctAnswer: "538", explanation: "500 is 5 hundreds, 30 is 3 tens, and 8 is 8 ones. Together they make 538!", difficulty: "easy", hint: "Each part fills a different place: hundreds, tens, ones." },
  { id: "pv-q7", topicId: "place-value", type: "fill-in-blank", question: "In the number 716, the digit 7 is in the ___ place.", options: ["ones", "tens", "hundreds"], correctAnswer: "hundreds", explanation: "The digit 7 is the leftmost digit in 716. In a 3-digit number that is the hundreds place. 7 hundreds = 700!", difficulty: "easy", hint: "The leftmost digit of a 3-digit number is the biggest place." },
  { id: "pv-q8", topicId: "place-value", type: "numeric", question: "What number is 100 less than 450?", correctAnswer: "350", explanation: "Taking away 100 means removing 1 hundred. 450 has 4 hundreds; 4 − 1 = 3 hundreds. So 450 − 100 = 350!", difficulty: "medium", hint: "Removing 100 changes only the hundreds digit." },
  { id: "pv-q9", topicId: "place-value", type: "multiple-choice", question: "What comes next in this pattern? 220, 230, 240, ___", options: ["241", "245", "250", "300"], correctAnswer: "250", explanation: "The pattern goes up by 10 each time: 220, 230, 240, 250. We are counting by tens!", difficulty: "medium", hint: "How much is added from one number to the next?" },
  { id: "pv-q10", topicId: "place-value", type: "multiple-choice", question: "Amy has 4 hundred-blocks, 12 ten-blocks and 3 one-blocks. What number did she make?", options: ["4123", "523", "415", "4153"], correctAnswer: "523", explanation: "4 hundreds = 400. But 12 tens = 120, and 10 of those tens make another hundred! So 400 + 120 + 3 = 523. When we have 10 or more in a place, we regroup!", difficulty: "challenging", hint: "12 tens is more than 10 tens — some of them become a hundred." },

  // ADDITION & SUBTRACTION (10)
  { id: "as-q1", topicId: "addition-subtraction", type: "numeric", question: "What is 34 + 25?", correctAnswer: "59", explanation: "Add the ones: 4 + 5 = 9. Add the tens: 3 + 2 = 5. Put them together: 59! No regrouping needed because 4 + 5 is less than 10.", difficulty: "easy", hint: "Add the ones first, then the tens." },
  { id: "as-q2", topicId: "addition-subtraction", type: "numeric", question: "What is 47 + 36?", correctAnswer: "83", explanation: "Ones: 7 + 6 = 13 — more than 9, so regroup! Keep 3 ones, carry 1 ten. Tens: 4 + 3 + 1 = 8. The answer is 83!", difficulty: "medium", hint: "7 + 6 is more than 10. What do you carry?" },
  { id: "as-q3", topicId: "addition-subtraction", type: "numeric", question: "What is 78 - 35?", correctAnswer: "43", explanation: "Subtract the ones: 8 − 5 = 3. Subtract the tens: 7 − 3 = 4. The answer is 43! No borrowing needed.", difficulty: "easy", hint: "Take away the ones first, then the tens." },
  { id: "as-q4", topicId: "addition-subtraction", type: "numeric", question: "What is 63 - 28?", correctAnswer: "35", explanation: "Ones: 3 − 8 can't be done, so regroup. Borrow 1 ten: 13 − 8 = 5 ones. Tens: 5 − 2 = 3. The answer is 35!", difficulty: "medium", hint: "3 is smaller than 8 — you'll need to borrow a ten." },
  { id: "as-q5", topicId: "addition-subtraction", type: "multiple-choice", question: "Sam had 56 stickers. He gave 19 to a friend. How many does Sam have left?", options: ["37", "47", "35", "75"], correctAnswer: "37", explanation: "56 − 19. Ones: 6 − 9 needs regrouping — borrow 1 ten: 16 − 9 = 7. Tens: 4 − 1 = 3. Sam has 37 left!", difficulty: "medium", hint: "'Gave away' means subtract: 56 − 19." },
  { id: "as-q6", topicId: "addition-subtraction", type: "numeric", question: "What is 245 + 132?", correctAnswer: "377", explanation: "Ones: 5 + 2 = 7. Tens: 4 + 3 = 7. Hundreds: 2 + 1 = 3. The answer is 377!", difficulty: "easy", hint: "Add each column: ones, tens, then hundreds." },
  { id: "as-q7", topicId: "addition-subtraction", type: "numeric", question: "What is 358 + 167?", correctAnswer: "525", explanation: "Ones: 8 + 7 = 15 — keep 5, carry 1. Tens: 5 + 6 + 1 = 12 — keep 2, carry 1. Hundreds: 3 + 1 + 1 = 5. The answer is 525!", difficulty: "challenging", hint: "You'll carry twice — watch the ones and the tens." },
  { id: "as-q8", topicId: "addition-subtraction", type: "multiple-choice", question: "A baker made 85 muffins in the morning and 47 in the afternoon. How many in total?", options: ["122", "132", "42", "128"], correctAnswer: "132", explanation: "85 + 47. Ones: 5 + 7 = 12 — keep 2, carry 1. Tens: 8 + 4 + 1 = 13 tens = 130. Total: 132 muffins!", difficulty: "medium", hint: "'In total' means add the two amounts." },
  { id: "as-q9", topicId: "addition-subtraction", type: "numeric", question: "What is 500 - 236?", correctAnswer: "264", explanation: "Ones: 0 − 6 needs borrowing, but tens is 0 too — borrow from hundreds first. After regrouping: 10 − 6 = 4, 9 − 3 = 6, 4 − 2 = 2. Answer: 264!", difficulty: "challenging", hint: "Both the ones and tens are 0 — borrow from the hundreds first." },
  { id: "as-q10", topicId: "addition-subtraction", type: "fill-in-blank", question: "If 45 + ___ = 72, what is the missing number?", options: ["27", "37", "17", "47"], correctAnswer: "27", explanation: "To find the missing number, subtract: 72 − 45 = 27. Check: 45 + 27 = 72. Addition and subtraction are opposites!", difficulty: "medium", hint: "What do you add to 45 to reach 72? Subtract to find out." },

  // MULTIPLICATION & DIVISION (10)
  { id: "md-q1", topicId: "multiplication-division", type: "numeric", question: "There are 3 groups with 4 stars in each group. How many stars in total?", correctAnswer: "12", explanation: "3 groups of 4 means 4 + 4 + 4 = 12, the same as 3 × 4 = 12. Multiplication adds equal groups quickly!", difficulty: "easy", hint: "Add 4 three times, or count 3 groups of 4." },
  { id: "md-q2", topicId: "multiplication-division", type: "multiple-choice", question: "Which number sentence matches: 5 + 5 + 5 = 15?", options: ["5 × 5 = 15", "3 × 5 = 15", "5 × 1 = 15", "15 × 3 = 15"], correctAnswer: "3 × 5 = 15", explanation: "We added 5 three times — that's 3 groups of 5, written as 3 × 5 = 15!", difficulty: "easy", hint: "How many times was 5 added?" },
  { id: "md-q3", topicId: "multiplication-division", type: "numeric", question: "What is 4 × 5?", correctAnswer: "20", explanation: "4 × 5 means 4 groups of 5: 5 + 5 + 5 + 5 = 20.", difficulty: "easy", hint: "Count in fives, four times." },
  { id: "md-q4", topicId: "multiplication-division", type: "numeric", question: "12 sweets are shared equally among 3 children. How many does each child get?", correctAnswer: "4", explanation: "12 ÷ 3 = 4. Each child gets 4 sweets. Check: 3 × 4 = 12. Division is sharing equally!", difficulty: "easy", hint: "Share 12 into 3 equal groups." },
  { id: "md-q5", topicId: "multiplication-division", type: "multiple-choice", question: "15 pencils are put into groups of 5. How many groups are there?", options: ["2", "3", "5", "10"], correctAnswer: "3", explanation: "15 ÷ 5 = 3. There are 3 groups of 5. This is division as grouping — how many groups fit?", difficulty: "easy", hint: "How many fives make 15?" },
  { id: "md-q6", topicId: "multiplication-division", type: "numeric", question: "What is 2 × 8?", correctAnswer: "16", explanation: "2 × 8 means 2 groups of 8: 8 + 8 = 16.", difficulty: "easy", hint: "Double 8." },
  { id: "md-q7", topicId: "multiplication-division", type: "multiple-choice", question: "A farmer has 5 rows of apple trees with 3 trees in each row. How many trees?", options: ["8", "15", "12", "53"], correctAnswer: "15", explanation: "5 rows of 3 is 5 × 3 = 15 trees, the same as 3 + 3 + 3 + 3 + 3 = 15!", difficulty: "medium", hint: "5 groups of 3." },
  { id: "md-q8", topicId: "multiplication-division", type: "numeric", question: "20 children form groups of 4. How many groups will there be?", correctAnswer: "5", explanation: "20 ÷ 4 = 5 groups. Check: 5 × 4 = 20.", difficulty: "medium", hint: "How many fours make 20?" },
  { id: "md-q9", topicId: "multiplication-division", type: "multiple-choice", question: "Which of these shows 2 × 6?", options: ["2 groups of 6 objects", "6 groups of 6 objects", "2 groups of 2 objects", "1 group of 8 objects"], correctAnswer: "2 groups of 6 objects", explanation: "2 × 6 means 2 groups with 6 in each group — 12 objects in total!", difficulty: "medium", hint: "The first number is how many groups; the second is how many in each." },
  { id: "md-q10", topicId: "multiplication-division", type: "numeric", question: "Mia has 24 stickers. She shares them equally among 4 friends. How many does each friend get?", correctAnswer: "6", explanation: "24 ÷ 4 = 6. Each friend gets 6 stickers. Check: 4 × 6 = 24.", difficulty: "medium", hint: "Share 24 into 4 equal groups." },

  // SHAPES & GEOMETRY (10)
  { id: "sg-q1", topicId: "shapes-geometry", type: "multiple-choice", question: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], correctAnswer: "3", explanation: "A triangle always has exactly 3 sides — 'tri' means three! It also has 3 corners.", difficulty: "easy", hint: "The name starts with 'tri'." },
  { id: "sg-q2", topicId: "shapes-geometry", type: "multiple-choice", question: "Which shape has 4 equal sides and 4 right angles?", options: ["Rectangle", "Triangle", "Square", "Circle"], correctAnswer: "Square", explanation: "A square has 4 equal sides and 4 right-angle corners. A rectangle has right angles too, but its sides are not all equal!", difficulty: "easy", hint: "All four sides are the same length." },
  { id: "sg-q3", topicId: "shapes-geometry", type: "numeric", question: "How many corners does a rectangle have?", correctAnswer: "4", explanation: "A rectangle has 4 corners (vertices). Each corner is a right angle, shaped like the letter L!", difficulty: "easy", hint: "Count the points where two sides meet." },
  { id: "sg-q4", topicId: "shapes-geometry", type: "multiple-choice", question: "Which shape has no sides and no corners?", options: ["Square", "Triangle", "Pentagon", "Circle"], correctAnswer: "Circle", explanation: "A circle is perfectly round — no straight sides and no corners. It's the only common shape with zero sides!", difficulty: "easy", hint: "Which shape is perfectly round?" },
  { id: "sg-q5", topicId: "shapes-geometry", type: "multiple-choice", question: "A stop sign is shaped like which polygon?", options: ["Hexagon (6 sides)", "Pentagon (5 sides)", "Octagon (8 sides)", "Square (4 sides)"], correctAnswer: "Octagon (8 sides)", explanation: "A stop sign is an octagon — 8 sides. 'Octo' means eight, like an octopus's 8 arms!", difficulty: "medium", hint: "'Octo' means eight." },
  { id: "sg-q6", topicId: "shapes-geometry", type: "numeric", question: "How many sides does a hexagon have?", correctAnswer: "6", explanation: "A hexagon has 6 sides. 'Hex' means six — honeycomb cells are hexagons!", difficulty: "medium", hint: "'Hex' means six." },
  { id: "sg-q7", topicId: "shapes-geometry", type: "multiple-choice", question: "Which solid shape looks like a ball?", options: ["Cube", "Cone", "Sphere", "Cylinder"], correctAnswer: "Sphere", explanation: "A sphere is perfectly round like a ball — no flat faces, no edges, no corners.", difficulty: "easy", hint: "Think of a football or a marble." },
  { id: "sg-q8", topicId: "shapes-geometry", type: "multiple-choice", question: "If you draw a line across the middle of a square, you get two:", options: ["Triangles", "Circles", "Rectangles", "Pentagons"], correctAnswer: "Rectangles", explanation: "Cutting a square in half with a straight line gives two rectangles. Cutting corner to corner would give two triangles!", difficulty: "medium", hint: "A straight cut across the middle, not corner to corner." },
  { id: "sg-q9", topicId: "shapes-geometry", type: "multiple-choice", question: "A big triangle is divided into 4 small triangles. How many triangles can you see altogether?", options: ["4", "5", "6", "8"], correctAnswer: "5", explanation: "4 small triangles plus the 1 big triangle that holds them all = 5. Shapes can hide inside other shapes!", difficulty: "challenging", hint: "Don't forget the big triangle made of all the small ones." },
  { id: "sg-q10", topicId: "shapes-geometry", type: "multiple-choice", question: "Which shape has 5 sides?", options: ["Hexagon", "Square", "Pentagon", "Octagon"], correctAnswer: "Pentagon", explanation: "A pentagon has 5 sides. 'Penta' means five!", difficulty: "medium", hint: "'Penta' means five." },

  // PATTERNS & LOGIC (10)
  { id: "pl-q1", topicId: "patterns-logic", type: "multiple-choice", question: "What comes next? 2, 4, 6, 8, ___", options: ["9", "10", "12", "14"], correctAnswer: "10", explanation: "The pattern adds 2 each time: 2, 4, 6, 8, 10. We are counting by twos!", difficulty: "easy", hint: "How much is added each step?" },
  { id: "pl-q2", topicId: "patterns-logic", type: "numeric", question: "What comes next? 5, 10, 15, 20, ___", correctAnswer: "25", explanation: "The pattern adds 5 each time: 5, 10, 15, 20, 25. Counting by fives!", difficulty: "easy", hint: "Count up in fives." },
  { id: "pl-q3", topicId: "patterns-logic", type: "multiple-choice", question: "Which number does NOT belong? 2, 4, 6, 9, 10", options: ["2", "6", "9", "10"], correctAnswer: "9", explanation: "All the others are even, but 9 is odd. It doesn't belong in a list of even numbers!", difficulty: "medium", hint: "Which one is odd?" },
  { id: "pl-q4", topicId: "patterns-logic", type: "multiple-choice", question: "What comes next? 1, 2, 4, 7, 11, ___", options: ["14", "15", "16", "17"], correctAnswer: "16", explanation: "The amount added grows each time: +1, +2, +3, +4, +5. After 11, add 5 to get 16!", difficulty: "challenging", hint: "The jump gets bigger each time — look at how much is added." },
  { id: "pl-q5", topicId: "patterns-logic", type: "multiple-choice", question: "Tom is taller than Ali. Ali is taller than Sam. Who is the shortest?", options: ["Tom", "Ali", "Sam", "They are all the same"], correctAnswer: "Sam", explanation: "Tom > Ali > Sam. Sam is shorter than Ali, who is shorter than Tom, so Sam is the shortest!", difficulty: "medium", hint: "Put them in order from tallest to shortest." },
  { id: "pl-q6", topicId: "patterns-logic", type: "multiple-choice", question: "What comes next? 100, 90, 80, 70, ___", options: ["50", "60", "65", "75"], correctAnswer: "60", explanation: "The pattern subtracts 10 each time: 100, 90, 80, 70, 60. Counting back by tens!", difficulty: "easy", hint: "The numbers are going down — by how much?" },
  { id: "pl-q7", topicId: "patterns-logic", type: "multiple-choice", question: "Monday, Wednesday, Friday, ___. Which day comes next in the pattern?", options: ["Saturday", "Sunday", "Tuesday", "Thursday"], correctAnswer: "Sunday", explanation: "The pattern skips a day each time: Mon (skip Tue), Wed (skip Thu), Fri (skip Sat), Sunday!", difficulty: "medium", hint: "A day is skipped each time." },
  { id: "pl-q8", topicId: "patterns-logic", type: "numeric", question: "If the pattern is 3, 6, 9, 12, what is the next number?", correctAnswer: "15", explanation: "The pattern adds 3 each time: 3, 6, 9, 12, 15 — the 3 times table!", difficulty: "easy", hint: "Count up in threes." },
  { id: "pl-q9", topicId: "patterns-logic", type: "multiple-choice", question: "I have 4 legs, a flat top, and people sit at me to eat. What am I?", options: ["Chair", "Table", "Bed", "Cupboard"], correctAnswer: "Table", explanation: "A table has 4 legs, a flat top, and people eat at it. Use the clues to find the answer!", difficulty: "easy", hint: "You eat your meals at it." },
  { id: "pl-q10", topicId: "patterns-logic", type: "multiple-choice", question: "Look at the pattern: 28, 26, 24, 22, 19, 18, 16. Which number does NOT belong?", options: ["26", "22", "19", "16"], correctAnswer: "19", explanation: "The pattern subtracts 2 each time: 28, 26, 24, 22, 20, 18, 16. It should be 20, not 19!", difficulty: "challenging", hint: "The numbers go down by 2 — which one breaks the rule?" },
];

// -----------------------------------------------------------------
// Merge maths + english subjects into a single learner-facing list.
// -----------------------------------------------------------------
import { englishTopics, englishQuestions } from "./english";

export const topics: Topic[] = [...mathsTopics, ...englishTopics];
export const questions: Question[] = [...mathsQuestions, ...englishQuestions];

/** Topics for a single subject (dashboard grouping). */
export const topicsBySubject = (s: Subject): Topic[] => topics.filter((t) => t.subject === s);
