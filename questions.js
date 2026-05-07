const questions = [
    {
        id: 1,
        question: "Suniy intellekt (AI) nima?",
        options: {
            A: "Kompyuterlar tomonidan bajariladigan har qanday hisoblash jarayoni",
            B: "Inson aqliy qobiliyatlarini taqlid qilishga qodir bo'lgan mashina yoki tizim",
            C: "Faqat robotlar uchun ishlatiladigan dasturiy ta'minot",
            D: "Internetda ma'lumotlarni qidirish uchun ishlatiladigan texnologiya"
        },
        correctAnswer: "B",
        helpText: `
Suniy intellekt (AI) atamasi odatda inson aqliy qobiliyatlarini, masalan, o'rganish, mulohaza yuritish, muammolarni hal qilish, qaror qabul qilish va hatto tilni tushunish kabi qobiliyatlarni taqlid qilishga qodir bo'lgan mashina yoki tizimlarni anglatadi.

AIning asosiy maqsadi - mashinalarga inson kabi 'aqlli' harakat qilish imkoniyatini berish. Bu atama 1956-yilda Dartmut konferentsiyasida kiritilgan va undan beri texnologiyaning turli sohalarida, jumladan mashina o'rganish, neyron tarmoqlar, tabiiy tilni qayta ishlash va boshqalarida keng qoʻllanila boshlandi.

Shuning uchun, AI faqat hisoblash jarayoni emas, balki inson aqliy qobiliyatlarini taqlid qilishga intiladigan texnologiyadir.
        `,
        media: {
            type: "image",
            src: "assets/images/ai-intro.jpg",
            alt: "Suniy intellekt tasviri"
        },
        difficulty: "easy",
        points: 3
    },
    {
        id: 2,
        question: "Mashina o'rganish (Machine Learning) nima?",
        options: {
            A: "Mashinalarga ma'lumotlarni saqlash uchun dasturiy ta'minot yozish",
            B: "Mashinalarga ma'lumotlar asosida o'rganish va bashorat qilish imkoniyatini beruvchi texnologiya",
            C: "Faqat robotlar uchun ishlatiladigan alohida dastur",
            D: "Kompyuterlar uchun o'yinlar yaratish"
        },
        correctAnswer: "B",
        helpText: `
Mashina o'rganish (Machine Learning, ML) - bu suniy intellektning bir bo'limi bo'lib, unda mashinalarga ma'lumotlar asosida o'rganish, bashorat qilish va qarorlar qabul qilish imkoniyatini berish maqsadga qoʻyilgan.

MLning asosiy tamoyili shundaki, mashina oldindan berilgan ma'lumotlar (training data) asosida namoyon bo'lgan namunalarni tanib olish va yangi ma'lumotlar uchun bashoratlar qilish qobiliyatiga ega bo'ladi. Bu jarayon odatda algoritmlar va statistik usullar yordamida amalga oshiriladi.

Masalan, spamlarni filtrlash, rasmlarni tanib olish, bozor bashoratlari va hatto avtomobil haydash kabi sohalarda ML keng qoʻllaniladi.
        `,
        media: {
            type: "image",
            src: "assets/images/machine-learning.jpg",
            alt: "Mashina o'rganish tasviri"
        },
        difficulty: "easy",
        points: 3
    },
    {
        id: 3,
        question: "Neyron tarmoqlar (Neural Networks) qanday ishlaydi?",
        options: {
            A: "Faqat raqamlarni hisoblash uchun ishlatiladi",
            B: "Inson miyasidagi neyronlarning ishlashini taqlid qiladi",
            C: "Faqat matnlarni qayta ishlash uchun ishlatiladi",
            D: "Kompyuter viruslarini topish uchun ishlatiladi"
        },
        correctAnswer: "B",
        helpText: `
Neyron tarmoqlar (Neural Networks, NN) - bu suniy intellektning eng muhim va samarali usullaridan biri bo'lib, u inson miyasidagi neyronlarning ishlashini taqlid qiladi.

Neyron tarmoqlar bir necha qatlamdan iborat:
1. **Kirish qatlami (Input Layer)** - Ma'lumotlarni qabul qiladi.
2. **Yashirin qatlamlar (Hidden Layers)** - Ma'lumotlarni qayta ishlaydi va namoyon bo'lgan namunalarni tanib oladi.
3. **Chiqish qatlami (Output Layer)** - Yakuniy natijani beradi.

Har bir neyron (yacheyka) kirish signallari, og'irliklar (weights) va faollashtirish funksiyasidan iborat. Neyron tarmoqlar o'rganish jarayonida og'irliklarni sozlaydi, shunda tarmoq to'g'ri bashoratlar qilishni o'rganadi.

Masalan, rasmlarni tanib olish, ovozlarni tanib olish va matnlarni tarjima qilish kabi vazifalar uchun neyron tarmoqlar keng qoʻllaniladi.
        `,
        media: {
            type: "image",
            src: "assets/images/neural-network.jpg",
            alt: "Neyron tarmoqlar sxemasi"
        },
        difficulty: "medium",
        points: 3
    },
    {
        id: 4,
        question: "Deep Learning nima?",
        options: {
            A: "Mashina o'rganishning eng sodda shakli",
            B: "Neyron tarmoqlarning ko'p qatlamli va murakkab shakli",
            C: "Faqat audio fayllarni qayta ishlash uchun ishlatiladi",
            D: "Kompyuter grafikasi uchun ishlatiladigan texnologiya"
        },
        correctAnswer: "B",
        helpText: `
Deep Learning (Chuqur o'rganish) - bu mashina o'rganishning bir turi bo'lib, unda neyron tarmoqlarning ko'p qatlamli (deep) strukturasi qoʻllaniladi. Bu usul odatda katta hajmdagi ma'lumotlarni qayta ishlash va murakkab namunalarni tanib olish uchun ishlatiladi.

Deep Learningning asosiy afzalliklari:
- **Avtomatik xusiyatlarni ajratib olish** (Feature Extraction): Tarmoq o'zi ma'lumotlardan eng muhim xusiyatlarni tanib oladi.
- **Yuqori aniqlik**: Ko'p qatlamli tarmoqlar murakkab vazifalarni hal qilishda yuqori natijalar beradi.
- **Masshtablanishi**: Kattaroq ma'lumotlar va resurslar bilan natijalar yaxshilanadi.

Deep Learning sohalari:
- **Kompyuter ko'rishi (Computer Vision)**: Rasmlarni tanib olish, ob'ektlarni ajratib olish.
- **Tabiiy tilni qayta ishlash (NLP)**: Matnlarni tushunish, tarjima qilish, chatbotlar.
- **Ovozni tanib olish (Speech Recognition)**: Ovozli buyruqlarni tushunish, avtomatik transkripsiya.

Masalan, Google Photos-da yuzlarni tanib olish, Tesla avtomobillaridagi avtonom haydash tizimi va Siri yoki Alexa kabi ovozli yordamchilar Deep Learning texnologiyasidan foydalanadi.
        `,
        media: {
            type: "video",
            src: "assets/video/deep-learning.mp4",
            alt: "Deep Learning haqida video"
        },
        difficulty: "medium",
        points: 3
    },
    {
        id: 5,
        question: "Suniy intellektning asosiy turlari qaysilar?",
        options: {
            A: "Faqat Mashina o'rganish va Deep Learning",
            B: "Kuchli AI, Kuchli bo'lmagan AI, Tashqi AI",
            C: "Kuchli AI va Kuchli bo'lmagan AI",
            D: "Faqat Neyron tarmoqlar va Genetik algoritmlar"
        },
        correctAnswer: "C",
        helpText: `
Suniy intellektning asosiy turlari **Kuchli AI (Strong AI)** va **Kuchli bo'lmagan AI (Weak AI)** ga bo'linadi.

1. **Kuchli AI (Strong AI) - Umumiy Suniy Intelekt (AGI - Artificial General Intelligence)**:
   - Bu turdagi AI inson kabi har qanday aqliy vazifani bajara oladi.
   - U o'zi o'rganadi, mulohaza yuritadi, yangi vazifalarni hal qiladi va hatto o'zini takomillashtira oladi.
   - Hozirgi kunda bu turdagi AI hali mavjud emas va ilmiy-fantastik asarlarda ko'proq uchraydi.
   - Misol: "The Terminator" filmlaridagi Skynet yoki "Her" filmlaridagi Samantha.

2. **Kuchli bo'lmagan AI (Weak AI) - Maxsus Suniy Intelekt (ANI - Artificial Narrow Intelligence)**:
   - Bu turdagi AI faqat biror bir maxsus vazifani bajarish uchun mo'ljallangan.
   - U inson kabi universal emasmanki, faqat oldindan belgilangan vazifalarni bajaradi.
   - Hozirgi kunda mavjud bo'lgan barcha AI tizimlari shu turga kiradi.
   - Misollar: Siri, Alexa, Google Assistant, avtomobilning avtonom haydash tizimi, spamlarni filtrlovchi dasturlar.

Shuning uchun, to'g'ri javob - **Kuchli AI va Kuchli bo'lmagan AI**.
        `,
        difficulty: "easy",
        points: 3
    },
    // 45 ta boshqa savollar (50 tagacha)
    // Ushbu savollar suniy intellektning turli sohalarini qamrab oladi:
    // - Mashina o'rganish usullari (Supervised, Unsupervised, Reinforcement Learning)
    // - NLP (Tabiiy tilni qayta ishlash)
    // - Kompyuter ko'rishi (Computer Vision)
    // - Robototexnika va avtonom tizimlar
    // - AI etikasi va xavfsizligi
    // - AIning ijtimoiy va iqtisodiy ta'siri
    // - AIning kelajagi va rivojlanishi
    // - Deep Learning, GANs, Transformers va boshqa zamonaviy texnologiyalar
];