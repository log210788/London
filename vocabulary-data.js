const LONDON_VOCAB_DATA = {
  studentName: "Student",
  activeWeek: 2,

  // 8-Week Course Roadmap
  eightWeekSyllabus: [
    {
      week: 1,
      title: "Hypothetical Choices ('Would You Rather...?')",
      ptTitle: "Escolhas Hipotéticas e Justificações 🇵🇹",
      focus: "Expressing preferences, weighing pros & cons, hesitating naturally.",
      grammar: "Second Conditionals (If + past -> would)",
      status: "Completed / Practice Available",
      isActive: false,
      link: "#"
    },
    {
      week: 2,
      title: "The Art of Storytelling & Personal Anecdotes",
      ptTitle: "Histórias e Histórias Pessoais 🇵🇹",
      focus: "Sharing personal anecdotes, narrative hooks, building tension, dramatic pauses.",
      grammar: "Narrative Tenses (Past Simple, Past Continuous, Past Perfect) & Connectors",
      status: "Active Week 🌟",
      isActive: true,
      link: "#"
    },
    {
      week: 3,
      title: "Travel, Luxury Hotels & Airport Scenarios",
      ptTitle: "Viagens, Hotéis de Luxo e Aeroportos 🇵🇹",
      focus: "Airport scenarios, handling delays, asking for room upgrades politely, hotel complaints.",
      grammar: "Indirect / Polite Questions (I was wondering if..., Could you tell me whether...)",
      status: "Active Week 🌟",
      isActive: true,
      link: "#"
    },
    {
      week: 4,
      title: "Gastronomy, Traditional British Food & Social Dining",
      ptTitle: "Gastronomia, Comida Tradicional Britânica e Palavras Descritivas 🇵🇹",
      focus: "Ordering in traditional British pubs & restaurants, sensory describing words (textures, flavors, aromas), British pub etiquette, English culinary classics.",
      grammar: "Sensory & Expressive Describing Words (crisp, succulent, velvety, savoury, stodgy, moreish, piping hot)",
      status: "Completed / Practice Available",
      isActive: false,
      link: "#"
    },
    {
      week: 5,
      title: "Pop Culture, Movies & Binge-Worthy Series",
      ptTitle: "Cultura Pop, Filmes e Séries 🇵🇹",
      focus: "Reviewing shows, debating character choices, recommending books/movies, and film festival debates.",
      grammar: "Relative Clauses (Defining & Non-defining) & Expressive Adjectives",
      status: "Active Week 🌟",
      isActive: true,
      link: "#"
    },
    {
      week: 6,
      title: "Fashion, Personal Style & Boutique Shopping",
      ptTitle: "Moda, Estilo Pessoal e Compras 🇵🇹",
      focus: "Describing outfits, fit, textures, asking for fitting rooms & returns.",
      grammar: "Comparative & Superlative Modifiers",
      status: "Upcoming (Week 6)",
      isActive: false
    },
    {
      week: 7,
      title: "Modern Debates: Work-Life Balance & Technology",
      ptTitle: "Debates Modernos e Tecnologia 🇵🇹",
      focus: "Expressing strong vs. soft opinions, disagreeing politely without conflict.",
      grammar: "Modal Verbs of Probability & Softening",
      status: "Upcoming (Week 7)",
      isActive: false
    },
    {
      week: 8,
      title: "Future Dreams, Bucket Lists & Graduation",
      ptTitle: "Sonhos Futuros e Celebração Final 🇵🇹",
      focus: "Pitching travel bucket-list destinations, future goals, course recap.",
      grammar: "Future Perfect & Future Continuous",
      status: "Upcoming (Week 8)",
      isActive: false
    }
  ],

  // Week-Specific Data Collections
  weeks: {
    1: {
      lessonTitle: "Would You Rather...? (Hypothetical Choices & Justifications)",
      targetLevel: "Intermediate (B1/B2)",
      duration: "50–60 minutes",
      nativeLanguage: "Portuguese 🇵🇹",
      focus: "Spontaneous speaking, expressing preferences, justifying opinions, second conditionals, and weighing pros and cons.",

      teacherLessonPlan: {
        lessonTitle: "Preply 1-on-1 Lesson Plan: 'Would You Rather...?' (Hypothetical Choices & Justifications)",
        duration: "50–60 Minutes",
        level: "Intermediate (B1/B2)",
        studentProfile: "Intermediate ESL learner",
        focus: "Spontaneous speaking, expressing preferences, justifying opinions, and weighing pros and cons.",
        timeline: [
          {
            time: "00:00 - 00:10 (5–10 mins)",
            stage: "1. Warm-Up & Concept Intro",
            goal: "Introduce the structure naturally without heavy grammar explanations.",
            activity: "Ask the student two quick, low-stakes questions to break the ice:\n1. 'Would you rather drink coffee or tea every morning for the rest of your life?'\n2. 'Would you rather have a hot summer vacation or a cold winter vacation?'",
            teacherPrompt: "Notice her instinctual answer. If she answers with just one word (e.g. 'Coffee'), gently prompt her for the reason: 'Why coffee? What would you miss about tea?'"
          },
          {
            time: "00:10 - 00:20 (10 mins)",
            stage: "2. Functional Language & Target Structures",
            goal: "Introduce phrases that make her answers sound natural and conversational rather than repetitive.",
            activity: "Model and practice 3 key conversational functions:\n• Expressing Choice\n• Weighing Pros & Cons\n• Hesitating / Being Indecisive",
            teacherPrompt: "Drill natural pronunciation and stress on phrases like 'I'd definitely go with...' and 'I'm really torn, but...'.",
            phrases: [
              { category: "Expressing Choice", list: ["I’d definitely go with...", "I’d much rather [verb] than [verb]...", "If I had to choose between the two, I’d pick..."] },
              { category: "Weighing Pros & Cons", list: ["On one hand... but on the other hand...", "The main drawback of [X] is...", "While [X] sounds nice, [Y] is more practical."] },
              { category: "Hesitating / Being Indecisive", list: ["I’m really torn, but...", "It depends on...", "That’s a tough one, but I’d say..."] }
            ]
          },
          {
            time: "00:20 - 00:50 (30 mins)",
            stage: "3. 'Would You Rather' Conversation Cards",
            goal: "Engage in deep, spontaneous speaking using the 3-Step Discussion Flow.",
            activity: "Pick 4–6 conversation cards across Lifestyle, Travel, Superpowers, and Food. Apply the 3-Step Discussion Flow for each card:\n1. The Choice: Have her pick an option.\n2. The Justification: Ask her why she chose it using target phrases.\n3. The Counter-Argument: Challenge her choice gently ('But wouldn't you miss...?') to push for deeper speaking.",
            teacherPrompt: "Use counter-arguments to encourage the student to elaborate and use second conditional patterns ('If I had to choose... I would...')."
          },
          {
            time: "00:50 - 01:00 (5–10 mins)",
            stage: "4. Language Feedback & Real-Life Wrap-Up",
            goal: "Provide constructive feedback and reinforce learning.",
            activity: "• Feedback: Share 2–3 positive examples of phrases she used well, and correct 2–3 minor errors (focus on second conditionals like 'If I would choose' -> 'If I had to choose').\n• Wrap-Up Question: 'Which of the choices today was the hardest for you to make, and why?'",
            teacherPrompt: "Remind the student to complete their Preply homework worksheet and upload their score report!"
          }
        ],

        teacherTips: [
          {
            title: "Encourage Personal Stories & Anecdotes",
            desc: "When she makes a choice, ask for a real-life anecdote. For example, if she chooses 'Countryside House', ask: 'Have you ever lived in a quiet area before?'"
          },
          {
            title: "Focus on Second Conditionals (If + past verb -> would + base verb)",
            desc: "Naturally model the pattern 'If I had the choice, I would pick...' without turning the session into a dry grammar drill."
          },
          {
            title: "Support for Native Portuguese Speakers 🇵🇹",
            desc: "Watch out for Portuguese structure transfer: 'If I would choose' -> correct to 'If I HAD to choose'. Remind her to use 'I'd' (/aɪd/) as short for 'I would'."
          }
        ]
      },

      functionalLanguage: [
        {
          category: "Expressing Choice",
          ptSubtitle: "Expressar Preferência 🇵🇹",
          phrases: [
            { text: "I’d definitely go with...", pt: "Eu escolheria com certeza...", phonetic: "/aɪd ˈdefɪnətli ɡəʊ wɪð/" },
            { text: "I’d much rather [verb] than [verb]...", pt: "Eu preferiria muito mais...", phonetic: "/aɪd mʌtʃ ˈrɑːðə/" },
            { text: "If I had to choose between the two, I’d pick...", pt: "Se eu tivesse de escolher entre os dois...", phonetic: "/ɪf aɪ hæd tə tʃuːz/" }
          ]
        },
        {
          category: "Weighing Pros & Cons",
          ptSubtitle: "Ponderar Prós e Contras 🇵🇹",
          phrases: [
            { text: "On one hand... but on the other hand...", pt: "Por um lado... mas por outro lado...", phonetic: "/ɒn wʌn hænd... bʌt ɒn ðə ˈʌðə hænd/" },
            { text: "The main drawback of [X] is...", pt: "A principal desvantagem de [X] é...", phonetic: "/ðə meɪn ˈdrɔːbæk əv/" },
            { text: "While [X] sounds nice, [Y] is more practical.", pt: "Embora [X] pareça bom, [Y] é mais prático.", phonetic: "/waɪl... saʊndz naɪs/" }
          ]
        },
        {
          category: "Hesitating / Being Indecisive",
          ptSubtitle: "Hesitar / Estar Indecisa 🇵🇹",
          phrases: [
            { text: "I’m really torn, but...", pt: "Estou muito indecisa, mas...", phonetic: "/aɪm ˈrɪəli tɔːn bʌt/" },
            { text: "It depends on...", pt: "Depende de...", phonetic: "/ɪt dɪˈpendz ɒn/" },
            { text: "That’s a tough one, but I’d say...", pt: "Essa é difícil, mas eu diria...", phonetic: "/ðæts ə tʌf wʌn bʌt aɪd seɪ/" }
          ]
        }
      ],

      visualCards: [
        {
          id: "vis_dilemma_house",
          title: "Countryside House vs. City Apartment 🏡🏢",
          category: "Category A: Lifestyle",
          image: "images/dilemma_house_city.jpg",
          badge: "Lifestyle Dilemma",
          ptTranslation: "Casa no Campo vs. Apartamento na Cidade 🇵🇹",
          description: "Would you rather live in a quiet countryside house with a huge garden OR a modern apartment in the absolute heart of a vibrant city?",
          targetPhrases: ["I’d definitely go with...", "While the countryside sounds peaceful, the city is more practical.", "I’m really torn, but..."],
          discussionFlow: {
            step1: "Choice: Countryside House OR City Apartment?",
            step2: "Justification: What is the biggest advantage of your choice?",
            step3: "Counter-Argument: 'But wouldn't you miss the convenience / peace?'"
          }
        },
        {
          id: "vis_dilemma_travel",
          title: "Luxury Pre-Booked vs. Spontaneous Trip ✈️🧳",
          category: "Category B: Travel",
          image: "images/dilemma_travel.jpg",
          badge: "Travel Dilemma",
          ptTranslation: "Viagem Luxuosa Planeada vs. Aventura Espontânea 🇵🇹",
          description: "Would you rather go on a luxury vacation where every detail is pre-booked OR an unplanned trip where you decide where to go every morning?",
          targetPhrases: ["I’d much rather plan ahead...", "The main drawback of spontaneity is...", "If I had to choose..."],
          discussionFlow: {
            step1: "Choice: 100% Pre-booked Luxury OR 100% Spontaneous Exploration?",
            step2: "Justification: Why does this travel style suit your personality?",
            step3: "Counter-Argument: 'What if something goes wrong or feels too rigid?'"
          }
        },
        {
          id: "vis_dilemma_skills",
          title: "All World Languages vs. All Musical Instruments 🌍🎶",
          category: "Category C: Superpowers",
          image: "images/dilemma_skills.jpg",
          badge: "Superpower Dilemma",
          ptTranslation: "Falar Todas as Línguas vs. Tocar Todos os Instrumentos 🇵🇹",
          description: "Would you rather be able to speak every language in the world fluently OR play every musical instrument masterfully?",
          targetPhrases: ["If I had to choose between the two, I’d pick...", "On one hand languages allow connection, but on the other hand music is emotional."],
          discussionFlow: {
            step1: "Choice: Fluent in all 7,000+ languages OR Master of all instruments?",
            step2: "Justification: How would this superpower change your daily life?",
            step3: "Counter-Argument: 'Isn't music a universal language anyway?'"
          }
        },
        {
          id: "vis_dilemma_food",
          title: "Savory/Salty Foods vs. Sweet Treats Forever 🧀🍩",
          category: "Category D: Food & Sensations",
          image: "images/dilemma_food.jpg",
          badge: "Culinary Dilemma",
          ptTranslation: "Apenas Comida Salgada vs. Apenas Comida Doce 🇵🇹",
          description: "Would you rather eat only savory/salty foods for the rest of your life OR only sweet foods?",
          targetPhrases: ["That’s a tough one, but I’d say...", "The main drawback of sweet food is...", "I’d definitely go with savory."],
          discussionFlow: {
            step1: "Choice: Only Savory (Cheese, Pasta, Pizza) OR Only Sweet (Pastries, Desserts, Fruit)?",
            step2: "Justification: Which meal of the day would be hardest to change?",
            step3: "Counter-Argument: 'Could you really live without dessert/breakfast cheese forever?'"
          }
        }
      ],

      conversationCards: [
        {
          id: "card_1",
          category: "Category A: Lifestyle & Daily Routine",
          icon: "🏡",
          title: "House vs. City Apartment",
          ptTitle: "Casa vs. Apartamento 🇵🇹",
          question: "Would you rather live in a quiet countryside house with a huge garden OR a modern apartment in the absolute heart of a vibrant city?",
          options: ["Quiet Countryside House with Huge Garden", "Modern Apartment in Heart of Vibrant City"],
          prompt: "Use 'I'd definitely go with...' or 'While [X] sounds nice, [Y] is more practical.'"
        },
        {
          id: "card_2",
          category: "Category A: Lifestyle & Daily Routine",
          icon: "🧹",
          title: "Chores Dilemma",
          ptTitle: "Cozinhar vs. Limpar 🇵🇹",
          question: "Would you rather never have to cook a meal again OR never have to do any cleaning or house chores again?",
          options: ["Never Cook Again (Free Chef)", "Never Clean/Do Chores Again (Free Cleaner)"],
          prompt: "Use 'The main drawback of [X] is...' to explain your decision."
        },
        {
          id: "card_3",
          category: "Category A: Lifestyle & Daily Routine",
          icon: "⏰",
          title: "Time Management",
          ptTitle: "Tempo Extra vs. Sono Perfeito 🇵🇹",
          question: "Would you rather have an extra 2 hours added to every day OR be guaranteed 8 hours of perfect, restful sleep every single night?",
          options: ["Extra 2 Hours Daily", "8 Hours Guaranteed Perfect Sleep"],
          prompt: "Use 'I'm really torn, but...' to express hesitation before choosing."
        },
        {
          id: "card_4",
          category: "Category B: Travel & Adventure",
          icon: "🗺️",
          title: "Travel Style",
          ptTitle: "Estilo de Viagem 🇵🇹",
          question: "Would you rather spend a full month deeply exploring one single country OR visit 8 different countries for 3 days each?",
          options: ["1 Month Deeply Exploring 1 Country", "8 Countries for 3 Days Each"],
          prompt: "Use 'I'd much rather [explore] than [rush]...' to state your preference."
        },
        {
          id: "card_5",
          category: "Category B: Travel & Adventure",
          icon: "🎒",
          title: "Planning vs. Spontaneity",
          ptTitle: "Planeamento vs. Espontaneidade 🇵🇹",
          question: "Would you rather go on a luxury vacation where every detail is pre-booked OR an unplanned trip where you decide where to go every morning?",
          options: ["Luxury Vacation Pre-Booked", "Unplanned Spontaneous Trip"],
          prompt: "Use 'On one hand... but on the other hand...' to compare both styles."
        },
        {
          id: "card_6",
          category: "Category B: Travel & Adventure",
          icon: "⏳",
          title: "Time Travel",
          ptTitle: "Viagem no Tempo 🇵🇹",
          question: "Would you rather travel back in time 100 years to meet your ancestors OR travel forward in time 100 years to see what the world looks like?",
          options: ["Back 100 Years (Meet Ancestors)", "Forward 100 Years (See Future World)"],
          prompt: "Use 'If I had to choose between the two, I’d pick...'."
        },
        {
          id: "card_7",
          category: "Category C: Superpowers & Skills",
          icon: "🗣️",
          title: "Languages vs. Music",
          ptTitle: "Idiomas vs. Música 🇵🇹",
          question: "Would you rather be able to speak every language in the world fluently OR play every musical instrument masterfully?",
          options: ["Speak Every Language Fluently", "Play Every Instrument Masterfully"],
          prompt: "Explain how this superpower would change your career or social life."
        },
        {
          id: "card_8",
          category: "Category C: Superpowers & Skills",
          icon: "🔮",
          title: "Truth vs. Persuasion",
          ptTitle: "Saber a Verdade vs. Persuadir 🇵🇹",
          question: "Would you rather always know when someone is lying to you OR always be able to persuade anyone to agree with you?",
          options: ["Always Know When Someone Lies", "Always Persuade Anyone to Agree"],
          prompt: "Consider the moral pros and cons of each ability."
        },
        {
          id: "card_9",
          category: "Category D: Food & Sensations",
          icon: "🍕",
          title: "Flavor Choice",
          ptTitle: "Salgado vs. Doce 🇵🇹",
          question: "Would you rather eat only savory/salty foods for the rest of your life OR only sweet foods?",
          options: ["Only Savory/Salty Foods", "Only Sweet Foods"],
          prompt: "Which meals would be most difficult to eat?"
        },
        {
          id: "card_10",
          category: "Category D: Food & Sensations",
          icon: "📱",
          title: "Modern Comforts",
          ptTitle: "Sem Café vs. Sem Smartphone 🇵🇹",
          question: "Would you rather give up coffee/tea for a year OR give up smartphones and internet for a month?",
          options: ["Give up Coffee/Tea for 1 Year", "Give up Smartphone & Internet for 1 Month"],
          prompt: "Use 'That's a tough one, but I'd say...'."
        }
      ],

      quizzes: [
        {
          id: "q_cond1",
          type: "mcq",
          category: "Second Conditionals",
          question: "Which of the following is the correct second conditional structure for hypothetical choices?",
          options: [
            "If I had to choose between the two, I’d pick the apartment.",
            "If I will choose between the two, I pick the apartment.",
            "If I would choose between the two, I choose the apartment.",
            "If I choose between the two, I would picked the apartment."
          ],
          correct: 0,
          explanation: "Second conditional uses 'If + past verb' (If I had to choose) followed by 'would + base verb' (I'd pick). In Portuguese: 'Se eu tivesse de escolher, escolheria...'"
        },
        {
          id: "q_phrase1",
          type: "fill_blank",
          category: "Functional Language",
          sentence: "When you are undecided between two choices, say: 'I’m really _____, but I’d probably go with the countryside house.'",
          correctAnswer: "torn",
          hint: "Palavra em inglês para 'indecisa/dividida' (starts with 't')."
        },
        {
          id: "q_phrase2",
          type: "mcq",
          category: "Weighing Options",
          question: "How do you naturally express a negative point or disadvantage of an option?",
          options: [
            "The main drawback of [X] is...",
            "The main bad point of [X] is...",
            "The drawback main is [X]...",
            "I hate drawbacks of [X]..."
          ],
          correct: 0,
          explanation: "'The main drawback of [X] is...' is the most natural, professional way to discuss disadvantages!"
        },
        {
          id: "q_cond2",
          type: "fill_blank",
          category: "Grammar Practice",
          sentence: "If I _____ (have) the power to speak every language, I would travel around the world without a translator.",
          correctAnswer: "had",
          hint: "Use past tense of 'have' for 2nd conditional (had)."
        }
      ]
    },

    2: {
      lessonTitle: "The Art of Storytelling & Personal Anecdotes",
      targetLevel: "Intermediate (B1/B2)",
      duration: "50–60 minutes",
      nativeLanguage: "Portuguese 🇵🇹",
      focus: "Structuring personal anecdotes (Hook ➔ Background ➔ Twist ➔ Resolution), using narrative tenses (Past Simple, Past Continuous, Past Perfect), dramatic pauses, and time connectors.",

      teacherLessonPlan: {
        lessonTitle: "Preply 1-on-1 Lesson Plan: 'The Art of Storytelling & Personal Anecdotes' (Week 2)",
        duration: "50–60 Minutes",
        level: "Intermediate (B1/B2)",
        studentProfile: "Intermediate ESL learner",
        focus: "Spontaneous storytelling, keeping listeners engaged, dramatic pauses, and narrative tenses.",

        timeline: [
          {
            time: "00:00 - 00:10 (5–10 mins)",
            stage: "1. Warm-Up & Story Hooks",
            goal: "Spark spontaneous storytelling with engaging narrative openings.",
            activity: "Ask the student to complete 3 narrative hooks with a real or imaginary memory:\n1. 'You won't believe what happened to me last year...'\n2. 'That reminds me of a crazy coincidence that happened to me...'\n3. 'It all started on a rainy Sunday morning...'",
            teacherPrompt: "Observe her natural pacing and enthusiasm. If she stops quickly, ask: 'And what was going through your mind at that exact second?'"
          },
          {
            time: "00:10 - 00:20 (10 mins)",
            stage: "2. The 4-Stage Anecdote Arc & Narrative Tenses",
            goal: "Teach the 4-Stage Story Matrix and narrative tense contrast.",
            activity: "Break down storytelling into 4 key stages:\n1. The Hook ('Guess what happened...')\n2. The Background Scene [Past Continuous] ('I was walking through Soho when...')\n3. The Plot Twist / Interruption [Past Simple] ('Out of nowhere, a stray cat leaped out...')\n4. Resolution & Reflection [Past Perfect / Reflection] ('By the time I realized, everyone had already burst into laughter!')",
            teacherPrompt: "Model dramatic pauses right before transition phrases ('And then... [1 sec pause] ... out of nowhere!').",
            phrases: [
              { category: "Story Hooks", list: ["You won't believe what happened...", "That reminds me of the time when...", "It all started a few years ago..."] },
              { category: "Building Tension & Sequencing", list: ["Out of nowhere...", "Before I knew it...", "To make matters worse...", "Meanwhile..."] },
              { category: "Dramatic Climax", list: ["Much to my surprise...", "Believe it or not...", "All of a sudden..."] },
              { category: "Reflecting & Concluding", list: ["Looking back on it now...", "It turned out that...", "Long story short...", "Lesson learned!"] }
            ]
          },
          {
            time: "00:20 - 00:50 (30 mins)",
            stage: "3. Interactive Conversation Cards & Story Grid Game",
            goal: "Practice live storytelling using prompt cards and the Add-the-Grid Story Game.",
            activity: "• Practice 4 Anecdote Prompt Cards (e.g. The Embarrassing Misunderstanding, Craziest Travel Story).\n• Have her play 'The Storyteller's Add-The-Grid Game' on the screen.\n• Encourage her to add story blocks to the grid while correctly conjugating narrative tenses.",
            teacherPrompt: "Prompt her for sensory details: 'What could you hear/see in the background while that was happening?'"
          },
          {
            time: "00:50 - 01:00 (5–10 mins)",
            stage: "4. Feedback & Homework Assignment",
            goal: "Review past tense corrections and assign the Week 2 Grid Game.",
            activity: "• Highlight 2-3 great storytelling moments.\n• Correct common errors ('When I was arrive' ➔ 'When I arrived', 'I had lived there before' vs 'I lived there').\n• Assign Week 2 Grid Game homework report.",
            teacherPrompt: "Remind her to complete the Add-The-Grid Game on the portal and click 'Copy/Download Preply Homework Report'."
          }
        ],

        teacherTips: [
          {
            title: "Mastering Dramatic Pauses & Intonation 🎭",
            desc: "Encourage her to slow down before the plot twist. A short pause after 'And then, out of nowhere...' builds suspense and draws listeners in!"
          },
          {
            title: "Narrative Tense Contrast Made Easy ⏱️",
            desc: "Past Continuous sets the ambient scene ('I was riding the train'), Past Simple creates the main action ('the lights went out'), and Past Perfect provides background reason ('because storm had struck')."
          },
          {
            title: "Portuguese Transfer Watch 🇵🇹",
            desc: "Watch out for: 'Do nada' ➔ 'Out of nowhere', 'No final das contas' ➔ 'At the end of the day / Long story short', 'Acontece que' ➔ 'It turned out that'."
          }
        ]
      },

      functionalLanguage: [
        {
          category: "Story Hooks & Openings",
          ptSubtitle: "Ganchos e Início de Histórias 🇵🇹",
          phrases: [
            { text: "You won’t believe what happened to me...", pt: "Não vais acreditar no que me aconteceu...", phonetic: "/juː wəʊnt bɪˈliːv wɒt ˈhæpənd/" },
            { text: "That reminds me of the time when...", pt: "Isso faz-me lembrar da altura em que...", phonetic: "/ðæt rɪˈmaɪndz miː əv ðə taɪm/" },
            { text: "It all started a few years ago when...", pt: "Tudo começou há uns anos quando...", phonetic: "/ɪt ɔːl ˈstɑːtɪd ə fjuː jɪəz əˈɡəʊ/" }
          ]
        },
        {
          category: "Building Tension & Sequencing",
          ptSubtitle: "Criar Tensão e Sequência 🇵🇹",
          phrases: [
            { text: "Out of nowhere...", pt: "Do nada / De repente...", phonetic: "/aʊt əv ˈnəʊweə/" },
            { text: "Before I knew it...", pt: "Antes que me desse conta...", phonetic: "/bɪˈfɔːr aɪ njuː ɪt/" },
            { text: "To make matters worse...", pt: "Para piorar as coisas...", phonetic: "/tə meɪk ˈmætəz wɜːs/" },
            { text: "Just as I was about to [verb]...", pt: "Mesmo quando eu estava prestes a...", phonetic: "/dʒʌst æz aɪ wəz əˈbaʊt tə/" }
          ]
        },
        {
          category: "Dramatic Climax & Surprises",
          ptSubtitle: "Clímax Dramático e Surpresas 🇵🇹",
          phrases: [
            { text: "Much to my surprise...", pt: "Para minha grande surpresa...", phonetic: "/mʌtʃ tə maɪ səˈpraɪz/" },
            { text: "Believe it or not...", pt: "Acredites ou não...", phonetic: "/bɪˈliːv ɪt ɔː nɒt/" },
            { text: "All of a sudden...", pt: "De um momento para o outro...", phonetic: "/ɔːl əv ə ˈsʌdən/" }
          ]
        },
        {
          category: "Reflecting & Concluding",
          ptSubtitle: "Refletir e Concluir a História 🇵🇹",
          phrases: [
            { text: "Looking back on it now...", pt: "Olhando para trás agora...", phonetic: "/ˈlʊkɪŋ bæk ɒn ɪt naʊ/" },
            { text: "It turned out that...", pt: "Acontece que...", phonetic: "/ɪt tɜːnd aʊt ðæt/" },
            { text: "Long story short...", pt: "Resumindo a história...", phonetic: "/lɒŋ ˈstɔːri ʃɔːt/" },
            { text: "Lesson learned!", pt: "Lição aprendida!", phonetic: "/ˈlesən lɜːnd/" }
          ]
        }
      ],

      visualCards: [
        {
          id: "vis_story_tube",
          title: "Lost on the London Tube 🚇",
          category: "Category A: City Anecdotes",
          image: "images/tube_guide.jpg",
          badge: "London Underground Story",
          ptTranslation: "Perdida no Metropolitano de Londres 🇵🇹",
          description: "You were taking the Central Line during rush hour when out of nowhere the train stopped in a dark tunnel, and a passenger started playing opera!",
          targetPhrases: ["I was riding the Tube when...", "Out of nowhere...", "It turned out that he was a West End singer!"],
          discussionFlow: {
            step1: "The Hook: 'Have you ever had a strange encounter on public transport?'",
            step2: "The Background: 'Describe what you were doing right before it happened.'",
            step3: "The Twist & Resolution: 'How did people react and how did it end?'"
          }
        },
        {
          id: "vis_story_cafe",
          title: "The Soho Cafe Encounter ☕",
          category: "Category B: Social Anecdotes",
          image: "images/soho_cafe.jpg",
          badge: "Cafe Coincidence",
          ptTranslation: "O Encontro Inesperado num Café em Soho 🇵🇹",
          description: "While you were sipping a cappuccino outside a cozy Soho cafe, someone sat next to you who had lived in your hometown 10 years ago!",
          targetPhrases: ["That reminds me of...", "Before I knew it...", "Believe it or not, we had mutual friends!"],
          discussionFlow: {
            step1: "The Hook: 'Tell me about a surprise meeting or small-world moment.'",
            step2: "The Setting: 'What were you wearing / doing when you noticed them?'",
            step3: "The Climax: 'What was the funniest piece of shared news?'"
          }
        },
        {
          id: "vis_story_tea",
          title: "The Afternoon Tea Mishap 🫖",
          category: "Category C: Funny Mishaps",
          image: "images/afternoon_tea.jpg",
          badge: "Dinner / Dining Mishap",
          ptTranslation: "O Incidente no Chá da Tarde 🇵🇹",
          description: "During a elegant afternoon tea in London, just as you were reaching for a scone, you accidentally knocked over the vintage silver teapot!",
          targetPhrases: ["Just as I was about to...", "To make matters worse...", "Looking back on it now, I can only laugh!"],
          discussionFlow: {
            step1: "The Hook: 'What is your most memorable embarrassing moment?'",
            step2: "The Background: 'Who were you with and how formal was the setting?'",
            step3: "The Resolution: 'How did you handle the situation gracefully?'"
          }
        },
        {
          id: "vis_story_travel",
          title: "The Airport Travel Delay ✈️",
          category: "Category D: Travel Stories",
          image: "images/dilemma_travel.jpg",
          badge: "Travel Adventure",
          ptTranslation: "A Aventura do Voo Atrasado 🇵🇹",
          description: "Your flight was delayed by 8 hours during a thunderstorm. Instead of panicking, you teamed up with 4 strangers and rented a car to drive across the country!",
          targetPhrases: ["We were waiting at the gate when...", "Much to my surprise...", "Long story short, it became the best night of the trip!"],
          discussionFlow: {
            step1: "The Hook: 'What was your worst travel delay that turned into a good story?'",
            step2: "The Conflict: 'What went wrong first?'",
            step3: "The Moral: 'What did you learn about spontaneous decisions?'"
          }
        }
      ],

      conversationCards: [
        {
          id: "card_story1",
          category: "Category A: Funny & Embarrassing",
          icon: "😅",
          title: "The Embarrassing Misunderstanding",
          ptTitle: "O Mal-Entendido Engraçado 🇵🇹",
          question: "Tell a story about a time when you misunderstood what someone said or made a funny language mistake!",
          options: ["Language Misunderstanding", "Wrong Person / Mistaken Identity"],
          prompt: "Use 'Just as I was about to...' and 'Much to my embarrassment...'"
        },
        {
          id: "card_story2",
          category: "Category B: Travel & Adventures",
          icon: "✈️",
          title: "The Unexpected Travel Twist",
          ptTitle: "Revés Inesperado numa Viagem 🇵🇹",
          question: "Share an anecdote about a travel disruption (lost luggage, missed train, wrong destination) that turned into an adventure!",
          options: ["Lost Luggage or Passport", "Missed Train or Flight"],
          prompt: "Use 'Out of nowhere...' and 'By the time we realized...'"
        },
        {
          id: "card_story3",
          category: "Category C: Coincidences",
          icon: "🍀",
          title: "A Small World Moment",
          ptTitle: "Um Momento 'Mundo Pequeno' 🇵🇹",
          question: "Have you ever met someone far away from home who was connected to your life in an unexpected way?",
          options: ["Met a Friend Abroad", "Discovered a Shared Connection"],
          prompt: "Use 'That reminds me of the time when...' and 'Believe it or not...'"
        },
        {
          id: "card_story4",
          category: "Category D: Surprises",
          icon: "🎁",
          title: "The Unforgettable Surprise",
          ptTitle: "A Surpresa Inesquecível 🇵🇹",
          question: "Describe a memorable surprise party, unexpected gift, or sudden good news you received!",
          options: ["Surprise Party / Event", "Unexpected Opportunity or News"],
          prompt: "Use 'It all started when...' and 'Much to my surprise...'"
        },
        {
          id: "card_story5",
          category: "Category A: Funny & Embarrassing",
          icon: "🧭",
          title: "A Time You Got Completely Lost",
          ptTitle: "Uma Vez em que Te Perdeste 🇵🇹",
          question: "Tell the story of a time when your GPS failed or you took the wrong road in a foreign city or park!",
          options: ["Lost in a Big Foreign City", "Lost in Nature or Hiking"],
          prompt: "Use 'Before I knew it...' and 'Long story short...'"
        },
        {
          id: "card_story6",
          category: "Category B: Travel & Adventures",
          icon: "⛈️",
          title: "Weather Chaos Story",
          ptTitle: "História de Tempestade ou Imprevisto 🇵🇹",
          question: "Describe a moment when unexpected heavy rain, snow, or heat completely changed your plans for the day!",
          options: ["Sudden Heavy Downpour", "Snowstorm or Flight Cancelation"],
          prompt: "Use 'To make matters worse...' and 'Looking back on it now...'"
        },
        {
          id: "card_story7",
          category: "Category C: Coincidences",
          icon: "💼",
          title: "The Unusual Job Interview",
          ptTitle: "Uma Entrevista de Emprego Inusitada 🇵🇹",
          question: "What is the most memorable or surprising interview or business meeting you have ever had?",
          options: ["Funny Interview Moment", "Unexpected Test or Question"],
          prompt: "Use 'It turned out that...' and 'Lesson learned!'"
        },
        {
          id: "card_story8",
          category: "Category D: Surprises",
          icon: "🐾",
          title: "An Animal Encounter Anecdote",
          ptTitle: "Encontro Inesperado com Animais 🇵🇹",
          question: "Have you ever had a funny or scary moment involving a pet, wildlife, or unexpected animal?",
          options: ["Playful Pet Mishap", "Wild Animal Encounter"],
          prompt: "Use 'All of a sudden...' and 'Believe it or not...'"
        },
        {
          id: "card_story9",
          category: "Category A: Funny & Embarrassing",
          icon: "🍕",
          title: "The Restaurant / Dining Disaster",
          ptTitle: "O Desastre num Restaurante 🇵🇹",
          question: "Tell a story about ordering something strange, spilling food, or dealing with a crazy waiter!",
          options: ["Spilled Dish / Glass", "Wrong Order Delivered"],
          prompt: "Use 'Just as I was about to...' and 'Long story short...'"
        },
        {
          id: "card_story10",
          category: "Category D: Surprises",
          icon: "🏆",
          title: "A Lucky Break or Victory",
          ptTitle: "Uma Vitória Inesperada 🇵🇹",
          question: "Describe a time when luck was completely on your side and you won a competition, raffle, or upgrade!",
          options: ["Hotel / Flight Upgrade", "Won a Competition or Prize"],
          prompt: "Use 'You won't believe what happened...' and 'Looking back...'"
        }
      ],

      // WEEK 2 INTERACTIVE HOMEWORK: THE ADD THE GRID GAME!
      gridGame: {
        title: "🧩 The Storyteller's 'Add-The-Grid' Challenge",
        subtitle: "Build 4 Complete Story Arcs across the 4x4 Grid Matrix! Select tiles from your Deck, complete narrative tense challenges, and ADD them to the Grid!",
        instructions: "Click any available Story Block tile in your deck below. Answer the missing connector challenge to ADD the tile to its matching slot on the Grid. Completing a full row unlocks a Story Arc Combo (+100 Pts)!",
        
        // 4x4 Grid Matrix (16 Tiles: 4 Story Arcs x 4 Narrative Stages)
        gridDimensions: { rows: 4, cols: 4 },
        
        columnsHeader: [
          { key: "hook", label: "🎣 1. Hook", pt: "Início / Gancho" },
          { key: "background", label: "🖼️ 2. Background", pt: "Cenário (Past Continuous)" },
          { key: "twist", label: "⚡ 3. Plot Twist", pt: "Conflito (Past Simple)" },
          { key: "resolution", label: "🌅 4. Resolution", pt: "Desfecho (Past Perfect)" }
        ],

        arcs: [
          {
            id: "arc_1",
            title: "The London Tube Violinist 🚇",
            color: "#c86b7b",
            tiles: [
              {
                id: "g_1_1",
                row: 0,
                col: 0,
                stage: "Hook",
                connector: "You won't believe",
                missingWord: "believe",
                text: "You won't ______ what happened on the Central Line last week!",
                pt: "Não vais acreditar no que aconteceu no metro...",
                audioText: "You won't believe what happened on the Central Line last week!",
                options: ["believe", "believe in", "believing", "believed"]
              },
              {
                id: "g_1_2",
                row: 0,
                col: 1,
                stage: "Background",
                connector: "was riding",
                missingWord: "was riding",
                text: "I ______ (ride) the train home when the lights suddenly flickered.",
                pt: "Eu estava a andar de comboio quando...",
                audioText: "I was riding the train home when the lights suddenly flickered.",
                options: ["was riding", "rode", "had ridden", "were riding"]
              },
              {
                id: "g_1_3",
                row: 0,
                col: 2,
                stage: "Plot Twist",
                connector: "Out of nowhere",
                missingWord: "nowhere",
                text: "Out of ______, a musician stood up and played a violin solo!",
                pt: "Do nada, um músico levantou-se...",
                audioText: "Out of nowhere, a musician stood up and played a violin solo!",
                options: ["nowhere", "somewhere", "anywhere", "everywhere"]
              },
              {
                id: "g_1_4",
                row: 0,
                col: 3,
                stage: "Resolution",
                connector: "had started",
                missingWord: "had started",
                text: "By the time we reached Oxford Circus, everyone ______ (start) dancing!",
                pt: "Quando chegámos a Oxford Circus, todos já tinham começado a dançar!",
                audioText: "By the time we reached Oxford Circus, everyone had started dancing!",
                options: ["had started", "was starting", "started", "have started"]
              }
            ]
          },

          {
            id: "arc_2",
            title: "The Soho Cafe Encounter ☕",
            color: "#3a6073",
            tiles: [
              {
                id: "g_2_1",
                row: 1,
                col: 0,
                stage: "Hook",
                connector: "That reminds me",
                missingWord: "reminds",
                text: "That ______ me of a crazy coincidence in a Soho coffee shop...",
                pt: "Isso faz-me lembrar de uma grande coincidência num café em Soho...",
                audioText: "That reminds me of a crazy coincidence in a Soho coffee shop...",
                options: ["reminds", "reminded", "remembering", "remind"]
              },
              {
                id: "g_2_2",
                row: 1,
                col: 1,
                stage: "Background",
                connector: "was sipping",
                missingWord: "was sipping",
                text: "While I ______ (sip) my espresso outside in the sunshine...",
                pt: "Enquanto eu estava a beber o meu café no exterior...",
                audioText: "While I was sipping my espresso outside in the sunshine...",
                options: ["was sipping", "sipped", "had sipped", "am sipping"]
              },
              {
                id: "g_2_3",
                row: 1,
                col: 2,
                stage: "Plot Twist",
                connector: "Before I knew it",
                missingWord: "knew",
                text: "Before I ______ it, my childhood best friend sat at the next table!",
                pt: "Antes que me me desse conta, a minha melhor amiga de infância sentou-se na mesa ao lado!",
                audioText: "Before I knew it, my childhood best friend sat at the next table!",
                options: ["knew", "know", "had known", "was knowing"]
              },
              {
                id: "g_2_4",
                row: 1,
                col: 3,
                stage: "Resolution",
                connector: "had moved",
                missingWord: "had moved",
                text: "It turned out she ______ (move) to London three months earlier!",
                pt: "Acontece que ela se tinha mudado para Londres três meses antes!",
                audioText: "It turned out she had moved to London three months earlier!",
                options: ["had moved", "was moving", "moved", "has moved"]
              }
            ]
          },

          {
            id: "arc_3",
            title: "The Afternoon Tea Spills 🫖",
            color: "#d4af37",
            tiles: [
              {
                id: "g_3_1",
                row: 2,
                col: 0,
                stage: "Hook",
                connector: "It all started",
                missingWord: "started",
                text: "It all ______ during a formal afternoon tea at a fancy hotel...",
                pt: "Tudo começou num chá da tarde formal num hotel chique...",
                audioText: "It all started during a formal afternoon tea at a fancy hotel...",
                options: ["started", "was starting", "had started", "starts"]
              },
              {
                id: "g_3_2",
                row: 2,
                col: 1,
                stage: "Background",
                connector: "was reaching",
                missingWord: "was reaching",
                text: "Just as I ______ (reach) for a freshly baked scone...",
                pt: "Mesmo quando eu estava prestes a alcançar um scone...",
                audioText: "Just as I was reaching for a freshly baked scone...",
                options: ["was reaching", "reached", "had reached", "reach"]
              },
              {
                id: "g_3_3",
                row: 2,
                col: 2,
                stage: "Plot Twist",
                connector: "To make matters worse",
                missingWord: "worse",
                text: "To make matters ______, I knocked over the entire tray of teacups!",
                pt: "Para piorar as coisas, derrubei o tabuleiro inteiro!",
                audioText: "To make matters worse, I knocked over the entire tray of teacups!",
                options: ["worse", "bad", "worst", "badly"]
              },
              {
                id: "g_3_4",
                row: 2,
                col: 3,
                stage: "Resolution",
                connector: "Looking back",
                missingWord: "back",
                text: "Looking ______ on it now, it became my favorite story to tell!",
                pt: "Olhando para trás agora, tornou-se a minha história favorita!",
                audioText: "Looking back on it now, it became my favorite story to tell!",
                options: ["back", "behind", "after", "backward"]
              }
            ]
          },

          {
            id: "arc_4",
            title: "The Rainy Flight Rescue ✈️",
            color: "#2e7d32",
            tiles: [
              {
                id: "g_4_1",
                row: 3,
                col: 0,
                stage: "Hook",
                connector: "Believe it or not",
                missingWord: "not",
                text: "Believe it or ______, our 10-hour flight delay was a blessing!",
                pt: "Acredites ou não, o atraso de 10 horas do voo foi uma bênção!",
                audioText: "Believe it or not, our 10-hour flight delay was a blessing!",
                options: ["not", "no", "never", "neither"]
              },
              {
                id: "g_4_2",
                row: 3,
                col: 1,
                stage: "Background",
                connector: "were waiting",
                missingWord: "were waiting",
                text: "While we ______ (wait) nervously at Gate 14 during a rainstorm...",
                pt: "Enquanto estávamos a esperar no portão 14 durante uma tempestade...",
                audioText: "While we were waiting nervously at Gate 14 during a rainstorm...",
                options: ["were waiting", "waited", "had waited", "are waiting"]
              },
              {
                id: "g_4_3",
                row: 3,
                col: 2,
                stage: "Plot Twist",
                connector: "Much to my surprise",
                missingWord: "surprise",
                text: "Much to my ______, the airline gave everyone free luxury hotel vouchers!",
                pt: "Para minha grande surpresa, a companhia aérea deu a todos cupões de hotel de luxo!",
                audioText: "Much to my surprise, the airline gave everyone free luxury hotel vouchers!",
                options: ["surprise", "surprised", "surprising", "surprisingly"]
              },
              {
                id: "g_4_4",
                row: 3,
                col: 3,
                stage: "Resolution",
                connector: "had made",
                missingWord: "had made",
                text: "Long story short, I ______ (make) 4 new lifelong friends by morning!",
                pt: "Resumindo a história, eu tinha feito 4 novos amigos para a vida inteira!",
                audioText: "Long story short, I had made 4 new lifelong friends by morning!",
                options: ["had made", "was making", "makes", "have made"]
              }
            ]
          }
        ]
      },

      quizzes: [
        {
          id: "q_narr1",
          type: "mcq",
          category: "Narrative Tenses",
          question: "Which tense combination is used to show an ongoing background action interrupted by a sudden main event?",
          options: [
            "Past Continuous ('I was walking') + Past Simple ('when I dropped my phone')",
            "Past Simple ('I walked') + Past Perfect ('when I had dropped my phone')",
            "Present Continuous ('I am walking') + Past Simple ('when I dropped')",
            "Past Perfect ('I had walked') + Past Continuous ('when I was dropping')"
          ],
          correct: 0,
          explanation: "Use Past Continuous (was/were + -ing) for background scene setting, interrupted by Past Simple for the main event! 🇵🇹 'Eu estava a andar quando deixei cair o telemóvel.'"
        },
        {
          id: "q_phrase_story1",
          type: "fill_blank",
          category: "Story Connectors",
          sentence: "To introduce a sudden, unexpected plot twist in your story, say: 'Out of ______, a stray dog ran into the restaurant!'",
          correctAnswer: "nowhere",
          hint: "Expressão em inglês para 'do nada / de repente' (starts with 'n')."
        },
        {
          id: "q_narr2",
          type: "mcq",
          category: "Past Perfect Practice",
          question: "When explaining an action that happened BEFORE another past event in your story, which tense do you use?",
          options: [
            "Past Perfect (had + past participle: 'By the time I arrived, the train had left')",
            "Past Simple ('By the time I arrived, the train left')",
            "Present Perfect ('By the time I arrived, the train has left')",
            "Past Continuous ('By the time I arrived, the train was leaving')"
          ],
          correct: 0,
          explanation: "Past Perfect (had + past participle) shows that something happened earlier in time before another past event! 🇵🇹 'Quando cheguei, o comboio já tinha partido.'"
        },
        {
          id: "q_phrase_story2",
          type: "fill_blank",
          category: "Story Summaries",
          sentence: "When summarizing the conclusion of a long story, say: 'Long story ______, we ended up missing the flight but having an amazing weekend.'",
          correctAnswer: "short",
          hint: "Expressão em inglês para 'resumindo a história' (starts with 's')."
        }
      ]
    },

    3: {
      lessonTitle: "Travel, Luxury Hotels & Airport Scenarios",
      targetLevel: "Intermediate (B1/B2)",
      duration: "50–60 minutes",
      nativeLanguage: "Portuguese 🇵🇹",
      focus: "Airport scenarios, handling flight delays, rebooking flights, asking for luxury room upgrades politely, hotel complaints, indirect & polite questions.",

      teacherLessonPlan: {
        lessonTitle: "Preply 1-on-1 Lesson Plan: 'Travel, Luxury Hotels & Airport Scenarios' (Week 3)",
        duration: "50–60 Minutes",
        level: "Intermediate (B1/B2)",
        studentProfile: "Intermediate ESL learner",
        focus: "Spontaneous travel speaking, polite requests, indirect questions, room upgrades, and handling hotel/airport complaints.",

        timeline: [
          {
            time: "00:00 - 00:10 (5–10 mins)",
            stage: "1. Warm-Up & Travel Scenarios",
            goal: "Break the ice with spontaneous travel experiences.",
            activity: "Ask the student 3 quick warm-up questions:\n1. 'Have you ever had a flight delayed or canceled at an airport?'\n2. 'If you could stay at any luxury hotel in London or Portugal, where would you go?'\n3. 'How do you usually react when something goes wrong at a hotel?'",
            teacherPrompt: "Observe if she uses direct questions ('Can you give me...') or polite indirect questions ('I was wondering if...')."
          },
          {
            time: "00:10 - 00:20 (10 mins)",
            stage: "2. Target Structure: Indirect & Polite Questions",
            goal: "Master the grammar and word order of indirect questions.",
            activity: "Compare direct vs. indirect question structures:\n• Direct: 'Where is the gate?' ➔ Indirect: 'Could you tell me where the gate is?'\n• Direct: 'Is breakfast included?' ➔ Indirect: 'I was wondering if breakfast is included.'",
            teacherPrompt: "Emphasize word order: point out that indirect clauses use normal statement order (subject + verb), NOT inverted question order.",
            phrases: [
              { category: "Indirect & Polite Questions", list: ["I was wondering if you could help me...", "Could you tell me whether the flight is on time?", "Would it be possible to check in early?", "I would really appreciate it if..."] },
              { category: "Hotel Upgrades & Special Requests", list: ["We're celebrating a special occasion, so...", "Is there any chance of an upgrade to a higher floor?", "Could we request a complimentary late checkout?", "Would you mind checking if a room with a view is available?"] },
              { category: "Navigating Airport Scenarios & Flight Delays", list: ["Could you clarify what the delay is regarding?", "What alternative flight options do we have?", "Would you mind assisting me with rebooking?", "Is there a meal voucher or hotel compensation provided?"] },
              { category: "Handling Complaints & Softening Demands", list: ["I’m afraid there seems to be a minor issue with...", "I hate to be a nuisance, but...", "I'd really appreciate it if someone could look into this.", "Could we have this resolved as soon as possible?"] }
            ]
          },
          {
            time: "00:20 - 00:50 (30 mins)",
            stage: "3. Airport & Luxury Hotel Roleplays + Concierge Challenge Game",
            goal: "Practice live conversational diplomacy using visual cards and the Week 3 simulator game.",
            activity: "• Practice 4 Visual Cards (Airport Gate Rebooking, Luxury Check-In, Room Upgrade Request, Softened Hotel Complaint).\n• Play 'The Luxury Traveller's Concierge & Airport Challenge' on the homework portal.\n• Student practices placing tiles on the matrix while transforming direct questions into indirect polite questions.",
            teacherPrompt: "Encourage soft tone of voice and natural pauses: 'I hate to be a nuisance, but... [short pause] ... the air conditioning isn't working properly.'"
          },
          {
            time: "00:50 - 01:00 (5–10 mins)",
            stage: "4. Feedback & Homework Assignment",
            goal: "Review polite phrasing corrections and assign Week 3 homework.",
            activity: "• Praise 2–3 great examples of natural indirect questions.\n• Correct common errors ('Could you tell me where is...' ➔ 'Could you tell me where... is').\n• Assign Week 3 Concierge Challenge & 12 Practice Quizzes.",
            teacherPrompt: "Remind her to complete the 12 homework quizzes and export her Preply report!"
          }
        ],

        teacherTips: [
          {
            title: "Softening Demands & British Diplomacy 🎩",
            desc: "Teach her that British English prefers indirect phrasing over direct commands. Using 'I was wondering if...' makes requests sound polite rather than demanding."
          },
          {
            title: "Indirect Question Word Order Warning ⚠️",
            desc: "Remind her that after 'Could you tell me...' or 'Do you know...', the sentence returns to normal statement order (subject + verb): 'where the lounge is' NOT 'where is the lounge'."
          },
          {
            title: "Portuguese Speaker Transfer Watch 🇵🇹",
            desc: "Watch out for: 'Será que posso...' ➔ 'I was wondering if I could...', 'Queria saber se...' ➔ 'Could you tell me if...', 'Quero outro quarto' ➔ 'Would it be possible to move to another room?'."
          }
        ]
      },

      functionalLanguage: [
        {
          category: "Indirect & Polite Questions",
          ptSubtitle: "Perguntas Indiretas e Polidas 🇵🇹",
          phrases: [
            { text: "I was wondering if you could help me...", pt: "Estava a perguntar-me se me poderia ajudar...", phonetic: "/aɪ wəz ˈwʌndərɪŋ ɪf juː kʊd help miː/" },
            { text: "Could you tell me whether the flight is on time?", pt: "Poderia dizer-me se o voo está a horas?", phonetic: "/kʊd juː tel miː ˈweðər ðə flaɪt ɪz ɒn taɪm/" },
            { text: "Would it be possible to check in early?", pt: "Seria possível fazer o check-in mais cedo?", phonetic: "/wʊd ɪt biː ˈpɒsəbl tə tʃek ɪn ˈɜːli/" },
            { text: "I would really appreciate it if you could...", pt: "Agradeceria imenso se pudesse...", phonetic: "/aɪ wʊd ˈrɪəli əˈpriːʃieɪt ɪt ɪf juː kʊd/" }
          ]
        },
        {
          category: "Hotel Upgrades & Special Requests",
          ptSubtitle: "Upgrades de Quarto e Pedidos Especiais 🇵🇹",
          phrases: [
            { text: "We're celebrating a special occasion, so...", pt: "Estamos a celebrar uma ocasião especial, por isso...", phonetic: "/wɪə selɪˈbreɪtɪŋ ə ˈspeʃl əˈkeɪʒn səʊ/" },
            { text: "Is there any chance of an upgrade to a higher floor?", pt: "Haverá alguma possibilidade de um upgrade para um andar superior?", phonetic: "/ɪz ðeər ˈeni tʃɑːns əv ən ˈʌpɡreɪd tə ə ˈhaɪə flɔː/" },
            { text: "Could we request a complimentary late checkout?", pt: "Poderíamos solicitar um late check-out gratuito?", phonetic: "/kʊd wiː rɪˈkwest ə kɒmplɪˈmentri leɪt ˈtʃekaʊt/" },
            { text: "Would you mind checking if a room with a view is available?", pt: "Importa-se de verificar se há um quarto com vista disponível?", phonetic: "/wʊd juː maɪnd ˈtʃekɪŋ ɪf ə ruːm wɪð ə vjuː ɪz əˈveɪləbl/" }
          ]
        },
        {
          category: "Navigating Airport Scenarios & Flight Delays",
          ptSubtitle: "Aeroporto e Gestão de Atrasos 🇵🇹",
          phrases: [
            { text: "Could you clarify what the delay is regarding?", pt: "Poderia esclarecer qual é a razão do atraso?", phonetic: "/kʊd juː ˈklærɪfaɪ wɒt ðə dɪˈleɪ ɪz rɪˈɡɑːdɪŋ/" },
            { text: "What alternative flight options do we have?", pt: "Que opções alternativas de voo temos?", phonetic: "/wɒt ɔːlˈtɜːnətɪv flaɪt ˈɒpʃnz duː wiː hæv/" },
            { text: "Would you mind assisting me with rebooking?", pt: "Importa-se de me ajudar a remarcar o voo?", phonetic: "/wʊd juː maɪnd əˈsɪstɪŋ miː wɪð riːˈbʊkɪŋ/" },
            { text: "Is there a meal voucher or hotel compensation provided?", pt: "É fornecido um voucher de refeição ou compensação de hotel?", phonetic: "/ɪz ðeər ə miːl ˈvaʊtʃə ɔː həʊˈtel kɒmpenˈseɪʃn prəˈvaɪdɪd/" }
          ]
        },
        {
          category: "Handling Complaints & Softening Demands",
          ptSubtitle: "Reclamações Diplomáticas e Soluções 🇵🇹",
          phrases: [
            { text: "I’m afraid there seems to be a minor issue with...", pt: "Receio que pareça haver um pequeno problema com...", phonetic: "/aɪm əˈfreɪd ðeər siːmz tə biː ə ˈmaɪnər ˈɪʃuː wɪð/" },
            { text: "I hate to be a nuisance, but...", pt: "Detesto ser incómodo/a, mas...", phonetic: "/aɪ heɪt tə biː ə ˈnjuːsns bʌt/" },
            { text: "I'd really appreciate it if someone could look into this.", pt: "Agradeceria imenso se alguém pudesse verificar isto.", phonetic: "/aɪd ˈrɪəli əˈpriːʃieɪt ɪt ɪf ˈsʌmwʌn kʊd lʊk ˈɪntə ðɪs/" },
            { text: "Could we have this resolved as soon as possible?", pt: "Poderíamos ter isto resolvido o mais rápido possível?", phonetic: "/kʊd wiː hæv ðɪs rɪˈzɒlvd æz suːn æz ˈpɒsəbl/" }
          ]
        }
      ],

      visualCards: [
        {
          id: "vis_travel_airport",
          title: "Airport Gate Rebooking & Flight Delays ✈️",
          category: "Category A: Airport Scenarios",
          image: "images/dilemma_travel.jpg",
          badge: "Airport Gate Scenario",
          ptTranslation: "Reagendamento no Aeroporto e Voo Atrasado 🇵🇹",
          description: "Your direct flight from Heathrow to Lisbon has been delayed by 6 hours due to severe weather. Inquire politely about rebooking options and compensation at the customer service desk.",
          targetPhrases: ["Could you tell me whether there are alternative flights?", "I was wondering if you could assist me with rebooking.", "Would it be possible to get a meal voucher?"],
          discussionFlow: {
            step1: "The Inquiry: Ask the gate agent politely about the status of your flight using an indirect question.",
            step2: "The Negotiation: Ask for alternative routes or a partner airline transfer.",
            step3: "The Resolution: Request written confirmation and amenities while you wait."
          }
        },
        {
          id: "vis_travel_hotel",
          title: "Boutique London Hotel Check-In 🏨",
          category: "Category B: Hotel Reception",
          image: "images/soho_cafe.jpg",
          badge: "Luxury Check-in",
          ptTranslation: "Check-In num Hotel de Luxo em Londres 🇵🇹",
          description: "You arrive at a glamorous hotel in Mayfair 3 hours before standard check-in time. Ask politely if your room is ready early or if you can store your luggage.",
          targetPhrases: ["I was wondering if our room might be ready early...", "Would it be possible to leave our luggage at concierge?", "Could you tell me what time the spa opens?"],
          discussionFlow: {
            step1: "The Greeting & Check-in: Introduce yourself and mention your reservation politely.",
            step2: "The Request: Ask about early access or luggage storage without sounding demanding.",
            step3: "The Recommendation: Ask the receptionist for local coffee or lunch spots."
          }
        },
        {
          id: "vis_travel_upgrade",
          title: "Requesting a Room Upgrade & Suite Amenities 🥂",
          category: "Category C: Upgrades & VIP",
          image: "images/afternoon_tea.jpg",
          badge: "VIP Suite Upgrade",
          ptTranslation: "Pedido de Upgrade e Cortesias 🇵🇹",
          description: "You are celebrating a special birthday weekend in London. Ask the front desk manager if there are any complimentary room upgrades or champagne available.",
          targetPhrases: ["We're celebrating a special occasion, so I was wondering...", "Is there any chance of an upgrade to a room with a park view?", "I'd really appreciate it if..."],
          discussionFlow: {
            step1: "The Hook: Mention the special celebration naturally.",
            step2: "The Upgrade Pitch: Inquire politely about higher floor or executive suite availability.",
            step3: "The Follow-Up: Ask about late checkout privileges."
          }
        },
        {
          id: "vis_travel_complaint",
          title: "Handling a Hotel Room Issue & Softening Complaints 🛎️",
          category: "Category D: Problem Solving",
          image: "images/dilemma_house_city.jpg",
          badge: "Hotel Complaint Diplomacy",
          ptTranslation: "Gestão Diplomática de Reclamações no Hotel 🇵🇹",
          description: "It's 11 PM and there is loud street noise outside your window, and the air conditioning is not cooling properly. Call front desk to resolve it diplomatically.",
          targetPhrases: ["I'm afraid there seems to be an issue with...", "I hate to be a nuisance, but...", "Would it be possible to move to a quieter room?"],
          discussionFlow: {
            step1: "The Softened Opening: Express the issue politely without shouting.",
            step2: "The Specific Complaint: Detail the noise and AC problem.",
            step3: "The Solution Request: Ask for a room move or immediate technician visit."
          }
        }
      ],

      conversationCards: [
        {
          id: "card_w3_1",
          category: "Category A: Airport & Flight Scenarios",
          icon: "✈️",
          title: "Unexpected Gate Change & Missed Connection",
          ptTitle: "Mudança de Portão e Voo Perdido 🇵🇹",
          question: "Your flight gate changed with short notice, causing you to miss your connecting flight. Ask customer service for assistance with an indirect question!",
          options: ["Request Next Available Flight", "Ask for Overnight Hotel Voucher"],
          prompt: "Use 'Could you tell me whether...' and 'I was wondering if...'"
        },
        {
          id: "card_w3_2",
          category: "Category A: Airport & Flight Scenarios",
          icon: "🧳",
          title: "Lost Baggage Desk Inquiry at Heathrow",
          ptTitle: "Mala Perdida no Aeroporto de Heathrow 🇵🇹",
          question: "Your suitcase didn't arrive on the baggage carousel. Politely ask the baggage claim officer how to file a trackable claim and request an emergency kit!",
          options: ["File Luggage Tracking Claim", "Request Emergency Essentials Voucher"],
          prompt: "Use 'I would really appreciate it if...' and 'Could you clarify...'"
        },
        {
          id: "card_w3_3",
          category: "Category A: Airport & Flight Scenarios",
          icon: "🪑",
          title: "In-Flight Seat Swap Request",
          ptTitle: "Troca de Lugar no Aviação 🇵🇹",
          question: "You want to sit next to your travel partner during a 9-hour transatlantic flight. Politely ask another passenger or flight attendant if they would mind swapping seats!",
          options: ["Ask Flight Attendant for Help", "Politely Ask Passenger Direct"],
          prompt: "Use 'Would you mind swapping...' and 'I was wondering if...'"
        },
        {
          id: "card_w3_4",
          category: "Category B: Hotel Check-In & Upgrades",
          icon: "🥂",
          title: "Anniversary / Birthday Hotel Room Upgrade",
          ptTitle: "Upgrade de Aniversário no Hotel 🇵🇹",
          question: "You are checking into a boutique hotel for your anniversary. Politely inquire if there are any suite upgrades or high-floor rooms available!",
          options: ["Ask for Executive Suite Upgrade", "Request Welcome Drinks / Champagne"],
          prompt: "Use 'We're celebrating a special occasion...' and 'Is there any chance of...'"
        },
        {
          id: "card_w3_5",
          category: "Category B: Hotel Check-In & Upgrades",
          icon: "🕒",
          title: "Requesting a Late Checkout for an Afternoon Flight",
          ptTitle: "Pedido de Late Check-Out 🇵🇹",
          question: "Your evening flight departs at 8 PM, but standard hotel checkout is 11 AM. Ask reception if you can keep the room until 3 PM!",
          options: ["Request Complimentary Late Checkout", "Ask to Leave Baggage at Concierge"],
          prompt: "Use 'Would it be possible to...' and 'I'd really appreciate it if...'"
        },
        {
          id: "card_w3_6",
          category: "Category B: Hotel Check-In & Upgrades",
          icon: "🥐",
          title: "Early Check-In & Breakfast Options",
          ptTitle: "Check-In Cedo e Pequeno-Almoço 🇵🇹",
          question: "You land in London at 7 AM tired from an overnight flight. Ask reception if an early room is available and where you can enjoy breakfast in the meantime!",
          options: ["Inquire About Early Check-In", "Ask for Breakfast & Luggage Hold"],
          prompt: "Use 'I was wondering if...' and 'Could you tell me...'"
        },
        {
          id: "card_w3_7",
          category: "Category C: Complaints & Diplomacy",
          icon: "🌙",
          title: "Complaining About Room Noise at Night",
          ptTitle: "Reclamação de Barulho Noturno 🇵🇹",
          question: "It's midnight and loud music is coming from the adjacent room. Call reception to report the issue using softened, polite language!",
          options: ["Ask Reception to Call Room", "Request Room Transfer Immediately"],
          prompt: "Use 'I'm afraid there seems to be an issue...' and 'I hate to be a nuisance, but...'"
        },
        {
          id: "card_w3_8",
          category: "Category C: Complaints & Diplomacy",
          icon: "🧾",
          title: "Incorrect Room Bill / Extra Charges Dispute",
          ptTitle: "Erro na Fatura do Hotel 🇵🇹",
          question: "You notice two expensive minibar items on your final checkout bill that you did not consume. Dispute the charges diplomatically at the front desk!",
          options: ["Politely Question Extra Charges", "Request Manager Review"],
          prompt: "Use 'Could you clarify what this charge is for?' and 'I'm afraid there has been a mistake...'"
        },
        {
          id: "card_w3_9",
          category: "Category C: Complaints & Diplomacy",
          icon: "❄️",
          title: "Broken Air Conditioning / Water Temperature",
          ptTitle: "Problema no Ar Condicionado ou Água 🇵🇹",
          question: "The hot water isn't working and the room thermostat is stuck. Ask reception to send a technician or provide an alternative room!",
          options: ["Request Urgent Maintenance Visit", "Ask to Change Rooms Immediately"],
          prompt: "Use 'I'd really appreciate it if someone could look into this...' and 'Could we have this resolved...'"
        },
        {
          id: "card_w3_10",
          category: "Category D: Concierge & Transport",
          icon: "🎭",
          title: "Asking Hotel Concierge for Local Hidden Gems",
          ptTitle: "Dicas Exclusivas do Concierge 🇵🇹",
          question: "You want to avoid crowded tourist traps. Ask the hotel concierge to recommend an authentic London pub and assist with West End theatre tickets!",
          options: ["Request Secret Local Pub Tip", "Ask for West End Theatre Ticket Help"],
          prompt: "Use 'Could you recommend...' and 'Would you mind checking if tickets are available...'"
        }
      ],

      gridGame: {
        title: "🧩 The Luxury Traveller's Concierge & Airport Challenge",
        subtitle: "Master 4 Travel Scenarios across the 4x4 Grid Matrix! Select tiles from your Deck, complete polite indirect question challenges, and ADD them to the Grid!",
        instructions: "Click any available Travel Tile in your deck below. Fill in the missing polite opener or indirect question word to ADD the tile to its matching slot on the Grid. Completing a full row unlocks a Travel Arc Combo (+100 Pts)!",
        badge: "🧩 Week 3 Main Game Homework",
        gridDimensions: { rows: 4, cols: 4 },

        columnsHeader: [
          { key: "opener", label: "💬 1. Polite Opener", pt: "Abertura Polida" },
          { key: "indirect", label: "❓ 2. Indirect Clause", pt: "Pergunta Indireta" },
          { key: "request", label: "🛎️ 3. Main Request", pt: "Pedido Principal" },
          { key: "solution", label: "🤝 4. Resolution", pt: "Solução Diplomática" }
        ],

        arcs: [
          {
            id: "arc_w3_1",
            title: "The Delayed Heathrow Connection ✈️",
            color: "#3a6073",
            tiles: [
              {
                id: "g_w3_1_1",
                row: 0,
                col: 0,
                stage: "Polite Opener",
                connector: "wondering",
                missingWord: "wondering",
                text: "I was ______ if you could assist me with my connecting flight.",
                pt: "Estava a perguntar-me se me poderia ajudar com o meu voo de ligação...",
                audioText: "I was wondering if you could assist me with my connecting flight.",
                options: ["wondering", "wondered", "wonder", "wonders"]
              },
              {
                id: "g_w3_1_2",
                row: 0,
                col: 1,
                stage: "Indirect Clause",
                connector: "whether",
                missingWord: "whether",
                text: "Could you tell me ______ the gate for Lisbon has changed?",
                pt: "Poderia dizer-me se o portão para Lisboa mudou?",
                audioText: "Could you tell me whether the gate for Lisbon has changed?",
                options: ["whether", "weather", "where", "why"]
              },
              {
                id: "g_w3_1_3",
                row: 0,
                col: 2,
                stage: "Main Request",
                connector: "possible",
                missingWord: "possible",
                text: "Would it be ______ to rebook us on the next available flight?",
                pt: "Seria possível remarcar-nos no próximo voo disponível?",
                audioText: "Would it be possible to rebook us on the next available flight?",
                options: ["possible", "possibility", "possibly", "impossible"]
              },
              {
                id: "g_w3_1_4",
                row: 0,
                col: 3,
                stage: "Resolution",
                connector: "appreciate",
                missingWord: "appreciate",
                text: "I would really ______ it if you could provide a meal voucher while we wait.",
                pt: "Agradeceria imenso se nos pudesse fornecer um voucher de refeição enquanto esperamos.",
                audioText: "I would really appreciate it if you could provide a meal voucher while we wait.",
                options: ["appreciate", "appreciated", "appreciation", "appreciating"]
              }
            ]
          },

          {
            id: "arc_w3_2",
            title: "The Boutique Hotel Check-in Upgrade 🏨",
            color: "#c86b7b",
            tiles: [
              {
                id: "g_w3_2_1",
                row: 1,
                col: 0,
                stage: "Polite Opener",
                connector: "celebrating",
                missingWord: "celebrating",
                text: "We are ______ a special occasion during our stay in London!",
                pt: "Estamos a celebrar uma ocasião especial durante a nossa estadia...",
                audioText: "We are celebrating a special occasion during our stay in London!",
                options: ["celebrating", "celebrate", "celebrated", "celebration"]
              },
              {
                id: "g_w3_2_2",
                row: 1,
                col: 1,
                stage: "Indirect Clause",
                connector: "chance",
                missingWord: "chance",
                text: "Is there any ______ of a room upgrade to an executive suite?",
                pt: "Haverá alguma hipótese de um upgrade de quarto para uma suíte executiva?",
                audioText: "Is there any chance of a room upgrade to an executive suite?",
                options: ["chance", "chances", "chanced", "chancing"]
              },
              {
                id: "g_w3_2_3",
                row: 1,
                col: 2,
                stage: "Main Request",
                connector: "mind",
                missingWord: "mind",
                text: "Would you ______ checking if a room with a city view is available?",
                pt: "Importa-se de verificar se há um quarto com vista para a cidade disponível?",
                audioText: "Would you mind checking if a room with a city view is available?",
                options: ["mind", "minds", "minded", "minding"]
              },
              {
                id: "g_w3_2_4",
                row: 1,
                col: 3,
                stage: "Resolution",
                connector: "checkout",
                missingWord: "checkout",
                text: "Could we also request a complimentary late ______ tomorrow afternoon?",
                pt: "Poderíamos também solicitar um late check-out gratuito amanhã à tarde?",
                audioText: "Could we also request a complimentary late checkout tomorrow afternoon?",
                options: ["checkout", "check-in", "checkup", "checking"]
              }
            ]
          },

          {
            id: "arc_w3_3",
            title: "The Noisy Night & Room Move 🛎️",
            color: "#d4af37",
            tiles: [
              {
                id: "g_w3_3_1",
                row: 2,
                col: 0,
                stage: "Polite Opener",
                connector: "afraid",
                missingWord: "afraid",
                text: "I am ______ there seems to be an issue with the street noise outside.",
                pt: "Receio que pareça haver um problema com o barulho da rua...",
                audioText: "I am afraid there seems to be an issue with the street noise outside.",
                options: ["afraid", "fear", "fearing", "scared"]
              },
              {
                id: "g_w3_3_2",
                row: 2,
                col: 1,
                stage: "Indirect Clause",
                connector: "nuisance",
                missingWord: "nuisance",
                text: "I hate to be a ______, but the air conditioning is also not working.",
                pt: "Detesto ser incómodo/a, mas o ar condicionado também não está a funcionar.",
                audioText: "I hate to be a nuisance, but the air conditioning is also not working.",
                options: ["nuisance", "problem", "bothered", "annoyance"]
              },
              {
                id: "g_w3_3_3",
                row: 2,
                col: 2,
                stage: "Main Request",
                connector: "look",
                missingWord: "look",
                text: "I'd really appreciate it if someone could ______ into this right away.",
                pt: "Agradeceria imenso se alguém pudesse verificar isto imediatamente.",
                audioText: "I'd really appreciate it if someone could look into this right away.",
                options: ["look", "looking", "looked", "looks"]
              },
              {
                id: "g_w3_3_4",
                row: 2,
                col: 3,
                stage: "Resolution",
                connector: "resolved",
                missingWord: "resolved",
                text: "Could we have this ______ by moving us to a quieter room?",
                pt: "Poderíamos ter isto resolvido mudando-nos para um quarto mais silencioso?",
                audioText: "Could we have this resolved by moving us to a quieter room?",
                options: ["resolved", "resolving", "resolve", "resolves"]
              }
            ]
          },

          {
            id: "arc_w3_4",
            title: "The VIP Concierge & Theatre Tickets 🎭",
            color: "#2e7d32",
            tiles: [
              {
                id: "g_w3_4_1",
                row: 3,
                col: 0,
                stage: "Polite Opener",
                connector: "wondering",
                missingWord: "wondering",
                text: "I was ______ if you could recommend an authentic local restaurant.",
                pt: "Estava a perguntar-me se nos poderia recomendar um restaurante local autêntico...",
                audioText: "I was wondering if you could recommend an authentic local restaurant.",
                options: ["wondering", "wonder", "wished", "thinking"]
              },
              {
                id: "g_w3_4_2",
                row: 3,
                col: 1,
                stage: "Indirect Clause",
                connector: "where",
                missingWord: "where",
                text: "Could you tell me ______ we can purchase tickets for a West End show?",
                pt: "Poderia dizer-me onde podemos comprar bilhetes para um espetáculo em West End?",
                audioText: "Could you tell me where we can purchase tickets for a West End show?",
                options: ["where", "where is", "where can", "which"]
              },
              {
                id: "g_w3_4_3",
                row: 3,
                col: 2,
                stage: "Main Request",
                connector: "possible",
                missingWord: "possible",
                text: "Would it be ______ to arrange a private taxi for 7 PM tonight?",
                pt: "Seria possível agendar um táxi privado para as 19h de hoje?",
                audioText: "Would it be possible to arrange a private taxi for 7 PM tonight?",
                options: ["possible", "possibility", "able", "capable"]
              },
              {
                id: "g_w3_4_4",
                row: 3,
                col: 3,
                stage: "Resolution",
                connector: "kindness",
                missingWord: "kindness",
                text: "Thank you so much for your assistance and ______!",
                pt: "Muito obrigado/a pela sua ajuda e amabilidade!",
                audioText: "Thank you so much for your assistance and kindness!",
                options: ["kindness", "kind", "kindly", "kinder"]
              }
            ]
          }
        ]
      },

      quizzes: [
        {
          id: "q_w3_1",
          type: "mcq",
          category: "Indirect Question Structure",
          question: "Which of the following is the correct polite indirect question syntax?",
          options: [
            "Could you tell me where the gate is?",
            "Could you tell me where is the gate?",
            "Could you tell me where is gate?",
            "Could you to tell me where gate is?"
          ],
          correct: 0,
          explanation: "In indirect questions, the clause returns to normal statement order (subject + verb): 'where the gate is', NOT inverted 'where is the gate'. 🇵🇹 'Poderia dizer-me onde fica o portão?'"
        },
        {
          id: "q_w3_2",
          type: "fill_blank",
          category: "Polite Rebooking Opener",
          sentence: "When asking customer service for flight help, say: 'I was _____ if you could assist me with rebooking.'",
          correctAnswer: "wondering",
          hint: "Palavra em inglês para 'a perguntar-me / a pensar' (starts with 'w')."
        },
        {
          id: "q_w3_3",
          type: "mcq",
          category: "Hotel Upgrade Request",
          question: "What is the most polite, natural way to inquire about a hotel room upgrade?",
          options: [
            "We're celebrating a special occasion, so I was wondering if any room upgrades are available.",
            "Give us a suite upgrade because it's my birthday.",
            "I want a room upgrade right now on a high floor.",
            "Are you upgrading my room or what?"
          ],
          correct: 0,
          explanation: "Connecting your request to a special occasion and using 'I was wondering if...' is the gold standard for polite English diplomacy! 🇵🇹"
        },
        {
          id: "q_w3_4",
          type: "fill_blank",
          category: "Polite Request Modal",
          sentence: "To ask for extra time in your hotel room, say: 'Would it be _____ to request a late checkout?'",
          correctAnswer: "possible",
          hint: "Palavra em inglês para 'possível' (starts with 'p')."
        },
        {
          id: "q_w3_5",
          type: "mcq",
          category: "Diplomatic Complaint Opening",
          question: "How should you start a conversation when reporting a problem with your hotel room to front desk?",
          options: [
            "I'm afraid there seems to be a minor issue with the air conditioning.",
            "Your air conditioning is terrible and I demand a refund!",
            "Why is the air conditioning broken in this hotel?",
            "Fix my room right this second!"
          ],
          correct: 0,
          explanation: "'I'm afraid there seems to be an issue with...' softens your complaint while making your message crystal clear."
        },
        {
          id: "q_w3_6",
          type: "fill_blank",
          category: "Softening Complaints",
          sentence: "To report a minor inconvenience politely, say: 'I hate to be a _____, but the room next door is very noisy.'",
          correctAnswer: "nuisance",
          hint: "Palavra em inglês para 'incómodo/estorvo' (starts with 'n')."
        },
        {
          id: "q_w3_7",
          type: "mcq",
          category: "Airport Scenarios",
          question: "If your flight is delayed by 5 hours, which indirect question should you ask at the transfer desk?",
          options: [
            "Could you clarify whether meal vouchers or hotel compensation are provided?",
            "Give me money for this delay immediately!",
            "Where is my food right now?",
            "Why did the weather cause a delay?"
          ],
          correct: 0,
          explanation: "'Could you clarify whether...' is the most professional way to inquire about passenger rights and amenities!"
        },
        {
          id: "q_w3_8",
          type: "fill_blank",
          category: "Customer Service Expressions",
          sentence: "When thanking hotel staff for fixing an issue, say: 'I would really _____ your help with this matter.'",
          correctAnswer: "appreciate",
          hint: "Palavra em inglês para 'agradecer / apreciar' (starts with 'a')."
        },
        {
          id: "q_w3_9",
          type: "mcq",
          category: "Direct to Indirect Question Conversion",
          question: "Convert the direct question 'Is breakfast included?' into a polite indirect question:",
          options: [
            "Could you tell me whether breakfast is included?",
            "Could you tell me is breakfast included?",
            "Could you tell me breakfast is included or no?",
            "Do you tell me if is breakfast included?"
          ],
          correct: 0,
          explanation: "Use 'whether' or 'if' + statement order: 'Could you tell me whether breakfast is included?'"
        },
        {
          id: "q_w3_10",
          type: "fill_blank",
          category: "Hotel Reservations",
          sentence: "When booking a hotel room for a honeymoon or birthday, say: 'We are celebrating a special _____.'",
          correctAnswer: "occasion",
          hint: "Palavra em inglês para 'ocasião' (starts with 'o')."
        },
        {
          id: "q_w3_11",
          type: "mcq",
          category: "Concierge Etiquette",
          question: "Which expression is best when asking the concierge for an exclusive local restaurant recommendation?",
          options: [
            "Would you mind recommending a nice local restaurant away from tourist areas?",
            "Tell me where to eat dinner tonight.",
            "Where is the best food in London right now?",
            "I want a table at a 5-star restaurant immediately."
          ],
          correct: 0,
          explanation: "'Would you mind recommending...' shows respect for the concierge's expertise and ensures great service!"
        },
        {
          id: "q_w3_12",
          type: "fill_blank",
          category: "Hotel Billing Disputes",
          sentence: "To politely question an error on your hotel checkout bill, say: 'I'm afraid there has been a ____ on my receipt.'",
          correctAnswer: "mistake",
          hint: "Palavra em inglês para 'erro / engano' (starts with 'm')."
        },
        {
          id: "q_w3_13",
          type: "mcq",
          category: "Afternoon Tea Etiquette",
          question: "What is Devonshire clotted cream traditionally paired with during British afternoon tea?",
          options: [
            "Warm freshly baked scones and strawberry preserve",
            "Savory fried breakfast eggs and bacon",
            "Iced tea and dark chocolate cake",
            "Boiled potatoes and mint sauce"
          ],
          correct: 0,
          explanation: "Devonshire clotted cream is an iconic British treat paired with warm scones and sweet strawberry preserve! 🇵🇹"
        },
        {
          id: "q_w3_14",
          type: "fill_blank",
          category: "Sophisticated Preference Expressions",
          sentence: "To express a natural fondness for a luxury setting, say: 'I must admit, I have a _____ spot for afternoon tea at The Savoy.'",
          correctAnswer: "soft",
          hint: "Expressão em inglês para 'ter um fraquinho por...' ('soft spot')."
        }
      ],

      luxuryVocab: {
        headerTitle: "🫖 Luxury British & Afternoon Tea Vocabulary",
        headerDesc: "Master iconic vocabulary for The Savoy London afternoon tea, Devonshire clotted cream, silver service etiquette, and sophisticated preference phrasing!",
        categories: [
          {
            title: "The Savoy Afternoon Tea & Scone Etiquette 🫖",
            ptTitle: "O Chá da Tarde no Savoy e Etiqueta de Scones 🇵🇹",
            items: [
              {
                term: "The Savoy Afternoon Tea",
                phonetic: "/ðə səˈvɔɪ ˌɑːftəˈnuːn tiː/",
                pt: "O Chá da Tarde no Hotel Savoy 🇵🇹",
                definition: "World-famous British afternoon tea served in the Thames Foyer of The Savoy London since 1889, accompanied by live piano music and traditional silver tea service.",
                example: "We booked a traditional afternoon tea at The Savoy to celebrate our wedding anniversary in London.",
                etiquetteTip: "Always use tea tongs for sugar cubes, and gently stir your tea back-and-forth without clinking the porcelain!"
              },
              {
                term: "Devonshire Clotted Cream & Jam",
                phonetic: "/ˈdevənʃə ˈklɒtɪd kriːm ænd dʒæm/",
                pt: "Creme de Nata Coagulado e Compota 🇵🇹",
                definition: "Ultra-rich, thick golden cream made from unpasteurized cow's milk, paired with warm, freshly baked scones and strawberry preserve.",
                example: "Devonshire clotted cream and homemade strawberry jam are essential for an authentic British afternoon tea.",
                etiquetteTip: "The Devonshire method spreads cream first then jam, while the Cornish method spreads jam first then cream!"
              },
              {
                term: "Loose-Leaf Bespoke Blends",
                phonetic: "/luːs liːf bɪˈspəʊk blendz/",
                pt: "Misturas de Chá Personalizadas em Folha Solta 🇵🇹",
                definition: "Premium loose-leaf tea varieties (such as Earl Grey with bergamot, Assam, or Darjeeling) brewed in a silver teapot with a strainer.",
                example: "Could you recommend a light, aromatic loose-leaf tea to pair exquisitely with our pastries?",
                etiquetteTip: "Pour the tea through a silver strainer into the cup before adding milk if desired."
              },
              {
                term: "Tiered Cake Stand & Finger Sandwiches",
                phonetic: "/tɪəd keɪk stænd ænd ˈfɪŋɡə ˈsænwɪdʒɪz/",
                pt: "Suporte de Bolos e Sanduíches Delicadas 🇵🇹",
                definition: "Delicate crustless savory sandwiches (cucumber & mint, smoked salmon, egg cress) served on the bottom tier of a silver stand.",
                example: "We started with the savory finger sandwiches on the bottom tier before moving to warm scones.",
                etiquetteTip: "Afternoon tea etiquette follows a 3-tier sequence: Savory sandwiches ➔ Warm scones ➔ Sweet pastries!"
              }
            ]
          },

          {
            title: "Luxury Hotels, Fine Dining & Silver Service 🏨",
            ptTitle: "Hotéis de Luxo, Alta Gastronomia e Serviço de Prata 🇵🇹",
            items: [
              {
                term: "Silver Service & Butler Service",
                phonetic: "/ˈsɪlvə ˈsɜːvɪs ænd ˈbʌtlə ˈsɜːvɪs/",
                pt: "Serviço de Prata e Serviço de Mordomo 🇵🇹",
                definition: "Formal British fine-dining service where dishes are presented on silver platters and served directly to guests at their table by private staff.",
                example: "The Savoy suite included 24-hour private butler service and elegant silver service dining.",
                etiquetteTip: "Silver service servers present food from the guest's left side and serve beverages from the right!"
              },
              {
                term: "Complimentary Suite Upgrade",
                phonetic: "/ˌkɒmplɪˈmentri swiːt ˈʌpɡreɪd/",
                pt: "Upgrade Gratuito para Suíte 🇵🇹",
                definition: "A complimentary room enhancement provided by luxury hotel management for special occasions, loyal guests, or VIP stays.",
                example: "The front desk manager kindly offered a complimentary suite upgrade with champagne for our stay.",
                etiquetteTip: "Politely mention your special occasion during check-in using 'I was wondering if any room upgrades might be available...'"
              },
              {
                term: "Head Concierge & VIP Bookings",
                phonetic: "/hed kɒnˈsiɛərʒ ænd ˌviː aɪ ˈpiː ˈbʊkɪŋz/",
                pt: "Chefe de Concierge e Reservas VIP 🇵🇹",
                definition: "Personalized expert assistance from the hotel head concierge to secure sold-out West End theatre tickets or Michelin-starred tables.",
                example: "The head concierge at the hotel managed to reserve a prime table at the Savoy Grill for dinner.",
                etiquetteTip: "Hotel concierges wear crossed gold keys ('Les Clefs d'Or') on their lapels as a mark of elite global expertise!"
              },
              {
                term: "Smart Casual Dress Code",
                phonetic: "/smɑːt ˈkæʒuəl dres kəʊd/",
                pt: "Código de Vestuário Elegante (Smart Casual) 🇵🇹",
                definition: "Elegant attire required at luxury British venues (collared shirts, jackets, elegant dresses; no sportswear or trainers allowed).",
                example: "Please note that afternoon tea in the Thames Foyer requires smart casual dress code, so jackets are recommended.",
                etiquetteTip: "When in doubt at luxury Mayfair or Soho venues, dress slightly more formal than casual!"
              }
            ]
          },

          {
            title: "Sophisticated Expressions of Preference 🍸",
            ptTitle: "Expressar Preferências com Elegância e Sofisticação 🇵🇹",
            items: [
              {
                term: "I have a soft spot for...",
                phonetic: "/aɪ hæv ə sɒft spɒt fɔː/",
                pt: "Tenho um fraquinho por... 🇵🇹",
                definition: "A natural, polite British expression used to describe a special fondness for a food, drink, or luxury tradition.",
                example: "I must admit, I have a soft spot for warm scones topped with Devonshire clotted cream and strawberry jam.",
                etiquetteTip: "Use this phrase to express personal taste charmingly during social dining conversations!"
              },
              {
                term: "To pair exquisitely with...",
                phonetic: "/tə peər ɪkˈskwɪzɪtli wɪð/",
                pt: "Harmonizar perfeitamente com... 🇵🇹",
                definition: "An elegant phrase used when combining fine teas, champagne, or wines with complementary savory or sweet courses.",
                example: "This chilled glass of pink champagne pairs exquisitely with our smoked salmon finger sandwiches.",
                etiquetteTip: "Great phrase for recommending food & drink pairings to friends or dining guests!"
              },
              {
                term: "An absolute staple of British luxury",
                phonetic: "/ən ˈæbsəluːt ˈsteɪpl əv ˈbrɪtɪʃ ˈlʌkʃəri/",
                pt: "Um clássico absoluto do luxo britânico 🇵🇹",
                definition: "Description for an iconic, timeless British tradition or legendary venue.",
                example: "Enjoying afternoon tea at The Savoy in London is an absolute staple of British luxury hospitality.",
                etiquetteTip: "Use 'staple of' to highlight traditional cultural highlights in travel discussions!"
              },
              {
                term: "Indulge in a spot of afternoon tea",
                phonetic: "/ɪnˈdʌldʒ ɪn ə spɒt əv ˌɑːftəˈnuːn tiː/",
                pt: "Deliciar-se com um chá da tarde 🇵🇹",
                definition: "A classic British phrasing meaning to treat oneself to a relaxing, delicious afternoon break.",
                example: "After exploring London's art galleries, we decided to indulge in a spot of afternoon tea.",
                etiquetteTip: "'A spot of tea / lunch' is a cozy, quintessential British colloquialism!"
              }
            ]
          }
        ]
      }
    },

    4: {
      lessonTitle: "Gastronomy, Traditional British Food & Social Dining: Sensory Describing Words & Pub Classics",
      targetLevel: "Intermediate (B1/B2)",
      duration: "50–60 minutes",
      nativeLanguage: "Portuguese 🇵🇹",
      focus: "Mastering sensory describing words (textures, flavors, aromas), ordering food & drinks in traditional British pubs & fine dining restaurants, describing iconic English culinary classics (Sunday Roast, Fish & Chips, Full English, Sticky Toffee Pudding, Savory Meat Pies), making food & drink recommendations, and giving polite dining feedback.",

      teacherLessonPlan: {
        lessonTitle: "Preply 1-on-1 Lesson Plan: 'Gastronomy, Traditional British Food & Social Dining' (Week 4)",
        duration: "50–60 Minutes",
        level: "Intermediate (B1/B2)",
        studentProfile: "Intermediate ESL learner",
        focus: "Sensory adjectives (textures & flavors), British pub ordering etiquette, traditional English dishes, food recommendations, and descriptive dining feedback.",

        timeline: [
          {
            time: "00:00 - 00:10 (5–10 mins)",
            stage: "1. Warm-Up & Culinary Memories",
            goal: "Break the ice with spontaneous food experiences and discuss perceptions of British cuisine.",
            activity: "Ask the student 3 quick warm-up questions:\n1. 'What is your ultimate favorite comfort food when the weather is cold?'\n2. 'Have you ever tried any traditional British dishes like Fish & Chips, Sunday Roast, or English Breakfast?'\n3. 'When you go to a restaurant, what makes a meal truly memorable for you — the flavors, textures, or atmosphere?'",
            teacherPrompt: "Note whether she uses generic words like 'good' or 'delicious', and introduce richer descriptive adjectives (*succulent*, *velvety*, *crisp*, *hearty*)."
          },
          {
            time: "00:10 - 00:20 (10 mins)",
            stage: "2. Target Structure: Sensory Describing Words & Descriptive Verbs",
            goal: "Equip student with precise sensory adjectives for textures, taste profiles, and temperature.",
            activity: "Explore 3 core sensory categories with comparisons:\n• Textures: *crispy* (crocante) vs *flaky* (folhado) vs *succulent/tender* (suculento) vs *velvety* (aveludado) vs *stodgy* (consistente/pesado).\n• Flavours: *savoury* (salgado/aromático) vs *tangy/zesty* (cítrico/ácido) vs *moreish* (tão bom que apetece continuar a comer) vs *rich* (intenso/cremoso).\n• Sensory Verbs: 'It tastes of...', 'It has a subtle hint of...', 'It pairs exquisitely with...', 'It's served piping hot...'",
            teacherPrompt: "Drill the difference between 'savoury' (non-sweet dish) and 'salty' (overly salty). Teach Portuguese speakers that 'salgado' in English is 'savoury' when describing savory dishes!",
            phrases: [
              { category: "Describing Flavours, Aromas & Textures", list: ["It has a wonderfully crisp crust and a velvety, melt-in-the-mouth texture.", "The gravy is delightfully rich with a subtle hint of rosemary.", "It's exceptionally savoury and seasoned to absolute perfection.", "This dessert is so moreish, I couldn't stop eating it!"] },
              { category: "Ordering in Traditional British Pubs & Restaurants", list: ["Could we get a table for two by the window, please?", "I'll have the traditional Sunday roast with all the trimmings, please.", "What would you recommend for someone who loves hearty comfort food?", "Could I have the rich onion gravy served on the side, please?"] },
              { category: "Food & Drink Pairings and Recommendations", list: ["This golden, crispy fish and chips pairs brilliantly with a chilled pint of ale.", "The sharp mature English cheddar cuts through the rich sweetness of the onion chutney.", "If you have a sweet tooth, the warm sticky toffee pudding is an absolute must-try.", "It's slow-cooked for eight hours and washed down wonderfully with sparkling cider."] },
              { category: "Compliments, Preferences & Dining Feedback", list: ["My compliments to the chef, the roast beef was cooked to absolute perfection!", "I must admit, British comfort food is much more flavorful and hearty than I expected.", "I'm afraid the soup is a bit lukewarm, could you please warm it up for me?", "Could we please get the bill whenever you have a moment?"] }
            ]
          },
          {
            time: "00:20 - 00:50 (30 mins)",
            stage: "3. Pub Ordering Roleplays, Visual Cards & The Food Critic Grid Game",
            goal: "Practice live food descriptions, pub ordering dialogue, and play the Week 4 Food Critic Game.",
            activity: "• Practice 4 Visual Cards (Historic Pub Sunday Roast, Seaside Fish & Chips, Afternoon Sticky Toffee Pudding, Borough Market Cheese Tasting).\n• Roleplay ordering at a traditional British pub counter ('Can I open a tab for table 14?').\n• Play 'The London Food Critic & Gastronomy Challenge' on the homework portal to build 4 culinary story reviews.",
            teacherPrompt: "Encourage vivid multisensory descriptions: 'Describe the crunch of the batter, the steam rising from the fish, and the tangy bite of the tartar sauce!'"
          },
          {
            time: "00:50 - 01:00 (5–10 mins)",
            stage: "4. Feedback & Homework Assignment",
            goal: "Consolidate sensory vocabulary corrections and assign Week 4 homework.",
            activity: "• Praise 2–3 expressive food adjectives used during roleplays.\n• Review common false friends ('salgado' ➔ savory vs salty, 'gorduroso' ➔ rich/buttery vs greasy).\n• Assign Week 4 Food Critic Grid Challenge & 14 Practice Quizzes.",
            teacherPrompt: "Remind the student to listen to British audio pronunciations and export her Preply report!"
          }
        ],

        teacherTips: [
          {
            title: "Elevating Food Vocabulary Beyond 'Good' & 'Delicious' 🌟",
            desc: "Help the student replace repetitive words with nuanced sensory vocabulary: replace 'delicious' with *scrumptious*, *moreish*, *mouth-watering*, *heavenly*, or *succulent*."
          },
          {
            title: "British Pub Culture & Ordering at the Bar 🍺",
            desc: "Explain that in classic British pubs, there is no table service. Guests find a table, note the table number, walk to the bar to order drinks and food, and pay or open a tab."
          },
          {
            title: "Portuguese Speaker Transfer Watch 🇵🇹",
            desc: "Watch out for: 'salgado' ➔ *savoury* (NOT salty), 'gorduroso' (when positive) ➔ *rich/buttery* (greasy sounds unappetizing), 'pesado/consistente' ➔ *hearty/stodgy*, 'gostoso' ➔ *moreish/scrumptious*."
          }
        ]
      },

      functionalLanguage: [
        {
          category: "Describing Flavours, Aromas & Textures",
          ptSubtitle: "Perfis de Sabor, Aromas e Texturas 🇵🇹",
          phrases: [
            { text: "It has a wonderfully crisp crust and a velvety, melt-in-the-mouth texture.", pt: "Tem uma crosta maravilhosamente crocante e uma textura aveludada que se derrete na boca.", phonetic: "/ɪt hæz ə ˈwʌndəfəli krɪsp krʌst ænd ə ˈvelvəti melt ɪn ðə maʊθ ˈtekstʃə/" },
            { text: "The gravy is delightfully rich with a subtle hint of rosemary and garlic.", pt: "O molho é deliciosamente encorpado com um toque subtil de alecrim e alho.", phonetic: "/ðə ˈɡreɪvi ɪz dɪˈlaɪtfəli rɪtʃ wɪð ə ˈsʌtl hɪnt əv ˈrəʊzməri ænd ˈɡɑːlɪk/" },
            { text: "It's exceptionally savoury and seasoned to absolute perfection.", pt: "É excecionalmente saboroso e temperado na perfeição absoluta.", phonetic: "/ɪts ɪkˈsepʃənəli ˈseɪvəri ænd ˈsiːznd tə ˈæbsəluːt pəˈfekʃn/" },
            { text: "This dessert is so moreish, I couldn't stop eating it!", pt: "Esta sobremesa é tão viciante e deliciosa que não consegui parar de comer!", phonetic: "/ðɪs dɪˈzɜːt ɪz səʊ ˈmɔːrɪʃ aɪ ˈkʊdnt stɒp ˈiːtɪŋ ɪt/" }
          ]
        },
        {
          category: "Ordering in Traditional British Pubs & Restaurants",
          ptSubtitle: "Pedir em Pubs Tradicionais e Restaurantes 🇵🇹",
          phrases: [
            { text: "Could we get a table for two by the window, please?", pt: "Poderíamos ter uma mesa para dois junto à janela, por favor?", phonetic: "/kʊd wiː ɡet ə ˈteɪbl fə tuː baɪ ðə ˈwɪndəʊ pliːz/" },
            { text: "I'll have the traditional Sunday roast with all the trimmings, please.", pt: "Vou querer o assado de domingo tradicional com todos os acompanhamentos, por favor.", phonetic: "/aɪl hæv ðə trəˈdɪʃənl ˈsʌndeɪ rəʊst wɪð ɔːl ðə ˈtrɪmɪŋz pliːz/" },
            { text: "What would you recommend for someone who loves hearty comfort food?", pt: "O que recomendaria para quem adora comida reconfortante e consistente?", phonetic: "/wɒt wʊd juː rekəˈmend fə ˈsʌmwʌn huː lʌvz ˈhɑːti ˈkʌmfət fuːd/" },
            { text: "Could I have the rich onion gravy served on the side, please?", pt: "Poderia trazer o molho encorpado de cebola à parte, por favor?", phonetic: "/kʊd aɪ hæv ðə rɪtʃ ˈʌnjən ˈɡreɪvi sɜːvd ɒn ðə saɪd pliːz/" }
          ]
        },
        {
          category: "Food & Drink Pairings and Recommendations",
          ptSubtitle: "Harmonizações e Recomendações Gastronómicas 🇵🇹",
          phrases: [
            { text: "This golden, crispy fish and chips pairs brilliantly with a chilled pint of ale.", pt: "Este peixe com batatas dourado e estaladiço combina brilhantemente com uma cerveja artesanal fresca.", phonetic: "/ðɪs ˈɡəʊldən ˈkrɪspi fɪʃ ænd tʃɪps peəz ˈbrɪljəntli wɪð ə tʃɪld paɪnt əv eɪl/" },
            { text: "The sharp mature English cheddar cuts through the rich sweetness of the onion chutney.", pt: "O queijo cheddar inglês curado equilibra a doçura rica do chutney de cebola.", phonetic: "/ðə ʃɑːp məˈtʃʊə ˈɪŋɡlɪʃ ˈtʃedə kʌts θruː ðə rɪtʃ ˈswiːtnəs əv ðɪ ˈʌnjən ˈtʃʌtni/" },
            { text: "If you have a sweet tooth, the warm sticky toffee pudding is an absolute must-try.", pt: "Se é apreciador de doces, o bolo quente com molho de caramelo toffee é de prova obrigatória.", phonetic: "/ɪf juː hæv ə swiːt tuːθ ðə wɔːm ˈstɪki ˈtɒfi ˈpʊdɪŋ ɪz ən ˈæbsəluːt mʌst traɪ/" },
            { text: "It's slow-cooked for eight hours and washed down wonderfully with sparkling cider.", pt: "É cozinhado lentamente durante oito horas e acompanha às mil maravilhas com sidra espumante.", phonetic: "/ɪts sləʊ kʊkt fər eɪt ˈaʊəz ænd wɒʃt daʊn ˈwʌndəfəli wɪð ˈspɑːklɪŋ ˈsaɪdə/" }
          ]
        },
        {
          category: "Compliments, Preferences & Dining Feedback",
          ptSubtitle: "Elogios, Preferências e Feedback ao Restaurante 🇵🇹",
          phrases: [
            { text: "My compliments to the chef, the roast beef was cooked to absolute perfection!", pt: "Os meus parabéns ao chef, o rosbife estava cozinhado na perfeição absoluta!", phonetic: "/maɪ ˈkɒmplɪmənts tə ðə ʃef ðə rəʊst biːf wəz kʊkt tə ˈæbsəluːt pəˈfekʃn/" },
            { text: "I must admit, British comfort food is much more flavorful and hearty than I expected.", pt: "Devo confessar que a comida tradicional britânica é muito mais saborosa e aconchegante do que esperava.", phonetic: "/aɪ mʌst ədˈmɪt ˈbrɪtɪʃ ˈkʌmfət fuːd ɪz mʌtʃ mɔː ˈfleɪvəfʊl ænd ˈhɑːti ðæn aɪ ɪkˈspektɪd/" },
            { text: "I'm afraid the soup is a bit lukewarm, could you please warm it up for me?", pt: "Receio que a sopa esteja um pouco morna, poderia aquecê-la um pouco, por favor?", phonetic: "/aɪm əˈfreɪd ðə suːp ɪz ə bɪt ˌluːkˈwɔːm kʊd juː pliːz wɔːm ɪt ʌp fə miː/" },
            { text: "Could we please get the bill whenever you have a moment?", pt: "Poderia trazer a conta quando tiver um momento, por favor?", phonetic: "/kʊd wiː pliːz ɡet ðə bɪl wenˈevə juː hæv ə ˈməʊmənt/" }
          ]
        }
      ],

      visualCards: [
        {
          id: "vis_food_pub_roast",
          title: "Historic British Pub Sunday Roast 🥩",
          category: "Category A: Pub Classics",
          image: "images/succulent_sunday_roast.jpg",
          badge: "Sunday Lunch Tradition",
          ptTranslation: "O Tradicional Almoço de Domingo no Pub Britânico 🇵🇹",
          description: "You are having Sunday lunch at a cozy 18th-century pub in Hampstead. The plate arrives piled high with roast beef, crispy roasted potatoes, airy Yorkshire puddings, and rich savory onion gravy.",
          targetPhrases: ["I'll have the traditional Sunday roast with all the trimmings.", "The beef is wonderfully succulent and the roasties are incredibly crispy!", "Could we get extra gravy for the Yorkshire puddings, please?"],
          discussionFlow: {
            step1: "The Order at the Bar: Give the bartender your table number and order the roast beef with all the trimmings.",
            step2: "The Sensory Food Review: Describe the textures (crispy potatoes, tender succulent beef, fluffy pudding) and rich savory aromas.",
            step3: "The Compliment & Drink Pairing: Recommend a pint of dark ale or smooth red wine to pair with the meal."
          }
        },
        {
          id: "vis_food_fish_chips",
          title: "Seaside Beer-Battered Fish & Chips 🐟",
          category: "Category B: British Classics",
          image: "images/crispy_fish_chips.jpg",
          badge: "Iconic Fish & Chips",
          ptTranslation: "Peixe Frito Panado e Batatas à Beira-Mar 🇵🇹",
          description: "You're at a famous seaside fish & chip shop in Brighton. You're served piping hot, golden beer-battered Atlantic cod, thick-cut chunky chips, tangy tartar sauce, and a side of mushy peas.",
          targetPhrases: ["The batter is exceptionally golden, light, and crispy on the outside.", "The cod inside is flaky, moist, and steaming hot.", "A splash of malt vinegar and tangy tartar sauce cuts through the richness beautifully."],
          discussionFlow: {
            step1: "The Order & Condiments: Ask for fresh cod, chunky chips, tartar sauce, malt vinegar, and mushy peas.",
            step2: "The Texture Breakdown: Contrast the crunchy outer batter with the delicate, flaky white fish inside.",
            step3: "The Verdict: Explain why this classic comfort food is so moreish and satisfying."
          }
        },
        {
          id: "vis_food_sticky_toffee",
          title: "Warm Sticky Toffee Pudding & Clotted Cream 🍮",
          category: "Category C: British Desserts",
          image: "images/sticky_toffee_pudding.jpg",
          badge: "Ultimate Comfort Dessert",
          ptTranslation: "Bolo Quente com Molho Toffee e Creme 🇵🇹",
          description: "After a hearty main course, the waiter brings out Britain's most beloved dessert: a warm, dark sponge cake made with dates, drenched in velvety butterscotch toffee sauce and topped with clotted cream.",
          targetPhrases: ["If you have a sweet tooth, this sticky toffee pudding is absolute perfection.", "The warm butterscotch sauce is decadently rich and velvety smooth.", "It creates a divine melt-in-the-mouth sensation when paired with cold vanilla ice cream."],
          discussionFlow: {
            step1: "The Dessert Decision: Persuade your dining partner to share or order this famous British dessert.",
            step2: "The Tasting Experience: Describe the contrast between the warm date sponge and chilled clotted cream.",
            step3: "The Recommendation: Give your final verdict and explain why it's the king of British comfort puddings."
          }
        },
        {
          id: "vis_food_borough_market",
          title: "Borough Market Artisan Cheeses & Meat Pies 🧀",
          category: "Category D: Market Tasting",
          image: "images/soho_cafe.jpg",
          badge: "Gourmet Street Food",
          ptTranslation: "Queijos Artesanais e Empadas no Borough Market 🇵🇹",
          description: "You are exploring London's bustling Borough Market. You stop at an artisan cheesemonger offering samples of sharp mature Cheddar, creamy Stilton, and freshly baked flaky steak & ale pies.",
          targetPhrases: ["This mature farmhouse cheddar has a delightfully crumbly texture and robust, sharp flavour.", "The steak and ale pie has a buttery, flaky crust with slow-braised tender beef.", "It pairs exquisitely with sweet apple chutney and crusty sourdough bread."],
          discussionFlow: {
            step1: "The Artisan Inquiry: Ask the market vendor about the aging process and flavor notes of the cheeses.",
            step2: "The Sensory Tasting: Sample the sharp cheddar and savory pie, comparing the textures and aromas.",
            step3: "The Selection: Choose your favorite items to take home for a traditional Ploughman's lunch."
          }
        }
      ],

      conversationCards: [
        {
          id: "card_w4_1",
          category: "Category A: British Pub Classics",
          icon: "🍳",
          title: "The Ultimate Full English Breakfast vs Continental Brunch",
          ptTitle: "Pequeno-Almoço Inglês Completo vs Brunch 🇵🇹",
          question: "Would you rather have a hearty 'Full Monty' English breakfast (crispy bacon, fried eggs, Cumberland sausages, baked beans, black pudding, buttered toast) or a light Continental brunch?",
          options: ["Hearty Full English with All the Trimmings", "Light Continental Pastries & Fresh Fruit"],
          prompt: "Use 'piping hot', 'savory', 'hearty', and 'seasoned to perfection'."
        },
        {
          id: "card_w4_2",
          category: "Category A: British Pub Classics",
          icon: "🥩",
          title: "The Sunday Roast: Beef, Lamb, or Vegetarian Wellington?",
          ptTitle: "O Assado de Domingo Perfeito 🇵🇹",
          question: "When ordering a traditional British Sunday Roast, which main centerpiece do you prefer, and how important are crispy roast potatoes and towering Yorkshire puddings?",
          options: ["Succulent Roast Beef & Horseradish Cream", "Tender Roast Lamb with Mint Sauce & Gravy"],
          prompt: "Use 'succulent', 'velvety onion gravy', 'crisp on the outside', and 'fluffy on the inside'."
        },
        {
          id: "card_w4_3",
          category: "Category A: British Pub Classics",
          icon: "🐟",
          title: "Fish and Chips: Seaside Chip Shop vs Gastro-pub",
          ptTitle: "Fish & Chips: Tradicional vs Gourmet 🇵🇹",
          question: "Do you prefer eating golden battered fish and chunky chips wrapped in paper on a seaside pier, or dining at an upscale London gastro-pub with gourmet mushy peas and craft ale?",
          options: ["Authentic Seaside Paper-Wrapped Chippy", "Upscale London Gastro-Pub Experience"],
          prompt: "Use 'crispy beer batter', 'flaky white cod', 'tangy tartar sauce', and 'washed down with'."
        },
        {
          id: "card_w4_4",
          category: "Category B: Pub Culture & Etiquette",
          icon: "🍺",
          title: "Ordering at the Pub Bar Counter & Buying Rounds",
          ptTitle: "Pedir ao Balcão do Pub e 'Rounds' 🇵🇹",
          question: "In Britain, you must walk to the bar to order drinks and food. You are with 4 friends at a pub: roleplay ordering a round of drinks and placing food orders for Table 7!",
          options: ["Step up to the Bar & Open a Tab", "Order Cask Ales & Sunday Roasts for the Table"],
          prompt: "Use 'Could I get a pint of...', 'Can we open a tab for Table 7?', and 'What would you recommend?'"
        },
        {
          id: "card_w4_5",
          category: "Category C: British Desserts & Sweets",
          icon: "🍮",
          title: "The King of Desserts: Sticky Toffee Pudding vs Apple Crumble",
          ptTitle: "Pudim Toffee vs Crumble de Maçã 🇵🇹",
          question: "If you could only choose one traditional British hot pudding for the rest of your life, would you pick warm Sticky Toffee Pudding with clotted cream or Apple & Blackberry Crumble with hot vanilla custard?",
          options: ["Warm Sticky Toffee Pudding with Toffee Sauce", "Apple & Blackberry Crumble with Piping Hot Custard"],
          prompt: "Use 'drenched in velvety sauce', 'melt-in-the-mouth', 'comforting', and 'moreish'."
        },
        {
          id: "card_w4_6",
          category: "Category C: British Desserts & Sweets",
          icon: "🍓",
          title: "Summer Classic: Eton Mess & Strawberries and Cream",
          ptTitle: "Eton Mess e Morangos com Natas 🇵🇹",
          question: "Eton Mess is a delightful summer dessert made with crushed crunchy meringue, fresh sweet strawberries, and whipped double cream. Describe why this texture combination is so irresistible!",
          options: ["Describe Crunchy Meringue & Soft Whipped Cream", "Compare with Portuguese Traditional Desserts"],
          prompt: "Use 'crunchy vs silky', 'tangy and sweet', 'indulgent', and 'an absolute delight'."
        },
        {
          id: "card_w4_7",
          category: "Category D: Cheese & Savoury Delicacies",
          icon: "🧀",
          title: "The British Cheese Board: Mature Cheddar vs Stilton Blue",
          ptTitle: "Tábua de Queijos Britânicos 🇵🇹",
          question: "British cheese making is famous for sharp cave-aged Somerset Cheddar and pungent, creamy Stilton blue cheese. How would you describe these intense flavor profiles to a foreign guest?",
          options: ["Sharp Crumbly Mature Farmhouse Cheddar", "Creamy Pungent Blue Stilton with Port Wine"],
          prompt: "Use 'crumbly', 'pungent and robust', 'cuts through the sweetness', and 'pairs exquisitely with'."
        },
        {
          id: "card_w4_8",
          category: "Category D: Cheese & Savoury Delicacies",
          icon: "🥧",
          title: "Traditional British Meat Pies: Steak & Ale vs Shepherd's Pie",
          ptTitle: "Empadas Tradicionais e Empadão Inglês 🇵🇹",
          question: "On a rainy autumn day in London, you visit a historic pie shop in Covent Garden. Inquire about their homemade Steak & Ale pie with golden puff pastry versus their slow-baked Shepherd's pie!",
          options: ["Flaky Golden Steak & Ale Puff Pastry Pie", "Hearty Shepherd's Pie with Creamy Mash Potato Topping"],
          prompt: "Use 'slow-cooked tender meat', 'flaky golden crust', 'buttery mash', and 'comfort food staple'."
        },
        {
          id: "card_w4_9",
          category: "Category B: Pub Culture & Etiquette",
          icon: "🍽️",
          title: "Handling a Restaurant Dining Issue Diplomatically",
          ptTitle: "Resolver um Problema no Restaurante com Diplomacia 🇵🇹",
          question: "Your Sunday roast arrives at the table, but the roast beef is slightly overdone and the vegetable soup is lukewarm. Call the server over and explain the issue politely without causing a scene!",
          options: ["Politely Request Warmer Soup & Fresher Cut", "Inquire if the Chef can Reheat the Broth"],
          prompt: "Use 'I'm afraid there seems to be a minor issue...', 'It's a bit lukewarm', and 'Would it be possible to...'"
        },
        {
          id: "card_w4_10",
          category: "Category B: Pub Culture & Etiquette",
          icon: "🌟",
          title: "The 3-Course British Gastronomy Recommendation Challenge",
          ptTitle: "Recomendar um Menu de 3 Pratos a um Amigo 🇵🇹",
          question: "A friend from Portugal is visiting London for the first time and claims 'British food is boring'. Recommend a stunning 3-course traditional dinner with drinks that will prove them completely wrong!",
          options: ["Curate the Ultimate British Pub Tasting Menu", "Recommend Fine-Dining London Gastro-Experience"],
          prompt: "Use 'starter / main / dessert', 'bursting with flavour', 'seasoned to perfection', and 'an unforgettable feast'."
        }
      ],

      gridGame: {
        title: "🧩 The London Food Critic & Gastronomy Challenge",
        subtitle: "Step into the shoes of an acclaimed London Food Critic! Select culinary tiles, master sensory describing words, and ADD them to your 4x4 Gastronomy Review Board!",
        instructions: "Click any available Food Tile in your deck below. Fill in the missing sensory adjective, texture descriptor, or pairing term to ADD the tile to its matching slot on the Grid. Completing a full 4-tile row unlocks a Culinary Arc Combo (+100 Pts)!",
        badge: "🧩 Week 4 Main Game Homework",
        gridDimensions: { rows: 4, cols: 4 },

        columnsHeader: [
          { key: "choice", label: "🍽️ 1. Course & Choice", pt: "Prato / Curso Gastronómico" },
          { key: "sensory", label: "✨ 2. Sensory Adjective", pt: "Adjetivo Sensorial" },
          { key: "texture", label: "👅 3. Flavor & Texture", pt: "Perfil de Sabor e Textura" },
          { key: "verdict", label: "⭐ 4. Pairing & Verdict", pt: "Harmonização e Veredito" }
        ],

        arcs: [
          {
            id: "arc_w4_1",
            title: "The Iconic Sunday Roast Feast 🥩",
            color: "#c86b7b",
            tiles: [
              {
                id: "g_w4_1_1",
                row: 0,
                col: 0,
                stage: "Course & Choice",
                connector: "traditional",
                missingWord: "traditional",
                text: "The Sunday roast is a ______ British culinary feast served with all the trimmings.",
                pt: "O assado de domingo é um banquete culinário britânico tradicional servido com todos os acompanhamentos.",
                audioText: "The Sunday roast is a traditional British culinary feast served with all the trimmings.",
                options: ["traditional", "tradition", "traditionally", "traditioned"]
              },
              {
                id: "g_w4_1_2",
                row: 0,
                col: 1,
                stage: "Sensory Adjective",
                connector: "succulent",
                missingWord: "succulent",
                text: "The slow-roasted prime beef was tender, juicy, and remarkably ______ in every single bite.",
                pt: "A carne assada lentamente estava tenra, suculenta e notavelmente saborosa em cada garfada.",
                audioText: "The slow-roasted prime beef was tender, juicy, and remarkably succulent in every single bite.",
                options: ["succulent", "succulence", "succulently", "succor"]
              },
              {
                id: "g_w4_1_3",
                row: 0,
                col: 2,
                stage: "Flavor & Texture",
                connector: "velvety",
                missingWord: "velvety",
                text: "The towering Yorkshire pudding was smothered in a rich, ______ caramelized onion gravy.",
                pt: "O pudim de Yorkshire foi coberto por um molho de cebola caramelizada rico e aveludado.",
                audioText: "The towering Yorkshire pudding was smothered in a rich, velvety caramelized onion gravy.",
                options: ["velvety", "velvet", "velveteen", "velvets"]
              },
              {
                id: "g_w4_1_4",
                row: 0,
                col: 3,
                stage: "Pairing & Verdict",
                connector: "perfection",
                missingWord: "perfection",
                text: "The golden roast potatoes were crisp outside, fluffy inside, and seasoned to absolute ______.",
                pt: "As batatas assadas douradas estavam crocantes por fora, macias por dentro e temperadas na perfeição absoluta.",
                audioText: "The golden roast potatoes were crisp outside, fluffy inside, and seasoned to absolute perfection.",
                options: ["perfection", "perfect", "perfected", "perfecting"]
              }
            ]
          },

          {
            id: "arc_w4_2",
            title: "The Classic Seaside Fish & Chips Supper 🐟",
            color: "#3a6073",
            tiles: [
              {
                id: "g_w4_2_1",
                row: 1,
                col: 0,
                stage: "Course & Choice",
                connector: "piping",
                missingWord: "piping",
                text: "We were served a ______ hot basket of freshly fried Atlantic cod and chunky chips.",
                pt: "Serviram-nos uma cesta a fumegar de tão quente de bacalhau fresco e batatas aos cubos.",
                audioText: "We were served a piping hot basket of freshly fried Atlantic cod and chunky chips.",
                options: ["piping", "pipe", "piped", "piper"]
              },
              {
                id: "g_w4_2_2",
                row: 1,
                col: 1,
                stage: "Sensory Adjective",
                connector: "crispy",
                missingWord: "crispy",
                text: "The beer-batter coating was exceptionally golden, light, and ______ on the outside.",
                pt: "O polme de cerveja estava excecionalmente dourado, leve e crocante por fora.",
                audioText: "The beer-batter coating was exceptionally golden, light, and crispy on the outside.",
                options: ["crispy", "crispiness", "crisped", "crispen"]
              },
              {
                id: "g_w4_2_3",
                row: 1,
                col: 2,
                stage: "Flavor & Texture",
                connector: "tangy",
                missingWord: "tangy",
                text: "The moist, flaky cod tasted sublime dipped into ______ homemade tartar sauce.",
                pt: "O peixe húmido e em lascas soube sublimemente mergulhado no molho tártaro caseiro cítrico e fresco.",
                audioText: "The moist, flaky cod tasted sublime dipped into tangy homemade tartar sauce.",
                options: ["tangy", "tang", "tangs", "tanginess"]
              },
              {
                id: "g_w4_2_4",
                row: 1,
                col: 3,
                stage: "Pairing & Verdict",
                connector: "moreish",
                missingWord: "moreish",
                text: "These salted thick-cut chips are so ______ that we couldn't resist finishing every one!",
                pt: "Estas batatas grossas e salgadas são tão viciantes que não resistimos a comer tudo!",
                audioText: "These salted thick-cut chips are so moreish that we couldn't resist finishing every one!",
                options: ["moreish", "more", "moreness", "mostly"]
              }
            ]
          },

          {
            id: "arc_w4_3",
            title: "The Indulgent Sticky Toffee Pudding 🍮",
            color: "#d4af37",
            tiles: [
              {
                id: "g_w4_3_1",
                row: 2,
                col: 0,
                stage: "Course & Choice",
                connector: "comforting",
                missingWord: "comforting",
                text: "For dessert, nothing beats a warm, ______ British sticky toffee pudding.",
                pt: "Para a sobremesa, nada supera um pudim toffee britânico quente e reconfortante.",
                audioText: "For dessert, nothing beats a warm, comforting British sticky toffee pudding.",
                options: ["comforting", "comfort", "comfortable", "comforted"]
              },
              {
                id: "g_w4_3_2",
                row: 2,
                col: 1,
                stage: "Sensory Adjective",
                connector: "drenched",
                missingWord: "drenched",
                text: "The dark, moist date sponge was ______ in warm, silky butterscotch toffee sauce.",
                pt: "O bolo húmido e escuro de tâmaras estava ensopado num molho toffee de manteiga aveludado e quente.",
                audioText: "The dark, moist date sponge was drenched in warm, silky butterscotch toffee sauce.",
                options: ["drenched", "drench", "drenching", "drenches"]
              },
              {
                id: "g_w4_3_3",
                row: 2,
                col: 2,
                stage: "Flavor & Texture",
                connector: "melt-in-the-mouth",
                missingWord: "melt-in-the-mouth",
                text: "The dollop of Cornish clotted cream melted slowly, creating a luxurious, ______ texture.",
                pt: "A colherada de nata de Cornualha derreteu-se devagar, criando uma textura luxuosa que se desfaz na boca.",
                audioText: "The dollop of Cornish clotted cream melted slowly, creating a luxurious, melt-in-the-mouth texture.",
                options: ["melt-in-the-mouth", "melting", "melts", "melted"]
              },
              {
                id: "g_w4_3_4",
                row: 2,
                col: 3,
                stage: "Pairing & Verdict",
                connector: "heavenly",
                missingWord: "heavenly",
                text: "It was an absolute ______ treat that rounded off our dining experience in London.",
                pt: "Foi uma delícia absolutamente divinal que rematou na perfeição a nossa experiência gastronómica.",
                audioText: "It was an absolute heavenly treat that rounded off our dining experience in London.",
                options: ["heavenly", "heaven", "heavens", "heavenliness"]
              }
            ]
          },

          {
            id: "arc_w4_4",
            title: "The Borough Market Artisan Cheese & Ale Tasting 🧀",
            color: "#2e7d32",
            tiles: [
              {
                id: "g_w4_4_1",
                row: 3,
                col: 0,
                stage: "Course & Choice",
                connector: "artisan",
                missingWord: "artisan",
                text: "At Borough Market, we sampled an authentic ______ platter of English farmhouse cheeses.",
                pt: "No Borough Market, provámos uma autêntica tábua artesanal de queijos de quinta ingleses.",
                audioText: "At Borough Market, we sampled an authentic artisan platter of English farmhouse cheeses.",
                options: ["artisan", "artist", "artistic", "artistry"]
              },
              {
                id: "g_w4_4_2",
                row: 3,
                col: 1,
                stage: "Sensory Adjective",
                connector: "crumbly",
                missingWord: "crumbly",
                text: "The vintage mature Cheddar had a sharp, nutty bite and a delightfully ______ texture.",
                pt: "O queijo Cheddar curado antigo tinha um sabor picante a frutos secos e uma textura maravilhosamente quebradiça.",
                audioText: "The vintage mature Cheddar had a sharp, nutty bite and a delightfully crumbly texture.",
                options: ["crumbly", "crumble", "crumbled", "crumbling"]
              },
              {
                id: "g_w4_4_3",
                row: 3,
                col: 2,
                stage: "Flavor & Texture",
                connector: "savoury",
                missingWord: "savoury",
                text: "The warm steak and ale pie delivered a deep, ______ richness with buttery pastry.",
                pt: "A empada quente de bife com cerveja preta entregou uma riqueza aromática e salgada profunda com massa folhada de manteiga.",
                audioText: "The warm steak and ale pie delivered a deep, savoury richness with buttery pastry.",
                options: ["savoury", "savour", "savoured", "savouring"]
              },
              {
                id: "g_w4_4_4",
                row: 3,
                col: 3,
                stage: "Pairing & Verdict",
                connector: "exquisitely",
                missingWord: "exquisitely",
                text: "The sharp cheeses pair ______ with sweet caramelized onion chutney and chilled cider.",
                pt: "Os queijos curados e intensos harmonizam perfeitamente com chutney doce de cebola caramelizada e sidra fresca.",
                audioText: "The sharp cheeses pair exquisitely with sweet caramelized onion chutney and chilled cider.",
                options: ["exquisitely", "exquisite", "exquisiteness", "exquisite-like"]
              }
            ]
          }
        ]
      },

      quizzes: [
        {
          id: "q_w4_1",
          type: "mcq",
          category: "Sensory Describing Words",
          question: "Which sensory adjective best describes roast beef that is moist, juicy, and tender throughout?",
          options: [
            "Succulent",
            "Stodgy",
            "Lukewarm",
            "Bitter"
          ],
          correct: 0,
          explanation: "'Succulent' means delightfully juicy and tender. 🇵🇹 'Suculento/Tenro' (ideal for describing fine roast meats)."
        },
        {
          id: "q_w4_2",
          type: "fill_blank",
          category: "British Food Descriptors",
          sentence: "When food is so delicious and more-ish that you can't stop eating it, British people say it is: '_____'.",
          correctAnswer: "moreish",
          hint: "Palavra britânica muito usada para algo viciante/delicioso (starts with 'm')."
        },
        {
          id: "q_w4_3",
          type: "mcq",
          category: "Traditional Sunday Roast",
          question: "What is the classic baked batter dish traditionally served alongside roast beef and gravy on Sundays in Britain?",
          options: [
            "Yorkshire Pudding",
            "Devonshire Scone",
            "Cornish Pasty",
            "Eton Mess"
          ],
          correct: 0,
          explanation: "Yorkshire pudding is a baked airy batter made from eggs, flour, and milk, traditionally filled with savory onion gravy! 🇵🇹"
        },
        {
          id: "q_w4_4",
          type: "fill_blank",
          category: "Sensory Textures",
          sentence: "A sauce that is smooth, thick, and cream-like is described as having a '_____ texture'.",
          correctAnswer: "velvety",
          hint: "Adjetivo para 'aveludado' em inglês (starts with 'v')."
        },
        {
          id: "q_w4_5",
          type: "mcq",
          category: "Portuguese Speaker Transfer (False Friends)",
          question: "How should a Portuguese speaker translate the word 'salgado' when describing non-sweet dishes (like meat pies or cheese)?",
          options: [
            "Savoury (or savory)",
            "Salty",
            "Sweetless",
            "Saline"
          ],
          correct: 0,
          explanation: "In English, 'savoury' means pleasant, rich, non-sweet food. 'Salty' is only used when something contains too much salt! 🇵🇹 'Comida salgada / de sal' = Savoury food."
        },
        {
          id: "q_w4_6",
          type: "fill_blank",
          category: "Food Temperature Descriptors",
          sentence: "When soup or food is served steaming and extremely hot directly from the kitchen, describe it as '_____ hot'.",
          correctAnswer: "piping",
          hint: "Expressão em inglês para 'a ferver / a fumegar de quente' ('piping hot')."
        },
        {
          id: "q_w4_7",
          type: "mcq",
          category: "British Pub Etiquette",
          question: "What is the standard etiquette when ordering food and drinks in a traditional British pub?",
          options: [
            "Find a table, note the table number, walk to the bar to order and pay, and food is brought to you.",
            "Sit at any table and wait for a waiter to bring menus and take your order.",
            "Go into the kitchen and tell the chef what you want.",
            "You must pay in cash before entering the door."
          ],
          correct: 0,
          explanation: "In traditional British pubs, there is no table service. You order drinks and meals directly at the bar counter with your table number! 🍺"
        },
        {
          id: "q_w4_8",
          type: "fill_blank",
          category: "British Idioms & Phrases",
          sentence: "When ordering a complete meal with all traditional side dishes and garnishes, ask for it 'with all the _____'.",
          correctAnswer: "trimmings",
          hint: "Expressão britânica para 'todos os acompanhamentos tradicionais' ('all the trimmings')."
        },
        {
          id: "q_w4_9",
          type: "mcq",
          category: "Fish & Chips Condiments",
          question: "Which two condiments are quintessentially British accompaniments for golden fish and chunky chips?",
          options: [
            "Malt vinegar and tangy tartar sauce",
            "Soy sauce and wasabi",
            "Maple syrup and melted butter",
            "Ranch dressing and hot salsa"
          ],
          correct: 0,
          explanation: "Malt vinegar and tartar sauce are the classic British condiments that provide a tangy acidity to cut through crispy fried batter! 🐟"
        },
        {
          id: "q_w4_10",
          type: "fill_blank",
          category: "Sensory Flavours",
          sentence: "A flavor that is pleasantly sharp, acidic, or citrusy (like lemon or fresh tartar sauce) is called '_____'.",
          correctAnswer: "tangy",
          hint: "Adjetivo em inglês para um sabor cítrico/picante/ácido agradável (starts with 't')."
        },
        {
          id: "q_w4_11",
          type: "mcq",
          category: "British Comfort Desserts",
          question: "What are the main ingredients of Britain's iconic Sticky Toffee Pudding?",
          options: [
            "A moist dark sponge made with finely chopped dates, drenched in warm butterscotch toffee sauce.",
            "Raw apples topped with chocolate syrup and whipped egg whites.",
            "Fried dough soaked in honey and cinnamon sugar.",
            "Gelatin jelly layered with fresh fruit and sponge fingers."
          ],
          correct: 0,
          explanation: "Sticky Toffee Pudding is famous for its rich date sponge soaked in luxurious butterscotch caramel sauce, served with clotted cream or custard! 🍮"
        },
        {
          id: "q_w4_12",
          type: "fill_blank",
          category: "Comfort Food Descriptors",
          sentence: "Hearty, dense, filling British food that keeps you warm in winter (like suet pudding or heavy mash) is colloquially called '_____'.",
          correctAnswer: "stodgy",
          hint: "Palavra britânica para comida substancial, pesada e reconfortante (starts with 's')."
        },
        {
          id: "q_w4_13",
          type: "mcq",
          category: "Dining Feedback & Compliments",
          question: "What is the most elegant, polite phrase to express your appreciation for an exceptional meal at a restaurant?",
          options: [
            "Please pass my compliments to the chef, everything was cooked to absolute perfection.",
            "Tell the cook that the food wasn't too bad.",
            "The food was okay I guess.",
            "I ate all of it so give me a discount."
          ],
          correct: 0,
          explanation: "'Pass my compliments to the chef' is the timeless, refined way to praise great cooking in English! 🌟"
        },
        {
          id: "q_w4_14",
          type: "fill_blank",
          category: "Sensory Texture & Pastry",
          sentence: "Pastry that is light, delicate, and breaks easily into thin crispy layers is described as '_____ pastry'.",
          correctAnswer: "flaky",
          hint: "Adjetivo para 'folhado / em camadas estaladiças' em inglês (starts with 'f')."
        }
      ],

      luxuryVocab: {
        headerTitle: "🍽️ British Gastronomy & Sensory Describing Lexicon",
        headerDesc: "Explore the ultimate sensory describing words (textures, flavours, aromas), iconic traditional English dishes, British pub dining etiquette, and sophisticated food critic vocabulary!",
        categories: [
          {
            title: "Sensory Describing Words: Textures, Flavours & Tastes ✨",
            ptTitle: "Palavras Descritivas: Texturas, Sabores e Aromas 🇵🇹",
            items: [
              {
                term: "Succulent & Tender",
                phonetic: "/ˈsʌkjʊlənt ænd ˈtendə/",
                pt: "Suculento e Tenro / Macio 🇵🇹",
                definition: "Juicy, moist, and tender food that retains its natural juices and is easy to chew (especially meats like roast beef or lamb).",
                example: "The slow-braised beef steak was wonderfully succulent and melted effortlessly in the mouth.",
                etiquetteTip: "Use 'succulent' instead of 'good meat' to sound like an articulate food critic!"
              },
              {
                term: "Velvety & Silky",
                phonetic: "/ˈvelvəti ænd ˈsɪlki/",
                pt: "Aveludado e Sedoso 🇵🇹",
                definition: "Extremely smooth, rich, and creamy in texture without any lumps or roughness (used for gravies, custard, soups, and chocolate).",
                example: "The chef smothered the pie in a rich, velvety onion gravy made with red wine.",
                etiquetteTip: "Great descriptor for creamy mashed potatoes, puddings, or bisques."
              },
              {
                term: "Crisp & Crunchy",
                phonetic: "/krɪsp ænd ˈkrʌntʃi/",
                pt: "Crocante e Estaladiço 🇵🇹",
                definition: "Firm, dry, and easily broken with a satisfying audible crackle when bitten into (such as roast potatoes, batter, or crackling).",
                example: "The roast potatoes were perfectly crisp on the outside yet fluffy and airy on the inside.",
                etiquetteTip: "Pair 'crisp on the outside, fluffy inside' for the ultimate potato review!"
              },
              {
                term: "Savoury (Savory)",
                phonetic: "/ˈseɪvəri/",
                pt: "Salgado, Aromático e Encorpado 🇵🇹",
                definition: "Belonging to the category of rich, salted, herb-infused, or umami dishes (as opposed to sweet or sugary items).",
                example: "British cuisine is celebrated for its hearty savoury pies, including steak and ale or shepherd's pie.",
                etiquetteTip: "Remember: 'Savoury' means non-sweet; do not use 'salty' unless the food is over-salted!"
              },
              {
                term: "Moreish",
                phonetic: "/ˈmɔːrɪʃ/",
                pt: "Viciante, Tão Bom que Apetece Repetir 🇵🇹",
                definition: "Quintessentially British colloquial adjective used when food is so delectable that it makes you want to eat more of it.",
                example: "These salted artisan crisps and cheddar bites are dangerously moreish!",
                etiquetteTip: "A very popular and friendly British slang word heard in every pub and dining room."
              },
              {
                term: "Flaky & Light",
                phonetic: "/ˈfleɪki ænd laɪt/",
                pt: "Folhado, em Camadas Finas e Leve 🇵🇹",
                definition: "Breaking easily into thin, delicate, buttery layers (characteristic of puff pastry, meat pies, and fresh cod fillets).",
                example: "The Atlantic cod had a golden crust and fell into moist, flaky white flakes.",
                etiquetteTip: "Used to describe puff pastry, croissants, scones, or cooked white fish."
              },
              {
                term: "Tangy & Zesty",
                phonetic: "/ˈtæŋi ænd ˈzesti/",
                pt: "Cítrico, Ácido Agradável e Picante 🇵🇹",
                definition: "Having a sharp, refreshing, acidic, or citrus-infused taste that stimulates the palate and balances rich dishes.",
                example: "The tangy tartar sauce with capers and lemon balances the rich fried fish batter exquisitely.",
                etiquetteTip: "Use 'tangy' to describe pickles, vinegars, chutneys, citrus dressings, and cheeses."
              },
              {
                term: "Stodgy & Hearty",
                phonetic: "/ˈstɒdʒi ænd ˈhɑːti/",
                pt: "Consistente, Pesado e Reconfortante 🇵🇹",
                definition: "Heavy, dense, carbohydrate-rich comfort food that fills the stomach and provides warmth during cold British winters.",
                example: "After a long rainy hike, there is nothing better than a hearty, slightly stodgy pub meal.",
                etiquetteTip: "'Stodgy' can be affectionate when describing cozy winter comfort food, but negative if poorly cooked."
              },
              {
                term: "Melt-in-the-mouth",
                phonetic: "/ˌmelt ɪn ðə ˈmaʊθ/",
                pt: "Que se Desfaz / Derrete na Boca 🇵🇹",
                definition: "So tender, soft, or delicate that it requires minimal chewing before dissolving pleasantly.",
                example: "The slow-cooked pork belly had a crunchy crackling on top and melt-in-the-mouth meat beneath.",
                etiquetteTip: "Hyphenate when used before a noun (a melt-in-the-mouth sensation)."
              },
              {
                term: "Piping Hot",
                phonetic: "/ˈpaɪpɪŋ hɒt/",
                pt: "A Ferver / A Fumegar de Tão Quente 🇵🇹",
                definition: "Extremely hot, freshly cooked food served with steam rising directly from the dish.",
                example: "The shepherd's pie was brought straight out of the oven, piping hot and bubbling at the edges.",
                etiquetteTip: "Always be careful when eating piping hot pies or custards!"
              }
            ]
          },

          {
            title: "Iconic Traditional English Dishes & Pub Classics 🥩",
            ptTitle: "Pratos Tradicionais Britânicos e Clássicos de Pub 🇵🇹",
            items: [
              {
                term: "The Sunday Roast & Yorkshire Pudding",
                phonetic: "/ðə ˈsʌndeɪ rəʊst ænd ˈjɔːkʃə ˈpʊdɪŋ/",
                pt: "O Assado de Domingo com Pudim de Yorkshire 🇵🇹",
                definition: "The crown jewel of British culinary tradition: roasted meat (beef, lamb, pork, or chicken) served with roast potatoes, Yorkshire pudding, seasonal vegetables, and rich onion gravy.",
                example: "Having a traditional Sunday Roast at a country pub with all the trimmings is an essential British experience.",
                etiquetteTip: "Always pour gravy inside the Yorkshire pudding cavity so it soaks up the savory flavors!"
              },
              {
                term: "Traditional Fish and Chips with Mushy Peas",
                phonetic: "/trəˈdɪʃənl fɪʃ ænd tʃɪps wɪð ˈmʌʃi piːz/",
                pt: "Peixe Frito com Batatas e Ervilhas Esmagadas 🇵🇹",
                definition: "Fresh white fish (cod or haddock) dipped in bubbly beer batter, deep-fried until golden crisp, and served with thick-cut chunky chips, tartar sauce, malt vinegar, and marrowfat mushy peas.",
                example: "We ordered fish and chips from a seaside chippy and ate them overlooking the ocean.",
                etiquetteTip: "Sprinkle salt and malt vinegar liberally over both the fish and the chips!"
              },
              {
                term: "Full English Breakfast ('The Full Monty')",
                phonetic: "/fʊl ˈɪŋɡlɪʃ ˈbrekfəst / ðə fʊl ˈmɒnti/",
                pt: "Pequeno-Almoço Inglês Completo 🇵🇹",
                definition: "Substantial breakfast plate featuring fried or poached eggs, back bacon, Cumberland sausages, baked beans, grilled tomatoes, sautéed mushrooms, black pudding, and buttered toast.",
                example: "A hearty Full English breakfast is guaranteed to set you up for a full day of sightseeing in London.",
                etiquetteTip: "Served with a steaming mug of English Breakfast tea with a dash of milk."
              },
              {
                term: "Bangers and Mash with Onion Gravy",
                phonetic: "/ˈbæŋəz ænd mæʃ wɪð ˈʌnjən ˈɡreɪvi/",
                pt: "Salsichas Artesanais com Puré de Batata e Molho 🇵🇹",
                definition: "Plump, herbed British pork sausages (often Cumberland or Lincolnshire) served over a generous mound of creamy mashed potatoes and drowned in caramelized onion gravy.",
                example: "Bangers and mash is one of the most comforting and satisfying pub dinners in Britain.",
                etiquetteTip: "The nickname 'bangers' originated during WWI when sausages with high water content popped in the pan!"
              },
              {
                term: "Steak and Ale Pie & Shepherd's Pie",
                phonetic: "/steɪk ænd eɪl paɪ / ˈʃepədz paɪ/",
                pt: "Empada de Bife e Cerveja / Empadão de Borrego 🇵🇹",
                definition: "Savory British meat pies: Steak & Ale is braised beef chuck in rich dark beer gravy under golden puff pastry; Shepherd's Pie is minced lamb baked beneath a golden crested mashed potato crust (Cottage Pie uses minced beef).",
                example: "Shepherd's pie with a crispy browned potato crust is the ultimate rainy day comfort food.",
                etiquetteTip: "Remember: Shepherd's Pie = Lamb (shepherds herd sheep); Cottage Pie = Beef!"
              },
              {
                term: "Warm Sticky Toffee Pudding",
                phonetic: "/wɔːm ˈstɪki ˈtɒfi ˈpʊdɪŋ/",
                pt: "Bolo Quente com Molho Toffee e Caramelo 🇵🇹",
                definition: "Britain's favorite restaurant dessert: an ultra-moist sponge cake packed with pureed Medjool dates, drenched in warm butterscotch toffee sauce, and served with clotted cream or custard.",
                example: "The sticky toffee pudding was so decadent and luscious that everyone wanted a bite.",
                etiquetteTip: "Order it with 'custard' (hot crème anglaise) or 'Cornish clotted cream ice cream'!"
              },
              {
                term: "Apple & Blackberry Crumble with Custard",
                phonetic: "/ˈæpl ænd ˈblækbəri ˈkrʌmbl wɪð ˈkʌstəd/",
                pt: "Crumble de Maçã e Amora com Creme Inglês 🇵🇹",
                definition: "Tart stewed apples and wild blackberries baked underneath a crunchy golden topping of butter, flour, oats, and brown sugar, served with piping hot vanilla custard.",
                example: "Homemade apple crumble with custard is the definition of nostalgic British home baking.",
                etiquetteTip: "Pour the hot custard generously all over the crunchy crumble topping."
              },
              {
                term: "The Ploughman's Lunch & Mature Cheddar",
                phonetic: "/ðə ˈplaʊmənz lʌntʃ ænd məˈtʃʊə ˈtʃedə/",
                pt: "Almoço à Lavrador com Queijo Cheddar Curado 🇵🇹",
                definition: "Traditional cold British pub lunch consisting of crusty artisan bread, thick wedges of sharp mature farmhouse Cheddar or Stilton, sweet Branston pickle, pickled onions, butter, and apple slices.",
                example: "We enjoyed a sunny afternoon in a beer garden eating a classic Ploughman's lunch.",
                etiquetteTip: "Eat it casually by cutting chunks of bread and spreading butter, cheese, and pickle together."
              }
            ]
          },

          {
            title: "British Pub Dining Etiquette & Beverage Terminology 🍺",
            ptTitle: "Etiqueta de Pubs Britânicos e Bebidas Tradicionais 🇵🇹",
            items: [
              {
                term: "Ordering at the Bar & Bar Tabs",
                phonetic: "/ˈɔːdərɪŋ æt ðə bɑː ænd bɑː tæbz/",
                pt: "Pedir ao Balcão e Abrir Conta no Pub 🇵🇹",
                definition: "In British pubs, patrons walk up to the bar counter to order food and drinks. You can pay immediately or leave a card with the bartender to 'open a tab' for your table.",
                example: "Can I open a tab for Table 12, please? We'll have two pints of ale and two Sunday roasts.",
                etiquetteTip: "Never wave money or snap your fingers at a British bartender; simply wait patiently and make polite eye contact!"
              },
              {
                term: "Real Cask Ale & Draft Bitter",
                phonetic: "/rɪəl kɑːsk eɪl ænd drɑːft ˈbɪtə/",
                pt: "Cerveja de Barril Tradicional Britânica 🇵🇹",
                definition: "Unpasteurized, naturally conditioned beer served at cellar temperature (around 11–13°C) directly from casks via hand-pulled beer pumps.",
                example: "Could you recommend a smooth, malty real ale with low carbonation?",
                etiquetteTip: "Traditional British ales are served cool (cellar temperature), not ice-cold like American lagers!"
              },
              {
                term: "All the Trimmings",
                phonetic: "/ɔːl ðə ˈtrɪmɪŋz/",
                pt: "Com Todos os Acompanhamentos Tradicionais 🇵🇹",
                definition: "An idiomatic phrase meaning a dish comes with all traditional accompaniments, side dishes, sauces, and garnishes included.",
                example: "We ordered the Christmas turkey roast with all the trimmings: stuffing, pigs in blankets, and cranberry sauce.",
                etiquetteTip: "Use this phrase when ordering roast dinners or holiday feasts."
              },
              {
                term: "Sunday Lunch Culture & Gastro-pubs",
                phonetic: "/ˈsʌndeɪ lʌntʃ ˈkʌltʃə ænd ˈɡæstrəʊ pʌbz/",
                pt: "Cultura do Almoço de Domingo e Gastro-Pubs 🇵🇹",
                definition: "A beloved social ritual where families and friends gather between 12 PM and 4 PM on Sundays at cozy pubs for hearty meals and lively conversation.",
                example: "Gastro-pubs elevated British pub dining by combining rustic historic charm with Michelin-level culinary quality.",
                etiquetteTip: "Always book your Sunday lunch table several days in advance at popular London gastro-pubs!"
              }
            ]
          }
        ]
      },

      sensorySlideshow: [
        {
          id: "slide_1",
          word: "Succulent & Tender",
          phonetic: "/ˈsʌkjʊlənt ænd ˈtendə/",
          pt: "Suculento e Tenro / Macio 🇵🇹",
          definition: "Juicy, moist, and tender meat that retains natural savoury juices in every single bite.",
          dishName: "Traditional British Sunday Roast with Prime Beef & Yorkshire Pudding 🥩",
          image: "images/succulent_sunday_roast.jpg",
          example: "The slow-cooked roast beef was wonderfully succulent and tender, smothered in velvety gravy.",
          audioText: "The slow-cooked roast beef was wonderfully succulent and tender, smothered in velvety gravy."
        },
        {
          id: "slide_2",
          word: "Crisp & Crunchy",
          phonetic: "/krɪsp ænd ˈkrʌntʃi/",
          pt: "Crocante e Estaladiço 🇵🇹",
          definition: "Firm, dry, and making a satisfying crackling sound when bitten; light and golden.",
          dishName: "Seaside Beer-Battered Fish & Chips with Tartar Sauce 🐟",
          image: "images/crispy_fish_chips.jpg",
          example: "The beer-batter crust is extraordinarily golden, light, and crispy on the outside.",
          audioText: "The beer-batter crust is extraordinarily golden, light, and crispy on the outside."
        },
        {
          id: "slide_3",
          word: "Melt-in-the-mouth",
          phonetic: "/ˌmelt ɪn ðə ˈmaʊθ/",
          pt: "Que se Desfaz / Derrete na Boca 🇵🇹",
          definition: "So tender, soft, or delicate that it requires minimal chewing before dissolving pleasantly.",
          dishName: "Warm Sticky Toffee Pudding drenched in Butterscotch Toffee Sauce 🍮",
          image: "images/sticky_toffee_pudding.jpg",
          example: "The warm date sponge drenched in butterscotch creates a heavenly, melt-in-the-mouth sensation.",
          audioText: "The warm date sponge drenched in butterscotch creates a heavenly melt-in-the-mouth sensation."
        },
        {
          id: "slide_4",
          word: "Velvety & Silky",
          phonetic: "/ˈvelvəti ænd ˈsɪlki/",
          pt: "Aveludado, Cremoso e Sedoso 🇵🇹",
          definition: "Extremely smooth, rich, and creamy in texture without any lumps (gravy, soup, custard).",
          dishName: "Bangers and Mash with Caramelized Onion Gravy 🌭",
          image: "images/dilemma_food.jpg",
          example: "The creamy buttered mashed potatoes and rich onion gravy have an irresistible velvety smoothness.",
          audioText: "The creamy buttered mashed potatoes and rich onion gravy have an irresistible velvety smoothness."
        },
        {
          id: "slide_5",
          word: "Flaky & Savoury",
          phonetic: "/ˈfleɪki ænd ˈseɪvəri/",
          pt: "Folhado, em Camadas Finas e Salgado / Aromático 🇵🇹",
          definition: "Breaking easily into thin, delicate, buttery layers; rich umami filling.",
          dishName: "Traditional Steak & Ale Puff Pastry Meat Pie 🥧",
          image: "images/dilemma_food.jpg",
          example: "The steak and ale pie has a golden, flaky puff pastry crust packed with tender braised beef.",
          audioText: "The steak and ale pie has a golden flaky puff pastry crust packed with tender braised beef."
        },
        {
          id: "slide_6",
          word: "Fluffy & Indulgent",
          phonetic: "/ˈflʌfi ænd ɪnˈdʌldʒənt/",
          pt: "Fofo, Areoso e Delicioso 🇵🇹",
          definition: "Light, soft texture paired with ultra-rich golden cream and sweet strawberry preserve.",
          dishName: "The Savoy Afternoon Tea with Warm Scones & Clotted Cream 🫖",
          image: "images/afternoon_tea.jpg",
          example: "Warm, freshly baked scones are fluffy in the middle and topped with thick Devonshire clotted cream.",
          audioText: "Warm freshly baked scones are fluffy in the middle and topped with thick Devonshire clotted cream."
        },
        {
          id: "slide_7",
          word: "Crumbly & Sharp",
          phonetic: "/ˈkrʌmbli ænd ʃɑːp/",
          pt: "Quebradiço e Picante / Intenso 🇵🇹",
          definition: "Aged cheese that breaks into distinct fragments with an intense, nutty bite.",
          dishName: "The Ploughman's Lunch & Mature Somerset Farmhouse Cheddar 🧀",
          image: "images/soho_cafe.jpg",
          example: "The vintage mature cheddar has a crumbly texture and sharp flavour that cuts through sweet chutney.",
          audioText: "The vintage mature cheddar has a crumbly texture and sharp flavour that cuts through sweet chutney."
        },
        {
          id: "slide_8",
          word: "Moreish",
          phonetic: "/ˈmɔːrɪʃ/",
          pt: "Viciante / Tão Bom que Apetece Continuar a Comer 🇵🇹",
          definition: "Quintessentially British colloquial adjective for food so delectable you can't stop eating it.",
          dishName: "Crispy Golden Roast Potatoes (Roasties) with Sea Salt & Rosemary 🥔",
          image: "images/succulent_sunday_roast.jpg",
          example: "These golden roast potatoes tossed in sea salt and rosemary are dangerously moreish!",
          audioText: "These golden roast potatoes tossed in sea salt and rosemary are dangerously moreish!"
        },
        {
          id: "slide_9",
          word: "Tangy & Zesty",
          phonetic: "/ˈtæŋi ænd ˈzesti/",
          pt: "Cítrico e Ácido Agradável 🇵🇹",
          definition: "Having a sharp, refreshing, acidic taste that cleanses the palate and balances rich dishes.",
          dishName: "Homemade Capers Tartar Sauce & Fresh Lemon Wedge 🍋",
          image: "images/crispy_fish_chips.jpg",
          example: "A squeeze of fresh lemon and a dollop of tangy tartar sauce balances the fried fish to perfection.",
          audioText: "A squeeze of fresh lemon and a dollop of tangy tartar sauce balances the fried fish to perfection."
        },
        {
          id: "slide_10",
          word: "Piping Hot & Hearty",
          phonetic: "/ˈpaɪpɪŋ hɒt ænd ˈhɑːti/",
          pt: "A Ferver de Quente e Substancial / Reconfortante 🇵🇹",
          definition: "Steaming fresh from the kitchen; filling, comforting food that warms the body.",
          dishName: "The Full English Breakfast ('The Full Monty') with Sizzling Sausages 🍳",
          image: "images/dilemma_food.jpg",
          example: "A hearty Full English breakfast served piping hot with sausages, bacon, eggs, and toast.",
          audioText: "A hearty Full English breakfast served piping hot with sausages bacon eggs and toast."
        }
      ]
    },
    5: {
      lessonTitle: "Pop Culture, Movies & Binge-Worthy Series: Reviews, Debates & Plot Twists 🎬🍿",
      targetLevel: "Intermediate (B1/B2)",
      duration: "50–60 minutes",
      nativeLanguage: "Portuguese 🇵🇹",
      focus: "Reviewing films and streaming series, debating character motivations and controversial plot twists, mastering Defining vs Non-defining Relative Clauses (who, which, that, whose, where, when), using nuanced cinema adjectives (gripping, mind-bending, far-fetched, binge-worthy, overhyped), and polite discussion etiquette.",

      teacherLessonPlan: {
        lessonTitle: "Preply 1-on-1 Lesson Plan: 'Pop Culture, Movies & Binge-Worthy Series' (Week 5)",
        duration: "50–60 Minutes",
        level: "Intermediate (B1/B2)",
        studentProfile: "Intermediate ESL learner (Gabriela / Preply student)",
        focus: "Relative clauses (defining vs non-defining), expressive cinema & TV review vocabulary, debating controversial endings, character arcs, and Portuguese false friends.",

        timeline: [
          {
            time: "00:00 - 00:10 (5–10 mins)",
            stage: "1. Warm-Up & Pop Culture Icebreakers",
            goal: "Break the ice with spontaneous entertainment preferences and gauge comfort discussing films.",
            activity: "Ask the student 3 quick engaging warm-up questions:\n1. 'What was the last series or movie you watched, and did it truly live up to all the hype?'\n2. 'Did you know that British cinema legends like James Bond 007 and Star Wars were filmed at Pinewood Studios just west of London?'\n3. 'Have you ever watched a film ending that made you genuinely furious or left you with endless questions?'",
            teacherPrompt: "Note whether she defaults to 'it was very good / boring' and challenge her to describe WHY: 'What made it good? The acting, the plot twist, or the atmosphere?'"
          },
          {
            time: "00:10 - 00:20 (10 mins)",
            stage: "2. Target Structure: Defining vs. Non-Defining Relative Clauses & Cinema Adjectives",
            goal: "Master relative pronouns (who, which, that, whose, where, when) and expressive review vocabulary.",
            activity: "Explore two structural concepts:\n• Defining Relative Clauses (Essential info, NO commas, can use 'that'): 'The series that I binge-watched was mind-bending.' (Omission allowed: 'The series I binge-watched...')\n• Non-Defining Relative Clauses (Extra info, ALWAYS with commas, NEVER use 'that'): 'Cillian Murphy, who won an Academy Award, gave an extraordinary performance.'\n• Possessive 'Whose': 'The director whose latest film broke box-office records...'\n• Film Review Adjectives: Replace 'good/bad' with *gripping* (emocionante), *mind-bending* (surreal/intrigante), *heart-wrenching* (comovente), *far-fetched* (inverosímil), *binge-worthy* (viciante), *overhyped* (sobrevalorizado).",
            teacherPrompt: "Drill the comma pause in speech! When saying a non-defining clause, emphasize the vocal pause: 'Christopher Nolan [pause], who directed Oppenheimer [pause], loves practical effects.'"
          },
          {
            time: "00:20 - 00:50 (30 mins)",
            stage: "3. Visual Dilemma Cards, Movie Debates & The Film Critic Grid Game",
            goal: "Apply target structures in authentic film debates, dilemma cards, and complete the 4x4 Film Critic Matrix.",
            activity: "• Practice 4 Visual Scene Cards (Curzon Soho Cinema, Rainy Binge Marathon, British Victorian Mystery, Film Club Fan Theories).\n• Debate 2–3 Conversation Cards (e.g., Subtitles vs Dubbing, Sympathetic Villains, Book Adaptations, Pinewood Studios Practical Sets vs CGI).\n• Play 'The London Film Critic & Binge-Watcher Challenge' on the homework portal to build 4 cinematic reviews.",
            teacherPrompt: "Encourage active disagreement using polite conversational softening: 'I see where you're coming from, but if you look at the character's backstory...'"
          },
          {
            time: "00:50 - 01:00 (5–10 mins)",
            stage: "4. Feedback, Portuguese Transfer Watch & Homework Assignment",
            goal: "Consolidate vocabulary corrections, eliminate false friends, and assign Week 5 homework.",
            activity: "• Praise 2–3 advanced relative clause combinations used naturally.\n• Correct common Portuguese false friends:\n  - *Assistir* ➔ *Watch* (NOT *assist* - *assist* means to help someone!)\n  - *Legendas* ➔ *Subtitles* (NOT *legends* - *legend* is a myth!)\n  - *Crítica* ➔ *Review* (film critique) vs *criticism* (complaint).\n  - *História* ➔ *Story* (narrative) vs *History* (historical facts).\n• Assign Week 5 Film Critic Grid Challenge & 14 Practice Quizzes.",
            teacherPrompt: "Remind the student to complete all 14 quizzes, practice the British TTS pronunciation, and download her Preply Report (.txt) to send in the chat!"
          }
        ],

        teacherTips: [
          {
            title: "Defining vs. Non-Defining Relative Clauses: The Comma Rule 📝",
            desc: "Portuguese speakers frequently confuse 'that' and 'which'. Emphasize: if the clause provides essential identifying information, use 'that' or 'which' with NO commas. If it's bonus biographical/extra trivia, commas are mandatory and 'that' is strictly forbidden in formal English."
          },
          {
            title: "Relative Pronoun Omission (Contact Clauses) 💡",
            desc: "Explain that in English, when the relative pronoun is the object of the verb (not the subject), native speakers almost always omit it: 'The film [that] I watched' ➔ 'The film I watched'. In Portuguese ('O filme que vi'), the pronoun is obligatory. Point this out as a natural fluency booster!"
          },
          {
            title: "Pinewood Studios & British Cinema Heritage 🎬",
            desc: "Pinewood Studios (founded in 1936 in Buckinghamshire) is the crown jewel of British cinema infrastructure, home to the legendary Albert R. Broccoli 007 Stage. Use Pinewood Studios to model non-defining relative clauses: 'Pinewood Studios, which was founded in 1936, is where James Bond and Star Wars were filmed.'"
          },
          {
            title: "Portuguese Speaker Transfer Watch 🇵🇹",
            desc: "Watch out for: 'I assisted a movie' ➔ *I watched a movie*; 'I like movies with legends' ➔ *I like movies with subtitles*; 'The history was good' ➔ *The story was good*; 'He is a character which' ➔ *He is a character who/whom*."
          },
          {
            title: "Elevating Opinions Beyond 'Good' and 'Boring' 🌟",
            desc: "Encourage the student to use specific cinematic critique words: replace 'bad' with *far-fetched*, *predictable*, or *underwhelming*; replace 'good' with *gripping*, *thought-provoking*, *unmissable*, or *masterfully directed*."
          }
        ]
      },

      functionalLanguage: [
        {
          category: "Recommending & Pitching Shows and Movies",
          ptSubtitle: "Recomendar e Apresentar Séries e Filmes 🇵🇹",
          phrases: [
            { text: "It's an absolute must-watch; I couldn't tear myself away from the screen!", pt: "É de visualização obrigatória; não consegui tirar os olhos do ecrã!", phonetic: "/ɪts ən ˈæbsəluːt mʌst wɒtʃ aɪ ˈkʊdnt teə maɪˈself əˈweɪ frəm ðə skriːn/" },
            { text: "If you enjoy psychological thrillers with shocking twists, this is right up your street.", pt: "Se gostas de thrillers psicológicos com reviravoltas chocantes, isto é mesmo a tua cara.", phonetic: "/ɪf juː ɪnˈdʒɔɪ ˌsaɪkəˈlɒdʒɪkl ˈθrɪləz wɪð ˈʃɒkɪŋ twɪsts ðɪs ɪz raɪt ʌp jɔː striːt/" },
            { text: "It's a gripping miniseries that you can easily binge-watch in a single weekend.", pt: "É uma minissérie empolgante que consegues facilmente devorar num único fim de semana.", phonetic: "/ɪts ə ˈɡrɪpɪŋ ˈmɪnisɪəriːz ðæt juː kæn ˈiːzəli bɪndʒ wɒtʃ ɪn ə ˈsɪŋɡl ˌwiːkˈend/" },
            { text: "The pilot episode starts a bit slow, but stick with it because the payoff is incredible.", pt: "O episódio piloto começa um pouco lento, mas vale a pena continuar porque a recompensa é incrível.", phonetic: "/ðə ˈpaɪlət ˈepɪsəʊd stɑːts ə bɪt sləʊ bʌt stɪk wɪð ɪt bɪˈkɒz ðə ˈpeɪɒf ɪz ɪnˈkredəbl/" }
          ]
        },
        {
          category: "Debating Character Arcs & Plot Twists",
          ptSubtitle: "Debater Personagens e Reviravoltas no Enredo 🇵🇹",
          phrases: [
            { text: "The protagonist, whose moral compass is deeply flawed, makes fascinating decisions.", pt: "O protagonista, cuja bússola moral é profundamente imperfeita, toma decisões fascinantes.", phonetic: "/ðə prəˈtæɡənɪst huːz ˈmɒrəl ˈkʌmpəs ɪz ˈdiːpli flɔːd meɪks ˈfæsɪneɪtɪŋ dɪˈsɪʒnz/" },
            { text: "What caught me completely off guard was the massive plot twist in episode four.", pt: "O que me apanhou totalmente de surpresa foi a enorme reviravolta no episódio quatro.", phonetic: "/wɒt kɔːt miː kəmˈpliːtli ɒf ɡɑːd wəz ðə ˈmæsɪv plɒt twɪst ɪn ˈepɪsəʊd fɔː/" },
            { text: "The villain is written with such empathy that you actually catch yourself rooting for him.", pt: "O vilão foi escrito com tanta empatia que damos por nós a torcer por ele.", phonetic: "/ðə ˈvɪlən ɪz ˈrɪtn wɪð sʌtʃ ˈempəθi ðæt juː ˈæktʃuəli kætʃ jɔːˈself ˈruːtɪŋ fə hɪm/" },
            { text: "The ending left several glaring plot holes which the writers never bothered to explain.", pt: "O final deixou vários furos gritantes no enredo que os argumentistas nunca se deram ao trabalho de explicar.", phonetic: "/ði ˈendɪŋ left ˈsevrəl ˈɡleərɪŋ plɒt həʊlz wɪtʃ ðə ˈraɪtəz ˈnevə ˈbɒðəd tuː ɪkˈspleɪn/" }
          ]
        },
        {
          category: "Nuanced Film Critique & Expressive Adjectives",
          ptSubtitle: "Crítica de Cinema e Adjetivos Expressivos 🇵🇹",
          phrases: [
            { text: "While visually stunning, I found the plot rather far-fetched and predictable.", pt: "Embora visualmente deslumbrante, achei o enredo bastante forçado e previsível.", phonetic: "/waɪl ˈvɪʒuəli ˈstʌnɪŋ aɪ faʊnd ðə plɒt ˈrɑːðə fɑː fetʃt ænd prɪˈdɪktəbl/" },
            { text: "The chemistry between the lead actors, who carry the entire film, is breathtaking.", pt: "A química entre os atores principais, que carregam o filme inteiro às costas, é de cortar a respiração.", phonetic: "/ðə ˈkemɪstri bɪˈtwiːn ðə liːd ˈæktəz huː ˈkæri ði ɪnˈtaɪə fɪlm ɪz ˈbreθteɪkɪŋ/" },
            { text: "To be brutally honest, I felt the second season was totally overhyped by critics.", pt: "Para ser brutalmente sincero, senti que a segunda temporada foi totalmente sobrevalorizada pelos críticos.", phonetic: "/tə biː ˈbruːtəli ˈɒnɪst aɪ felt ðə ˈsekənd ˈsiːzn wəz ˈtəʊtəli ˌəʊvəˈhaɪpt baɪ ˈkrɪtɪks/" },
            { text: "It's a poignant, heart-wrenching drama that genuinely brought tears to my eyes.", pt: "É um drama comovente e de cortar o coração que genuinamente me arrancou lágrimas.", phonetic: "/ɪts ə ˈpɔɪnjənt hɑːt ˈrentʃɪŋ ˈdrɑːmə ðæt ˈdʒenjuɪnli brɔːt tɪəz tə maɪ aɪz/" }
          ]
        },
        {
          category: "Handling Spoilers & Controversial Finales",
          ptSubtitle: "Evitar Spoilers e Discutir Finais Polémicos 🇵🇹",
          phrases: [
            { text: "Don't worry, no spoilers! You have to experience that final scene for yourself.", pt: "Não te preocupes, sem spoilers! Tens de viver aquela cena final por ti mesmo.", phonetic: "/dəʊnt ˈwʌri nəʊ ˈspɔɪləz juː hæv tuː ɪkˈspɪəriəns ðæt ˈfaɪnl siːn fə jɔːˈself/" },
            { text: "I see where you're coming from, but I think the ambiguous ending was pure genius.", pt: "Percebo o teu ponto de vista, mas acho que o final ambíguo foi pura genialidade.", phonetic: "/aɪ siː weə jɔː ˈkʌmɪŋ frɒm bʌt aɪ θɪŋk ði æmˈbɪɡjuəs ˈendɪŋ wəz pjʊə ˈdʒiːniəs/" },
            { text: "The season finale was such a massive cliffhanger that fans were outraged on social media.", pt: "O final de temporada terminou com um suspense tão grande que os fãs ficaram indignados nas redes sociais.", phonetic: "/ðə ˈsiːzn fɪˈnɑːli wəz sʌtʃ ə ˈmæsɪv ˈklɪfhæŋə ðæt fænz wɜːr ˈaʊtreɪdʒd ɒn ˈsəʊʃl ˈmiːdiə/" },
            { text: "They completely rushed the character arcs in the final season, which ruined the payoff.", pt: "Apressaram completamente a evolução das personagens na última temporada, o que estragou o clímax.", phonetic: "/ðeɪ kəmˈpliːtli rʌʃt ðə ˈkærəktər ɑːks ɪn ðə ˈfaɪnl ˈsiːzn wɪtʃ ˈruːɪnd ðə ˈpeɪɒf/" }
          ]
        }
      ],

      visualCards: [
        {
          id: "vis_movie_soho_curzon",
          title: "The Soho Curzon Indie Cinema Premiere 🎟️",
          category: "Category A: The Big Screen Experience",
          image: "images/curzon_cinema.jpg",
          badge: "Boutique West End Cinema",
          ptTranslation: "A Estreia no Cinema Independente de Soho 🇵🇹",
          description: "You are meeting friends at the historic Curzon Soho cinema on Shaftesbury Avenue for an exclusive indie festival screening. The lobby glows with warm art deco lamps, plush red velvet armchairs, and fellow film buffs passionately debating movie theories over glasses of wine.",
          targetPhrases: ["The director, whose previous work won at Cannes, was present for a live Q&A.", "Watching an indie masterpiece on the big screen is an irreplaceable experience.", "The cinematography, which was shot on 35mm film, looked breathtaking."],
          discussionFlow: {
            step1: "The Cinema Choice: Explain why you chose an intimate boutique cinema over a giant multiplex or streaming at home.",
            step2: "The Film Review: Describe the mood, the stunning visuals, and the performance of the lead actor.",
            step3: "The Post-Movie Verdict: Debate whether the ending justified the slow-burning tension."
          }
        },
        {
          id: "vis_movie_binge_night",
          title: "The Cozy Rainy-Day Binge-Watching Marathon 🛋️",
          category: "Category B: Streaming Culture",
          image: "images/streaming_binge.jpg",
          badge: "Binge-Watching Marathon",
          ptTranslation: "A Maratona de Séries num Dia Chuvoso em Casa 🇵🇹",
          description: "It's a typical rainy London Sunday evening. You curl up on the sofa under a soft knitted blanket with a steaming mug of English tea and a fresh bowl of salted popcorn, completely engrossed in a gripping British crime thriller series that you simply cannot turn off.",
          targetPhrases: ["It's so binge-worthy that I ended up watching six episodes back-to-back!", "Every episode ends on a shocking cliffhanger that compels you to click 'Next Episode'.", "The complex protagonist, who harbors a dark secret, kept me guessing until midnight."],
          discussionFlow: {
            step1: "The Streaming Habit: Share your weekend routine when discovering a new addictive television series.",
            step2: "The Next-Episode Dilemma: Describe the moment you promised yourself 'just one more episode' but stayed up until 2 AM.",
            step3: "The Finale Assessment: Discuss whether the season finale satisfied you or left too many unanswered questions."
          }
        },
        {
          id: "vis_movie_period_mystery",
          title: "The Atmospheric Victorian Detective Mystery 🕵️‍♂️",
          category: "Category C: British Period Drama",
          image: "images/period_mystery.jpg",
          badge: "Victorian London Intrigue",
          ptTranslation: "O Mistério Policial Vitoriano em Londres 🇵🇹",
          description: "A cinematic still from an acclaimed BBC period drama set in Victorian London. Two trench-coated detectives walk along a cobblestone street enveloped in heavy London fog, illuminated only by the warm golden glow of antique gas lamps as they track a mysterious criminal mastermind.",
          targetPhrases: ["British period dramas, which excel in rich historical atmosphere, are world-renowned.", "The intricate plot, which twists and turns through foggy London alleys, kept me hooked.", "The detective whose brilliant deductions solve the crime is an iconic cultural figure."],
          discussionFlow: {
            step1: "The Genre Appeal: Explain why British period mysteries (like Sherlock Holmes or Peaky Blinders) are so globally captivating.",
            step2: "Atmosphere vs Pacing: Contrast the slow, moody buildup with fast-paced modern action thrillers.",
            step3: "The Detective Archetype: Discuss what makes an eccentric, brilliant detective so compelling to watch."
          }
        },
        {
          id: "vis_movie_cafe_debate",
          title: "The Soho Film Club: Sci-Fi & Plot Twist Debates ☕",
          category: "Category D: Pop Culture Debates",
          image: "images/soho_cafe.jpg",
          badge: "Film Fanatic Coffee Debate",
          ptTranslation: "O Debate do Clube de Cinema num Café de Soho 🇵🇹",
          description: "You're at a vibrant cafe in Soho with fellow cinema lovers dissecting a mind-bending sci-fi thriller with a controversial open ending. Napkins are covered in hand-drawn timeline diagrams, and everyone has a passionate fan theory about what really happened in the final scene.",
          targetPhrases: ["I see where you're coming from, but that fan theory leaves major plot holes.", "What caught me off guard was the final reveal, which recontextualized the whole story.", "It's a thought-provoking film that demands a second viewing to catch all the subtle hints."],
          discussionFlow: {
            step1: "The Ambiguous Ending: Explain your interpretation of a movie with an open or confusing ending.",
            step2: "Polite Disagreement: Counter a friend's theory without sounding dismissive using polite conversational softening.",
            step3: "The Final Star Rating: Give the movie a rating out of five stars and justify your score."
          }
        }
      ],

      conversationCards: [
        {
          id: "card_w5_1",
          category: "Category A: The Viewing Experience",
          icon: "🎟️",
          title: "Cinema Big Screen vs. Streaming at Home in Bed",
          ptTitle: "Cinema no Grande Ecrã vs Streaming na Cama 🇵🇹",
          question: "Would you rather watch a blockbuster film in a crowded cinema with surround sound and overpriced popcorn, or stream it comfortably at home in your pyjamas with the ability to pause?",
          options: ["The Unmatched Big Screen Cinema Atmosphere", "Cozy Home Streaming with Subtitles & Pause Control"],
          prompt: "Use 'irreplaceable', 'distracting', 'convenience', and 'which offers'."
        },
        {
          id: "card_w5_2",
          category: "Category A: The Viewing Experience",
          icon: "🎧",
          title: "Original Audio with Subtitles vs. Localized Voice Dubbing",
          ptTitle: "Áudio Original com Legendas vs Dobragem 🇵🇹",
          question: "Do you strictly insist on watching foreign films in their original language with subtitles, or do you occasionally appreciate professional voice dubbing?",
          options: ["Original Audio with Subtitles Always (Authentic Emotion)", "Voice Dubbing (Relaxing & No Reading Required)"],
          prompt: "Use 'subtitles' (NOT legends!), 'nuance', 'vocal performance', and 'whose voice'."
        },
        {
          id: "card_w5_3",
          category: "Category B: Storytelling & Plot Tropes",
          icon: "📚",
          title: "Book Adaptations: Strictly Faithful vs. Bold Creative Reinvention",
          ptTitle: "Adaptações de Livros: Fiéis ou Reinvenção Criativa? 🇵🇹",
          question: "When a beloved bestselling novel is adapted into a movie or television series, should the director remain 100% faithful to the book, or take bold creative liberties to surprise fans?",
          options: ["Strict Fidelity to the Author's Original Vision", "Bold Creative Twists Tailored for the Screen"],
          prompt: "Use 'adaptation', 'creative liberty', 'which captures', and 'who read the book'."
        },
        {
          id: "card_w5_4",
          category: "Category B: Storytelling & Plot Tropes",
          icon: "🧠",
          title: "The Shocking Mind-Bending Twist vs. Emotionally Satisfying Ending",
          ptTitle: "Reviravolta Chocante vs Final Emocionalmente Satisfatório 🇵🇹",
          question: "Would you rather watch a thriller with an unpredictable, mind-bending plot twist that blows your mind, or a narrative that resolves naturally with emotional catharsis?",
          options: ["Mind-Bending Shock Twist (e.g., The Sixth Sense, Inception)", "Cohesive & Emotionally Earned Resolution"],
          prompt: "Use 'mind-bending', 'plot twist', 'far-fetched', and 'which caught me off guard'."
        },
        {
          id: "card_w5_5",
          category: "Category B: Storytelling & Plot Tropes",
          icon: "🦹",
          title: "Complex Sympathetic Antiheroes vs. Classic Pure Evil Villains",
          ptTitle: "Anti-heróis Complexos vs Vilões Clássicos 🇵🇹",
          question: "Which type of antagonist makes for a more gripping story: a morally gray antihero whose traumatic past makes you sympathize with them, or a delightfully evil villain who has zero remorse?",
          options: ["Morally Gray Antihero with Relatable Trauma", "Charismatic Pure Evil Villain (Unapologetic Chaos)"],
          prompt: "Use 'sympathize', 'moral compass', 'whose motivations', and 'flawed'."
        },
        {
          id: "card_w5_6",
          category: "Category C: Streaming Culture & Habits",
          icon: "🍿",
          title: "Binge-Watching All Episodes at Once vs. Weekly Episodic Drops",
          ptTitle: "Maratonar Tudo de Uma Vez vs Um Episódio por Semana 🇵🇹",
          question: "Do you prefer streaming platforms releasing an entire season all at once so you can binge it in a weekend, or weekly episodic releases that build watercooler suspense and fan theories?",
          options: ["Full Season Drop (Instant Gratification Binge)", "Weekly Releases (Anticipation, Discussions & Theories)"],
          prompt: "Use 'binge-worthy', 'anticipation', 'watercooler effect', and 'cliffhanger'."
        },
        {
          id: "card_w5_7",
          category: "Category C: British Cinema & Production",
          icon: "🎬",
          title: "Pinewood Studios Practical Sets vs. Digital CGI & Green Screen",
          ptTitle: "Cenários Reais nos Estúdios Pinewood vs CGI Digital 🇵🇹",
          question: "Pinewood Studios, which has housed the 007 Stage and Star Wars sets, is famous for colossal practical movie sets. Would you rather watch a film made with massive physical sets and practical stunts at Pinewood Studios, or digital CGI and virtual stages?",
          options: ["Colossal Practical Sets & Real Stunts at Pinewood (Authentic Magic)", "Cutting-Edge Digital CGI & Virtual Volumes (Limitless Imagination)"],
          prompt: "Use 'Pinewood Studios, which...', 'practical sets', 'tangible', and 'where actors can interact'."
        },
        {
          id: "card_w5_8",
          category: "Category C: Streaming Culture & Habits",
          icon: "📉",
          title: "Controversial Series Finales: The Game of Thrones Dilemma",
          ptTitle: "Finais Polémicos de Séries: O Dilema de Game of Thrones 🇵🇹",
          question: "Can a terrible final season or disappointing final episode completely ruin an entire series for you, or can you still appreciate the journey of the earlier seasons?",
          options: ["A Bad Finale Ruins the Entire Series Forever", "I Can Forgive the Ending and Cherish Earlier Seasons"],
          prompt: "Use 'letdown', 'rushed', 'character arcs', and 'which completely ruined'."
        },
        {
          id: "card_w5_9",
          category: "Category C: Streaming Culture & Habits",
          icon: "🤐",
          title: "Spoiler Culture: Strict Zero-Tolerance vs. Spoilers Don't Ruin Movies",
          ptTitle: "Cultura de Spoilers: Tolerância Zero vs Não Estragam Nada 🇵🇹",
          question: "Are you someone who gets genuinely furious if a friend accidentally reveals a minor plot detail, or do you believe that good storytelling is enjoyable even if you know what happens?",
          options: ["Strict Zero-Tolerance (Do Not Utter a Single Word!)", "Spoilers Don't Bother Me (Journey Matters More)"],
          prompt: "Use 'spoiler alert', 'ruin the surprise', 'unfold', and 'whose plot was revealed'."
        },
        {
          id: "card_w5_10",
          category: "Category C: Streaming Culture & Habits",
          icon: "📺",
          title: "Guilty Pleasure Reality TV vs. Heavy Thought-Provoking Documentaries",
          ptTitle: "Reality Shows Fúteis vs Documentários Densos 🇵🇹",
          question: "After an exhausting, stressful week at work, what is your ultimate entertainment remedy: turning off your brain with dramatic reality TV, or watching an educational documentary?",
          options: ["Trashy Reality TV (Pure Brain Relaxation)", "Fascinating Investigative Documentary (Intellectual Spark)"],
          prompt: "Use 'guilty pleasure', 'unwind', 'thought-provoking', and 'which requires no brainpower'."
        }
      ],

      gridGame: {
        title: "The London Film Critic & Binge-Watcher Challenge 🎬🍿",
        subtitle: "Assemble 4 complete cinematic critiques across 16 grid cells! Select the correct relative pronoun, expressive adjective, plot connector, or verdict accolade to complete each story arc.",
        badge: "Week 5 Film Critic Matrix 🧩",
        instructions: "Match the missing grammar structure or vocabulary word in each cell. Complete a full 4-tile horizontal movie review to unlock celebration bonuses (+100 Pts) and listen to full British film critique audio!",
        columnsHeader: [
          { label: "1. Genre & Premise", pt: "Género e Premissa (Relative Clauses)" },
          { label: "2. Critique Adjective", pt: "Adjetivo Expressivo de Crítica" },
          { label: "3. Plot & Character", pt: "Enredo e Personagens (Non-defining)" },
          { label: "4. Verdict & Accolade", pt: "Veredicto Final e Prémios" }
        ],
        arcs: [
          {
            id: "arc_w5_1",
            title: "The Gripping Psychological Thriller 🧠",
            color: "#c86b7b",
            tiles: [
              {
                id: "g_w5_1_1",
                row: 0,
                col: 0,
                stage: "Genre & Premise",
                connector: "which",
                missingWord: "which",
                text: "A psychological thriller is a genre ______ relies heavily on mental suspense rather than cheap jump-scares.",
                pt: "Um thriller psicológico é um género que depende fortemente de suspense psicológico em vez de sustos fáceis.",
                audioText: "A psychological thriller is a genre which relies heavily on mental suspense rather than cheap jump-scares.",
                options: ["which", "whose", "where", "whom"]
              },
              {
                id: "g_w5_1_2",
                row: 0,
                col: 1,
                stage: "Critique Adjective",
                connector: "gripping",
                missingWord: "gripping",
                text: "From the opening interrogation scene, the narrative tension was intensely ______ and kept us glued to our seats.",
                pt: "Desde a cena de interrogatório de abertura, a tensão narrativa foi intensamente empolgante e manteve-nos colados aos assentos.",
                audioText: "From the opening interrogation scene, the narrative tension was intensely gripping and kept us glued to our seats.",
                options: ["gripping", "grip", "gripped", "gripless"]
              },
              {
                id: "g_w5_1_3",
                row: 0,
                col: 2,
                stage: "Plot & Character",
                connector: "whose",
                missingWord: "whose",
                text: "The main detective, ______ unreliable memory deceives both himself and the viewer, struggles to separate reality from delusion.",
                pt: "O detetive principal, cuja memória pouco fiável engana tanto a si mesmo como ao espetador, luta para separar a realidade do delírio.",
                audioText: "The main detective, whose unreliable memory deceives both himself and the viewer, struggles to separate reality from delusion.",
                options: ["whose", "who", "whom", "which"]
              },
              {
                id: "g_w5_1_4",
                row: 0,
                col: 3,
                stage: "Verdict & Accolade",
                connector: "masterpiece",
                missingWord: "masterpiece",
                text: "The shocking finale delivered a mind-blowing revelation, cementing the film as a modern cinematic ______.",
                pt: "O final chocante entregou uma revelação de cortar a respiração, consolidando o filme como uma obra-prima cinematográfica moderna.",
                audioText: "The shocking finale delivered a mind-blowing revelation, cementing the film as a modern cinematic masterpiece.",
                options: ["masterpiece", "master", "mastery", "masterful"]
              }
            ]
          },

          {
            id: "arc_w5_2",
            title: "The Heart-Wrenching British Period Drama 📜",
            color: "#3a6073",
            tiles: [
              {
                id: "g_w5_2_1",
                row: 1,
                col: 0,
                stage: "Genre & Premise",
                connector: "who",
                missingWord: "who",
                text: "British period dramas always appeal to viewers ______ appreciate exquisite costumes and historical nuance.",
                pt: "Os dramas de época britânicos atraem sempre espetadores que apreciam guarda-roupas requintados e nuances históricas.",
                audioText: "British period dramas always appeal to viewers who appreciate exquisite costumes and historical nuance.",
                options: ["who", "which", "where", "whose"]
              },
              {
                id: "g_w5_2_2",
                row: 1,
                col: 1,
                stage: "Critique Adjective",
                connector: "heart-wrenching",
                missingWord: "heart-wrenching",
                text: "The climactic wartime separation at the London train station was profoundly ______ and brought audiences to tears.",
                pt: "A separação climática em tempo de guerra na estação de comboios de Londres foi profundamente comovente e levou o público às lágrimas.",
                audioText: "The climactic wartime separation at the London train station was profoundly heart-wrenching and brought audiences to tears.",
                options: ["heart-wrenching", "heart-broken", "heartless", "hearty"]
              },
              {
                id: "g_w5_2_3",
                row: 1,
                col: 2,
                stage: "Plot & Character",
                connector: "which",
                missingWord: "which",
                text: "The exquisite cinematography, ______ captured misty English countryside estates, garnered universal acclaim.",
                pt: "A requintada direção de fotografia, que captou as propriedades enevoadas dos campos ingleses, colheu aclamação universal.",
                audioText: "The exquisite cinematography, which captured misty English countryside estates, garnered universal acclaim.",
                options: ["which", "that", "where", "who"]
              },
              {
                id: "g_w5_2_4",
                row: 1,
                col: 3,
                stage: "Verdict & Accolade",
                connector: "tour-de-force",
                missingWord: "tour-de-force",
                text: "The leading lady delivered an emotional ______ that rightly earned her a prestigious BAFTA nomination.",
                pt: "A atriz principal entregou um verdadeiro tour-de-force emocional que justamente lhe valeu uma nomeação prestigiada para os BAFTA.",
                audioText: "The leading lady delivered an emotional tour-de-force that rightly earned her a prestigious BAFTA nomination.",
                options: ["tour-de-force", "force", "tourist", "forcing"]
              }
            ]
          },

          {
            id: "arc_w5_3",
            title: "The Mind-Bending Sci-Fi Mystery 🚀",
            color: "#d4af37",
            tiles: [
              {
                id: "g_w5_3_1",
                row: 2,
                col: 0,
                stage: "Genre & Premise",
                connector: "where",
                missingWord: "where",
                text: "The mystery takes place in a parallel timeline ______ memories can be digitally extracted and altered.",
                pt: "O mistério decorre numa linha temporal paralela onde as memórias podem ser digitalmente extraídas e alteradas.",
                audioText: "The mystery takes place in a parallel timeline where memories can be digitally extracted and altered.",
                options: ["where", "when", "which", "who"]
              },
              {
                id: "g_w5_3_2",
                row: 2,
                col: 1,
                stage: "Critique Adjective",
                connector: "mind-bending",
                missingWord: "mind-bending",
                text: "The intricate plot presented a ______ paradox that forced fans to pause and draw timeline diagrams.",
                pt: "O enredo intrincado apresentou um paradoxo de dar voltas à cabeça que forçou os fãs a pausar e desenhar diagramas temporais.",
                audioText: "The intricate plot presented a mind-bending paradox that forced fans to pause and draw timeline diagrams.",
                options: ["mind-bending", "mindless", "minded", "mind-set"]
              },
              {
                id: "g_w5_3_3",
                row: 2,
                col: 2,
                stage: "Plot & Character",
                connector: "that",
                missingWord: "that",
                text: "It was the ingenious hidden foreshadowing ______ made watching the series a second time so deeply rewarding.",
                pt: "Foram as pistas subtis engenhosamente escondidas que tornaram ver a série pela segunda vez tão recompensador.",
                audioText: "It was the ingenious hidden foreshadowing that made watching the series a second time so deeply rewarding.",
                options: ["that", "whose", "where", "whom"]
              },
              {
                id: "g_w5_3_4",
                row: 2,
                col: 3,
                stage: "Verdict & Accolade",
                connector: "binge-worthy",
                missingWord: "binge-worthy",
                text: "With heart-stopping cliffhangers ending every episode, the entire season proved irresistibly ______.",
                pt: "Com finais de suspense de cortar a respiração em cada episódio, a temporada inteira revelou-se irresistivelmente viciante.",
                audioText: "With heart-stopping cliffhangers ending every episode, the entire season proved irresistibly binge-worthy.",
                options: ["binge-worthy", "binge", "binged", "binging"]
              }
            ]
          },

          {
            id: "arc_w5_4",
            title: "The Witty London Dark Comedy & Satire 🎭",
            color: "#2e7d32",
            tiles: [
              {
                id: "g_w5_4_1",
                row: 3,
                col: 0,
                stage: "Genre & Premise",
                connector: "when",
                missingWord: "when",
                text: "British dark comedy reaches its peak ______ characters attempt to maintain polite etiquette amidst total disaster.",
                pt: "A comédia negra britânica atinge o seu auge quando as personagens tentam manter a etiqueta educada no meio de um desastre total.",
                audioText: "British dark comedy reaches its peak when characters attempt to maintain polite etiquette amidst total disaster.",
                options: ["when", "where", "which", "whose"]
              },
              {
                id: "g_w5_4_2",
                row: 3,
                col: 1,
                stage: "Critique Adjective",
                connector: "hysterical",
                missingWord: "hysterical",
                text: "The chaotic dinner party misunderstanding in episode three was nothing short of ______.",
                pt: "O mal-entendido caótico no jantar de cerimónia no episódio três foi nada menos do que hilariante.",
                audioText: "The chaotic dinner party misunderstanding in episode three was nothing short of hysterical.",
                options: ["hysterical", "hysteria", "hysterics", "hysterically"]
              },
              {
                id: "g_w5_4_3",
                row: 3,
                col: 2,
                stage: "Plot & Character",
                connector: "who",
                missingWord: "who",
                text: "The ensemble cast of eccentric Londoners, ______ constantly trade biting sarcastic banter, are brilliantly cast.",
                pt: "O elenco de londrinos excêntricos, que trocam constantemente tiradas sarcásticas mordazes, foram brilhantemente escolhidos.",
                audioText: "The ensemble cast of eccentric Londoners, who constantly trade biting sarcastic banter, are brilliantly cast.",
                options: ["who", "which", "that", "whose"]
              },
              {
                id: "g_w5_4_4",
                row: 3,
                col: 3,
                stage: "Verdict & Accolade",
                connector: "acclaimed",
                missingWord: "acclaimed",
                text: "The razor-sharp writing produced a universally ______ cult classic that will be quoted for years.",
                pt: "A escrita afiada produziu um clássico de culto universalmente aclamado que será citado durante anos.",
                audioText: "The razor-sharp writing produced a universally acclaimed cult classic that will be quoted for years.",
                options: ["acclaimed", "acclaim", "acclaiming", "acclaims"]
              }
            ]
          }
        ]
      },

      quizzes: [
        {
          id: "q_w5_1",
          type: "mcq",
          category: "Relative Pronouns (Possession)",
          question: "Which relative pronoun correctly completes this sentence?\n'Christopher Nolan is a director _____ mind-bending movies explore complex concepts of time.'",
          options: [
            "whose",
            "which",
            "who",
            "whom"
          ],
          correct: 0,
          explanation: "'Whose' indicates possession (the mind-bending movies belonging to/directed by him). 🇵🇹 'Cujo/Cuja' (o realizador cujos filmes...)."
        },
        {
          id: "q_w5_2",
          type: "fill_blank",
          category: "Expressive Cinema Vocabulary",
          sentence: "A streaming series that is so addictive you watch episode after episode in one weekend is: '_____-worthy'.",
          correctAnswer: "binge",
          hint: "Expressão moderna para séries viciantes que se devoram de seguida ('binge-worthy')."
        },
        {
          id: "q_w5_3",
          type: "mcq",
          category: "Defining vs. Non-Defining Relative Clauses",
          question: "Which of the following sentences correctly demonstrates a NON-DEFINING relative clause (extra information with mandatory commas)?",
          options: [
            "The Crown, which portrays the British royal family, was filmed across historic UK estates.",
            "The Crown that portrays the British royal family was filmed across historic UK estates.",
            "The Crown, that portrays the British royal family, was filmed across historic UK estates.",
            "The Crown which portrays the British royal family was filmed across historic UK estates."
          ],
          correct: 0,
          explanation: "In non-defining relative clauses, commas are mandatory and you MUST use 'which' (never 'that') for things! 🇵🇹"
        },
        {
          id: "q_w5_4",
          type: "fill_blank",
          category: "Television Narrative Terms",
          sentence: "A sudden dramatic ending to an episode that leaves viewers in intense suspense is called a 'cliff_____'.",
          correctAnswer: "hanger",
          hint: "Termo para final de episódio em suspense agoniante ('cliffhanger')."
        },
        {
          id: "q_w5_5",
          type: "mcq",
          category: "Portuguese Speaker Transfer (False Friends)",
          question: "How should a Portuguese speaker naturally say in English: 'Eu assisti a uma série britânica incrível ontem à noite'?",
          options: [
            "I watched an incredible British series last night.",
            "I assisted an incredible British series last night.",
            "I saw to an incredible British series last night.",
            "I attended an incredible British series last night."
          ],
          correct: 0,
          explanation: "In English, 'to assist' means to HELP someone! To view a show, always use 'to watch'. 🇵🇹 'Assistir a um filme' = 'To watch a film'."
        },
        {
          id: "q_w5_6",
          type: "fill_blank",
          category: "Nuanced Film Critique",
          sentence: "A plot twist that is completely unrealistic, implausible, and difficult to believe is described as 'far-_____'.",
          correctAnswer: "fetched",
          hint: "Adjetivo para enredo implausível/forçado ('far-fetched')."
        },
        {
          id: "q_w5_7",
          type: "mcq",
          category: "Portuguese Speaker Transfer (False Friends)",
          question: "What is the correct English word for the translated dialogue displayed at the bottom of the screen (Portuguese: 'legendas')?",
          options: [
            "Subtitles",
            "Legends",
            "Captions only",
            "Footnotes"
          ],
          correct: 0,
          explanation: "In English, 'legends' are mythical tales or famous icons! Screen translations are called 'subtitles'. 🇵🇹 'Legendas' = 'Subtitles'."
        },
        {
          id: "q_w5_8",
          type: "fill_blank",
          category: "Relative Pronouns (Places) & British Film Studios",
          sentence: "Pinewood Studios is the legendary British film studio complex near London _____ the James Bond 007 movies and Star Wars are filmed.",
          correctAnswer: "where",
          hint: "Pronome relativo para lugares (onde = 'where')."
        },
        {
          id: "q_w5_9",
          type: "mcq",
          category: "Relative Pronoun Omission (Contact Clauses)",
          question: "In which of the following sentences can the relative pronoun be naturally OMITTED in conversational English?",
          options: [
            "The movie (that) we watched last Friday was fantastic.",
            "The director who won the award gave a moving speech.",
            "Cillian Murphy, who played Oppenheimer, won the Oscar.",
            "The film which won Best Picture was shot in black and white."
          ],
          correct: 0,
          explanation: "When the relative pronoun is the object of the verb ('we watched [it]'), it can be omitted: 'The movie we watched last Friday'. In subject positions, it cannot be dropped! 🇵🇹"
        },
        {
          id: "q_w5_10",
          type: "fill_blank",
          category: "Expressive Film Adjectives",
          sentence: "A deeply touching, sad movie that moves you to tears is described as a 'heart-_____ drama'.",
          correctAnswer: "wrenching",
          hint: "Adjetivo para algo comovente e de cortar o coração ('heart-wrenching')."
        },
        {
          id: "q_w5_11",
          type: "mcq",
          category: "Cinema Terminology",
          question: "What does the industry term 'ensemble cast' mean?",
          options: [
            "A production where multiple principal actors share roughly equal importance without one single star dominating.",
            "A film that features an orchestra playing the soundtrack live.",
            "The background extra actors who stand in street scenes.",
            "A cast composed entirely of first-time amateur actors."
          ],
          correct: 0,
          explanation: "An 'ensemble cast' (like in Friends, Succession, or Knives Out) features a group of prominent actors sharing narrative focus! 🇵🇹"
        },
        {
          id: "q_w5_12",
          type: "fill_blank",
          category: "Film Critique Adjectives",
          sentence: "When a blockbuster is promoted with massive publicity but leaves audiences underwhelmed, it was 'over-_____'.",
          correctAnswer: "hyped",
          hint: "Palavra para algo sobrevalorizado/com publicidade exagerada ('overhyped')."
        },
        {
          id: "q_w5_13",
          type: "mcq",
          category: "Portuguese Speaker Transfer (Story vs. History)",
          question: "How should you refer to the narrative of a fiction film in English?",
          options: [
            "The story (e.g., 'The story kept me guessing until the end.')",
            "The history (e.g., 'The history kept me guessing until the end.')",
            "The recount",
            "The tale-book"
          ],
          correct: 0,
          explanation: "'Story' refers to a fictional or narrative plot. 'History' refers strictly to real historical events and human past! 🇵🇹 'A história do filme' = 'The story of the film'."
        },
        {
          id: "q_w5_14",
          type: "fill_blank",
          category: "Relative Pronouns (Time)",
          sentence: "Autumn is the time of year _____ the London Film Festival screens global independent cinema.",
          correctAnswer: "when",
          hint: "Pronome relativo para tempo/época (starts with 'w')."
        }
      ],

      luxuryVocab: {
        headerTitle: "🎬 British & Global Pop Culture, Cinema & Series Lexicon",
        headerDesc: "Master essential film critic terminology, industry slang, narrative storytelling devices, and sophisticated discussion vocabulary for reviewing cinema and binge-worthy television!",
        categories: [
          {
            title: "Narrative Devices & Film Review Adjectives ✨",
            ptTitle: "Recursos Narrativos e Adjetivos de Crítica 🇵🇹",
            items: [
              {
                term: "Binge-worthy",
                phonetic: "/ˈbɪndʒ wɜːði/",
                pt: "Viciante / Digno de Maratonar 🇵🇹",
                definition: "A television show or miniseries with episodes so gripping and addictive that viewers watch multiple episodes in rapid succession.",
                example: "The British detective miniseries on Netflix was so binge-worthy that I finished all six episodes in one sitting.",
                etiquetteTip: "Use 'binge-worthy' to praise television pacing instead of just saying 'it was really good'."
              },
              {
                term: "Cliffhanger",
                phonetic: "/ˈklɪfhæŋə/",
                pt: "Final em Aberto com Suspense Agoniante 🇵🇹",
                definition: "A dramatic, unresolved ending at the conclusion of an episode or season that leaves characters in peril and audiences desperately awaiting the next installment.",
                example: "The season two finale concluded on a staggering cliffhanger that sparked hundreds of fan theories online.",
                etiquetteTip: "A classic device used by British showrunners to keep audiences hooked week after week."
              },
              {
                term: "Mind-bending & Gripping",
                phonetic: "/ˈmaɪnd ˌbendɪŋ ænd ˈɡrɪpɪŋ/",
                pt: "Intrigante / Surreal e Empolgante 🇵🇹",
                definition: "Complex, intellectually challenging, and suspenseful storytelling that questions reality, time, or truth, keeping the audience on edge.",
                example: "Christopher Nolan's sci-fi movies offer mind-bending narrative puzzles that reward multiple viewings.",
                etiquetteTip: "Ideal descriptor for psychological thrillers, time-travel stories, and twisty mysteries."
              },
              {
                term: "Far-fetched & Implausible",
                phonetic: "/ˌfɑː ˈfetʃt ænd ɪmˈplɔːzəbl/",
                pt: "Inverosímil, Forçado e Pouco Credível 🇵🇹",
                definition: "A plot development, character choice, or resolution that strains credibility and feels unrealistic within the story's world.",
                example: "While the action sequences were thrilling, the villain's miraculous escape felt completely far-fetched.",
                etiquetteTip: "Polite, articulate way to criticize a weak script without saying 'the movie was stupid'."
              },
              {
                term: "Heart-wrenching & Poignant",
                phonetic: "/ˈhɑːt ˌrentʃɪŋ ænd ˈpɔɪnjənt/",
                pt: "Comovente, Dilacerante e Doloroso 🇵🇹",
                definition: "Deeply emotional and moving storytelling that evokes profound empathy, grief, or tears from the audience.",
                example: "The period drama features a heart-wrenching parting scene at Waterloo station that left no dry eye in the theatre.",
                etiquetteTip: "Use for touching romance, historical drama, or tragic character endings."
              }
            ]
          },
          {
            title: "Industry Slang, Production Terms & Accolades 🏆",
            ptTitle: "Termos da Indústria, Produção e Prémios 🇵🇹",
            items: [
              {
                term: "Ensemble Cast",
                phonetic: "/ɒnˈsɒmbl kɑːst/",
                pt: "Elenco Coral / de Conjunto 🇵🇹",
                definition: "A production featuring multiple prominent actors who share roughly equal narrative importance and screen time, rather than a single lead star.",
                example: "The critically acclaimed drama boasts a stellar ensemble cast including Olivia Colman and Helena Bonham Carter.",
                etiquetteTip: "Highlight this when reviewing shows like Succession, The Crown, or White Lotus."
              },
              {
                term: "Showrunner",
                phonetic: "/ˈʃəʊˌrʌnə/",
                pt: "Criador e Produtor Executivo Principal 🇵🇹",
                definition: "The leading creative mind, executive producer, and head writer who oversees the entire vision, writing room, and production of a TV series.",
                example: "Phoebe Waller-Bridge gained international acclaim as the showrunner and writer of Fleabag.",
                etiquetteTip: "In modern television prestige drama, showrunners are discussed with the same reverence as film directors."
              },
              {
                term: "Plot Hole",
                phonetic: "/ˈplɒt həʊl/",
                pt: "Furo no Enredo / Incoerência Narrativa 🇵🇹",
                definition: "A logical inconsistency, contradiction, or unexplained gap in the storyline that breaks the internal logic established by the writers.",
                example: "Fans quickly spotted a glaring plot hole when a character miraculously survived an explosion with zero explanation.",
                etiquetteTip: "Great for critical discussions: 'The ending had too many glaring plot holes to be truly satisfying.'"
              },
              {
                term: "Cult Classic",
                phonetic: "/kʌlt ˈklæsɪk/",
                pt: "Clássico de Culto 🇵🇹",
                definition: "A film or show that initially experienced modest box-office success upon release, but developed an intensely loyal, passionate fan following over time.",
                example: "The low-budget British indie comedy flopped in cinemas but became an enduring cult classic on streaming.",
                etiquetteTip: "Distinguish between a blockbuster (immediate hit) and a cult classic (long-term underground adoration)."
              },
              {
                term: "BAFTA & Academy Accolades",
                phonetic: "/ˈbæftə ænd əˈkædəmi ˈækəleɪdz/",
                pt: "Prémios BAFTA e Reconhecimento da Academia 🇵🇹",
                definition: "Prestigious British Academy of Film and Television Arts (BAFTA) awards honoring the finest achievements in UK and world cinema.",
                example: "The film swept six BAFTA awards at the Royal Albert Hall ceremony, including Best Director.",
                etiquetteTip: "Reference BAFTAs when discussing British actors, directors, and London film industry milestones."
              },
              {
                term: "Pinewood Studios & The 007 Stage",
                phonetic: "/ˈpaɪnwʊd ˈstjuːdiəʊz ænd ðə dʌbl əʊ sevn steɪdʒ/",
                pt: "Os Estúdios Pinewood e o Palco 007 🇵🇹",
                definition: "The world-renowned British film studio complex in Buckinghamshire near London, celebrated as the historic production home of James Bond, Star Wars, and massive practical soundstages.",
                example: "Pinewood Studios, which opened in 1936, houses the legendary Albert R. Broccoli 007 Stage where iconic blockbuster action sequences are constructed.",
                etiquetteTip: "Great example for non-defining relative clauses with 'which'! Pinewood represents the pinnacle of British film production heritage."
              }
            ]
          }
        ]
      }
    },
  }
};

