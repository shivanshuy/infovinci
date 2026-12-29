import type { ContentReview } from '../types'

/**
 * EMEET C960 Ultra review.
 *
 * A hands-on review of a webcam the author bought and uses, so the voice is
 * first person and the claims are limited to what a desk user can actually
 * observe: build, the shutter, resolution options, setup. No lab numbers are
 * invented — where a figure comes from EMEET's own specification it says so,
 * and where something is a limitation of the category (no HDR, 4K capped at
 * 30 fps) it is stated as such rather than discovered.
 *
 * The three photographs are the author's own, which is the point: a review of a
 * physical object needs pictures of that object.
 */
const review: ContentReview = {
  slug: 'emeet-c960-ultra',
  category: 'webcams',
  subject: 'EMEET C960 Ultra',
  headline: 'EMEET C960 Ultra Review: A Beautiful 4K Webcam with a Privacy Shutter',
  score: 4.5,
  reviewedOn: '2026-12-29',
  testedHours: null,
  author: 'Infovinci editorial',
  summary:
    'A 4K webcam that looks as good on the desk as it performs on a call, with a physical privacy shutter that more cameras should copy.',
  nickname: 'The desk camera',

  seoTitle: 'EMEET C960 Ultra Review: 4K Webcam with Privacy Shutter',
  seoDescription:
    'My EMEET C960 Ultra review covers its premium design, physical privacy shutter, 4K video, autofocus, and key pros and cons.',
  seoKeywords: [
    'EMEET C960 Ultra review',
    'EMEET C960 Ultra webcam',
    '4K webcam with privacy shutter',
    'EMEET C960 Ultra design',
  ],

  pros: [
    'Beautiful premium design with an aluminium-alloy body',
    'Built-in physical privacy shutter you rotate by hand',
    '4K at 30 FPS, and 1080p at 60 FPS for smoother motion',
    'Phase detection autofocus that holds focus without hunting',
    'Monitor clip and a 1/4-inch tripod mount in the box',
  ],
  cons: [
    'No HDR on the standard C960 Ultra',
    '4K recording is capped at 30 FPS',
    'Windows on ARM is not officially supported',
    '4K is more resolution than a basic video call needs',
  ],

  method:
    'Bought the C960 Ultra for a personal desk and used it for video meetings, screen recordings, and still capture over several weeks. Judgements on build, the shutter, autofocus behaviour, and setup come from that use; resolution and sensor figures come from EMEET’s published specification and are labelled as such.',

  useCases: [],

  scores: { price: 4, reliability: 5, docs: 4, support: 4 },
  scoreLabels: {
    price: 'Value',
    reliability: 'Build',
    docs: 'Features',
    support: 'Software',
  },

  specs: [
    { label: 'Video resolution', value: '4K UHD at 30 FPS' },
    { label: 'Full HD recording', value: '1080p at 60 FPS' },
    { label: 'Sensor', value: '1/1.5-inch Sony CMOS' },
    { label: 'Autofocus', value: 'Phase detection (PDAF)' },
    { label: 'Field of view', value: '73°' },
    { label: 'Microphones', value: 'Dual built-in' },
    { label: 'Privacy shutter', value: 'Physical rotating shutter' },
    { label: 'Connectivity', value: 'USB-C' },
    { label: 'Mounting', value: 'Monitor clip and tripod' },
    { label: 'Software', value: 'EMEET STUDIO' },
    { label: 'Compatibility', value: 'Windows and macOS' },
  ],

  relatedGuideSlugs: ['how-to-read-a-spec-sheet'],

  sections: [
    {
      heading: 'What this review covers',
      body: 'The headline numbers are in the table above. Everything below is what those numbers mean at a desk.',
      blocks: [
        {
          kind: 'p',
          text: 'I bought the EMEET SmartCam C960 Ultra for my own desk and have been using it for meetings and recordings since. Two things stood out before I ever opened a video file: how it looks sitting on a monitor, and the fact that it has a shutter you turn by hand.',
        },
        {
          kind: 'p',
          text: 'It is a webcam that looks as good on your desk as its specifications suggest it should perform. Here is what that means in practice.',
        },
        {
          kind: 'note',
          title: 'Where the figures come from',
          text: 'The specification table above is EMEET’s own published data, not measurements I took. I have no lab to time a sensor against, and repeating a manufacturer’s number as if I had verified it would make the rest of this review less trustworthy, not more.',
        },
      ],
    },
    {
      heading: '1. Premium design — one of my favourite features',
      body: 'The first thing that stood out was the design. An aluminium-alloy body, a large circular lens, and a thin red ring around it.',
      blocks: [
        {
          kind: 'p',
          text: 'The C960 Ultra has a sleek aluminium-alloy body, a prominent circular lens, and a subtle red accent around the lens housing. Together those details give it a distinctive, premium appearance that most webcams at any price do not bother with.',
        },
        {
          kind: 'photo',
          src: '/photos/emeet-c960-ultra.jpg',
          alt: 'The EMEET C960 Ultra webcam clipped to the top edge of a monitor, with its lens open and the red ring around the housing visible',
          caption:
            'On the monitor, where it spends most of its life. The clip grips a thin bezel without marking it.',
        },
        {
          kind: 'p',
          text: 'I have always appreciated technology that complements a clean desk setup, and this webcam fits that aesthetic. Its compact body looks elegant on a monitor, and the 1/4-inch tripod mount underneath gives you positioning options beyond the clip.',
        },
        {
          kind: 'p',
          text: 'If the appearance of your workstation matters to you — and for a camera that sits in your eyeline all day, it reasonably might — the C960 Ultra is particularly appealing.',
        },
      ],
    },
    {
      heading: '2. Physical privacy shutter — a small detail that makes a big difference',
      body: 'The built-in shutter is probably my favourite feature. You rotate it by hand to cover the lens, and you can see that it is covered.',
      blocks: [
        {
          kind: 'p',
          text: 'The built-in privacy shutter is probably my favourite feature of the whole device. You rotate it manually to cover the camera lens whenever you are finished with a meeting or a recording.',
        },
        {
          kind: 'photo',
          src: '/photos/emeet-c960-ultra-shutter-open.jpg',
          alt: 'Close-up of the EMEET C960 Ultra with the privacy shutter open, showing the glass lens inside the ridged circular housing',
          caption:
            'Shutter open. The glass sits inside a ring of concentric ridges, with the red accent just inside the rim.',
          narrow: true,
        },
        {
          kind: 'photo',
          src: '/photos/emeet-c960-ultra-shutter-closed.jpg',
          alt: 'Close-up of the EMEET C960 Ultra with the privacy shutter closed, two dark plastic blades meeting over the lens',
          caption:
            'Shutter closed. Two blades meet across the middle and the lens is completely covered.',
          narrow: true,
        },
        {
          kind: 'p',
          text: 'I love the simplicity of this approach. You can leave the webcam connected to your computer and physically cover the lens when you want privacy. There is something reassuring about being able to see that the lens is covered — a software toggle asks you to trust an indicator light, whereas this asks you to trust your eyes.',
        },
        {
          kind: 'p',
          text: 'The shutter is especially useful if your webcam stays on your monitor throughout the working day, which is exactly where mine lives.',
        },
        {
          kind: 'note',
          title: 'The shutter covers the lens, not the microphone',
          text: 'Microphone access is controlled separately, in your operating system or your meeting app. A physical shutter is a camera control; it does nothing to the two microphones on this device.',
          warn: true,
        },
      ],
    },
    {
      heading: '3. 4K video and autofocus',
      body: 'Two useful recording modes, a Sony sensor, and phase detection autofocus.',
      blocks: [
        {
          kind: 'p',
          text: 'The C960 Ultra supports two particularly useful recording modes:',
        },
        {
          kind: 'list',
          items: [
            '4K at 30 FPS — for detailed video, and for the flexibility to crop a recording and still have resolution left over.',
            '1080p at 60 FPS — for smoother motion during demonstrations, screen recordings, and anything where movement matters more than pixel count.',
          ],
        },
        {
          kind: 'p',
          text: 'It uses a 1/1.5-inch Sony CMOS sensor with an f/1.8 aperture and phase detection autofocus. Phase detection is the detail worth knowing about: it focuses by comparing two views rather than hunting back and forth, so the camera settles instead of breathing in and out while you talk.',
        },
        {
          kind: 'p',
          text: 'Those features make it an interesting option for developers recording tutorials, professionals attending video meetings, and creators producing product demonstrations.',
        },
        {
          kind: 'note',
          title: 'Your meeting app may not send 4K',
          text: 'Conferencing applications often transmit video at a lower resolution than the camera supports. The 4K sensor still helps — it gives the app more to work with when it crops or downsamples — but do not expect a 4K picture in a group call.',
        },
      ],
    },
    {
      heading: '4. Easy setup and built-in microphones',
      body: 'Plug and play over USB, two microphones, and an adapter in the box.',
      blocks: [
        {
          kind: 'p',
          text: 'The C960 Ultra supports plug-and-play operation over USB. To get started:',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            'Connect the webcam to your computer.',
            'Open your video conferencing or recording application.',
            'Select the C960 Ultra as your camera.',
            'Adjust image settings in EMEET STUDIO if needed.',
          ],
        },
        {
          kind: 'p',
          text: 'It also includes two built-in microphones and a USB-C to USB-A adapter, which matters more than it sounds: plenty of desktop machines still only have USB-A, and an adapter in the box is one less thing to order.',
        },
        {
          kind: 'p',
          text: 'For everyday meetings, having a camera and microphones in one device keeps a desk setup simple. If you already own a dedicated microphone, the built-in pair is a convenience rather than a replacement.',
        },
      ],
    },
    {
      heading: 'EMEET C960 Ultra price in India',
      body: 'What I actually paid, and where. Prices move, so the figure is dated rather than presented as the current rate.',
      blocks: [
        {
          kind: 'table',
          head: ['Detail', 'Value'],
          rows: [
            ['Price paid', '₹9,539.00'],
            ['Retailer', 'Amazon India'],
            ['Order placed', '24 December 2026'],
          ],
        },
        {
          kind: 'p',
          text: 'That is the full amount charged, including any tax Amazon collected at checkout. I have not added shipping, a warranty extension, or an accessory to it, so the figure is the camera and nothing else.',
        },
        {
          kind: 'note',
          title: 'Check the price before you buy',
          text: 'Electronics pricing on Amazon India moves with sales, coupons, and seller stock, so ₹9,539 is what I paid in late December 2026, not a promise about today. Open the current listing before you decide.',
        },
      ],
    },
    {
      heading: 'Pros and cons',
      body: 'What works, and what does not.',
      blocks: [
        {
          kind: 'table',
          head: ['Pros', 'Cons'],
          rows: [
            ['Beautiful premium design', 'No HDR support on the standard C960 Ultra'],
            ['Built-in physical privacy shutter', '4K recording is limited to 30 FPS'],
            ['4K video and 1080p at 60 FPS', 'Windows on ARM is not officially supported'],
            ['Phase detection autofocus', '4K may be unnecessary for basic calls'],
            ['Flexible monitor and tripod mounting', ''],
          ],
        },
        {
          kind: 'p',
          text: 'None of the cons are defects. They are the trade-offs of the model: 4K at 30 FPS is the norm at this price, HDR is the step up to the next model, and a basic video call genuinely does not need a 4K sensor.',
        },
      ],
    },
    {
      heading: 'Who should buy the EMEET C960 Ultra?',
      body: 'It suits people who spend their day on camera, and it is more camera than an occasional caller needs.',
      blocks: [
        {
          kind: 'p',
          text: 'I would recommend considering it if you are:',
        },
        {
          kind: 'list',
          items: [
            'A remote professional who attends regular video meetings.',
            'A developer recording coding tutorials.',
            'A content creator who wants a dedicated 4K webcam.',
            'A desk setup enthusiast who values premium design.',
            'A privacy-conscious user who prefers a physical camera cover.',
          ],
        },
        {
          kind: 'p',
          text: 'If you only make occasional video calls, a basic 1080p webcam may be enough. The shutter and the body are lovely, but they are not what a twice-a-month call needs.',
        },
      ],
    },
    {
      heading: 'Is the EMEET C960 Ultra worth it?',
      body: 'A considered yes, for the right desk.',
      blocks: [
        {
          kind: 'p',
          text: 'I’m very happy with my initial purchase of the EMEET SmartCam C960 Ultra. Its elegant design and physical privacy shutter stand out to me, while its 4K resolution and autofocus make it an attractive option for work and content creation.',
        },
        {
          kind: 'p',
          text: 'The shutter is a feature I would love to see on more webcams. Along with the C960 Ultra’s premium appearance, it makes the device a particularly welcome addition to my workspace.',
        },
        {
          kind: 'p',
          text: 'If you’re looking for a dedicated webcam that combines a premium appearance with practical features, the C960 Ultra is worth considering.',
        },
      ],
    },
    {
      heading: 'Frequently asked questions',
      body: 'Short answers to the questions this camera raises most often.',
      blocks: [
        { kind: 'h3', text: 'Does the EMEET C960 Ultra have a privacy shutter?' },
        {
          kind: 'p',
          text: 'Yes. It has a built-in physical shutter that you rotate manually to cover the lens. It covers the camera only; the microphones are controlled separately.',
        },
        { kind: 'h3', text: 'Does the EMEET C960 Ultra support 4K?' },
        {
          kind: 'p',
          text: 'Yes. It supports 4K at 30 FPS and Full HD at up to 60 FPS.',
        },
        { kind: 'h3', text: 'Does it work with Zoom and Microsoft Teams?' },
        {
          kind: 'p',
          text: 'Yes. EMEET lists both among its supported applications, and the camera appears as a standard USB video device in either.',
        },
        { kind: 'h3', text: 'Does the EMEET C960 Ultra require software?' },
        {
          kind: 'p',
          text: 'It supports plug-and-play operation, so it works without installing anything. EMEET STUDIO is available for additional camera adjustments such as field of view and image tuning.',
        },
      ],
    },
  ],
}

export default review
