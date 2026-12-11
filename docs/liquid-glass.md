# حالت شیشه‌ای واقعی (Liquid Glass UI)

## مهم
حالت «شیشه‌ای» در تم فقط وقتی **Liquid Glass واقعی** است که موتور WebGL نصب شده باشد.

## نصب (یک دستور)

```bash
npm run liquid-glass
```

این دستور فایل‌های رسمی را از ریپوی
[bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass)
می‌گیرد و در `src/components/liquid-glass/` می‌گذارد:

- `engine.ts` — موتور WebGL2
- `dom-snapshot.ts`
- `glass-layer.tsx`
- `glass-card.tsx`
- `index.ts`

معادل دستی:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json
```

## استفاده

1. `npm run liquid-glass`
2. `npm run dev`
3. دکمه تم را بزن تا به **شیشه‌ای** برسی
4. کارت‌های Hero باید refraction واقعی داشته باشند (لبه خم می‌شود، پشت کارت مات و منحرف می‌شود)

بدون این نصب، فقط fallback با رنگ/blur دیده می‌شود — آن Liquid Glass نیست.
