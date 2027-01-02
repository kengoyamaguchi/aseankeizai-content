# 出典の入口（sources）

`/daily-run` の調査は、**このファイルで「読める」になっている入口から先に当たる**。「読めない」の入口は試さない。
毎日ここで時間を落としているため（下の経緯を参照）、試した結果はその場でこのファイルに書き戻す。

書き方：`- [状態] URL — 何が返るか（確認日 YYYY-MM-DD）`
状態は3つだけ。
- `読める` … 一覧から見出しが取れた。日付も取れるものは「日付あり」と書く
- `日付なし` … 見出しは取れるが一覧に日付が無い。本文ページで日付を確かめてから使う
- `読めない` … 403・有料転送・JavaScript・ボット検証など。**クラウドの実行では代わりの手が無いので試さない**

確認日が2週間より古い行は、その回の実行で1つか2つだけ当たり直して、結果を書き換える（全部まとめて試さない）。
状態が変わったら `docs/lessons.md` ではなくこのファイルを直す。

## 大事な注意

**定期実行では、検索結果に出ていない URL を直接 WebFetch できない。** 無人の実行では許可を出す人がいないため、
`PROVENANCE_REQUIRED` で拒否される（2026-12-23 の日本企業ニュースの実行ログに多数）。
だから、下の入口は**直接開く先ではなく、検索で絞る先**として使う。手順は次のとおり。

1. WebSearch で `site:nationthailand.com 検索語` のように、入口のドメインを指定して検索する
2. 検索結果に出た URL だけを WebFetch で開く
3. 開けた／開けなかった結果を、このファイルに書き戻す

「読めない」の行は、検索結果に出ても開けないことが分かっているもの。検索の対象からも外してよい。


**WebFetch は古い保存コピーを返すことがある。** 2026-12-21 の確認では、マニラ・タイムズの一覧が11月25日、
ベルナマの一覧が4月23日の内容だった。一覧ページに出た日付を鮮度の根拠にしない。
48時間以内かどうかは、必ず**本文ページを開いて本文中の日付**で判断する（`docs/lessons.md` の2026-12-13 の件と同じ）。

## タイ

- [読める・日付あり] thansettakij.com、nationthailand.com、thailand-business-news.com の個別記事（WebFetch）。boi.go.th の告示一覧は Chrome、告示PDFは WebFetch で取れる。bangkokbiznews.com は403・Chrome でもボット検証、seafoodsource.com は403（2027-01-02 深夜）
- [読める・日付あり] thansettakij.com、thairath.co.th、nationthailand.com、posttoday.com、mgronline.com、hfocus.org、thaipbs.or.th、spacebar.th の個別記事（WebFetch）。bangkokbiznews.com と lexology.com は403、Chrome は未試行（2027-01-02 昼）
- [読める・日付あり] thansettakij.com、mgronline.com、thebangkokinsight.com、thethaiger.com/th、nationthailand.com、hfocus.org の個別記事（WebFetch）。matichon.co.th は WebFetch 403、Chrome は読める記事とボット検証が出る記事があった。bangkokbiznews.com と ridebuster.com は403、Chrome は未試行（2027-01-02 未明）
- [読める・日付あり] thebangkokinsight.com、thansettakij.com、nationthailand.com、thaipbs.or.th、infoquest.co.th、louisconsultants.com、dfdl.com の個別記事（WebFetch）。nationthailand.com/business の一覧は Chrome で読めた。siamnews.com は WebFetch 403、Chrome は未試行（2027-01-01 夜）
- [読める・日付あり] thailand-business-news.com、nationthailand.com、thansettakij.com、hoonsmart.com、telecomlover.com、th.headtopics.com の個別記事（WebFetch）。thansettakij.com の経済の一覧は Chrome で読めた。bangkokbiznews.com と thaipost.net は WebFetch 403、Chrome は未試行（2026-12-31 深夜2回目）
- [読める・日付あり] hfocus.org、thailandplus.tv、nationthailand.com、thaipbs.or.th、infoquest.co.th、hrmasia.com の個別記事（WebFetch）。pr.moph.go.th、bangkokbiznews.com、lexology.com は WebFetch 403、news.trueid.net は Chrome でも本文なし（2026-12-31 深夜）
- [読める・日付あり] thansettakij.com、posttoday.com、hfocus.org、thailandplus.tv、thailand-business-news.com、th.investing.com の個別記事（WebFetch）。kaohoon.com は Chrome で読めた。cryptotimes.io と sec.or.th は WebFetch 403（2026-12-31 夜）
- [読める・日付あり] nationthailand.com、kaohooninternational.com、thansettakij.com、hfocus.org、th.headtopics.com（Prachachat の転載）の個別記事（WebFetch）。bangkokbiznews.com と pr.moph.go.th は WebFetch 403、Chrome は未試行（2026-12-31 夕方）
- [読めない] thestandard.co は robots.txt が ClaudeBot を禁止しているため開かない。下の「読める」の記録より、この行を優先する（2026-12-31 昼）
- [読める・日付あり] infoquest.co.th、mgronline.com、thansettakij.com、kaohooninternational.com、hoonvision.com、hoonsmart.com、nationthailand.com の個別記事（WebFetch）。matichon.co.th は WebFetch 403・Chrome で読めた。nationthailand.com/business と thansettakij.com の一覧は Chrome で見出しが取れる（2026-12-31 昼）
- [読める・日付あり] mgronline.com、infoquest.co.th、mitihoon.com の個別記事（WebFetch）。matichon.co.th と thaipost.net は WebFetch 403・Chrome で読めた。sec.or.th の発表一覧は Chrome でもページが見つからず、tpso.go.th/news は一覧が出ない（2026-12-30 夕方）
- [読める・日付あり] nationthailand.com、posttoday.com、thairath.co.th、mgronline.com、siamrath.co.th の個別記事（WebFetch）。thansettakij.com の一覧と個別記事、matichon.co.th は Chrome で読めた。dailynews.co.th は WebFetch 403・Chrome でもボット検証、kaohoon.com は WebFetch 403（2026-12-30 午後）
- [読める・日付あり] thansettakij.com、mgronline.com、naewna.com、thestandard.co、nationthailand.com の個別記事（WebFetch）。bangkokbiznews.com は Chrome でもボット検証、infoquest.co.th の株式カレンダーは Chrome でも本文が取れない（2026-12-30 午前）
- [読める・日付あり] nationthailand.com、thansettakij.com、siamrath.co.th、komchadluek.net、thethaiger.com、spacebar.th、thebangkokinsight.com、newsclip.be の個別記事（WebFetch）。thaiairways.com の告知ページは Chrome で読める（2026-12-30 朝）
- [読める・日付あり] mgronline.com、hoonsmart.com、thaipublica.org、pattayamail.com の個別記事（WebFetch）。kaohoon.com は WebFetch 403・Chrome で読めた。bangkokbiznews.com は WebFetch 403（2026-12-30 未明）
- [読める・日付あり] mgronline.com、thairath.co.th、springnews.co.th、siamrath.co.th、nationthailand.com の個別記事と green-forum.ec.europa.eu（WebFetch）。matichon.co.th は WebFetch 403・Chrome で読めた。amarintv.com、dailynews.co.th は WebFetch 403（2026-12-29 夜）
- [読める・日付あり] infoquest.co.th、thethaipress.com、efin.finance、posttoday.com、thansettakij.com、mgronline.com、naewna.com の個別記事（WebFetch）。infoquest.co.th の一覧は Chrome でも見出しがほとんど取れない（2026-12-29 夕方）
- [読める・日付あり] infoquest.co.th、posttoday.com、mitihoon.com の個別記事（WebFetch）。kaohoon.com と thaipost.net は Chrome で読めた（thaipost.net は読み込みが遅く、数秒待つ）。fpo.go.th の発表一覧は Chrome で表題と日付が読める（本文は添付）。bangkokbiznews.com、thaienquirer.com は WebFetch 403（2026-12-29 午後）
- [読める・日付あり] hoonsmart.com、thairath.co.th、thaich.net の個別記事（WebFetch）。kaohoon.com は今回も Chrome で読めた（2026-12-29 昼）
- [読める・日付あり] thansettakij.com、thestandard.co、efin.finance、businesstoday.co、mitihoon.com、infoquest.co.th の個別記事（WebFetch）。kaohoon.com は WebFetch 403・Chrome で読めた。thaipost.net は Chrome でもエラー（2026-12-29 午前）
- [読める・日付あり] mgronline.com、naewna.com、infoquest.co.th、thansettakij.com、nationthailand.com、posttoday.com の個別記事（WebFetch）。infoquest.co.th は本文に掲載日が無い記事がある。bangkokbiznews.com は403。mgronline.com/cyberbiz の一覧は Chrome でも本文が取れない（2026-12-28 夕方）
- [読める・日付あり] thaipbs.or.th、thaipbsworld.com、nationthailand.com、infoquest.co.th、thansettakij.com の個別記事（WebFetch）。dailynews.co.th、kaohoon.com は403で、Chrome は未接続のため未試行（2026-12-28 午後）
- [読める・日付あり] nationthailand.com、thansettakij.com、infoquest.co.th、mgronline.com の個別記事（WebFetch）。kaohoon.com、khaosodenglish.com、matichon.co.th は WebFetch 403・Chrome で読めた（2026-12-28 昼）
- [読める・日付あり] nationthailand.com、thansettakij.com、mgronline.com、posttoday.com、brandbuffet.in.th、pptvhd36.com、jen.jiji.com の個別記事（WebFetch）。biztalknews.com は403で、Chrome でもボット検証のため読めない（2026-12-28 午前）
- [読める・日付あり] infoquest.co.th、thansettakij.com、mgronline.com、nationthailand.com、policywatch.thaipbs.or.th の個別記事（WebFetch）。matichon.co.th は WebFetch 403・Chrome で読めた（2026-12-28 朝）
- [読める・日付あり] nationthailand.com、thansettakij.com、thestandard.co の個別記事（WebFetch）。mgronline.com/business の一覧は Chrome でも本文が取れず、bangkokbiznews.com は403（2026-12-28 未明）
- [読める・日付あり] mgronline.com/business、infoquest.co.th、nationthailand.com、pattayamail.com、thairath.co.th の個別記事（WebFetch）。khaosodenglish.com は403（2026-12-27 夜）
- [読める・日付あり] nationthailand.com と mitihoon.com の個別記事、jen.jiji.com の The Nation 転載、mgronline.com/around（WebFetch）。matichon.co.th は WebFetch 403・Chrome で読めた。thansettakij.com の finance・technology・real-estate・business の一覧は Chrome で読めた（2026-12-27 午後）
- [読める・日付あり] thailand-business-news.com、komchadluek.net、nationtv.tv、mgronline.com/business の個別記事（WebFetch）（2026-12-27 昼）
- [読める・日付あり] moc.go.th/th/gallery/article/detail/… の商務省の発表、pptvhd36.com/wealth の個別記事（WebFetch）。nationthailand.com/business と thansettakij.com/category/economy の一覧は Chrome で日時が取れる（2026-12-27）
- [読めない] bangkokbiznews.com は Chrome でもボット検証、moneyandbanking.co.th の個別記事は本文が空（2026-12-27）
- [読める・日付あり] nationthailand.com、infoquest.co.th、thansettakij.com、posttoday.com、thebangkokinsight.com、thaipbsworld.com の個別記事は WebFetch で読めた（2026-12-26 夜）
- [読める・日付あり] nationtv.tv、hoonvision.com、brandbuffet.in.th の個別記事（WebFetch）。thansettakij.com は今回も WebFetch で読めた。mgronline.com/stockmarket と infoquest.co.th/stock の一覧は Chrome でも記事がほとんど取れない（2026-12-26）
- [読める・日付あり] mitihoon.com、hoonsmart.com、infoquest.co.th、pattayamail.com、egco.com の発表ページ（WebFetch）。matichon.co.th は Chrome。bangkokbiznews.com と dailynews.co.th は今回も403（2026-12-26）
- [読める・日付あり] komchadluek.net、thebangkokinsight.com、marketeeronline.co の個別記事（WebFetch）。matichon.co.th は Chrome でも、記事によってボット検証で読めないものがある（2026-12-26）
- [読める・日付あり] nationthailand.com、posttoday.com、naewna.com、mgronline.com、thansettakij.com の個別記事は今回も WebFetch で読めた。jen.jiji.com/partners/nation/…（The Nation の転載）も読めた（2026-12-26）
- [読める・日付あり] thansettakij.com の一覧（/category/finance、/category/economy）は Chrome でリンクと日時が取れた。kaohoon.com の個別記事も Chrome で読めた（2026-12-25）
- [読める・日付あり] siamrath.co.th の個別記事（WebFetch）。kaohoon.com の個別記事は Chrome なら読めた（2026-12-25）
- [読めない] https://www.thaienquirer.com、https://aseannow.com — 403。ch7.com/en は見出しのみ（2026-12-25）
- [読める・日付あり] news1live.com、ryt9.com、toyota-tsusho.com、logi-today.com の個別ページ（WebFetch）。matichon.co.th は今回も Chrome で読めた（2026-12-25）
- [読める・日付あり] 法律事務所の解説 louisconsultants.com、pimlegal.com。官報 ratchakitcha.soc.go.th の PDF は開けるが文字が化けるので画像から読み取る（2026-12-25）
- [読めない] https://www.thaipost.net の個別記事 — 403（2026-12-25）
- [読める・日付あり] posttoday.com、pptvhd36.com の個別記事、bot.or.th の発表ページと通達PDF（2026-12-24）
- [読める・日付あり] thairath.co.th、infoquest.co.th、reic.or.th/Activities/PressRelease/… の個別ページ（2026-12-24）
- [読める・日付あり] thaipbs.or.th、thaipbsworld.com、thestandard.co、pattayamail.com の個別記事（2026-12-24）
- [読める・日付あり] thansettakij.com、mgronline.com、naewna.com、thebangkokinsight.com の個別記事 — WebFetch で本文と日付が取れる（2026-12-24）
- [読めない] https://www.matichon.co.th、https://www.kaohoon.com — WebFetch は403。matichon は Chrome なら読めた（2026-12-24）
- [読める・日付あり] https://www.nationthailand.com/business — 見出しと日付が取れる。タイはここを主にする（2026-12-21）
- [読めない] https://www.bangkokpost.com/business — tollbit へ転送され402。RSS（/rss/data/business.xml）も同じ（2026-12-21）
- [読めない] https://www.prachachat.net/economy — 403（2026-12-20）
- [読めない] https://www.bangkokbiznews.com — 403（2026-12-18）
- [読めない] https://www.thaigov.go.th/news/contents/details、https://www.dailynews.co.th/ — 403（2026-12-20）
- [読めない] https://www.set.or.th/en/about/mediacenter/news-release — JavaScript で本文が空（2026-12-18）
- [読めない] https://www.boi.go.th のプレスリリース一覧 — JavaScript で本文が空（2026-12-18）

