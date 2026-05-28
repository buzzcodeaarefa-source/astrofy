const quizData = {
  movies: {
    title: "Movies",
    emoji: "🎬",
    description: "Test your knowledge of cinematic blockbusters, sci-fi masterpieces, and movie history.",
    questions: [
      {
        id: "m1",
        question: "Which director helmed the 2014 space epic 'Interstellar'?",
        options: ["Christopher Nolan", "Steven Spielberg", "Ridley Scott", "James Cameron"],
        answer: "Christopher Nolan"
      },
      {
        id: "m2",
        question: "What is the highest-grossing film of all time (unadjusted for inflation)?",
        options: ["Titanic", "Avatar", "Avengers: Endgame", "Star Wars: The Force Awakens"],
        answer: "Avatar"
      },
      {
        id: "m3",
        question: "In 'The Matrix', what color pill does Neo take to wake up in the real world?",
        options: ["Blue", "Red", "Green", "Yellow"],
        answer: "Red"
      },
      {
        id: "m4",
        question: "Which movie won the first-ever Academy Award for Best Animated Feature in 2002?",
        options: ["Toy Story 2", "Monsters, Inc.", "Shrek", "Finding Nemo"],
        answer: "Shrek"
      },
      {
        id: "m5",
        question: "What is the name of the fictional African nation in 'Black Panther'?",
        options: ["Wakanda", "Zamunda", "Elbonia", "Genovia"],
        answer: "Wakanda"
      },
      {
        id: "m6",
        question: "Which actor played Wolverine in the X-Men film series?",
        options: ["Hugh Jackman", "Christian Bale", "Robert Downey Jr.", "Chris Evans"],
        answer: "Hugh Jackman"
      },
      {
        id: "m7",
        question: "What was the first feature-length animated movie released by Disney in 1937?",
        options: ["Pinocchio", "Cinderella", "Dumbo", "Snow White and the Seven Dwarfs"],
        answer: "Snow White and the Seven Dwarfs"
      },
      {
        id: "m8",
        question: "In 'Inception', what object is Cobb's totem that he spins to check if he is in a dream?",
        options: ["A die", "A chess piece", "A spinning top", "A coin"],
        answer: "A spinning top"
      },
      {
        id: "m9",
        question: "Which movie features the song 'My Heart Will Go On' by Celine Dion?",
        options: ["Titanic", "The Bodyguard", "A Star Is Born", "Romeo + Juliet"],
        answer: "Titanic"
      },
      {
        id: "m10",
        question: "Which film series features a park full of cloned dinosaurs?",
        options: ["King Kong", "Jurassic Park", "Godzilla", "Planet of the Apes"],
        answer: "Jurassic Park"
      }
    ]
  },
  general: {
    title: "General Knowledge",
    emoji: "🌍",
    description: "Challenge your mind with geography, history, world culture, and trivia science.",
    questions: [
      {
        id: "g1",
        question: "What is the capital city of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        answer: "Canberra"
      },
      {
        id: "g2",
        question: "Which is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Southern Ocean", "Pacific Ocean"],
        answer: "Pacific Ocean"
      },
      {
        id: "g3",
        question: "In which year did the Apollo 11 mission successfully land the first humans on the Moon?",
        options: ["1965", "1969", "1972", "1975"],
        answer: "1969"
      },
      {
        id: "g4",
        question: "Which country is home to the Kangaroo?",
        options: ["New Zealand", "South Africa", "Australia", "Austria"],
        answer: "Australia"
      },
      {
        id: "g5",
        question: "What is the chemical symbol for Gold on the periodic table?",
        options: ["Gd", "Ag", "Fe", "Au"],
        answer: "Au"
      },
      {
        id: "g6",
        question: "How many continents are there on Earth?",
        options: ["5", "6", "7", "8"],
        answer: "7"
      },
      {
        id: "g7",
        question: "Which famous playwright wrote 'Romeo and Juliet' and 'Hamlet'?",
        options: ["William Shakespeare", "Charles Dickens", "Mark Twain", "Leo Tolstoy"],
        answer: "William Shakespeare"
      },
      {
        id: "g8",
        question: "What is the tallest mountain above sea level in the world?",
        options: ["Mount K2", "Mount Kilimanjaro", "Mount Everest", "Mont Blanc"],
        answer: "Mount Everest"
      },
      {
        id: "g9",
        question: "Which is the smallest country in the world by land area?",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        answer: "Vatican City"
      },
      {
        id: "g10",
        question: "How many bones are there in an adult human body?",
        options: ["186", "206", "216", "256"],
        answer: "206"
      }
    ]
  },
  sports: {
    title: "Sports",
    emoji: "⚽",
    description: "Put your sports trivia to the test: football, basketball, tennis, and global events.",
    questions: [
      {
        id: "s1",
        question: "Which country has won the most FIFA World Cup titles?",
        options: ["Germany", "Italy", "Brazil", "Argentina"],
        answer: "Brazil"
      },
      {
        id: "s2",
        question: "How many players are on the court for a single team in a basketball game?",
        options: ["5", "6", "7", "11"],
        answer: "5"
      },
      {
        id: "s3",
        question: "In tennis, what is the term used to describe a score of zero?",
        options: ["Nil", "Zero", "Love", "Blank"],
        answer: "Love"
      },
      {
        id: "s4",
        question: "Who holds the world record for the 100-meter dash with a time of 9.58 seconds?",
        options: ["Carl Lewis", "Tyson Gay", "Yohan Blake", "Usain Bolt"],
        answer: "Usain Bolt"
      },
      {
        id: "s5",
        question: "Which city hosted the Summer Olympic Games in 2024?",
        options: ["Tokyo", "London", "Paris", "Los Angeles"],
        answer: "Paris"
      },
      {
        id: "s6",
        question: "In what sport would you perform a slam dunk?",
        options: ["Volleyball", "Basketball", "Handball", "Water Polo"],
        answer: "Basketball"
      },
      {
        id: "s7",
        question: "Which driver has won the joint-most Formula One World Championships (7 titles)?",
        options: ["Sebastian Vettel", "Lewis Hamilton", "Max Verstappen", "Fernando Alonso"],
        answer: "Lewis Hamilton"
      },
      {
        id: "s8",
        question: "What is the maximum score possible in a single turn of bowling (striking all frames)?",
        options: ["100", "200", "300", "400"],
        answer: "300"
      },
      {
        id: "s9",
        question: "How long is a standard marathon race in miles?",
        options: ["13.1 miles", "26.2 miles", "31.0 miles", "42.0 miles"],
        answer: "26.2 miles"
      },
      {
        id: "s10",
        question: "Which sport is played on the largest outdoor field?",
        options: ["Soccer", "Polo", "Baseball", "Cricket"],
        answer: "Polo"
      }
    ]
  },
  science: {
    title: "Science & Tech",
    emoji: "🚀",
    description: "Explore the mysteries of the universe, physics, astronomy, and modern technology.",
    questions: [
      {
        id: "t1",
        question: "What is the closest planet to the Sun in our Solar System?",
        options: ["Venus", "Earth", "Mars", "Mercury"],
        answer: "Mercury"
      },
      {
        id: "t2",
        question: "Who is widely credited as the co-founder of Microsoft alongside Paul Allen?",
        options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Jeff Bezos"],
        answer: "Bill Gates"
      },
      {
        id: "t3",
        question: "What gas do plants absorb from the atmosphere during photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        answer: "Carbon Dioxide"
      },
      {
        id: "t4",
        question: "What does 'HTTP' stand for in web addresses?",
        options: ["HyperText Transfer Protocol", "HighTransfer Tech Protocol", "HyperText Terminal Program", "Home Text Transmission Path"],
        answer: "HyperText Transfer Protocol"
      },
      {
        id: "t5",
        question: "What is the speed of light in a vacuum (approximate)?",
        options: ["300,000 km/s", "150,000 km/s", "1,000,000 km/s", "3,000 km/s"],
        answer: "300,000 km/s"
      },
      {
        id: "t6",
        question: "Which subatomic particle carries a negative electrical charge?",
        options: ["Proton", "Neutron", "Electron", "Quark"],
        answer: "Electron"
      },
      {
        id: "t7",
        question: "Which company developed the Android operating system before Google acquired it?",
        options: ["Apple", "Nokia", "Android Inc.", "Motorola"],
        answer: "Android Inc."
      },
      {
        id: "t8",
        question: "What is the primary gas that makes up the Earth's atmosphere (approx 78%)?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
        answer: "Nitrogen"
      },
      {
        id: "t9",
        question: "What does CPU stand for in computer hardware?",
        options: ["Central Processing Unit", "Computer Personal Utility", "Core Processing Unit", "Central Power Unit"],
        answer: "Central Processing Unit"
      },
      {
        id: "t10",
        question: "Which planet is known as the 'Red Planet' due to iron oxide on its surface?",
        options: ["Jupiter", "Saturn", "Mars", "Neptune"],
        answer: "Mars"
      }
    ]
  },
  character: {
    title: "Guess the Character",
    emoji: "🎭",
    description: "Identify the iconic pop culture or historical character based on quotes and clues.",
    questions: [
      {
        id: "c1",
        question: "\"With great power comes great responsibility.\" Guess the character from this famous line:",
        options: ["Iron Man", "Batman", "Spider-Man", "Superman"],
        answer: "Spider-Man"
      },
      {
        id: "c2",
        question: "\"I am Iron Man.\" Who says this at the climax of the 2008 blockbuster?",
        options: ["Bruce Banner", "Steve Rogers", "Tony Stark", "Thor"],
        answer: "Tony Stark"
      },
      {
        id: "c3",
        question: "\"Why so serious?\" Which iconic villain asks this before telling a story about his scars?",
        options: ["The Joker", "Lex Luthor", "Loki", "Bane"],
        answer: "The Joker"
      },
      {
        id: "c4",
        question: "\"To infinity and beyond!\" Which space ranger toy says this catchphrase?",
        options: ["Woody", "Buzz Lightyear", "Rex", "Slinky Dog"],
        answer: "Buzz Lightyear"
      },
      {
        id: "c5",
        question: "Which detective lives at 221B Baker Street and is known for his brilliant deductive reasoning?",
        options: ["Sherlock Holmes", "Hercule Poirot", "Inspector Clouseau", "Batman"],
        answer: "Sherlock Holmes"
      },
      {
        id: "c6",
        question: "\"You shall not pass!\" Which wizard shouts this while battling a Balrog on a bridge?",
        options: ["Dumbledore", "Gandalf", "Voldemort", "Merlin"],
        answer: "Gandalf"
      },
      {
        id: "c7",
        question: "\"I'll be back.\" Which cyborg assassin says this classic line in a police station?",
        options: ["RoboCop", "The Terminator", "Neo", "Darth Vader"],
        answer: "The Terminator"
      },
      {
        id: "c8",
        question: "Who is the Boy Who Lived, characterized by a lightning bolt scar on his forehead?",
        options: ["Percy Jackson", "Harry Potter", "Frodo Baggins", "Luke Skywalker"],
        answer: "Harry Potter"
      },
      {
        id: "c9",
        question: "\"May the Force be with you.\" Which iconic dark lord did NOT say this, but is famous for \"I am your father\"?",
        options: ["Luke Skywalker", "Darth Vader", "Yoda", "Obi-Wan Kenobi"],
        answer: "Darth Vader"
      },
      {
        id: "c10",
        question: "Which character is known for wearing a green tunic, carrying the Master Sword, and saving Princess Zelda?",
        options: ["Link", "Mario", "Luigi", "Donkey Kong"],
        answer: "Link"
      }
    ]
  },
  capitals: {
    title: "World Capitals",
    emoji: "🏛️",
    description: "Test your geography! Guess the capital cities of countries from around the world.",
    questions: [
      {
        id: "cap1",
        question: "What is the capital city of Japan?",
        options: ["Osaka", "Tokyo", "Kyoto", "Hiroshima"],
        answer: "Tokyo"
      },
      {
        id: "cap2",
        question: "What is the capital city of Australia?",
        options: ["Sydney", "Melbourne", "Brisbane", "Canberra"],
        answer: "Canberra"
      },
      {
        id: "cap3",
        question: "What is the capital city of Canada?",
        options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
        answer: "Ottawa"
      },
      {
        id: "cap4",
        question: "What is the capital city of Brazil?",
        options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
        answer: "Brasília"
      },
      {
        id: "cap5",
        question: "What is the capital city of South Africa?",
        options: ["Cape Town", "Johannesburg", "Durban", "Pretoria"],
        answer: "Pretoria"
      },
      {
        id: "cap6",
        question: "What is the capital city of Pakistan?",
        options: ["Karachi", "Lahore", "Islamabad", "Peshawar"],
        answer: "Islamabad"
      },
      {
        id: "cap7",
        question: "What is the capital city of Argentina?",
        options: ["Buenos Aires", "Córdoba", "Rosario", "Mendoza"],
        answer: "Buenos Aires"
      },
      {
        id: "cap8",
        question: "What is the capital city of Egypt?",
        options: ["Alexandria", "Luxor", "Giza", "Cairo"],
        answer: "Cairo"
      },
      {
        id: "cap9",
        question: "What is the capital city of Turkey?",
        options: ["Istanbul", "Ankara", "Izmir", "Bursa"],
        answer: "Ankara"
      },
      {
        id: "cap10",
        question: "What is the capital city of New Zealand?",
        options: ["Auckland", "Christchurch", "Wellington", "Dunedin"],
        answer: "Wellington"
      }
    ]
  }
};

// Export for ES modules or attach to window for easy loading in simple HTML script
if (typeof module !== 'undefined' && module.exports) {
  module.exports = quizData;
} else {
  window.quizData = quizData;
}
