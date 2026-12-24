export const profile = {
  name: 'Nihal A',
  role: 'Software Engineer',
  location: 'Dubai, United Arab Emirates',
  email: 'nihalonline24@gmail.com',
  github: 'https://github.com/nihal459',
  linkedin: 'https://www.linkedin.com/in/nihal-a-btech',
  instagram: 'https://www.instagram.com/being_nihal_',
  resume: 'Nihal_Resume_2025.pdf',
  bio: [
    "I'm a Software Engineer with 4+ years of experience designing, developing and deploying software across enterprise systems, manufacturing, e-commerce and AI/ML applications.",
    'My core expertise is in Python, Django, Django REST Framework, React and PostgreSQL. At Binghalib Group in Dubai, I work on enterprise ERP systems, developing and maintaining modules, optimizing database queries, building REST APIs and improving internal business workflows. I take ownership of solutions from understanding requirements through development, testing and production deployment.',
    'Previously, I worked on diverse software projects, including e-commerce platforms, inventory management, billing systems, PDF quotation tools and client-facing web applications. I also contributed to a defence-related sonar classification project using C and C++ at Bharat Electronics Limited.',
    'Beyond development, I enjoy understanding how businesses operate, identifying process inefficiencies and translating those challenges into practical technology solutions.',
    "I'm currently expanding my expertise in AI engineering, intelligent automation, cloud infrastructure and enterprise system architecture, with a focus on building solutions that create measurable business impact.",
  ],
  stats: [
    { value: 4, suffix: '+', label: 'Years building software' },
    { value: 40, suffix: '+', label: 'Projects delivered' },
    { value: 50, suffix: '+', label: 'Students mentored' },
  ],
};

export const skills = {
  Programming: ['Python', 'JavaScript', 'C', 'C++', 'SQL'],
  'Backend Engineering': ['Django', 'Django REST Framework', 'Flask', 'REST API Design'],
  'Frontend Engineering': ['React', 'Vite', 'Bootstrap', 'AJAX', 'HTML', 'CSS'],
  Databases: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Neon (serverless Postgres)'],
  'Database Engineering': ['Query Optimization', 'Indexing', 'Joins', 'Aggregation'],
  Testing: ['pytest', 'Django Test Framework'],
  'Cloud & DevOps': ['Docker', 'AWS EC2', 'S3', 'Nginx', 'Gunicorn', 'Linux', 'Vercel', 'Cloudflare', 'Cloudinary', 'PythonAnywhere'],
  'AI & Machine Learning': ['TensorFlow', 'scikit-learn', 'OpenCV'],
  'Generative AI': ['OpenAI API', 'Groq', 'AI Application Integration'],
  Other: ['WordPress', 'Tkinter', 'Git', 'Bitbucket'],
};

export const services = [
  { icon: '◐', title: 'Front End', text: 'Responsive, accessible interfaces with React, Vite, JavaScript and Bootstrap.' },
  { icon: '⚙', title: 'Back End', text: 'REST APIs and ERP modules in Django and Django REST Framework, with tuned SQL on PostgreSQL or MySQL and pytest coverage.' },
  { icon: '☁', title: 'Deployment & DevOps', text: 'Docker, Nginx and Gunicorn on Linux servers, plus AWS (EC2, S3), Vercel and WordPress hosting.' },
  { icon: '✦', title: 'Consultancy', text: 'Turning business requirements into a clear technical roadmap.' },
];