## インドネシア

- [読める・日付あり] wartaekonomi.co.id、viva.co.id、beritasatu.com、katadata.co.id、journalarta.com、liputan6.com、investortrust.id、cnnindonesia.com、cnbcindonesia.com、kumparan.com、medcom.id の個別記事（WebFetch）。ekonomi.bisnis.com は WebFetch 403・Chrome で読めた。inilah.com は403、Chrome は未試行（2027-01-02 深夜）
- [読める・日付あり] travel.kompas.com、industri.kontan.co.id、investortrust.id、idntimes.com、cnnindonesia.com、ekonomi.republika.co.id、kabarbursa.com、viva.co.id の個別記事（WebFetch）。mediaindonesia.com と disway.id は403、Chrome は未試行（2027-01-02 昼）
- [読める・日付あり] akurat.co、portalmadura.com、megapolitan.kompas.com、regional.kontan.co.id、industri.kontan.co.id、news.ddtc.co.id、cnbcindonesia.com の個別記事（WebFetch）。rm.id は403、idxchannel.com は522、どちらも Chrome は未試行（2027-01-02 未明）
- [読める・日付あり] katadata.co.id、idntimes.com、jawapos.com、liputan6.com、cnbcindonesia.com、kabarbursa.com の個別記事（WebFetch）。ojk.go.id の発表は WebFetch 無応答・Chrome でも読み込みが終わらず。periskop.id は robots.txt が ClaudeBot を禁止しているため開かない（2027-01-01 夜）
- [読める・日付あり] finance.detik.com、jakartaglobe.id、industri.kontan.co.id、nasional.kontan.co.id、beritasatu.com、suara.com、jabarekspres.com、rri.co.id の個別記事、policy.trade.ec.europa.eu の資料（WebFetch）。regional.bisnis.com、consilium.europa.eu、europarl.europa.eu は403、dataindonesia.id は本文が取れない（2026-12-31 深夜2回目）
- [読める・日付あり] finance.detik.com、katadata.co.id、wartaekonomi.co.id、industry.co.id、cnbcindonesia.com、nasional.kontan.co.id の個別記事（WebFetch）（2026-12-31 深夜）
- [読める・日付あり] finance.detik.com（日付別の一覧と個別記事）、cnbcindonesia.com、news.ddtc.co.id、industri.kontan.co.id、kumparan.com、cnnindonesia.com、investortrust.id の個別記事（WebFetch）（2026-12-31 夜）
- [読める・日付あり] money.kompas.com、nasional.kontan.co.id、finance.detik.com、news.detik.com、cnbcindonesia.com、katadata.co.id、industry.co.id、cnnindonesia.com、idntimes.com の個別記事（WebFetch）（2026-12-31 夕方）
- [読めない] periskop.id は robots.txt が ClaudeBot を禁止しているため開かない（2026-12-31 昼）
- [読める・日付あり] detik.com、kompas.com、kontan.co.id、katadata.co.id、bareksa.com、idntimes.com、cnbcindonesia.com、liputan6.com、jakartaglobe.id の個別記事（WebFetch）。en.tempo.co は403、investortrust.id は429、kemendag.go.id は応答なし（2026-12-31 昼）
- [読めない] www.antaranews.com は robots.txt が ClaudeBot を禁止しているため、Chrome でも開かない。地方版（bali.antaranews.com など）も末尾で AI 向けの収集を禁じているので、ほかの出典を使う（2026-12-30 夕方）
- [読める・日付あり] beritanasional.com、kumparan.com、sawitindonesia.com、wartaekonomi.co.id、industri.kontan.co.id、environment.ec.europa.eu の個別ページ（WebFetch）。tirto.id と inilah.com は403（2026-12-30 夕方）
- [読める・日付あり] finance.detik.com の日付別の一覧、investortrust.id、wartaekonomi.co.id、telset.id、katadata.co.id、money.kompas.com の個別記事（WebFetch）。voi.id は WebFetch 403・Chrome で読めた（2026-12-30 午後）
- [読める・日付あり] finance.detik.com、idxchannel.com、nasional.kontan.co.id、cnbcindonesia.com、news.ddtc.co.id、bcasekuritas.co.id、money.kompas.com の個別記事（WebFetch）。ekonomi.bisnis.com は WebFetch 403・Chrome で読めた。literasihukum.com は403（2026-12-30 午前）
- [読める・日付あり] ojk.go.id の発表一覧と発表ページ、keuangan.kontan.co.id、cnbcindonesia.com、katadata.co.id、biz.kompas.com、infobanknews.com、indonesiabusinesspost.com の個別記事（WebFetch）。ekonomi.bisnis.com は Chrome で読めた。literasihukum.com は WebFetch 403（2026-12-30 朝）
- [読める・日付あり] cnbcindonesia.com、beritasatu.com、suara.com、keuangan.kontan.co.id、luminasia.id の個別記事（WebFetch）。thejakartapost.com と ekonomi.bisnis.com は WebFetch 403・Chrome で読めた。en.tempo.co、ekbis.sindonews.com は WebFetch 403（2026-12-30 未明）
- [読める・日付あり] investor.id、idxchannel.com、industry.co.id、jakartaglobe.id、kontan.co.id の個別記事（WebFetch）（2026-12-29 夜）
- [読める・日付あり] rri.co.id、periskop.id、pontianakpost.jawapos.com、finance.detik.com、investor.id、liputan6.com、wartaekonomi.co.id、aktual.com の個別記事（WebFetch）（2026-12-29 夕方）
- [読める・日付あり] periskop.id、investor.id、beritasatu.com、finance.detik.com、cnnindonesia.com、investasi.kontan.co.id、jakartaglobe.id の個別記事（WebFetch）。en.tempo.co、voi.id は403（2026-12-29 午後）
- [読める・日付あり] industri.kontan.co.id、akurat.co、kumparan.com、cnnindonesia.com、bcasekuritas.co.id の個別記事（WebFetch）（2026-12-29 昼）
- [読める・日付あり] rri.co.id、finance.detik.com、nasional.kompas.com、news.ddtc.co.id、nasional.kontan.co.id、cnbcindonesia.com の個別記事と jdih.kemenkeu.go.id の規則ページ（WebFetch）。kemenkoinfra.go.id は WebFetch 403・Chrome で読めた。investortrust.id は503、korlantas.polri.go.id は証明書エラー（2026-12-29 午前）
- [読める・日付あり] finance.detik.com、periskop.id、suara.com、kontan.co.id の個別記事（WebFetch）（2026-12-28 夕方）
- [読める・日付あり] kontan.co.id、investortrust.id、theiconomics.com、katadata.co.id の個別記事（WebFetch）。mediakompeten.co.id は520（2026-12-28 午後）
- [読める・日付あり] keuangan.kontan.co.id、periskop.id、infobanknews.com、katadata.co.id、jawapos.com の個別記事（WebFetch）。cnbcindonesia.com は表示日が新しくても中身が数か月前の記事がある（2026-12-28 昼）
- [読める・日付あり] nasional.kontan.co.id、rri.co.id、ekonomi.republika.co.id、katadata.co.id、investortrust.id、nu.or.id、owrite.id の個別記事（WebFetch）。bmkg.go.id は WebFetch 403・Chrome でも本文が途中で切れる（2026-12-28 午前）
- [読める・日付あり] nasional.kontan.co.id、cnbcindonesia.com、investortrust.id、nasional.kompas.com、jawapos.com、owrite.id の個別記事（WebFetch）。kemenhub.go.id は拒否、cnbcindonesia.com/news/indeks は404（2026-12-28 朝）
- [読める・日付あり] industri.kontan.co.id、cnnindonesia.com、cnbcindonesia.com、oto.detik.com、finance.detik.com、gapki.id、gaikindo.or.id の個別記事（WebFetch）（2026-12-28 未明）
- [読める・日付あり] nasional.kontan.co.id、news.ddtc.co.id、wartaekonomi.co.id、finance.detik.com の個別記事（WebFetch）。pasal.id と harianterbit.com は403、peraturan.go.id は応答なし（2026-12-27 夜）
- [読める・日付あり] nasional.kontan.co.id、investor.id、finance.detik.com、indonesiabusinesspost.com、news.ddtc.co.id、jpnn.com の個別記事（WebFetch）。voi.id と news.espos.id は403、investortrust.id は一部429（2026-12-27 午後）
- [読める・日付あり] cnbcindonesia.com、cnnindonesia.com、finance.detik.com、wartaekonomi.co.id、industri.kontan.co.id の個別記事（WebFetch）（2026-12-27 昼）
- [読めない] pembiayaan.pu.go.id（Chrome でも403）、harian.disway.id（ボット検証）、rmol.id — 403（2026-12-27）
- [読める・日付あり] kontan.co.id の industri・keuangan・investasi・nasional の各トップ、investortrust.id のトップ、finance.detik.com/indeks?date=MM%2FDD%2F2026（WebFetch）。theiconomics.com、theeconopost.com、suara.com、periskop.id の個別記事も読めた（2026-12-27）
- [読めない] www.tempo.co、timexkupang.fajar.co.id — 403（2026-12-27）
- [読める・日付あり] idxchannel.com、jawapos.com、wartaekonomi.co.id、investortrust.id、nasional.kompas.com の個別記事（WebFetch）。thejakartapost.com は403、setkab.go.id の一覧は古いコピー（2026-12-26 夜）
- [読める・日付あり] cnnindonesia.com、news.detik.com、rri.co.id、metrotvnews.com、radarbatu.jawapos.com の個別記事（WebFetch）。kitabisa.com と ekonomi.bisnis.com は403（2026-12-26）
- [読める・日付あり] akurat.co、journalarta.com、ikpi.or.id の個別記事（WebFetch）。cnbcindonesia.com は Chrome でも読み込みに時間がかかる。finance.detik.com の一覧は応答なし（2026-12-26）
- [読める・日付あり] ecobiz.asia、listrikindonesia.com、periskop.id、investor.id、hukumonline.com、radarbali.jawapos.com の個別記事と kontan.co.id の各一覧（WebFetch）。tokyobrief.com は WebFetch が403、Chrome なら読めた。ekbis.sindonews.com は403（2026-12-26）
- [読める・日付あり] medcom.id、lombokpost.jawapos.com、inews.id、jawapos.com、money.kompas.com、gapki.id、suara.com の個別記事（WebFetch）（2026-12-26）
- [読める・日付あり] beritasatu.com、tekno.kompas.com、topbusiness.id、dewanekonomi.go.id の個別ページ（2026-12-25）
- [読めない] https://kemensos.go.id、https://ekraf.go.id、https://www.pikiran-rakyat.com — 403（2026-12-25）
- [読める・日付あり] news.ddtc.co.id、nasional.kompas.com、health.detik.com の個別記事。jdih.kemenkeu.go.id の規則ページ（本文 PDF は文字が取れないので画像として読む）（2026-12-25）
- [日付なし] katadata.co.id の個別記事 — 本文は読めるが日付が取れない（2026-12-25）
- [読める・日付あり] idntimes.com、idxchannel.com、jakartaglobe.id、investortrust.id、setkab.go.id の個別記事（2026-12-25）
- [読めない] https://en.tempo.co、https://tirto.id、https://rm.id、https://peraturan.bpk.go.id — 403。ekon.go.id は証明書エラー、jdih.kemendag.go.id は名前解決できず（2026-12-25）
- 注意：datacenter.ortax.org はページに自動取得を禁じる趣旨の記載がある。人の確認が済むまで使わない（2026-12-25）
- [読める・日付あり] prtimes.com（日系企業の発表）、zaikei.co.jp の個別記事（2026-12-25）
- 注意：antaranews.com は記事の末尾で、許可の無い AI 向けの自動収集を禁じている。使い続けてよいか人の確認が済むまで、ほかの出典を優先する（2026-12-25）
- [読める・日付あり] ojk.go.id の発表ページ、antaranews.com、investasi.kontan.co.id、idxchannel.com、bareksa.com、beritanasional.com、bantentv.com の個別記事（2026-12-24）
- [読めない] https://jakarta.suaramerdeka.com、https://daerah.sindonews.com — 403（2026-12-24）
- [読める・日付あり] bi.go.id のニュースリリース、idntimes.com、periskop.id、rri.co.id、keuangan.kontan.co.id、liputan6.com の個別記事（2026-12-24）
- [読めない] https://voi.id — 403（2026-12-24）
- [読める・日付あり] cnnindonesia.com、industri.kontan.co.id、otomotif.kompas.com、suara.com、ekonomi.republika.co.id、banten.antaranews.com の個別記事（2026-12-24）
- [読めない] https://mediaindonesia.com、https://www.mkri.id — 403（2026-12-24）
- [読める・日付あり] wartaekonomi.co.id、nasional.kontan.co.id、finance.detik.com、bali.antaranews.com の個別記事（2026-12-24）
- [読めない] https://en.antaranews.com/business — 301 でポート8080付きの別URLへ転送される（2026-12-22）
- [日付なし] https://en.antaranews.com/business-investment と https://en.antaranews.com/ — 読める。一覧は相対時刻のみ、本文に日付あり（2026-12-22）
- [読める・日付あり] https://www.cnbcindonesia.com/news/… の個別記事 — 読める（2026-12-22）
- [読めない] https://ekonomi.bisnis.com/ と /rss — 403（2026-12-21）
- [読めない] https://en.antaranews.com/economy — 404（2026-12-19）

