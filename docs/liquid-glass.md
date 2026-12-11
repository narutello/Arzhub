# حالت شیشه‌ای (Liquid Glass)

حالت سوم تم (`glass`) در ارزهاب فعال است.

## الان چه چیزی کار می‌کند؟

- سوییچ تم: روشن → تاریک → شیشه‌ای → روشن
- پس‌زمینه گرادیان ملایم
- کارت‌های Hero، هدر و ناو موبایل با `backdrop-blur` شیشه‌ای

## ارتقا به Liquid Glass واقعی (WebGL)

کامپوننت‌های [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs) با WebGL2 رندر می‌شوند.

نصب فقط `GlassCard`:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json
```

بعد از نصب، پوشه `src/components/liquid-glass/` ساخته می‌شود. می‌توانی کارت‌های مهم را این‌طور بپیچی:

```tsx
import { GlassCard } from "@/components/liquid-glass"

<GlassCard className="p-4">…</GlassCard>
```

قواعد کتابخانه:
- فایل‌های engine را دست‌کاری نکن
- فقط از props و className سفارشی کن
