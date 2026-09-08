/**
 * UK Culture, Movies & Literature Database
 * Comprehensive curated guide to British Culture, Cinema, and Classic Literature
 */

const UK_CULTURE_DATA = [
  // =========================================================================
  // 🎬 MOVIES & TELEVISION
  // =========================================================================
  {
    id: "harry-potter",
    title: "Harry Potter",
    category: "movies",
    categoryLabel: "🎬 Movies & TV",
    badge: "Fantasy Classic",
    year: "2001 – 2011",
    creator: "J.K. Rowling (adapted for cinema)",
    image: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?auto=format&fit=crop&w=800&q=80",
    icon: "⚡",
    shortDescription: "The world-renowned wizarding saga centered around Hogwarts School of Witchcraft and Wizardry.",
    whatIsIt: "Harry Potter is a globally celebrated British cinematic saga based on J.K. Rowling's seven novels. It follows an orphaned boy who discovers on his 11th birthday that he is a wizard and attends Hogwarts School of Witchcraft and Wizardry in the Scottish Highlands.",
    culturalSignificance: "Harry Potter is arguably modern Britain's biggest cultural export. It shaped a generation's perception of British boarding school traditions (houses, prefects, dining halls, school uniforms), British humor, and quintessential British railway stations like King's Cross (Platform 9¾). Almost every leading British actor of recent decades appeared in the films.",
    didYouKnow: "King's Cross Station in London installed a permanent half-embedded luggage trolley at Platform 9¾ where thousands of tourists queue daily for photographs in Gryffindor scarves.",
    iconicQuote: "It does not do to dwell on dreams and forget to live, remember that.",
    britishPhrases: [
      { term: "Blimey!", definition: "An informal British exclamation expressing surprise or amazement." },
      { term: "Boarding school", definition: "A school where pupils live and study during the term, a classic British institution." },
      { term: "Prefect", definition: "A senior student given special authority and responsibility over others." }
    ],
    readAloudText: "Harry Potter is a legendary British saga about a young wizard at Hogwarts School. It showcases British boarding school culture, friendship, and courage."
  },
  {
    id: "the-crown",
    title: "The Crown",
    category: "movies",
    categoryLabel: "🎬 Movies & TV",
    badge: "Royal Historical Drama",
    year: "2016 – 2023",
    creator: "Peter Morgan / Netflix & British Crew",
    image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=800&q=80",
    icon: "👑",
    shortDescription: "An intimate, lavish drama chronicling Queen Elizabeth II's life and reign through seven decades.",
    whatIsIt: "The Crown is an acclaimed historical drama series tracing the reign of Queen Elizabeth II from her marriage to Prince Philip in 1947 through to the 21st century. It examines the personal sacrifices, political crises, and constitutional duties of the House of Windsor.",
    culturalSignificance: "The series offers profound insight into the British constitutional monarchy, British political protocol, and the immense tension between private humanity and public duty ('the Crown must always win'). It sparked global fascination with British state ceremonies, country estates (Balmoral, Sandringham), and Prime Ministers from Winston Churchill to Margaret Thatcher.",
    didYouKnow: "The show recreated Buckingham Palace and Queen Elizabeth's coronation gown with museum-level fidelity, employing specialized British historical advisors and tailors.",
    iconicQuote: "The Crown must always win. The monarch is the visible representative of Britain's eternal continuity.",
    britishPhrases: [
      { term: "Audience with the Monarch", definition: "The weekly confidential meeting between the British Prime Minister and the reigning sovereign." },
      { term: "Stiff upper lip", definition: "The British cultural virtue of displaying stoicism, self-restraint, and courage in times of adversity." },
      { term: "Constitutional duty", definition: "The legal and symbolic obligation of the monarch to remain politically neutral." }
    ],
    readAloudText: "The Crown is a gripping drama depicting the reign of Queen Elizabeth II, exploring the heavy burden of royal duty and British political history."
  },
  {
    id: "sherlock-bbc",
    title: "Sherlock (BBC)",
    category: "movies",
    categoryLabel: "🎬 Movies & TV",
    badge: "Detective Mystery",
    year: "2010 – 2017",
    creator: "Steven Moffat & Mark Gatiss",
    image: "images/period_mystery.jpg",
    icon: "🔍",
    shortDescription: "A high-octane 21st-century reimagining of Sir Arthur Conan Doyle's iconic detective in modern London.",
    whatIsIt: "A contemporary BBC adaptation of Sir Arthur Conan Doyle's detective stories, starring Benedict Cumberbatch as consulting detective Sherlock Holmes and Martin Freeman as Dr. John Watson. Set in bustling modern London with smartphones, text overlays, and cab rides.",
    culturalSignificance: "The series re-energized London as a cinematic detective capital. It popularized 221B Baker Street, British forensic reasoning, dry British sarcasm, and the famous 'mind palace' cognitive method.",
    didYouKnow: "The exterior shots of 221B Baker Street were actually filmed on North Gower Street in London, right outside 'Speedy's Cafe', which has become a major pilgrimage destination for fans.",
    iconicQuote: "I'm not a psychopath, Anderson, I'm a high-functioning sociopath. Do your research.",
    britishPhrases: [
      { term: "Mind Palace", definition: "A mnemonic memory technique popularized by Sherlock to recall vast amounts of details." },
      { term: "Consulting Detective", definition: "Sherlock's self-invented unique job title as the only investigator police turn to when baffled." },
      { term: "Scotland Yard", definition: "The headquarters and colloquial nickname of London's Metropolitan Police Service." }
    ],
    readAloudText: "Sherlock is a brilliant modern London adaptation of Sir Arthur Conan Doyle's classic detective stories, starring Benedict Cumberbatch and Martin Freeman."
  },
  {
    id: "james-bond-skyfall",
    title: "James Bond: Skyfall",
    category: "movies",
    categoryLabel: "🎬 Movies & TV",
    badge: "Espionage Thriller",
    year: "2012 (Franchise 1962 – Present)",
    creator: "Sam Mendes / Ian Fleming",
    image: "images/curzon_cinema.jpg",
    icon: "🍸",
    shortDescription: "Britain's ultimate secret agent 007 defending MI6, London, and Queen & Country.",
    whatIsIt: "Skyfall is widely considered one of the pinnacle entries in the 60-year James Bond franchise. Directed by Sam Mendes, it sees Daniel Craig's Bond confront secrets from his past and M's leadership, culminating in a siege at his ancestral estate in the Scottish Highlands.",
    culturalSignificance: "James Bond (Agent 007) is the definitive symbol of British cool, understated luxury, Savile Row tailoring, Aston Martins, and British intelligence (MI6). During the London 2012 Olympics Opening Ceremony, Daniel Craig famously escorted Queen Elizabeth II in an official sketch.",
    didYouKnow: "The real headquarters of MI6 is located at Vauxhall Cross in London along the River Thames, and was legitimately featured as the building blown up on screen in Skyfall!",
    iconicQuote: "A martini. Shaken, not stirred.",
    britishPhrases: [
      { term: "For Queen and Country", definition: "A patriotic British expression denoting selfless duty to the British nation and sovereign." },
      { term: "MI6", definition: "The Military Intelligence Section 6, the UK's foreign intelligence service." },
      { term: "Savile Row", definition: "A Mayfair street in London world-famous for bespoke traditional men's tailoring." }
    ],
    readAloudText: "James Bond Skyfall is a thrilling British spy film showcasing 007's allegiance to MI6, London, and the Scottish Highlands."
  },
  {
    id: "paddington",
    title: "Paddington & Paddington 2",
    category: "movies",
    categoryLabel: "🎬 Movies & TV",
    badge: "Family & Heartwarming",
    year: "2014 & 2017",
    creator: "Paul King / Michael Bond",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
    icon: "🐻",
    shortDescription: "A polite Peruvian bear with a blue duffle coat and marmalade sandwiches navigating London.",
    whatIsIt: "A beloved live-action/CGI British comedy based on Michael Bond's children's books. Paddington arrives from 'Darkest Peru' at London's Paddington Station with a tag around his neck saying 'Please look after this bear. Thank you.' He is taken in by the eccentric Brown family in Notting Hill.",
    culturalSignificance: "Paddington embodies quintessential British values: polite manners, kindness to strangers, tea time, and London's welcoming multicultural spirit. In 2022, Paddington shared tea and marmalade with Queen Elizabeth II for her Platinum Jubilee video.",
    didYouKnow: "Paddington 2 famously held a 100% score on Rotten Tomatoes for years, beating out cinematic titans like Citizen Kane, and is revered by film critics worldwide as a masterpiece of British warmth.",
    iconicQuote: "If we're kind and polite, the world will be right.",
    britishPhrases: [
      { term: "Duffle coat", definition: "A traditional British coat made of thick wool fastened with wooden or horn toggles." },
      { term: "Marmalade", definition: "A traditional British citrus preserve usually made from bitter Seville oranges, eaten on toast." },
      { term: "Hard stare", definition: "A disciplinary look taught to Paddington by his Aunt Lucy for people who forget their manners." }
    ],
    readAloudText: "Paddington is a heartwarming British film about an endearing, polite bear in London who reminds everyone that kindness makes the world right."
  },
  {
    id: "doctor-who",
    title: "Doctor Who",
    category: "movies",
    categoryLabel: "🎬 Movies & TV",
    badge: "Sci-Fi Cult Phenomenon",
    year: "1963 – Present",
    creator: "Sydney Newman, C.E. Webber & Donald Wilson",
    image: "images/tube_guide.jpg",
    icon: "⏳",
    shortDescription: "An eccentric Time Lord traveling through time and space inside a blue British police telephone box.",
    whatIsIt: "The world's longest-running science-fiction television series. It chronicles the adventures of the Doctor, an extraterrestrial Time Lord from Gallifrey who travels across the universe in the TARDIS (Time And Relative Dimension In Space), disguised as a 1960s British blue police box.",
    culturalSignificance: "A bedrock of British television heritage for over 60 years. The concept of 'regeneration' allows different British actors (from David Tennant and Matt Smith to Jodie Whittaker and Ncuti Gatwa) to reinvent the character while preserving continuity. Children in Britain grew up 'hiding behind the sofa' from Daleks.",
    didYouKnow: "The British police telephone box was an everyday fixture on UK streets in the 1950s and 60s for bobbies (police officers) to call their stations. Today, people worldwide only recognize it as the Doctor's TARDIS!",
    iconicQuote: "We're all stories in the end. Just make it a good one, eh?",
    britishPhrases: [
      { term: "TARDIS", definition: "Acronym for Time And Relative Dimension In Space; colloquially used to describe something surprisingly spacious inside." },
      { term: "Dalek", definition: "The Doctor's arch-enemies, cyborgs infamous for their metallic cry: 'Exterminate!'" },
      { term: "Sonic Screwdriver", definition: "The Doctor's versatile non-violent gadget used to unlock doors and scan technology." }
    ],
    readAloudText: "Doctor Who is a celebrated British science fiction television series following a time-traveling alien hero in a classic blue police telephone box."
  },
  {
    id: "peaky-blinders",
    title: "Peaky Blinders",
    category: "movies",
    categoryLabel: "🎬 Movies & TV",
    badge: "Period Crime Drama",
    year: "2013 – 2022",
    creator: "Steven Knight",
    image: "images/winter_fashion.jpg",
    icon: "🧢",
    shortDescription: "Tommy Shelby and his ruthless Birmingham gang rising through power in post-WWI industrial Britain.",
    whatIsIt: "A stylish British historical period crime drama following Tommy Shelby (Cillian Murphy) and the Shelby crime family in post-First World War Birmingham, navigating bookmaking, political intrigue, and turf wars in industrial England.",
    culturalSignificance: "Peaky Blinders put Britain's second city, Birmingham ('Brum'), on the global cultural map. It sparked an international fashion resurgence in flat caps, tweed waistcoats, overcoats, and undercut hairstyles.",
    didYouKnow: "The real Peaky Blinders were a street gang active in Birmingham in the 1890s. While folklore claimed they hid razor blades in their caps, historians note that safety razors were an expensive luxury item back then!",
    iconicQuote: "By order of the Peaky Blinders!",
    britishPhrases: [
      { term: "Flat cap", definition: "A rounded men's cap with a small stiff brim in front, traditionally worn by British working classes." },
      { term: "Brummie", definition: "A native person from the English city of Birmingham, or their distinct regional accent." },
      { term: "Garrison", definition: "A neighborhood pub that serves as the strategic headquarters for the Shelby family." }
    ],
    readAloudText: "Peaky Blinders is an intense British period drama about Tommy Shelby and his Birmingham gang navigating crime, war trauma, and ambition."
  },
  {
    id: "notting-hill",
    title: "Notting Hill",
    category: "movies",
    categoryLabel: "🎬 Movies & TV",
    badge: "Romantic Comedy",
    year: "1999",
    creator: "Richard Curtis (Writer) / Roger Michell (Director)",
    image: "images/soho_cafe.jpg",
    icon: "💐",
    shortDescription: "A bumbling London travel bookshop owner falls in love with the world's most famous American film star.",
    whatIsIt: "A quintessentially British romantic comedy starring Hugh Grant as William Thacker, an unassuming London travel bookstore owner, and Julia Roberts as Anna Scott, a glamorous Hollywood superstar who walks into his Portobello Road shop.",
    culturalSignificance: "Written by Richard Curtis (master of British rom-coms like Four Weddings and Love Actually), it immortalized London's Notting Hill neighborhood, pastel townhouses, Portobello Market, and self-deprecating British awkwardness.",
    didYouKnow: "The famous blue front door of William's flat in the movie actually belonged to writer Richard Curtis in real life! It was later auctioned for charity.",
    iconicQuote: "I'm also just a girl, standing in front of a boy, asking him to love her.",
    britishPhrases: [
      { term: "Self-deprecating", definition: "Modest or critical about oneself; a hallmark of British conversational politeness." },
      { term: "Bumbling", definition: "Awkward, endearing, and prone to stumbling over words in a charming manner." },
      { term: "Portobello Road", definition: "A famous street market in Notting Hill known for antiques, vintage fashion, and street food." }
    ],
    readAloudText: "Notting Hill is a beloved British romantic comedy set in West London, celebrating eccentric friendships and charming British wit."
  },
  {
    id: "monty-python",
    title: "Monty Python & the Holy Grail",
    category: "movies",
    categoryLabel: "🎬 Movies & TV",
    badge: "British Surreal Satire",
    year: "1975",
    creator: "Graham Chapman, John Cleese, Terry Gilliam, Eric Idle, Terry Jones, Michael Palin",
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    icon: "🥥",
    shortDescription: "King Arthur and his knights questing for the Grail with coconut shells instead of horses.",
    whatIsIt: "A legendary British absurdist comedy film parodying the legend of King Arthur's search for the Holy Grail, written and performed by the Monty Python comedy troupe.",
    culturalSignificance: "Monty Python revolutionized British and global comedy much like the Beatles revolutionized music. Their surrealist sketches, deadpan irony, and silly walk parodies laid the foundation for modern alternative comedy.",
    didYouKnow: "Because the film had an extremely low budget and couldn't afford real horses for the knights, the actors clapped coconut halves together to simulate hoofbeats—creating an iconic comedy gag!",
    iconicQuote: "'Tis but a scratch! Just a flesh wound!",
    britishPhrases: [
      { term: "'Tis but a scratch", definition: "An ironic British understatement downplaying severe injury or misfortune." },
      { term: "Deadpan", definition: "Delivering hilarious or absurd lines with a completely expressionless, serious face." },
      { term: "Absurdism", definition: "Humor based on illogical, bizarre, and delightfully nonsensical situations." }
    ],
    readAloudText: "Monty Python and the Holy Grail is a pinnacle of British absurd comedy, featuring King Arthur, the Black Knight, and clattering coconuts."
  },
  {
    id: "pride-and-prejudice-film",
    title: "Pride & Prejudice (2005 Film)",
    category: "movies",
    categoryLabel: "🎬 Movies & TV",
    badge: "Period Romance Masterpiece",
    year: "2005",
    creator: "Joe Wright / Jane Austen",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    icon: "💌",
    shortDescription: "Keira Knightley as Elizabeth Bennet navigating romance, class, and Mr. Darcy in picturesque rural England.",
    whatIsIt: "A visually stunning cinematic adaptation of Jane Austen's 1813 novel, directed by Joe Wright and starring Keira Knightley and Matthew Macfadyen. Set across dramatic English landscapes, rolling morning mists, and Georgian stately homes.",
    culturalSignificance: "The film represents Britain's revered tradition of period costume drama (heritage cinema). The moment Mr. Darcy flexes his hand after helping Elizabeth into her carriage became an iconic romantic motif in pop culture.",
    didYouKnow: "The film was shot entirely on location in English country estates, including Chatsworth House in Derbyshire, which is widely believed to be Jane Austen's real-life inspiration for Darcy's Pemberley.",
    iconicQuote: "You have bewitched me, body and soul, and I love, I love, I love you.",
    britishPhrases: [
      { term: "Stately home", definition: "A grand, historically significant country mansion in the United Kingdom." },
      { term: "Gentry", definition: "People of high social standing and wealth below the nobility in historical Britain." },
      { term: "Etiquette", definition: "The customary code of polite behavior in society or among members of a particular class." }
    ],
  },
  {
    id: "pinewood-studios",
    title: "Pinewood Studios & The 007 Stage",
    category: "movies",
    categoryLabel: "🎬 Movies & TV",
    badge: "Film Production Heritage",
    year: "1936 – Present",
    creator: "Charles Boot & J. Arthur Rank / British Cinema",
    image: "images/curzon_cinema.jpg",
    icon: "🎥",
    shortDescription: "The legendary British studio complex in Buckinghamshire where James Bond, Star Wars, and Superman were filmed.",
    whatIsIt: "Pinewood Studios is Britain's most celebrated film and television production studio, situated in Iver Heath, Buckinghamshire, just west of London. Opened in 1936, it is world-renowned for its massive soundstages, particularly the iconic Albert R. Broccoli 007 Stage originally engineered for 'The Spy Who Loved Me'.",
    culturalSignificance: "Pinewood Studios is the crown jewel of British cinema infrastructure and craft. For nearly a century, British set constructors, special effects wizards, stunt choreographers, and directors have built colossal practical sets here for global franchises including James Bond, Star Wars, Harry Potter, Superman, Batman, and Marvel. It symbolizes Britain's enduring superpower status in film production.",
    didYouKnow: "The 007 Stage at Pinewood is one of the largest purpose-built soundstages on earth, containing an enormous indoor water tank holding millions of liters of water for filming submarine, ocean, and naval battles indoors!",
    iconicQuote: "Pinewood Studios, which opened in 1936, is the legendary home where British cinematic imagination became real.",
    britishPhrases: [
      { term: "Soundstage", definition: "A soundproof, hangar-sized indoor building designed specifically for film production and elaborate sets." },
      { term: "007 Stage", definition: "The colossal, dedicated soundstage at Pinewood Studios named after James Bond producer Albert R. Broccoli." },
      { term: "Practical effects", definition: "Physical movie magic constructed on set (explosions, full-scale vehicle models, water tanks) rather than computer-generated CGI." }
    ],
    readAloudText: "Pinewood Studios is the world-famous British film studio near London, celebrated as the home of James Bond and the iconic zero zero seven stage."
  },

  // =========================================================================
  // 📚 LITERATURE & BOOKS
  // =========================================================================
  {
    id: "1984-orwell",
    title: "1984",
    category: "books",
    categoryLabel: "📚 Literature",
    badge: "Dystopian Classic",
    year: "Published 1949",
    creator: "George Orwell (Eric Arthur Blair)",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    icon: "👁️",
    shortDescription: "A chilling vision of totalitarian surveillance, thoughtcrime, and psychological manipulation.",
    whatIsIt: "1984 is a dystopian social science-fiction novel written by English author George Orwell. It takes place in a nightmarish future London (Airstrip One) ruled by the totalitarian Party and its omnipresent leader, Big Brother.",
    culturalSignificance: "Orwell coined terminology that has permanently entered the English political lexicon: 'Big Brother', 'thoughtcrime', 'Doublethink', 'Newspeak', and 'Memory Hole'. It serves as humanity's most influential literary defense of individual free thought and objective truth.",
    didYouKnow: "Orwell wrote the majority of 1984 while battling severe tuberculosis in a remote, windswept farmhouse on the Scottish Isle of Jura.",
    iconicQuote: "War is peace. Freedom is slavery. Ignorance is strength.",
    britishPhrases: [
      { term: "Big Brother", definition: "A person or organization in power that monitors and controls everything you do." },
      { term: "Thoughtcrime", definition: "The crime of holding unspoken opinions that disagree with the governing power." },
      { term: "Orwellian", definition: "An adjective describing totalitarian, manipulative, or deceptively oppressive conditions." }
    ],
    readAloudText: "1984 by George Orwell is a monumental British dystopian novel warning against totalitarian control, surveillance, and loss of free thought."
  },
  {
    id: "pride-and-prejudice-book",
    title: "Pride and Prejudice",
    category: "books",
    categoryLabel: "📚 Literature",
    badge: "Romantic Comedy Novel",
    year: "Published 1813",
    creator: "Jane Austen",
    image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=800&q=80",
    icon: "📖",
    shortDescription: "Jane Austen's sparkling comedy of manners exploring marriage, pride, and moral growth in Regency England.",
    whatIsIt: "A timeless 1813 novel that centers on the spirited and quick-witted Elizabeth Bennet and the wealthy, brooding Fitzwilliam Darcy. It critiques social climbing, aristocratic snobbery, and hasty first impressions.",
    culturalSignificance: "Austen is regarded as one of English literature's greatest stylists. Pride and Prejudice has inspired hundreds of adaptations and modern retellings and remains on the UK's £10 banknote alongside Austen's portrait.",
    didYouKnow: "Jane Austen originally titled the draft 'First Impressions' before renaming it 'Pride and Prejudice' when she revised it for publication in 1813.",
    iconicQuote: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    britishPhrases: [
      { term: "Comedy of manners", definition: "A genre of literature that satirizes the manners and affectations of a social class." },
      { term: "Regency era", definition: "The period in British history (roughly 1811–1820) when King George IV ruled as Prince Regent." },
      { term: "Snobbery", definition: "The character of judging people solely by their wealth, title, or social standing." }
    ],
    readAloudText: "Pride and Prejudice by Jane Austen is a masterpiece of English wit and romantic literature, analyzing pride, social status, and genuine love."
  },
  {
    id: "sherlock-holmes-books",
    title: "The Adventures of Sherlock Holmes",
    category: "books",
    categoryLabel: "📚 Literature",
    badge: "Victorian Mystery",
    year: "Published 1892",
    creator: "Sir Arthur Conan Doyle",
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
    icon: "🎻",
    shortDescription: "The detective who solved Victorian London's most perplexing crimes with pure deductive science.",
    whatIsIt: "A collection of twelve short detective stories featuring Sherlock Holmes and Dr. John Watson, first serialized in The Strand Magazine. Holmes unravels cases through razor-sharp observation, chemistry, and forensic science.",
    culturalSignificance: "Sherlock Holmes is recorded in the Guinness World Records as the most portrayed human literary character in film and TV history. He defined the detective genre and introduced scientific forensic methodology to popular culture.",
    didYouKnow: "When Conan Doyle killed off Sherlock Holmes at the Reichenbach Falls in 1893, thousands of Londoners wore black armbands in mourning, forcing Doyle to eventually bring him back to life!",
    iconicQuote: "When you have eliminated the impossible, whatever remains, however improbable, must be the truth.",
    britishPhrases: [
      { term: "Deductive reasoning", definition: "A logical process where a conclusion is based on the concordance of multiple premises." },
      { term: "Baker Street Irregulars", definition: "A fictional intelligence network of street urchins employed by Sherlock Holmes in London." },
      { term: "Elementary", definition: "Colloquially used to mean straightforward, simple, or obvious." }
    ],
    readAloudText: "The Adventures of Sherlock Holmes by Arthur Conan Doyle established the modern detective story in the gas-lit streets of Victorian London."
  },
  {
    id: "the-lord-of-the-rings",
    title: "The Lord of the Rings & The Hobbit",
    category: "books",
    categoryLabel: "📚 Literature",
    badge: "High Fantasy Epic",
    year: "Published 1954 – 1955",
    creator: "J.R.R. Tolkien",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    icon: "💍",
    shortDescription: "The epic fantasy masterpiece rooted in Oxford linguistics, English folklore, and pastoral landscapes.",
    whatIsIt: "An epic high-fantasy novel written by Oxford philology professor J.R.R. Tolkien. It follows the quest of the hobbit Frodo Baggins to destroy the One Ring in the fires of Mount Doom, saving Middle-earth from the Dark Lord Sauron.",
    culturalSignificance: "Tolkien created the modern fantasy genre from scratch, constructing entire Elvish languages, mythologies, and maps. 'The Shire'—the peaceful, pub-loving homeland of the Hobbits—was directly inspired by the rural English countryside of Worcestershire and Oxfordshire.",
    didYouKnow: "Tolkien and his close friend C.S. Lewis (author of The Chronicles of Narnia) met weekly at 'The Eagle and Child' pub in Oxford in an informal literary group called 'The Inklings'.",
    iconicQuote: "Not all those who wander are lost.",
    britishPhrases: [
      { term: "Pastoral", definition: "Associated with the peaceful, charming, agricultural qualities of the English countryside." },
      { term: "Second breakfast", definition: "A beloved hobbit tradition of having an extra meal mid-morning before luncheon." },
      { term: "Fellowship", definition: "A group of people bound together in companionship and common purpose." }
    ],
    readAloudText: "The Lord of the Rings by J.R.R. Tolkien is an epic fantasy masterwork born from Oxford scholarship and love for the English countryside."
  },
  {
    id: "alice-in-wonderland",
    title: "Alice's Adventures in Wonderland",
    category: "books",
    categoryLabel: "📚 Literature",
    badge: "Literary Nonsense",
    year: "Published 1865",
    creator: "Lewis Carroll (Charles Lutwidge Dodgson)",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    icon: "🐇",
    shortDescription: "A whimsical journey down a rabbit hole into a topsy-turvy world of tea parties and talking cards.",
    whatIsIt: "A classic children's and satirical fantasy novel written by Oxford mathematician Charles Dodgson under the pen name Lewis Carroll. Alice falls through a rabbit hole into Wonderland, encountering the Cheshire Cat, the Mad Hatter, and the Queen of Hearts.",
    culturalSignificance: "It is one of the premier examples of the British 'literary nonsense' genre. Carroll played with logic, linguistic puns, and British Victorian propriety, influencing writers from James Joyce to John Lennon.",
    didYouKnow: "The phrase 'Mad as a hatter' originated in 18th and 19th-century Britain because felt hat makers suffered from mercury poisoning, which caused tremors and erratic behavior.",
    iconicQuote: "We're all mad here. I'm mad. You're mad.",
    britishPhrases: [
      { term: "Down the rabbit hole", definition: "To enter into a bizarre, confusing, or unexpectedly deep situation." },
      { term: "Mad Hatter's tea party", definition: "A chaotic, eccentric social gathering where ordinary rules do not apply." },
      { term: "Nonsense verse", definition: "A form of poetry using invented words or playful absurdity that makes humorous poetic sense." }
    ],
    readAloudText: "Alice in Wonderland by Lewis Carroll is a sparkling Victorian classic that playfully bends English logic, language, and teatime etiquette."
  },
  {
    id: "great-expectations",
    title: "Great Expectations",
    category: "books",
    categoryLabel: "📚 Literature",
    badge: "Victorian Social Drama",
    year: "Published 1861",
    creator: "Charles Dickens",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80",
    icon: "🕯️",
    shortDescription: "An orphan boy named Pip rising from the Kentish marshes to wealth and disillusionment in London.",
    whatIsIt: "A coming-of-age novel (Bildungsroman) by Charles Dickens following the orphan Pip, who receives an anonymous fortune from an unknown benefactor and leaves the Kent blacksmith forge for high society in London.",
    culturalSignificance: "Dickens is the definitive chronicler of Victorian London, from foggy cobbles to social inequality. Characters like Miss Havisham, decaying in her yellowed wedding dress beside a cobwebbed wedding cake, are indelible figures of British literary imagination.",
    didYouKnow: "Charles Dickens campaigned passionately for children's welfare and working-class literacy; his writings played a measurable role in reforming British Victorian labor and debtor laws.",
    iconicQuote: "Ask no questions, and you'll be told no lies.",
    britishPhrases: [
      { term: "Dickensian", definition: "Reminiscent of the poverty, squalor, or colorful eccentric characters of Victorian England." },
      { term: "Gentleman", definition: "Historically in Britain, a man of noble birth or polished character and leisure." },
      { term: "Blacksmith forge", definition: "A workshop where iron was heated and shaped, representing traditional British craftsmanship." }
    ],
    readAloudText: "Great Expectations by Charles Dickens depicts Victorian London, social ambition, and the true meaning of character and loyalty."
  },
  {
    id: "frankenstein",
    title: "Frankenstein",
    category: "books",
    categoryLabel: "📚 Literature",
    badge: "Gothic & Sci-Fi Genesis",
    year: "Published 1818",
    creator: "Mary Shelley",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
    icon: "⚡",
    shortDescription: "The birth of modern science fiction written by an 18-year-old British woman during a stormy summer.",
    whatIsIt: "A Gothic masterpiece and pioneering science-fiction novel written by Mary Wollstonecraft Shelley. It tells the story of Victor Frankenstein, a young scientist who creates a sapient creature in an unorthodox scientific experiment, only to abandon him in horror.",
    culturalSignificance: "Written during the British Romantic era, it questioned humanity's relationship with scientific ambition, technological hubris, and empathy. The creature—eloquent and philosophical in the book—became a foundational cultural archetype worldwide.",
    didYouKnow: "Mary Shelley conceived the story when she was just 18 during the 'Year Without a Summer' (1816) at Lake Geneva, where Lord Byron challenged guests to each write a ghost story.",
    iconicQuote: "Beware; for I am fearless, and therefore powerful.",
    britishPhrases: [
      { term: "Hubris", definition: "Dangerous overconfidence or excessive pride, especially toward nature or ethics." },
      { term: "Gothic novel", definition: "A genre of fiction characterized by mystery, dark romance, decaying castles, and the supernatural." },
      { term: "The Creature", definition: "In the original novel, the being is never called 'Frankenstein'—Frankenstein is the doctor." }
    ],
    readAloudText: "Frankenstein by Mary Shelley is the groundbreaking Gothic novel that birthed science fiction and warned against reckless ambition."
  },
  {
    id: "murder-on-the-orient-express",
    title: "Murder on the Orient Express",
    category: "books",
    categoryLabel: "📚 Literature",
    badge: "Golden Age Whodunit",
    year: "Published 1934",
    creator: "Agatha Christie",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80",
    icon: "🚂",
    shortDescription: "Hercule Poirot solving an impossible murder aboard a snowbound luxury continental train.",
    whatIsIt: "One of Agatha Christie's most ingenious mystery novels. Detective Hercule Poirot must deduce which passenger aboard the snowed-in Orient Express stabbed an American tycoon twelve times in a locked compartment.",
    culturalSignificance: "Agatha Christie is officially recognized by Guinness World Records as the best-selling fiction writer of all time, with over 2 billion books sold. She established the Golden Age of British Detective Fiction and the 'closed-circle whodunit' formula.",
    didYouKnow: "Agatha Christie was an avid traveler who frequently rode the real Orient Express train from London to Istanbul and Baghdad with her archaeologist husband Sir Max Mallowan.",
    iconicQuote: "The impossible could not have happened, therefore the impossible must be possible in spite of appearances.",
    britishPhrases: [
      { term: "Whodunit", definition: "A classic complex mystery story about a murder where the identity of the culprit is hidden until the end." },
      { term: "Red herring", definition: "A clue designed to be misleading or distract attention from the real truth." },
      { term: "Little grey cells", definition: "Poirot's affectionate term for the brain neurons responsible for analytical thinking." }
    ],
    readAloudText: "Murder on the Orient Express by Agatha Christie is an iconic British whodunit celebrated for its unmatched twist and clever deduction."
  },
  {
    id: "jane-eyre",
    title: "Jane Eyre",
    category: "books",
    categoryLabel: "📚 Literature",
    badge: "Victorian Passion & Morals",
    year: "Published 1847",
    creator: "Charlotte Brontë (Currer Bell)",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80",
    icon: "🏰",
    shortDescription: "An independent governess finding love, dark secrets, and self-respect at Thornfield Hall.",
    whatIsIt: "A pioneering Victorian novel by Charlotte Brontë following the orphan Jane Eyre, who becomes a governess to Mr. Edward Rochester's ward at Thornfield Hall, only to discover a terrifying secret locked in the attic.",
    culturalSignificance: "Jane Eyre revolutionized prose fiction by being the first to focus on the inner moral, emotional, and spiritual development of an independent female protagonist. The rugged Yorkshire moors where the Brontë sisters lived remain a shrine to British literature.",
    didYouKnow: "Charlotte Brontë published the novel under the gender-neutral pseudonym 'Currer Bell' because 19th-century publishers and critics frequently dismissed women writers.",
    iconicQuote: "I am no bird; and no net ensnares me; I am a free human being with an independent will.",
    britishPhrases: [
      { term: "Governess", definition: "A woman employed to teach children in a private household, common in Victorian Britain." },
      { term: "Yorkshire moors", definition: "Vast expanses of wild, uncultivated heather-covered upland in northern England." },
      { term: "Byronic hero", definition: "A brooding, charismatic, complex romantic hero with a troubled past, like Mr. Rochester." }
    ],
    readAloudText: "Jane Eyre by Charlotte Brontë is an inspiring British classic highlighting dignity, female independence, and romantic resilience."
  },
  {
    id: "bridget-jones-diary",
    title: "Bridget Jones's Diary",
    category: "books",
    categoryLabel: "📚 Literature",
    badge: "Modern London Comedy",
    year: "Published 1996",
    creator: "Helen Fielding",
    image: "images/streaming_binge.jpg",
    icon: "🍷",
    shortDescription: "The laugh-out-loud chronicles of a 30-something single woman navigating life and romance in 1990s London.",
    whatIsIt: "A bestselling comic novel written in diary format by Helen Fielding, charting a year in the life of Bridget Jones, an imperfect 32-year-old Londoner preoccupied with calorie-counting, her career in publishing, and chaotic romantic dilemmas.",
    culturalSignificance: "Loosely inspired by Pride and Prejudice (with her love interest even named Mark Darcy!), it became a modern British pop-culture phenomenon, capturing female friendship, Chardonnay evenings, and urban British singleton life.",
    didYouKnow: "Colin Firth played Mr. Darcy in the 1995 BBC Pride & Prejudice that Helen Fielding obsessed over, and was subsequently cast as Mark Darcy in the Bridget Jones movie adaptation!",
    iconicQuote: "I like you very much. Just as you are.",
    britishPhrases: [
      { term: "Singleton", definition: "A lighthearted British slang term for a person who is not currently in a romantic relationship." },
      { term: "Chardonnay", definition: "The quintessential 1990s London post-work white wine of choice." },
      { term: "Self-improvement", definition: "Bridget's perpetual New Year's resolution to improve her life, fitness, and career." }
    ],
    readAloudText: "Bridget Jones's Diary is a witty modern London classic celebrating relatable imperfection, humor, and British friendship."
  },

  // =========================================================================
  // 🇬🇧 UK CULTURE, TRADITIONS & ICONS
  // =========================================================================
  {
    id: "afternoon-tea",
    title: "Traditional Afternoon Tea",
    category: "culture",
    categoryLabel: "🇬🇧 Culture & Tradition",
    badge: "Culinary Ritual",
    year: "Established c. 1840",
    creator: "Anna Maria Russell, Duchess of Bedford",
    image: "images/afternoon_tea.jpg",
    icon: "🫖",
    shortDescription: "Tiered cake stands, warm scones with clotted cream, finger sandwiches, and fine loose-leaf tea.",
    whatIsIt: "Afternoon Tea is a quintessential British culinary tradition served between 3:30 and 5:00 PM. It features a three-tiered stand: savory crustless finger sandwiches (cucumber, smoked salmon, egg mayonnaise) on the bottom, warm scones with strawberry jam and clotted cream in the middle, and delicate pastries on top.",
    culturalSignificance: "Invented around 1840 by the 7th Duchess of Bedford to stave off hunger between light luncheon and late dinner. It remains one of the world's most recognizable symbols of British hospitality and elegance, served everywhere from village tearooms to The Ritz London.",
    didYouKnow: "There is a fiercely debated regional rivalry: in Devon, clotted cream is spread first, topped with jam. In Cornwall, jam goes first, topped with a dollop of cream! Even the Royal Family has their preference.",
    iconicQuote: "There are few hours in life more agreeable than the hour dedicated to the ceremony known as afternoon tea. — Henry James",
    britishPhrases: [
      { term: "Clotted cream", definition: "A thick, velvety traditional dairy cream made in Devon and Cornwall with a rich golden crust." },
      { term: "Fancy a cuppa?", definition: "The UK's most common friendly question asking if someone would like a cup of tea." },
      { term: "Finger sandwiches", definition: "Delicate, crustless rectangular sandwiches designed to be eaten neatly in two bites." }
    ],
    readAloudText: "Afternoon Tea is a beloved British tradition of fine tea, warm scones with clotted cream and jam, and crustless finger sandwiches."
  },
  {
    id: "sunday-roast-pub",
    title: "The Sunday Roast & The British Pub",
    category: "culture",
    categoryLabel: "🇬🇧 Culture & Tradition",
    badge: "Social Tradition",
    year: "Centuries-old Heritage",
    creator: "British Community & Publicans",
    image: "images/succulent_sunday_roast.jpg",
    icon: "🥩",
    shortDescription: "Roast beef, crispy roast potatoes, Yorkshire pudding, rich gravy, and cozy community pub warmth.",
    whatIsIt: "The Sunday Roast is a sacred weekly meal traditionally enjoyed on Sunday afternoons with family or friends at a local public house (pub). It consists of roasted meat (beef, lamb, pork, or chicken), roast potatoes, seasonal vegetables, Yorkshire pudding, and lashings of piping-hot gravy.",
    culturalSignificance: "The pub (short for 'public house') is the beating heart of British community life—not just a drinking venue, but a democratic living room where people of all ages converse, play darts, participate in pub quizzes, and unwind by an open fireplace.",
    didYouKnow: "Yorkshire puddings were originally cooked on an open spit beneath roasting meat to catch all the dripping juices and fats so nothing was wasted!",
    iconicQuote: "The pub is the English parliament of the ordinary person.",
    britishPhrases: [
      { term: "Yorkshire pudding", definition: "A baked savory batter made from eggs, flour, and milk that rises into an airy, crispy cup for gravy." },
      { term: "Local (pub)", definition: "Your neighborhood pub where you are a regular and the staff know your name." },
      { term: "Lashings of gravy", definition: "A classic British phrase meaning generous, abundant pourings of rich pan gravy." }
    ],
    readAloudText: "The Sunday Roast at the local pub is Britain's favorite comfort tradition, complete with roast beef, Yorkshire pudding, and gravy."
  },
  {
    id: "fish-and-chips",
    title: "Fish & Chips with Mushy Peas",
    category: "culture",
    categoryLabel: "🇬🇧 Culture & Tradition",
    badge: "National Dish",
    year: "Popularized 1860s",
    creator: "British Working-Class Heritage",
    image: "images/crispy_fish_chips.jpg",
    icon: "🐟",
    shortDescription: "Crispy beer-battered cod or haddock, thick chunky chips, malt vinegar, and savory mushy peas.",
    whatIsIt: "The quintessential British takeaway dish: fresh white fish (usually Atlantic cod or haddock) dipped in a crispy golden batter, deep-fried, and served alongside thick-cut potato chips, drowned in malt vinegar and salt, often accompanied by mushy peas and tartare sauce.",
    culturalSignificance: "Fish and chips sustained the British working class through the Industrial Revolution and was one of the very few foods never rationed during World War II because Winston Churchill considered it vital for national morale.",
    didYouKnow: "Historically, fish and chips was wrapped in old newspaper to keep it warm and absorb steam. Today, clean greaseproof paper with printed newspaper headlines is used for hygiene!",
    iconicQuote: "Salt and vinegar on yours, love?",
    britishPhrases: [
      { term: "Chippy", definition: "Informal British slang for a traditional fish and chip takeaway shop." },
      { term: "Mushy peas", definition: "Dried marrowfat peas simmered until they form a thick, comforting green mash." },
      { term: "Scraps", definition: "Free crunchy bits of fried batter collected from the fryer and sprinkled over chips upon request." }
    ],
    readAloudText: "Fish and chips is the ultimate British comfort meal, best enjoyed hot with salt, malt vinegar, and mushy peas by the seaside."
  },
  {
    id: "mind-the-gap-tube",
    title: "\"Mind the Gap\" & The London Tube",
    category: "culture",
    categoryLabel: "🇬🇧 Culture & Tradition",
    badge: "London Transit Icon",
    year: "Opened 1863 (Announcement 1968)",
    creator: "London Underground / Oswald Moss",
    image: "images/tube_guide.jpg",
    icon: "🚇",
    shortDescription: "The world's first underground railway and its world-famous safety catchphrase.",
    whatIsIt: "The London Underground, colloquially known as 'The Tube', opened in 1863 as the first subterranean transit network in history. 'Mind the Gap' is the automated safety voice warning travelers to watch the space between the train door and curved platform edge.",
    culturalSignificance: "The Tube's red and blue 'Roundel' emblem and Harry Beck's schematic 1931 topological map are internationally recognized masterpieces of British graphic design. London commuters observe unwritten Tube rules strictly: stand on the right of the escalator, walk on the left, and maintain quiet respect.",
    didYouKnow: "During the Blitz bombing in World War II, London Underground platforms sheltered tens of thousands of London citizens every night from air raids.",
    iconicQuote: "Mind the gap between the train and the platform.",
    britishPhrases: [
      { term: "The Tube", definition: "The colloquial British name for the London Underground rail system." },
      { term: "Stand on the right", definition: "The cardinal rule of London Underground escalators—violating it draws stern glares from commuters." },
      { term: "Oyster Card", definition: "London's smart travel contactless card used across buses, trains, and underground lines." }
    ],
    readAloudText: "The London Underground is the world's oldest subway system, famous for its schematic map and the iconic phrase: Mind the gap."
  },
  {
    id: "british-queuing-politeness",
    title: "Queuing & British Politeness",
    category: "culture",
    categoryLabel: "🇬🇧 Culture & Tradition",
    badge: "Social Etiquette",
    year: "Enduring Cultural Norm",
    creator: "British Social Etiquette",
    image: "https://images.unsplash.com/photo-1520986606214-8b456906c813?auto=format&fit=crop&w=800&q=80",
    icon: "🚶",
    shortDescription: "Orderly lines, apologizing when someone bumps into you, and the art of subtle social harmony.",
    whatIsIt: "The British queuing ritual is the strict adherence to waiting one's turn in a neat, orderly single file at bus stops, shops, and train stations. It is paired with an instinctive cultural impulse to say 'Sorry!', 'Please', and 'Thank you' in virtually every social interaction.",
    culturalSignificance: "Queuing is considered a moral duty representing fairness and civic equality. Jumping a queue ('pushing in') is seen as the ultimate social transgression in Britain, met with audible collective tutting and frosty glares.",
    didYouKnow: "Studies showed that British people will instinctively apologize to a lamppost or a mannequin if they accidentally bump into it on the street!",
    iconicQuote: "An Englishman, even if he is alone, forms an orderly queue of one. — George Mikes",
    britishPhrases: [
      { term: "Tutting", definition: "Making a clicking sound with the tongue against the palate to express mild disapproval without confrontation." },
      { term: "Pushing in", definition: "The unacceptable act of cutting ahead of someone in a queue." },
      { term: "After you", definition: "A polite phrase used when yielding a doorway, seat, or turn to someone else." }
    ],
    readAloudText: "Queuing and politeness are central to British social etiquette, governed by mutual respect, orderly lines, and frequent apologies."
  },
  {
    id: "guy-fawkes-bonfire-night",
    title: "Guy Fawkes Night (Bonfire Night)",
    category: "culture",
    categoryLabel: "🇬🇧 Culture & Tradition",
    badge: "Autumn Festival",
    year: "Celebrated since 1605 (Nov 5)",
    creator: "The Gunpowder Plot",
    image: "https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?auto=format&fit=crop&w=800&q=80",
    icon: "🎆",
    shortDescription: "Towering bonfires, sparkling fireworks, jacket potatoes, and remembering the 5th of November.",
    whatIsIt: "An annual British celebration held every 5th of November. Communities gather in public parks around massive wooden bonfires, burn effigies of Guy Fawkes (the 'Guy'), watch spectacular firework displays, and eat baked jacket potatoes, parkin cake, and toasted marshmallows.",
    culturalSignificance: "It commemorates the failure of the 1605 Gunpowder Plot, in which Guy Fawkes and Catholic conspirators attempted to blow up the Houses of Parliament and King James I with 36 barrels of gunpowder.",
    didYouKnow: "To this very day, the Yeomen of the Guard (the Queen/King's personal bodyguards) conduct a ceremonial lantern search of the cellars beneath the Houses of Parliament before every State Opening!",
    iconicQuote: "Remember, remember, the fifth of November, gunpowder, treason, and plot.",
    britishPhrases: [
      { term: "Penny for the Guy", definition: "A historical tradition where children asked for pennies to buy fireworks while showing handmade effigies." },
      { term: "Parkin", definition: "A traditional sticky northern English gingerbread cake made with oatmeal and black treacle eaten on Bonfire Night." },
      { term: "Sparklers", definition: "Handheld metal sticks that emit bright sparkling light, beloved by British children in autumn." }
    ],
    readAloudText: "Bonfire Night is celebrated across Britain every November fifth with towering bonfires, fireworks, and historical remembrance."
  },
  {
    id: "big-ben-westminster",
    title: "Big Ben & The Palace of Westminster",
    category: "culture",
    categoryLabel: "🇬🇧 Culture & Tradition",
    badge: "Architectural Icon",
    year: "Completed 1859",
    creator: "Charles Barry & Augustus Pugin",
    image: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=800&q=80",
    icon: "🕰️",
    shortDescription: "The world's most famous four-faced chiming clock tower standing guard over the River Thames.",
    whatIsIt: "The Elizabeth Tower, universally known by its bell's nickname 'Big Ben', is the magnificent neo-Gothic clock tower adjoining the Houses of Parliament on the banks of the River Thames in central London.",
    culturalSignificance: "Big Ben's deep, resonant chimes (the Westminster Quarters) are broadcast live daily on BBC Radio and signal midnight on New Year's Eve across the UK. It is the international visual symbol of London and British parliamentary democracy.",
    didYouKnow: "Technically, 'Big Ben' is not the name of the tower or the clock—it is only the nickname of the colossal 13.7-tonne Great Bell hanging inside it!",
    iconicQuote: "The voice of London chimes across the Thames.",
    britishPhrases: [
      { term: "Elizabeth Tower", definition: "The official name of the clock tower, renamed in 2012 in honor of Queen Elizabeth II's Diamond Jubilee." },
      { term: "Westminster Chimes", definition: "The famous five-note melody played by the clock bells every quarter of an hour." },
      { term: "Houses of Parliament", definition: "The meeting place of the House of Commons and House of Lords, the seat of the UK government." }
    ],
    readAloudText: "Big Ben and the Palace of Westminster are iconic symbols of London, renowned for their neo-Gothic architecture and historic chimes."
  },
  {
    id: "wimbledon-tennis",
    title: "Wimbledon Tennis Championships",
    category: "culture",
    categoryLabel: "🇬🇧 Culture & Tradition",
    badge: "Sporting Tradition",
    year: "Founded 1877",
    creator: "All England Lawn Tennis Club",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80",
    icon: "🎾",
    shortDescription: "Grass courts, pristine all-white dress codes, bowls of fresh strawberries and cream, and Centre Court silence.",
    whatIsIt: "The oldest and most prestigious tennis tournament in the world, held every July at the All England Club in southwest London. It is the only Grand Slam tournament still played on traditional natural grass courts.",
    culturalSignificance: "Wimbledon encapsulates summer in Britain: spectating with a glass of Pimm's cup, eating English strawberries with fresh cream, royal patrons in the Royal Box, and polite crowd silence during tense rallies.",
    didYouKnow: "Over 38 tons of fresh Kent strawberries and 10,000 liters of fresh cream are consumed by spectators during the two weeks of the Wimbledon championship!",
    iconicQuote: "Quiet, please. Players are ready.",
    britishPhrases: [
      { term: "Strawberries & cream", definition: "The official culinary delicacy of Wimbledon, picked fresh from English farms." },
      { term: "The Queue", definition: "The famous orderly line where dedicated tennis fans camp overnight in Wimbledon Park for same-day tickets." },
      { term: "Pimm's", definition: "A refreshing British summer fruit cup cocktail garnished with cucumber, mint, strawberries, and lemonade." }
    ],
    readAloudText: "Wimbledon is the world's most prestigious grass-court tennis championship, famous for all-white dress codes and strawberries and cream."
  },
  {
    id: "stonehenge",
    title: "Stonehenge & Ancient Folklore",
    category: "culture",
    categoryLabel: "🇬🇧 Culture & Tradition",
    badge: "Ancient Wonder",
    year: "Constructed c. 3000 – 2000 BC",
    creator: "Neolithic & Bronze Age Britons",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
    icon: "🗿",
    shortDescription: "The prehistoric ring of standing megaliths on Salisbury Plain aligned with the rising solstice sun.",
    whatIsIt: "Stonehenge is a world-famous prehistoric monument on Salisbury Plain in Wiltshire, England. It consists of an outer ring of vertical sarsen megaliths topped by horizontal lintel stones, surrounding an inner horseshoe of bluestones.",
    culturalSignificance: "Stonehenge represents ancient Britain's deep prehistoric roots, engineering genius, and astronomical knowledge. Every year, thousands gather at dawn on the Summer and Winter Solstices to celebrate Celtic traditions and the sunrise.",
    didYouKnow: "The smaller 'bluestones' weigh up to four tons each and were transported over 140 miles (225 km) across land and water from the Preseli Hills in southwest Wales over 4,500 years ago!",
    iconicQuote: "A temple to the sun, a mystery of the ancient British soil.",
    britishPhrases: [
      { term: "Megalith", definition: "A very large stone used in prehistoric monuments and burial tombs." },
      { term: "Summer Solstice", definition: "The longest day of the year when the sunrise aligns perfectly with Stonehenge's Heel Stone." },
      { term: "Salisbury Plain", definition: "A vast chalk plateau in southern England rich in prehistoric archaeological sites." }
    ],
    readAloudText: "Stonehenge is an ancient prehistoric stone circle in Wiltshire, England, aligned with the summer solstice and steeped in mystery."
  },
  {
    id: "british-weather-talk",
    title: "British Weather & Small Talk",
    category: "culture",
    categoryLabel: "🇬🇧 Culture & Tradition",
    badge: "Conversational Ritual",
    year: "Time immemorial",
    creator: "The British Climate",
    image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80",
    icon: "🌧️",
    shortDescription: "Drizzle, overcast skies, carrying an umbrella just in case, and the universal social icebreaker.",
    whatIsIt: "The British obsession with talking about the weather is the nation's premier social bridge. Due to the UK's oceanic island climate, the weather can change multiple times in a single afternoon—from sunny spells to sudden showers.",
    culturalSignificance: "Talking about the weather is rarely about meteorology; it is a vital social lubricant that allows British people to acknowledge each other pleasantly, break the ice, and establish friendly rapport without prying into private personal lives.",
    didYouKnow: "Linguistic surveys estimate that the average British adult spends roughly four months of their lifetime talking about the weather!",
    iconicQuote: "Lovely weather for ducks, isn't it?",
    britishPhrases: [
      { term: "Spitting", definition: "Very light, fine rain that has just started falling." },
      { term: "Drizzle", definition: "A continuous, gentle, mist-like rain typical of British afternoons." },
      { term: "Sunny spells", definition: "Brief, joyful intervals of sunshine breaking through cloud cover." }
    ],
    readAloudText: "Talking about the weather is the universal British icebreaker, enabling friendly conversation and social connection anywhere in the UK."
  }
];

// Helper to get items by category
function getUKCultureByCategory(category) {
  if (!category || category === "all") return UK_CULTURE_DATA;
  return UK_CULTURE_DATA.filter(item => item.category === category);
}

// Export for module or global browser use
if (typeof module !== "undefined" && module.exports) {
  module.exports = { UK_CULTURE_DATA, getUKCultureByCategory };
}