## ベトナム

- [読める・日付あり] haiphongport.com.vn、vietnamplus.vn、baohaiphong.vn、congly.vn、mekongasean.vn、vietnamnews.vn、en.sggp.org.vn、vtv.vn、baolaocai.vn の個別記事（WebFetch）。vietnam.vn と globenewswire.com は403、Chrome は未試行（2027-01-02 深夜）
- [読める・日付あり] tuoitre.vn、baonghean.vn、en.baoquocte.vn、nguoiquansat.vn、bnews.vn、tienphong.vn、vneconomy.vn、thuongtruong.com.vn、haiphongport.com.vn の個別記事（WebFetch）。thuongtruong.com.vn は上部に閲覧日が出るので本文の日付を見る（2027-01-02 昼）
- [読める・日付あり] dantri.com.vn、tienphong.vn、tuoitre.vn、vietnamnet.vn/en、vietnamplus.vn、bnews.vn、congly.vn、cafef.vn の個別記事（WebFetch）（2027-01-02 未明）
- [読める・日付あり] vietnamplus.vn、thoibaotaichinhvietnam.vn、cafef.vn、luatvietnam.vn、vnexpress.net、tuoitre.vn、congly.vn、nhandan.vn の個別記事（WebFetch）（2027-01-01 夜）
- [読める・日付あり] vietnamplus.vn、thoibaonganhang.vn、cafef.vn、thoibaotaichinhvietnam.vn、vnexpress.net、24h.com.vn、baolaocai.vn、znews.vn、viet-jo.com の個別記事（WebFetch）。brandsvietnam.com は403（2026-12-31 深夜2回目）
- [読める・日付あり] baoxaydung.vn、baodautu.vn、nhipsongkinhdoanh.vn、vtv.vn、baotintuc.vn、thuehaiquan.tapchikinhtetaichinh.vn の個別記事（WebFetch）（2026-12-31 深夜）
- [読める・日付あり] thoibaotaichinhvietnam.vn、cand.vn、baochinhphu.vn、vneconomy.vn、vtv.vn、vir.com.vn の個別記事、vietnamtradeportal.gov.vn の法令PDF（WebFetch）。luatnguyen.vn は条文が読めるがページの日付は未確認（2026-12-31 夜）
- [読める・日付あり] baochinhphu.vn、vnexpress.net、vtv.vn、nguoiduatin.vn、doisongphapluat.com.vn、vietstock.vn、cafef.vn、znews.vn、vneconomy.vn の個別記事（WebFetch）（2026-12-31 夕方）
- [読める・日付あり] vneconomy.vn、thanhnien.vn、baoxaydung.vn、baodautu.vn、dantri.com.vn、znews.vn、cafef.vn、bnews.vn、vietnamnet.vn（英語版）、diendandoanhnghiep.vn、viet-jo.com の個別記事（WebFetch）（2026-12-31 昼）
- [読める・日付あり] tuoitre.vn、znews.vn、viettimes.vn、tapchihangkhong.vn、dantri.com.vn、vnexpress.net、vietnamplus.vn、baotintuc.vn、viet-jo.com の個別記事（WebFetch）。vir.com.vn/money-banking の一覧は410（2026-12-30 夕方）
- [読める・日付あり] 24h.com.vn、afamily.vn、luatvietnam.vn、vietstock.vn、tuoitre.vn、vietnamnet.vn/en、en.vneconomy.vn、vietnam-briefing.com、ata-legal.com の個別記事（WebFetch）。moit.gov.vn は403（2026-12-30 午後）
- [読める・日付あり] vnexpress.net、mekongasean.vn、sggp.org.vn、nhandan.vn、htv.vn、tienphong.vn、znews.vn、viet-jo.com の個別記事（WebFetch）。vov.vn は本文に日付なし（2026-12-30 午前）
- [読める・日付あり] baochinhphu.vn、vnexpress.net、en.vietnamplus.vn、vir.com.vn、viet-jo.com の一覧と個別記事、cafef.vn、voh.com.vn の個別記事（WebFetch）。english.vov.vn は本文に日付なし（2026-12-30 朝）
- [読める・日付あり] vnexpress.net、dantri.com.vn、cafef.vn、vietnamplus.vn、baochinhphu.vn、vietnamnet.vn の個別記事（WebFetch）（2026-12-30 未明）
- [読める・日付あり] bnews.vn、en.vietnamplus.vn、cafef.vn、congthuong.vn、baodautu.vn、vir.com.vn、viet-jo.com の個別記事（WebFetch）（2026-12-29 夜）
- [読める・日付あり] baochinhphu.vn、vietnamplus.vn（越・英）、congthuong.vn、dantri.com.vn、baogialai.com.vn の個別記事（WebFetch）（2026-12-29 夕方）
- [読める・日付あり] theinvestor.vn、znews.vn、baoxaydung.vn、vietnamplus.vn、tienphong.vn、baolaocai.vn、cafef.vn の個別記事（WebFetch）（2026-12-29 午後）
- [読める・日付あり] baochinhphu.vn（政府公報）、vir.com.vn、tienphong.vn、voh.com.vn、vn.investing.com の個別記事、impacts.savills.com の調査の原典（WebFetch）。不動産会社の調査は、報道が全市場の数字を自国の数字のように書くことがあるので原典を見る（2026-12-29 昼）
- [読める・日付あり] bbw.vn（ブルームバーグ・ビジネスウィークのベトナム版）、bnews.vn、thoibaotaichinhvietnam.vn、vnexpress.net、tuoitre.vn、en.vneconomy.vn の個別記事（WebFetch）（2026-12-29 午前）
- [読める・日付あり] tuoitre.vn、baodanang.vn、cafef.vn、en.vietnamplus.vn、thoibaotaichinhvietnam.vn、congthuong.vn の個別記事（WebFetch）。english.vov.vn は記事に日付が無い（2026-12-28 夕方）
- [読める・日付あり] vnexpress.net、baogialai.com.vn、cand.vn、daibieunhandan.vn、cafef.vn の個別記事（WebFetch）（2026-12-28 午後）
- [読める・日付あり] vietnamplus.vn、vtv.vn、viettimes.vn、znews.vn、vir.com.vn の個別記事（WebFetch）（2026-12-28 昼）
- [読める・日付あり] tuoitre.vn、dantri.com.vn、vnexpress.net、vietstock.vn、vietnamnet.vn、nguoiquansat.vn、en.vneconomy.vn の個別記事（WebFetch）（2026-12-28 午前）
- [読める・日付あり] dtinews.dantri.com.vn、en.vietnamplus.vn、baotintuc.vn、doanhnghieptiepthi.vn、vir.com.vn、baochinhphu.vn、vnexpress.net の個別記事（WebFetch）。vietnamtourism.gov.vn の統計ページは接続エラー（2026-12-28 朝）
- [読める・日付あり] jen.jiji.com の Tuoi Tre 転載、jetro.go.jp の短信、en.baochinhphu.vn、en.nhandan.vn、vietnamplus.vn の個別記事（WebFetch）。news.laodong.vn は本文が空（2026-12-28 未明）
- [読める・日付あり] baochinhphu.vn、en.vietnamplus.vn、news.tuoitre.vn、vnexpress.net の個別記事（WebFetch）。viet-jo.com/news/ の一覧は404（2026-12-27 夜）
- [読める・日付あり] baochinhphu.vn、baotintuc.vn、congthuong.vn、vietnamnet.vn/en、en.nhandan.vn、theinvestor.vn、vneconomy.vn の個別記事（WebFetch）。tapchicongthuong.vn は無応答（2026-12-27 午後）
- [読める・日付あり] baochinhphu.vn、mekongasean.vn、vietnamnews.vn、baogialai.com.vn、baodongnai.com.vn、tienphong.vn の個別記事（WebFetch）。moc.gov.vn は証明書エラー（2026-12-27 昼）
- [読める・日付あり] congthuong.vn、congly.vn、mekongasean.vn、znews.vn、thoibaonganhang.vn、thoibaotaichinhvietnam.vn の個別記事、baochinhphu.vn/kinh-te.htm と en.vietnamplus.vn/business/ の一覧（WebFetch）。thoibaonganhang.vn と baodautu.vn は上部に閲覧日が出るので本文の日付で確かめる（2026-12-27）
- [読める・日付あり] en.vietnamplus.vn、dantri.com.vn、sggp.org.vn、baodautu.vn、cafef.vn、theinvestor.vn、vir.com.vn の個別記事（WebFetch）（2026-12-26 夜）
- [読める・日付あり] en.sggp.org.vn、en.nhandan.vn、tapchicongthuong.vn、voh.com.vn、mekongasean.vn、trungtamwto.vn、technode.global の個別記事（WebFetch）（2026-12-26）
- [読める・日付あり] baodautu.vn、thanhnien.vn、voh.com.vn、dtinews.dantri.com.vn の個別記事（WebFetch）。news.laodong.vn は本文が空（2026-12-26）
- [読める・日付あり] daidoanket.vn の個別記事、vnexpress.net/kinh-doanh と e.vnexpress.net/news/business、vir.com.vn の一覧（WebFetch）（2026-12-26）
- [読める・日付あり] xaydungchinhsach.chinhphu.vn（決議の全文）、tapchihangkhong.vn、vir.com.vn、jinacoin.ne.jp の個別ページ（WebFetch）。znews.vn は読めるが日付が取れなかった。sbigroup.co.jp は WebFetch が403、Chrome なら読めた（2026-12-26）
- [読める・日付あり] voh.com.vn の個別記事、www.uob.com.vn の発表ページ。theinvestor.vn と viet-jo.com は一覧も読めた（2026-12-25）
- [読める・日付あり] haiphong.gov.vn、en.vneconomy.vn、thoibaonganhang.vn、doanhnghieptiepthi.vn の個別記事。豪州の航空の話題は abc.net.au、airwaysmag.com、flighthacks.com.au（2026-12-25）
- [読めない] https://www.vietnam.vn、https://australianaviation.com.au — 403（2026-12-25）
- [読める・日付あり] cafef.vn、kenh14.vn、k-tai.watch.impress.co.jp の個別記事（2026-12-25）
- [読める・日付あり] news.tuoitre.vn、theinvestor.vn の個別記事（2026-12-25）
- [読める・日付あり] baotintuc.vn、nhandan.vn、sggp.org.vn、thoibaotaichinhvietnam.vn、viet-jo.com、sumitomocorp.com の個別ページ（2026-12-24）
- [読める・日付あり] vneconomy.vn、anninhthudo.vn、genk.vn、tienphong.vn、congluan.vn の個別記事。daibieunhandan.vn も本文は読める（2026-12-24）
- [読める・日付あり] suckhoedoisong.vn、vtv.vn、congthuong.vn、e.vnexpress.net、vietnamnet.vn の個別記事（2026-12-24）
- [読めない] https://thuvienphapluat.vn、https://danviet.vn、https://van.nongnghiepmoitruong.vn — 403（2026-12-24）
- [読める・日付あり] vnexpress.net、dantri.com.vn、tuoitre.vn、www.vietnamplus.vn（ベトナム語版）、baochinhphu.vn、baoxaydung.vn、tapchicongthuong.vn、vcci.com.vn の個別記事（2026-12-24）
- [日付なし] https://vietnamnews.vn/economy — 見出しは取れるが日付が無く、古い記事が混じる（2026-12-21）
- [読めない] https://en.vietnamplus.vn/economy.vnp — 404（2026-12-19）

