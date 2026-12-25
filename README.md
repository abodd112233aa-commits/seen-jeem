# سين جيم 🎯

لعبة مسابقات لفريقين على شاشة التلفزيون. React + Vite + Tailwind CSS، واجهة عربية RTL.

## التشغيل
```bash
npm install
npm run dev      # للتطوير
npm run build    # نسخة الإنتاج في dist/
```
يتطلب Node 20.19 أو أحدث.

## الرفع على GitHub
أنشئ مستودعًا فارغًا على github.com ثم من داخل مجلد المشروع:
```bash
git init
git add .
git commit -m "سين جيم"
git branch -M main
git remote add origin https://github.com/USERNAME/seen-jeem.git
git push -u origin main
```

## النشر على Vercel
من vercel.com اختر **Add New → Project** ثم المستودع، واضغط **Deploy**.
يتعرف Vercel على Vite تلقائيًا (Build: `npm run build`، Output: `dist`).

## تعديل الأسئلة والصور
- كل الفئات والأسئلة في `src/data/questions.ts`.
- لكل قيمة: السؤال الأول للعمود الأيمن، الثاني للأيسر، الثالث احتياطي لـ"استبدال".
- صور الفئات في `public/categories/` (SVG أو JPG أو PNG)، ثم حدّث مسار `image`.
- صورة السؤال اختيارية: ضعها في `public/questions/` وأضف `image: '/questions/x.jpg'`.
- إذا عدّلت الأسئلة أثناء لعبة محفوظة، اضغط "إعادة ضبط".

## ألوان الفريقين
في آخر `src/index.css` (`.team-0` للأيمن و`.team-1` للأيسر).

## قواعد اللعب
- الدور يتبدل بعد كل سؤال.
- لكل فريق مرة واحدة في اللعبة: دبل نقاط، اتصال (30 ثانية)، استبدال.
- دبل النقاط يُفعّل قبل كشف الإجابة، ويُستهلك حتى لو لم يُجب الفريق.
- أزرار − / + تعدّل النقاط بمقدار 100.
- اللعبة تُحفظ تلقائيًا في المتصفح (localStorage).
