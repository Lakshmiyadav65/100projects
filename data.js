/*
 * Lakshmi Builds — project catalog (100 projects, 8 tracks)
 * -----------------------------------------------------------------------------
 * Fields per project:
 *   title    — the headline shown on the card
 *   blurb    — a one-line overview so viewers grasp it at a glance
 *   category — one of the tracks in CATEGORY_ORDER (app.js)
 *   githubLink — where the card sends you (source code on GitHub)
 *
 * Want every card to point at YOUR account instead? Set GITHUB_USER in app.js
 * and links get rewritten to github.com/<you>/<repo>. Leave it null to keep
 * these working source-code links.
 *
 * The grid shuffles on load, so projects appear mixed rather than grouped.
 */
window.PROJECTS = [
  // ── Full Stack ─────────────────────────────────────────────────────────────
  { title: "CartCraft", blurb: "A full MERN storefront — products, cart and checkout end to end.", category: "Full Stack", githubLink: "https://github.com/meabhisingh/mernProjectEcommerce" },
  { title: "TaskTide", blurb: "Add, tick off and reorder your daily tasks in a full-stack to-do app.", category: "Full Stack", githubLink: "https://github.com/snyk-labs/nodejs-goof" },
  { title: "Inkwell", blurb: "A blogging platform with posts, auth and comments (React + Redux).", category: "Full Stack", githubLink: "https://github.com/rajaraodv/react-redux-blog" },
  { title: "Chatter", blurb: "Real-time group chat rooms wired up over Socket.IO.", category: "Full Stack", githubLink: "https://github.com/raineroviir/react-redux-socketio-chat" },
  { title: "Showcase", blurb: "A sleek personal portfolio template to present your work.", category: "Full Stack", githubLink: "https://github.com/adrianhajdin/portfolio_website" },
  { title: "NomNom", blurb: "Browse restaurants, build an order and check out — a delivery UI.", category: "Full Stack", githubLink: "https://github.com/fahadahmed07/react-js-quick-food-delivery-website" },
  { title: "Bazaar", blurb: "A production-grade e-commerce framework built on Django.", category: "Full Stack", githubLink: "https://github.com/django-oscar/django-oscar" },
  { title: "MeetSpace", blurb: "Spin up peer-to-peer video calls straight in the browser.", category: "Full Stack", githubLink: "https://github.com/itstaranarora/video-chat-v1" },
  { title: "Circle", blurb: "A social network with profiles, posts and a following feed.", category: "Full Stack", githubLink: "https://github.com/CharlyKeleb/SocialMedia-App" },
  { title: "Quill CMS", blurb: "A content-management system for running your own blog.", category: "Full Stack", githubLink: "https://github.com/mahmudahsan/pythonbangla.com" },
  { title: "BoardRoom", blurb: "A Trello-style project board with lists, cards and drag-and-drop.", category: "Full Stack", githubLink: "https://github.com/JordanKnott/taskcafe" },
  { title: "Snipp", blurb: "Shrink long URLs into shareable short codes with click stats.", category: "Full Stack", githubLink: "https://github.com/topics/url-shortener" },
  { title: "PennyWise", blurb: "Log spending, set budgets and see exactly where money goes.", category: "Full Stack", githubLink: "https://github.com/topics/expense-tracker" },
  { title: "Scribble", blurb: "Write in Markdown and watch it render live, side by side.", category: "Full Stack", githubLink: "https://github.com/topics/markdown-editor" },
  { title: "StackBoard", blurb: "Organize work into draggable columns and cards, Kanban-style.", category: "Full Stack", githubLink: "https://github.com/topics/kanban" },
  { title: "Plates", blurb: "Search recipes by ingredient and save your favorites.", category: "Full Stack", githubLink: "https://github.com/topics/recipe-app" },
  { title: "HireHub", blurb: "Post job openings and let candidates apply in one place.", category: "Full Stack", githubLink: "https://github.com/topics/job-board" },
  { title: "OneLink", blurb: "A single tidy page that houses all of your links.", category: "Full Stack", githubLink: "https://github.com/topics/link-in-bio" },
  { title: "PollNow", blurb: "Create live polls and watch the votes roll in real time.", category: "Full Stack", githubLink: "https://github.com/topics/polling-application" },

  // ── React / Frontend ───────────────────────────────────────────────────────
  { title: "Jotly", blurb: "A snappy notepad that saves your thoughts to local storage.", category: "React", githubLink: "https://github.com/paydendyer/react-notes-app" },
  { title: "PocketDex", blurb: "Browse and search every Pokémon, powered by the PokéAPI.", category: "React", githubLink: "https://github.com/Megh2507/Pokemon-App" },
  { title: "SkyCast", blurb: "Live weather and forecasts for any city in a clean UI.", category: "React", githubLink: "https://github.com/topics/react-weather-app" },
  { title: "CoinPulse", blurb: "Track live cryptocurrency prices and market caps as they move.", category: "React", githubLink: "https://github.com/Megh2507/React-Crypto-App" },
  { title: "CipherGen", blurb: "A password generator with sliders for length and complexity.", category: "React", githubLink: "https://github.com/Megh2507/react_password_generator" },
  { title: "Lumière", blurb: "Upload, browse and lightbox your photos in a React + Node gallery.", category: "React", githubLink: "https://github.com/chrisblakely01/react-node-photo-gallery" },
  { title: "ChatWave", blurb: "A real-time messenger with a familiar chat-bubble interface.", category: "React", githubLink: "https://github.com/WebDevSimplified/Whatsapp-Clone" },
  { title: "BingeHub", blurb: "Discover movies and series with ratings, trailers and search.", category: "React", githubLink: "https://github.com/piyush-eon/react-entertainment-hub" },
  { title: "Snapgram", blurb: "A photo-sharing feed with likes, profiles and stories.", category: "React", githubLink: "https://github.com/topics/instagram-clone" },
  { title: "Tomato", blurb: "Focus in 25-minute sprints with a tidy Pomodoro timer.", category: "React", githubLink: "https://github.com/topics/pomodoro-timer" },
  { title: "Swapp", blurb: "Convert between world currencies with live exchange rates.", category: "React", githubLink: "https://github.com/topics/currency-converter" },
  { title: "Sketchpad", blurb: "A browser canvas for doodles, with brushes and colors.", category: "React", githubLink: "https://github.com/topics/drawing-app" },
  { title: "Reelist", blurb: "Track what to watch next and mark off what you've seen.", category: "React", githubLink: "https://github.com/topics/watchlist" },
  { title: "Streaks", blurb: "Build habits by keeping your daily streak alive.", category: "React", githubLink: "https://github.com/topics/habit-tracker" },
  { title: "Vinyl", blurb: "A web music player with playlists and playback controls.", category: "React", githubLink: "https://github.com/topics/music-player" },

  // ── Python & Automation ────────────────────────────────────────────────────
  { title: "Harvestr", blurb: "Reusable Python helpers to scrape and collect data from the web.", category: "Python", githubLink: "https://github.com/madhurimarawat/Web-Scrapper-Functions" },
  { title: "QRaft", blurb: "Turn any link or text into a scannable QR code.", category: "Python", githubLink: "https://github.com/topics/qr-code-generator" },
  { title: "Squeeze", blurb: "Shrink image file sizes without wrecking the quality.", category: "Python", githubLink: "https://github.com/topics/image-compression" },
  { title: "Papermill", blurb: "Merge, split and generate PDFs from the command line.", category: "Python", githubLink: "https://github.com/topics/pdf-generator" },
  { title: "Lingo", blurb: "Translate text between languages in just a few lines.", category: "Python", githubLink: "https://github.com/topics/language-translation" },
  { title: "Echo", blurb: "A speak-and-respond assistant that runs commands by voice.", category: "Python", githubLink: "https://github.com/topics/voice-assistant" },
  { title: "Dispatch", blurb: "Pull headlines from many sources into one clean feed.", category: "Python", githubLink: "https://github.com/topics/news-aggregator" },
  { title: "Botany", blurb: "A starter chat bot that replies and runs simple commands.", category: "Python", githubLink: "https://github.com/topics/telegram-bot" },
  { title: "Cleansweep", blurb: "Auto-sort a messy downloads folder by file type.", category: "Python", githubLink: "https://github.com/topics/automation" },

  // ── Java ───────────────────────────────────────────────────────────────────
  { title: "KeyForge", blurb: "Generate rock-solid random passwords with custom rules.", category: "Java", githubLink: "https://github.com/KZarzour/Password-Generator" },
  { title: "PollBox", blurb: "Create surveys, collect responses and tally results.", category: "Java", githubLink: "https://github.com/kodekracker/Online-Survey-System" },
  { title: "RésuméForge", blurb: "Fill a form, export a polished résumé in seconds.", category: "Java", githubLink: "https://github.com/meetakbari/CV-Resume-Builder" },
  { title: "PlotLab", blurb: "Turn raw numbers into interactive graphs and histograms.", category: "Java", githubLink: "https://github.com/gavalian/groot" },
  { title: "WattWise", blurb: "Track meter readings and auto-generate electricity bills.", category: "Java", githubLink: "https://github.com/Adarsh9616/Electricity_Billing_System" },
  { title: "MediDesk", blurb: "A clinic system for patients, doctors and appointments.", category: "Java", githubLink: "https://github.com/mokarrom/medical-center" },
  { title: "ChainFlow", blurb: "Model suppliers, inventory and orders in a supply-chain backend.", category: "Java", githubLink: "https://github.com/sonnyhcl/Backend" },
  { title: "SeatSmart", blurb: "Auto-arrange exam halls and assign seats fairly.", category: "Java", githubLink: "https://github.com/chabedalam11/Exam-Seating-Arrangement-System-Using-JSP-Servlet" },
  { title: "TallyText", blurb: "A Java take on word-count — lines, words and characters.", category: "Java", githubLink: "https://github.com/lucassrg/javawc" },
  { title: "LoyalLoop", blurb: "A lightweight CRM to track customers, leads and notes.", category: "Java", githubLink: "https://github.com/machowina/CRM" },
  { title: "NetGlass", blurb: "Peek into live network traffic and inspect packets.", category: "Java", githubLink: "https://github.com/HassanAdamm/packet-sniffer" },
  { title: "LinkDesk", blurb: "Automate an internet provider's plans, billing and records.", category: "Java", githubLink: "https://github.com/nitishr7/ISP-Java" },
  { title: "FaceKey", blurb: "Log in with your face — a facial-recognition identity demo.", category: "Java", githubLink: "https://github.com/prasadus92/Face-Recognition" },

  // ── C++ ────────────────────────────────────────────────────────────────────
  { title: "Shelfie", blurb: "Manage a bookshop's stock, sales and billing.", category: "C++", githubLink: "https://github.com/aryan-khanijo/Bookshop-Management-System-CPP-Project" },
  { title: "Vault", blurb: "Open accounts, deposit and withdraw in a banking console.", category: "C++", githubLink: "https://github.com/wkhaliddev/Bank-Management/tree/master/DSAproject" },
  { title: "GradeBook", blurb: "Store and update student records with core data structures.", category: "C++", githubLink: "https://github.com/Code-Recursion/Student-Record-Management-System" },
  { title: "Rolodex", blurb: "A tidy address book for contacts and phone numbers.", category: "C++", githubLink: "https://github.com/JeremyWu917/ContactManagementSystem" },
  { title: "WheelDeal", blurb: "Rent, return and bill vehicles in a rental system.", category: "C++", githubLink: "https://github.com/Ellie-Y/CarRentalSystem" },
  { title: "LuhnCheck", blurb: "Validate card numbers with the Luhn algorithm.", category: "C++", githubLink: "https://github.com/karancodes/credit-card-validator" },
  { title: "TickerBook", blurb: "A desktop trading terminal for crypto markets (Qt/C++).", category: "C++", githubLink: "https://github.com/JulyIghor/QtBitcoinTrader" },
  { title: "LedgerLite", blurb: "Record sales and generate simple reports.", category: "C++", githubLink: "https://github.com/whoeverxd/sales" },
  { title: "FaceSpot", blurb: "Detect facial features in images with computer vision.", category: "C++", githubLink: "https://github.com/elador/FeatureDetection" },
  { title: "Calcverse", blurb: "A calculator that parses and evaluates expressions.", category: "C++", githubLink: "https://github.com/christopher-siewert/cpp-calculator" },

  // ── Data Science ───────────────────────────────────────────────────────────
  { title: "TruthGuard", blurb: "Flag misleading headlines with a fake-news classifier.", category: "Data Science", githubLink: "https://github.com/nishitpatel01/Fake_News_Detection" },
  { title: "EmberEye", blurb: "Spot wildfires early from imagery using computer vision.", category: "Data Science", githubLink: "https://github.com/Skar0/fire-detection" },
  { title: "LaneScout", blurb: "Detect road lane lines for self-driving experiments.", category: "Data Science", githubLink: "https://github.com/amusi/awesome-lane-detection" },
  { title: "MoodMeter", blurb: "Score the emotion behind any piece of text.", category: "Data Science", githubLink: "https://github.com/yashspr/sentiment_analysis_ml_part" },
  { title: "VoiceVibe", blurb: "Read emotion from the tone of a speaker's voice.", category: "Data Science", githubLink: "https://github.com/topics/speech-emotion-recognition" },
  { title: "GuessWho", blurb: "Estimate age and gender from a face photo with OpenCV.", category: "Data Science", githubLink: "https://github.com/smahesh29/Gender-and-Age-Detection" },
  { title: "TalkBot", blurb: "Build a simple retrieval chatbot with NLTK.", category: "Data Science", githubLink: "https://github.com/parulnith/Building-a-Simple-Chatbot-in-Python-using-NLTK" },
  { title: "RetinaCheck", blurb: "Screen retina scans for signs of diabetic retinopathy.", category: "Data Science", githubLink: "https://github.com/rsk97/Diabetic-Retinopathy-Detection" },
  { title: "FraudRadar", blurb: "Catch anomalous card transactions with autoencoders.", category: "Data Science", githubLink: "https://github.com/curiousily/Credit-Card-Fraud-Detection-using-Autoencoders-in-Keras" },
  { title: "SpamShield", blurb: "Separate spam from real messages with a text classifier.", category: "Data Science", githubLink: "https://github.com/topics/spam-detection" },
  { title: "ReadMe", blurb: "Pull text out of images and scanned documents (OCR).", category: "Data Science", githubLink: "https://github.com/topics/ocr" },
  { title: "SpotIt", blurb: "Draw boxes around objects in photos and video.", category: "Data Science", githubLink: "https://github.com/topics/object-detection" },
  { title: "Churnly", blurb: "Predict which customers are about to leave.", category: "Data Science", githubLink: "https://github.com/topics/churn-prediction" },
  { title: "WeatherWise", blurb: "Forecast temperature trends from historical data.", category: "Data Science", githubLink: "https://github.com/topics/weather-forecast" },

  // ── Machine Learning ───────────────────────────────────────────────────────
  { title: "HomeValuer", blurb: "Predict house prices from features with regression.", category: "Machine Learning", githubLink: "https://github.com/Shreyas3108/house-price-prediction" },
  { title: "SalesSeer", blurb: "Forecast future store sales from historical data.", category: "Machine Learning", githubLink: "https://github.com/storieswithsiva/Kaggle-Predicting-Future-Sales" },
  { title: "TuneMatch", blurb: "Recommend songs based on listening patterns.", category: "Machine Learning", githubLink: "https://github.com/ugis22/music_recommender" },
  { title: "DealDay", blurb: "Predict Black-Friday spending per customer.", category: "Machine Learning", githubLink: "https://github.com/nanthasnk/Black-Friday-Sales-Prediction" },
  { title: "TrendLine", blurb: "Experiment with time-series models for stock prices.", category: "Machine Learning", githubLink: "https://github.com/huseinzol05/Stock-Prediction-Models" },
  { title: "VinoScore", blurb: "Rate wine quality from its chemical profile.", category: "Machine Learning", githubLink: "https://github.com/amberkakkar01/Prediction-of-Wine-Quality" },
  { title: "DigitSense", blurb: "Recognize handwritten digits with a neural net (MNIST).", category: "Machine Learning", githubLink: "https://github.com/anujdutt9/Handwritten-Digit-Recognition-using-Deep-Learning" },
  { title: "CartLogic", blurb: "Find which products sell together with basket analysis.", category: "Machine Learning", githubLink: "https://github.com/DiegoUsaiUK/Market_Basket_Analysis" },
  { title: "Gistify", blurb: "Condense long articles into short, readable summaries.", category: "Machine Learning", githubLink: "https://github.com/ebenso/TextSummarizer" },
  { title: "ModelLab", blurb: "Compare ML models on many datasets in a Streamlit playground.", category: "Machine Learning", githubLink: "https://github.com/madhurimarawat/ML-Model-Datasets-Using-Streamlits" },
  { title: "FilmFinder", blurb: "Suggest movies you'll love from your past ratings.", category: "Machine Learning", githubLink: "https://github.com/topics/recommender-system" },
  { title: "LeafDoctor", blurb: "Diagnose crop-leaf diseases from a single photo.", category: "Machine Learning", githubLink: "https://github.com/topics/plant-disease-detection" },
  { title: "Petector", blurb: "Tell cats from dogs with a trained image classifier.", category: "Machine Learning", githubLink: "https://github.com/topics/image-classification" },

  // ── Games ──────────────────────────────────────────────────────────────────
  { title: "Slither", blurb: "The classic grow-and-avoid snake arcade game.", category: "Games", githubLink: "https://github.com/janbodnar/Java-Snake-Game" },
  { title: "NeuroPlay", blurb: "A memory-and-focus game that scores your reflexes.", category: "Games", githubLink: "https://github.com/Dk35840/bFit-A-Cognitive-Game" },
  { title: "GridLock", blurb: "Play and solve Sudoku puzzles from the terminal.", category: "Games", githubLink: "https://github.com/AlexIzydorczyk/sudoku" },
  { title: "LuckyPick", blurb: "A quick number-guessing mini-game of chance.", category: "Games", githubLink: "https://github.com/KevinVillania/Baccarat-Casino-Number-Game" },
  { title: "PairUp", blurb: "Flip cards and match pairs against the clock.", category: "Games", githubLink: "https://github.com/topics/memory-game" },
  { title: "KeyRush", blurb: "Measure your words-per-minute in a fast typing challenge.", category: "Games", githubLink: "https://github.com/topics/typing-game" },
  { title: "Ticked", blurb: "Classic tic-tac-toe with an unbeatable AI option.", category: "Games", githubLink: "https://github.com/topics/tic-tac-toe" },
];