## フィリピン

- [読める・日付あり] philstar.com、gmanetwork.com、context.ph、tribune.net.ph、manilatimes.net の個別記事（WebFetch）。bworldonline.com と journal.com.ph は Chrome で読めた。bilyonaryo.com は Chrome でもボット検証、rappler.com、fas.usda.gov、pia.gov.ph は403、Chrome は未試行（2027-01-02 深夜）
- [読める・日付あり] context.ph、tribune.net.ph、philstar.com、pna.gov.ph、infrapppworld.com の個別記事（WebFetch）。manilatimes.net は WebFetch で読める記事と308になる記事があり、後者は Chrome で読めた。ppp.gov.ph は403、Chrome は未試行（2027-01-02 昼）
- [読める・日付あり] philstar.com/business、manilatimes.net/business、tribune.net.ph/business の一覧と個別記事、context.ph、pna.gov.ph、thephilbiznews.com（WebFetch）。sec.gov.ph は Chrome でもボット検証（2027-01-02 未明）
- [読める・日付あり] philstar.com、manilatimes.net、tribune.net.ph、context.ph、gmanetwork.com の個別記事（WebFetch）。sec.gov.ph と business.inquirer.net は WebFetch 403（2027-01-01 夜）
- [読める・日付あり] context.ph、tribune.net.ph、philstar.com、manilatimes.net、jen.jiji.com の Manila Bulletin 転載の個別記事（WebFetch）。panaynews.net は WebFetch 307・Chrome で読めた。mb.com.ph は403（2026-12-31 深夜2回目）
- [読める・日付あり] philstar.com（The Freeman を含む）、tribune.net.ph、context.ph、sunstar.com.ph の個別記事（WebFetch）。bworldonline.com は今回は Chrome で読めた。mb.com.ph は403、businessmirror.com.ph と bsp.gov.ph は robots のため開かない（2026-12-31 深夜）
- [読める・日付あり] pna.gov.ph、context.ph、tribune.net.ph、nwpc.dole.gov.ph、gmanetwork.com、fintechnews.ph の個別記事（WebFetch）。business.inquirer.net は WebFetch 403・Chrome もボット検証、ppp.gov.ph は403（2026-12-31 夜）
- [読める・日付あり] gmanetwork.com、tribune.net.ph、manilatimes.net、philstar.com、context.ph、portcalls.com（日付表示なし）の個別記事（WebFetch）。gmanetwork.com/news/money の一覧は JavaScript で出ない（2026-12-31 夕方）
- [読めない] www.pse.com.ph と bsp.gov.ph は robots.txt が一部の検索ロボット以外を全面禁止にしているため、Chrome でも開かない。下の「読める」の記録より、この行を優先する（2026-12-31 昼）
- [読める・日付あり] da.gov.ph、philstar.com、manilatimes.net、tribune.net.ph、insiderph.com、gmanetwork.com、context.ph の個別記事（WebFetch）。bworldonline.com の個別記事は Chrome で読めた（2026-12-31 昼）
- [読める・日付あり] tribune.net.ph、context.ph、gmanetwork.com の個別記事（WebFetch）。da.gov.ph と bworldonline.com の個別記事は Chrome で読めた。dhsud.gov.ph と ppp.gov.ph は Chrome でもボット検証（2026-12-30 夕方）
- [読める・日付あり] manilatimes.net、tribune.net.ph、philstar.com、gmanetwork.com、newsbytes.ph、context.ph、focusgn.com、newswav.com の個別記事（WebFetch）。bworldonline.com は WebFetch 403・Chrome で読めた（2026-12-30 午後）
- [読める・日付あり] manilatimes.net、tribune.net.ph、philstar.com、insiderph.com、context.ph の個別記事（WebFetch）。bworldonline.com と ph.emb-japan.go.jp の個別ページは WebFetch 403・Chrome で読めた（2026-12-30 午前）
- [読める・日付あり] pna.gov.ph/article、philstar.com、tribune.net.ph、context.ph、newswav.com（Manila Times 配信）の個別記事（WebFetch）。bworldonline.com の個別記事は WebFetch 403・Chrome で読めた。business.inquirer.net は Chrome でもボット検証（2026-12-30 朝）
- [読める・日付あり] philstar.com、gmanetwork.com、context.ph、tribune.net.ph の個別記事（WebFetch）。bworldonline.com は Chrome で読めた。psa.gov.ph はボット検証で Chrome も不可。malaya.com.ph、newsinfo.inquirer.net は WebFetch 403（2026-12-30 未明）
- [読める・日付あり] context.ph、manilatimes.net、pna.gov.ph、gmanetwork.com、bitpinas.com、philstar.com の個別記事（WebFetch）。bsp.gov.ph の個別発表は Chrome でも表題と日付だけ（2026-12-29 夜）
- [読める・日付あり] manilatimes.net、context.ph、tribune.net.ph、philstar.com の個別記事（WebFetch）。dof.gov.ph と bworldonline.com は Chrome で開いた。sc.judiciary.gov.ph は WebFetch 403・Chrome で読めた（2026-12-29 夕方）
- [読める・日付あり] da.gov.ph、context.ph、tribune.net.ph の個別記事（WebFetch）。dof.gov.ph は WebFetch 403・Chrome で読めた。bworldonline.com は Chrome。manilastandard.net、malaya.com.ph は403、business.inquirer.net は Chrome でボット検証（2026-12-29 午後）
- [読める・日付あり] bsp.gov.ph の発表の一覧（?TabId=1）と個別ページ、bworldonline.com の個別記事（Chrome）。context.ph、manilatimes.net、philstar.com、businessmirror.com.ph、tribune.net.ph の個別記事（WebFetch）。bnc.bilyonaryo.com は403（2026-12-29 昼）
- [読める・日付あり] tribune.net.ph、insiderph.com、philstar.com、context.ph の個別記事（WebFetch）。bworldonline.com は WebFetch 403・Chrome で読めた。amro-asia.org の PDF は本文を文字にできない（2026-12-28 夕方）
- [読める・日付あり] context.ph、tribune.net.ph、insiderph.com、sunstar.com.ph の個別記事（WebFetch）。rappler.com は403で、robots.txt も ClaudeBot を禁じているため開かない。inquirer.net は403（2026-12-28 午後）
- [読めない] businessmirror.com.ph — robots.txt が、許可一覧に無いクローラーを全ページ禁止にしている。CLAUDE.md の「robots で禁止」にあたるので使わない。下の行の「読める」より、この行を優先する（2026-12-28 昼）
- [読める・日付あり] dailyguardian.com.ph、newswatchplus.ph の個別記事（WebFetch）。mb.com.ph は Chrome でもボット検証（2026-12-28 昼）
- [読める・日付あり] tribune.net.ph/business の一覧と個別記事、context.ph、manilatimes.net、philstar.com の個別記事（WebFetch）。bworldonline.com は WebFetch 403・Chrome で読めた（2026-12-28 午前）
- [読める・日付あり] philstar.com、context.ph、manilatimes.net、businessmirror.com.ph、gmanetwork.com、tribune.net.ph、sunstar.com.ph、dbm.gov.ph の個別ページ（WebFetch）。bworldonline.com の個別記事は Chrome。manilastandard.net、rappler.com、business.inquirer.net は WebFetch 403（2026-12-28 朝）
- [読める・日付あり] philstar.com/business の一覧と個別記事、businessmirror.com.ph、context.ph、tribune.net.ph/business、manilatimes.net/business（WebFetch）。pna.gov.ph/categories/business は404、fas.usda.gov と world-grain.com は403（2026-12-28 未明）
- [読める・日付あり] context.ph のトップ、philstar.com の個別記事と一覧、manilatimes.net と businessmirror.com.ph の一覧（WebFetch）。tribune.net.ph/business は応答なし、gmanetwork.com/news/topstories は一覧が出ない（2026-12-27 夜）
- [読める・日付あり] philstar.com、businessmirror.com.ph、tribune.net.ph、manilatimes.net、canadianinquirer.net の個別記事と tieza.gov.ph の制度ページ（WebFetch）。psa.gov.ph は403、pna.gov.ph/latest は404（2026-12-27 午後）
- [読める・日付あり] context.ph、gmanetwork.com、philstar.com、tribune.net.ph、powerphilippines.com、businessmirror.com.ph の個別記事（WebFetch）。business.inquirer.net は Chrome でもボット検証（2026-12-27 昼）
- [読める・日付あり] gmanetwork.com/news/topstories、businessmirror.com.ph、pna.gov.ph/article、thephilbiznews.com の個別記事、tribune.net.ph/business と context.ph の一覧（WebFetch）。rappler.com は Chrome なら読めた（2026-12-27）
- [読めない] mb.com.ph は Chrome でもボット検証、gmanetwork.com/news/money の一覧は出ない（2026-12-27）
- [読める・日付あり] philstar.com、furtherasia.com、context.ph、avgeek.ph の個別記事（WebFetch）。business.inquirer.net と mb.com.ph は Chrome でもボット検証、manilastandard.net は403（2026-12-26 夜）
- [読める・日付あり] philstar.com、context.ph、tribune.net.ph、businessmirror.com.ph の個別記事（WebFetch）（2026-12-26）
- [読める・日付あり] da.gov.ph の Department Circulars 一覧と通達 PDF（PDF は応答なしのこともある）、context.ph、tribune.net.ph/business の一覧（WebFetch）。bworldonline.com は Chrome（2026-12-26）
- [読める・日付あり] da.gov.ph、dzrh.com.ph（日付なし）、manilatimes.net の個別記事（WebFetch）。ipophil.gov.ph は Chrome なら読めた。business.inquirer.net は今回 Chrome でもボット検証（2026-12-26）
- [読める・日付あり] philstar.com/business/… の個別記事、newswav.com の Manila Times 配信（WebFetch。philstar は応答なしのこともあり、Chrome なら読めた）、lrta.gov.ph の発表。business.inquirer.net は今回も Chrome なら読めた。manilastandard.net は Chrome でもボット検証（2026-12-26）
- [読める・日付あり] fas.usda.gov/data/gain/… の要約ページは Chrome なら読めた（WebFetch は403、報告書 PDF は未読）。newswav.com の配信記事（2026-12-25）
- [読める・日付あり] insiderph.com、www.sunstar.com.ph の個別記事（WebFetch）（2026-12-25）
- [読めない] https://manilastandard.net、https://bilyonaryo.com の個別記事 — 403（2026-12-25）
- [読める・日付あり] https://business.inquirer.net の個別記事は Chrome なら読めた。WebFetch は403（2026-12-25）
- [読めない] https://pia.gov.ph、https://mb.com.ph の個別記事 — 403（2026-12-24）
- [読める・日付あり] pse.com.ph の個別の発表ページ、finance.yahoo.com の配信記事（2026-12-24）
- [読める・日付あり] newsbytes.ph の個別記事。bworldonline.com の個別記事は WebFetch だと403だが、Chrome なら読めた（2026-12-24）
- [読める・日付あり] tribune.net.ph、businessmirror.com.ph、context.ph、powerphilippines.com、gmanetwork.com、newsinfo.inquirer.net、philstar.com、pna.gov.ph/article/… 、jica.go.jp の個別記事（一覧は未確認）（2026-12-24）
- [読める・日付あり] https://www.manilatimes.net/business — 2026-12-22 は当日の一覧が返り、個別記事の本文に日付あり。ただし保存コピーが1か月古いことがあった（2026-12-21）ので本文の日付で確かめる（2026-12-22）
- [読める] https://edge.pse.com.ph/downloadHtml.do?file_id=… — PSE Edge の開示本文（2026-12-22）
- [読めない] https://www.bsp.gov.ph/SitePages/MediaAndResearch/MediaList.aspx — 目次のみ（JavaScript）（2026-12-22）
- [読めない] https://www.sec.gov.ph/ — 403（2026-12-22）
- [読めない] https://www.pna.gov.ph/categories/business — 403（2026-12-21）
- [読めない] https://www.bworldonline.com/latest-news/ と /feed/ — 403（2026-12-21）
- [読めない] https://business.inquirer.net/、https://mb.com.ph/category/business — 403（2026-12-19）
- [読めない] https://www.philstar.com/business — 応答なし（2026-12-19）
- [読めない] https://pco.gov.ph — 403（2026-12-19）

