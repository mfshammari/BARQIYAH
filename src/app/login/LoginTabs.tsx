'use client';

import { useState } from 'react';
import { LoginForm } from './LoginForm';
import { PhoneLogin } from './PhoneLogin';

/**
 * صفحة الدخول هي **دخول العميل بجواله**: رقم ثم رمز، بلا اختيار يسبقهما.
 *
 * دخول الفريق بالبريد وكلمة المرور مسار موثوق يجب أن يبقى (لا يتعطّل
 * بتعطّل واتساب)، لكنه يخصّ قلّة — فهو رابط خفيف أسفل الصفحة لا تبويب
 * بوزن متساوٍ يوقف العميل أمام سؤال لا يعنيه.
 */
export function LoginTabs({ next }: { next: string }) {
  const [team, setTeam] = useState(false);

  if (team) {
    return (
      <>
        <h1 className="text-center font-display text-[24px] font-bold text-brand">دخول فريق برقية</h1>
        <p className="mt-2 text-center text-[13px] text-muted">بالبريد وكلمة المرور</p>

        <div className="mt-6">
          <LoginForm next={next} />
        </div>

        <p className="mt-5 text-center text-[12.5px] text-muted">
          <button
            type="button"
            onClick={() => setTeam(false)}
            className="font-semibold text-brand hover:underline"
          >
            ← دخول العملاء بالجوال
          </button>
        </p>
      </>
    );
  }

  return (
    <>
      <PhoneLogin next={next} />

      <p className="mt-6 border-t border-line pt-4 text-center text-[12px] text-muted">
        <button
          type="button"
          onClick={() => setTeam(true)}
          className="hover:text-ink hover:underline"
        >
          دخول فريق برقية
        </button>
      </p>
    </>
  );
}
