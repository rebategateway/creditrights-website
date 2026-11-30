// Copy that depends on the kind of lending, shared by every lender page.
import type { LenderInfo, LenderType } from './lenders';
import { AVERAGES } from './site';

export const PRODUCT: Record<LenderType, { noun: string; titleNoun: string; borrow: string }> = {
  overdraft: { noun: 'overdraft', titleNoun: 'overdraft', borrow: 'overdraft' },
  payday: { noun: 'loan', titleNoun: 'loan', borrow: 'loan' },
  loan: { noun: 'loan', titleNoun: 'loan', borrow: 'loan' },
  card: { noun: 'credit card', titleNoun: 'credit card', borrow: 'card' },
  catalogue: { noun: 'account', titleNoun: 'account', borrow: 'catalogue' },
  guarantor: { noun: 'guarantor loan', titleNoun: 'guarantor loan', borrow: 'guarantor' },
  doorstep: { noun: 'doorstep loan', titleNoun: 'doorstep loan', borrow: 'guarantor' },
  logbook: { noun: 'logbook loan', titleNoun: 'logbook loan', borrow: 'loan' },
  carfinance: { noun: 'car finance', titleNoun: 'car finance', borrow: 'car' },
  bnpl: { noun: 'pay later plan', titleNoun: 'buy now pay later', borrow: 'other' },
};

export const AVERAGE: Partial<Record<LenderType, { label: string; value: string }>> = {
  overdraft: { label: 'Average overdraft claim', value: AVERAGES.overdraft },
  loan: { label: 'Average personal loan claim', value: AVERAGES.personalLoan },
  card: { label: 'Average credit card claim', value: AVERAGES.creditCard },
};

// "Admiral Loans refund claims", not "Admiral Loans loan refund claims": drop the product
// word when the lender's name already ends with it. Cards: "Argos Card", "PayPal Credit".
// Car finance names ending in "Finance Ltd"-style words keep "car finance" (keyword), except
// where the name already says "Financial Services", "Credit" or "Capital".
const productWord = (l: LenderInfo) => {
  const n = PRODUCT[l.type].titleNoun;
  const name = l.name.toLowerCase();
  if (name.endsWith(n) || name.endsWith(`${n}s`)) return '';
  if (l.type === 'card' && /( card| credit| express)$/.test(name)) return '';
  if (l.type === 'carfinance' && /(financial services| credit| capital)$/.test(name)) return '';
  return `${n} `;
};
// Buy now pay later: "complaints", not "refund claims" (interest-free plans).
const headFor = (l: LenderInfo) => (l.type === 'bnpl'
  ? `${l.name} ${/\bpay\b/i.test(l.name) ? '' : 'pay later '}complaints`
  : `${l.name} ${productWord(l)}refund claims`);
export const h1For = (l: LenderInfo) => l.h1 ?? headFor(l);
export const titleFor = (l: LenderInfo) => l.title ?? `${headFor(l)} | CreditRights`;

export function descriptionFor(l: LenderInfo) {
  if (l.description) return l.description;
  switch (l.type) {
    case 'overdraft': return `Relied on your ${l.name} overdraft month after month, or had your limit raised while struggling? You could claim back the interest and charges.`;
    case 'payday':
    case 'loan': return `Did ${l.name} lend to you when you couldn’t afford it? You could claim back the interest and charges on unaffordable loans. Free to check.`;
    case 'guarantor': return `Was your ${l.name} guarantor loan unaffordable for you or your guarantor? You could claim back the interest and charges. Free to check.`;
    case 'doorstep': return `Did ${l.name} keep lending at your door when you couldn’t afford it? You could claim back the interest and charges. Free to check.`;
    case 'logbook': return `Was your ${l.name} logbook loan unaffordable? You could claim back the interest and charges on a loan secured on your car. Free to check.`;
    case 'carfinance': return `Did ${l.name} lend you car finance you couldn’t afford? You could claim back the interest and charges on unaffordable finance. Free to check.`;
    case 'bnpl': return `Did ${l.name} agree buy now pay later plans you couldn’t afford? Plans from 15 July 2026 are regulated, so you can complain about affordability.`;
    case 'card': return `Was your ${l.name}${/ card$/i.test(l.name) ? '' : ' card'} limit raised while you were struggling? You could claim back interest and charges on unaffordable lending. Free to check.`;
    case 'catalogue': return `Did your ${l.name} account limit keep going up while you were struggling? You could claim back the interest and charges. Free to check.`;
  }
}

