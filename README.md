# السباق المعرفي - Knowledge Race Game 🧠🏆

<div align="center">

![Knowledge Race Game](https://img.shields.io/badge/Game-Knowledge%20Race-brightgreen)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-Latest-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC)

**لعبة تفاعلية للسباق المعرفي - تحدَّ الروبوت الذكي في 11 مجالاً معرفياً مختلفاً!**

*An interactive knowledge racing game - Challenge the smart bot across 11 different knowledge domains!*

</div>

## 🎮 نظرة عامة | Overview

السباق المعرفي هي لعبة تفاعلية تهدف إلى اختبار المعرفة في مجالات متنوعة. يتنافس اللاعب مع روبوت ذكي عبر 11 منطقة معرفية مختلفة، حيث كل منطقة تحتوي على أسئلة متخصصة.

Knowledge Race is an interactive game designed to test knowledge across diverse fields. Players compete against a smart bot through 11 different knowledge zones, each containing specialized questions.

## ✨ المميزات | Features

### 🎯 المميزات الأساسية | Core Features
- **11 منطقة معرفية** | 11 Knowledge Zones
  - 🧪 العلوم | Science
  - 📚 التاريخ | History  
  - ⚽ الرياضة | Sports
  - 🎨 الفنون | Arts
  - 🧩 الألغاز | Puzzles
  - 📖 المعرفة العامة | General Knowledge
  - 🌍 الجغرافيا | Geography
  - 🕌 الدين | Religion
  - 📝 اللغة | Language
  - 💻 التكنولوجيا | Technology
  - 🧠 اختبار الذكاء | IQ Test

### 🎮 مميزات اللعبة | Game Features
- **خريطة تفاعلية** - Interactive game map with beautiful animations
- **نظام التقدم** - Progressive unlocking system
- **منافسة ضد الروبوت** - AI bot competition
- **نظام النقاط** - Comprehensive scoring system
- **إحصائيات اللاعب** - Player statistics tracking
- **مشاركة النتائج** - Social sharing functionality
- **دعم RTL** - Full Arabic RTL support
- **تصميم متجاوب** - Responsive mobile-first design

### 🎨 المميزات التقنية | Technical Features
- **تصميم متجاوب** - Mobile-responsive design
- **رسوم متحركة سلسة** - Smooth animations
- **واجهة مستخدم حديثة** - Modern UI/UX
- **نظام ألوان ديناميكي** - Dynamic color system
- **دعم الوضع المظلم** - Dark mode support

## 🚀 البدء السريع | Quick Start

### المتطلبات | Prerequisites
```bash
Node.js >= 18.0.0
npm >= 8.0.0
```

### التثبيت | Installation
```bash
# استنساخ المشروع | Clone the repository
git clone <your-repo-url>
cd knowledge-race-game

# تثبيت التبعيات | Install dependencies
npm install

# تشغيل الخادم التطويري | Start development server
npm run dev

# بناء للإنتاج | Build for production
npm run build
```

## 🛠️ التقنيات المستخدمة | Tech Stack

### Frontend Framework
- **React 18.3.1** - Component-based UI framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern component library
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library

### State Management & Routing
- **React Router DOM** - Client-side routing
- **TanStack Query** - Server state management
- **Custom Hooks** - Local state management

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📁 هيكل المشروع | Project Structure

```
src/
├── components/           # مكونات React | React components
│   ├── ui/              # مكونات واجهة المستخدم | UI components (shadcn)
│   ├── GameMap.tsx      # خريطة اللعبة | Interactive game map
│   ├── KnowledgeRaceGame.tsx  # المكون الرئيسي للعبة | Main game component
│   ├── QuestionModal.tsx # نافذة الأسئلة | Question modal
│   ├── GameOverScreen.tsx # شاشة نهاية اللعبة | Game over screen
│   ├── ProgressBar.tsx  # شريط التقدم | Progress bar
│   └── ShareButton.tsx  # زر المشاركة | Share button
├── data/                # بيانات اللعبة | Game data
│   ├── questions.ts     # قاعدة بيانات الأسئلة | Questions database
│   └── zones.ts         # معلومات المناطق | Zone configurations
├── hooks/               # خطافات مخصصة | Custom hooks
│   ├── useGameState.ts  # حالة اللعبة | Game state management
│   ├── useSound.ts      # إدارة الصوت | Sound management
│   └── use-toast.ts     # نظام الإشعارات | Toast notifications
├── types/               # تعريفات الأنواع | Type definitions
│   └── game.ts          # أنواع اللعبة | Game types
├── pages/               # صفحات التطبيق | Application pages
│   ├── Index.tsx        # الصفحة الرئيسية | Main page
│   └── NotFound.tsx     # صفحة 404 | 404 page
└── lib/                 # مكتبات مساعدة | Utility libraries
    └── utils.ts         # دوال مساعدة | Helper functions
```

## 🎲 كيفية اللعب | How to Play

### 📋 قواعد اللعبة | Game Rules

1. **ابدأ من منطقة العلوم** | Start from the Science zone
2. **أجب على 3 أسئلة في كل منطقة** | Answer 3 questions per zone
3. **فز بالمنطقة للانتقال للتالية** | Win the zone to unlock the next
4. **تنافس مع الروبوت** | Race against the AI bot
5. **اكمل جميع المناطق للفوز** | Complete all zones to win

### 🏆 نظام النقاط | Scoring System
- **إجابة صحيحة**: +10 نقاط | Correct answer: +10 points
- **سرعة الإجابة**: نقاط إضافية | Answer speed: Bonus points
- **إكمال المنطقة**: +50 نقطة | Zone completion: +50 points

## 🎨 التخصيص | Customization

### إضافة أسئلة جديدة | Adding New Questions
```typescript
// في ملف src/data/questions.ts | In src/data/questions.ts
export const questions: Question[] = [
  {
    id: 'unique-id',
    text: 'سؤالك هنا | Your question here',
    options: ['خيار 1 | Option 1', 'خيار 2 | Option 2', '...'],
    correctAnswer: 0, // فهرس الإجابة الصحيحة | Correct answer index
    category: 'science' // فئة السؤال | Question category
  }
];
```

### إضافة منطقة جديدة | Adding New Zone
```typescript
// في ملف src/data/zones.ts | In src/data/zones.ts
// في ملف src/types/game.ts | In src/types/game.ts - أضف النوع الجديد | Add new type
export type GameZone = 'science' | 'history' | 'your-new-zone';
```

### تخصيص التصميم | Design Customization
```css
/* في ملف src/index.css | In src/index.css */
:root {
  --primary: [قيم HSL للون الأساسي | HSL values for primary color];
  --secondary: [قيم HSL للون الثانوي | HSL values for secondary color];
  /* المزيد من المتغيرات | More variables... */
}
```

## 📱 دعم الأجهزة | Device Support

- **💻 Desktop**: Full experience with hover effects
- **📱 Mobile**: Optimized touch interface  
- **📺 Tablet**: Responsive layout adaptation
- **🌐 Browsers**: Chrome, Firefox, Safari, Edge

## 🤝 المساهمة | Contributing

نرحب بمساهماتكم! | We welcome contributions!

### خطوات المساهمة | Contribution Steps
1. **Fork المشروع** | Fork the project
2. **إنشاء فرع للميزة** | Create feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit التغييرات** | Commit changes (`git commit -m 'Add AmazingFeature'`)
4. **Push للفرع** | Push to branch (`git push origin feature/AmazingFeature`)
5. **إنشاء Pull Request** | Create Pull Request

### إرشادات المساهمة | Contribution Guidelines
- اتبع أسلوب الكود الحالي | Follow existing code style
- أضف اختبارات للميزات الجديدة | Add tests for new features
- حدث الوثائق عند الحاجة | Update documentation when needed
- استخدم رسائل commit واضحة | Use clear commit messages

## 📄 الترخيص | License

هذا المشروع مرخص تحت رخصة MIT - راجع ملف [LICENSE](LICENSE) للتفاصيل.

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 شكر وتقدير | Acknowledgments

- **shadcn/ui** - For the beautiful component library
- **Tailwind CSS** - For the utility-first CSS framework
- **React Team** - For the amazing framework
- **Radix UI** - For accessible component primitives
- **Lucide** - For the beautiful icons

## 📞 التواصل | Contact

- **المشروع**: [Project URL]
- **المطور**: [Your Name]
- **البريد الإلكتروني**: [Your Email]

---

<div align="center">

**مع تحيات فريق السباق المعرفي** ❤️

*Made with ❤️ by Knowledge Race Team*

</div>