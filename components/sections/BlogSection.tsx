"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Locale } from "@/types";
import Container from "@/components/ui/Container";
import SectionWrapper from "@/components/ui/SectionWrapper";
import {
  FiSearch, FiX, FiClock, FiTag, FiArrowLeft, FiArrowRight,
  FiTrendingUp, FiBookOpen, FiZap, FiChevronRight
} from "react-icons/fi";

// ─── Types ───────────────────────────────────────────────────────────────────
interface BlogPost {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  bodyAr: string;
  bodyEn: string;
  category: string;
  tags: string[];
  readTime: number;
  metaTitleAr: string;
  metaTitleEn: string;
  metaDescAr: string;
  metaDescEn: string;
  relatedIds: string[];
  featured?: boolean;
}

// ─── Blog Data ────────────────────────────────────────────────────────────────
const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "why-full-stack-developer",
    titleAr: "لماذا تحتاج مطور Full Stack لبناء موقعك الإلكتروني؟",
    titleEn: "Why You Need a Full Stack Developer to Build Your Website",
    excerptAr: "في سوق رقمي تنافسي، اختيار الشخص الصح لبناء موقعك يحدد الفرق بين النجاح والفشل. اكتشف لماذا مطور Full Stack هو الخيار الأذكى.",
    excerptEn: "In a competitive digital market, choosing the right person to build your website is the difference between success and failure. Discover why a Full Stack Developer is the smartest choice.",
    bodyAr: `في عالم الأعمال الرقمية اليوم، لم يعد امتلاك موقع إلكتروني خيارًا، بل أصبح ضرورة حقيقية لأي نشاط تجاري يسعى للنمو والوصول إلى جمهور أوسع. لكن السؤال الأهم: من الشخص المناسب لبناء هذا الموقع؟

**ما هو مطور Full Stack؟**

مطور Full Stack هو المحترف القادر على بناء موقعك من الألف إلى الياء — من الواجهة التي يراها المستخدم، إلى الأنظمة المعقدة التي تعمل خلف الكواليس. هذا يعني أنك تتعامل مع عقل واحد يفهم الصورة الكاملة، بدلًا من توزيع العمل على فريق متعدد.

**مزايا العمل مع مطور Full Stack:**

- **التكامل الكامل:** شخص واحد يبني ويربط كل أجزاء المشروع، مما يضمن انسجام الأداء وتجربة المستخدم
- **سرعة التسليم:** لا انتظار بين الفريق، القرارات تُتخذ بسرعة والتنفيذ يسير بلا عوائق
- **توفير التكاليف:** بدلًا من توظيف مطور frontend + backend + مصمم قاعدة بيانات، شخص واحد يتولى كل شيء
- **رؤية شاملة:** يفهم المشروع ككل ويتخذ قرارات تقنية مبنية على السياق الكامل

**متى تختار مطور Full Stack؟**

إذا كنت تبني موقعًا من الصفر، متجرًا إلكترونيًا، أو منصة تحتاج إلى واجهة مستخدم متصلة بقاعدة بيانات ونظام خلفي — مطور Full Stack هو الخيار الأمثل.

باختصار، اختيار مطور Full Stack هو استثمار ذكي لأي مشروع يريد الانطلاق بثبات في السوق الرقمي.`,
    bodyEn: `In today's digital business world, having a website is no longer optional — it's a real necessity for any business seeking growth. But the most important question: who is the right person to build it?

**What is a Full Stack Developer?**

A Full Stack Developer is a professional capable of building your website from A to Z — from the interface users see to the complex systems working behind the scenes. This means dealing with one mind that understands the complete picture.

**Advantages of working with a Full Stack Developer:**

- **Full integration:** One person builds and connects all parts of the project
- **Faster delivery:** No waiting between teams, decisions are made quickly
- **Cost efficiency:** Instead of hiring frontend + backend + database developers separately
- **Holistic vision:** Understands the project as a whole and makes informed technical decisions

In short, choosing a Full Stack Developer is a smart investment for any project that wants to launch steadily in the digital market.`,
    category: "web-dev",
    tags: ["Full Stack", "تطوير الويب", "مطور ويب", "برمجة"],
    readTime: 4,
    metaTitleAr: "لماذا تحتاج مطور Full Stack؟ | أحمد القصيع",
    metaTitleEn: "Why You Need a Full Stack Developer | Ahmed Al-Qusai",
    metaDescAr: "اكتشف لماذا مطور Full Stack هو الخيار الأذكى لبناء موقعك الإلكتروني — توفير التكاليف، سرعة التسليم، وجودة متكاملة.",
    metaDescEn: "Discover why a Full Stack Developer is the smartest choice for building your website — cost saving, faster delivery, and complete quality.",
    relatedIds: ["2", "4", "6"],
    featured: true,
  },
  {
    id: "2",
    slug: "full-stack-developer-tasks",
    titleAr: "ما هي المهام الأساسية لمطور Full Stack؟",
    titleEn: "What Are the Core Tasks of a Full Stack Developer?",
    excerptAr: "حين توظف مطور Full Stack، أنت توظف منظومة متكاملة. تعرّف على كل ما يفعله هذا المطور لإيصال مشروعك من الفكرة إلى الإطلاق.",
    excerptEn: "When you hire a Full Stack Developer, you're hiring a complete system. Learn everything this developer does to take your project from idea to launch.",
    bodyAr: `عندما توظف مطور Full Stack، فأنت لا توظف مجرد مبرمج، بل شخص يدير عملية بناء الموقع من البداية حتى الإطلاق.

**1. بناء الواجهات الأمامية (Frontend)**

الجزء الذي يراه المستخدم ويتفاعل معه. يشمل:
- تصميم وتطوير الصفحات بتقنيات React.js / Next.js
- ضمان التجاوب مع جميع الأجهزة (Responsive Design)
- تحسين الأداء وسرعة التحميل
- تطبيق معايير إمكانية الوصول (Accessibility)

**2. بناء الأنظمة الخلفية (Backend)**

المسؤول عن كل العمليات خلف الكواليس:
- إدارة حسابات المستخدمين والمصادقة
- معالجة الطلبات وتنفيذ العمليات التجارية
- بناء وتوثيق APIs
- الأمان والحماية من الثغرات

**3. تصميم وإدارة قواعد البيانات**

تخزين البيانات واسترجاعها بكفاءة:
- تصميم هيكل قاعدة البيانات (Schema Design)
- كتابة استعلامات محسّنة للأداء
- إدارة العلاقات بين البيانات

**4. النشر والاستضافة (Deployment)**

إيصال المشروع للإنترنت:
- نشر على Vercel أو Netlify أو VPS
- إعداد الخوادم وإدارتها (Nginx, PM2)
- ضبط النطاقات والشهادات الأمنية (SSL)

**5. الاختبار وضمان الجودة**

التأكد من أن كل شيء يعمل بشكل صحيح قبل الإطلاق وبعده.`,
    bodyEn: `When you hire a Full Stack Developer, you're not just hiring a programmer — you're hiring someone who manages the entire website building process from start to launch.

**1. Frontend Development**
Building the interface users see and interact with — responsive, fast, and accessible.

**2. Backend Systems**
Managing everything behind the scenes: user accounts, APIs, business logic, and security.

**3. Database Design & Management**
Storing and retrieving data efficiently with optimized queries and proper schema design.

**4. Deployment & Hosting**
Taking the project live on Vercel, Netlify, or VPS with proper server configuration.

**5. Testing & Quality Assurance**
Ensuring everything works correctly before and after launch.`,
    category: "web-dev",
    tags: ["Full Stack", "Frontend", "Backend", "APIs", "قواعد البيانات"],
    readTime: 5,
    metaTitleAr: "مهام مطور Full Stack بالتفصيل | أحمد القصيع",
    metaTitleEn: "Full Stack Developer Tasks in Detail | Ahmed Al-Qusai",
    metaDescAr: "تعرّف على المهام الكاملة لمطور Full Stack من بناء الواجهات إلى قواعد البيانات والنشر — دليل شامل.",
    metaDescEn: "Learn the complete tasks of a Full Stack Developer from UI to databases and deployment — a comprehensive guide.",
    relatedIds: ["1", "3", "6"],
  },
  {
    id: "3",
    slug: "full-stack-developer-skills",
    titleAr: "أهم المهارات التي يجب أن يمتلكها مطور Full Stack",
    titleEn: "The Most Important Skills a Full Stack Developer Must Have",
    excerptAr: "ليس كل من يعرف البرمجة مطور Full Stack. اكتشف المهارات التقنية والشخصية التي تصنع المطور المتكامل الحقيقي.",
    excerptEn: "Not everyone who knows programming is a Full Stack Developer. Discover the technical and soft skills that make a truly complete developer.",
    bodyAr: `لكي يتمكن مطور Full Stack من تنفيذ مشروع متكامل، يجب أن يمتلك مجموعة متنوعة من المهارات التقنية والشخصية.

**المهارات التقنية الأساسية:**

**Frontend:**
- HTML5 & CSS3 المتقدم
- JavaScript / TypeScript
- React.js و Next.js
- Tailwind CSS وأطر التصميم
- Responsive Design و A11Y

**Backend:**
- Node.js / PHP / Laravel
- بناء RESTful APIs
- المصادقة والأمان (JWT, OAuth)
- معالجة الطلبات والمنطق التجاري

**قواعد البيانات:**
- SQL (MySQL, SQL Server)
- NoSQL (MongoDB, Mongoose)
- تصميم الـ Schema وتحسين الأداء

**DevOps وأدوات العمل:**
- Git & GitHub لإدارة الإصدارات
- نشر على Vercel / Netlify / VPS
- إعداد Nginx و PM2
- Docker أساسيات

**المهارات الشخصية:**

- **حل المشكلات:** التفكير التحليلي للتعامل مع التحديات التقنية
- **التواصل:** شرح الأمور التقنية للعميل بلغة بسيطة
- **إدارة الوقت:** الالتزام بالجداول الزمنية
- **التعلم المستمر:** متابعة أحدث التقنيات والتطورات

**لماذا هذه المهارات معًا مهمة؟**

المطور الذي يجمع هذه المهارات يستطيع بناء مشروعك من الصفر وإيصاله للمستخدم دون الحاجة لأي شخص آخر.`,
    bodyEn: `To execute a complete project, a Full Stack Developer must possess a diverse set of technical and personal skills.

**Technical Skills:** Frontend (HTML, CSS, JavaScript, React, Next.js), Backend (Node.js, PHP, Laravel, APIs), Databases (MySQL, MongoDB), and DevOps (Git, Vercel, Nginx).

**Soft Skills:** Problem-solving, communication, time management, and continuous learning.

These combined skills allow a developer to build your project from scratch and deliver it to users without needing anyone else.`,
    category: "career",
    tags: ["مهارات", "React.js", "Next.js", "تطوير ويب", "برمجة"],
    readTime: 6,
    metaTitleAr: "مهارات مطور Full Stack الأساسية | أحمد القصيع",
    metaTitleEn: "Essential Full Stack Developer Skills | Ahmed Al-Qusai",
    metaDescAr: "دليل شامل لأهم المهارات التقنية والشخصية التي يحتاجها مطور Full Stack — من React وNext.js إلى قواعد البيانات والـ DevOps.",
    metaDescEn: "A comprehensive guide to the most important technical and soft skills a Full Stack Developer needs — from React and Next.js to databases and DevOps.",
    relatedIds: ["1", "2", "4"],
  },
  {
    id: "4",
    slug: "how-to-choose-full-stack-developer",
    titleAr: "كيف تختار مطور Full Stack المناسب لمشروعك؟",
    titleEn: "How to Choose the Right Full Stack Developer for Your Project",
    excerptAr: "الاختيار الخطأ يعني خسارة وقت ومال. 5 معايير عملية تساعدك على اتخاذ القرار الصحيح قبل أن تبدأ.",
    excerptEn: "The wrong choice means wasting time and money. 5 practical criteria to help you make the right decision before you start.",
    bodyAr: `اختيار مطور Full Stack ليس مجرد البحث عن شخص يعرف البرمجة، بل هو قرار يؤثر بشكل مباشر على نجاح مشروعك الإلكتروني.

**1. راجع أعماله السابقة (Portfolio)**

المشاريع التي أنجزها المطور هي أفضل دليل. انظر إلى:
- تنوع المشاريع ونوعية العملاء
- جودة التصميم والأداء
- هل يشبه ما تبحث عنه؟

**2. اختبر فهمه — ليس فقط تنفيذه**

المطور الجيد لا ينفذ طلبك حرفيًا فقط، بل يقترح تحسينات ويرى ما وراء المتطلبات. اطرح عليه سيناريوهات وانظر كيف يفكر.

**3. تحقق من قدرته على إدارة المشروع بالكامل**

- هل يستطيع التخطيط والتنفيذ والنشر وحده؟
- هل لديه خبرة بمراحل تطوير المشاريع؟

**4. قيّم مهارات التواصل**

إذا كان المطور لا يشرح الأمور بوضوح في البداية، ستواجه مشاكل أثناء التنفيذ. ابحث عن شخص يتواصل بوضوح ويستجيب بسرعة.

**5. اسأل عن منهجية العمل**

- هل يستخدم Git لإدارة الإصدارات؟
- هل يختبر الموقع قبل التسليم؟
- هل يهتم بالأداء وتحسين السرعة؟
- هل يقدم دعمًا فنيًا بعد التسليم؟

**الخلاصة:**

المطور المناسب ليس بالضرورة الأرخص أو الأسرع، بل هو من يفهم مشروعك ويلتزم بجودته.`,
    bodyEn: `Choosing a Full Stack Developer is not just finding someone who knows programming — it's a decision that directly impacts your project's success.

**Key criteria:** Review their portfolio, test their understanding (not just execution), verify their ability to manage the full project, assess communication skills, and ask about their work methodology (Git, testing, performance, post-delivery support).

The right developer isn't necessarily the cheapest or fastest — it's the one who truly understands your project.`,
    category: "freelance",
    tags: ["توظيف مطور", "Portfolio", "نصائح", "مشاريع ويب"],
    readTime: 5,
    metaTitleAr: "كيف تختار مطور Full Stack؟ 5 معايير عملية | أحمد القصيع",
    metaTitleEn: "How to Choose a Full Stack Developer? 5 Practical Criteria | Ahmed Al-Qusai",
    metaDescAr: "5 معايير عملية لاختيار مطور Full Stack المناسب لمشروعك — Portfolio، التواصل، منهجية العمل، والدعم بعد التسليم.",
    metaDescEn: "5 practical criteria for choosing the right Full Stack Developer — portfolio, communication, work methodology, and post-delivery support.",
    relatedIds: ["1", "2", "5"],
  },
  {
    id: "5",
    slug: "full-stack-developer-cost",
    titleAr: "كم تكلفة توظيف مطور Full Stack لبناء موقعك؟",
    titleEn: "How Much Does It Cost to Hire a Full Stack Developer?",
    excerptAr: "السؤال الذي يسأله الجميع — والجواب ليس رقمًا واحدًا. تعرّف على العوامل التي تحدد التكلفة وكيف تفكر فيها كاستثمار.",
    excerptEn: "The question everyone asks — and the answer isn't a single number. Learn the factors that determine the cost and how to think of it as an investment.",
    bodyAr: `من أكثر الأسئلة شيوعًا: كم سيكلفني إنشاء موقع إلكتروني؟

الإجابة ليست رقمًا ثابتًا، لأن التكلفة تعتمد على عدة عوامل محددة.

**العوامل التي تحدد التكلفة:**

**1. حجم المشروع ونوعه**
- موقع تعريفي بسيط: تكلفة منخفضة
- موقع شركة متكامل: تكلفة متوسطة
- متجر إلكتروني: تكلفة أعلى
- منصة متكاملة مع نظام إدارة: تكلفة أعلى بكثير

**2. مستوى التعقيد التقني**
كلما زادت الخصائص المطلوبة — أنظمة الدفع، لوحات التحكم، التكامل مع خدمات خارجية — زادت التكلفة.

**3. خبرة المطور ومستواه**
المطور المحترف يطلب سعرًا أعلى، لكنه يوفر عليك:
- إعادة العمل وتصحيح الأخطاء لاحقًا
- مشاكل الأداء والأمان
- تعقيدات الصيانة المستقبلية

**4. نوع العقد**
- مشروع واحد (مرة واحدة): سعر ثابت ومحدد
- تعاقد مستمر للصيانة والتطوير: رسوم شهرية

**كيف تفكر في التكلفة بشكل صحيح؟**

لا تنظر للتكلفة كمصروف، بل كاستثمار. موقع محترف يبني ثقة العملاء، يزيد المبيعات، ويعمل 24 ساعة كموظف مبيعات.

**الحساب البسيط:** إذا أضاف موقعك ولو عميلًا واحدًا جديدًا شهريًا، فإنه يستهلك تكلفته في وقت قصير.`,
    bodyEn: `The cost of building a website isn't a fixed number — it depends on several key factors.

**Cost factors:** Project size and type, technical complexity, developer experience, and contract type (one-time vs ongoing).

**The right mindset:** Don't view it as an expense — view it as an investment. A professional website builds trust, increases sales, and works 24/7 as a sales employee.`,
    category: "freelance",
    tags: ["تكلفة موقع", "أسعار برمجة", "توظيف مطور", "استثمار رقمي"],
    readTime: 4,
    metaTitleAr: "تكلفة توظيف مطور Full Stack | أحمد القصيع",
    metaTitleEn: "Cost of Hiring a Full Stack Developer | Ahmed Al-Qusai",
    metaDescAr: "تعرف على العوامل التي تحدد تكلفة بناء الموقع الإلكتروني وكيف تفكر فيها كاستثمار ذكي وليس مجرد مصروف.",
    metaDescEn: "Learn the factors that determine website building costs and how to think of them as a smart investment.",
    relatedIds: ["1", "4", "8"],
  },
  {
    id: "6",
    slug: "website-development-stages",
    titleAr: "مراحل تطوير موقع إلكتروني من الصفر — الدليل الكامل",
    titleEn: "Website Development Stages from Scratch — The Complete Guide",
    excerptAr: "النجاح لا يأتي بالعشوائية. كل موقع احترافي مرّ بمراحل واضحة ومدروسة. اكتشف ما هي ولماذا كل منها ضرورية.",
    excerptEn: "Success doesn't come from randomness. Every professional website passed through clear, deliberate stages. Discover what they are and why each is essential.",
    bodyAr: `بناء موقع إلكتروني ناجح لا يتم بشكل عشوائي، بل يمر بعدة مراحل أساسية، وكل مرحلة لها دور محوري في نجاح المشروع.

**المرحلة الأولى: التخطيط والتحليل**

هذه المرحلة تحدد مسار المشروع بالكامل:
- تحديد هدف الموقع بدقة
- تعريف الجمهور المستهدف
- تحديد الوظائف والميزات المطلوبة
- وضع خطة زمنية وميزانية واضحة

**المرحلة الثانية: التصميم وتجربة المستخدم (UX/UI)**

- إنشاء Wireframes وهيكل الصفحات
- تصميم واجهات المستخدم
- اختيار الألوان والخطوط وهوية الموقع
- الحصول على موافقة العميل قبل البرمجة

**المرحلة الثالثة: التطوير (Development)**

- بناء الواجهات الأمامية (Frontend)
- بناء الأنظمة الخلفية (Backend)
- تصميم قاعدة البيانات
- ربط الـ APIs والخدمات الخارجية

**المرحلة الرابعة: الاختبار (Testing)**

- اختبار الوظائف والـ User Flows
- فحص الأداء والسرعة
- اختبار التوافق مع المتصفحات والأجهزة
- تصحيح الأخطاء (Debugging)

**المرحلة الخامسة: الإطلاق (Launch)**

- إعداد بيئة الإنتاج
- نشر الموقع على الخادم
- ضبط النطاق وشهادة SSL
- التأكد من عمل كل شيء في البيئة الحقيقية

**المرحلة السادسة: الصيانة والتطوير المستمر**

الموقع ليس منتجًا يُسلَّم ويُنسى، بل يحتاج:
- متابعة الأداء والأمان
- إضافة ميزات جديدة
- تحديث التقنيات
- دعم فني مستمر`,
    bodyEn: `Building a successful website passes through clear stages: Planning & Analysis, UX/UI Design, Development (Frontend + Backend + Database), Testing, Launch, and continuous Maintenance & Development.

Understanding these stages helps you better manage your developer and set realistic expectations for the project timeline.`,
    category: "web-dev",
    tags: ["مراحل التطوير", "UX/UI", "تطوير ويب", "إطلاق موقع"],
    readTime: 6,
    metaTitleAr: "مراحل تطوير موقع إلكتروني من الصفر | أحمد القصيع",
    metaTitleEn: "Website Development Stages from Scratch | Ahmed Al-Qusai",
    metaDescAr: "دليل شامل لمراحل تطوير الموقع الإلكتروني — من التخطيط والتصميم إلى الإطلاق والصيانة المستمرة.",
    metaDescEn: "A comprehensive guide to website development stages — from planning and design to launch and ongoing maintenance.",
    relatedIds: ["1", "2", "7"],
  },
  {
    id: "7",
    slug: "common-website-mistakes",
    titleAr: "7 أخطاء شائعة عند إنشاء موقع إلكتروني — وكيف تتجنبها",
    titleEn: "7 Common Mistakes When Creating a Website — And How to Avoid Them",
    excerptAr: "كثير من المواقع تفشل ليس بسبب المحتوى، بل بسبب أخطاء تقنية يمكن تجنبها. هل وقعت في أي منها؟",
    excerptEn: "Many websites fail not because of content, but due to technical mistakes that could have been avoided. Have you made any of them?",
    bodyAr: `عند بناء موقع إلكتروني، يقع الكثير في أخطاء تؤثر بشكل مباشر على نجاح المشروع، حتى لو كان التصميم جميلًا.

**الخطأ الأول: التركيز على الشكل وإهمال الأداء**

موقع جميل لكنه بطيء = موقع فاشل. الدراسات تُظهر أن 53% من المستخدمين يغادرون الموقع إذا استغرق التحميل أكثر من 3 ثوانٍ.

الحل: تحسين الصور، استخدام Lazy Loading، تفعيل التخزين المؤقت (Caching).

**الخطأ الثاني: تجاهل تجربة المستخدم (UX)**

إذا لم يجد الزائر ما يبحث عنه في ثوانٍ، سيغادر. Navigation معقدة = معدل ارتداد مرتفع.

**الخطأ الثالث: البدء بدون تخطيط واضح**

الدخول في البرمجة مباشرة بدون رؤية واضحة يؤدي إلى:
- إعادة بناء أجزاء من المشروع
- تضييع الوقت والمال
- نتيجة لا تلبي الهدف الأصلي

**الخطأ الرابع: إهمال تحسين محركات البحث (SEO)**

موقع بدون SEO = موقع لا يُرى. 93% من التجارب الرقمية تبدأ من محرك بحث.

**الخطأ الخامس: عدم التوافق مع الجوال**

أكثر من 60% من تصفح الإنترنت يتم عبر الجوال. موقع غير متجاوب = خسارة أكثر من نصف الزوار.

**الخطأ السادس: إهمال الأمان**

- عدم استخدام HTTPS
- ترك ثغرات أمنية في الكود
- عدم تحديث المكتبات والإضافات

**الخطأ السابع: اختيار مطور غير مناسب**

هذا الخطأ يجمع كل الأخطاء السابقة في خطأ واحد. المطور الصح يتجنبها كلها من البداية.`,
    bodyEn: `Common website mistakes: Focusing on design and ignoring performance, neglecting UX, starting without clear planning, ignoring SEO, not being mobile-responsive, neglecting security, and choosing the wrong developer.

The right developer avoids all these mistakes from the very beginning.`,
    category: "seo",
    tags: ["أخطاء ويب", "SEO", "أداء الموقع", "UX", "تجربة مستخدم"],
    readTime: 5,
    metaTitleAr: "7 أخطاء شائعة عند إنشاء موقع إلكتروني | أحمد القصيع",
    metaTitleEn: "7 Common Website Mistakes to Avoid | Ahmed Al-Qusai",
    metaDescAr: "تعرّف على 7 أخطاء شائعة تُفشل المواقع الإلكترونية وكيف تتجنبها — من الأداء وUX إلى SEO والأمان.",
    metaDescEn: "Discover 7 common mistakes that cause websites to fail and how to avoid them — from performance and UX to SEO and security.",
    relatedIds: ["4", "6", "10"],
    featured: true,
  },
  {
    id: "8",
    slug: "custom-vs-template-websites",
    titleAr: "مواقع القوالب الجاهزة مقابل المواقع المبرمجة من الصفر",
    titleEn: "Template Websites vs Custom-Built Websites from Scratch",
    excerptAr: "القالب أرخص وأسرع — لكن هل هو الأفضل لمشروعك؟ مقارنة صريحة وعملية تساعدك على اتخاذ القرار الصح.",
    excerptEn: "Templates are cheaper and faster — but are they best for your project? An honest, practical comparison to help you make the right decision.",
    bodyAr: `عند التفكير في إنشاء موقع إلكتروني، ستواجه خيارين أساسيين. إليك المقارنة الصريحة.

**المواقع الجاهزة (Templates / WordPress)**

✅ المزايا:
- سرعة الإطلاق (أيام وليس أسابيع)
- تكلفة أقل في البداية
- لا تحتاج خبرة تقنية للتشغيل

❌ العيوب:
- محدودية التخصيص
- أداء أضعف بسبب الكود الزائد
- تعتمد على إضافات (Plugins) قد تكون غير آمنة
- مظهر مشابه لمواقع أخرى
- قيود في التوسع المستقبلي

**المواقع المبرمجة من الصفر (Custom)**

✅ المزايا:
- تحكم كامل في كل جزء
- أداء عالٍ وسرعة فائقة
- أمان أفضل (كود مكتوب خصيصًا)
- قابلية توسع لا محدودة
- تصميم فريد يعكس هويتك

❌ العيوب:
- وقت تطوير أطول
- تكلفة أعلى في البداية
- تحتاج مطورًا للتعديلات

**متى تختار كل خيار؟**

| الحالة | الخيار المناسب |
|--------|---------------|
| مدونة شخصية بسيطة | قالب جاهز |
| موقع شركة صغيرة | قالب جاهز أو Custom |
| متجر إلكتروني متنامٍ | Custom |
| منصة أو تطبيق ويب | Custom فقط |
| مشروع طويل المدى | Custom فقط |

**الخلاصة:**

القالب الجاهز مناسب للبدء السريع. لكن إذا كنت تبني مشروعًا جادًا يريد النمو، الموقع المخصص هو الاستثمار الأذكى على المدى البعيد.`,
    bodyEn: `Template websites offer speed and lower initial cost but limited customization and performance. Custom websites offer full control, superior performance, and unlimited scalability but require more time and cost.

Choose templates for simple blogs or quick launches. Choose custom development for serious, long-term projects.`,
    category: "web-dev",
    tags: ["WordPress", "مواقع مخصصة", "قوالب جاهزة", "مقارنة"],
    readTime: 5,
    metaTitleAr: "قوالب جاهزة أم موقع مخصص؟ المقارنة الكاملة | أحمد القصيع",
    metaTitleEn: "Template vs Custom Website? The Complete Comparison | Ahmed Al-Qusai",
    metaDescAr: "مقارنة شاملة بين مواقع القوالب الجاهزة والمواقع المبرمجة من الصفر — الأداء، التكلفة، الأمان، وقابلية التوسع.",
    metaDescEn: "A comprehensive comparison between template websites and custom-built websites — performance, cost, security, and scalability.",
    relatedIds: ["1", "5", "6"],
  },
  {
    id: "9",
    slug: "website-impact-on-sales",
    titleAr: "كيف يؤثر موقعك الإلكتروني على زيادة مبيعاتك؟",
    titleEn: "How Does Your Website Impact Your Sales Growth?",
    excerptAr: "موقعك الإلكتروني ليس مجرد بطاقة عمل رقمية — إنه أداة مبيعات تعمل 24/7. هل موقعك يبيع لك؟",
    excerptEn: "Your website is not just a digital business card — it's a sales tool that works 24/7. Is your website selling for you?",
    bodyAr: `الموقع الإلكتروني ليس مجرد واجهة عرض، بل هو أداة قوية لزيادة المبيعات إذا تم بناؤه بشكل صحيح.

**كيف يزيد الموقع من مبيعاتك؟**

**1. بناء الثقة والمصداقية**

أول شيء يفعله العميل حين يسمع عنك: يبحث عنك على الإنترنت. موقع احترافي = ثقة فورية. لا موقع أو موقع رديء = شك وتردد.

**2. الوصول المستمر بلا قيود**

عكس المتجر الفيزيائي، موقعك يعمل 24 ساعة، 7 أيام، من أي مكان في العالم. هذا وحده قد يضاعف عدد عملائك المحتملين.

**3. تحويل الزوار إلى عملاء (Conversion)**

الموقع المبني بشكل صحيح يرشد الزائر خطوة بخطوة نحو القرار:
- صفحة هبوط واضحة (Landing Page)
- Call-to-Action محكم
- تجربة شراء أو تواصل سهلة

**4. فتح باب التسويق الرقمي**

الموقع هو المحور الذي تدور حوله كل جهودك التسويقية:
- إعلانات Google و Meta
- SEO لاستقطاب الزوار المجانيين
- Email Marketing
- Content Marketing

**5. تحليل سلوك العملاء**

مع الموقع تحصل على بيانات حقيقية:
- من أين يأتي عملاؤك؟
- ماذا يبحثون عنه؟
- أين يتوقفون ويغادرون؟

هذه البيانات تساعدك على تحسين مبيعاتك باستمرار.

**المعادلة البسيطة:**

موقع احترافي + تسويق جيد = نمو مستمر في المبيعات`,
    bodyEn: `Your website impacts sales through trust-building, 24/7 accessibility, visitor-to-customer conversion, enabling digital marketing, and providing customer behavior analytics.

A professional website + good marketing = continuous sales growth.`,
    category: "business",
    tags: ["زيادة المبيعات", "تسويق رقمي", "تحويل العملاء", "موقع احترافي"],
    readTime: 5,
    metaTitleAr: "كيف يزيد موقعك الإلكتروني مبيعاتك؟ | أحمد القصيع",
    metaTitleEn: "How Your Website Increases Your Sales | Ahmed Al-Qusai",
    metaDescAr: "اكتشف كيف يؤثر الموقع الإلكتروني الاحترافي على زيادة المبيعات — من بناء الثقة إلى التحويل والتسويق الرقمي.",
    metaDescEn: "Discover how a professional website impacts sales growth — from trust-building to conversion and digital marketing.",
    relatedIds: ["6", "7", "10"],
    featured: true,
  },
  {
    id: "10",
    slug: "website-seo-guide",
    titleAr: "دليل SEO الكامل: كيف تجعل موقعك يتصدر نتائج البحث؟",
    titleEn: "The Complete SEO Guide: How to Make Your Website Rank #1?",
    excerptAr: "الظهور في الصفحة الأولى من Google ليس حظًا — إنه علم. تعلّم الأسس التي تضع موقعك أمام عملائك المستهدفين.",
    excerptEn: "Appearing on Google's first page isn't luck — it's science. Learn the foundations that put your website in front of your target customers.",
    bodyAr: `تصدر نتائج البحث في Google هو الهدف الأساسي لأي موقع إلكتروني، لأنه المصدر الأكبر للزوار المجانيين.

**ما هو SEO ولماذا هو مهم؟**

SEO (Search Engine Optimization) هو مجموعة التقنيات التي تجعل موقعك مرئيًا لمحركات البحث ومفهومًا لها. 93% من التجارب الرقمية تبدأ من محرك بحث.

**ركائز SEO الأساسية:**

**1. البحث عن الكلمات المفتاحية (Keyword Research)**

ابدأ بفهم ماذا يبحث عنه جمهورك المستهدف:
- استخدم أدوات مثل Google Keyword Planner
- ابحث عن كلمات بحجم بحث مناسب وتنافس معقول
- ركّز على Long-tail Keywords للبدء

**2. المحتوى الجيد (Content Quality)**

Google يكافئ المحتوى الذي يجيب على أسئلة المستخدمين بشكل حقيقي:
- اكتب لجمهورك أولًا، ثم لمحركات البحث
- غطِّ الموضوع بعمق وشمولية
- حدّث محتواك بانتظام

**3. السرعة والأداء التقني**

Core Web Vitals أصبحت عاملًا مباشرًا في الترتيب:
- سرعة التحميل (LCP أقل من 2.5 ثانية)
- تفاعلية الصفحة (FID أقل من 100ms)
- استقرار التخطيط (CLS أقل من 0.1)

**4. التوافق مع الجوال (Mobile-First)**

Google يستخدم Mobile-First Indexing — أي أنه يقيّم نسخة الجوال من موقعك أولًا.

**5. الربط الداخلي (Internal Linking)**

ربط المقالات ببعضها يساعد محركات البحث على:
- فهم هيكل موقعك
- توزيع قوة الصفحات
- تشجيع الزائر على القراءة أكثر

**6. بناء الروابط الخارجية (Backlinks)**

كلما أشار إليك موقع موثوق، زادت مصداقيتك في نظر Google.

**7. Meta Tags المحسّنة**

- Meta Title: يظهر في نتائج البحث، يجب أن يحتوي على الكلمة المفتاحية
- Meta Description: وصف جذاب يشجع على النقر

**خلاصة:** SEO ليس تقنية واحدة، بل منظومة متكاملة تبدأ من بناء الموقع بشكل صحيح.`,
    bodyEn: `SEO (Search Engine Optimization) is the set of techniques that make your website visible to search engines. 93% of digital experiences start from a search engine.

Key SEO pillars: Keyword Research, Quality Content, Technical Performance (Core Web Vitals), Mobile-First Design, Internal Linking, Backlink Building, and optimized Meta Tags.

SEO isn't a single technique — it's a complete system that starts from building your website correctly.`,
    category: "seo",
    tags: ["SEO", "تحسين محركات البحث", "Google", "كلمات مفتاحية", "تصدر البحث"],
    readTime: 7,
    metaTitleAr: "دليل SEO الكامل لتصدر نتائج Google | أحمد القصيع",
    metaTitleEn: "Complete SEO Guide to Rank #1 on Google | Ahmed Al-Qusai",
    metaDescAr: "دليل شامل لتحسين محركات البحث — الكلمات المفتاحية، المحتوى، الأداء التقني، الربط الداخلي، وبناء الروابط الخارجية.",
    metaDescEn: "A comprehensive SEO guide — keyword research, content quality, technical performance, internal linking, and backlink building.",
    relatedIds: ["7", "9", "1"],
    featured: true,
  },
];

