import { Company } from "./types";

export const companies: Company[] = [
  {
    slug: "blue-canyon-technologies",
    name: "Blue Canyon Technologies",
    country: "アメリカ合衆国",
    hq: "コロラド州ラファイエット",
    founded: "2008年",
    subsystems: ["adcs"],
    summary:
      "スタートラッカーとリアクションホイールを統合した姿勢制御ユニット「XACT」シリーズで知られるADCS大手。",
    description:
      "Blue Canyon Technologies（BCT）は2008年設立、コロラド州ラファイエットに拠点を置く姿勢制御・小型衛星メーカー。2010年に米空軍研究所のSBIR契約のもとで開発したコンパクトな姿勢制御システム「XACT」で広く知られる。XACTは高精度スタートラッカー、3軸の低ジッタ・リアクションホイール、複数のサンセンサー、IMUを10×10×5cmの筐体に統合している。CubeSatから350kg級のマイクロサットまで、姿勢制御コンポーネントから完成機体まで垂直統合で提供する。2020年にRaytheon Technologies（現RTX）に買収された。",
    website: "bluecanyontech.com",
    tags: ["ADCS", "スタートラッカー", "リアクションホイール", "衛星バス"],
  },
  {
    slug: "rocket-lab-sinclair",
    name: "Rocket Lab（Sinclair Interplanetary）",
    country: "カナダ／アメリカ合衆国",
    hq: "オンタリオ州トロント",
    founded: "2020年にRocket Labが買収",
    subsystems: ["adcs"],
    summary:
      "軌道上実績豊富な小型リアクションホイールとスタートラッカーを手がけるカナダの老舗ADCSメーカー。",
    description:
      "Sinclair InterplanetaryはDoug Sinclair氏が率いてきたトロント拠点のニュースペース企業で、高信頼性のリアクションホイールとスタートラッカーで知られる。2020年にRocket Labが買収し、現在はRocket Lab Space Systemsの一部としてトロントの拠点・チームを維持しながら生産能力を拡大している。軌道上で運用中のリアクションホイールは200基近くにのぼり、カナダ宇宙庁の支援で500〜1,000kg級衛星向けの中型リアクションホイールの開発も進めている。",
    website: "rocketlabusa.com",
    tags: ["ADCS", "リアクションホイール", "スタートラッカー"],
  },
  {
    slug: "jena-optronik",
    name: "Jena-Optronik",
    country: "ドイツ",
    hq: "テューリンゲン州イエナ",
    founded: "1980年代（スタートラッカー開発の起源）",
    subsystems: ["adcs"],
    summary:
      "静止衛星・大型地球観測衛星向けの高信頼性スタートラッカー「ASTRO APS」シリーズで世界をリードするドイツの光学機器メーカー。",
    description:
      "Jena-Optronikはドイツ・イエナに拠点を置き、1980年代初頭からスタートラッカーの設計・製造を手がけてきた。放射線耐性を持つCMOS APS（Active Pixel Sensor）検出器技術を採用した「ASTRO APS」はESAとの開発契約を経て実用化され、これまでに400基以上が受注されている。Boeing、Maxar、NASA、Airbus Defence and Space、OHB、ESA、JAXAなど幅広い顧客に採用され、Alphasat、Artemis-1のOrion宇宙船、ナンシー・グレース・ローマン宇宙望遠鏡などのミッションで使用されている。",
    website: "jena-optronik.de",
    tags: ["ADCS", "スタートラッカー", "静止衛星"],
  },
  {
    slug: "septentrio",
    name: "Septentrio",
    country: "ベルギー",
    hq: "ルーヴェン",
    founded: "2000年",
    subsystems: ["adcs"],
    summary:
      "高精度マルチ周波数GNSS受信機のパイオニア。Galileo初期の受信機開発にも参画したベルギーの測位技術企業。",
    description:
      "Septentrioはベルギーの研究機関imecからのスピンオフとして2000年にルーヴェンで設立された。マルチ周波数・マルチコンステレーションのGNSS受信機を得意とし、ESAのGalileo計画初期からGalileo信号を実際に受信できる最初期の受信機を開発するなど深い関わりを持つ。アンチジャミング・アンチスプーフィング機能を備えた高精度受信機は、測量・建設・農業・UAVに加え宇宙用途にも展開されている。2024年にHexagonが買収した。",
    website: "septentrio.com",
    tags: ["ADCS", "GNSS受信機", "測位"],
  },
  {
    slug: "aac-clyde-space",
    name: "AAC Clyde Space",
    country: "スウェーデン",
    hq: "ウプサラ",
    founded: "2005年（法人設立）",
    subsystems: ["power"],
    summary:
      "CubeSat向け電源システムの草分け的存在。STARBUCKシリーズのEPS/PCDUとOPTIMUSバッテリーで世界中に採用実績を持つ。",
    description:
      "AAC Clyde Spaceはスウェーデン・ウプサラを拠点とし、CubeSatプラットフォームとナノサット用アビオニクスの世界的リーダーの一つ。3U〜16U CubeSat向けの電源システム「STARBUCK-Nano」は世界で最も多く飛行実績のある電源システム群のひとつとされる。低軌道ミッション向けに最適化されたバッテリー「OPTIMUS」は、約20年・100機以上のミッションで軌道上実績を積んでいる。スウェーデンの起源はスコットランドのClyde Space社にさかのぼる。",
    website: "aac-clyde.space",
    tags: ["電源系", "EPS", "PCDU", "バッテリー"],
  },
  {
    slug: "gomspace",
    name: "GomSpace",
    country: "デンマーク",
    hq: "オールボー",
    founded: "2007年",
    subsystems: ["power"],
    summary:
      "オールボー大学発のナノサット企業。NanoPowerシリーズの電源系と衛星プラットフォームを幅広く提供する。",
    description:
      "GomSpaceは2007年、デンマーク・オールボー大学の学生らによって設立された。厳格で分析的な仕事ぶりから「Grumpy Old Men（気難しい老人たち）」と呼ばれたことが社名の由来とされる。電源システム「NanoPower」シリーズは6Uからマイクロサットクラスまで対応し、高出力太陽電池アレイの管理と安定した電力分配を実現する製品群（P60、P80など）とバッテリーパック、展開型太陽電池パネルを提供する。防衛・学術・政府・商用の顧客向けにナノサットの製造・運用も手がけ、ストックホルム証券取引所に上場している。",
    website: "gomspace.com",
    tags: ["電源系", "EPS", "太陽電池パネル", "衛星バス"],
  },
  {
    slug: "spectrolab",
    name: "Spectrolab",
    country: "アメリカ合衆国",
    hq: "カリフォルニア州シルマー",
    founded: "ボーイング傘下（宇宙用太陽電池の老舗メーカー）",
    subsystems: ["power"],
    summary:
      "宇宙用多接合太陽電池の世界最大手サプライヤー。トリプルジャンクション太陽電池「XTJ」シリーズなどを供給する。",
    description:
      "Spectrolabはカリフォルニア州シルマーに拠点を置くBoeing傘下の企業で、宇宙機用の高効率多接合太陽電池セルの最大手マーチャントサプライヤー。60年にわたる宇宙実績を持ち、「NeXt Triple Junction（XTJ）」高効率太陽電池は平均変換効率29.5%以上を実現する。集光条件下でのIII-V族多接合太陽電池では40%を超える変換効率も実証している。",
    website: "spectrolab.com",
    tags: ["電源系", "太陽電池セル", "多接合太陽電池"],
  },
  {
    slug: "busek",
    name: "Busek",
    country: "アメリカ合衆国",
    hq: "マサチューセッツ州ナティック",
    founded: "1985年",
    subsystems: ["propulsion"],
    summary:
      "米国初のホール推進機を宇宙に飛ばした電気推進の老舗。BHTシリーズのホールスラスタで知られる。",
    description:
      "BusekはVlad Hruby氏によって1985年にマサチューセッツ州ナティックで設立された電気推進専業メーカー。1990年代初頭からホール効果推進を中心とした純国産の宇宙用スラスタ技術の設計・開発・製造に注力し、米国初のホールスラスタを宇宙に飛ばした実績を持つ。BHT-1500やBHT-6000などのホールスラスタ製品群は商用・政府ミッションで採用され、NASAのアルテミス計画におけるGateway向け推進にもBusek製ホールスラスタが採用されている。",
    website: "busek.com",
    tags: ["推進系", "電気推進", "ホールスラスタ"],
  },
  {
    slug: "enpulsion",
    name: "ENPULSION",
    country: "オーストリア",
    hq: "ウィーナーノイシュタット",
    founded: "2016年頃（FOTECからのスピンオフ）",
    subsystems: ["propulsion"],
    summary:
      "液体金属イオン源を用いたFEEP（電界放出型電気推進）で小型衛星市場をリードするオーストリア企業。",
    description:
      "ENPULSIONはウィーナーノイシュタット応用科学大学の研究部門FOTECからのスピンオフとして設立された。FOTECが20年以上かけて開発したFEEP（Field Emission Electric Propulsion）技術は、鋭利な表面からインジウムの液体金属イオンを電界で引き出し加速することで推力を得る方式。2018年の初飛行以来、ENPULSION NANO・MICRO・NANO R³といった製品群を合わせて200基以上のFEEP推進システムが軌道上で運用されている。",
    website: "enpulsion.com",
    tags: ["推進系", "電気推進", "FEEP"],
  },
  {
    slug: "vacco-industries",
    name: "VACCO Industries",
    country: "アメリカ合衆国",
    hq: "カリフォルニア州サウスエルモンテ",
    founded: "小型推進系・精密バルブの老舗メーカー",
    subsystems: ["propulsion"],
    summary:
      "CubeSat向けマイクロ推進システム「MiPS」やJPL火星探査機MarCOの推進系を手がけた精密バルブ・タンクメーカー。",
    description:
      "VACCO Industriesはカリフォルニア州サウスエルモンテを拠点とする、特殊バルブ・フィルター・流体制御製品の大手メーカー。CubeSat向けにコールドガス・ウォームガス・グリーン推進系まで幅広いマイクロ推進システム（MiPS）を供給し、これまでにAFRL・NRO・NASAおよび商用ミッション向けに14機のフライト実績を持つ。特許技術ChEMS（Chemically Etched Micro Systems）を用いた統合流体制御システムは、史上初の惑星間CubeSatミッションであるJPLのMarCOにも採用された。",
    website: "vacco.com",
    tags: ["推進系", "マイクロ推進", "バルブ・タンク"],
  },
  {
    slug: "moog",
    name: "Moog",
    country: "アメリカ合衆国",
    hq: "ニューヨーク州イーストオーロラ",
    founded: "宇宙機推進コンポーネントの大手サプライヤー",
    subsystems: ["propulsion"],
    summary:
      "コールドガス・単元推進・二液推進まで幅広くカバーする、40年以上の実績を持つ宇宙推進コンポーネントの大手。",
    description:
      "Moogは商用・防衛衛星向けの二液推進系（バイプロペラント）で世界的に高いシェアを持つ総合宇宙機器メーカー。化学推進・電気推進・コールドガス推進のコンポーネントからシステム一式までを設計・開発・製造し、小型衛星から大型静止衛星まで対応する。同社のスラスタバルブは40年以上にわたり多数の衛星プラットフォームに搭載され、Psyche、SAFER、スピッツァー宇宙望遠鏡、CHAMP、GRACE、Pluto Fast Flybyなどのミッションでコールドガススラスタが採用されている。",
    website: "moog.com",
    tags: ["推進系", "二液推進", "コールドガス", "バルブ"],
  },
  {
    slug: "satixfy",
    name: "SatixFy",
    country: "イスラエル",
    hq: "レホヴォト（英国・ブルガリア・米国にも拠点）",
    founded: "2012年",
    subsystems: ["comms"],
    summary:
      "独自ASIC「Prime」「Beat」を用いた電子走査型フェーズドアレイアンテナ（ESMA）で衛星通信端末の小型化を進める。",
    description:
      "SatixFyは2012年に設立され、イスラエル・英国・ブルガリア・米国に拠点を持つ衛星通信半導体・アンテナメーカー。DVB-S2Xなど先進規格に対応するSDRモデムと、電子走査型マルチビームアレイアンテナ（ESMA）を自社開発チップセットで実現している。デジタルビームフォーマASIC「Prime」は32素子・2Tbps超の処理能力を持ち、Kuバンド RFIC「Beat」と組み合わせることで、世界初のシリコンベースESMAアンテナなど業界最小クラスのVSAT端末を開発した。",
    website: "satixfy.com",
    tags: ["通信系", "フェーズドアレイアンテナ", "SDR"],
  },
  {
    slug: "meisei-electric",
    name: "明星電気（Meisei Electric）",
    country: "日本",
    hq: "群馬県伊勢崎市",
    founded: "1938年",
    subsystems: ["comms", "adcs"],
    summary:
      "気象・地震観測機器で培った技術を宇宙分野に展開。磁気トルカやXバンド送信機など日本の科学衛星を長年支えるメーカー。",
    description:
      "明星電気は1938年創業、群馬県伊勢崎市に本社を置く老舗電機メーカー。気象・地震観測センサーの分野で培った技術を宇宙機器に展開し、日本の科学衛星・地球観測衛星の多くに観測機器を搭載してきた。これまでに3,000点を超える搭載機器を宇宙に送り出しており、深宇宙探査機用の光学カメラや分光計、放射線モニタなども手がける。近年は超小型衛星の開発・製造にも進出し、2012年には赤外線観測用CubeSat「WE WISH」を開発。ピコ・ナノ・マイクロ・小型衛星向けの磁気トルカや、マイクロサット向け高速Xバンド送信機MTX-540Xなども製品化している。",
    website: "meisei.co.jp",
    tags: ["通信系", "磁気トルカ", "観測機器", "国内メーカー"],
  },
  {
    slug: "nec-space",
    name: "NEC",
    country: "日本",
    hq: "東京都港区",
    founded: "1956年に宇宙関連事業を開始",
    subsystems: ["bus"],
    summary:
      "日本初の人工衛星「おおすみ」の開発にも関わった老舗総合電機メーカー。地球観測衛星バス「NEXTAR」を展開。",
    description:
      "NECの宇宙関連事業は1956年にさかのぼり、1970年に打ち上げられた日本初の人工衛星「おおすみ」の開発にも深く関与した。現在は地球観測衛星バス「NEXTAR NX-300L」をはじめとする小型・中型衛星プラットフォームを展開し、通信機器から地上システムまで一貫して手がける日本の宇宙産業を代表する総合メーカーの一つ。",
    website: "nec.com",
    tags: ["衛星バス", "地球観測", "国内メーカー"],
  },
  {
    slug: "nanoavionics",
    name: "NanoAvionics（Kongsberg NanoAvionics）",
    country: "リトアニア",
    hq: "ヴィリニュス",
    founded: "2014年",
    subsystems: ["bus"],
    summary:
      "ヴィリニュス大学発のスピンオフ。M3P〜M16P・MP42まで標準化された小型衛星バスを150件以上のミッションに提供。",
    description:
      "NanoAvionicsは2014年、リトアニア・ヴィリニュス大学のDelfi-C3的な学生衛星プロジェクトからのスピンオフとして設立された小型衛星バスメーカー・ミッションインテグレーター。3U・6U・12U・16U CubeSat規格に対応する多目的バス「M3P」「M6P」「M12P」「M16P」と、115kgまで対応するマイクロサットバス「MP42」を製品化。これまでに150件超の商用ミッションを実施し、50か国以上に製品・サービスを提供してきた。2022年にノルウェーのKongsberg Defence & Aerospaceに買収され、2024年には全バスラインの標準化を完了し、バス製造のリードタイムを最短4か月まで短縮した。",
    website: "nanoavionics.com",
    tags: ["衛星バス", "CubeSat", "マイクロサット"],
  },
  {
    slug: "endurosat",
    name: "EnduroSat",
    country: "ブルガリア",
    hq: "ソフィア",
    founded: "2015年",
    subsystems: ["bus", "cdh", "power", "comms"],
    summary:
      "1U〜16UのモジュラーCubeSatプラットフォームとOBC・EPS・ADCS・通信モジュールを幅広く展開する急成長企業。",
    description:
      "EnduroSatは2015年、CEOのRaycho Raychev氏によってブルガリア・ソフィアで設立された。1Uから16Uまでのモジュラー式CubeSatプラットフォームと、ESPAクラスの「FRAME」シリーズ（FRAME S／L／Max）を展開するほか、OBC、EPS、ADCS、SバンドおよびXバンド通信モジュールなどのサブシステムを単体でも販売する。衛星ハードウェアの直接販売に加え、設計・製造・打上げ・軌道上運用までを固定費用で一括提供する「Space-as-a-Service」も手がけ、100機以上の衛星と3,500以上のモジュールに軌道上実績がある。",
    website: "endurosat.com",
    tags: ["衛星バス", "OBC", "EPS", "ADCS", "通信系"],
  },
  {
    slug: "isispace",
    name: "ISISPACE（Innovative Solutions In Space）",
    country: "オランダ",
    hq: "デルフト",
    founded: "2006年",
    subsystems: ["mechanical"],
    summary:
      "世界で最も多く飛行しているCubeSatデプロイヤー「ISIPOD」「QuadPack」を手がけるオランダの草分け的企業。",
    description:
      "ISISPACEはデルフト工科大学の学生衛星プロジェクト「Delfi-C3」からのスピンオフとして2006年1月に設立された。1〜30kg級のCubeSatバス設計を得意とするほか、特に世界で最も多く飛行実績のあるCubeSatデプロイヤー（放出機構）「ISIPOD」「QuadPack」「DuoPack」で知られる。1U・2U・3U・6Uから12U・16Uまで、あらゆる規格のCubeSat／ナノサットに対応し、カスタムサイズにも迅速に対応できる。欧州のナノサット分野を牽引する企業の一つ。",
    website: "isispace.nl",
    tags: ["構造・機構系", "CubeSatデプロイヤー", "構造体"],
  },
  {
    slug: "pumpkin-space-systems",
    name: "Pumpkin Space Systems",
    country: "アメリカ合衆国",
    hq: "カリフォルニア州サンフランシスコ",
    founded: "CubeSat黎明期から製品供給",
    subsystems: ["mechanical", "cdh"],
    summary:
      "CubeSat標準の礎を築いた「CubeSat Kit」構造体とフライトコンピュータ「MBM2」で知られるパイオニア企業。",
    description:
      "Pumpkin, Inc.（Pumpkin Space Systems）はカリフォルニア州サンフランシスコに拠点を置き、2003年以来150機を超えるCubeSat Kitを顧客に提供してきたCubeSat業界の草分け的存在。構造体・CDH電子機器・バッテリーシステム・試験装置まで幅広い実績豊富なコンポーネントを手がける。104ピンのCubeSat Kitバスに対応するフライトコンピュータ「MBM2」はウォッチドッグタイマー、リアルタイムクロック、SDカードインターフェースを備え、多くのナノサットミッションで採用されている。",
    website: "pumpkinspace.com",
    tags: ["構造・機構系", "CubeSat構造", "OBC"],
  },
  {
    slug: "surrey-satellite-technology",
    name: "Surrey Satellite Technology（SSTL）",
    country: "イギリス",
    hq: "サリー州ギルフォード",
    founded: "1985年",
    subsystems: ["bus"],
    summary:
      "サリー大学発、小型衛星産業のパイオニア。COTS部品を活用した小型衛星の商業化を切り拓いた老舗メーカー。",
    description:
      "SSTLは1985年、サリー大学の技術移転会社としてギルフォードで設立された。1981年に打ち上げられた同大学発の衛星UoSat-1は、民生品（COTS）部品を用いた最初期の再プログラム可能な小型衛星として大きな成功を収め、これが同社設立の原点となった。以来、22か国向けに約70機の衛星を開発・打ち上げてきた実績を持ち、1998年には英国女王技術業績賞を受賞。2008年にサリー大学が保有株の過半をEADS Astrium（現Airbus Defence and Space）に売却し、現在はAirbus Defence and Spaceの完全子会社となっている。",
    website: "sstl.co.uk",
    tags: ["衛星バス", "小型衛星", "老舗メーカー"],
  },
  {
    slug: "berlin-space-technologies",
    name: "Berlin Space Technologies",
    country: "ドイツ",
    hq: "ベルリン",
    founded: "2010年",
    subsystems: ["bus"],
    summary:
      "ベルリン工科大学TUBSATミッションの40年超の実績を継承する、モジュール式小型衛星バスのドイツ最大手。",
    description:
      "Berlin Space Technologies（BST）は2010年、ベルリン工科大学（TU Berlin）出身のTom Segert氏、Matthias Buhl氏、Björn Danziger氏によって設立された。TU Berlinが手がけた一連のTUBSAT衛星ミッションから受け継ぐ40年以上の軌道上実績を基盤に、光学・レーダー地球観測、通信、軌道上サービス、宇宙状況監視など幅広い用途に対応するモジュール式小型衛星バスを展開する、ドイツを代表する小型衛星メーカー。",
    website: "berlin-space-tech.com",
    tags: ["衛星バス", "小型衛星", "地球観測"],
  },
  {
    slug: "tyvak",
    name: "Tyvak Nano-Satellite Systems",
    country: "アメリカ合衆国",
    hq: "カリフォルニア州アーバイン",
    founded: "2011年",
    subsystems: ["bus"],
    summary:
      "CubeSat共同開発者Jordi Puig-Suari氏が設立。ナノ・マイクロサットの設計・製造で数々の実証ミッションを実施。",
    description:
      "Tyvak Nano-Satellite Systemsは2011年、CubeSat規格の共同考案者であるJordi Puig-Suari氏と、Boeing Phantom Worksでナノサットプログラムを率いたScott MacGillivray氏によってカリフォルニア州アーバインで設立された。2014年にTerran Orbitalに買収され、その傘下でナノサットから小型衛星までの設計・製造・実証を継続している。欧州市場向けには2015年にMarco Villa氏が設立したTyvak Internationalが展開している。",
    website: "terranorbital.com",
    tags: ["衛星バス", "CubeSat", "マイクロサット"],
  },
  {
    slug: "leaf-space",
    name: "Leaf Space",
    country: "イタリア",
    hq: "ミラノ",
    founded: "2014年",
    subsystems: [],
    serviceOnly: true,
    summary:
      "Ground-Segment-as-a-Serviceのパイオニア。19拠点・40局超のRF／光地上局ネットワークを展開するイタリア企業。",
    description:
      "Leaf Spaceは2014年、Giovanni Pandolfi氏、Jonata Puglia氏、Matteo Boiocchi氏、Michele Messina氏によってミラノで設立された、地上局サービス（Ground-Segment-as-a-Service）専業のニュースペース企業。衛星運用者向けにRF・光通信双方に対応した世界分散型の地上局ネットワークを運用しており、2025年時点で19拠点・40局以上に拡大している。ネットワークサービス「LeafKey」を通じて、衛星地上間の通信インフラをサブスクリプション的に提供する。地上局ネットワークサービスは本カタログの9系統（部品・プラットフォーム）には該当しないため、製品カタログには掲載せず企業情報のみ掲載しています。",
    website: "leaf.space",
    tags: ["地上局サービス", "GSaaS", "サービス"],
  },
  {
    slug: "ksat",
    name: "KSAT（Kongsberg Satellite Services）",
    country: "ノルウェー",
    hq: "トロムソ",
    founded: "2001年12月",
    subsystems: [],
    serviceOnly: true,
    summary:
      "極軌道衛星に強みを持つ世界最大級の地上局ネットワーク運営会社。280基超のアンテナを26拠点で展開。",
    description:
      "KSATは2001年12月に設立され、ノルウェー・トロムソに本社を置く地上局・地球観測サービスの大手。Space Norway ASとKongsberg Defence & Aerospace ASが50%ずつ出資する。トロムソ（北緯69度）、スバールバル諸島のSvalSat（北緯78度）、南極のTrollSatステーション（南緯72度）を中心に、世界26拠点・280基以上のアンテナを運用し、極軌道衛星や静止衛星に対してTT&C、高速ダウンリンク、低遅延データ配信を提供する。Ground Station as a Service（GSaaS）という概念を最初に提唱した企業としても知られる。地上局ネットワークサービスは本カタログの9系統（部品・プラットフォーム）には該当しないため、製品カタログには掲載せず企業情報のみ掲載しています。",
    website: "ksat.no",
    tags: ["地上局サービス", "GSaaS", "極軌道", "サービス"],
  },
  {
    slug: "axelspace",
    name: "Axelspace",
    country: "日本",
    hq: "東京都",
    founded: "2008年",
    subsystems: ["bus"],
    summary:
      "東京大学・東京工業大学発の日本を代表する超小型衛星メーカー。地球観測コンステレーション「GRUS」を運用。",
    description:
      "Axelspaceは2008年、中村友哉氏と宮下直己氏らによって設立された東京大学・東京工業大学発の超小型衛星企業。2003年に世界初のCubeSat打上げに携わった経験から超小型衛星の社会的可能性を確信した中村CEOが、ウェザーニューズとの共同研究をきっかけに会社を立ち上げた。地球観測プラットフォーム「AxelGlobe」は超小型衛星「GRUS」のコンステレーションによる高解像度観測データを提供し、「AxelLiner」は超小型衛星の設計から製造・打上げ・軌道上運用までをワンストップで提供するミッションサービス。創業以来11機の衛星を開発・運用しており、2025年8月には持株会社Axelspace Holdingsが東証グロース市場に上場した。",
    website: "axelspace.com",
    tags: ["衛星バス", "地球観測", "国内メーカー", "超小型衛星"],
  },
  {
    slug: "beyond-gravity",
    name: "Beyond Gravity（旧RUAG Space）",
    country: "スイス",
    hq: "チューリッヒ（スウェーデン・オーストリア・ドイツ・フィンランド・米国にも拠点）",
    founded: "1970年代後半に起源、2022年に現社名へ改称",
    subsystems: ["gse"],
    summary:
      "衛星コンテナやトローリーなど、輸送・保管・インテグレーション用のメカニカルGSEを手がける欧州宇宙機器大手。",
    description:
      "Beyond Gravityは1970年代後半、Oerlikon Contraves（後のOerlikon Space）の下請けとしてスイス・エムメンでアリアンロケットのフェアリング組立を担ったことに起源を持つ。スイス政府系企業としてMecanex、HTSを統合し、2008年にスウェーデンのSaab Space、Austrian Aerospaceを、2009年にOerlikon Space（旧Contraves Space）の宇宙事業を統合してRUAG Spaceとなった。2022年に現社名Beyond Gravityに改称。スイス・スウェーデン・オーストリア・ドイツ・フィンランド・米国の6か国で事業を展開し、衛星専用コンテナやテストアダプタ接続用クランプバンドなど、輸送・保管・インテグレーション工程を支えるメカニカルGSEを提供している。",
    website: "beyondgravity.com",
    tags: ["GSE", "メカニカルGSE", "輸送・保管"],
  },
  {
    slug: "celestia-sts",
    name: "Celestia STS",
    country: "オランダ",
    hq: "オランダ（欧州複数拠点）",
    founded: "1985年（前身のSatellite Services B.V.として）",
    subsystems: ["gse"],
    summary:
      "ESAミッションの8割以上で採用されるEGSE（電気的地上支援機材）と衛星試験システムの専業メーカー。",
    description:
      "Celestia STS（Celestia Satellite Test & Simulation）は、1985年にSatellite Services B.V.（SSBV）として設立され、2016年にCelestia Technologies Groupの傘下入りした後、現社名に改称した。衛星・サブシステムメーカーが打上げ前に電気的機能を検証するためのEGSE（Electrical Ground Support Equipment）と、TT&C（テレメトリ・追跡・コマンド）モデムやシミュレーションシステムを専門とする。標準化ツールからフルカスタム構成まで対応する試験機材は、ESAミッションの80%以上で採用されてきた実績を持ち、Airbus Defence & Space、Thales Alenia Space、OHB、SSTLなど欧州の主要インテグレーターに供給している。",
    website: "celestia-sts.com",
    tags: ["GSE", "エレクトリカルGSE", "衛星試験", "EGSE"],
  },
  {
    slug: "dragonfly-aerospace",
    name: "Dragonfly Aerospace",
    country: "南アフリカ",
    hq: "ステレンボッシュ（ケープタウン近郊）",
    founded: "2019年",
    subsystems: ["payload"],
    summary:
      "CubeSatからマイクロサットまで対応する高性能光学イメージャーを手がける南アフリカの新興宇宙企業。",
    description:
      "Dragonfly Aerospaceは2019年、Brian Dean氏率いる5人のエンジニアによってケープタウン近郊ステレンボッシュ・テクノパークで設立された、南アフリカ最大級の民間宇宙企業の一つ。50〜150kg級のスモールサットや1〜6U CubeSatに搭載できる小型・高性能な電気光学（EO）イメージャーを設計・製造しており、製品ラインには「Raptor」「Mantis」「Gecko」「Chameleon」「Caiman」などがある。高度500km前後の低軌道からの地球観測を、商用・科学双方の用途向けに提供している。",
    website: "dragonflyaerospace.com",
    tags: ["ペイロード", "光学イメージャー", "地球観測"],
  },
  {
    slug: "simera-sense",
    name: "Simera Sense",
    country: "南アフリカ",
    hq: "サマセットウェスト（ケープタウン近郊）",
    founded: "南アフリカのケープタウン宇宙産業クラスターに拠点",
    subsystems: ["payload"],
    summary:
      "1U〜12U CubeSat向けの小型地球観測カメラ「xScape」シリーズで知られる南アフリカのペイロードメーカー。",
    description:
      "Simera Senseはケープタウン近郊サマセットウェストに拠点を置く、CubeSpaceやDragonfly Aerospaceと並ぶケープタウンの宇宙産業クラスターを代表する企業の一つ。1U・1.5U・12UといったCubeSatフォームファクタ向けに設計された小型地球観測カメラ「xScape50」「xScape100」「xScape200」シリーズを展開し、限られた衛星リソースの中で高い地上分解能を実現する光学ペイロードとして、多くの新興衛星コンステレーション事業者に採用されている。",
    website: "simera-sense.com",
    tags: ["ペイロード", "光学イメージャー", "CubeSatカメラ"],
  },
];

export function getCompany(slug: string): Company | undefined {
  return companies.find((c) => c.slug === slug);
}