## マレーシア

- [読める・日付あり] theedgemalaysia.com の一覧と個別記事、penangtoday.my（Chrome）。freemalaysiatoday.com、mediaselangor.com、english.news.cn、thestar.com.my、news.somo.com.my、lom.agc.gov.my の官報PDF（WebFetch）。lom.agc.gov.my の一覧は Chrome でも表が出ない（2027-01-02 深夜）
- [読める・日付あり] theedgemalaysia.com の一覧と個別記事、malaymail.com の株式記事（Chrome）。thestar.com.my、paultan.org、dagangnews.com、newswav.com、asiadaily.org（AI作成の記事と明記。数字は一次資料で確かめる）の個別記事（WebFetch）。theborneopost.com は403、Chrome は未試行（2027-01-02 昼）
- [読める・日付あり] thestar.com.my、theedgemalaysia.com/node/、mediaselangor.com、malaymail.com、newswav.com の個別記事（WebFetch）。theedgemalaysia.com の一覧は Chrome で読めた。businesstoday.com.my と about.luminews.my は403（2027-01-02 未明）
- [読める・日付あり] thestar.com.my、paultan.org、mytnb.com.my、malaymail.com の個別ページ（WebFetch）。theedgemalaysia.com と bakermckenzie.com は Chrome で読めた。businesstoday.com.my は WebFetch 403・Chrome でもボット検証、belanjawan.mof.gov.my の PDF は接続切れ（2027-01-01 夜）
- [読める・日付あり] malaymail.com、berita.rtm.gov.my、sinarharian.com.my/ampArticle、dagangnews.com、technode.global、buletinmutiara.com、newswav.com の個別記事、taxsummaries.pwc.com（WebFetch）。theedgemalaysia.com の企業面・経済面の一覧は Chrome で読めた。pwc.com/my は403（2026-12-31 深夜2回目）
- [読める・日付あり] malaymail.com、thesun.my、thestar.com.my、utusan.com.my、berita.rtm.gov.my、cj.my の個別記事（WebFetch）。theedgemalaysia.com は Chrome で読めた。themalaysianreserve.com は403（2026-12-31 深夜）
- [読める・日付あり] newsroom.airasia.com、dayakdaily.com、malaymail.com、thevibes.com、buletinmutiara.com の個別記事（WebFetch）。theedgemalaysia.com の一覧と /node/ は Chrome で読めた。thesun.my は読めるが日付が出ない。businesstoday.com.my と nst.com.my は WebFetch 403（2026-12-31 夜）
- [読める・日付あり] thestar.com.my、dagangnews.com、klsescreener.com の個別記事（WebFetch）。bnm.gov.my の発表と theedgemalaysia.com の個別記事は Chrome で読めた。focusmalaysia.my は403（2026-12-31 夕方）
- [読める・日付あり] thestar.com.my、theedgemalaysia.com、petronas.com、hasil.gov.my、mof.gov.my、klsescreener.com の個別ページ（WebFetch）。malaymail.com は記事により403で、Chrome では読めた（2026-12-31 昼）
- [読めない] www.bernama.com は robots.txt が ClaudeBot と Anthropic-ai を全面禁止にしているため、Chrome でも開かない。下の「読める」の記録より、この行を優先する（2026-12-30 夕方）
- [読める・日付あり] paultan.org、soyacincau.com、malaymail.com の個別記事と mof.gov.my の予算演説（WebFetch）。bharian.com.my は403、soyacincau.com のトップは403（2026-12-30 夕方）
- [読める・日付あり] thesun.my、thestar.com.my、bernama.com、mediaselangor.com、expatgo.com、dagangnews.com の個別記事（WebFetch）。bernama.com/en/business の一覧と theedgemalaysia.com/categories/economy・malaysia は Chrome。kwsp.gov.my は国外からの接続を制限中、hmetro.com.my は403（2026-12-30 午後）
- [読める・日付あり] berita.rtm.gov.my、paultan.org、thestar.com.my、freemalaysiatoday.com、bernama.com、soyacincau.com の個別記事（WebFetch）。malaymail.com と tvsarawak.my は403、kliaekspres.com/news は一覧が取れない（2026-12-30 午前）
- [読める・日付あり] thestar.com.my、dagangnews.com の個別記事（WebFetch）。theedgemalaysia.com の /categories/corporate・/categories/economy と個別記事は Chrome。bernama.com/en/business/news.php は Chrome で bernamabiz.com に転送後、もう一度本文を取ると読める。bursamalaysia.com はメンテナンス中、businesstoday.com.my と nst.com.my は WebFetch 403（2026-12-30 朝）
- [読める・日付あり] theedgemalaysia.com と nst.com.my の個別記事は Chrome、thestar.com.my と petronas.com は WebFetch で読めた。nst.com.my の企業面の一覧は Chrome でも見出しが出ない（2026-12-30 未明）
- [読める・日付あり] thestar.com.my、malaymail.com、dagangnews.com、codeblue.galencentre.org の個別記事（WebFetch。malaymail.com は一部403で Chrome）。nst.com.my と bnm.gov.my は WebFetch 403・Chrome で本文まで読めた（2026-12-29 夜）
- [読める・日付あり] marc.com.my の格付け発表、thestar.com.my、malaymail.com の個別記事（WebFetch）。bernama.com の個別記事は Chrome で読めた。theedgemalaysia.com は /categories/malaysia と /categories/economy が Chrome で読め、トップと /categories/corporate は見出しが取れない（2026-12-29 夕方）
- [読める・日付あり] thestar.com.my、dagangnews.com の個別記事（WebFetch）。theedgemalaysia.com は Chrome。nst.com.my は WebFetch 403で、Chrome でも本文が出ない。simedarbyproperty.com は403（2026-12-29 午後）
- [読める・日付あり] theedgemalaysia.com の一覧と個別記事（Chrome）、malaysiakini.com（冒頭のみ）、mediaselangor.com の個別記事（WebFetch）。businesstoday.com.my と malaysiagazette.com は403（2026-12-29 昼）
- [読める・日付あり] dosm.gov.my の州別貿易のページ（Chrome）、freemalaysiatoday.com、malaymail.com、thestar.com.my、rahmatlim.com の個別ページ（WebFetch）。businesstoday.com.my は403で、Chrome でもボット検証。lowyat.net の一覧は古いコピー（2026-12-29 午前）
- [読める・日付あり] thestar.com.my、malaymail.com、dayakdaily.com、sarawaktribune.com の個別記事（WebFetch）。theedgemalaysia.com と nst.com.my の個別記事は Chrome で読めた。malaysianow.com は403（Chrome 未試行）（2026-12-28 夕方）
- [読める・日付あり] dosm.gov.my の発表ページと PDF、bernamabiz.com と thestar.com.my の個別記事（WebFetch）。malaymail.com は403、theedgemalaysia.com の一覧は空（2026-12-28 午後）
- [読める・日付あり] thestar.com.my、lowyat.net の個別記事（WebFetch）。malaymail.com は WebFetch 403・Chrome で読めた。hasil.gov.my/en/e-invoice/ は404（2026-12-28 昼）
- [読める・日付あり] thestar.com.my、paultan.org、technode.global、dosm.gov.my（HTML）の個別ページ（WebFetch）。bharian.com.my は WebFetch 403・Chrome で読めた。businesstoday.com.my は403、thesun.my/business と freemalaysiatoday.com/category/business の一覧は Chrome でも取れない（2026-12-28 午前）
- [読める・日付あり] lowyat.net、sinarharian.com.my、thestar.com.my、freemalaysiatoday.com の個別記事（WebFetch）。malaymail.com、nst.com.my、bharian.com.my の個別記事は WebFetch 403・Chrome で読めた。nst.com.my/business/corporate は Chrome でも見出しのみ（2026-12-28 朝）
- [読める・日付あり] thestar.com.my、freemalaysiatoday.com、malaysiakini.com の個別記事（WebFetch）、malaymail.com と nst.com.my/business/corporate の個別記事（Chrome。malaymail.com は WebFetch だと403）。bnm.gov.my は403、nst.com.my/business/economy の一覧は Chrome でも空（2026-12-28 未明）
- [読める・日付あり] theedgemalaysia.com の個別記事（/node/…）と categories/malaysia の一覧は Chrome、freemalaysiatoday.com・malaymail.com・dayakdaily.com・therakyatpost.com・thevibes.com の個別記事は WebFetch。nst.com.my/business は Chrome でも本文が取れない（2026-12-27 夜）
- [読める・日付あり] bernama.com/en/business の一覧（Chrome で当日分まで）、krinstitute.org の報告書（WebFetch）。bharian.com.my の個別記事は WebFetch だと本文が空、Chrome で読めた（2026-12-27 午後）
- [読める・日付あり] bernama.com の経済欄と個別記事、malaymail.com、myboost.co の告知は Chrome で読めた（bernama の個別記事は WebFetch では本文が空）。lowyat.net、soyacincau.com、bharian.com.my/amp の個別記事は WebFetch で読めた。theborneopost.com は Chrome でもボット検証（2026-12-27 昼）
- [読める・日付あり] bernama.com の news.php?id=…、freemalaysiatoday.com・malaymail.com の個別記事（WebFetch）。nst.com.my の個別記事と business/corporate の一覧、theedgemalaysia.com/categories/corporate は Chrome（2026-12-27）
- [読めない] soyacincau.com は Chrome でもボット検証、businesstoday.com.my の個別記事は403（2026-12-27）
- [読める・日付あり] thestar.com.my、freemalaysiatoday.com、therakyatpost.com、utusan.com.my、malaysiakini.com の個別記事（WebFetch）。nst.com.my、malaymail.com、bnm.gov.my は Chrome なら読めた（2026-12-26 夜）
- [読める・日付あり] krinstitute.org（WebFetch）、bharian.com.my の個別記事（Chrome）。theedgemalaysia.com/categories/corporate は Chrome で本文が空、/categories/malaysia と /categories/economy は読めた（2026-12-26）
- [読める・日付あり] thestar.com.my、dayakdaily.com、theedgemalaysia.com/node/… の個別記事（WebFetch）。nst.com.my は WebFetch で本文が空、dosm.gov.my の一覧は出ない（2026-12-26）
- [読める・日付あり] thestar.com.my、theedgemalaysia.com/node/…、nst.com.my の個別記事と thesun.my/business の一覧（Chrome）。soyacincau.com のトップと businesstoday.com.my はボット検証（2026-12-26）
- [読める・日付あり] soyacincau.com、lowyat.net、asiaone.com/malaysia、thevibes.com の個別記事（WebFetch）。malaymail.com は WebFetch の可否が記事ごとに違い、Chrome なら読めた（2026-12-26）
- [読める・日付あり] thesun.my の個別記事。malaymail.com の個別記事は今回 WebFetch が403、Chrome なら読めた。scoop.my は403（2026-12-25）
- [読める・日付あり] malaysiakini.com、aljazeera.com の個別記事（WebFetch）。nst.com.my の個別記事と thestar.com.my/business の一覧は Chrome なら読めるものがある（2026-12-25）
- [読める・日付あり] newswav.com（DagangNews の配信）の個別記事（2026-12-25）
- [読める・日付あり] mediaselangor.com/en の個別記事（2026-12-25）
- [読める・日付あり] utusan.com.my、dosm.gov.my の発表ページ、thestar.com.my の個別記事（WebFetch）（2026-12-24）
- [読める・日付あり] therakyatpost.com の個別記事、wacoalholdings.jp の適時開示 PDF（2026-12-24）
- [読めない] https://malaysiaaviationgroup.com.my のニュース一覧 — 403（2026-12-24）
- [読める・日付あり] dagangnews.com、paultan.org の個別記事。thestar.com.my の個別記事は Chrome で本文が読めた（2026-12-24）
- [読めない] https://www.theborneopost.com — 403（2026-12-24）
- [読める・日付あり] theedgemalaysia.com/node/…、malaymail.com、freemalaysiatoday.com、thevibes.com、sarawaktribune.com の個別記事。The Edge の一覧（/categories/malaysia、/categories/corporate）は Chrome で読めた（2026-12-24）
- [日付なし] https://www.bernama.com/en/business/ — 一覧は古いコピーが返った。個別記事は /en/news.php?id=… の形なら読めた（2026-12-21）
- [読めない] https://www.thestar.com.my/business/business-news — ページは返るが記事一覧が出ない（JavaScript）（2026-12-21）
- [読めない] https://www.businesstoday.com.my — 403・ボット検証（2026-12-19）
- [読めない] https://www.nst.com.my — 見出しのみで本文が取れない（2026-12-19）