export const experience = [
  { org: 'Binghalib Group of Companies', role: 'Software Developer', when: 'Apr 2025 – Present', where: 'Dubai, UAE', text: 'Build and maintain company-wide ERP modules and REST APIs with Django, Django REST Framework and PostgreSQL, plus the internal dashboards for CRM, sales and inventory. Write and optimize reporting SQL (joins, aggregation, indexing), test with pytest, and ship through staging to production in Docker behind Nginx and Gunicorn. Rebuild legacy modules within a large existing codebase.' },
  { org: 'Bharat Electronics Limited (BEL)', role: 'Project Engineer', when: 'Sep 2024 – Mar 2025', where: 'Kochi, India', text: 'Developed the classifier module for an Indian Navy submarine project, classifying targets from real-time sonar data. Designed the algorithms in C and C++ for large volumes of streaming data, and worked with the networking and hardware teams on integration and performance.' },
  { org: 'ByteBoot', role: 'Software Developer', when: 'Jan 2024 – Aug 2024', where: 'Kochi, India', text: 'Guided 50+ students through 35+ ML and AI projects built in Django and Flask. Trained models with TensorFlow and scikit-learn, built OpenCV vision features and AI apps on open-source models, OpenAI and Groq (chatbots, a resume builder, a PDF reader), and built an e-commerce platform (DRF + React) and an ERP system. Deployed on AWS and Vercel.' },
  { org: 'Zion', role: 'Software Developer', when: 'Nov 2022 – Dec 2023', where: 'Kochi, India', text: 'Delivered an e-commerce platform, a token management system, an inventory and PDF quotation app, and many websites. Worked with clients from requirements through deployment, hosting and maintenance, owning both front end and back end and seeing each project through to production.' },
  { org: 'Kidadl', role: 'SEO Executive', when: 'Apr 2022 – Oct 2022', where: 'Remote, UK', text: 'Created and optimized content briefs to improve organic search rankings using Google Analytics, Search Console and Ahrefs.' },
  { org: 'IES College of Engineering (KTU)', role: 'BTech, Computer Science & Engineering', when: '2018 – 2022', where: 'Thrissur, India', text: 'Bachelor of Technology in Computer Science & Engineering under APJ Abdul Kalam Technological University (KTU).' },
  { org: 'Courses alongside school and college', role: 'Certifications', when: '2016 – 2022', list: ['Full Stack Web Development · Safe Technologies · 2022', 'SEO · 2021', 'React · Shape AI · 2020', 'C / C++ · NIIT · 2016 – 2017'] },
];

// img = filename in src/assets/work
export const work = [
  { title: 'United Smiles Family Dentistry', img: 'unitedsmiles.png', tags: ['React', 'Vite', 'Three.js', 'Framer Motion'], link: 'https://unitedsmiledentalclinic.com/', text: 'Modern static website for a family dental clinic in Kochi, with an interactive 3D tooth, a live Instagram feed, automatic Google reviews and online appointment requests.' },
  { title: 'VBG Intech Website', img: 'vbg.png', tags: ['React', 'Vite', 'React Three Fiber', 'Three.js'], link: 'https://nihal459.github.io/vbg_sample_website/', ongoing: true, text: 'Website for a control-valve manufacturer in Dubai, UAE, with interactive 3D globe, control and butterfly valves that visitors can rotate, take apart and explore.' },
  { title: 'Terrarium E-Commerce Store', img: 'terrarium.png', tags: ['Next.js', 'React', 'Tailwind', 'Three.js'], link: 'https://nihal459.github.io/terrarium/', ongoing: true, text: 'Online store design for a terrarium seller, with a 360° 3D terrarium you can turn and zoom, a scroll-told brand story and a shop with search, filters and quick view.' },
  { title: 'Holy Family Convent School', img: 'holyfamily.png', tags: ['Django', 'PostgreSQL', 'Cloudinary', 'Vercel'], link: 'https://www.holyfamilyconventschoolnagriparole.in/', text: 'Dynamic website for a school in Jammu & Kashmir. Staff manage ads, the gallery, announcements and job postings, and read contact enquiries, from their own admin panel.' },
  { title: 'Miraaz Ladies Dress Shop', img: 'miraaz.png', tags: ['HTML', 'CSS', 'JavaScript', 'Canvas'], link: 'https://nihal459.github.io/miraaz/', ongoing: true, text: 'Storefront design for a women\'s fashion boutique, where full-screen sections stack over each other as you scroll, over a background of falling petals.' },
  { title: 'Nechupadam Token System', img: 'nechupadamtoken.png', tags: ['Django', 'AJAX', 'SQLite'], private: true, text: 'Real-time patient queue for a dental clinic in Kochi. Admins issue tokens and manage seats, a TV view shows the live queue to doctors, and patient history exports to Excel.' },
  { title: 'Beta POS & Inventory', img: 'pos1.png', tags: ['Django', 'Django REST', 'AWS'], link: 'https://www.youtube.com/watch?v=DolW58L7NIQ', linkLabel: 'Watch demo', text: 'Point of sale and inventory software for web, Android and iOS. Works offline and runs on MySQL, PostgreSQL or SQLite. Covers billing, expenses, orders, backups and custom sales reports.' },
  { title: 'Neo Tokyo E-Commerce', img: 'neo1.png', tags: ['Django REST', 'React'], ongoing: true, private: true, text: 'An advanced e-commerce platform with a Django REST API and a React storefront.' },
  { title: 'Tea Tree Resort, Munnar', img: 'tea.png', tags: ['Bootstrap', 'jQuery'], link: 'https://teatreemunnar.com/', text: 'Responsive resort website with room listings, a gallery, nearby attractions and an integrated map.' },
  { title: 'Grid Fokuz Product & PDF Manager', img: '1.png', tags: ['Django', 'MySQL', 'PDF'], private: true, text: 'Manages products, vendors and staff, builds product combos for corporate gifting, and generates branded PDF catalogues.' },
];

