const PUZZLES = [
{
"cat": "Standard",
"sub": "Standard",
"phrase": "You live and you learn",
"hint1": "Experience leads to understanding",
"hint2": "",
"core": [
  {"word": "live", "index": 1, "chosen": false, "clue": ""},
  {"word": "learn", "index": 4, "chosen": true, "clue": "Clue for learn"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "When pigs fly",
"hint1": "Swine-related. Something is unlikely to happen",
"hint2": "",
"core": [
  {"word": "pigs", "index": 1, "chosen": true, "clue": "Clue for pigs"},
  {"word": "fly", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Don't put all your eggs in one basket",
"hint1": "Hen-related. Encourages diversification",
"hint2": "",
"core": [
  {"word": "put", "index": 1, "chosen": false, "clue": ""},
  {"word": "eggs", "index": 4, "chosen": false, "clue": ""},
  {"word": "one", "index": 6, "chosen": true, "clue": "Clue for one"},
  {"word": "basket", "index": 7, "chosen": true, "clue": "Clue for basket"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Time flies when you're having fun",
"hint1": "How long something takes is reduced by excitement",
"hint2": "",
"core": [
  {"word": "time", "index": 0, "chosen": true, "clue": "Clue for time"},
  {"word": "flies", "index": 1, "chosen": true, "clue": "Clue for flies"},
  {"word": "fun", "index": 5, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "A picture is worth a thousand words",
"hint1": "Images hold great meaning",
"hint2": "",
"core": [
  {"word": "picture", "index": 1, "chosen": true, "clue": "Clue for picture"},
  {"word": "worth", "index": 3, "chosen": false, "clue": ""},
  {"word": "thousand", "index": 5, "chosen": true, "clue": "Clue for thousand"},
  {"word": "words", "index": 6, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Actions speak louder than words",
"hint1": "What people do is more valuable than what they say",
"hint2": "",
"core": [
  {"word": "actions", "index": 0, "chosen": true, "clue": "Clue for actions"},
  {"word": "speak", "index": 1, "chosen": false, "clue": ""},
  {"word": "louder", "index": 2, "chosen": true, "clue": "Clue for louder"},
  {"word": "words", "index": 4, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Don't judge a book by its cover",
"hint1": "Library-related. Against discrimination of the external, as it doesn't reveal the internal.",
"hint2": "",
"core": [
  {"word": "judge", "index": 1, "chosen": true, "clue": "Clue for judge"},
  {"word": "book", "index": 3, "chosen": false, "clue": ""},
  {"word": "cover", "index": 6, "chosen": true, "clue": "Clue for cover"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "There are other fish in the sea",
"hint1": "Ocean-related. It's ok to miss an opportunity. Others will arise.",
"hint2": "",
"core": [
  {"word": "fish", "index": 3, "chosen": false, "clue": ""},
  {"word": "sea", "index": 6, "chosen": true, "clue": "Clue for sea"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "An apple a day keeps the doctor away",
"hint1": "Fruit-related rhyme. Advises a daily way to stay healthy",
"hint2": "",
"core": [
  {"word": "apple", "index": 1, "chosen": true, "clue": "Clue for apple"},
  {"word": "day", "index": 3, "chosen": true, "clue": "Clue for day"},
  {"word": "keeps", "index": 4, "chosen": false, "clue": ""},
  {"word": "doctor", "index": 6, "chosen": false, "clue": ""},
  {"word": "away", "index": 7, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Once in a blue moon",
"hint1": "Relating to a celestial body. Emphasizes the rarity of event",
"hint2": "",
"core": [
  {"word": "blue", "index": 3, "chosen": false, "clue": ""},
  {"word": "moon", "index": 4, "chosen": true, "clue": "Clue for moon"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Curiosity killed the cat",
"hint1": "Feline-related. Learning is costly.",
"hint2": "",
"core": [
  {"word": "curiosity", "index": 0, "chosen": true, "clue": "Clue for curiosity"},
  {"word": "killed", "index": 1, "chosen": true, "clue": "Clue for killed"},
  {"word": "cat", "index": 3, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "The early bird gets the worm",
"hint1": "Animal-related. Being first is best",
"hint2": "",
"core": [
  {"word": "early", "index": 1, "chosen": true, "clue": "Clue for early"},
  {"word": "bird", "index": 2, "chosen": false, "clue": ""},
  {"word": "gets", "index": 3, "chosen": true, "clue": "Clue for gets"},
  {"word": "worm", "index": 5, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Don't give up your day job",
"hint1": "Advising someone to stick to what they know in an insulting way",
"hint2": "",
"core": [
  {"word": "give", "index": 1, "chosen": false, "clue": ""},
  {"word": "day", "index": 4, "chosen": true, "clue": "Clue for day"},
  {"word": "job", "index": 5, "chosen": true, "clue": "Clue for job"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "There's no such thing as a free lunch",
"hint1": "Meal-related. Nothing is earned without work",
"hint2": "",
"core": [
  {"word": "thing", "index": 3, "chosen": true, "clue": "Clue for thing"},
  {"word": "free", "index": 6, "chosen": false, "clue": ""},
  {"word": "lunch", "index": 7, "chosen": true, "clue": "Clue for lunch"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Don't cry over spilt milk",
"hint1": "Against fretting over small problems",
"hint2": "",
"core": [
  {"word": "cry", "index": 1, "chosen": false, "clue": ""},
  {"word": "spilt", "index": 3, "chosen": true, "clue": "Clue for spilt"},
  {"word": "milk", "index": 4, "chosen": true, "clue": "Clue for milk"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "You can't have your cake and eat it too",
"hint1": "Desert-related. You can't have the best of both worlds",
"hint2": "",
"core": [
  {"word": "cake", "index": 4, "chosen": false, "clue": ""},
  {"word": "eat", "index": 6, "chosen": true, "clue": "Clue for eat"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "The pot calling the kettle black",
"hint1": "Kitchen-related. About being hypocritical",
"hint2": "",
"core": [
  {"word": "pot", "index": 1, "chosen": false, "clue": ""},
  {"word": "calling", "index": 2, "chosen": true, "clue": "Clue for calling"},
  {"word": "kettle", "index": 4, "chosen": true, "clue": "Clue for kettle"},
  {"word": "black", "index": 5, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "The best thing since sliced bread",
"hint1": "Praising something by comparison to a staple food",
"hint2": "",
"core": [
  {"word": "best", "index": 1, "chosen": false, "clue": ""},
  {"word": "thing", "index": 2, "chosen": false, "clue": ""},
  {"word": "since", "index": 3, "chosen": true, "clue": "Clue for since"},
  {"word": "sliced", "index": 4, "chosen": true, "clue": "Clue for sliced"},
  {"word": "bread", "index": 5, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Your guess is as good as mine",
"hint1": "About having no more knowledge than another",
"hint2": "",
"core": [
  {"word": "guess", "index": 1, "chosen": true, "clue": "Clue for guess"},
  {"word": "good", "index": 4, "chosen": true, "clue": "Clue for good"},
  {"word": "mine", "index": 6, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Kill two birds with one stone",
"hint1": "Animal-related. Make completing tasks more efficient by overlapping them",
"hint2": "",
"core": [
  {"word": "kill", "index": 0, "chosen": false, "clue": ""},
  {"word": "two", "index": 1, "chosen": false, "clue": ""},
  {"word": "birds", "index": 2, "chosen": true, "clue": "Clue for birds"},
  {"word": "one", "index": 4, "chosen": false, "clue": ""},
  {"word": "stone", "index": 5, "chosen": true, "clue": "Clue for stone"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "You can lead a horse to water, but you can't make him drink",
"hint1": "Equine-related. Warns the impossibility of getting others to act correctly",
"hint2": "",
"core": [
  {"word": "lead", "index": 2, "chosen": false, "clue": ""},
  {"word": "horse", "index": 4, "chosen": true, "clue": "Clue for horse"},
  {"word": "water", "index": 6, "chosen": true, "clue": "Clue for water"},
  {"word": "make", "index": 10, "chosen": false, "clue": ""},
  {"word": "drink", "index": 12, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "You can't make an omelet without breaking some eggs",
"hint1": "Breakfast-related. Success requires sacrifice",
"hint2": "",
"core": [
  {"word": "make", "index": 2, "chosen": false, "clue": ""},
  {"word": "omelet", "index": 4, "chosen": true, "clue": "Clue for omelet"},
  {"word": "breaking", "index": 6, "chosen": true, "clue": "Clue for breaking"},
  {"word": "eggs", "index": 8, "chosen": false, "clue": ""}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Those who live in glass houses shouldn't throw stones",
"hint1": "Against the criticizing of others while one's own (e)state is fragile",
"hint2": "",
"core": [
  {"word": "live", "index": 2, "chosen": false, "clue": ""},
  {"word": "glass", "index": 4, "chosen": false, "clue": ""},
  {"word": "houses", "index": 5, "chosen": true, "clue": "Clue for houses"},
  {"word": "throw", "index": 7, "chosen": false, "clue": ""},
  {"word": "stones", "index": 8, "chosen": true, "clue": "Clue for stones"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "You catch more flies with honey than with vinegar",
"hint1": "Insect-related. Kindness yields better results than bitterness",
"hint2": "",
"core": [
  {"word": "catch", "index": 1, "chosen": false, "clue": ""},
  {"word": "flies", "index": 3, "chosen": false, "clue": ""},
  {"word": "honey", "index": 5, "chosen": true, "clue": "Clue for honey"},
  {"word": "vinegar", "index": 8, "chosen": true, "clue": "Clue for vinegar"}
]
},
{
"cat": "Standard",
"sub": "Standard",
"phrase": "Do unto others as you would have them do unto you",
"hint1": "Most famous axiom in the world",
"hint2": "",
"core": [
  {"word": "unto", "index": 1, "chosen": false, "clue": ""},
  {"word": "others", "index": 2, "chosen": true, "clue": "Clue for others"}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Bohemian Rhapsody",
"hint1": "Queen",
"hint2": "A multi-themed rock opera that tells the story of a young man confessing to a murder and dealing with the consequences while contemplating his life choices.",
"core": [
  {"word": "bohemian", "index": 0, "chosen": true, "clue": "Clue for bohemian"},
  {"word": "rhapsody", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Paint It, Black",
"hint1": "The Rolling Stones",
"hint2": "About a man's feelings of depression and grief after the death of his lover.",
"core": [
  {"word": "paint", "index": 0, "chosen": true, "clue": "Clue for paint"},
  {"word": "black", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Mr. Tambourine Man",
"hint1": "Bob Dylan",
"hint2": "About seeking escape from reality through the power of music and imagination. Inspired by Bruce Langhorne.",
"core": [
  {"word": "tambourine", "index": 1, "chosen": true, "clue": "Clue for tambourine"},
  {"word": "man", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "All Along the Watch Tower",
"hint1": "(made famous by) Jimi Hendrix",
"hint2": "Initially a Bob Dylan song, portrays the cyclical nature of life and the ongoing struggle between good and evil.",
"core": [
  {"word": "watch", "index": 3, "chosen": true, "clue": "Clue for watch"},
  {"word": "tower", "index": 4, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Ants Marching",
"hint1": "Dave Matthews",
"hint2": "Describes the monotony and conformity of modern life, where people follow predetermined paths without questioning their purpose.",
"core": [
  {"word": "ants", "index": 0, "chosen": false, "clue": ""},
  {"word": "marching", "index": 1, "chosen": true, "clue": "Clue for marching"}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Bad, Bad Leroy Brown",
"hint1": "Jim Croce",
"hint2": "Tells the story of a tough and arrogant man from the South Side of Chicago who meets his match in a man named Jim, resulting in a violent altercation.",
"core": [
  {"word": "bad", "index": 0, "chosen": false, "clue": ""},
  {"word": "leroy", "index": 2, "chosen": true, "clue": "Clue for leroy"},
  {"word": "brown", "index": 3, "chosen": true, "clue": "Clue for brown"}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Blurred Lines",
"hint1": "Robin Thicke",
"hint2": "A controversial song that about the confusion and ambiguousness of consent in sexual relationships.",
"core": [
  {"word": "blurred", "index": 0, "chosen": true, "clue": "Clue for blurred"},
  {"word": "lines", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Shape of My Heart",
"hint1": "Sting",
"hint2": "Reflects on the nature of luck and fate, using a deck of cards as a metaphor for life and love.    ",
"core": [
  {"word": "shape", "index": 0, "chosen": true, "clue": "Clue for shape"},
  {"word": "heart", "index": 3, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Mary Jane's Last Dance",
"hint1": "Tom Petty and the Heartbreakers",
"hint2": "Tells the story of a man who is haunted by the memory of a woman he could not save, and who dances with her ghost for one last time. Metaphorically about smoking and quitting marijuana.",
"core": [
  {"word": "mary", "index": 0, "chosen": false, "clue": ""},
  {"word": "jane's", "index": 1, "chosen": true, "clue": "Clue for jane's"},
  {"word": "last", "index": 2, "chosen": false, "clue": ""},
  {"word": "dance", "index": 3, "chosen": true, "clue": "Clue for dance"}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Shape of You",
"hint1": "Ed Sheeran",
"hint2": "Celebrates the physical attraction between two people and their desire to engage in a casual, non-committal relationship.",
"core": [
  {"word": "shape", "index": 0, "chosen": true, "clue": "Clue for shape"}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "God's Plan",
"hint1": "Drake",
"hint2": "Focuses on themes of gratitude, faith, and perseverance, and encourages listeners to trust in God's vision for their lives.",
"core": [
  {"word": "god's", "index": 0, "chosen": true, "clue": "Clue for god's"},
  {"word": "plan", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Bridge Over Troubled Water",
"hint1": "Simon & Garfunkel",
"hint2": "Offers comfort and support to someone in need, reassuring them that they are not alone and that help is available to them.",
"core": [
  {"word": "bridge", "index": 0, "chosen": true, "clue": "Clue for bridge"},
  {"word": "troubled", "index": 2, "chosen": true, "clue": "Clue for troubled"},
  {"word": "water", "index": 3, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Blinding Lights",
"hint1": "The Weeknd",
"hint2": "Celebrates the rush and excitement of a passionate relationship, and the desire to keep the flame burning despite the challenges that may arise.",
"core": [
  {"word": "blinding", "index": 0, "chosen": true, "clue": "Clue for blinding"},
  {"word": "lights", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Sweet Child O'Mine",
"hint1": "Guns N' Roses",
"hint2": "Expresses the singer's deep affection and admiration for his girlfriend, and his hopes that their love will last forever.",
"core": [
  {"word": "sweet", "index": 0, "chosen": true, "clue": "Clue for sweet"},
  {"word": "child", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Sunflower",
"hint1": "Post Malone",
"hint2": "Describes the highs and lows of a turbulent relationship, where the singer compares himself to a plant that needs light and care to survive.",
"core": [
  {"word": "sunflower", "index": 0, "chosen": true, "clue": "Clue for sunflower"}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "I'm Not The Only One",
"hint1": "Sam Smith",
"hint2": "Portrays the pain and heartbreak of a person who discovers their partner's infidelity, and struggles to come to terms with the reality of their relationship.",
"core": [
  {"word": "one", "index": 4, "chosen": true, "clue": "Clue for one"}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Wouldn't It Be Nice",
"hint1": "The Beach Boys",
"hint2": "Expresses the desire of a young couple to be able to spend their lives together, and the frustration and impatience that comes with the obstacles preventing them from doing so.",
"core": [
  {"word": "nice", "index": 3, "chosen": true, "clue": "Clue for nice"}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "What a Fool Believes",
"hint1": "The Doobie Brothers",
"hint2": "Describes the delusions and false hope of a man who believes he can win back a former lover who has already moved on.",
"core": [
  {"word": "fool", "index": 2, "chosen": false, "clue": ""},
  {"word": "believes", "index": 3, "chosen": true, "clue": "Clue for believes"}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Someone You Loved",
"hint1": "Lewis Capaldi",
"hint2": "About the deep pain and sorrow of a person who is grappling with the loss of a loved one, and the feeling that they will never be able to fill the void left by their absence.",
"core": [
  {"word": "someone", "index": 0, "chosen": true, "clue": "Clue for someone"},
  {"word": "loved", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Billie Jean",
"hint1": "Michael Jackson",
"hint2": "Tells the story of a man who becomes the subject of false accusations of paternity by a woman, and his frustration and anger at being targeted by her lies.",
"core": [
  {"word": "billie", "index": 0, "chosen": true, "clue": "Clue for billie"},
  {"word": "jean", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "When I Was Your Man",
"hint1": "Bruno Mars",
"hint2": "Expresses the regret and sadness of a man who realizes that he did not appreciate or value his former lover enough, and wishes he could go back in time and treat her better.",
"core": [
  {"word": "man", "index": 4, "chosen": true, "clue": "Clue for man"}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Can't Hold Us",
"hint1": "Macklemore & Ryan Lewis",
"hint2": "Celebrates the duo's success and perseverance in the face of adversity, and encourages listeners to chase their dreams and live life to the fullest.",
"core": [
  {"word": "hold", "index": 1, "chosen": true, "clue": "Clue for hold"}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "No Woman No Cry",
"hint1": "Bob Marley",
"hint2": "Written by Vincent Ford, offers comfort and reassurance to a woman who is struggling and going through tough times, and encourages her to keep her head up and have faith that things will get better.",
"core": [
  {"word": "woman", "index": 1, "chosen": true, "clue": "Clue for woman"},
  {"word": "cry", "index": 3, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Uptown Funk",
"hint1": "Mark Ronson",
"hint2": "Celebrates the joy and energy of a night out on the town, and the excitement and confidence that comes with feeling stylish and confident in one's appearance.",
"core": [
  {"word": "uptown", "index": 0, "chosen": true, "clue": "Clue for uptown"},
  {"word": "funk", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "General",
"phrase": "Hotel California",
"hint1": "The Eagles",
"hint2": "Uses a temporary-housing establishment as a metaphor for the excesses and indulgences of the 1970s, and critiques the darker aspects of the American dream and the music industry.",
"core": [
  {"word": "hotel", "index": 0, "chosen": false, "clue": ""},
  {"word": "california", "index": 1, "chosen": true, "clue": "Clue for california"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Smells Like Teen Spirit",
"hint1": "Nirvana",
"hint2": "Expresses the disillusionment and apathy of a generation of youth, and critiques the conformity and superficiality of mainstream culture.",
"core": [
  {"word": "smells", "index": 0, "chosen": true, "clue": "Clue for smells"},
  {"word": "like", "index": 1, "chosen": true, "clue": "Clue for like"},
  {"word": "teen", "index": 2, "chosen": false, "clue": ""},
  {"word": "spirit", "index": 3, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "You Get What You Give",
"hint1": "New Radicals",
"hint2": "An anthem that encourages listeners to pursue their dreams and ambitions, and to reject the cynicism and negativity that can hold them back.",
"core": [
  {"word": "get", "index": 1, "chosen": false, "clue": ""},
  {"word": "give", "index": 4, "chosen": true, "clue": "Clue for give"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Californication",
"hint1": "Red Hot Chili Peppers",
"hint2": "A critique of the dark side of Hollywood and the entertainment industry, and examines the impact of fame and materialism on individuals and society.",
"core": [
  {"word": "californication", "index": 0, "chosen": true, "clue": "Clue for californication"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Still Not a Player",
"hint1": "Big Pun",
"hint2": "Celebrates the rapper's success and confidence with women, and features a sample of the chorus from the classic R&B song \"All the Way Lover\" by Millie Jackson.",
"core": [
  {"word": "still", "index": 0, "chosen": false, "clue": ""},
  {"word": "player", "index": 3, "chosen": true, "clue": "Clue for player"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "If It Makes You Happy",
"hint1": "Sheryl Crow",
"hint2": "Encourages listeners to pursue their own path in life, regardless of the opinions or expectations of others, and to prioritize their own happiness and well-being.",
"core": [
  {"word": "makes", "index": 2, "chosen": false, "clue": ""},
  {"word": "happy", "index": 4, "chosen": true, "clue": "Clue for happy"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Mo Money Mo Problems",
"hint1": "Notorious B.I.G, Mas, and Puff Daddy",
"hint2": "Explores the complexities and pitfalls of fame and success, and the challenges of navigating relationships and maintaining authenticity in the face of wealth and influence.",
"core": [
  {"word": "money", "index": 1, "chosen": false, "clue": ""},
  {"word": "problems", "index": 3, "chosen": true, "clue": "Clue for problems"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Groove is in the Heart",
"hint1": "Deee-Lite",
"hint2": "Celebrates the joy and freedom of self-expression, and encourages listeners to let loose and embrace the funky, groovy energy of the music.",
"core": [
  {"word": "groove", "index": 0, "chosen": false, "clue": ""},
  {"word": "heart", "index": 4, "chosen": true, "clue": "Clue for heart"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Self Esteem",
"hint1": "The Offspring",
"hint2": "Explores the emotional turmoil of a person who is in a toxic and one-sided relationship, and feels trapped and powerless to leave due to their low self-esteem and self-worth.",
"core": [
  {"word": "self", "index": 0, "chosen": false, "clue": ""},
  {"word": "esteem", "index": 1, "chosen": true, "clue": "Clue for esteem"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Nightswimming",
"hint1": "R.E.M",
"hint2": "A nostalgic and bittersweet song that reflects on the fleeting and precious moments of youth and innocence, and the power of memories to evoke feelings of longing and regret.",
"core": [
  {"word": "nightswimming", "index": 0, "chosen": true, "clue": "Clue for nightswimming"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "...Baby One More Time",
"hint1": "Britney Spears",
"hint2": "About a girl who is missing her ex-boyfriend and wants him to come back into her life, despite the pain he may have caused her.",
"core": [
  {"word": "baby", "index": 0, "chosen": false, "clue": ""},
  {"word": "one", "index": 1, "chosen": true, "clue": "Clue for one"},
  {"word": "time", "index": 3, "chosen": true, "clue": "Clue for time"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "No Scrubs",
"hint1": "TLC",
"hint2": "Critiques men who do not live up to women's standards, and emphasizes the importance of self-respect and not settling for less in relationships.",
"core": [
  {"word": "scrubs", "index": 1, "chosen": true, "clue": "Clue for scrubs"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Say It Ain't So",
"hint1": "Weezer",
"hint2": "Expresses the pain and confusion of discovering that a beloved family member or friend has a secret and troubling past, and the struggle to reconcile that knowledge with one's own identity and sense of self.",
"core": [
  {"word": "say", "index": 0, "chosen": true, "clue": "Clue for say"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Karma Police",
"hint1": "Radiohead",
"hint2": "Explores the themes of justice and karma, and critiques the power structures and institutions that perpetuate inequality and injustice.",
"core": [
  {"word": "karma", "index": 0, "chosen": false, "clue": ""},
  {"word": "police", "index": 1, "chosen": true, "clue": "Clue for police"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Sure Shot",
"hint1": "Beastie Boys",
"hint2": "Celebrates the power and impact of hip-hop music, and the group's own place in the genre as innovators and pioneers.",
"core": [
  {"word": "sure", "index": 0, "chosen": true, "clue": "Clue for sure"},
  {"word": "shot", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Enter Sandman",
"hint1": "Metallica",
"hint2": "Featuring ominous and dark lyrics, explores the themes of fear, nightmares, and the supernatural, and is often interpreted as a metaphor for the fear of death and the unknown.",
"core": [
  {"word": "enter", "index": 0, "chosen": false, "clue": ""},
  {"word": "sandman", "index": 1, "chosen": true, "clue": "Clue for sandman"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Wonderwall",
"hint1": "Oasis",
"hint2": "About a person trying to connect with someone they are infatuated with, but feeling uncertain and vulnerable about whether their feelings will be reciprocated.",
"core": [
  {"word": "wonderwall", "index": 0, "chosen": true, "clue": "Clue for wonderwall"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Semi-Charmed Life",
"hint1": "Third Eye Blind",
"hint2": "About the highs and lows of drug addiction, and the struggle to break free from its grip.",
"core": [
  {"word": "semi-charmed", "index": 0, "chosen": true, "clue": "Clue for semi-charmed"},
  {"word": "life", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "The Next Episode",
"hint1": "Dr. Dre",
"hint2": "Features boastful and confident lyrics about the rapper's success and fame in the music industry, as well as his partying lifestyle and love of weed.",
"core": [
  {"word": "next", "index": 1, "chosen": false, "clue": ""},
  {"word": "episode", "index": 2, "chosen": true, "clue": "Clue for episode"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "I Want It That Way",
"hint1": "Backstreet Boys",
"hint2": "Explores the complexity and uncertainty of romantic relationships, and the desire to understand and communicate with a loved one.",
"core": [
  {"word": "want", "index": 1, "chosen": true, "clue": "Clue for want"},
  {"word": "way", "index": 4, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Black Hole Sun",
"hint1": "Soundgarden",
"hint2": "Features dark and surreal lyrics, and explores the themes of depression, disillusionment, and the search for meaning and purpose in a confusing and chaotic world.",
"core": [
  {"word": "black", "index": 0, "chosen": true, "clue": "Clue for black"},
  {"word": "hole", "index": 1, "chosen": true, "clue": "Clue for hole"},
  {"word": "sun", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Around the World",
"hint1": "Daft Punk",
"hint2": "Repeats the title phrase and only the title phrase 144 times.",
"core": [
  {"word": "world", "index": 2, "chosen": true, "clue": "Clue for world"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Killing in the Name Of",
"hint1": "Rage Against the Machine",
"hint2": "Features angry and politically charged lyrics that criticize police brutality and racial injustice.",
"core": [
  {"word": "killing", "index": 0, "chosen": true, "clue": "Clue for killing"},
  {"word": "name", "index": 3, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "I Will Always Love You",
"hint1": "Whitney Houston",
"hint2": "A ballad that explores the theme of unconditional love and the pain of letting go.",
"core": [
  {"word": "always", "index": 2, "chosen": true, "clue": "Clue for always"},
  {"word": "love", "index": 3, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "Gangsta's Paradise",
"hint1": "Coolio",
"hint2": "Reflects on the harsh realities of life in the inner city, and the struggles and temptations that come with it.",
"core": [
  {"word": "gangsta's", "index": 0, "chosen": false, "clue": ""},
  {"word": "paradise", "index": 1, "chosen": true, "clue": "Clue for paradise"}
]
},
{
"cat": "Music",
"sub": "90s",
"phrase": "My Heart Will Go On",
"hint1": "Celine Dion",
"hint2": "A ballad that serves as the theme song for the movie \"Titanic,\" and explores the themes of love, loss, and the enduring power of memory.",
"core": [
  {"word": "heart", "index": 1, "chosen": true, "clue": "Clue for heart"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Feel Good Inc",
"hint1": "Gorillaz",
"hint2": "Explores the themes of consumerism, media saturation, and the loss of identity in modern society. Notably repeats the title throughout the song in a falsetto.",
"core": [
  {"word": "feel", "index": 0, "chosen": true, "clue": "Clue for feel"},
  {"word": "good", "index": 1, "chosen": true, "clue": "Clue for good"},
  {"word": "inc", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Seven Nation Army",
"hint1": "The White Stripes",
"hint2": "A rock anthem with a famously memorable guitar riff and lyrics of vague interpretation, but are often taken to be about the power of music to bring people together.",
"core": [
  {"word": "seven", "index": 0, "chosen": true, "clue": "Clue for seven"},
  {"word": "nation", "index": 1, "chosen": true, "clue": "Clue for nation"},
  {"word": "army", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Drop It Like It's Hot",
"hint1": "Snoop Dogg",
"hint2": "Encourages listeners to dance and let go of their inhibitions. Notably, the song features Pharrell Williams and the music video is in black and white. ",
"core": [
  {"word": "drop", "index": 0, "chosen": false, "clue": ""},
  {"word": "like", "index": 2, "chosen": true, "clue": "Clue for like"},
  {"word": "hot", "index": 4, "chosen": true, "clue": "Clue for hot"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Bye Bye Bye",
"hint1": "NSYNC",
"hint2": "A pop song about breaking up with someone who is not good for you and moving on to better things. Title is a common phrase of farewell.",
"core": [
  {"word": "bye", "index": 0, "chosen": true, "clue": "Clue for bye"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "It Wasn't Me",
"hint1": "Shaggy",
"hint2": "Tells the story of a man caught cheating on his girlfriend and trying to deny it, despite overwhelming evidence to the contrary.",
"core": []
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "I Gotta Feeling",
"hint1": "Black Eyed Peas",
"hint2": "A dance-pop song that celebrates the good times and encourages people to live in the moment and enjoy life. Title refers to the singer's positive expectations for the future.",
"core": [
  {"word": "gotta", "index": 1, "chosen": false, "clue": ""},
  {"word": "feeling", "index": 2, "chosen": true, "clue": "Clue for feeling"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Hey, Soul Sister",
"hint1": "Train",
"hint2": "A love song that expresses the singer's feelings for his significant other and celebrates the joy of being in love.",
"core": [
  {"word": "hey", "index": 0, "chosen": false, "clue": ""},
  {"word": "soul", "index": 1, "chosen": true, "clue": "Clue for soul"},
  {"word": "sister", "index": 2, "chosen": true, "clue": "Clue for sister"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Welcome to the Black Parade",
"hint1": "My Chemical Romance",
"hint2": "A rock anthem that tells the story of a character's journey through life and death, with themes of loss, hope, and the power of music.",
"core": [
  {"word": "welcome", "index": 0, "chosen": true, "clue": "Clue for welcome"},
  {"word": "black", "index": 3, "chosen": false, "clue": ""},
  {"word": "parade", "index": 4, "chosen": true, "clue": "Clue for parade"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Hollaback Girl",
"hint1": "Gwen Stefani",
"hint2": "A pop song responding to an insult from another woman, declaring that she will not back down and is not promiscuous.",
"core": [
  {"word": "hollaback", "index": 0, "chosen": true, "clue": "Clue for hollaback"},
  {"word": "girl", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Crazy in Love",
"hint1": "Beyonce",
"hint2": "A duet featuring Beyonce's then-boyfriend, now-husband, about falling head-over-heels in love and feeling overwhelmed by intense emotions.",
"core": [
  {"word": "crazy", "index": 0, "chosen": true, "clue": "Clue for crazy"},
  {"word": "love", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Boulevard of Broken Dreams",
"hint1": "Green Day",
"hint2": "Expresses the emotions of someone walking alone at night, feeling lost and disconnected from the world around them, often interpreted as a commentary on the struggles of fame and success",
"core": [
  {"word": "boulevard", "index": 0, "chosen": true, "clue": "Clue for boulevard"},
  {"word": "broken", "index": 2, "chosen": true, "clue": "Clue for broken"},
  {"word": "dreams", "index": 3, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Paper Planes",
"hint1": "M.I.A.",
"hint2": "A political song that critiques the stereotypes and prejudices faced by immigrants, and reflects the struggle of people who are trying to make a better life for themselves in the face of adversity.",
"core": [
  {"word": "paper", "index": 0, "chosen": false, "clue": ""},
  {"word": "planes", "index": 1, "chosen": true, "clue": "Clue for planes"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Since U Been Gone",
"hint1": "Kelly Clarkson",
"hint2": "A pop-rock breakup song that expresses the singer's newfound freedom and confidence after ending a toxic relationship.",
"core": [
  {"word": "since", "index": 0, "chosen": true, "clue": "Clue for since"},
  {"word": "gone", "index": 3, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Take Me Out",
"hint1": "Franz Ferdinand",
"hint2": "About a failing romantic relationship, with the lyrics describing a man's attempt to impress a woman and convince her to stay with him.",
"core": [
  {"word": "take", "index": 0, "chosen": true, "clue": "Clue for take"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Mr. Brightside",
"hint1": "The Killers",
"hint2": "Alternative rock song that tells the story of a jealous lover who suspects their significant other of cheating. Notable for its one-note melody.",
"core": [
  {"word": "brightside", "index": 1, "chosen": true, "clue": "Clue for brightside"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Viva La Vida",
"hint1": "Coldplay",
"hint2": "Describes the thoughts of a former king who has lost his power and is now reflecting on his mistakes, often interpreted as a commentary on the fleeting nature of power and the need to appreciate life while we have it.",
"core": [
  {"word": "viva", "index": 0, "chosen": false, "clue": ""},
  {"word": "vida", "index": 2, "chosen": true, "clue": "Clue for vida"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Back To Black",
"hint1": "Amy Winehouse",
"hint2": "Explores the pain and turmoil of a failed relationship and the desire to return to the state of emotional numbness brought on by drug use.",
"core": [
  {"word": "back", "index": 0, "chosen": false, "clue": ""},
  {"word": "black", "index": 2, "chosen": true, "clue": "Clue for black"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "We Belong Together",
"hint1": "Mariah Carey",
"hint2": "About a person who lost their lover but still deeply loves and desires them, hoping for a reconciliation.",
"core": [
  {"word": "belong", "index": 1, "chosen": false, "clue": ""},
  {"word": "together", "index": 2, "chosen": true, "clue": "Clue for together"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Cry Me a River",
"hint1": "Justin Timberlake",
"hint2": "About a bitter breakup and the betrayal of a former lover, widely believed to be directed at Justin Timberlake's ex-girlfriend, Britney Spears.",
"core": [
  {"word": "cry", "index": 0, "chosen": false, "clue": ""},
  {"word": "river", "index": 3, "chosen": true, "clue": "Clue for river"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Young Folks",
"hint1": "Peter, Bjorn, and John",
"hint2": "About the excitement and fear of falling in love for the first time, as well as the desire to hold onto that feeling forever, with lyrics describing the thrill of being young and carefree and the idea that these moments should be cherished.",
"core": [
  {"word": "young", "index": 0, "chosen": true, "clue": "Clue for young"},
  {"word": "folks", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Electric Feel",
"hint1": "MGMT",
"hint2": "About a person's intense and electrifying attraction to someone else, with lyrics describing the euphoric feelings and sensations that come with being around that person.",
"core": [
  {"word": "electric", "index": 0, "chosen": true, "clue": "Clue for electric"},
  {"word": "feel", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Hips Don't Lie",
"hint1": "Shakira",
"hint2": "About the power and attraction of dance and movement, specifically the rhythm of hips, alluding to the idea that the body can't hide one's true feelings and emotions and encourages listeners to embrace their inner dance and let their bodies move freely.",
"core": [
  {"word": "hips", "index": 0, "chosen": true, "clue": "Clue for hips"},
  {"word": "lie", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "I Write Sins Not Tragedies",
"hint1": "Panic! At The Disco",
"hint2": "Tells the story of a wedding where the bride is revealed to have had premarital intercourse, causing chaos and drama among the guests.",
"core": [
  {"word": "write", "index": 1, "chosen": true, "clue": "Clue for write"},
  {"word": "sins", "index": 2, "chosen": false, "clue": ""},
  {"word": "tragedies", "index": 4, "chosen": true, "clue": "Clue for tragedies"}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "American Boy",
"hint1": "Estelle",
"hint2": "Celebrates the joy and excitement of a transatlantic romance, singing about the singer's desire to explore American culture. Notable for its Kanye West feature.",
"core": [
  {"word": "american", "index": 0, "chosen": true, "clue": "Clue for american"},
  {"word": "boy", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Music",
"sub": "2000s",
"phrase": "Harder, Better, Faster, Stronger",
"hint1": "Daft Punk",
"hint2": "Suggests the idea of self-improvement and pushing oneself to be better in all aspects of life. Notably sampled by Kanye West.",
"core": [
  {"word": "harder", "index": 0, "chosen": false, "clue": ""},
  {"word": "better", "index": 1, "chosen": false, "clue": ""},
  {"word": "faster", "index": 2, "chosen": true, "clue": "Clue for faster"},
  {"word": "stronger", "index": 3, "chosen": true, "clue": "Clue for stronger"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Once Upon a Time... in Hollywood",
"hint1": "Quentin Tarantino",
"hint2": "Set in 1969 Los Angeles, Rick Dalton and Cliff Booth traverse a movie industry they hardly recognize anymore. ",
"core": [
  {"word": "time", "index": 3, "chosen": false, "clue": ""},
  {"word": "hollywood", "index": 5, "chosen": true, "clue": "Clue for hollywood"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "A Clockwork Orange",
"hint1": "Stanley Kubrick",
"hint2": "Set in a dystopian society, a sadistic gang leader undergoes a \"behavior modification\" experiment, losing his capacity for violence. Famously banned in British cinemas for its graphic violence.",
"core": [
  {"word": "clockwork", "index": 1, "chosen": true, "clue": "Clue for clockwork"},
  {"word": "orange", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "One Flew Over the Cuckoo's Nest",
"hint1": "Miloš Forman",
"hint2": "Set in a psych ward, a new, reckless admittance enters a battle of will with the ward's authoritarian nurse, bringing life to the patients who were once powerless.",
"core": [
  {"word": "one", "index": 0, "chosen": true, "clue": "Clue for one"},
  {"word": "flew", "index": 1, "chosen": false, "clue": ""},
  {"word": "cuckoo's", "index": 4, "chosen": false, "clue": ""},
  {"word": "nest", "index": 5, "chosen": true, "clue": "Clue for nest"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "The Shawshank Redemption",
"hint1": "Frank Darabont",
"hint2": "A banker is sentenced to two consecutive life terms in prison after being wrongly convicted for the murder of his wife and her lover.  ",
"core": [
  {"word": "shawshank", "index": 1, "chosen": false, "clue": ""},
  {"word": "redemption", "index": 2, "chosen": true, "clue": "Clue for redemption"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "The Godfather",
"hint1": "Francis Ford Coppola",
"hint2": "Famously regarded as one of the most influential movies ever made, depicts an aging patriarch of an organized crime dynasty as his empire passes to his reluctant youngest son.",
"core": [
  {"word": "godfather", "index": 1, "chosen": true, "clue": "Clue for godfather"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "The Dark Knight",
"hint1": "Christopher Nolan",
"hint2": "A man walks the thin line between vigilantism and heroism as he encounters DC's most popular villain, famously portrayed by Heath Ledger.",
"core": [
  {"word": "dark", "index": 1, "chosen": false, "clue": ""},
  {"word": "knight", "index": 2, "chosen": true, "clue": "Clue for knight"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Saving Private Ryan",
"hint1": "Steven Spielberg",
"hint2": "Set in France during World War II, captain John Miller takes his men behind enemy lines to rescue a soldier whose three brothers were killed in combat",
"core": [
  {"word": "saving", "index": 0, "chosen": true, "clue": "Clue for saving"},
  {"word": "private", "index": 1, "chosen": true, "clue": "Clue for private"},
  {"word": "ryan", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Back to the Future",
"hint1": "Robert Zemeckis",
"hint2": "A small-town California teenager is sent back in time by his scientist friend whose experiment goes awry. Notably uses a famously unique car as means of time travel.",
"core": [
  {"word": "back", "index": 0, "chosen": false, "clue": ""},
  {"word": "future", "index": 3, "chosen": true, "clue": "Clue for future"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "The Usual Suspects",
"hint1": "Bryan Singer",
"hint2": "A sole survivor tells of the twisty events leading up to a horrific gun battle on a boat, which began when five criminals met at a seemingly random police lineup.",
"core": [
  {"word": "usual", "index": 1, "chosen": false, "clue": ""},
  {"word": "suspects", "index": 2, "chosen": true, "clue": "Clue for suspects"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Inglourious Basterds",
"hint1": "Quentin Tarantino",
"hint2": "Set in Nazi-occupied France during World War II, a plan to assassinate Nazi leaders by a group of Jewish U.S. soldiers coincides with a theatre owner's vengeful plans for the same.",
"core": [
  {"word": "inglourious", "index": 0, "chosen": true, "clue": "Clue for inglourious"},
  {"word": "basterds", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Good Will Hunting",
"hint1": "Gus Van Sant",
"hint2": "A janitor at M.I.T. has a gift for mathematics, but needs help from a psychologist to find direction in his life. Notable for using the F-word nearly 140 times.",
"core": [
  {"word": "good", "index": 0, "chosen": false, "clue": ""},
  {"word": "hunting", "index": 2, "chosen": true, "clue": "Clue for hunting"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Singin' in the Rain",
"hint1": "Stanley Donen, Gene Kelly",
"hint2": "A silent film star falls for a chorus girl just as he and his delusionally jealous screen partner are trying to make the difficult transition to talking pictures in 1920s Hollywood.",
"core": [
  {"word": "singin", "index": 0, "chosen": true, "clue": "Clue for singin"},
  {"word": "rain", "index": 3, "chosen": false, "clue": ""}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "V for Vendetta",
"hint1": "James McTeigue",
"hint2": "In a future British dystopian society, a shadowy freedom fighter, known only by the alias of \"V\", plots to overthrow the tyrannical government, with the help of a young woman.",
"core": [
  {"word": "vendetta", "index": 2, "chosen": true, "clue": "Clue for vendetta"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "The Good, the Bad and the Ugly",
"hint1": "Sergio Leone",
"hint2": "A bounty hunting scam joins two men in an uneasy alliance against a third in a race to find a fortune in gold buried in a remote cemetery.",
"core": [
  {"word": "good", "index": 1, "chosen": true, "clue": "Clue for good"},
  {"word": "bad", "index": 3, "chosen": true, "clue": "Clue for bad"},
  {"word": "ugly", "index": 6, "chosen": false, "clue": ""}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Monty Python and the Holy Grail",
"hint1": "Terry Gilliam, Terry Jones",
"hint2": "King Arthur and his Knights of the Round Table embark on a surreal, low-budget search for mythological cup of supposed healing powers, encountering many, very silly obstacles.",
"core": [
  {"word": "monty", "index": 0, "chosen": true, "clue": "Clue for monty"},
  {"word": "python", "index": 1, "chosen": true, "clue": "Clue for python"},
  {"word": "holy", "index": 4, "chosen": false, "clue": ""},
  {"word": "grail", "index": 5, "chosen": false, "clue": ""}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Indiana Jones and the Last Crusade",
"hint1": "Steven Spielberg",
"hint2": "In 1938, after his father goes missing while pursuing the Holy Grail, an archaeologist finds himself up against the Nazis again to stop them from obtaining its powers.",
"core": [
  {"word": "indiana", "index": 0, "chosen": true, "clue": "Clue for indiana"},
  {"word": "jones", "index": 1, "chosen": false, "clue": ""},
  {"word": "last", "index": 4, "chosen": false, "clue": ""},
  {"word": "crusade", "index": 5, "chosen": true, "clue": "Clue for crusade"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "The Truman Show",
"hint1": "Peter Weir",
"hint2": "An insurance salesman enters a psychological breakdown when he discovers his whole life is actually a reality TV show, making several attempts to leave, each one more extreme then the last.",
"core": [
  {"word": "truman", "index": 1, "chosen": true, "clue": "Clue for truman"},
  {"word": "show", "index": 2, "chosen": false, "clue": ""}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Full Metal Jacket",
"hint1": "Stanley Kubrick",
"hint2": "A pragmatic U.S. Marine observes the dehumanizing effects the Vietnam War has on his fellow recruits from their brutal boot camp training to the bloody street fighting in Hue.",
"core": [
  {"word": "full", "index": 0, "chosen": false, "clue": ""},
  {"word": "metal", "index": 1, "chosen": true, "clue": "Clue for metal"},
  {"word": "jacket", "index": 2, "chosen": true, "clue": "Clue for jacket"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Reservoir Dogs",
"hint1": "Quentin Tarantino",
"hint2": "When a simple jewelry heist goes horribly wrong, the surviving criminals begin to suspect that one of them is a police informant. Famously includes a scene where one suspect has his ear cut off.",
"core": [
  {"word": "reservoir", "index": 0, "chosen": true, "clue": "Clue for reservoir"},
  {"word": "dogs", "index": 1, "chosen": false, "clue": ""}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "The Wolf of Wall Street",
"hint1": "Martin Scorsese",
"hint2": "Based on the true story of a Wall Street broker, from his rise to a wealthy stockbroker living the high life to his fall involving crime, corruption and the federal government.",
"core": [
  {"word": "wolf", "index": 1, "chosen": true, "clue": "Clue for wolf"},
  {"word": "wall", "index": 3, "chosen": false, "clue": ""},
  {"word": "street", "index": 4, "chosen": true, "clue": "Clue for street"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Into the Wild",
"hint1": "Sean Penn",
"hint2": "A young adult, troubled by growing up through his parents' poor marriage, abandons his possessions - money, car, name, etc. - and hitchhikes to Alaska to live in the wilderness.",
"core": [
  {"word": "wild", "index": 2, "chosen": true, "clue": "Clue for wild"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Catch Me If You Can",
"hint1": "Steven Spielberg",
"hint2": "Barely 21 yet, Frank is a skilled forger who has passed as a doctor, lawyer and pilot. FBI agent Carl becomes obsessed with tracking down the con man, who only revels in the pursuit.",
"core": [
  {"word": "catch", "index": 0, "chosen": true, "clue": "Clue for catch"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "No Country for Old Men",
"hint1": "Joel Coen",
"hint2": "Violence and mayhem ensue after a hunter stumbles upon a drug deal gone wrong and more than two million dollars in cash near the Rio Grande.",
"core": [
  {"word": "country", "index": 1, "chosen": true, "clue": "Clue for country"},
  {"word": "old", "index": 3, "chosen": true, "clue": "Clue for old"},
  {"word": "men", "index": 4, "chosen": false, "clue": ""}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "There Will Be Blood",
"hint1": "Paul Thomas Anderson",
"hint2": "A story of family, religion, hatred, oil and madness, focusing on a turn-of-the-century prospector in the early days of the business.",
"core": [
  {"word": "blood", "index": 3, "chosen": true, "clue": "Clue for blood"}
]
},
{
"cat": "Movie",
"sub": "Movie",
"phrase": "Groundhog Day",
"hint1": "Harold Ramis",
"hint2": "A narcissistic, self-centered weatherman finds himself in a time loop, and the day keeps repeating until he gets it right.",
"core": [
  {"word": "groundhog", "index": 0, "chosen": true, "clue": "Clue for groundhog"},
  {"word": "day", "index": 1, "chosen": false, "clue": ""}
]
}
];