// ─── Category Config ──────────────────────────────────────────────────────────
const CATEGORIES = {
  all: { labelAr: "الكل", labelEn: "All", color: "text-accent-blue" },
  "web-dev": { labelAr: "تطوير الويب", labelEn: "Web Dev", color: "text-blue-400" },
  seo: { labelAr: "SEO", labelEn: "SEO", color: "text-green-400" },
  freelance: { labelAr: "العمل الحر", labelEn: "Freelance", color: "text-purple-400" },
  career: { labelAr: "المسار المهني", labelEn: "Career", color: "text-yellow-400" },
  business: { labelAr: "الأعمال", labelEn: "Business", color: "text-red-400" },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function BlogCard({
  post,
  locale,
  index,
  onClick,
}: {
  post: BlogPost;
  locale: Locale;
  index: number;
  onClick: () => void;
}) {
  const isAr = locale === "ar";
  const title = isAr ? post.titleAr : post.titleEn;
  const excerpt = isAr ? post.excerptAr : post.excerptEn;
  const catKey = post.category as keyof typeof CATEGORIES;
  const cat = CATEGORIES[catKey];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="group relative cursor-pointer rounded-2xl overflow-hidden border border-accent-blue/10 bg-bg-card/40 hover:border-accent-blue/40 transition-all duration-500"
      style={{ backdropFilter: "blur(12px)" }}
    >
      {/* Animated gradient hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/0 to-purple-600/0 group-hover:from-accent-blue/5 group-hover:to-purple-600/5 transition-all duration-700 pointer-events-none" />

      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="p-6">
        {/* Category + Read time */}
        <div className="flex items-center justify-between mb-4">
          <span className={`text-xs font-mono px-2.5 py-1 rounded-full border ${cat.color} bg-current/5 border-current/20`}
            style={{ background: "rgba(59,130,246,0.08)" }}>
            {isAr ? cat.labelAr : cat.labelEn}
          </span>
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <FiClock size={11} />
            {post.readTime} {isAr ? "دقيقة" : "min"}
          </span>
        </div>

        {/* Title */}
        <h3 className={`font-display font-bold text-text-primary leading-snug mb-3 group-hover:gradient-text transition-all duration-300 ${isAr ? "text-base" : "text-sm"}`}>
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-text-muted text-xs leading-relaxed line-clamp-3 mb-4">
          {excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {post.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-md bg-bg-secondary/80 text-text-muted border border-accent-blue/10">
              #{tag}
            </span>
          ))}
        </div>

        {/* Read more */}
        <div className={`flex items-center gap-1 text-xs text-accent-blue font-mono group-hover:gap-2 transition-all duration-300 ${isAr ? "flex-row-reverse" : ""}`}>
          <span>{isAr ? "اقرأ المقال" : "Read more"}</span>
          {isAr ? <FiArrowLeft size={12} /> : <FiArrowRight size={12} />}
        </div>
      </div>

      {/* Featured badge */}
      {post.featured && (
        <div className="absolute top-3 end-3">
          <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-accent-blue/15 text-accent-blue border border-accent-blue/20">
            <FiZap size={10} />
            {isAr ? "مميز" : "Featured"}
          </span>
        </div>
      )}
    </motion.article>
  );
}

