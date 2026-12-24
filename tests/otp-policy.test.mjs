// متى يُسمح بالرمز الموحّد ومتى يُرفض الدخول (ثغرة الموقع الحيّ).
//   node tests/otp-policy.test.mjs
import assert from 'node:assert/strict';
import { decideOtpMode } from '../.test-build/lib/otpPolicy.js';

let passed = 0;
function test(name, fn) { fn(); passed++; console.log(`  ✓ ${name}`); }

const dev = { isProduction: false, allowMockSend: false };
const prod = { isProduction: true, allowMockSend: false };

console.log('قرار رمز الدخول:');

test('ربط حقيقي → رمز عشوائي يُرسَل، في التطوير والإنتاج', () => {
  assert.deepEqual(decideOtpMode({ providerIsMock: false, ...dev }), { mode: 'send' });
  assert.deepEqual(decideOtpMode({ providerIsMock: false, ...prod }), { mode: 'send' });
});

test('محاكاة في التطوير → رمز موحّد يُعرض', () => {
  assert.deepEqual(decideOtpMode({ providerIsMock: true, ...dev }), { mode: 'unified' });
});

test('محاكاة على الإنتاج → يُرفض لا رمز موحّد (الثغرة)', () => {
  assert.deepEqual(decideOtpMode({ providerIsMock: true, ...prod }), { mode: 'refuse' });
});

test('إذن صريح يسمح بالمحاكاة على الإنتاج', () => {
  assert.deepEqual(
    decideOtpMode({ providerIsMock: true, isProduction: true, allowMockSend: true }),
    { mode: 'unified' },
  );
});

test('القرار يتبع المزوّد الفعلي: مفاتيح لوحة الأدمن تكفي لإلغاء الموحّد', () => {
  // مفاتيح البيئة فارغة لكن المزوّد صار حقيقياً من لوحة الأدمن
  assert.deepEqual(decideOtpMode({ providerIsMock: false, ...prod }), { mode: 'send' });
});

console.log(`\n✓ نجحت ${passed} حالة اختبار`);
