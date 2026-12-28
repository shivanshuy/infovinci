import type { ContentPage } from '../types'

/**
 * Privacy policy.
 *
 * Written against what the site actually does, which was checked rather than
 * assumed: there is no analytics script, no advertising pixel, and no
 * third-party embed. The only browser storage is two `localStorage` keys for the
 * theme and the language choice, and both are functional rather than tracking.
 *
 * The hosting section describes the server truthfully (nginx access logs on a
 * single VPS) without inventing a provider name, and the affiliate section
 * explains what the outbound links do before a program is joined as well as
 * after — because a policy that only describes the current state has to be
 * rewritten the day a program is approved.
 */
const page: ContentPage = {
  slug: 'privacy-policy',
  title: 'Privacy Policy',
  description:
    'What Infovinci collects, what it does not, and how the small amount of data involved is handled.',
  updated: '2026-12-28',
  seoTitle: 'Privacy Policy — Infovinci',
  seoDescription:
    'What data Infovinci collects and why: no analytics, no advertising cookies, two local storage keys, and standard server logs.',
  seoKeywords: ['infovinci privacy policy'],
  sections: [
    {
      heading: 'The short version',
      body: 'Infovinci does not run analytics, advertising, or tracking scripts. There is no cookie banner because there are no tracking cookies to consent to. Two values are stored in your browser to remember your theme and your language, and the web server keeps ordinary access logs.',
    },
    {
      heading: 'What is stored in your browser',
      body: 'Two entries in localStorage: arkmind-theme remembers whether you chose the light or dark theme, and infovinci-locale remembers your language. Neither is sent to a server, neither identifies you, and clearing your browser storage removes both. The site keeps working if you block storage entirely — it simply forgets your preferences between visits.',
    },
    {
      heading: 'Server logs',
      body: 'The site is served by nginx on a single server, which records the standard request log: the IP address that made the request, the time, the URL, the response code, and the browser’s user-agent string. These logs exist to keep the site running and to spot abuse. They are not combined with anything else, not used to build profiles, and rotated on a schedule.',
    },
    {
      heading: 'What is not collected',
      body: 'No analytics product, no advertising network, no social embed, no session recording, and no cross-site identifier. There is no account system, so there is nothing to sign up for and no password stored. The site does not ask for your name, address, or payment details.',
    },
    {
      heading: 'Affiliate links',
      body: 'Some outbound links are affiliate links. When you click one you leave Infovinci and arrive at the merchant, who sets their own cookies and follows their own privacy policy from that point. The merchant may record that the visit came from Infovinci. Infovinci itself receives reports of clicks and commissions in aggregate — how many, not who.',
    },
    {
      heading: 'Email',
      body: 'If you write to the contact address, your message and your email address arrive in a normal mailbox and are kept so the conversation can continue. They are not added to a mailing list and are not sold or shared.',
    },
    {
      heading: 'Your rights',
      body: 'Because so little is collected, most requests resolve quickly. You can ask what is held about you, ask for it to be deleted, or object to it being processed. Write to the contact address and say what you need. If you are in the EU or UK, you also have the right to complain to your local data-protection authority.',
    },
    {
      heading: 'Children',
      body: 'The site is written for adults making purchase decisions. It is not directed at children and does not knowingly collect information from them.',
    },
    {
      heading: 'Changes to this policy',
      body: 'If the site starts using analytics or joins a program that changes what is collected, this page is updated before the change goes live, and the date at the top moves with it.',
    },
    {
      heading: 'Contact',
      body: 'Privacy questions go to shiv.orian@gmail.com. Say “privacy” in the subject line and it will be handled first.',
    },
  ],
}

export default page