export function shortAnswer(l: LenderInfo) {
  const n = l.name;
  switch (l.type) {
    case 'overdraft': return `If you relied on your ${n} overdraft month after month, or your limit went up while you were struggling, you could be owed back the interest and charges. Complaints go to ${n} first, then to the Financial Ombudsman.`;
    case 'payday':
    case 'loan': return `If ${n} lent to you when the repayments weren’t affordable, or kept lending when you were already struggling, you could be owed back the interest and charges. Complaints go to ${n} first, then to the Financial Ombudsman.`;
    case 'guarantor': return `If ${n} lent to you when the repayments weren’t affordable, or didn’t properly check your guarantor could afford to step in, you could be owed back the interest and charges. Complaints go to ${n} first, then to the Financial Ombudsman.`;
    case 'doorstep': return `If ${n} kept lending to you at your door when you couldn’t afford it, or topped up loans you hadn’t paid off, you could be owed back the interest and charges. Complaints go to ${n} first, then to the Financial Ombudsman.`;
    case 'logbook': return `If ${n} lent against your car when the repayments weren’t affordable, you could be owed back the interest and charges. Complaints go to ${n} first, then to the Financial Ombudsman.`;
    case 'carfinance': return `If ${n} gave you car finance when the monthly payments weren’t affordable, you could be owed back the interest and charges. This is separate from car finance commission claims. Complaints go to ${n} first, then to the Financial Ombudsman.`;
    case 'bnpl': return `Buy now pay later plans became regulated on 15 July 2026. If ${n} agreed plans from that date that you couldn’t afford, you can complain about them. Complaints go to ${n} first, then to the Financial Ombudsman.`;
    case 'card': return `If ${n} gave you a card or raised your limit when you couldn’t afford it, you could be owed back the interest and charges on that lending. Complaints go to ${n} first, then to the Financial Ombudsman.`;
    case 'catalogue': return `If ${n} kept raising your account limit while you were struggling to pay, you could be owed back the interest and charges. Complaints go to ${n} first, then to the Financial Ombudsman.`;
  }
}

export const SIGNS: Record<LenderType, string[]> = {
  overdraft: ['In your overdraft most of every month', 'Wages in, straight back into the red', 'Your limit went up while you were maxed out', 'Charges kept coming, and nobody got in touch'],
  payday: ['You borrowed again soon after paying off a loan', 'You had several loans running at once', 'Each loan was bigger than the last', 'You borrowed to cover bills or other debts'],
  loan: ['The repayments took a big share of your income', 'You borrowed to pay off other debts', 'You already had missed payments or defaults', 'You went back for a top-up or a new loan'],
  guarantor: ['The repayments were too much for your income', 'Your guarantor ended up making payments', 'You had other debts or missed payments when you applied', 'Your guarantor couldn’t really afford to pay if you didn’t'],
  doorstep: ['You took a new loan before the last one was paid', 'You were offered more as you neared the end of a loan', 'You had more than one loan running at once', 'Payments were hard to keep up alongside bills'],
  logbook: ['The repayments were hard to afford', 'You were already behind on other debts', 'You borrowed to pay off other debts', 'You were at risk of losing your car'],
  carfinance: ['The monthly payments took a big share of your income', 'You fell behind soon after taking the finance', 'You already had missed payments or defaults', 'You were already juggling other credit when you took it'],
  card: ['Your limit went up while you were only making minimum payments', 'You maxed out the card soon after getting it', 'You were using it for everyday bills or cash', 'You were already struggling with other debts'],
  bnpl: ['You had several plans running at once', 'You used plans for food, bills or everyday shopping', 'You were charged for missed payments', 'You were already struggling with other debts'],
  catalogue: ['Your limit went up while you were only making minimum payments', 'Your balance was always close to the limit', 'You were using it for essentials you couldn’t otherwise afford', 'You were already struggling with other debts'],
};

export const SIGNS_NOTE: Record<LenderType, string> = {
  overdraft: 'Limit increases count too. Each one was a lending decision, so each can be looked at.',
  payday: 'Each loan is looked at separately. Even if the first was fine, later ones may not have been.',
  loan: 'Each loan is looked at separately. Even if the first was fine, later ones may not have been.',
  guarantor: 'Guarantors can complain too, if they were asked to pay and the lender didn’t check they could afford it.',
  doorstep: 'Each loan is looked at separately, including top-up loans taken before the last one was paid.',
  logbook: 'Logbook loans are secured with a bill of sale, so the lender can take the car. That made a proper affordability check even more important.',
  carfinance: 'Affordability complaints are about whether you could afford the payments. Commission complaints are a different issue.',
  card: 'Limit increases count too. Each one was a lending decision, so each can be looked at.',
  catalogue: 'Limit increases count too. Each one was a lending decision, so each can be looked at.',
  bnpl: 'Only plans taken out from 15 July 2026 are covered. Older plans stay unregulated, but other credit you had may still be worth checking.',
};

