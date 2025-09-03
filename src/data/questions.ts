import { Question } from '@/types/game';

export const questionsDatabase: Question[] = [
  // العلوم
  {
    id: 'sci_1',
    text: 'ما هو أصغر جزء في المادة؟',
    options: ['الذرة', 'الجزيء', 'البروتون', 'الإلكترون'],
    correctAnswer: 0,
    category: 'science'
  },
  {
    id: 'sci_2',
    text: 'كم عدد أقمار كوكب المريخ؟',
    options: ['1', '2', '3', '4'],
    correctAnswer: 1,
    category: 'science'
  },
  {
    id: 'sci_3',
    text: 'ما هو الغاز الأكثر وفرة في الغلاف الجوي؟',
    options: ['الأكسجين', 'ثاني أكسيد الكربون', 'النيتروجين', 'الهيدروجين'],
    correctAnswer: 2,
    category: 'science'
  },

  // التاريخ
  {
    id: 'hist_1',
    text: 'في أي عام تم فتح القسطنطينية؟',
    options: ['1451', '1453', '1455', '1457'],
    correctAnswer: 1,
    category: 'history'
  },
  {
    id: 'hist_2',
    text: 'من هو مؤسس الدولة الأموية؟',
    options: ['عبد الملك بن مروان', 'معاوية بن أبي سفيان', 'مروان بن الحكم', 'يزيد بن معاوية'],
    correctAnswer: 1,
    category: 'history'
  },
  {
    id: 'hist_3',
    text: 'أين وقعت معركة اليرموك؟',
    options: ['العراق', 'فلسطين', 'الأردن', 'سوريا'],
    correctAnswer: 2,
    category: 'history'
  },

  // الرياضة
  {
    id: 'sport_1',
    text: 'كم عدد لاعبي فريق كرة القدم في الملعب؟',
    options: ['10', '11', '12', '9'],
    correctAnswer: 1,
    category: 'sports'
  },
  {
    id: 'sport_2',
    text: 'في أي عام أقيمت أول بطولة كأس العالم؟',
    options: ['1928', '1930', '1932', '1934'],
    correctAnswer: 1,
    category: 'sports'
  },
  {
    id: 'sport_3',
    text: 'ما هو طول ملعب كرة السلة القانوني؟',
    options: ['26 متر', '28 متر', '30 متر', '32 متر'],
    correctAnswer: 1,
    category: 'sports'
  },

  // الفنون
  {
    id: 'art_1',
    text: 'من رسم لوحة الموناليزا؟',
    options: ['مايكل أنجلو', 'ليوناردو دافنشي', 'رافائيل', 'دوناتيلو'],
    correctAnswer: 1,
    category: 'arts'
  },
  {
    id: 'art_2',
    text: 'ما هي آلة العود؟',
    options: ['آلة إيقاع', 'آلة وترية', 'آلة نفخ', 'آلة نحاس'],
    correctAnswer: 1,
    category: 'arts'
  },
  {
    id: 'art_3',
    text: 'من هو مؤلف رواية "الأسود يليق بك"؟',
    options: ['نجيب محفوظ', 'أحلام مستغانمي', 'غادة السمان', 'الطيب صالح'],
    correctAnswer: 1,
    category: 'arts'
  },

  // الألغاز
  {
    id: 'puzzle_1',
    text: 'ما الشيء الذي يمشي بلا أرجل ويبكي بلا عيون؟',
    options: ['الرياح', 'السحاب', 'المطر', 'الشمس'],
    correctAnswer: 2,
    category: 'puzzles'
  },
  {
    id: 'puzzle_2',
    text: 'أنا أول وآخر، موجود في البداية والنهاية، فمن أنا؟',
    options: ['النهار', 'الليل', 'حرف الألف', 'حرف الياء'],
    correctAnswer: 2,
    category: 'puzzles'
  },
  {
    id: 'puzzle_3',
    text: 'ما هو الشيء الذي كلما زاد نقص؟',
    options: ['العمر', 'المال', 'الحفرة', 'الوقت'],
    correctAnswer: 2,
    category: 'puzzles'
  },

  // معلومات عامة
  {
    id: 'gen_1',
    text: 'ما هي عاصمة أستراليا؟',
    options: ['سيدني', 'ملبورن', 'كانبرا', 'بريسبان'],
    correctAnswer: 2,
    category: 'general'
  },
  {
    id: 'gen_2',
    text: 'كم عدد عظام جسم الإنسان البالغ؟',
    options: ['204', '206', '208', '210'],
    correctAnswer: 1,
    category: 'general'
  },
  {
    id: 'gen_3',
    text: 'ما هو أطول نهر في العالم؟',
    options: ['النيل', 'الأمازون', 'يانغتسي', 'المسيسيبي'],
    correctAnswer: 0,
    category: 'general'
  },

  // الجغرافيا
  {
    id: 'geo_1',
    text: 'ما هي أكبر قارة في العالم؟',
    options: ['أفريقيا', 'آسيا', 'أوروبا', 'أمريكا الشمالية'],
    correctAnswer: 1,
    category: 'geography'
  },
  {
    id: 'geo_2',
    text: 'أي المحيطات هو الأكبر؟',
    options: ['الأطلسي', 'الهندي', 'الهادئ', 'المتجمد الشمالي'],
    correctAnswer: 2,
    category: 'geography'
  },
  {
    id: 'geo_3',
    text: 'ما هي عاصمة البرازيل؟',
    options: ['ريو دي جانيرو', 'ساو باولو', 'برازيليا', 'سلفادور'],
    correctAnswer: 2,
    category: 'geography'
  },

  // الدين
  {
    id: 'rel_1',
    text: 'كم عدد أركان الإسلام؟',
    options: ['4', '5', '6', '7'],
    correctAnswer: 1,
    category: 'religion'
  },
  {
    id: 'rel_2',
    text: 'في أي شهر فرض الصيام؟',
    options: ['شعبان', 'رمضان', 'شوال', 'ذو القعدة'],
    correctAnswer: 1,
    category: 'religion'
  },
  {
    id: 'rel_3',
    text: 'كم عدد سور القرآن الكريم؟',
    options: ['112', '114', '116', '118'],
    correctAnswer: 1,
    category: 'religion'
  },

  // اللغة العربية
  {
    id: 'lang_1',
    text: 'ما هو جمع كلمة "امرأة"؟',
    options: ['نساء', 'نسوة', 'كلاهما صحيح', 'امرءات'],
    correctAnswer: 2,
    category: 'language'
  },
  {
    id: 'lang_2',
    text: 'ما هو مؤنث "ثعلب"؟',
    options: ['ثعلبة', 'ثعلبان', 'ثعالة', 'ثعلوب'],
    correctAnswer: 0,
    category: 'language'
  },
  {
    id: 'lang_3',
    text: 'أي من هذه الكلمات ممنوع من الصرف؟',
    options: ['محمد', 'أحمد', 'عثمان', 'جميعها'],
    correctAnswer: 3,
    category: 'language'
  },

  // التكنولوجيا
  {
    id: 'tech_1',
    text: 'ما معنى "HTML"؟',
    options: ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink Text Management Language'],
    correctAnswer: 0,
    category: 'technology'
  },
  {
    id: 'tech_2',
    text: 'من هو مؤسس شركة مايكروسوفت؟',
    options: ['ستيف جوبز', 'بيل غيتس', 'مارك زوكربيرغ', 'إيلون ماسك'],
    correctAnswer: 1,
    category: 'technology'
  },
  {
    id: 'tech_3',
    text: 'ما هو "الذكاء الاصطناعي"؟',
    options: ['برنامج حاسوب', 'محاكاة الذكاء البشري في الآلات', 'نوع من الروبوتات', 'لغة برمجة'],
    correctAnswer: 1,
    category: 'technology'
  },

  // اختبار الذكاء
  {
    id: 'iq_1',
    text: 'ما العدد التالي في السلسلة: 2, 6, 12, 20, 30, ؟',
    options: ['40', '42', '44', '38'],
    correctAnswer: 1,
    category: 'iq'
  },
  {
    id: 'iq_2',
    text: 'إذا كان A = 1، B = 2، C = 3... فما قيمة كلمة "CAT"؟',
    options: ['24', '23', '25', '22'],
    correctAnswer: 0,
    category: 'iq'
  },
  {
    id: 'iq_3',
    text: 'أي من الأشكال التالية لا ينتمي للمجموعة: مثلث، مربع، دائرة، مكعب؟',
    options: ['مثلث', 'مربع', 'دائرة', 'مكعب'],
    correctAnswer: 3,
    category: 'iq'
  },
  {
    id: 'iq_4',
    text: 'إذا استغرقت 5 آلات 5 دقائق لصنع 5 قطع، كم تستغرق 100 آلة لصنع 100 قطعة؟',
    options: ['5 دقائق', '10 دقائق', '20 دقيقة', '100 دقيقة'],
    correctAnswer: 0,
    category: 'iq'
  }
];

export const getRandomQuestionByCategory = (category: string): Question | null => {
  const categoryQuestions = questionsDatabase.filter(q => q.category === category);
  if (categoryQuestions.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * categoryQuestions.length);
  return categoryQuestions[randomIndex];
};

export const getZoneQuestions = (category: string, count: number = 3): Question[] => {
  const categoryQuestions = questionsDatabase.filter(q => q.category === category);
  const shuffled = [...categoryQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};