// Set top-level getters / default active week references for backwards compatibility
function syncActiveWeekData(weekNum) {
  const w = LONDON_VOCAB_DATA.weeks[weekNum] || LONDON_VOCAB_DATA.weeks[5] || LONDON_VOCAB_DATA.weeks[4] || LONDON_VOCAB_DATA.weeks[3] || LONDON_VOCAB_DATA.weeks[2];
  LONDON_VOCAB_DATA.activeWeek = weekNum;
  LONDON_VOCAB_DATA.lessonTitle = w.lessonTitle;
  LONDON_VOCAB_DATA.targetLevel = w.targetLevel;
  LONDON_VOCAB_DATA.duration = w.duration;
  LONDON_VOCAB_DATA.nativeLanguage = w.nativeLanguage;
  LONDON_VOCAB_DATA.focus = w.focus;
  LONDON_VOCAB_DATA.teacherLessonPlan = w.teacherLessonPlan;
  LONDON_VOCAB_DATA.functionalLanguage = w.functionalLanguage;
  LONDON_VOCAB_DATA.visualCards = w.visualCards;
  LONDON_VOCAB_DATA.conversationCards = w.conversationCards;
  LONDON_VOCAB_DATA.quizzes = w.quizzes;
  LONDON_VOCAB_DATA.gridGame = w.gridGame;
  LONDON_VOCAB_DATA.luxuryVocab = w.luxuryVocab;
  LONDON_VOCAB_DATA.sensorySlideshow = w.sensorySlideshow || null;
}

// Initial sync to activeWeek = 5
syncActiveWeekData(5);

if (typeof module !== 'undefined') {
  module.exports = { LONDON_VOCAB_DATA, syncActiveWeekData };
}