export const PUT_RIGHT: Record<LenderType, [string, string, boolean][]> = {
  overdraft: [['Overdraft interest', 'Refunded', true], ['Fees and charges', 'Refunded', true], ['Interest on your refund', 'Added', false], ['Missed payment markers', 'Removed', true]],
  payday: [['Interest and charges', 'Refunded', true], ['Interest on your refund', 'Added', false], ['Balance owed', 'Reduced', true], ['Negative credit file entries', 'Removed', true]],
  loan: [['Interest and charges', 'Refunded', true], ['Interest on your refund', 'Added', false], ['Balance owed', 'Reduced', true], ['Negative credit file entries', 'Removed', true]],
  guarantor: [['Interest and charges', 'Refunded', true], ['Guarantor payments', 'Refunded', true], ['Interest on your refund', 'Added', false], ['Negative credit file entries', 'Removed', true]],
  doorstep: [['Interest and charges', 'Refunded', true], ['Interest on your refund', 'Added', false], ['Balance owed', 'Reduced', true], ['Negative credit file entries', 'Removed', true]],
  logbook: [['Interest and charges', 'Refunded', true], ['Interest on your refund', 'Added', false], ['Balance owed', 'Reduced', true], ['Negative credit file entries', 'Removed', true]],
  carfinance: [['Interest and charges', 'Refunded', true], ['Interest on your refund', 'Added', false], ['Balance owed', 'Reduced', true], ['Negative credit file entries', 'Removed', true]],
  card: [['Interest on unaffordable lending', 'Refunded', true], ['Fees and charges', 'Refunded', true], ['Interest on your refund', 'Added', false], ['Missed payment markers', 'Removed', true]],
  catalogue: [['Interest on unaffordable lending', 'Refunded', true], ['Fees and charges', 'Refunded', true], ['Interest on your refund', 'Added', false], ['Missed payment markers', 'Removed', true]],
  bnpl: [['Missed-payment charges', 'Refunded', true], ['Interest on your refund', 'Added', false], ['Negative credit file entries', 'Removed', true]],
};

export const PUT_RIGHT_NOTE: Record<LenderType, string> = {
  overdraft: 'Refunds usually run from when the bank should have stepped in. If you’re still overdrawn, a refund may reduce what you owe rather than being paid in cash.',
  payday: 'If a loan is found unaffordable, you usually only repay what you borrowed. Anything paid above that comes back to you, with interest.',
  loan: 'If a loan is found unaffordable, you usually only repay what you borrowed. Anything paid above that comes back to you, with interest.',
  guarantor: 'If the loan is found unaffordable, you usually only repay what you borrowed. A guarantor who was asked to pay may get those payments back.',
  doorstep: 'If a loan is found unaffordable, you usually only repay what you borrowed. Anything paid above that comes back to you, with interest.',
  logbook: 'If the loan is found unaffordable, you usually only repay what you borrowed. Anything paid above that comes back to you, with interest.',
  carfinance: 'If the finance is found unaffordable, you usually only repay what was lent for the car. What happens to the car itself depends on the case.',
  card: 'Refunds usually cover interest and charges on the part of the balance that shouldn’t have been lent. If you still owe money, a refund may reduce your balance.',
  catalogue: 'Refunds usually cover interest and charges on the part of the balance that shouldn’t have been lent. If you still owe money, a refund may reduce your balance.',
  bnpl: 'The ombudsman’s usual approach to unaffordable lending is to remove charges added, refund any overpayment with interest and remove negative entries from your credit file. Because most plans are interest-free, the main gains are charges and your credit file.',
};

const PAID_OFF = { kind: 'Guide', label: 'Claiming for a loan you’ve paid off', href: '/claim-types/personal-loans/claim-for-a-loan-already-paid-off/' };