// img = filename in src/assets/college. cat drives the filter chips.
export const college = [
  { title: 'Expense Tracker: iPhone Shortcuts + Google Sheets + React', img: 'expense-tracker.png', stack: 'React', cat: 'Web', link: 'https://nihal459.github.io/Expense_tracker/', text: 'Log an expense from your iPhone in seconds; Google Sheets stores it and serves it as an API to a React dashboard of your monthly spending.' },
  { title: 'Blind Helper', img: 'young-woman-illuminated-night-texting-phone-generated-by-ai.jpg', stack: 'Flask', cat: 'ML', text: 'Webcam assistant for visually impaired users. Detects objects with MobileNet SSD, reads text with Tesseract OCR and speaks the results aloud.' },
  { title: 'Traffic Simulator', img: 'automatic-recognition-software-analyzing-city-elements.jpg', stack: 'Flask', cat: 'ML', text: 'Counts vehicles in up to four lanes with YOLOv4 and sets animated signal timings from the counts.' },
  { title: 'Online Voting System', img: 'vote-election-document-filling-concept.jpg', stack: 'Django', cat: 'Web', text: 'Voting platform with four roles (Election Commission, voters, parties, staff), AES encryption, multi-factor login and live results.' },
  { title: 'Charity Donation with Cryptocurrency', img: 'cryptocurrency-main.jpg', stack: 'Flask', cat: 'Blockchain', text: 'Blockchain-based donations. Users buy a demo coin and donate it to causes that admins have approved.' },
  { title: 'AI Chatbot', img: 'opened-ai-chat-laptop.jpg', stack: 'Django', cat: 'AI', text: 'ChatGPT-style assistant built on the OpenAI API, with voice input and saved chat history.' },
  { title: 'AI Therapist', img: '584.jpg', stack: 'Django', cat: 'AI', text: 'AI support chatbot plus booking and payments for real therapists.' },
  { title: 'AI Service Hub', img: 'person-laptop-using-artificial-intelligence-generate-image-min.jpg', stack: 'Django', cat: 'AI', text: 'Marketplace for electronics repair with an AI chatbot, service centre bookings and payments.' },
  { title: 'Theft Intrusion Camera', img: 'close-up-woman-checking-security-camera.jpg', stack: 'Tkinter', cat: 'ML', text: 'Detects objects, weapons, masks and unusual movement, records footage and sends email alerts.' },
  { title: 'Helmet & Number Plate Detection', img: 'portrait-male-security-guard-with-uniform-min.jpg', stack: 'Tkinter', cat: 'ML', text: 'Finds riders without helmets and reads number plates from images and video.' },
  { title: 'Vitamin Deficiency Detection', img: 'close-up-portrait-young-woman-s-hands-holding-test-tube-with-yellow-liquid.jpg', stack: 'Flask', cat: 'ML', text: 'AlexNet-based deep neural network that flags vitamin deficiencies from photos of the eyes, skin or tongue.' },
  { title: 'Multiple Disease Prediction', img: 'person-using-ar-technology-perform-their-occupation.jpg', stack: 'Django', cat: 'ML', text: 'Predicts disease from symptoms, runs separate checks for breast cancer, diabetes, kidney, liver and heart conditions, and books appointments.' },
  { title: 'Emotion Detection', img: 'facial-recognition-collage-concept.jpg', stack: 'Flask', cat: 'ML', text: 'Measures student engagement with Haar cascade face detection and a Keras emotion model.' },
  { title: 'Fake Job Posting Prediction', img: 'laptop-with-fake-news-magnifying-glass.jpg', stack: 'Django', cat: 'ML', text: 'Naive Bayes and decision tree models flag fraudulent job listings for an admin to review.' },
  { title: 'Attendance Marking Camera', img: 'cctv.jpg', stack: 'Flask', cat: 'ML', text: 'Marks attendance by face recognition, records it in Excel and emails reports to parents.' },
  { title: 'Fruit & Vegetable Detection', img: 'top-view-fruits-vegetables-frame.jpg', stack: 'Flask', cat: 'ML', text: 'Recognizes produce from a live webcam with a custom deep learning model and announces it aloud.' },
  { title: 'Stock Market Prediction', img: 'revenue-operations-concept-min.jpg', stack: 'Streamlit', cat: 'Data Science', text: 'Forecasts stock prices 3, 5 or 7 years ahead and shows the results as tables and charts.' },
  { title: 'Maternity Management', img: 'woman-writing-holding-baby.jpg', stack: 'Django', cat: 'ML', text: 'Pregnancy care platform for admins, doctors, home nurses and mothers, with BMI and nutrition tracking and appointment booking.' },
  { title: 'Secure Communication Suite', img: 'hacker-cracking-binary-code-data-security.jpg', stack: 'Django', cat: 'Security', text: 'Encrypts text and PDFs with a DNA-based algorithm and hides messages inside images (steganography).' },
  { title: 'Cryptography Playground', img: 'standard-quality-control-concept-m.jpg', stack: 'Django', cat: 'Security', text: 'Teaches cryptography through articles from contributors and hands-on encryption tools.' },
  { title: 'Encryption & Decryption', img: '20550.jpg', stack: 'Tkinter', cat: 'Security', text: 'Desktop app that encrypts and decrypts text behind a password.' },
  { title: 'Metadata Extraction', img: '2895860.jpg', stack: 'Tkinter', cat: 'Security', text: 'Extracts metadata from image, video, PDF and audio files.' },
  { title: 'Nexus: Slack Clone', img: 'connection-removebg-preview.png', stack: 'Django', cat: 'Mobile', text: 'Team chat app with workspaces, direct and group messages, media sharing, and an Android app built on WebView.' },
  { title: 'Fitness App', img: '20944731.jpg', stack: 'Django', cat: 'Mobile', text: 'Android app that connects athletes with verified coaches, with nutrition lookup, booking, payments and chat.' },
  { title: 'Mess App', img: 'top-view-meals-tasty-yummy-different-pastries-dishes-brown-surface.jpg', stack: 'Django', cat: 'Mobile', text: 'Manages meal subscriptions, automated billing, online payments, delivery schedules and staff.' },
  { title: 'Bus Pass Application', img: 'couple-traveling-with-vaccination-passports-min.jpg', stack: 'Django', cat: 'Web', text: 'Monthly and quarterly bus pass booking for passengers, bus agencies and admins.' },
  { title: 'University Book Store', img: 'teenagers-studying-stairs-library-min.jpg', stack: 'Django', cat: 'Web', text: 'Books, notes and past exam papers for students, managed by staff and admins.' },
  { title: 'Food & Waste Management', img: 'arrangement-compost-made-rotten-food-min.jpg', stack: 'Django', cat: 'Web', text: 'Collects food waste for biogas and redistributes surplus food to charities.' },
  { title: 'Recycle App', img: 'recycle-eco-environment-icon-concept-min.jpg', stack: 'Django', cat: 'Web', text: 'Schedules paper and plastic pickups and pays users for what they recycle.' },
  { title: 'E-Farm', img: 'Happy_female_farmer_working_with_smart_farm.jpg', stack: 'Django', cat: 'Web', text: 'Connects farmers, shops and admins, with product charts, business requests and a doctor directory.' },
  { title: 'eRental: Gadget Rentals', img: '19018.jpg', stack: 'Django', cat: 'Web', text: 'Rent electronics from local shops, with a cart, bookings and payments.' },
  { title: 'Multiplayer Game', img: '3829081.jpg', stack: 'Pygame', cat: 'Desktop', text: 'Two-player rock-paper-scissors played over the network with sockets.' },
];