function ArticleModal({
  post,
  locale,
  allPosts,
  onClose,
  onNavigate,
}: {
  post: BlogPost;
  locale: Locale;
  allPosts: BlogPost[];
  onClose: () => void;
  onNavigate: (post: BlogPost) => void;
}) {
  const isAr = locale === "ar";
  const title = isAr ? post.titleAr : post.titleEn;
  const body = isAr ? post.bodyAr : post.bodyEn;
  const catKey = post.category as keyof typeof CATEGORIES;
  const cat = CATEGORIES[catKey];
  const related = allPosts.filter((p) => post.relatedIds.includes(p.id));

  // Render markdown-like bold with **text**
  const renderBody = (text: string) =>
    text.split("\n").map((line, i) => {
      if (!line.trim()) return <br key={i} />;
      if (line.startsWith("**") && line.endsWith("**"))
        return <h4 key={i} className="text-text-primary font-bold text-base mt-5 mb-2">{line.slice(2, -2)}</h4>;
      if (line.startsWith("- "))
        return <li key={i} className="text-text-secondary text-sm leading-relaxed ms-4 list-disc">{line.slice(2).replace(/\*\*(.*?)\*\*/g, "$1")}</li>;
      // inline bold
      const parts = line.split(/\*\*(.*?)\*\*/g);
      return (
        <p key={i} className="text-text-secondary text-sm leading-loose">
          {parts.map((part, j) =>
            j % 2 === 1 ? <strong key={j} className="text-text-primary font-semibold">{part}</strong> : part
          )}
        </p>
      );
    });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-bg-primary/90 backdrop-blur-xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 30 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-accent-blue/20 bg-bg-secondary/95 shadow-2xl shadow-accent-blue/10"
        style={{ backdropFilter: "blur(24px)" }}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-accent-blue/10 bg-bg-secondary/95 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <span className={`text-xs font-mono px-2.5 py-1 rounded-full border ${cat.color}`}
              style={{ background: "rgba(59,130,246,0.08)", borderColor: "rgba(59,130,246,0.2)" }}>
              {isAr ? cat.labelAr : cat.labelEn}
            </span>
            <span className="flex items-center gap-1 text-xs text-text-muted">
              <FiClock size={11} />
              {post.readTime} {isAr ? "دقيقة قراءة" : "min read"}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-accent-blue/10 transition-all duration-200"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="p-6 lg:p-8">
          {/* Title */}
          <h2 className="text-xl lg:text-2xl font-display font-bold text-text-primary mb-3 leading-snug">
            {title}
          </h2>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <span key={tag} className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-bg-card/60 text-text-muted border border-accent-blue/10">
                <FiTag size={10} />
                {tag}
              </span>
            ))}
          </div>

          {/* SEO Info box */}
          <div className="mb-6 p-4 rounded-xl bg-accent-blue/5 border border-accent-blue/15 text-xs text-text-muted font-mono space-y-1">
            <div><span className="text-accent-blue">meta_title:</span> "{isAr ? post.metaTitleAr : post.metaTitleEn}"</div>
            <div><span className="text-green-400">meta_desc:</span> "{isAr ? post.metaDescAr : post.metaDescEn}"</div>
          </div>

          {/* Body */}
          <div className="prose-custom space-y-1">
            {renderBody(body)}
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="mt-8 pt-6 border-t border-accent-blue/10">
              <h4 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
                <FiBookOpen size={14} className="text-accent-blue" />
                {isAr ? "مقالات ذات صلة" : "Related Articles"}
              </h4>
              <div className="space-y-2">
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    onClick={() => onNavigate(rel)}
                    className={`w-full text-start flex items-center gap-3 p-3 rounded-xl bg-bg-card/40 hover:bg-accent-blue/10 border border-accent-blue/10 hover:border-accent-blue/30 transition-all duration-200 group`}
                  >
                    <FiChevronRight size={14} className={`text-accent-blue shrink-0 ${isAr ? "rotate-180" : ""}`} />
                    <span className="text-xs text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                      {isAr ? rel.titleAr : rel.titleEn}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
