// Question pages, /claim-types/<guide>/<slug>/: one page per search question that
// the guide itself doesn't answer (Search Console, 1 Nov 2026). Built by
// src/pages/claim-types/[slug]/[q].astro. Every fact has a source in `sources`.
// Plain text only, except `html: true` paragraphs, which may hold internal links.

export interface QuestionSection {
  id: string;
  heading: string;
  paras: string[];
  /** Numbered points under the paragraphs. */
  points?: { title: string; text: string }[];
}

export interface QuestionPage {
  /** Slug of the parent guide in claimTypes.ts. */
  guide: string;
  slug: string;
  title: string;
  description: string;
  h1: string;
  /** Short label for links and breadcrumbs. */
  label: string;
  answer: string;
  /** Option pre-selected in the check widget. */
  borrow: string;
  sections: QuestionSection[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  checked: string;
}

const SRC = {
  conc5d3: { label: 'FCA Handbook CONC 5D.3: what banks must do for repeat overdraft users', url: 'https://handbook.fca.org.uk/handbook/CONC/5D/3.html' },
  repeatUse: { label: 'FCA: overdraft repeat use, good practice and areas of concern', url: 'https://fca.org.uk/publications/good-practice-areas-concern/overdraft-repeat-use' },
  conc73: { label: 'FCA Handbook CONC 7.3: treating customers in arrears or default fairly', url: 'https://handbook.fca.org.uk/handbook/CONC/7/3.html' },
  april2020: { label: 'FCA: overdraft rule changes (April 2020)', url: 'https://fca.org.uk/news/press-releases/millions-customers-together-save-nearly-1billion-due-overdraft-rule-changes' },
  fos: { label: 'Financial Ombudsman: unaffordable lending (consumer guide)', url: 'https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/credit-borrowing-money/unaffordable-lending' },
  disp: { label: 'FCA Handbook DISP 2.8: time limits for taking a complaint to the ombudsman', url: 'https://handbook.fca.org.uk/handbook/DISP/2/8.html' },
  uksc: { label: 'Supreme Court: OFT v Abbey National plc [2009] UKSC 6, press summary', url: 'https://caselaw.nationalarchives.gov.uk/uksc/2009/6/press-summary' },
  santander: { label: 'Santander: pre-contract information for arranged overdrafts', url: 'https://www.santander.co.uk/assets/s3fs-public/AD_documents/Pre_Contractual_Information_BANK0479MAY26PUBCDT.pdf' },
  experian: { label: 'Experian: how long a default stays on your credit file', url: 'https://www.experian.co.uk/consumer/questions/credit-and-debt.html' },
  cp1843: { label: 'FCA CP18/43: high-cost credit review (catalogue credit, store cards and home credit)', url: 'https://www.fca.org.uk/publication/consultation/cp18-43.pdf' },
  ps1819: { label: 'FCA PS18/19: assessing creditworthiness in consumer credit', url: 'https://www.fca.org.uk/publication/policy/ps18-19.pdf' },
  fosBiz: { label: 'Financial Ombudsman: how it handles unaffordable lending complaints', url: 'https://www.financial-ombudsman.org.uk/businesses/complaints-deal/consumer-credit/unaffordable-lending' },
  disp16: { label: 'FCA Handbook DISP 1.6: final response within eight weeks', url: 'https://handbook.fca.org.uk/handbook/DISP/1/6.html' },
  ps261: { label: 'FCA PS26/1: regulation of deferred payment credit', url: 'https://www.fca.org.uk/publications/policy-statements/ps26-1-regulation-deferred-payment-credit' },
  fosBnpl: { label: 'Financial Ombudsman: BNPL complaints from 15 July 2026', url: 'https://www.financial-ombudsman.org.uk/who-we-are/data-insight/news/bnpl-complaints-15-july' },
  debtAdvice: { label: 'MoneyHelper: Debt Advice Locator (free debt advice)', url: 'https://www.moneyhelper.org.uk/en/money-troubles/dealing-with-debt/debt-advice-locator' },
  dec: (ref: string, what: string) => ({ label: `Financial Ombudsman: ${ref} (${what})`, url: `https://www.financial-ombudsman.org.uk/decision/${ref}.pdf` }),
};

export const QUESTIONS: QuestionPage[] = [
  {
    guide: 'overdrafts',
    slug: 'claim-back-overdraft-charges',
    title: 'How to claim back overdraft charges and fees | CreditRights',
    description: 'How to get overdraft charges and fees refunded: when your bank should have stepped in, what the 2009 bank charges ruling changed, and how to claim.',
    h1: 'How to claim back overdraft charges',
    label: 'Claim back overdraft charges',
    answer: 'You can claim back overdraft interest and charges if your bank should have seen the borrowing had become a problem: you were overdrawn most of every month, your limit went up while you were struggling, or charges kept building and nobody offered help. Finding the charges high isn’t enough on its own; the Supreme Court settled that in 2009.',
    borrow: 'overdraft',
    sections: [
      {
        id: 'when',
        heading: 'When you can get overdraft charges back',
        paras: [
          'An overdraft is credit, so your bank has to lend responsibly. Since December 2019 banks have also had to watch how each customer uses their overdraft, spot repeat use and step in when someone shows signs of financial difficulty.',
          'Refunds come from that duty. If the bank kept charging you when it should have stepped in, or raised your limit when it shouldn’t have, the interest and charges from that point can be refunded. These are the patterns that most often lead to a refund:',
        ],
        points: [
          { title: 'You were in your overdraft most of every month', text: 'Your balance only went above zero for a day or two after payday, month after month.' },
          { title: 'Your limit went up while you were already using it all', text: 'Each increase was a new lending decision the bank had to get right.' },
          { title: 'Charges kept coming and nobody got in touch', text: 'A growing balance, more days overdrawn and refused payments are signs the bank should act on.' },
          { title: 'Your statements showed you were struggling', text: 'Payday loans, gambling or returned direct debits were all visible to the bank.' },
        ],
      },
      {
        id: 'fees',
        heading: 'Unarranged overdraft fees and the 2009 ruling',
        paras: [
          'In the late 2000s thousands of people tried to reclaim unarranged overdraft and returned payment fees as unfair. On 25 November 2009 the Supreme Court ruled that those charges were part of the price of a current account, so their fairness couldn’t be challenged that way. Claims made only on the grounds that the fees were too high stopped there.',
          'The rules have changed since. From April 2020 banks could no longer charge fixed daily or monthly overdraft fees, and an unarranged overdraft can cost no more than an arranged one. Claims today are about something the 2009 ruling didn’t cover: whether your bank lent responsibly and stepped in when it should have.',
        ],
      },
      {
        id: 'how',
        heading: 'How to get overdraft charges refunded',
        paras: [
          'There are two ways to claim. You can complain to your bank yourself, or use our check and we introduce your claim to a specialist who makes the complaint for you.',
        ],
        points: [
          { title: 'Work out when the problem started', text: 'Roughly when you started living in your overdraft, or when the limit went up. You don’t need statements: the bank holds them.' },
          { title: 'Complain to your bank', text: 'Say you relied on the overdraft, from when, and that you want the interest and charges refunded from the point the bank should have stepped in.' },
          { title: 'Wait up to eight weeks', text: 'The bank has eight weeks to send its final response.' },
          { title: 'Take it to the Financial Ombudsman', text: 'If you disagree with the answer, or it’s late, the ombudsman can look at it. You normally have six months from the final response.' },
        ],
      },
      {
        id: 'back',
        heading: 'What an overdraft refund looks like',
        paras: [
          'If your complaint is upheld, the bank usually refunds the interest and charges from the date it should have stepped in or shouldn’t have raised the limit, and adds interest to money paid back to you.',
          'If you’re still overdrawn, the refund normally comes off your balance first. Negative marks the bank added to your credit file because of that borrowing can be removed.',
        ],
      },
      {
        id: 'struggling',
        heading: 'If you’re struggling with your overdraft now',
        paras: [
          'Tell your bank. When a customer is in financial difficulty, the FCA expects banks to consider options such as reducing or waiving interest and charges. Our guide to what happens if you can’t pay back your overdraft explains what your bank has to do.',
        ],
      },
    ],
    faqs: [
      { q: 'What is an overdraft refund?', a: 'A refund of overdraft interest and charges your bank shouldn’t have taken, usually because it kept lending when it should have seen the overdraft had become a problem.' },
      { q: 'Can I get unarranged overdraft fees back?', a: 'Not just because they were high: the Supreme Court ruled in 2009 that their fairness couldn’t be challenged that way. They can be refunded as part of a claim that your bank should have stepped in.' },
      { q: 'Can I ask my bank to reverse overdraft fees?', a: 'Yes, you can ask at any time. If you’re in financial difficulty, the FCA expects banks to consider reducing or waiving interest and charges.' },
      { q: 'How far back can I claim overdraft charges?', a: 'Usually six years from the lending, or three years from when you realised you had cause to complain, whichever is later.' },
      { q: 'How far back can I claim bank charges?', a: 'For a complaint that your bank lent irresponsibly, usually six years from when the charges were made, or three years from when you knew (or should have known) you had cause to complain, whichever is later. That is the Financial Ombudsman’s time limit (FCA Handbook DISP 2.8). Charges challenged only as too high can’t be reclaimed on that ground since the 2009 Supreme Court ruling.' },
      { q: 'Can I claim for an account I’ve closed?', a: 'Yes. Closed accounts can still be looked at, subject to the same time limits.' },
      { q: 'Do I need my bank statements?', a: 'No. The bank holds your statements and looks at them when it reviews the complaint.' },
    ],
    sources: [SRC.repeatUse, SRC.conc5d3, SRC.uksc, SRC.april2020, SRC.conc73, SRC.fos, SRC.disp],
    checked: '2026-11-01',
  },
  {
    guide: 'overdrafts',
    slug: 'cant-pay-overdraft',
    title: 'Can’t pay back your overdraft? What happens next | CreditRights',
    description: 'What happens if you can’t pay back your overdraft, how overdrafts are repaid, what your bank must do to help, and when you can claim back the charges.',
    h1: 'Can’t pay back your overdraft?',
    label: 'Can’t pay back your overdraft',
    answer: 'An overdraft has no fixed repayment date, but your bank can ask for it back. If you can’t clear it, tell your bank: it has to treat you fairly and consider options such as reducing or waiving interest and charges. If you were stuck in your overdraft for months and the bank didn’t step in, you could also claim back the interest and charges.',
    borrow: 'overdraft',
    sections: [
      {
        id: 'repaid',
        heading: 'How an overdraft is paid back',
        paras: [
          'There are no monthly instalments. Money you pay into the account reduces what you owe, and interest is charged on the balance while you’re overdrawn. Since April 2020 each overdraft has had a single interest rate and no fixed fees.',
          'Overdrafts are usually repayable on demand. Santander’s terms, for example, say it can ask for the full amount back at any time, and that it normally gives 30 days’ notice before reducing or removing a limit. Your own bank’s overdraft terms set out what it does.',
        ],
      },
      {
        id: 'dont-pay',
        heading: 'What happens if you don’t pay your overdraft',
        paras: [
          'If you stay over your limit, or don’t repay when the bank asks, things usually escalate step by step:',
        ],
        points: [
          { title: 'The bank contacts you', text: 'It writes, texts or calls about the balance and may reduce your limit or stop further borrowing.' },
          { title: 'The account can be defaulted', text: 'A default stays on your credit file for six years from the date of default, even if you pay it off.' },
          { title: 'The debt can be passed on', text: 'The bank may pass or sell the debt to a collection agency, which then asks you to pay.' },
          { title: 'Court action is possible', text: 'As with any unpaid debt, the bank or the agency can go to court for the money.' },
        ],
      },
      {
        id: 'bank-must',
        heading: 'What your bank has to do',
        paras: [
          'FCA rules require banks to spot customers who use their overdraft repeatedly and those showing signs of financial difficulty. The bank has to tell you about the pattern, encourage you to get in touch, give you details of free debt advice and, if it carries on, set out options to reduce your use.',
          'Those options can include reducing or waiving interest and charges. A bank shouldn’t cut or remove a repeat user’s overdraft if that would cause them financial hardship.',
        ],
      },
      {
        id: 'claim',
        heading: 'You could claim back the interest and charges',
        paras: [
          'If you were overdrawn most of every month, your limit went up while you were struggling, or the bank never got in touch, the interest and charges from the point it should have stepped in can be refunded.',
          'You can claim while you still owe the overdraft. If the claim succeeds, the refund normally comes off your balance first, which can clear part or all of what you owe.',
        ],
      },
    ],
    faqs: [
      { q: 'What happens if I can’t pay my overdraft?', a: 'Tell your bank. It has to consider options such as reducing or waiving interest and charges. If the balance isn’t repaid, the account can be defaulted and the debt passed to a collection agency.' },
      { q: 'When do you have to pay back an overdraft?', a: 'There’s no fixed date, but overdrafts are usually repayable on demand. Banks normally give notice before reducing or removing a limit.' },
      { q: 'Can my bank take my overdraft away?', a: 'Yes. If you’re a repeat user, it shouldn’t remove or cut the overdraft in a way that causes you financial hardship.' },
      { q: 'How long does an overdraft default stay on my credit file?', a: 'Six years from the date of default, even if you pay the debt off.' },
      { q: 'Can I claim if I still owe money on my overdraft?', a: 'Yes. If the claim succeeds, the refund normally reduces your balance first.' },
    ],
    sources: [SRC.conc5d3, SRC.repeatUse, SRC.conc73, SRC.april2020, SRC.santander, SRC.experian, SRC.fos],
    checked: '2026-11-01',
  },
  {
    guide: 'catalogues',
    slug: 'claim-back-catalogue-interest',
    title: 'Can I claim back catalogue interest? | CreditRights',
    description: 'How to claim back interest and charges on a catalogue or shopping account: when limit increases were unaffordable, ombudsman decisions, and how to claim.',
    h1: 'Can I claim back catalogue interest?',
    label: 'Claim back catalogue interest',
    answer: 'Yes, if the account should never have been allowed to reach the limit it did. Every limit increase was a lending decision, so if your limit kept going up while you were only making minimum payments or already struggling, the interest and charges on that lending can be refunded.',
    borrow: 'catalogue',
    sections: [
      {
        id: 'when',
        heading: 'When you can claim back catalogue interest',
        paras: [
          'A catalogue or online shopping account works like a credit card for one retailer or group of retailers, so the same lending rules apply. The provider had to check the opening limit was affordable, and check again before significant increases.',
          'Claims usually involve limits that crept up while the balance stayed close to the limit. These are the patterns that most often lead to a refund:',
        ],
        points: [
          { title: 'Your limit kept going up', text: 'Several increases in a short time, especially ones you didn’t ask for.' },
          { title: 'Your balance was always close to the limit', text: 'A balance that never came down suggested you were relying on the account.' },
          { title: 'You only ever made the minimum payment', text: 'Years of minimum payments mean you paid mostly interest.' },
          { title: 'You had other debts or missed payments', text: 'Problems on your credit file were visible when the provider raised your limit.' },
        ],
      },
      {
        id: 'rules',
        heading: 'The rules catalogue providers have to follow',
        paras: [
          'Since April 2014, under the FCA’s rules, catalogue credit providers have had to assess whether you can afford the credit before opening an account or significantly raising the limit. More detailed rules on affordability checks, including looking at income and essential outgoings, followed in November 2018.',
          'From December 2018 catalogue and store card providers could not raise the limit for customers at risk of financial difficulty, and from June 2019 the persistent debt rules applied to catalogue accounts too: providers have to step in after 18 months of paying more in interest and charges than off the balance.',
        ],
      },
      {
        id: 'decisions',
        heading: 'What the ombudsman has decided',
        paras: [
          'Published Financial Ombudsman decisions show how catalogue complaints are judged. Each is decided on its own facts, so these are examples:',
        ],
        points: [
          { title: 'Grattan (Look Again), upheld', text: 'A £200 limit raised to £500 within four months in 2014. Grattan should have seen the customer was unlikely to repay sustainably, and all interest, fees and charges were to be removed.' },
          { title: 'Studio, upheld', text: 'A £200 limit opened in June 2019 and raised to £600 that November. Studio Retail Limited acted unfairly in extending credit and was told to refund all interest and charges.' },
          { title: 'Next, upheld', text: 'A NextPay limit raised from £400 to £3,000 in September 2017 without proportionate checks. Interest and charges were to be removed from that date.' },
          { title: 'Freemans, upheld', text: 'An account opened in July 2018 with a £100 limit. The customer’s credit file showed arrears and borrowing near its limits, so the lending was unfair.' },
        ],
      },
      {
        id: 'how',
        heading: 'How to claim back catalogue interest',
        paras: [
          'You can complain to the provider yourself, online or in writing, or use our check and we introduce your claim to a specialist who makes the complaint for you.',
        ],
        points: [
          { title: 'Find out who provides the credit', text: 'Several catalogue brands can belong to one provider, and one complaint can cover all of them.' },
          { title: 'Complain to the provider', text: 'Say which accounts, roughly when the limit went up, and ask for the lending to be reviewed for affordability.' },
          { title: 'Wait up to eight weeks', text: 'The provider has eight weeks to send its final response.' },
          { title: 'Take it to the Financial Ombudsman', text: 'If you disagree with the answer, or it’s late, the ombudsman can look at it. You normally have six months from the final response.' },
        ],
      },
      {
        id: 'back',
        heading: 'What a catalogue refund looks like',
        paras: [
          'If a complaint is upheld, the provider usually removes interest and charges on the part of the balance above the last fair limit, from the date of the unfair increase.',
          'If you still owe money, the refund reduces the balance first. Anything left over is paid to you with interest added, and missed payment markers from that lending can be removed.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I claim back catalogue interest online?', a: 'Yes. You can complain to the catalogue provider online, or start with our check, which takes a few minutes.' },
      { q: 'Is a catalogue account the same as a credit card?', a: 'For lending purposes, yes. It’s a running account with a limit and interest, so the same affordability rules apply.' },
      { q: 'I have accounts with several brands. Do I complain to each?', a: 'Check who provides the credit. Several brands can belong to one provider, and one complaint can cover all of them.' },
      { q: 'Can I claim for a closed catalogue account?', a: 'Yes. Closed accounts can still be looked at, subject to the time limits.' },
      { q: 'How far back can I claim catalogue interest?', a: 'Usually six years from the lending, or three years from when you realised you had cause to complain, whichever is later.' },
    ],
    sources: [SRC.cp1843, SRC.ps1819, SRC.fosBiz, SRC.fos, SRC.disp, SRC.dec('DRN-4630825', 'Grattan, upheld'), SRC.dec('DRN-4024273', 'Studio, upheld'), SRC.dec('DRN-2714912', 'Next, upheld'), SRC.dec('DRN-4938203', 'Freemans, upheld')],
    checked: '2026-11-23',
  },
  {
    guide: 'personal-loans',
    slug: 'debt-sold-to-debt-collector',
    title: 'Debt sold to a debt collector? You can still claim | CreditRights',
    description: 'Lowell or another debt collector bought your debt? You can still claim if the lending was unaffordable. Who to complain to, and what happens to the debt.',
    h1: 'Can I claim if my debt was sold to a debt collector?',
    label: 'Debt sold to a debt collector',
    answer: 'Yes. If the original lending was unaffordable, you complain to the lender that made the decision to lend, not the debt collector. If the complaint is upheld, the lender usually buys the debt back, or works with the new owner to take off the interest and charges.',
    borrow: 'loan',
    sections: [
      {
        id: 'who',
        heading: 'Who to complain to',
        paras: [
          'Financial Ombudsman decisions draw a clear line. The lender that agreed the credit was responsible for checking you could afford it. The company that bought the debt, or collects it, is responsible only for how it has handled the account since.',
          'In one decision about an account Lowell had taken over, the ombudsman said the lending assessment was the original lender’s responsibility, and Lowell didn’t have to check whether the account was irresponsibly lent when it bought it. A decision about a debt managed by Capquest said the same: the borrower could raise the lending with the original lender directly.',
        ],
      },
      {
        id: 'how',
        heading: 'How to claim when your debt has been sold',
        paras: [
          'Selling the debt doesn’t end the original lender’s responsibility for the lending. You can complain to the lender yourself, or use our check and we introduce your claim to a specialist who makes the complaint for you.',
        ],
        points: [
          { title: 'Find the original lender', text: 'Look for its name on your credit file or the collector’s letters. Our bank and lender pages show the company behind each brand.' },
          { title: 'Complain to the original lender', text: 'Say the borrowing was unaffordable, when it started, and that the debt has since been sold.' },
          { title: 'Wait up to eight weeks', text: 'The lender has eight weeks to send its final response.' },
          { title: 'Take it to the Financial Ombudsman', text: 'If you disagree with the answer, or it’s late, the ombudsman can look at it. You normally have six months from the final response.' },
        ],
      },
      {
        id: 'back',
        heading: 'What happens to the debt if you win',
        paras: [
          'In one decision about a Halifax credit card whose balance had been sold to a third party in 2022, the ombudsman upheld the complaint and said Halifax should buy the debt back. If it couldn’t, it had to work with the new owner to take the interest and charges off the account, refund anything paid above what was fairly owed, with interest, or agree an affordable way to repay the rest.',
          'Once the corrected balance is repaid, adverse information about the lending is removed from your credit file.',
        ],
      },
      {
        id: 'collector',
        heading: 'Complaints about the debt collector itself',
        paras: [
          'How a collector has chased the debt since it took over is a separate matter. That complaint goes to the collector, and the ombudsman looks at its own conduct only, not the original decision to lend.',
        ],
      },
    ],
    faqs: [
      { q: 'Lowell bought my debt. Can I still complain about the lending?', a: 'Yes. Complain to the lender that made the decision to lend. Lowell, or any other company that bought the debt, isn’t responsible for that decision.' },
      { q: 'Do I complain to the debt collector or the original lender?', a: 'About whether you could afford the lending: the original lender. About how the debt has been collected since: the collector.' },
      { q: 'What happens to my debt if the complaint is upheld?', a: 'The lender usually buys the debt back, or works with the new owner to take off the interest and charges. Anything you paid above what you fairly owed is refunded with interest.' },
      { q: 'Can I claim if the debt is paid off or closed?', a: 'Yes. Paid-off and closed accounts can still be looked at, subject to the time limits: usually six years from the lending, or three years from when you realised you had cause to complain.' },
    ],
    sources: [SRC.fos, SRC.fosBiz, SRC.disp, SRC.dec('DRN-6019198', 'account taken over by Lowell: lending is the original lender’s responsibility'), SRC.dec('DRN-4640881', 'debt managed by Capquest: raise the lending with the original lender'), SRC.dec('DRN-4486595', 'Halifax, upheld, debt sold: buy it back or work with the new owner'), SRC.dec('DRN-4588170', 'debt buyer responsible only for its own collection')],
    checked: '2026-11-23',
  },
  {
    guide: 'payday-loans',
    slug: 'claim-back-payday-loan-interest',
    title: 'Can you claim back interest on payday loans? | CreditRights',
    description: 'How to claim back payday loan interest and charges: when a lender should have stopped lending, what the ombudsman orders, and payday lenders still trading.',
    h1: 'Can you claim back interest on payday loans?',
    label: 'Claim back payday loan interest',
    answer: 'Yes, if the lender should have seen the loans weren’t affordable. That often means you were taking one loan after another, borrowing more each time, or already behind on other debts. If the ombudsman agrees, the lender refunds the interest and charges on those loans, with interest, and removes negative entries from your credit file.',
    borrow: 'loan',
    sections: [
      {
        id: 'when',
        heading: 'When you can claim back payday loan interest',
        paras: [
          'A payday or short-term lender has to check each loan is affordable before lending, and every new loan is a new lending decision. Published ombudsman decisions show the patterns that most often lead to a refund:',
        ],
        points: [
          { title: 'A new loan soon after repaying the last', text: 'In one MoneyBoat case the second loan was taken a day after the first was repaid and was seven times bigger (DRN-3433244).' },
          { title: 'Loans getting bigger or more frequent', text: 'Borrowing that grows over time can show you were relying on this kind of credit.' },
          { title: 'Several loans running at once', text: 'In a Lending Stream case the borrower had several loans running and defaults on file when the third loan was given (DRN-4305287).' },
          { title: 'Problems the lender could already see', text: 'Cashfloat’s own checks showed defaulted accounts and several open short-term loans, so it had to refund both loans (DRN-3478222).' },
        ],
      },
      {
        id: 'back',
        heading: 'What you get back',
        paras: [
          'Where the ombudsman finds a lender shouldn’t have lent, it typically says the lender should refund the interest and charges you paid, with interest. If you still owe money, interest and charges are removed first and your payments are taken off what you borrowed; anything you paid above that is refunded.',
          'The lender is also likely to be told to remove adverse information about those loans from your credit file. Often only some of the loans are upheld: in a Fernovo case the ombudsman upheld loans 9 to 11 of 17 (DRN-5912511).',
        ],
      },
      {
        id: 'how',
        heading: 'How to claim back payday loan interest',
        paras: [
          'You can complain to the lender yourself, or use our check and we introduce your claim to a specialist who makes the complaint for you.',
        ],
        points: [
          { title: 'List the loans you remember', text: 'Rough dates are enough. The lender holds the details of every loan and payment.' },
          { title: 'Complain to the lender', text: 'Say the loans weren’t affordable and ask for the interest and charges to be refunded.' },
          { title: 'Wait up to eight weeks', text: 'The lender has eight weeks to send its final response.' },
          { title: 'Take it to the Financial Ombudsman', text: 'If you disagree with the answer, or it’s late, you normally have six months from the final response.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I claim back interest on payday loans?', a: 'Yes, if the lender should have seen the loans weren’t affordable. If the complaint is upheld, the interest and charges on those loans are refunded with interest.' },
      { q: 'Can I claim if I’ve paid the loans off?', a: 'Yes. Repaid loans can still be looked at, within the ombudsman’s time limits.' },
      { q: 'How far back can I claim payday loans?', a: 'Usually six years from the lending, or three years from when you knew (or should have known) you had cause to complain, whichever is later (FCA Handbook DISP 2.8).' },
      { q: 'Will every loan be refunded?', a: 'Not always. The ombudsman often finds the first loans were fair and upholds the complaint from the point the lender should have stopped.' },
      { q: 'Do I need my old loan agreements?', a: 'No. The lender holds the records of every loan and payment.' },
    ],
    sources: [SRC.fosBiz, SRC.fos, SRC.disp, SRC.dec('DRN-3433244', 'MoneyBoat'), SRC.dec('DRN-4305287', 'Lending Stream'), SRC.dec('DRN-3478222', 'Cashfloat'), SRC.dec('DRN-5912511', 'Fernovo')],
    checked: '2026-11-30',
  },
  {
    guide: 'personal-loans',
    slug: 'claim-for-a-loan-already-paid-off',
    title: 'Can I claim for a loan I’ve already paid off? | CreditRights',
    description: 'You can complain about a loan you’ve paid off. The time limits, what you can get back on a repaid loan, and ombudsman decisions on loans already repaid.',
    h1: 'Can I claim for a loan I’ve already paid off?',
    label: 'Claim for a loan you’ve paid off',
    answer: 'Yes. Paying a loan off doesn’t stop you complaining that it was unaffordable. The time limit is usually six years from the lending, or three years from when you realised you had cause to complain, whichever is later. If the complaint is upheld, the interest and charges you paid are refunded with interest.',
    borrow: 'loan',
    sections: [
      {
        id: 'time',
        heading: 'Time limits for a paid-off loan',
        paras: [
          'The Financial Ombudsman can’t look at a complaint referred more than six years after the event complained about, or, if later, more than three years after you knew or ought reasonably to have known you had cause to complain. The six years run from the lending decision, not from when you finished paying.',
          'You also have to complain to the lender first. It has eight weeks to send a final response, and you then normally have six months to take the complaint to the ombudsman.',
        ],
      },
      {
        id: 'back',
        heading: 'What you get back on a repaid loan',
        paras: [
          'Because the loan is repaid, there’s no balance to reduce. Where a complaint is upheld, the ombudsman typically says the lender should refund the interest and charges you paid, with interest, and remove adverse information about the loan from your credit file.',
        ],
      },
      {
        id: 'decisions',
        heading: 'Decisions on loans that were already repaid',
        paras: [
          'In these published decisions the earlier loan had already been repaid. They are examples, not a guide to what you’ll get:',
        ],
        points: [
          { title: 'Cashfloat, DRN-3478222', text: 'Two loans of £500 and £1,000 in 2021; the second was approved within hours of the first being repaid. Cashfloat had to refund the interest and charges on both loans and clear the credit file.' },
          { title: 'MoneyBoat, DRN-3433244', text: 'A second loan taken a day after the first was repaid, seven times bigger. The complaint was upheld.' },
        ],
      },
      {
        id: 'how',
        heading: 'How to claim for a loan you’ve paid off',
        paras: [
          'Complain to the lender that made the loan, even if the account is closed: it still holds the records. Or use our check and we introduce your claim to a specialist who makes the complaint for you.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I claim for a loan I’ve paid off?', a: 'Yes. Repaid loans can be complained about, within the ombudsman’s time limits.' },
      { q: 'How far back can I claim for a loan?', a: 'Usually six years from the lending, or three years from when you knew (or should have known) you had cause to complain, whichever is later (FCA Handbook DISP 2.8).' },
      { q: 'What do I get back if the loan is repaid?', a: 'If the complaint is upheld, typically the interest and charges you paid, with interest, and adverse credit file entries about the loan removed.' },
      { q: 'Does this apply to old payday loans?', a: 'Yes, within the same time limits.' },
      { q: 'Do I need my old statements?', a: 'No. The lender keeps the records of the loan and your payments.' },
    ],
    sources: [SRC.disp, SRC.disp16, SRC.fosBiz, SRC.fos, SRC.dec('DRN-3478222', 'Cashfloat'), SRC.dec('DRN-3433244', 'MoneyBoat')],
    checked: '2026-11-30',
  },
  {
    guide: 'buy-now-pay-later',
    slug: 'cant-pay-buy-now-pay-later',
    title: 'What happens if you can’t pay buy now pay later? | CreditRights',
    description: 'Can’t pay Klarna, Clearpay or another buy now pay later plan? What providers must do since July 2026, free debt advice, and when you can complain.',
    h1: 'What happens if you can’t pay buy now pay later?',
    label: 'Can’t pay buy now pay later',
    answer: 'Tell the provider straight away. For plans taken out from 15 July 2026, providers must support people in financial difficulty and point them to free debt advice before ending or enforcing a plan. If the provider didn’t check you could afford the plans in the first place, you can also complain.',
    borrow: 'other',
    sections: [
      {
        id: 'first',
        heading: 'What to do first',
        paras: [
          'Contact the provider before a payment is missed if you can. Free, confidential help from a debt adviser is available through MoneyHelper’s Debt Advice Locator, online, by phone or face to face.',
          'The rules don’t require providers to report to credit reference agencies, but many report to some of them, so a missed payment may show on your credit file.',
        ],
      },
      {
        id: 'rules',
        heading: 'What providers must do since 15 July 2026',
        paras: [
          'Interest-free buy now pay later became regulated on 15 July 2026. For plans taken out from that date, the provider must support people in or close to financial difficulty, and give notice and point to free debt advice before ending or enforcing a plan.',
          'Plans taken out before 15 July 2026 aren’t covered by these rules.',
        ],
      },
      {
        id: 'complain',
        heading: 'If the plans weren’t affordable',
        paras: [
          'For plans from 15 July 2026 the provider also had to check you could afford each plan before agreeing it, including small ones. If you had several plans running, used them for essentials or already had missed payments elsewhere, you can complain that it didn’t check properly, and then go to the Financial Ombudsman.',
          'If your older plans aren’t covered, other credit you used at the same time, such as an overdraft, credit card or catalogue account, may be worth checking.',
        ],
      },
    ],
    faqs: [
      { q: 'What happens if I can’t pay Klarna or Clearpay?', a: 'Tell the provider. For plans from 15 July 2026 it must support you if you’re in financial difficulty and point you to free debt advice before ending or enforcing the plan.' },
      { q: 'Will a missed buy now pay later payment affect my credit file?', a: 'It can. The rules don’t require providers to report to credit reference agencies, but many report to some of them.' },
      { q: 'Can I complain if I couldn’t afford my plans?', a: 'Yes, for plans taken out from 15 July 2026. Complain to the provider first, then the Financial Ombudsman.' },
      { q: 'Where can I get free debt advice?', a: 'MoneyHelper’s Debt Advice Locator lists free, confidential debt advisers online, by phone and face to face.' },
    ],
    sources: [SRC.ps261, SRC.fosBnpl, SRC.debtAdvice, SRC.fosBiz, SRC.disp],
    checked: '2026-11-30',
  },
];

export const questionHref = (q: QuestionPage) => `/claim-types/${q.guide}/${q.slug}/`;
export const questionsFor = (guide: string) => QUESTIONS.filter((q) => q.guide === guide);
