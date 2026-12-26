import type { Messages } from './en'

/**
 * Hindi.
 *
 * Technical product names (RunPod, Vast.ai, H100, GPU) stay in Latin script
 * because that is how developers search for and recognise them.
 */
export const hi: Messages = {
  'nav.home': 'होम',
  'nav.compare': 'तुलना',
  'nav.learn': 'गाइड',
  'nav.about': 'परिचय',
  'nav.language': 'भाषा',
  'nav.theme': 'थीम',
  'nav.theme.light': 'व्हाइट ड्वार्फ',
  'nav.theme.dark': 'ब्लैक होल',
  'nav.theme.toggle': 'थीम चुनें',
  'nav.skipToContent': 'मुख्य सामग्री पर जाएँ',

  'common.related': 'संबंधित',
  'common.notFound.title': 'पेज नहीं मिला',
  'common.notFound.body': 'यह पता मौजूद नहीं है।',
  'common.notFound.cta': 'होम पर जाएँ',
  'common.checkPrice': 'कीमत देखें',
  'common.visit': 'वेबसाइट',
  'common.perHour': '/घंटा',
  'common.perMonth': 'प्रति माह',
  'common.perGpuHour': '/GPU-घंटा',
  'common.updated': '{date} को अपडेट',
  'common.verified': '{date} को सत्यापित',
  'common.verifiedOn': 'दरें {date} को सत्यापित।',

  'disclosure.short':
    'इस पेज के लिंक से साइन अप करने पर Infovinci को कमीशन मिलता है। इससे आपकी कीमत नहीं बदलती और हमारी रैंकिंग पर इसका असर नहीं पड़ता।',

  'home.title': 'GPU क्लाउड समीक्षाएँ और कीमतें',
  'home.lead': 'हर प्रोवाइडर के अपने प्राइसिंग पेज से ली गई प्रति घंटा GPU कीमतें।',
  'home.kicker': 'स्वतंत्र GPU क्लाउड समीक्षाएँ',
  'home.heroTitle': 'कीमत, कमी और समीक्षा एक जगह देखकर GPU क्लाउड चुनें',
  'home.heroLead':
    'हम मशीनें किराए पर लेते हैं, हर दर की तारीख लिखते हैं, और मुख्य संख्या के साथ कमी भी बताते हैं। पहले तुलना, फिर समीक्षा, फिर साइन अप।',
  'home.ctaCompare': 'कीमतें तुलना करें',
  'home.ctaReviews': 'समीक्षाएँ पढ़ें',
  'home.ctaGuides': 'गाइड देखें',
  'home.featuredReviews': 'प्रोवाइडर समीक्षाएँ',
  'home.chooseTitle': 'काम के हिसाब से चुनें',
  'home.chooseLead':
    'सबसे सस्ता घंटा गलत जवाब है अगर मशीन रन के बीच गायब हो जाए। प्रोवाइडर को काम से मिलाएँ।',
  'home.buyingGuides': 'खरीद गाइड',
  'home.startHere': 'यहाँ से शुरू करें',
  'home.allProviders': 'सभी प्रोवाइडर',
  'home.fromLearn': 'चुनने में मदद करने वाली गाइड',
  'home.openGuide': 'तुलना खोलें',
  'home.trust.verified': 'कीमतें जाँची गईं',
  'home.trust.providers': 'प्रोवाइडर समीक्षित',
  'home.trust.hours': 'GPU-घंटे परखे गए',
  'home.trust.handsOn': 'खुद परखा',
  'home.trust.independent': 'स्वतंत्र स्कोरिंग',
  'home.heroSpotLabel': 'सबसे सस्ती H100 SXM दर',
  'home.heroSpotMeta': '{name} अभी सबसे सस्ता जाँचा गया घंटा है।',


  'table.provider': 'प्रोवाइडर',
  'table.bestFor': 'किसके लिए बेहतर',
  'table.billing': 'बिलिंग',
  'table.gpu': 'GPU',
  'table.cheaper': 'सस्ता',
  'table.cheapest': 'सबसे सस्ता',
  'table.caption.hour': '{model} ऑन-डिमांड कीमत प्रति GPU-घंटा, सबसे सस्ता पहले',
  'table.caption.grid': 'प्रोवाइडर के अनुसार GPU क्लाउड कीमत प्रति GPU-घंटा',
  'table.caption.pair': '{a} और {b} की कीमत प्रति GPU-घंटा',

  'calc.title': 'GPU क्लाउड लागत कैलकुलेटर',
  'calc.lead': 'आपके उपयोग के अनुसार मासिक लागत, सत्यापित दरों से।',
  'calc.gpu': 'GPU',
  'calc.gpus': 'GPU संख्या',
  'calc.hours': 'प्रतिदिन घंटे',
  'calc.saving': '{from} से {to} पर जाने पर इस उपयोग पर {amount} प्रति माह बचते हैं।',
  'calc.stamp': 'स्टोरेज, एग्रेस और टैक्स शामिल नहीं हैं।',

  'page.best.pickIf': '{name} चुनें अगर…',
  'page.best.method': 'ये आंकड़े कैसे जुटाए गए',
  'page.best.methodBody':
    'हर दर {date} को प्रोवाइडर के प्राइसिंग पेज से पढ़ी गई और प्रति GPU प्रति घंटा USD में सामान्य की गई। Vast.ai जैसे मार्केटप्लेस प्रोवाइडर निश्चित दर के बजाय एक रेंज दिखाते हैं, इसलिए माध्यिका और उसके नीचे न्यूनतम दर दी गई है। स्टोरेज, एग्रेस और टैक्स शामिल नहीं हैं।',
  'page.best.atGlance': 'एक नज़र में',
  'page.best.otherComparisons': 'अन्य तुलनाएँ',

  'page.guide.hiddenCosts': 'वे लागतें जो अधिकांश तुलनाएँ छोड़ देती हैं',
  'page.guide.worked': 'उदाहरण',

  'spec.bestFor': 'किसके लिए बेहतर',
  'spec.billing': 'बिलिंग',
  'spec.regions': 'क्षेत्र',
  'spec.freeTier': 'मुफ़्त टियर',
  'spec.pricesRead': 'कीमतें पढ़ी गईं',
  'spec.noneListed': 'कोई नहीं',


  'home.verdictCheapest': '{price} प्रति H100 SXM घंटा पर सबसे सस्ता है।',
  'home.verdictGap': 'उसी GPU पर {name} {amount} अधिक लेता है।',
  'home.jumpTo': 'सेक्शन पर जाएँ',
  'home.chipCompare': 'तुलना',
  'home.chipCalculator': 'कैलकुलेटर',
  'home.chipPages': 'गाइड',
  'home.topPicks': 'GPU के अनुसार टॉप पिक',
  'home.providerList': 'हमारे ट्रैक किए प्रोवाइडर',
  'home.learnLead':
    'ट्रेनिंग, इन्फ़रेंस और इंफ्रास्ट्रक्चर की व्याख्या। जब यह जानना हो कि काम को कौन सा GPU और कौन सा प्रोवाइडर चाहिए, तब ये पढ़ें।',
  'home.allGuides': 'सभी गाइड',
  'home.newsletter.title': 'साप्ताहिक कीमत गिरावट',
  'home.newsletter.body': 'GPU कीमतें बदलने पर हफ़्ते में एक ईमेल। कोई स्पैम नहीं।',
  'home.newsletter.email': 'ईमेल पता',
  'home.newsletter.submit': 'सब्सक्राइब',
  'home.newsletter.done': 'धन्यवाद — पुष्टि के लिए अपना इनबॉक्स देखें।',

  'footer.compare': 'तुलना',
  'footer.learn': 'सीखें',
  'footer.about': 'परिचय',
  'footer.disclosure': 'सहयोगी प्रकटीकरण',
  'footer.blurb':
    'GPU क्लाउड कीमतें, हर प्रोवाइडर के प्राइसिंग पेज से, तारीख के साथ।',
  'footer.updated': 'कीमतें {date} को सत्यापित',

  'about.title': 'Infovinci कैसे काम करता है',
  'about.lead':
    'हम GPU क्लाउड कीमतों की तुलना करते हैं ताकि आपको नौ प्राइसिंग पेज खोलने की ज़रूरत न पड़े।',
  'about.howWeWork': 'हम क्या करते हैं',
  'about.howWeWorkBody':
    'Infovinci ट्रैक करता है कि GPU क्लाउड प्रोवाइडर प्रति GPU-घंटा क्या लेते हैं, हर दर को एक ही इकाई में बदलता है, और एक ही तालिका में दिखाता है। जहाँ प्रोवाइडर मार्केटप्लेस चलाता है वहाँ हम एक भ्रामक संख्या के बजाय माध्यिका और न्यूनतम दर दोनों दिखाते हैं।',
  'about.method': 'हम कीमतें कैसे जुटाते हैं',
  'about.methodRead': 'हम स्रोत पढ़ते हैं।',
  'about.methodReadBody':
    'हर कीमत प्रोवाइडर के अपने प्राइसिंग पेज से आती है। हम अनुमान या दूसरे हाथ के आंकड़े नहीं लेते।',
  'about.methodNormalise': 'हम सामान्य करते हैं।',
  'about.methodNormaliseBody':
    'दरें USD प्रति GPU प्रति घंटा में बदली जाती हैं, ऑन-डिमांड, एक GPU के लिए, ताकि तुलना बराबर की हो।',
  'about.methodVerify': 'हम हर चीज़ की तारीख देते हैं।',
  'about.methodVerifyBody':
    'हर प्रोवाइडर के साथ वह तारीख है जब कीमतें पढ़ी गईं। कैटलॉग {date} को सत्यापित हुआ।',
  'about.howWeEarn': 'हम पैसे कैसे कमाते हैं',
  'about.howWeEarnBody':
    'Infovinci अभी सहयोगी कमीशन नहीं कमाता। लिंक हर प्रोवाइडर के अपने प्राइसिंग पेज पर जाते हैं। अगर यह बदले, तो कोई पेड लिंक चालू होने से पहले यह पेज और प्रकटीकरण बताएँगे।',
  'about.independence': 'संपादकीय स्वतंत्रता',
  'about.independenceBody':
    'तालिकाएँ कीमत के अनुसार क्रमबद्ध होती हैं, जो एक संख्या है, राय नहीं। रैंकिंग मापी गई दरों और लिखी समीक्षा पर चलती है।',
  'about.covered': 'हमारे ट्रैक किए प्रोवाइडर',

  'disclosure.title': 'लिंक कैसे काम करते हैं',
  'disclosure.lead':
    'Infovinci अभी सहयोगी कमीशन नहीं लेता। अगर यह सच हुआ तो यह पेज बदलेगा।',
  'disclosure.how': 'लिंक कहाँ जाते हैं',
  'disclosure.howBody':
    'कीमत देखें और वेबसाइट प्रोवाइडर के अपने प्राइसिंग या प्रोडक्ट पेज खोलते हैं। ये सामान्य बाहरी लिंक हैं।',
  'disclosure.what': 'आपके लिए इसका मतलब',
  'disclosure.whatBody':
    'आप सीधे प्रोवाइडर को भुगतान करते हैं। Infovinci कोई शुल्क नहीं जोड़ता और इन क्लिक से अभी कमीशन नहीं लेता।',
  'disclosure.ranking': 'रैंकिंग कैसे होती है',
  'disclosure.rankingBody':
    'कीमत तालिकाएँ सत्यापित GPU-घंटा दर पर सबसे सस्ते से क्रम में होती हैं। समीक्षाएँ लिखे फ़ायदे, कमियाँ और जाँच विधि से स्कोर होती हैं।',
  'disclosure.links': 'अगर यह बदले',
  'disclosure.linksBody':
    'अगर Infovinci किसी सहयोगी कार्यक्रम में शामिल होता है, तो पेड लिंक चिह्नित होंगे और उन पेजों पर प्रकटीकरण दिखेगा।',
  'disclosure.summary': 'एक वाक्य में',
  'disclosure.summaryBody':
    'आज लिंक सादे प्रोवाइडर पेज हैं, और Infovinci उनसे कमीशन नहीं कमाता।',

  'state.loading': 'लोड हो रहा है…',
  'state.loadingPrices': 'सत्यापित कीमतें लोड हो रही हैं',
  'state.loadingPage': 'पेज लोड हो रहा है',
  'state.error.title': 'यह लोड नहीं हुआ',
  'state.error.body': 'हमारी ओर से कुछ गड़बड़ हुई। फिर कोशिश करें, या प्रोवाइडर की तुलना देखें।',
  'state.error.retry': 'फिर कोशिश करें',
  'state.noResults': '“{query}” से कुछ मेल नहीं खाता।',
  'state.clearSearch': 'खोज साफ़ करें',
  'state.stale':
    'ये कीमतें {days} दिन पहले {date} को जाँची गई थीं। खरीदने से पहले प्रोवाइडर के पेज पर पुष्टि करें।',

  'review.overall': 'कुल',
  'review.by': '{author} द्वारा समीक्षित',
  'review.reviewedOn': 'अंतिम उपयोग {date}',
  'review.tested': '{hours} GPU-घंटे परखे',
  'review.pros': 'क्या अच्छा है',
  'review.cons': 'क्या कमज़ोर है',
  'review.method': 'हमने यह कैसे परखा',
  'review.score.price': 'कीमत',
  'review.score.reliability': 'विश्वसनीयता',
  'review.score.docs': 'दस्तावेज़',
  'review.score.support': 'सहायता',
  'review.score.average': 'चार का औसत',
  'review.readFull': 'पूरी समीक्षा पढ़ें',
  'review.reviews': 'समीक्षाएँ',

  'page.reviews.title': 'GPU क्लाउड प्रोवाइडर समीक्षाएँ',
  'page.reviews.lead':
    'हमारे ट्रैक किए प्रोवाइडर की व्यावहारिक समीक्षाएँ। हर समीक्षा बताती है कि हमने कितने GPU-घंटे और किस पर चलाए।',

  'page.guides.title': 'गाइड',
  'page.guides.lead':
    'ट्रेनिंग, इन्फ़रेंस, एजेंट और इंफ्रास्ट्रक्चर की व्याख्या। इनसे तय करें कि काम को कौन सा GPU और कौन सा प्रोवाइडर चाहिए।',
  'guides.readFull': 'गाइड पढ़ें',
  'guides.nextStep': 'इसके लिए GPU चाहिए?',
  'guides.nextStepBody':
    'मशीन किराए पर लेने से पहले मौजूदा GPU-घंटा दरें तुलना करें और प्रोवाइडर समीक्षा पढ़ें।',
  'guides.compareCta': 'GPU कीमतें तुलना करें',
  'guides.reviewCta': 'प्रोवाइडर समीक्षाएँ पढ़ें',

  'category.all': 'सभी',
  'category.filter': 'श्रेणी से छाँटें',
  'category.empty': 'इस श्रेणी में अभी कुछ नहीं है।',
  'kind.best': 'कीमत तुलना',
  'kind.versus': 'आमने-सामने',
  'kind.guide': 'गाइड',

  'category.seeAll': 'सभी {label}',

  'guides.search': 'गाइड खोजें',
  'guides.searchPlaceholder': 'गाइड खोजें…',
  'guides.results': '“{query}” के लिए {count} परिणाम',
  'guides.resultsLabel': 'आपकी खोज के परिणाम',
  'review.comingSoon': 'जल्द आ रहा है',
  'review.comingSoonBody':
    'ये श्रेणियाँ प्रस्तावित हैं। प्रकाशित करने से पहले हर एक की असली जाँच ज़रूरी है।',
  'review.newest': 'नवीनतम समीक्षा',
  'review.topPick': 'शीर्ष चयन',
  'review.topRated': 'सर्वाधिक रेटेड',
  'review.byUseCase': 'उपयोग के अनुसार',
  'review.products': 'प्रोडक्ट्स',
  'review.latest': 'नवीनतम समीक्षाएँ',
  'review.search': 'समीक्षाएँ खोजें',
  'review.searchPlaceholder': 'समीक्षाएँ खोजें…',
  'review.allReviews': 'सभी समीक्षाएँ',
  'review.allShownAbove': 'इस दृश्य की सभी समीक्षाएँ ऊपर दिखाई गई हैं।',
  'page.guides.all': 'सभी गाइड',
  'review.openCategory': '{label} खोलें',
  'review.allInCategory': 'हर {label} समीक्षा',
  'review.untested': 'अभी परखा नहीं गया',
  'review.specs': 'एक नज़र में',
  'review.pricing': 'मौजूदा कीमत',
  'review.verdict': 'फ़ैसला',
  'review.verdictBody':
    'हमने {name} को 5 में से {score} दिया। ऊपर दिए फ़ायदे और कमियाँ ही स्कोर तय करते हैं — और कुछ नहीं।',
  'review.moreIn': 'और {label}',
  'review.otherReviews': 'अन्य समीक्षाएँ',
  'home.use.cheapest': 'सबसे कम घंटे की दर',
  'home.use.training': 'मल्टी-GPU ट्रेनिंग',
  'home.use.inference': 'मॉडल सर्व करना',
  'home.use.beginners': 'पहला GPU क्लाउड',
}
