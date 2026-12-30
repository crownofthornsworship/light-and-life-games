/* Original beginner examples. Greek/Hebrew headwords verified from STEP Bible: https://www.stepbible.org/ (CC BY 4.0); original short glosses are simplified, not exhaustive. */
const COURSES=[
{id:'es',name:'Spanish',native:'Español',icon:'🌎',tag:'MINISTRY & EVERYDAY LIFE',intro:'Speak with kindness, share your faith, and welcome people in Spanish.',color:'es',units:[
{title:'Welcome with kindness',icon:'👋',goal:'Greet someone and offer a warm welcome.',verse:'Romans 15:7',words:[
['Hola','Hello','OH-lah','A friendly greeting. The h is silent.',''],
['Buenos días','Good morning','BWEH-nos DEE-as','Use this greeting in the morning.',''],
['Bienvenidos','Welcome, everyone','byen-beh-NEE-dos','Welcomes a group; use bienvenida for one woman or bienvenido for one man.',''],
['¿Cómo estás?','How are you?','KOH-moh es-TAHS','An informal question for one person.',''],
['Muchas gracias','Thank you very much','MOO-chas GRAH-syas','A polite way to show gratitude.',''],
['Dios te bendiga','God bless you','DYOHS teh ben-DEE-gah','A blessing for one person.','Numbers 6:24–26']]},
{title:'Love your neighbor',icon:'🤝',goal:'Offer practical help with compassion.',verse:'Matthew 25:35',words:[
['¿Necesitas ayuda?','Do you need help?','neh-seh-SEE-tas ah-YOO-dah','A caring question to one person.',''],
['¿Quieres agua?','Would you like water?','KYEH-res AH-gwah','Offer water to one person.','Matthew 25:35'],
['Tenemos comida','We have food','teh-NEH-mos koh-MEE-dah','Useful during a meal distribution.',''],
['Aquí tienes','Here you go','ah-KEE TYEH-nes','Say this when handing something to one person.',''],
['Te podemos ayudar','We can help you','teh poh-DEH-mos ah-yoo-DAR','An offer of assistance, not a promise of unlimited help.',''],
['Que tengas un buen día','Have a good day','keh TEN-gas oon bwen DEE-ah','A kind farewell.','']]},
{title:'Words of faith',icon:'✝',goal:'Recognize familiar Bible themes in Spanish.',verse:'1 Corinthians 13:13',words:[
['la fe','faith','lah feh','The noun is feminine.','Hebrews 11:1'],
['la esperanza','hope','lah es-peh-RAN-sah','A feminine noun.','Romans 15:13'],
['el amor','love','el ah-MOR','A masculine noun.','1 Corinthians 13:13'],
['la gracia','grace','lah GRAH-syah','Also used for grace or favor.','Ephesians 2:8'],
['la paz','peace','lah pahs','A feminine noun.','John 14:27'],
['la Biblia','the Bible','lah BEE-blyah','The Spanish name for the Bible.','2 Timothy 3:16']]},
{title:'Prayer together',icon:'🙏',goal:'Invite someone to pray and express trust in God.',verse:'Philippians 4:6',words:[
['¿Podemos orar?','Can we pray?','poh-DEH-mos oh-RAR','An invitation, respecting the other person’s choice.',''],
['Vamos a orar','Let’s pray','BAH-mos ah oh-RAR','An invitation to pray together.',''],
['Gracias, Señor','Thank you, Lord','GRAH-syas seh-NYOR','Señor means lord or sir; here it refers to God.',''],
['Danos paz','Give us peace','DAH-nos pahs','A short prayer request.',''],
['Ayúdanos','Help us','ah-YOO-dah-nos','A request to God for help.',''],
['Confiamos en ti','We trust in you','kon-FYAH-mos en tee','A statement of trust.','Psalm 56:3']]},
{title:'Share the good news',icon:'📖',goal:'Learn six simple faith-centered statements and invitations.',verse:'John 3:16',words:[
['Jesús te ama','Jesus loves you','heh-SOOS teh AH-mah','A simple statement of care and faith.',''],
['Dios es bueno','God is good','DYOHS es BWEH-noh','An affirmation of God’s goodness.','Psalm 100:5'],
['Jesús vive','Jesus lives','heh-SOOS BEE-beh','A statement of the resurrection.','Luke 24:5–6'],
['Jesús es el Señor','Jesus is Lord','heh-SOOS es el seh-NYOR','A confession of faith.','Romans 10:9'],
['¿Quieres leer la Biblia?','Would you like to read the Bible?','KYEH-res leh-EHR lah BEE-blyah','A respectful invitation to one person.',''],
['Hay esperanza','There is hope','ay es-peh-RAN-sah','A short encouragement.','Romans 15:13']]}
]},
{id:'gr',name:'Biblical Greek',native:'Κοινή',icon:'Ω',tag:'NEW TESTAMENT WORDS',intro:'Recognize common Koine Greek words and see them in New Testament passages.',color:'gr',units:[
{title:'Faith, hope and love',icon:'♥',goal:'Learn six common nouns connected to faith and Christian life.',verse:'1 Corinthians 13:13',words:[
['ἀγάπη','love','agapē','A noun for love. Context determines its kind and expression.','1 Corinthians 13:13','G0026'],
['πίστις','faith','pistis','Can also convey trust or faithfulness, according to context.','Ephesians 2:8','G4102'],
['ἐλπίς','hope','elpis','A noun expressing hope or expectation.','Romans 5:2','G1680'],
['χάρις','grace','charis','May convey grace, favor, or thanks in different contexts.','Ephesians 2:8','G5485'],
['εἰρήνη','peace','eirēnē','Can refer to peace or harmony.','John 14:27','G1515'],
['ζωή','life','zōē','The noun for life, including eternal life in context.','John 3:16','G2222']]},
{title:'The good news',icon:'✝',goal:'Recognize six terms found in New Testament Gospel passages.',verse:'Mark 1:1',words:[
['λόγος','word','logos','Can also mean speech, message, or account.','John 1:1','G3056'],
['εὐαγγέλιον','good news','euangelion','Often translated gospel.','Mark 1:1','G2098'],
['θεός','God','theos','The word can refer to God or a god depending on context.','John 1:1','G2316'],
['Χριστός','Christ','Christos','A title meaning anointed one, equivalent to Messiah.','Mark 1:1','G5547'],
['κύριος','lord','kyrios','May refer to a lord, master or the Lord.','Romans 10:9','G2962'],
['πνεῦμα','spirit','pneuma','May also mean wind or breath, depending on context.','John 3:8','G4151']]},
{title:'Following Jesus',icon:'🕊',goal:'Recognize nouns about learning, worship, and salvation.',verse:'Acts 2:42',words:[
['μαθητής','disciple','mathētēs','A learner or follower.','Matthew 10:24','G3101'],
['διδάσκαλος','teacher','didaskalos','A noun for a teacher.','Matthew 10:24','G1320'],
['ἐκκλησία','assembly','ekklēsia','Often rendered church, referring to a gathering or congregation.','Matthew 16:18','G1577'],
['προσευχή','prayer','proseuchē','A noun for prayer.','Acts 2:42','G4335'],
['μετάνοια','repentance','metanoia','A change of mind or repentance in context.','Acts 20:21','G3341'],
['σωτηρία','salvation','sōtēria','Can refer to salvation, deliverance or rescue.','Romans 1:16','G4991']]}
]},
{id:'he',name:'Biblical Hebrew',native:'עִבְרִית',icon:'א',tag:'OLD TESTAMENT WORDS',intro:'Explore Hebrew words in creation, prayer, and worship. Read Hebrew from right to left.',color:'he',units:[
{title:'In the beginning',icon:'🌅',goal:'Recognize six Hebrew words from Genesis 1.',verse:'Genesis 1:1–5',words:[
['אֱלֹהִים','God','elohim','A grammatically plural form; in Genesis 1 it refers to God with singular verbs.','Genesis 1:1','H0430'],
['אֶרֶץ','earth','erets','Can mean earth, land or territory.','Genesis 1:1','H0776'],
['שָׁמַיִם','heavens','shamayim','Refers to sky or heavens.','Genesis 1:1','H8064'],
['אוֹר','light','or','A noun for light.','Genesis 1:3','H0216'],
['מַיִם','water','mayim','Usually encountered in a plural-form noun.','Genesis 1:2','H4325'],
['יוֹם','day','yom','May refer to a day or a time period in context.','Genesis 1:5','H3117']]},
{title:'The character of God',icon:'🕊',goal:'Learn six important Hebrew words from Scripture.',verse:'Psalm 136:1',words:[
['שָׁלוֹם','peace','shalom','Can also convey well-being or completeness.','Numbers 6:26','H7965'],
['חֶסֶד','steadfast love','chesed','Often expresses kindness, loyalty or steadfast love.','Psalm 136:1','H2617'],
['אֱמֶת','truth','emet','Can express reliability or faithfulness.','Exodus 34:6','H0571'],
['טוֹב','good','tov','An adjective meaning good, pleasant or beneficial.','Genesis 1:4','H2896'],
['רוּחַ','spirit','ruach','May refer to wind, breath or spirit.','Genesis 1:2','H7307'],
['נֶפֶשׁ','living being','nephesh','Can refer to life, self, person or living creature.','Genesis 2:7','H5315']]},
{title:'Word and worship',icon:'📜',goal:'Recognize six terms for Scripture and worship.',verse:'Psalm 119:105',words:[
['תּוֹרָה','instruction','torah','Often translated law or instruction.','Psalm 1:2','H8451'],
['דָּבָר','word','davar','Can mean word, matter, event or thing.','Psalm 119:105','H1697'],
['מֶלֶךְ','king','melek','A noun for king.','Psalm 47:7','H4428'],
['נָבִיא','prophet','navi','A noun for prophet.','Deuteronomy 18:15','H5030'],
['לֶחֶם','bread','lechem','May also refer to food more generally.','Deuteronomy 8:3','H3899'],
['לֵב','heart','lev','Can refer to the inner person, mind or heart.','Psalm 51:10','H3820']]}
]},
{
  "id": "ru",
  "name": "Russian",
  "native": "Русский",
  "icon": "Я",
  "tag": "CYRILLIC & EVERYDAY FAITH",
  "intro": "Learn to read Cyrillic, speak everyday Russian, and explore Bible vocabulary. Capitals in the pronunciation guide show the stressed syllable.",
  "color": "ru",
  "units": [
    {
      "title": "Meet Cyrillic",
      "icon": "🔤",
      "goal": "Learn six common letters, including some that look like English letters.",
      "verse": "",
      "letters": true,
      "words": [
        [
          "А а",
          "a sound",
          "ah",
          "Like a in father. The Russian letter looks like English A; unstressed vowels often sound different.",
          ""
        ],
        [
          "В в",
          "v sound",
          "veh (letter name)",
          "Like v in voice, not English B.",
          ""
        ],
        [
          "М м",
          "m sound",
          "em (letter name)",
          "Like m in mother. Read ма as ma.",
          ""
        ],
        [
          "Н н",
          "n sound",
          "en (letter name)",
          "Like n in name, not English H.",
          ""
        ],
        [
          "Р р",
          "r sound",
          "er (letter name)",
          "A tapped or rolled r, not English P.",
          ""
        ],
        [
          "С с",
          "s sound",
          "es (letter name)",
          "Like s in sun, not English C’s hard k sound.",
          ""
        ]
      ]
    },
    {
      "title": "Say hello",
      "icon": "👋",
      "goal": "Greet friends and strangers politely.",
      "verse": "Romans 15:7",
      "words": [
        [
          "Привет",
          "Hi",
          "pree-VYET",
          "An informal greeting for friends or family.",
          ""
        ],
        [
          "Здравствуйте",
          "Hello (polite)",
          "ZDRAHST-vuy-tyeh",
          "A polite greeting for strangers, adults or groups; the first в is usually silent.",
          ""
        ],
        [
          "Доброе утро",
          "Good morning",
          "DOH-bruh-yeh OO-truh",
          "Use in the morning.",
          ""
        ],
        [
          "Как дела?",
          "How are things?",
          "kahk dee-LAH",
          "A conversational way to ask how someone is doing.",
          ""
        ],
        [
          "Спасибо",
          "Thank you",
          "spah-SEE-buh",
          "A useful word in every conversation.",
          ""
        ],
        [
          "До свидания",
          "Goodbye (polite)",
          "duh svee-DAH-nee-yuh",
          "A polite farewell.",
          ""
        ]
      ]
    },
    {
      "title": "Love your neighbor",
      "icon": "🤝",
      "goal": "Offer food, water, and practical help.",
      "verse": "Matthew 25:35",
      "words": [
        [
          "Вам нужна помощь?",
          "Do you need help? (polite)",
          "vahm noozh-NAH POH-muhshch",
          "Use Вам for polite singular or plural you. This is an offer, not an obligation.",
          ""
        ],
        [
          "Хотите воды?",
          "Would you like some water?",
          "khah-TEE-tyeh vuh-DIH",
          "A polite offer to one person or a group.",
          "Matthew 25:35"
        ],
        [
          "У нас есть еда",
          "We have food",
          "oo nahs yest yeh-DAH",
          "Useful when sharing food. у нас means with us; есть here means there is/are.",
          ""
        ],
        [
          "Пожалуйста",
          "Please / you’re welcome",
          "pah-ZHAH-luh-stuh",
          "Also used when handing something to someone.",
          ""
        ],
        [
          "Мы можем помочь",
          "We can help",
          "mih MOH-zhem pah-MOCH",
          "A warm offer within your means.",
          ""
        ],
        [
          "Хорошего дня",
          "Have a good day",
          "khah-ROH-shuh-vuh dnyah",
          "A friendly wish when saying goodbye.",
          ""
        ]
      ]
    },
    {
      "title": "Words of faith",
      "icon": "✝",
      "goal": "Recognize six core Bible words in Russian.",
      "verse": "1 Corinthians 13:13",
      "words": [
        [
          "вера",
          "faith",
          "VYEH-ruh",
          "A noun for faith or belief.",
          "Hebrews 11:1"
        ],
        [
          "надежда",
          "hope",
          "nah-DYEZH-duh",
          "A noun for hope.",
          "Romans 15:13"
        ],
        [
          "любовь",
          "love",
          "lyoo-BOHF",
          "The soft sign ь softens the preceding consonant; final в is devoiced.",
          "1 Corinthians 13:13"
        ],
        [
          "благодать",
          "grace",
          "blah-gah-DAHT",
          "In a Christian context, grace or gracious favor. The final т is softened.",
          "Ephesians 2:8"
        ],
        [
          "мир",
          "peace",
          "meer",
          "Can also mean world; context tells you which sense is intended.",
          "John 14:27"
        ],
        [
          "Библия",
          "Bible",
          "BEEB-lee-yuh",
          "Russian name for the Bible.",
          "2 Timothy 3:16"
        ]
      ]
    },
    {
      "title": "Open the Bible",
      "icon": "📖",
      "goal": "Recognize important Russian words used in Bible reading and prayer.",
      "verse": "Mark 1:1",
      "words": [
        [
          "Бог",
          "God",
          "bohkh",
          "The nominative form of the word God. The final г is pronounced like kh in this word.",
          "John 1:1"
        ],
        [
          "Иисус",
          "Jesus",
          "ee-ee-SOOS",
          "The Russian name of Jesus.",
          "Matthew 1:21"
        ],
        [
          "молитва",
          "prayer",
          "mah-LEET-vuh",
          "A noun for prayer.",
          "Acts 2:42"
        ],
        [
          "Евангелие",
          "Gospel",
          "yeh-VAHN-geh-lee-yeh",
          "The word for Gospel, or good news.",
          "Mark 1:1"
        ],
        [
          "слово",
          "word",
          "SLOH-vuh",
          "A noun for word or utterance. Capitalized Слово in John 1 refers to the Word.",
          "John 1:1"
        ],
        [
          "спасение",
          "salvation",
          "spah-SYEH-nee-yeh",
          "Can mean salvation or rescue.",
          "Romans 1:16"
        ]
      ]
    },
    {
      "title": "Prayer together",
      "icon": "🙏",
      "goal": "Invite prayer respectfully and express trust in God.",
      "verse": "Philippians 4:6",
      "words": [
        [
          "Можно помолиться?",
          "May we pray?",
          "MOHZH-nuh pah-mah-LEE-tsuh",
          "A respectful request for permission to pray; context supplies the subject.",
          ""
        ],
        [
          "Давайте помолимся",
          "Let’s pray",
          "dah-VAHY-tyeh pah-MOH-leem-syuh",
          "An invitation to a group or a polite invitation to one person.",
          ""
        ],
        [
          "Спасибо, Господи",
          "Thank you, Lord",
          "spah-SEE-buh GOS-puh-dee",
          "Господи is the form used when addressing the Lord.",
          ""
        ],
        [
          "Дай нам мир",
          "Give us peace",
          "dahy nahm meer",
          "A short, original prayer phrase.",
          "John 14:27"
        ],
        [
          "Помоги нам",
          "Help us",
          "pah-mah-GEE nahm",
          "A brief request for God’s help.",
          ""
        ],
        [
          "Мы доверяем Тебе",
          "We trust in You",
          "mih duh-vyeh-RYAH-yem tyeh-BYEH",
          "Capitalized Тебе here is a reverent form when addressing God.",
          "Psalm 56:3"
        ]
      ]
    },
    {
      "title": "Share the good news",
      "icon": "📖",
      "goal": "Read simple faith statements and Scripture invitations.",
      "verse": "John 3:16",
      "words": [
        [
          "Иисус любит тебя",
          "Jesus loves you",
          "ee-ee-SOOS LYOO-beet tyeh-BYAH",
          "Тебя is informal singular you.",
          "John 15:9"
        ],
        [
          "Бог благ",
          "God is good",
          "bohkh blahk",
          "A short affirmation. Благ is a short adjective, often heard in religious language.",
          "Psalm 100:5"
        ],
        [
          "Иисус жив",
          "Jesus is alive",
          "ee-ee-SOOS zheef",
          "Жив is the short form of the adjective alive.",
          "Luke 24:5–6"
        ],
        [
          "Иисус — Господь",
          "Jesus is Lord",
          "ee-ee-SOOS gas-POT",
          "The dash marks the unstated present-tense is. Final д is devoiced and softened.",
          "Romans 10:9"
        ],
        [
          "Хотите почитать Библию?",
          "Would you like to read the Bible?",
          "khah-TEE-tyeh puh-chee-TAHT BEEB-lee-yoo",
          "A polite, optional invitation. Библию is the direct-object form of Библия.",
          ""
        ],
        [
          "Есть надежда",
          "There is hope",
          "yest nah-DYEZH-duh",
          "A brief, encouraging phrase.",
          "Romans 15:13"
        ]
      ]
    }
  ],
  "alphabet": [
    [
      "А",
      "а",
      "a"
    ],
    [
      "Б",
      "б",
      "b"
    ],
    [
      "В",
      "в",
      "v"
    ],
    [
      "Г",
      "г",
      "g"
    ],
    [
      "Д",
      "д",
      "d"
    ],
    [
      "Е",
      "е",
      "ye / e"
    ],
    [
      "Ё",
      "ё",
      "yo"
    ],
    [
      "Ж",
      "ж",
      "zh"
    ],
    [
      "З",
      "з",
      "z"
    ],
    [
      "И",
      "и",
      "ee"
    ],
    [
      "Й",
      "й",
      "y (as in yes)"
    ],
    [
      "К",
      "к",
      "k"
    ],
    [
      "Л",
      "л",
      "l"
    ],
    [
      "М",
      "м",
      "m"
    ],
    [
      "Н",
      "н",
      "n"
    ],
    [
      "О",
      "о",
      "o"
    ],
    [
      "П",
      "п",
      "p"
    ],
    [
      "Р",
      "р",
      "rolled r"
    ],
    [
      "С",
      "с",
      "s"
    ],
    [
      "Т",
      "т",
      "t"
    ],
    [
      "У",
      "у",
      "oo"
    ],
    [
      "Ф",
      "ф",
      "f"
    ],
    [
      "Х",
      "х",
      "kh"
    ],
    [
      "Ц",
      "ц",
      "ts"
    ],
    [
      "Ч",
      "ч",
      "ch"
    ],
    [
      "Ш",
      "ш",
      "sh"
    ],
    [
      "Щ",
      "щ",
      "soft shch"
    ],
    [
      "Ъ",
      "ъ",
      "hard sign"
    ],
    [
      "Ы",
      "ы",
      "ih (back vowel)"
    ],
    [
      "Ь",
      "ь",
      "soft sign"
    ],
    [
      "Э",
      "э",
      "eh"
    ],
    [
      "Ю",
      "ю",
      "yu"
    ],
    [
      "Я",
      "я",
      "ya"
    ]
  ]
}
];
