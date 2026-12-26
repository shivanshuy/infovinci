import type { Messages } from './en'

/** Japanese. */
export const ja: Messages = {
  'nav.home': 'ホーム',
  'nav.compare': '比較',
  'nav.learn': 'ガイド',
  'nav.about': '概要',
  'nav.language': '言語',
  'nav.theme': 'テーマ',
  'nav.theme.light': 'ホワイトドワーフ',
  'nav.theme.dark': 'ブラックホール',
  'nav.theme.toggle': 'テーマを選ぶ',
  'nav.skipToContent': '本文へスキップ',

  'common.related': '関連ページ',
  'common.notFound.title': 'ページが見つかりません',
  'common.notFound.body': 'このアドレスは存在しません。',
  'common.notFound.cta': 'ホームへ戻る',
  'common.checkPrice': '料金を見る',
  'common.visit': 'サイトへ',
  'common.perHour': '/時間',
  'common.perMonth': '月額',
  'common.perGpuHour': '/GPU時間',
  'common.updated': '{date} 更新',
  'common.verified': '{date} 確認済み',
  'common.verifiedOn': '料金は {date} に確認しました。',

  'disclosure.short':
    'このページのリンクから登録すると、Infovinci は手数料を受け取ります。お支払い額は変わらず、順位にも影響しません。',

  'home.title': 'GPU クラウドのレビューと料金',
  'home.lead': '各プロバイダーの料金ページから取得した、GPU 1 時間あたりのオンデマンド料金。',
  'home.kicker': '独立した GPU クラウドレビュー',
  'home.heroTitle': '料金、注意点、レビューを一か所で見て GPU クラウドを選ぶ',
  'home.heroLead':
    '実際にマシンを借り、すべての料金に日付を付け、見出しの数字の横に欠点も書きます。まず比較し、次にレビューを読んでから登録してください。',
  'home.ctaCompare': '料金を比較',
  'home.ctaReviews': 'レビューを読む',
  'home.ctaGuides': 'ガイドを見る',
  'home.featuredReviews': 'プロバイダーレビュー',
  'home.chooseTitle': '用途で選ぶ',
  'home.chooseLead':
    '実行の途中でマシンが消えるなら、最安の時間単価は正解ではありません。仕事に合うプロバイダーを選んでください。',
  'home.buyingGuides': '購入ガイド',
  'home.startHere': 'ここから始める',
  'home.allProviders': 'すべてのプロバイダー',
  'home.fromLearn': '選ぶためのガイド',
  'home.openGuide': '比較を開く',
  'home.trust.verified': '料金確認日',
  'home.trust.providers': 'レビュー済みプロバイダー',
  'home.trust.hours': '検証した GPU 時間',
  'home.trust.handsOn': '実機検証',
  'home.trust.independent': '独立した採点',
  'home.heroSpotLabel': '最安の H100 SXM 料金',
  'home.heroSpotMeta': '{name} が現在確認済みの最安時間です。',


  'table.provider': 'プロバイダー',
  'table.bestFor': '向いている用途',
  'table.billing': '課金単位',
  'table.gpu': 'GPU',
  'table.cheaper': '安い方',
  'table.cheapest': '最安',
  'table.caption.hour': '{model} のオンデマンド料金（GPU 1 時間あたり）、安い順',
  'table.caption.grid': 'プロバイダー別 GPU クラウド料金（GPU 1 時間あたり）',
  'table.caption.pair': '{a} と {b} の料金比較（GPU 1 時間あたり）',

  'calc.title': 'GPU クラウド料金計算ツール',
  'calc.lead': '確認済みのオンデマンド料金による、利用量に応じた月額コスト。',
  'calc.gpu': 'GPU',
  'calc.gpus': 'GPU 数',
  'calc.hours': '1 日あたりの時間',
  'calc.saving': 'この利用量では、{from} から {to} に変えると月額 {amount} 節約できます。',
  'calc.stamp': 'ストレージ、通信量、税金は含まれません。',

  'page.best.pickIf': '{name} を選ぶべき場合…',
  'page.best.method': 'これらの数値の調べ方',
  'page.best.methodBody':
    'すべての料金は {date} に各プロバイダーの料金ページから取得し、GPU 1 基・1 時間あたりの USD に換算しました。Vast.ai のようなマーケットプレイスは固定料金ではなく範囲を公開するため、中央値とその下に最安値を示しています。ストレージ、通信量、税金は含まれません。',
  'page.best.atGlance': 'ひと目でわかる',
  'page.best.otherComparisons': 'その他の比較',

  'page.guide.hiddenCosts': 'ほとんどの比較が省いているコスト',
  'page.guide.worked': '計算例',

  'spec.bestFor': '向いている用途',
  'spec.billing': '課金単位',
  'spec.regions': 'リージョン',
  'spec.freeTier': '無料枠',
  'spec.pricesRead': '料金取得日',
  'spec.noneListed': '記載なし',


  'home.verdictCheapest': 'が H100 SXM 1 時間あたり {price} で最安です。',
  'home.verdictGap': '同じ GPU で {name} は 1 時間あたり {amount} 高くなります。',
  'home.jumpTo': 'セクションへ移動',
  'home.chipCompare': '比較',
  'home.chipCalculator': '計算ツール',
  'home.chipPages': 'ガイド',
  'home.topPicks': 'GPU 別のおすすめ',
  'home.providerList': '追跡中のプロバイダー',
  'home.learnLead':
    '学習、推論、インフラの解説。どの GPU とどのプロバイダーが本当に必要かを判断するときに読んでください。',
  'home.allGuides': 'すべてのガイド',
  'home.newsletter.title': '週次の価格アラート',
  'home.newsletter.body': 'GPU 価格が動いた週に 1 通だけ。スパムはありません。',
  'home.newsletter.email': 'メールアドレス',
  'home.newsletter.submit': '登録',
  'home.newsletter.done': 'ありがとうございます。確認メールをご覧ください。',

  'footer.compare': '比較',
  'footer.learn': '学ぶ',
  'footer.about': '概要',
  'footer.disclosure': 'アフィリエイト開示',
  'footer.blurb':
    'GPU クラウドの料金を各プロバイダーの料金ページから取得し、日付付きで掲載しています。',
  'footer.updated': '料金確認日 {date}',

  'about.title': 'Infovinci の仕組み',
  'about.lead':
    '9 つの料金ページを開かずにプロバイダーを選べるよう、GPU クラウド料金を比較しています。',
  'about.howWeWork': '私たちがしていること',
  'about.howWeWorkBody':
    'Infovinci は GPU クラウド各社の 1 時間あたりの料金を追跡し、すべて同じ単位に換算して 1 つの表にまとめます。変動価格のマーケットプレイスでは、誤解を招く単一の数字ではなく中央値と下限を示します。',
  'about.method': '料金の調べ方',
  'about.methodRead': '一次情報を読みます。',
  'about.methodReadBody':
    'すべての料金は各プロバイダーの料金ページから取得しています。集計サイトの推定値は使いません。',
  'about.methodNormalise': '単位を揃えます。',
  'about.methodNormaliseBody':
    'GPU 1 基・1 時間あたりの USD に換算し、オンデマンド条件で比較します。',
  'about.methodVerify': 'すべて日付を付けます。',
  'about.methodVerifyBody':
    '各プロバイダーには料金を取得した日付があります。カタログの最終確認日は {date} です。',
  'about.howWeEarn': '収益の仕組み',
  'about.howWeEarnBody':
    'Infovinci は現在アフィリエイト手数料を得ていません。リンクは各プロバイダーの料金ページへつながります。変更する場合は、有料リンクを公開する前にこのページと開示で知らせます。',
  'about.independence': '編集の独立性',
  'about.independenceBody':
    '表は料金順であり、これは数値であって意見ではありません。順位は測定した料金と書いたレビューに従います。',
  'about.covered': '追跡中のプロバイダー',

  'disclosure.title': 'リンクの仕組み',
  'disclosure.lead':
    'Infovinci は現在アフィリエイト手数料を受け取っていません。それが変わればこのページも更新します。',
  'disclosure.how': 'リンクの行き先',
  'disclosure.howBody':
    '料金を見る・サイトへ は、プロバイダー自身の料金ページまたは製品ページを開きます。通常の外部リンクです。',
  'disclosure.what': '利用者にとっての意味',
  'disclosure.whatBody':
    '支払いはプロバイダーへ直接行います。Infovinci は手数料を上乗せせず、現在これらのクリックから収益も得ていません。',
  'disclosure.ranking': '順位の決まり方',
  'disclosure.rankingBody':
    '料金表は確認済みの GPU 時間単価の安い順です。レビューは書いた長所・短所と検証方法から採点します。',
  'disclosure.links': '変更がある場合',
  'disclosure.linksBody':
    'Infovinci がアフィリエイトプログラムに参加した場合、有料リンクを明示し、それらを掲載するページに開示を出します。',
  'disclosure.summary': '一文で',
  'disclosure.summaryBody':
    '現在のリンクは通常のプロバイダーページであり、Infovinci はそれらから手数料を得ていません。',

  'state.loading': '読み込み中…',
  'state.loadingPrices': '確認済みの料金を読み込み中',
  'state.loadingPage': 'ページを読み込み中',
  'state.error.title': '読み込めませんでした',
  'state.error.body': 'こちら側で問題が発生しました。再試行するか、プロバイダーの比較をご覧ください。',
  'state.error.retry': '再試行',
  'state.noResults': '「{query}」に一致するものはありません。',
  'state.clearSearch': '検索をクリア',
  'state.stale':
    'この料金は {days} 日前の {date} に確認したものです。契約前にプロバイダーのページでご確認ください。',

  'review.overall': '総合',
  'review.by': '{author} がレビュー',
  'review.reviewedOn': '最終利用 {date}',
  'review.tested': '{hours} GPU 時間を検証',
  'review.pros': '良い点',
  'review.cons': '気になる点',
  'review.method': '検証方法',
  'review.score.price': '料金',
  'review.score.reliability': '信頼性',
  'review.score.docs': 'ドキュメント',
  'review.score.support': 'サポート',
  'review.score.average': '4 項目の平均',
  'review.readFull': 'レビュー全文を読む',
  'review.reviews': 'レビュー',

  'page.reviews.title': 'GPU クラウドプロバイダーのレビュー',
  'page.reviews.lead':
    '追跡中のプロバイダーを実際に使ったレビュー。各レビューに検証した GPU 時間と作業内容を記載しています。',

  'page.guides.title': 'ガイド',
  'page.guides.lead':
    '学習、推論、エージェント、インフラの解説。作業に本当に必要な GPU とプロバイダーを決めるために使ってください。',
  'guides.readFull': 'ガイドを読む',
  'guides.nextStep': 'この作業に GPU が必要ですか？',
  'guides.nextStepBody':
    'マシンを借りる前に、現在の GPU 時間単価を比較し、プロバイダーのレビューを読んでください。',
  'guides.compareCta': 'GPU 料金を比較',
  'guides.reviewCta': 'プロバイダーレビューを読む',

  'category.all': 'すべて',
  'category.filter': 'カテゴリで絞り込む',
  'category.empty': 'このカテゴリにはまだ何もありません。',
  'kind.best': '料金比較',
  'kind.versus': '直接比較',
  'kind.guide': 'ガイド',

  'category.seeAll': '{label} をすべて見る',

  'guides.search': 'ガイドを検索',
  'guides.searchPlaceholder': 'ガイドを検索…',
  'guides.results': '「{query}」の検索結果 {count} 件',
  'guides.resultsLabel': '検索結果',
  'review.comingSoon': '近日公開',
  'review.comingSoonBody':
    'これらのカテゴリは予定です。公開前にそれぞれ実際の検証が必要です。',
  'review.newest': '最新のレビュー',
  'review.topPick': '一押し',
  'review.topRated': '高評価',
  'review.byUseCase': '用途別',
  'review.products': '製品',
  'review.latest': '最新レビュー',
  'review.search': 'レビューを検索',
  'review.searchPlaceholder': 'レビューを検索…',
  'review.allReviews': 'すべてのレビュー',
  'review.allShownAbove': 'この表示のレビューはすべて上に掲載しています。',
  'page.guides.all': 'すべてのガイド',
  'review.openCategory': '{label} を開く',
  'review.allInCategory': '{label} のレビュー',
  'review.untested': '未検証',
  'review.specs': 'ひと目でわかる',
  'review.pricing': '現在の料金',
  'review.verdict': '評価',
  'review.verdictBody':
    '{name} を 5 点中 {score} 点と評価しました。上の長所と短所がその根拠です。',
  'review.moreIn': 'その他の {label}',
  'review.otherReviews': 'その他のレビュー',
  'home.use.cheapest': '最安の時間単価',
  'home.use.training': 'マルチ GPU 学習',
  'home.use.inference': 'モデル配信',
  'home.use.beginners': '初めての GPU クラウド',
}
