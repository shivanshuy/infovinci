import type { ContentGuide } from '../types'

/**
 * Keyword research, worked end to end on a real article.
 *
 * The running example is this site's own React + Vite SEO guide, so every
 * figure quoted here can be checked against the page it describes. Numbers that
 * came from a specific research session are labelled as such and marked with
 * the caveat that the country and date were not recorded — an estimate without
 * a source is a rumour, and the article says so rather than presenting it as
 * fact.
 */
const guide: ContentGuide = {
  slug: 'keyword-research-free-tools',
  title: 'How to Do Keyword Research with Free Tools: A Step-by-Step Guide',
  summary:
    'Find the keywords worth writing for, judge whether you can rank, and turn the list into an outline — using only free tools, worked through on a real React SEO article.',
  dateISO: '2026-12-28',
  category: 'foundations',

  seoTitle: 'How to Do Keyword Research with Free Tools: Step-by-Step Guide',
  seoDescription:
    'Learn how to do keyword research with free tools. Find keywords, evaluate competition, and plan blog content using a practical React SEO example.',
  seoKeywords: [
    'free keyword research tools',
    'keyword research for beginners',
    'how to do keyword research',
    'free SEO keyword research',
  ],

  sections: [
    {
      heading: 'What keyword research actually is',
      body: 'Keyword research is the process of finding out which words people type into Google, then deciding which of those you can realistically rank for. It is a filter, not a list: the output is a small set of terms you have chosen to target, and the reasons you chose them.',
      blocks: [
        {
          kind: 'p',
          text: 'Keyword research is the process of finding out which words people type into Google, then deciding which of those you can realistically rank for. It is a filter, not a list — the useful output is a small set of terms you have chosen to target, and the reason you chose each one.',
        },
        {
          kind: 'p',
          text: 'Take a guide about React SEO. People reach that topic through several different phrasings, and each one is a slightly different reader:',
        },
        {
          kind: 'list',
          items: [
            'react seo — the broad topic',
            'seo in react — someone already using React, asking what to do',
            'react vite seo — a narrower reader with a specific build setup',
            'react seo friendly — someone checking whether React is even viable',
            'react seo meta tags — a reader who has moved on to implementation',
          ],
        },
        {
          kind: 'p',
          text: 'Those five phrases are not five articles. They are one article with a shape: the broad term supplies the title, the specific term supplies the scope, and the long-tail phrases become sections.',
        },
        {
          kind: 'figure',
          name: 'seed-fan',
          caption:
            'One topic, five searches. Each phrasing is a slightly different reader, which is why they become sections rather than five separate posts.',
        },
        {
          kind: 'note',
          title: 'The point of the exercise',
          text: 'Research exists to stop you writing a good article nobody searches for. It cannot make a thin article rank, and no keyword guarantees traffic.',
        },
      ],
    },
    {
      heading: 'The free tools worth using',
      body: 'Five tools cover the whole process, and four of them are free without a trial. Paid suites add convenience and larger result sets, not a different method.',
      blocks: [
        {
          kind: 'table',
          head: ['Tool', 'Best for', 'Free access'],
          rows: [
            [
              { text: 'Ahrefs Keyword Generator', href: 'https://ahrefs.com/keyword-generator' },
              'Related keywords, volume and difficulty estimates',
              'Limited results',
            ],
            [
              { text: 'Semrush', href: 'https://www.semrush.com/analytics/keywordoverview/' },
              'Keyword variations, difficulty and intent',
              'Limited free access',
            ],
            [
              { text: 'Google Trends', href: 'https://trends.google.com/' },
              'Relative search interest and related queries',
              'Free',
            ],
            [
              { text: 'Google Search', href: 'https://www.google.com/' },
              'Autocomplete suggestions and the competing pages',
              'Free',
            ],
            [
              { text: 'Google Search Console', href: 'https://search.google.com/search-console' },
              'Your actual queries, clicks and impressions',
              'Free, for your own site',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'Ahrefs, Google Search, Google Trends and Search Console are enough to start. Semrush is a useful second opinion because it estimates independently — which matters most when a number looks surprising.',
        },
        {
          kind: 'figure',
          name: 'research-loop',
          caption:
            'The whole process is a loop, not a line. The fourth step tells you which questions the first step should have asked.',
        },
        {
          kind: 'note',
          title: 'A caveat about free tiers',
          text: 'Free plans cap how many results and reports you can pull, and the caps change. If a tool stops mid-research, that is a quota, not a signal that the keyword has no data.',
          warn: true,
        },
      ],
    },
    {
      heading: 'Step 1 — Start from seed keywords',
      body: 'A seed keyword is the plain-language version of your topic. You are not looking for the perfect phrase yet; you are looking for the words a reader would actually type.',
      blocks: [
        {
          kind: 'p',
          text: 'Suppose the article you want to write is called "How to Enable SEO on a React + Vite Website". That is a title, not a search term. The seeds behind it are shorter:',
        },
        {
          kind: 'list',
          items: ['react seo', 'react vite seo', 'seo in react', 'vite seo'],
        },
        {
          kind: 'p',
          text: 'Search each one on its own. A full sentence-shaped title often reports little or no volume, while the short phrases inside it carry real demand. The title is what you write; the seeds are what you research.',
        },
      ],
    },
    {
      heading: 'Step 2 — Expand into related keywords',
      body: 'Seeds tell you the topic. Expansion tells you the sections. Run each seed through a keyword generator and note what comes back.',
      blocks: [
        { kind: 'h3', text: 'With Ahrefs Keyword Generator' },
        {
          kind: 'list',
          ordered: true,
          items: [
            'Open the free Ahrefs Keyword Generator.',
            'Enter react seo.',
            'Select the country you are writing for.',
            'Review the suggestions and whatever metrics the free tier shows.',
            'Repeat for react vite seo and vite seo.',
          ],
        },
        { kind: 'h3', text: 'Cross-check with Semrush' },
        {
          kind: 'p',
          text: 'Run the same phrases through the Semrush keyword tool. Use the same country in both, or the comparison is meaningless — volume is always country-specific.',
        },
        { kind: 'h3', text: 'Mine Google autocomplete' },
        {
          kind: 'p',
          text: 'Type partial phrases into Google and read the suggestions: "how to make react", "react seo meta". These are real queries people complete, which makes them a good source of long-tail questions. Autocomplete gives you no volumes, only existence — treat it as a source of section ideas, not as demand data.',
        },
        {
          kind: 'note',
          title: 'What "long tail" buys you',
          text: 'A long-tail phrase has less volume and less competition. For a new site that trade is usually worth taking, because a page that ranks for nothing earns nothing.',
        },
      ],
    },
    {
      heading: 'Step 3 — Read volume, difficulty and intent',
      body: 'Three numbers decide whether a keyword is worth your time. None of them is a verdict on its own.',
      blocks: [
        {
          kind: 'table',
          head: ['Metric', 'What it tells you'],
          rows: [
            ['Search volume', 'Estimated average monthly searches in the selected country'],
            ['Keyword difficulty (KD)', 'An estimate of how hard the top organic results are to displace'],
            ['Search intent', 'What the person searching is trying to accomplish'],
          ],
        },
        {
          kind: 'figure',
          name: 'metrics-panel',
          caption:
            'Three readouts, and one of them is often N/A. Missing data is missing data — it is not a zero.',
        },
        { kind: 'h3', text: 'Volume is a proxy for demand, not for fit' },
        {
          kind: 'p',
          text: '"SEO" has enormous volume and almost no chance of ranking for a new site, and most of its traffic wants something other than a React tutorial. "React Vite SEO" is a fraction of the size and a far better match. There is no minimum volume a keyword must clear — a focused article can collect traffic from a dozen related searches at once.',
        },
        { kind: 'h3', text: 'Difficulty is an estimate, not a gate' },
        {
          kind: 'p',
          text: 'A low KD is encouraging; it is not permission to skip the next step. Ahrefs and Semrush compute difficulty with different inputs, so their scores are not interchangeable. When a tool shows N/A, it means the metric is missing — not that difficulty is zero. Look at the actual search results before you decide.',
        },
        { kind: 'h3', text: 'Intent decides whether you can serve the query at all' },
        {
          kind: 'table',
          head: ['Keyword', 'Likely intent', 'A tutorial serves it?'],
          rows: [
            ['react seo', 'Learn how SEO works in React', 'Yes'],
            ['react seo meta tags', 'Learn how to configure metadata', 'Yes'],
            ['react seo services', 'Hire someone', 'No — that is a commercial query'],
          ],
        },
        {
          kind: 'p',
          text: 'A technical tutorial fits the first two and should not try to fit the third. Chasing a query your page cannot satisfy is how sites end up with traffic that never converts.',
        },
      ],
    },
    {
      heading: 'Worked example: what the research actually returned',
      body: 'For this article, the React SEO seeds were run through the Ahrefs free keyword generator. The reported labels were as follows.',
      blocks: [
        {
          kind: 'table',
          head: ['Keyword', 'Reported difficulty', 'Reported volume'],
          rows: [
            ['react seo', 'Easy', '>100'],
            ['react seo friendly', 'N/A', '<100'],
            ['react seo optimization', 'N/A', '<100'],
            ['react seo meta tags', 'N/A', '<100'],
          ],
        },
        {
          kind: 'note',
          title: 'These numbers are not reproducible as stated',
          text: 'The country and the collection date were not recorded during that session, so the figures above are a record of what the tool displayed, not a citable measurement. Anyone repeating the search in a different market, or a month later, should expect different numbers. Record the country and date every time — this is the single most common flaw in keyword write-ups.',
          warn: true,
        },
        {
          kind: 'p',
          text: 'Read what the table is really saying: one phrase has a difficulty estimate and a volume bucket, and three have neither. That is not evidence of zero demand. It means the free tier did not surface a metric for those phrases, which is the normal state for long-tail queries.',
        },
        {
          kind: 'p',
          text: 'The practical conclusion was modest. "React seo" looked worth treating as the topic. The specific phrases were kept as section ideas rather than as separate targets, because none of them had a number solid enough to plan around.',
        },
      ],
    },
    {
      heading: 'Step 4 — Read the actual search results',
      body: 'No tool tells you what the competition is. Google does, for free, in one search. This step matters more than the metrics, and it is the one most people skip.',
      blocks: [
        {
          kind: 'p',
          text: 'Search your strongest candidates — react seo, react vite seo, how to make react seo friendly — and read the first page of organic results as a reader would.',
        },
        {
          kind: 'figure',
          name: 'serp-read',
          caption:
            'The results page tells you what the competition is. No keyword tool does this for free, and it takes one search.',
        },
        {
          kind: 'list',
          items: [
            'Are the results tutorials, official documentation, or agency service pages?',
            'Do they cover React generally, or Vite specifically?',
            'Do they show working examples, or only describe the concepts?',
            'Which questions do they leave unanswered that you could answer properly?',
          ],
        },
        {
          kind: 'p',
          text: 'That last question is the one that produces an article. If every result is a generic React SEO overview and none shows a Vite configuration, then a Vite-specific implementation guide has a reason to exist. If three strong results already cover exactly that, the honest answer is to pick a different angle.',
        },
        {
          kind: 'note',
          title: 'The uncomfortable version',
          text: 'If the first page already answers the query well, the correct move is to write something else. "More thorough" is rarely enough on its own — you need a reader the existing results serve badly.',
        },
      ],
    },
    {
      heading: 'Compare interest over time with Google Trends',
      body: 'Trends shows relative interest, not search volume. Compare react seo against vite seo over the past twelve months in one country.',
      blocks: [
        {
          kind: 'p',
          text: 'The scale runs 0–100 and is relative to the comparison you entered. A score of 100 marks the peak interest within that set — it does not mean 100 searches, and the same keyword can score differently in a different comparison. Small phrases often return "not enough data", which is expected rather than a failure.',
        },
        {
          kind: 'p',
          text: 'What Trends is genuinely good for: spotting a term that is rising while a competitor article is stale, and spotting one that is dying before you invest a week in it.',
        },
      ],
    },
    {
      heading: 'Step 5 — Choose keywords and build the outline',
      body: 'Now assign one role to each phrase. The point is that every keyword on the list has a job, and no two keywords are doing the same job.',
      blocks: [
        {
          kind: 'table',
          head: ['Role', 'Keyword'],
          rows: [
            ['Primary topic', 'React SEO'],
            ['Specific target', 'React Vite SEO'],
            ['Related phrase', 'SEO in React'],
            ['Supporting section', 'React SEO meta tags'],
            ['Supporting section', 'React prerendering'],
          ],
        },
        {
          kind: 'p',
          text: 'The broad term points the title at a topic people search for. The narrow term scopes the article to a setup that generic guides skip. The long-tail phrases become headings.',
        },
        {
          kind: 'figure',
          name: 'keyword-to-outline',
          caption:
            'Every keyword gets a job. When two phrases want the same job, one of them is a section, not a second article.',
        },
        { kind: 'h3', text: 'Write the title and description' },
        {
          kind: 'list',
          items: [
            'Title: React SEO: How to Make Your App SEO-Friendly with Vite',
            'URL: /react-vite-seo',
            'Meta description: Learn how to make your React app SEO-friendly with Vite using page metadata, prerendering, sitemaps, and Google Search Console.',
          ],
        },
        {
          kind: 'p',
          text: 'The description is 123 characters, comfortably inside the roughly 155 a result shows before truncating. That matters more than it looks: a description cut mid-word reads as carelessness and costs clicks.',
        },
        { kind: 'h3', text: 'Turn the phrases into sections' },
        {
          kind: 'list',
          items: [
            'H1 — React SEO: How to Make Your App SEO-Friendly with Vite',
            'H2 — Is React SEO-Friendly? (H3: how React renders; H3: how Google processes JavaScript)',
            'H2 — How to improve SEO with React and Vite (H3: titles and descriptions; H3: canonical URLs; H3: sitemaps; H3: prerendering)',
            'H2 — Check your pages in Google Search Console',
            'H2 — Common React SEO mistakes',
          ],
        },
        {
          kind: 'p',
          text: 'One article can rank for several related searches at once, which is why the supporting phrases become headings instead of separate posts. A section is worth adding when it answers a question the reader actually has — not because a keyword exists.',
        },
        { kind: 'h3', text: 'Before you publish' },
        {
          kind: 'list',
          items: [
            'One descriptive title and one main heading, and they agree',
            'An accurate meta description that fits without truncating',
            'Original examples rather than paraphrased documentation',
            'Links to related articles and to credible primary sources',
            'Keywords used where they belong in the sentence, never stuffed',
          ],
        },
      ],
    },
    {
      heading: 'Step 6 — Publish, then measure in Search Console',
      body: 'Research predicts; Search Console measures. The published page tells you which queries it actually appeared for, and that is better data than any estimate.',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Verify the site property if you have not already.',
            'Open URL Inspection and enter the article URL.',
            'Request indexing, if the option is offered.',
            'Submit the sitemap under Sitemaps.',
            'Open Performance → Search results.',
            'Filter by the article URL, then look at the Queries tab.',
          ],
        },
        {
          kind: 'table',
          head: ['Metric', 'What it means'],
          rows: [
            ['Impressions', 'How often your result appeared for a query'],
            ['Clicks', 'How often someone chose it'],
            ['CTR', 'Clicks divided by impressions'],
            ['Average position', 'Where your topmost result usually sat'],
          ],
        },
        {
          kind: 'p',
          text: 'Read the Queries tab as new research. A query that earns impressions while your article covers it only briefly is the clearest signal you will get: the demand is proven, and the page is not yet answering it. Add the section.',
        },
        {
          kind: 'figure',
          name: 'measure-loop',
          caption:
            'Search Console closes the loop. Impressions for a query you only half answered are the next article’s outline.',
        },
        {
          kind: 'note',
          title: 'Give it time',
          text: 'Google can take days or weeks to crawl, render and index a page. Requesting indexing asks for a re-crawl; it does not promise a ranking, and a page that ranks badly is not proof the research was wrong.',
          warn: true,
        },
      ],
    },
    {
      heading: 'Keyword research for a brand-new site',
      body: 'A new domain has no authority to lean on, so the strategy changes from "which keyword is biggest" to "which question can I answer best".',
      blocks: [
        {
          kind: 'list',
          items: [
            'Prioritise relevance over volume. A hundred readers who want exactly this beat ten thousand who wanted something else.',
            'Look for gaps in the pages that already rank — a missing example, an outdated version number, an unanswered edge case.',
            'Treat difficulty as a hint. Open the top results and judge them yourself; a high score with weak results is an opening.',
            'Split deep topics into their own articles. A React SEO guide can link out to dedicated pages on metadata and on prerendering when each deserves more than a section.',
            'Let Search Console do the second round of research. Real impressions reveal queries no keyword tool would have suggested.',
          ],
        },
      ],
    },
    {
      heading: 'A keyword research template',
      body: 'Keep the comparison in a spreadsheet. The fields below are the minimum that makes a keyword decision reviewable later, when you have forgotten why you chose it.',
      blocks: [
        {
          kind: 'list',
          items: [
            'keyword — the exact phrase',
            'country — volume is always market-specific',
            'source — which tool reported it',
            'date — when you collected it; estimates drift',
            'volume — as reported, including the bucket if that is all you get',
            'difficulty — as reported, or N/A with a note',
            'intent — informational, commercial, navigational',
            'priority — your decision, and why',
            'notes — what the search results showed',
          ],
        },
        {
          kind: 'p',
          text: 'The date and country columns are the ones people leave out and later regret. Without them the sheet is a list of numbers with no way to tell whether they still mean anything.',
        },
      ],
    },
    {
      heading: 'Common keyword research mistakes',
      body: 'Most of these cost a week of writing rather than a technical fix, which is why they are worth naming.',
      blocks: [
        {
          kind: 'list',
          items: [
            'Chasing the biggest volume. Broad terms bring readers who wanted something else, and they are the hardest to rank for.',
            'Researching only the full title. The short phrases inside a title are where the demand usually is.',
            'Reading N/A as zero. Missing data is missing data.',
            'Ignoring intent. A tutorial cannot satisfy someone looking to hire an agency.',
            'Repeating the keyword. Write it where it belongs and stop; stuffing reads badly and helps nothing.',
            'Publishing overlapping posts. Two thin articles competing for one query are worse than one good article — merge them.',
          ],
        },
      ],
    },
    {
      heading: 'Frequently asked questions',
      body: 'Short answers to the questions this process raises most often.',
      blocks: [
        { kind: 'h3', text: 'Can I do keyword research for free?' },
        {
          kind: 'p',
          text: 'Yes. Free keyword generators, Google Search, Trends and Search Console cover the whole loop: find phrases, judge competition, plan an outline, measure results. Paid plans add larger result sets and more metrics, not a different method.',
        },
        { kind: 'h3', text: 'Should I target a keyword with no reported volume?' },
        {
          kind: 'p',
          text: 'Sometimes. If the phrase describes a specific problem your reader has, the absence of a volume estimate says more about the tool than about the demand. Check the search results and related suggestions before deciding.',
        },
        { kind: 'h3', text: 'Why do Ahrefs and Semrush disagree on volume?' },
        {
          kind: 'p',
          text: 'Different data sources and different estimation models. Country, update date and the exact phrasing also move the number. Treat any single figure as an estimate with a wide error bar, and use the two tools to sanity-check each other rather than to find a "true" value.',
        },
        { kind: 'h3', text: 'Can one article rank for many keywords?' },
        {
          kind: 'p',
          text: 'Yes — this is the normal case for a well-organised article. Group related phrases under one clear reader goal rather than splitting them into near-duplicate posts.',
        },
        { kind: 'h3', text: 'How many keywords should one article target?' },
        {
          kind: 'p',
          text: 'One primary phrase and a handful of supporting ones that become headings. If the list keeps growing past that, it is usually a sign the topic wants to be two articles.',
        },
      ],
    },
    {
      heading: 'Conclusion',
      body: 'Keyword research connects what you can explain to what people are asking. Start with seeds, expand them, judge volume, difficulty and intent, then read the actual results before committing.',
      blocks: [
        {
          kind: 'p',
          text: 'The sequence matters less than the last step. Tools produce estimates, and estimates are only worth acting on when the search results agree with them. When the two disagree, believe the results page.',
        },
        {
          kind: 'p',
          text: 'The strongest starting point is still a topic you understand well enough to explain with your own examples. No keyword, title or tool guarantees a top ranking — research improves your odds, it does not remove the uncertainty.',
        },
      ],
    },
  ],
}

export default guide
