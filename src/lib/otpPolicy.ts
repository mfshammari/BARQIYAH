/**
 * قرار الرمز الموحّد — منطق نقي ليُختبر وحده.
 *
 * الخطر الذي يحرسه: بلا ربط حقيقي مع Meta يعود مزوّد واتساب إلى
 * المحاكاة، فيُقبل رمز واحد معروف. على موقع حيّ هذا يعني أن كل من
 * يعرف رقماً مسجَّلاً يدخل حسابه. والمفاتيح تُقبل من البيئة **أو** من
 * لوحة الأدمن، فالقرار يتبع المزوّد الفعلي لا متغيّرات البيئة وحدها.
 */

export type OtpDecision =
  /** رمز عشوائي يُرسَل فعلاً على واتساب */
  | { mode: 'send' }
  /** رمز موحّد معروف يُعرض في الشاشة — تطوير فقط */
  | { mode: 'unified' }
  /** لا ربط ولا إذن: يُرفض بدل التظاهر بالإرسال */
  | { mode: 'refuse' };

export function decideOtpMode(input: {
  /** هل المزوّد الفعلي محاكاة؟ (البيئة أو لوحة الأدمن) */
  providerIsMock: boolean;
  isProduction: boolean;
  /** ALLOW_MOCK_SEND=1 — إذن صريح بالمحاكاة على الإنتاج */
  allowMockSend: boolean;
}): OtpDecision {
  if (!input.providerIsMock) return { mode: 'send' };
  if (!input.isProduction || input.allowMockSend) return { mode: 'unified' };
  return { mode: 'refuse' };
}