## シンガポール

- [読める・日付あり] channelnewsasia.com の一覧と個別記事（Chrome）。malaymail.com、lta.gov.sg、asiaone.com、thestar.com.my、danamic.org、mainlymiles.com、population.gov.sg、gizmotimes.com（WebFetch）。businesstimes.com.sg/singapore の一覧は Chrome で12月26日までの古い内容（2027-01-02 深夜）
- [読める・日付あり] meti.gov.sg の newsroom と発表PDF、thesmartinvestor.com.sg、lta.gov.sg、asiaone.com の個別記事（WebFetch）。businesstimes.com.sg は Chrome で読めた。sgx.com の市場リポートは Chrome でも本文なし（2027-01-02 昼）
- [読める・日付あり] businesstimes.com.sg と channelnewsasia.com の個別記事（Chrome）、lta.gov.sg、onemotoring.lta.gov.sg、cea.gov.sg、goodyfeed.com（WebFetch）。theedgesingapore.com は WebFetch 403、Chrome は未試行（2027-01-02 未明）
- [読める・日付あり] keppel.com の特集記事（WebFetch。Chrome は本文なし）、goodyfeed.com、mothership.sg、technode.global の個別記事（WebFetch）。businesstimes.com.sg は Chrome で読めた。msig.com.sg と caproasia.com は WebFetch 403（2027-01-01 夜）
- [読める・日付あり] police.gov.sg の発表、stomp.sg（The Straits Times の転載）、danamic.org、bukitsembawang.sg の開示PDF（WebFetch）。businesstimes.com.sg の個別記事は Chrome で読めた。edgeprop.sg は WebFetch 403・Chrome でも本文なし（2026-12-31 深夜2回目）
- [読める・日付あり] humanresourcesonline.net、edb.gov.sg、goodyfeed.com の個別記事（WebFetch）。businesstimes.com.sg、channelnewsasia.com は Chrome で読めた。moe.gov.sg/news は本文が出ない（2026-12-31 深夜）
- [読める・日付あり] pmo.gov.sg/newsroom と dbs.com/newsroom の個別ページ（WebFetch）。businesstimes.com.sg と channelnewsasia.com は Chrome で読めた。theonlinecitizen.com は WebFetch 403（2026-12-31 夜）
- [読める・日付あり] tipranks.com、goodyfeed.com の個別記事（WebFetch）。businesstimes.com.sg と channelnewsasia.com の一覧と個別記事、stats.mom.gov.sg/publications は Chrome で読めた（2026-12-31 夕方）
- [読めない] sg.news.yahoo.com、sg.finance.yahoo.com、vulcanpost.com は robots.txt が ClaudeBot を禁止、nea.gov.sg は全面禁止のため開かない。下の「読める」の記録より、この行を優先する（2026-12-31 昼）
- [読める・日付あり] mas.gov.sg の処分の個別ページ、abs.org.sg の PDF、tipranks.com（WebFetch）。channelnewsasia.com、businesstimes.com.sg、theedgesingapore.com の個別記事は Chrome で読めた。edgeprop.sg と longbridge.com は403（2026-12-31 昼）
- [読める・日付あり] mof.gov.sg の個別発表（WebFetch。Chrome では本文が取れない）、mas.gov.sg の国会答弁、asiaone.com、spgroup.com.sg（WebFetch）。straitstimes.com の個別記事は Chrome で読めた。stb.gov.sg と eservices.mas.gov.sg の統計は Chrome でも本文が取れない（2026-12-30 夕方）
- [読める・日付あり] stomp.sg、resonac.com/jp/news、edb.gov.sg/ja の事例記事（WebFetch）。spgroup.com.sg の発表、asiaone.com と straitstimes.com の個別記事は Chrome で読めた。businesstoday.com.my は403（2026-12-30 午後）
- [読める・日付あり] e.vnexpress.net、asianews.network、sg.finance.yahoo.com、poems.com.sg の個別記事（WebFetch）。channelnewsasia.com と businesstimes.com.sg の個別記事、stonewegeuropestapledtrust.com.sg は Chrome で読めた。links.sgx.com の PDF は403（2026-12-30 午前）
- [読める・日付あり] sgpc.gov.sg（政府発表の一覧）、singaporepools.com.sg の発表、channelnewsasia.com の個別記事、businesstimes.com.sg/breaking-news は Chrome。chinanews.com.cn の個別記事は WebFetch。businesstimes.com.sg の /property・/singapore の一覧は数日古い（2026-12-30 朝）
- [読める・日付あり] sccci.org.sg の発表一覧（/press-releases）と PDF、marinelink.com、aa.com.tr（WebFetch）。businesstimes.com.sg と theedgesingapore.com の個別記事は Chrome で読めた。investors.seatrium.com は Chrome でも本文が取れない。marinelog.com は 403（2026-12-30 未明）
- [読める・日付あり] singstat.gov.sg の統計の発表ページ（Chrome。入口は /find-data/explore-data-themes/economy-prices/producer-and-international-trade-price-indices/latest-news-data）、mof.gov.sg、finimize.com（WebFetch）。channelnewsasia.com、businesstimes.com.sg は Chrome。ema.gov.sg の一覧は Chrome でも表示されない（2026-12-29 夜）
- [読める・日付あり] lta.gov.sg、caas.gov.sg、mot.gov.sg の発表ページ、e.vnexpress.net の個別記事（WebFetch）。businesstimes.com.sg の breaking-news と channelnewsasia.com/latest-news は Chrome で読めた。singstat.gov.sg/ppi は中身が空（2026-12-29 夕方）
- [読める・日付あり] oneshift.com、alvinology.com、evolt.sg の個別ページ（WebFetch）。channelnewsasia.com と spgroup.com.sg の発表一覧は Chrome で読めた。motorshow.com.sg は題名のみ（2026-12-29 午後）
- [読める・日付あり] straitstimes.com、businesstimes.com.sg、channelnewsasia.com の個別記事（Chrome）。asiaone.com、sg.news.yahoo.com、technode.global、mof.gov.sg の発表（WebFetch）（2026-12-29 昼）
- [読める・日付あり] samudera.listedcompany.com の適時開示（PDF は保存されたファイルを Read）、mom.gov.sg の制度ページ（WebFetch）。straitstimes.com と businesstimes.com.sg の個別記事は Chrome で読めた。edb.gov.sg の制度ページは日付なし。seatrade-maritime.com は403（2026-12-29 午前）
- [読める・日付あり] asiaone.com、mothership.sg の個別記事（WebFetch）。straitstimes.com と businesstimes.com.sg の個別記事は Chrome で読めた。edb.gov.sg の月次ページは末尾に「.html」を付けた URL だとエラー。singaporeair.com は JavaScript で本文が取れない（2026-12-28 夕方）
- [読める] edb.gov.sg/en/corporate-news/monthly-manufacturing-performance — 製造業生産の月次。発表は14:00 JST（現地13:00）。asiaone.com の個別記事も読める。businesstimes.com.sg は拒否（2026-12-28 午後）
- [読める・日付あり] channelnewsasia.com、businesstimes.com.sg、police.gov.sg の個別記事（Chrome）。straitstimes.com の速報ページは見出しだけ（2026-12-28 昼）
- [読める・日付あり] businesstimes.com.sg、straitstimes.com（Chrome）、mom.gov.sg の発表、caas.gov.sg の発表と制度ページ、vulcanpost.com（WebFetch）。asiaone.com/business と mothership.sg の一覧は使えない（2026-12-28 午前）
- [読める・日付あり] straitstimes.com、businesstimes.com.sg、channelnewsasia.com（Chrome）、mom.gov.sg の制度ページと PDF、hdb.gov.sg の価格指数 PDF（日付なし）、taxnews.ey.com、orangetee.com の PDF（WebFetch）。edgeprop.sg は403（2026-12-28 朝）
- [読める・日付あり] channelnewsasia.com、businesstimes.com.sg、straitstimes.com の個別記事（Chrome）。maybank2u.com.sg の告知一覧はエラー表示、theindependent.sg は403（2026-12-28 未明）
- [読める・日付あり] businesstimes.com.sg/breaking-news と個別記事（Chrome）、asiaone.com・sg.news.yahoo.com の個別記事（WebFetch）。bleepingcomputer.com はボット検証（2026-12-27 夜）
- [読める・日付あり] straitstimes.com と businesstimes.com.sg の個別記事（Chrome）、sg.news.yahoo.com、tipranks.com、indiplomacy.com（WebFetch）。theedgesingapore.com と links.sgx.com の PDF は WebFetch 403（2026-12-27 午後）
- [読める] straitstimes.com の各部門の一覧は Chrome で日時が取れる。asiaone.com の singapore・money の一覧は Chrome で読めるが日付なし。edgeprop.sg の個別記事は WebFetch が403（2026-12-27 昼）
- [読める・日付あり] businesstimes.com.sg/breaking-news は直近72時間の新着を時刻つきで一覧できる（Chrome）。CNA の個別記事と lt-s.jp は Chrome、eco-business.com・mothership.sg・nea.gov.sg の個別ページは WebFetch（2026-12-27）
- [読めない] theindependent.sg のカテゴリ一覧 — 404（2026-12-27）
- [読める・日付あり] pravasiexpress.com、asiaone.com、mot.gov.sg の個別ページ（WebFetch）。theindependent.sg は Chrome。ptc.gov.sg は Chrome でも本文が取れない（2026-12-26 夜）
- [読める・日付あり] businesstimes.com.sg の一覧と個別記事、theindependent.sg の個別記事は Chrome なら読めた（WebFetch は不可）。mof.gov.sg と SRS 統計の PDF は WebFetch で読めた（日付なし）。manifoldtimes.com は403（2026-12-26）
- [読める・日付あり] thecattlesite.com の個別記事（WebFetch）、fas.usda.gov の要約ページと prtimes.com の検索結果（Chrome）。ccs.gov.sg と zaobao.com.sg は Chrome でも本文が取れない（2026-12-26）
- [読める・日付あり] mtalvernia.sg の声明、technode.global（WebFetch）、nhghealth.com.sg の発表（Chrome）。sgx.com の market-updates は今回も本文が空（2026-12-26）
- [読める・日付あり] lta.gov.sg の個別の発表、asiaone.com、mothership.sg、railwaygazette.com の個別記事（WebFetch）。straitstimes.com と channelnewsasia.com は Chrome で読めた。sgx.com の market-updates は今回は本文が空（2026-12-26）
- [読める・日付あり] mas.gov.sg/regulation/enforcement/enforcement-actions/… の個別ページ（WebFetch。一覧は Chrome）。caproasia.com は Chrome なら読めた（WebFetch は403）（2026-12-25）
- [読める・日付あり] cda.gov.sg の resources の個別ページ、sg.finance.yahoo.com の個別記事（WebFetch）。theedgesingapore.com のトップは Chrome で見出しが取れる（2026-12-25）
- [読めない] https://www.ggrasia.com の個別記事 — 403（2026-12-25）
- [読める] eco-business.com、mothership.sg の個別記事（2026-12-25）
- 注意：straitstimes.com は記事の更新日が訂正だけのことがある。初出の日付で48時間以内かを判断する（2026-12-25）
- [読める・日付あり] police.gov.sg の media-hub の個別ページ、etfexpress.com、mondovisione.com の個別記事。LTA の発表一覧は Chrome で読めた（2026-12-25）
- [読める・日付あり] cpf.gov.sg の制度の説明ページ（日付は無いものがある）（2026-12-24）
- [読める・日付あり] ea-cdn.eurolandir.com のセムコープ発表 PDF、kitco.com のロイター配信（2026-12-24）
- [読める・日付あり] https://www.sgx.com/research-education/market-updates — Chrome で一覧・本文とも読めた（2026-12-25。12-24 は時間切れだった）
- [読める・日付あり] sg.news.yahoo.com（Straits Times、EdgeProp の配信）、stackedhomes.com、hdb.gov.sg/hdb-pulse/news の個別ページ（HDB の本文は短い）（2026-12-24）
- [読める・日付あり] asiaone.com の個別記事、https://onemotoring.lta.gov.sg/content/onemotoring/home/buying/coe-open-bidding.html（COE の結果）、lta.gov.sg の個別の発表（2026-12-24）
- [読める・日付あり] https://www.straitstimes.com は Chrome なら一覧・本文とも読めた。WebFetch は403（2026-12-24）
- [読めない] https://www.businesstimes.com.sg/singapore — サイト側で遮断（2026-12-21）
- [読めない] https://www.straitstimes.com、https://www.channelnewsasia.com — WebFetch は403（`CLAUDE.md` の表に既出）。CNA は Chrome なら一覧・本文とも読めた（2026-12-22）
- [読める・日付あり] https://www.mom.gov.sg/newsroom/press-releases/2026/… — MOM の発表本文が WebFetch で読める（2026-12-22）
- [読めない] https://www.mas.gov.sg/news、https://www.edb.gov.sg のメディアリリース — JavaScript で一覧が空（2026-12-22）
- [読めない] https://www.gov.sg/news、https://www.mof.gov.sg/news-publications/press-releases — 404（2026-12-22）

**シンガポールとフィリピンは読める入口がまだ無い。** 次の実行で、官庁・中央銀行・取引所の発表ページ
（MAS、EDB、SingStat、BSP、PSA、SEC Philippines など）を1回に1つずつ試して、結果をここに足す。

## 経緯

- 2026-12-21 記事の本数が 12/16 の59本から 12/19 の20本まで落ちた。実行ログを見ると、タイ・フィリピン・
  シンガポールの主な入口が軒並み403や有料転送で、`CLAUDE.md` の逃げ道だった「Chrome で開く」はクラウドの
  実行には無い。読める入口を先に当てるため、このファイルを作った。