export function typeFaqs(l: LenderInfo) {
  const n = l.name;
  const reply = { q: `How long does ${n} have to reply?`, a: `Eight weeks. If ${n} hasn’t sent a final response by then, or you’re unhappy with it, the complaint can go to the Financial Ombudsman, normally within six months of the final response.` };
  const time = { q: 'How far back can I claim?', a: 'Usually six years from the lending, or three years from when you realised you had cause to complain, whichever is later. Where an account is still running, the ombudsman has sometimes looked back further.' };
  switch (l.type) {
    case 'overdraft': return [
      { q: `Can I claim back ${n} overdraft charges?`, a: `Yes, if ${n} should have stepped in: you were in your overdraft most of every month, your limit went up while you were struggling, or charges kept building and nobody offered help. The interest and charges from that point can be refunded.`, link: { kind: 'Guide', label: 'How to claim back overdraft charges', href: '/claim-types/overdrafts/claim-back-overdraft-charges/' } },
      { q: 'Can I claim if I’m still overdrawn?', a: 'Yes. If the complaint is upheld, the refund may reduce your balance rather than being paid to you in cash.' },
      { q: 'Will my overdraft be taken away?', a: 'It can be. If a complaint is upheld, the bank may reduce or remove the overdraft and agree an affordable way to repay what’s left.' },
      reply, time,
    ];
    case 'payday': return [
      { q: `Can I claim back interest on ${n} loans?`, a: `Yes, if ${n} lent when it should have seen the loans weren’t affordable, for example when you kept taking new loans to cover old ones. The interest and charges on those loans can be refunded.`, link: { kind: 'Guide', label: 'Claim back payday loan interest', href: '/claim-types/payday-loans/claim-back-payday-loan-interest/' } },
      { q: 'Can I claim if I’ve paid the loan off?', a: 'Yes. Repaid loans can still be looked at, subject to time limits.', link: PAID_OFF },
      { q: 'What if my loan was sold to a debt collector?', a: `You still complain to ${n}, the lender that made the decision to lend.`, link: { kind: 'Guide', label: 'Debt sold to a debt collector', href: '/claim-types/personal-loans/debt-sold-to-debt-collector/' } },
      reply, time,
    ];
    case 'loan':
    case 'doorstep': return [
      { q: 'Can I claim if I’ve paid the loan off?', a: 'Yes. Repaid loans can still be looked at, subject to time limits.', link: PAID_OFF },
      { q: 'What if my loan was sold to a debt collector?', a: `You still complain to ${n}, the lender that made the decision to lend.`, link: { kind: 'Guide', label: 'Debt sold to a debt collector', href: '/claim-types/personal-loans/debt-sold-to-debt-collector/' } },
      reply, time,
    ];
    case 'guarantor': return [
      { q: 'Can my guarantor complain too?', a: `Yes, if they were asked to pay. ${n} should have checked they could afford to make the repayments if you couldn’t.` },
      { q: 'Can I claim if I’ve paid the loan off?', a: 'Yes. Repaid loans can still be looked at, subject to time limits.', link: PAID_OFF },
      reply, time,
    ];
    case 'logbook': return [
      { q: 'Can I claim if my car was taken?', a: 'Yes. If the loan should never have been made, the complaint can still be looked at, subject to time limits.' },
      { q: 'Can I claim if I’ve paid the loan off?', a: 'Yes. Repaid loans can still be looked at, subject to time limits.', link: PAID_OFF },
      reply, time,
    ];
    case 'carfinance': return [
      { q: 'Is this the same as a car finance commission claim?', a: 'No. Commission claims are about how the dealer was paid. Affordability claims are about whether you could afford the payments. You may be able to make both.' },
      { q: 'Can I claim if the car was returned or repossessed?', a: 'Yes. Ended agreements can still be looked at, subject to time limits.' },
      reply, time,
    ];
    case 'bnpl': return [
      { q: `Can I complain about older ${n} plans?`, a: 'Not about affordability if they were interest-free plans taken out before 15 July 2026, because they weren’t regulated. Other credit you had may still be worth checking.' },
      { q: 'Do I need to list every plan?', a: `Say which plans you want reviewed. ${n} holds the details of each plan and payment.` },
      { q: `What if I can’t pay ${n}?`, a: `Tell ${n} as soon as you can. For plans from 15 July 2026, providers must support people in financial difficulty and point them to free debt advice before ending or enforcing a plan.`, link: { kind: 'Guide', label: 'Can’t pay buy now pay later', href: '/claim-types/buy-now-pay-later/cant-pay-buy-now-pay-later/' } },
      reply, time,
    ];
    case 'card':
    case 'catalogue': return [
      { q: 'Can I claim for limit increases?', a: `Yes. Each increase was a separate lending decision, so ${n} should have checked it was affordable each time.` },
      { q: 'Will my account be suspended?', a: 'Some lenders suspend the account while they look into an affordability complaint. Ask the lender if you’re unsure.' },
      reply, time,
    ];
  }
}