interface BlogSectionProps {
  locale: Locale;
}

export default function BlogSection({ locale }: BlogSectionProps) {
  const isAr = locale === "ar";
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, margin: "-80px" });

  // Close modal on ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && setSelectedPost(null);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Filter logic
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return BLOG_POSTS.filter((post) => {
      const matchCat = activeCategory === "all" || post.category === activeCategory;
      if (!q) return matchCat;
      const title = isAr ? post.titleAr : post.titleEn;
      const excerpt = isAr ? post.excerptAr : post.excerptEn;
      const tags = post.tags.join(" ").toLowerCase();
      return matchCat && (
        title.toLowerCase().includes(q) ||
        excerpt.toLowerCase().includes(q) ||
        tags.includes(q)
      );
    });
  }, [search, activeCategory, isAr]);

  const categories = Object.entries(CATEGORIES) as [string, typeof CATEGORIES["all"]][];

  return (
    <>
      <SectionWrapper id="blog">
        <Container>
          {/* ── Header ── */}
          <div ref={headerRef} className="mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Section label */}
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-accent-blue text-sm tracking-widest">&gt; blog.posts</span>
                <span className="h-px flex-1 bg-gradient-to-r from-accent-blue/30 to-transparent max-w-[100px]" />
              </div>

              <h2 className="text-4xl lg:text-5xl font-display font-bold mb-3">
                <span className="gradient-text">{isAr ? "المدوّنة" : "Blog"}</span>
              </h2>
              <p className="text-text-secondary text-base lg:text-lg max-w-xl">
                {isAr
                  ? "مقالات تقنية متخصصة في تطوير الويب، SEO، والعمل الحر — لمساعدتك على بناء حضور رقمي أقوى"
                  : "Technical articles on web development, SEO, and freelancing — helping you build a stronger digital presence"}
              </p>
            </motion.div>
          </div>

          {/* ── Search + Filters ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 space-y-4"
          >
            {/* Search bar */}
            <div className={`relative flex items-center gap-3 rounded-xl border transition-all duration-300 ${
              isFocused ? "border-accent-blue/60 shadow-lg shadow-accent-blue/10" : "border-accent-blue/15"
            } bg-bg-card/50`} style={{ backdropFilter: "blur(8px)" }}>
              <FiSearch size={16} className={`absolute ${isAr ? "right-4" : "left-4"} transition-colors duration-200 ${isFocused ? "text-accent-blue" : "text-text-muted"}`} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder={isAr ? "ابحث في المقالات..." : "Search articles..."}
                dir={isAr ? "rtl" : "ltr"}
                className={`w-full bg-transparent py-3 text-sm text-text-primary placeholder-text-muted outline-none ${
                  isAr ? "pr-11 pl-10" : "pl-11 pr-10"
                }`}
              />
              <AnimatePresence>
                {search && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    onClick={() => setSearch("")}
                    className={`absolute ${isAr ? "left-4" : "right-4"} text-text-muted hover:text-text-primary transition-colors`}
                  >
                    <FiX size={14} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Category filters */}
            <div className={`flex flex-wrap gap-2 ${isAr ? "flex-row-reverse justify-end" : ""}`}>
              {categories.map(([key, cat]) => {
                const isActive = activeCategory === key;
                return (
                  <motion.button
                    key={key}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveCategory(key)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-300 border ${
                      isActive
                        ? "text-bg-primary border-accent-blue bg-accent-blue shadow-lg shadow-accent-blue/25"
                        : "text-text-muted border-accent-blue/15 hover:border-accent-blue/40 hover:text-text-secondary bg-transparent"
                    }`}
                  >
                    {isAr ? cat.labelAr : cat.labelEn}
                    {isActive && (
                      <motion.div
                        layoutId="activeFilter"
                        className="absolute inset-0 rounded-full bg-accent-blue -z-10"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </motion.button>
                );
              })}

              {/* Results count */}
              <span className="ms-auto text-xs text-text-muted flex items-center gap-1 font-mono">
                <FiTrendingUp size={11} />
                {filtered.length} {isAr ? "مقال" : "articles"}
              </span>
            </div>
          </motion.div>

          {/* ── Grid ── */}
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={`${activeCategory}-${search}`}
                layout
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                <AnimatePresence>
                  {filtered.map((post, i) => (
                    <BlogCard
                      key={post.id}
                      post={post}
                      locale={locale}
                      index={i}
                      onClick={() => setSelectedPost(post)}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center mb-4">
                  <FiSearch size={24} className="text-accent-blue/60" />
                </div>
                <p className="text-text-secondary text-sm">
                  {isAr ? "لا توجد مقالات تطابق بحثك" : "No articles match your search"}
                </p>
                <button
                  onClick={() => { setSearch(""); setActiveCategory("all"); }}
                  className="mt-3 text-xs text-accent-blue hover:underline font-mono"
                >
                  {isAr ? "مسح الفلاتر" : "Clear filters"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </SectionWrapper>

      {/* ── Article Modal ── */}
      <AnimatePresence>
        {selectedPost && (
          <ArticleModal
            post={selectedPost}
            locale={locale}
            allPosts={BLOG_POSTS}
            onClose={() => setSelectedPost(null)}
            onNavigate={(p) => setSelectedPost(p)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
