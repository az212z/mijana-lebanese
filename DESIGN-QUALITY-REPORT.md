# DESIGN-QUALITY-REPORT — ميجانا (Mijana)

مطعم لبناني/شامي · الدمام · "أناقة الحديقة الشامية" (Levantine Garden Elegance)

---

## 1. المهارات المُستدعاة وكيف طُبّقت

| المهارة | الاستخدام |
|---|---|
| **ui-ux-pro-max** | شُغّل `search.py "lebanese levantine mezze restaurant elegant" --design-system`. أكّد توصية typography من نوع display أنيق + body نظيف (restaurant/culinary mood) → ثبّتنا El Messiri/Reem Kufi + Tajawal. أخذنا روح القواعد (تباين، touch ≥44px، 4/8 spacing، لا emoji كأيقونات) لكن **رفضنا palette الأحمر العام** المقترح لصالح بريف "olive+terracotta+pomegranate+cream+gold" الأكثر رقيًّا وتمايزًا. |
| **design-taste-frontend** | Design Read: *موقع تعريفي لمطعم فاخر، جمهور عائلي سعودي، لغة Editorial-Luxury دافئة*. التزمنا: صفر em-dash، Page-Theme لكل قسم متماسك، قفل لون مميّز (gold) وقفل radius، CTA لا يلتفّ، صور حقيقية فقط لا fake screenshots، نص محايد جندريًا، count تجنّب أرقام مخترعة. السيرف هنا **مبرّر** (بريف يسمّي El Messiri + سياق تراثي شامي). |
| **emil-design-eng** | منحنيات easing مخصّصة (`cubic-bezier(.23,1,.32,1)` و`(.16,1,.3,1)`)، الأزرار `scale(.97)` عند الضغط، لا `scale(0)` (الأطباق من `scale(.4/.7)`+opacity)، transform/opacity/filter فقط، stagger 60–120ms، transitions للعناصر القابلة للمقاطعة، reduced-motion يستقرّ على الحالة النهائية. |
| **high-end-visual-design** | اخترنا أرشيتايب **Editorial Luxury** + **Double-Bezel** للكروت/الصورة/الخريطة/الفورم (قشرة خارجية + نواة بنصف قطر متراكز). أزرار **Button-in-Button** (الأيقونة داخل دائرة)، eyebrow pills، whitespace كبير (`py` تصل لـ7rem)، film-grain ثابت `pointer-events:none`، ظلال مائلة لِلون الزيتوني لا أسود نقي. |

## 2. مخرجات design-system (المعتمدة)
- **Pattern:** Hero-Centric + Conversion (CTA فوق الطيّة) — مطبّق.
- **Typography (مؤكّد):** display أنيق + body نظيف لمزاج المطاعم → **El Messiri** (display) + **Reem Kufi** (kufi للأزرار/الروابط) + **Tajawal** (body).
- **Palette (بريف، يتفوّق على المقترح العام):**
  - `--olive-700/800/900` أساس العلامة والخلفيات الداكنة
  - `--terra` / `--terra-deep` تيراكوتا للمسات
  - `--pom` / `--pom-bright` رمّاني للـCTA النهائي والوسوم
  - `--gold` / `--gold-soft` ذهبي للأكسنت والتفاصيل
  - `--cream` / `--paper` خلفيات فاتحة دافئة
- **Effects:** أقسام كبيرة، hover ناعم، 200–400ms، scroll-reveal.

## 3. الموشن التوقيعي (Signature) — موثّق
- **مازة تتوزّع دائريًا (fan-out):** ٥ أطباق SVG صغيرة تنفتح من المركز بـ`transform-origin` على الطبق المركزي، stagger 120ms (`fanOut`).
- **خط أرابيسك يُرسم:** `stroke-dashoffset 760→0` على مدى 2.1s (`drawIn`).
- **طبق مشاوي مركزي** يظهر بـ`dishIn` (scale .7→1).
- **بخار يتصاعد** (`smokeRise` لانهائي خفيف، مجموعتان فقط).
- **حبوب رمّان ونعناع تتناثر** (`seedScatter` متدرّج).

## 4. طبقة الحياة المحيطة (Ambient) — موثّق
- **بارالاكس** على فن الهيرو والتوهّج مع المؤشّر (≤12px) + خفوت مع السكول — **معطّل على اللمس وعند reduce**.
- **جزيئات جمر/أعشاب** بطيئة (8–14 حسب العرض، `rise`) — تُحذف عند reduce.
- **توهّج يتنفّس** (`breathe` 7s) خلف العنوان.
- **count-up** للتقييم 4.1 وعدد التقييمات 2906، **pin bob** للدبوس.

## 5. كوريغرافيا السكول + تفاعلات دقيقة
- ظهور أقسام متدرّج زنبركي (IntersectionObserver + `.reveal.in`) مع fallback أمان بعد 2.4s.
- أزرار **مغناطيسية** + sheen يمرّ عند الهوفر، رفع كروت الأطباق + parallax صورة (scale) عند الهوفر، خطوط سفلية متحركة للروابط، morph لزر الهامبرغر.

## 6. الأداء
- transform/opacity/filter فقط؛ ≤2–3 مجموعات متحرّكة/شاشة؛ blur على عناصر ثابتة فقط (الهيدر/الأوفرلاي).
- كل صورة width/height (لا CLS) + lazy/decoding=async لغير الهيرو.
- خطوط preconnect + display=swap. صفر مكتبات، صفر node_modules.

## 7. الوصول (Accessibility)
- `<html lang="ar" dir="rtl">`، سيمانتيك (header/nav/main/section/footer)، تدرّج عناوين سليم.
- تباين: نص كريمي على زيتوني داكن وعكسه — كلها ≥4.5:1. الأكسنت الذهبي للنصوص الكبيرة فقط.
- `:focus-visible` ذهبي واضح، skip-link، aria-label لكل زر أيقونة، aria-modal للقائمة/اللايتبوكس، `aria-live` للتوست.
- قائمة جوال **ملء الشاشة 100vw/100dvh** خلفية صلبة + X واضح. أهداف لمس ≥44px.

## 8. النصوص
- سعودية طبيعية، **محايدة جندريًا** (احجز/اطلب/تواصل — لا احجزي/لكِ).
- **لا أسعار مخترعة** ("حسب القائمة"). التقييم 4.1/٢٩٠٦ من قوقل بأمانة. النموذج موسوم Demo.

## 9. اختبار الذوق (Taste / §9)
هل يبدو فاخرًا؟ نعم — Editorial-Luxury + double-bezel + موشن مقصود. سعوديًا مناسبًا؟ نعم. يقنع خلال 3 ثوانٍ؟ الهيرو + الموشن التوقيعي + التقييم. لا يشبه قالبًا مجانيًا؟ palette وموشن مخصّصان للنشاط. المسافات/الصور/الأزرار/الحركة متناسقة؟ نعم.

## 10. تنقيح الصور (Curation)
- **مُبقاة (٨):** mj-1 (واجهة ليلية), mj-3 (طاجن فخّار), mj-4 (صينية مازات), mj-6 (شيش برك), mj-7 (كباب على لوح — بطل), mj-8 (صالة داخلية), mj-9 (مشاوي مشكّلة), mj-11 (أوزي على أرز).
- **مُستبعدة (٣):** mj-2 (لوحة أسعار رمضان — نص/أسعار)، mj-5 (جوّال وحواف IKEA وطاولة بلاستيك — أضعف)، mj-10 (سلة خبز — عام، لدينا أقوى).
