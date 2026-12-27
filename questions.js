const QUESTION_BANK = [
  // Web Development
  {
    category: "Web Development",
    difficulty: "easy",
    question: "Which HTML element is used to define the largest heading?",
    options: ["<h6>", "<heading>", "<h1>", "<head>"],
    answer: 2,
    explanation: "<h1> defines the most important (largest) heading in HTML, while <h6> is the smallest."
  },
  {
    category: "Web Development",
    difficulty: "easy",
    question: "Which CSS property controls the space inside an element's border?",
    options: ["margin", "padding", "gap", "spacing"],
    answer: 1,
    explanation: "Padding creates space inside an element's border, whereas margin creates space outside it."
  },
  {
    category: "Web Development",
    difficulty: "medium",
    question: "What does `Array.prototype.map()` return in JavaScript?",
    options: [
      "The original array modified in place",
      "A new array with the results of calling a function on every element",
      "A single accumulated value",
      "A boolean indicating if all elements pass a test"
    ],
    answer: 1,
    explanation: "map() creates and returns a new array populated with the results of calling the provided function on every element."
  },
  {
    category: "Web Development",
    difficulty: "medium",
    question: "Which HTTP status code indicates that a resource was successfully created?",
    options: ["200 OK", "201 Created", "204 No Content", "301 Moved Permanently"],
    answer: 1,
    explanation: "201 Created indicates that the request has succeeded and led to the creation of a resource."
  },
  {
    category: "Web Development",
    difficulty: "hard",
    question: "In CSS Grid, what does `minmax(200px, 1fr)` do?",
    options: [
      "Fixes the track width to exactly 200px",
      "Sets a minimum width of 200px and a maximum of 1 fraction of available space",
      "Limits the grid to 200px total width",
      "Centers the grid item within 1fr"
    ],
    answer: 1,
    explanation: "minmax(min, max) defines a size range greater than or equal to min and less than or equal to max."
  },

  // Science & Tech
  {
    category: "Science & Tech",
    difficulty: "easy",
    question: "What is the chemical symbol for Gold?",
    options: ["Gd", "Go", "Ag", "Au"],
    answer: 3,
    explanation: "Au comes from the Latin word for gold, 'aurum'."
  },
  {
    category: "Science & Tech",
    difficulty: "easy",
    question: "Which planet in our solar system is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1,
    explanation: "Mars appears reddish due to iron oxide (rust) on its surface."
  },
  {
    category: "Science & Tech",
    difficulty: "medium",
    question: "What is the approximate speed of light in a vacuum?",
    options: ["300,000 km/s", "150,000 km/s", "30,000 km/s", "1,000,000 km/s"],
    answer: 0,
    explanation: "Light travels at approximately 299,792 kilometers per second (about 300,000 km/s) in a vacuum."
  },
  {
    category: "Science & Tech",
    difficulty: "medium",
    question: "Which data structure operates on a Last-In, First-Out (LIFO) principle?",
    options: ["Queue", "Stack", "Linked List", "Hash Table"],
    answer: 1,
    explanation: "A Stack follows LIFO: the last element pushed onto the stack is the first one popped off."
  },
  {
    category: "Science & Tech",
    difficulty: "hard",
    question: "What is the powerhouse organelle responsible for producing ATP in eukaryotic cells?",
    options: ["Ribosome", "Golgi apparatus", "Mitochondrion", "Lysosome"],
    answer: 2,
    explanation: "Mitochondria generate most of the cell's supply of adenosine triphosphate (ATP)."
  },

  // General Knowledge
  {
    category: "General Knowledge",
    difficulty: "easy",
    question: "How many continents are there on Earth?",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "The 7 continents are Asia, Africa, North America, South America, Antarctica, Europe, and Australia."
  },
  {
    category: "General Knowledge",
    difficulty: "easy",
    question: "Which instrument has 88 keys?",
    options: ["Accordion", "Harpsichord", "Piano", "Organ"],
    answer: 2,
    explanation: "A standard modern piano has 88 keys: 52 white keys and 36 black keys."
  },
  {
    category: "General Knowledge",
    difficulty: "medium",
    question: "Who painted 'The Starry Night'?",
    options: ["Claude Monet", "Pablo Picasso", "Vincent van Gogh", "Salvador Dalí"],
    answer: 2,
    explanation: "Vincent van Gogh painted 'The Starry Night' in June 1889."
  },
  {
    category: "General Knowledge",
    difficulty: "hard",
    question: "Which language has the most native speakers worldwide?",
    options: ["English", "Spanish", "Hindi", "Mandarin Chinese"],
    answer: 3,
    explanation: "Mandarin Chinese has the largest number of native speakers in the world."
  },

  // History & Geography
  {
    category: "History & Geography",
    difficulty: "easy",
    question: "Which is the longest river in South America?",
    options: ["Nile", "Amazon", "Orinoco", "Paraná"],
    answer: 1,
    explanation: "The Amazon River is the longest river in South America and the largest by water discharge."
  },
  {
    category: "History & Geography",
    difficulty: "medium",
    question: "In which year did the Apollo 11 mission first land humans on the Moon?",
    options: ["1965", "1969", "1971", "1973"],
    answer: 1,
    explanation: "Apollo 11 landed on the Moon on July 20, 1969."
  },
  {
    category: "History & Geography",
    difficulty: "medium",
    question: "What is the capital city of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
    answer: 2,
    explanation: "Canberra was selected as Australia's capital in 1908 as a compromise between Sydney and Melbourne."
  },
  {
    category: "History & Geography",
    difficulty: "hard",
    question: "Which ancient civilization built the city of Machu Picchu?",
    options: ["Maya", "Aztec", "Inca", "Olmec"],
    answer: 2,
    explanation: "Machu Picchu was built by the Inca Empire in the 15th century."
  }
];
