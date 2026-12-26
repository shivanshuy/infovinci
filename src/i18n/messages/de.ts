import type { Messages } from './en'

/** German. */
export const de: Messages = {
  'nav.home': 'Start',
  'nav.compare': 'Vergleich',
  'nav.learn': 'Ratgeber',
  'nav.about': 'Über uns',
  'nav.language': 'Sprache',
  'nav.theme': 'Design',
  'nav.theme.light': 'White Dwarf',
  'nav.theme.dark': 'Black Hole',
  'nav.theme.toggle': 'Design wählen',
  'nav.skipToContent': 'Zum Inhalt springen',

  'common.related': 'Ähnliche Seiten',
  'common.notFound.title': 'Seite nicht gefunden',
  'common.notFound.body': 'Diese Adresse existiert nicht.',
  'common.notFound.cta': 'Zur Startseite',
  'common.checkPrice': 'Preis prüfen',
  'common.visit': 'Besuchen',
  'common.perHour': '/Std.',
  'common.perMonth': 'pro Monat',
  'common.perGpuHour': '/GPU-Std.',
  'common.updated': 'Aktualisiert am {date}',
  'common.verified': 'Geprüft am {date}',
  'common.verifiedOn': 'Preise geprüft am {date}.',

  'disclosure.short':
    'Infovinci erhält eine Provision, wenn Sie sich über Links auf dieser Seite anmelden. Für Sie ändert sich der Preis nicht, und unsere Bewertung bleibt davon unberührt.',

  'home.title': 'GPU-Cloud-Tests und Preise',
  'home.lead':
    'On-Demand-Preise pro GPU-Stunde, gelesen von der Preisseite jedes Anbieters.',
  'home.kicker': 'Unabhängige GPU-Cloud-Tests',
  'home.heroTitle': 'GPU-Cloud wählen mit Preis, Haken und Test an einem Ort',
  'home.heroLead':
    'Wir mieten die Maschinen, datieren jeden Preis und schreiben den Nachteil neben die Schlagzeile. Zuerst der Vergleich, dann der Test, dann die Anmeldung.',
  'home.ctaCompare': 'Preise vergleichen',
  'home.ctaReviews': 'Tests lesen',
  'home.ctaGuides': 'Ratgeber öffnen',
  'home.featuredReviews': 'Anbieter-Tests',
  'home.chooseTitle': 'Nach Aufgabe wählen',
  'home.chooseLead':
    'Der günstigste Stundenpreis ist die falsche Antwort, wenn die Maschine mitten im Lauf verschwindet. Ordnen Sie den Anbieter der Aufgabe zu.',
  'home.buyingGuides': 'Kauf-Ratgeber',
  'home.startHere': 'Hier beginnen',
  'home.allProviders': 'Alle Anbieter',
  'home.fromLearn': 'Ratgeber, die bei der Wahl helfen',
  'home.openGuide': 'Vergleich öffnen',
  'home.trust.verified': 'Preise geprüft',
  'home.trust.providers': 'Anbieter getestet',
  'home.trust.hours': 'GPU-Stunden getestet',
  'home.trust.handsOn': 'Selbst getestet',
  'home.trust.independent': 'Unabhängige Bewertung',
  'home.heroSpotLabel': 'Günstigster H100-SXM-Preis',
  'home.heroSpotMeta': '{name} ist gerade die günstigste geprüfte Stunde.',

  'table.provider': 'Anbieter',
  'table.bestFor': 'Am besten für',
  'table.billing': 'Abrechnung',
  'table.gpu': 'GPU',
  'table.cheaper': 'Günstiger',
  'table.cheapest': 'Günstigster',
  'table.caption.hour': '{model} On-Demand-Preis pro GPU-Stunde, günstigster zuerst',
  'table.caption.grid': 'GPU-Cloud-Preis pro GPU-Stunde nach Anbieter',
  'table.caption.pair': '{a} und {b} im Preisvergleich pro GPU-Stunde',

  'calc.title': 'GPU-Cloud-Kostenrechner',
  'calc.lead': 'Monatliche Kosten für Ihre Nutzung, aus geprüften On-Demand-Preisen.',
  'calc.gpu': 'GPU',
  'calc.gpus': 'GPUs',
  'calc.hours': 'Stunden pro Tag',
  'calc.saving': 'Der Wechsel von {from} zu {to} spart bei dieser Nutzung {amount} pro Monat.',
  'calc.stamp': 'Speicher, Egress und Steuern sind nicht enthalten.',

  'page.best.pickIf': '{name} wählen, wenn…',
  'page.best.method': 'Wie diese Zahlen erhoben wurden',
  'page.best.methodBody':
    'Jeder Preis wurde am {date} von der Preisseite des Anbieters gelesen und auf USD pro GPU und Stunde normalisiert, on demand, für eine einzelne GPU. Marktplätze wie Vast.ai nennen eine Spanne statt eines Festpreises, daher ist der Median mit dem niedrigsten Preis darunter angegeben. Speicher, Egress und Steuern sind nicht enthalten.',
  'page.best.atGlance': 'Auf einen Blick',
  'page.best.otherComparisons': 'Weitere Vergleiche',

  'page.guide.hiddenCosts': 'Die Kosten, die die meisten Vergleiche auslassen',
  'page.guide.worked': 'Rechenbeispiel',

  'spec.bestFor': 'Am besten für',
  'spec.billing': 'Abrechnung',
  'spec.regions': 'Regionen',
  'spec.freeTier': 'Kostenloser Tarif',
  'spec.pricesRead': 'Preise gelesen',
  'spec.noneListed': 'Keiner angegeben',


  'home.verdictCheapest': 'ist mit {price} pro H100-SXM-Stunde am günstigsten.',
  'home.verdictGap': '{name} kostet bei derselben GPU {amount} mehr pro Stunde.',
  'home.jumpTo': 'Zum Abschnitt springen',
  'home.chipCompare': 'Vergleich',
  'home.chipCalculator': 'Rechner',
  'home.chipPages': 'Ratgeber',
  'home.topPicks': 'Top-Wahl je GPU',
  'home.providerList': 'Anbieter im Vergleich',
  'home.learnLead':
    'Erklärungen zu Training, Inferenz und Infrastruktur. Lesen Sie diese, wenn Sie wissen müssen, welche GPU und welcher Anbieter die Aufgabe wirklich braucht.',
  'home.allGuides': 'Alle Ratgeber',
  'home.newsletter.title': 'Wöchentlicher Preisalarm',
  'home.newsletter.body': 'Eine E-Mail pro Woche, wenn sich GPU-Preise bewegen. Kein Spam.',
  'home.newsletter.email': 'E-Mail-Adresse',
  'home.newsletter.submit': 'Abonnieren',
  'home.newsletter.done': 'Danke — bestätigen Sie das Abo in Ihrem Postfach.',

  'footer.compare': 'Vergleich',
  'footer.learn': 'Lernen',
  'footer.about': 'Über uns',
  'footer.disclosure': 'Affiliate-Hinweis',
  'footer.blurb':
    'GPU-Cloud-Preise, gelesen von der Preisseite jedes Anbieters und datiert, damit Sie die Aktualität kennen.',
  'footer.updated': 'Preise geprüft am {date}',

  'about.title': 'Wie Infovinci arbeitet',
  'about.lead':
    'Wir vergleichen GPU-Cloud-Preise, damit Sie keinen neun Preisseiten öffnen müssen.',
  'about.howWeWork': 'Was wir tun',
  'about.howWeWorkBody':
    'Infovinci erfasst, was GPU-Cloud-Anbieter pro GPU-Stunde berechnen, normalisiert jeden Preis auf dieselbe Einheit und zeigt ihn in einer Tabelle. Bei Marktplätzen mit variablen Preisen zeigen wir Median und Untergrenze statt einer irreführenden Einzelzahl.',
  'about.method': 'Wie wir Preise erheben',
  'about.methodRead': 'Wir lesen die Quelle.',
  'about.methodReadBody':
    'Jeder Preis stammt von der Preisseite des Anbieters. Wir verwenden keine Schätzungen aus Aggregatoren.',
  'about.methodNormalise': 'Wir normalisieren.',
  'about.methodNormaliseBody':
    'Preise werden in USD pro GPU und Stunde umgerechnet, on demand, für eine einzelne GPU, damit der Vergleich fair ist.',
  'about.methodVerify': 'Wir datieren alles.',
  'about.methodVerifyBody':
    'Jeder Anbieter trägt das Datum, an dem seine Preise gelesen wurden. Zuletzt geprüft am {date}.',
  'about.howWeEarn': 'Wie wir Geld verdienen',
  'about.howWeEarnBody':
    'Infovinci erhält derzeit keine Affiliate-Provisionen. Links führen zur Preisseite des jeweiligen Anbieters. Falls sich das ändert, sagen wir es hier, bevor ein bezahlter Link live geht.',
  'about.independence': 'Redaktionelle Unabhängigkeit',
  'about.independenceBody':
    'Tabellen sind nach Preis sortiert — eine Zahl, keine Meinung. Die Rangfolge folgt den gemessenen Preisen und dem geschriebenen Test.',
  'about.covered': 'Anbieter im Vergleich',

  'disclosure.title': 'Wie Links funktionieren',
  'disclosure.lead':
    'Infovinci nimmt derzeit keine Affiliate-Provisionen. Diese Seite ändert sich, falls das wahr wird.',
  'disclosure.how': 'Wohin die Links führen',
  'disclosure.howBody':
    'Preis prüfen und Besuchen öffnen die Preis- oder Produktseite des Anbieters. Es sind gewöhnliche externe Links.',
  'disclosure.what': 'Was das für Sie bedeutet',
  'disclosure.whatBody':
    'Sie zahlen direkt beim Anbieter. Infovinci erhebt keine Gebühr und erhält derzeit keine Provision für diese Klicks.',
  'disclosure.ranking': 'Wie die Rangfolge entsteht',
  'disclosure.rankingBody':
    'Preistabellen sind nach geprüftem GPU-Stundenpreis sortiert, günstigster zuerst. Tests folgen den geschriebenen Vor- und Nachteilen und der Testmethode.',
  'disclosure.links': 'Falls sich das ändert',
  'disclosure.linksBody':
    'Wenn Infovinci einem Affiliate-Programm beitritt, werden bezahlte Links gekennzeichnet und ein Hinweis erscheint auf den Seiten, die sie tragen.',
  'disclosure.summary': 'In einem Satz',
  'disclosure.summaryBody':
    'Heute führen die Links zu den Anbieterseiten, und Infovinci verdient daran keine Provision.',

  'state.loading': 'Wird geladen…',
  'state.loadingPrices': 'Geprüfte Preise werden geladen',
  'state.loadingPage': 'Seite wird geladen',
  'state.error.title': 'Das ließ sich nicht laden',
  'state.error.body':
    'Auf unserer Seite ist etwas schiefgelaufen. Versuchen Sie es erneut oder vergleichen Sie die Anbieter.',
  'state.error.retry': 'Erneut versuchen',
  'state.noResults': 'Nichts entspricht „{query}“.',
  'state.clearSearch': 'Suche zurücksetzen',
  'state.stale':
    'Diese Preise wurden zuletzt vor {days} Tagen am {date} geprüft. Bestätigen Sie den Preis auf der Anbieterseite.',

  'review.overall': 'Gesamt',
  'review.by': 'Geprüft von {author}',
  'review.reviewedOn': 'zuletzt genutzt am {date}',
  'review.tested': '{hours} GPU-Stunden getestet',
  'review.pros': 'Was überzeugt',
  'review.cons': 'Was nicht',
  'review.method': 'So haben wir getestet',
  'review.score.price': 'Preis',
  'review.score.reliability': 'Zuverlässigkeit',
  'review.score.docs': 'Dokumentation',
  'review.score.support': 'Support',
  'review.score.average': 'Mittel der vier',
  'review.readFull': 'Vollständigen Test lesen',
  'review.reviews': 'Tests',

  'page.reviews.title': 'GPU-Cloud-Anbieter im Test',
  'page.reviews.lead':
    'Praxistests der Anbieter, die wir verfolgen. Jeder Test nennt die Zahl der GPU-Stunden und die Arbeitslast.',

  'page.guides.title': 'Ratgeber',
  'page.guides.lead':
    'Erklärungen zu Training, Inferenz, Agenten und Infrastruktur. Nutzen Sie sie, um zu entscheiden, welche GPU und welcher Anbieter die Arbeit wirklich braucht.',
  'guides.readFull': 'Ratgeber lesen',
  'guides.nextStep': 'Brauchen Sie dafür eine GPU?',
  'guides.nextStepBody':
    'Vergleichen Sie aktuelle GPU-Stundenpreise und lesen Sie den Anbietertest, bevor Sie eine Maschine mieten.',
  'guides.compareCta': 'GPU-Preise vergleichen',
  'guides.reviewCta': 'Anbieter-Tests lesen',

  'category.all': 'Alle',
  'category.filter': 'Nach Kategorie filtern',
  'category.empty': 'In dieser Kategorie gibt es noch nichts.',
  'kind.best': 'Preisvergleich',
  'kind.versus': 'Direktvergleich',
  'kind.guide': 'Ratgeber',

  'category.seeAll': 'Alle {label}',

  'guides.search': 'Ratgeber durchsuchen',
  'guides.searchPlaceholder': 'Ratgeber durchsuchen…',
  'guides.results': '{count} Treffer für „{query}“',
  'guides.resultsLabel': 'Ergebnisse Ihrer Suche',
  'review.comingSoon': 'Demnächst',
  'review.comingSoonBody':
    'Diese Kategorien sind geplant. Jede braucht echte Praxistests, bevor hier etwas erscheint.',
  'review.newest': 'Neuester Test',
  'review.topPick': 'Top-Empfehlung',
  'review.topRated': 'Am besten bewertet',
  'review.byUseCase': 'Nach Anwendungsfall',
  'review.products': 'Produkte',
  'review.latest': 'Neueste Tests',
  'review.search': 'Tests durchsuchen',
  'review.searchPlaceholder': 'Tests durchsuchen…',
  'review.allReviews': 'Alle Tests',
  'review.allShownAbove': 'Alle Tests dieser Ansicht stehen bereits oben.',
  'page.guides.all': 'Alle Ratgeber',
  'review.openCategory': '{label} öffnen',
  'review.allInCategory': 'Alle {label}-Tests',
  'review.untested': 'Noch nicht getestet',
  'review.specs': 'Auf einen Blick',
  'review.pricing': 'Aktuelle Preise',
  'review.verdict': 'Fazit',
  'review.verdictBody':
    'Wir bewerten {name} mit {score} von 5. Die Vor- und Nachteile oben bestimmen die Note — nichts anderes.',
  'review.moreIn': 'Weitere {label}',
  'review.otherReviews': 'Weitere Tests',
  'home.use.cheapest': 'Niedrigster Stundenpreis',
  'home.use.training': 'Multi-GPU-Training',
  'home.use.inference': 'Ein Modell bereitstellen',
  'home.use.beginners': 'Erste GPU-Cloud',
}
