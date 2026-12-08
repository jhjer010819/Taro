// Screen copy, one object per locale id in src/content.js `locales`.
// Quiz text itself lives in src/quizzes (Korean) and src/quizzes/<dir> (other languages).

export const copy = {
  ko: {
    siteName: "타로",
    tagline: "심심하면 뇌 끄는 테스트장",
    skip: "본문으로",
    home: "홈",
    browse: "다른 테스트 구경하기",
    close: "닫기",
    here: " · 지금 여기",
    langLabel: "언어",
    start: "시작하기",
    stampHot: "인기",
    stampNew: "최신",
    sortLabel: "정렬",
    sortHot: "인기",
    sortNew: "최신",
    tagAll: "전체",
    empty: "이 태그엔 아직 없다. 전체 눌러 봐.",
    preparing: "문제 꺼내는 중이다.",
    restart: "처음부터 다시",
    shareKakao: "카카오톡으로 공유",
    shareNative: "링크 공유",
    shareImage: "이미지 공유",
    saveImage: "이미지 저장",
    retry: "다시 하기",
    more: "다른 테스트도 해보기",
    nextTests: "다음에 할 테스트",
    nextEmpty: "이 언어로는 이게 마지막이다. 다른 건 아직 준비 중이다.",
    friendStamp: "친구가 받은 결과",
    friendLead: "이건 친구가 받은 거다. 너는 다르게 나올 수도 있다.",
    takeTest: "직접 해보기",
    comingTitle: "이 언어는 아직 비어 있다",
    comingBody: "테스트 만드는 중이다. 다른 언어로 먼저 해 봐.",
    comingLink: "언어 고르기",
    suggest: "브라우저가 한국어로 잡혀 있다.",
    suggestGo: "한국어로 갈게",
    soonBadge: "준비 중",
    finalResult: "최종 결과",
    commentLabel: "한줄평",
    footerNote: "재미로 보는 거다. 결과는 내일 아침이면 무효.",
    footerNav: "안내",
    about: "소개",
    privacy: "개인정보 처리방침",
    terms: "이용약관",
    fontCredit: "글꼴 Gmarket Sans · Gmarket",
    kindCup: "더 당기는 쪽",
    kindQuiz: "감으로 찍기",
    shareText(quizTitle, resultTitle) {
      return `[타로] ${quizTitle}\n내 결과는 「${resultTitle}」.\n너도 해봐.`
    },
    kickerQuiz: "퀴즈",
    kickerCup: "월드컵",
    kickerResult: "결과",
    kickerHome: "입장",
    cornerHome: "B급 인증",
    homeTitle: "타로 | 심심하면 뇌 끄는 테스트장",
    homeDescription:
      "병맛 전투력, 카톡 답장, 점심 메뉴, 편의점 야식. 심심하면 하나 골라서 결과 카드 던져 봐.",
    ticker:
      "※ 과학 아님 ※ 심심풀이용 ※ 결과는 내일 아침 무효 ※ 단톡에 던져 볼 것 ※ 편의점 야식은 진지함 ※ 퇴사각은 재미로만 ※ ",
    stampScience: "과학 아님",
    stampGrade: "B급 인증",
    heroDesc: "심심하면 아무거나 하나. 금방 끝난다.",
    homeIntro:
      "타로는 한국 일상으로 만든, 짧고 의미 없는 테스트 모음이다. 라면, 편의점, 드라마에 자꾸 나오는 그 장면들. 가입은 없다. 하나 하는 데 1분이면 된다.",
    galleryTitle: "테스트 모아둠",
    galleryDesc: "인기 순으로 올려 뒀다. 태그로 걸러도 되고, 새로 나온 것부터 봐도 된다.",
    unverified: "",
    cupPrompt: "더 당기는 쪽을 찍어.",
    cupFinal: "결승",
    cupRoundTemplate: "지금 {n}명",
    missingResult: "결과를 못 찾았다. 홈에서 다시 해 봐.",
    tags: {
      power: "병맛전투력",
      trend: "트렌드",
      bored: "심심풀이",
      people: "인간관계",
      food: "음식",
      work: "직장",
      screen: "드라마·K팝",
      travel: "여행",
    },
    client: {
      kakaoTry: "나도 해보기",
      toastKakaoOk: "카카오톡에 붙여넣을 링크 복사함.",
      toastKakaoFail: "복사 못 함. 주소창 링크를 길게 눌러 복사해.",
      toastLinkOk: "링크 복사함. 대화방에 붙여넣어.",
      toastLinkFail: "복사 못 함. 주소창에서 직접 복사해.",
    },
    miss: {
      title: "증발한 주소 | 타로",
      description: "이 주소는 없다. 테스트는 홈에 있다.",
      stamp: "실종",
      heading: "이 주소는 장난치다 증발했다.",
      body: "테스트는 홈에 있다. 하나 고르면 금방 끝난다.",
      home: "홈으로",
    },
    infoPages: [
      {
        slug: "about",
        title: "소개 | 타로",
        description: "타로는 마이멜로(MyMallow)가 운영하는 심심풀이 사이트입니다.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">안내</p>
      <h1>소개</h1>
      <p>타로는 마이멜로(MyMallow)가 운영하는 심심풀이 테스트 사이트입니다. 점심 메뉴, 카톡 답장, 출근길 환승, 치킨 주문처럼 누구나 겪는 일상 장면으로 짧은 퀴즈와 이상형 월드컵을 만듭니다. 한 판에 1분 정도면 끝나고, 나온 결과는 이미지나 링크로 친구에게 보낼 수 있습니다.</p>
      <h2>테스트는 이렇게 돌아갑니다</h2>
      <p>퀴즈는 장면마다 두 가지 중 하나를 고르고, 고른 답을 세어 결과를 정합니다. 이상형 월드컵은 두 개씩 붙여서 더 끌리는 쪽을 남기는 토너먼트입니다. 계산은 모두 이용 중인 브라우저 안에서 끝나고, 답을 서버에 저장하지 않습니다. 회원가입도 없습니다.</p>
      <h2>어떤 테스트가 있나요</h2>
      <p>한국어 테스트는 회사, 인간관계, 음식, 돈, 여행처럼 생활에서 나온 소재를 다룹니다. 영어, 스페인어, 인도네시아어, 일본어 페이지에는 한국 음식, 여행지, 드라마와 K팝처럼 외국인이 궁금해하는 한국 문화를 소재로 한 테스트가 따로 있고, 테스트마다 배경 설명을 붙였습니다.</p>
      <h2>결과는 재미용입니다</h2>
      <p>결과는 웃자고 만든 것입니다. 성격, 진로, 건강, 투자, 사람 관계를 판단하거나 맞히지 않습니다. 기획과 검수는 마이멜로가 하고, 잘못된 내용이 보이면 알려 주시는 대로 고칩니다.</p>
      <h2>운영</h2>
      <p>마이멜로 (MyMallow) · <a href="https://mymallow.cloud/" rel="noopener">mymallow.cloud</a></p>
      <p>문의: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
      <p>타로는 무료로 운영되며, 운영비를 위해 광고가 표시될 수 있습니다. 자세한 내용은 <a href="/ko/privacy.html">개인정보 처리방침</a>에 있습니다.</p>
    </section>`,
      },
      {
        slug: "privacy",
        title: "개인정보 처리방침 | 타로",
        description: "타로는 회원가입 없이 이용하는 오락 사이트입니다. 답변은 브라우저 안에서만 계산됩니다.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">안내</p>
      <h1>개인정보 처리방침</h1>
      <p>타로는 마이멜로(MyMallow)가 운영하는 오락용 웹사이트입니다. 회원가입 없이 이용합니다. 아래는 사이트가 실제로 하는 일만 짧게 적었습니다. 2026년 12월 8일에 고쳤습니다.</p>
      <h2>수집과 저장</h2>
      <p>퀴즈 답과 월드컵 선택은 결과 화면을 만들기 위해, 이용 중인 브라우저 안에서만 계산됩니다. 답변을 서버에 저장하지 않고, 계정도 만들지 않습니다. 방금 끝낸 결과는 결과 화면의 버튼 순서를 정하려고 브라우저의 세션 저장소에 잠시 남기며, 탭을 닫으면 지워집니다.</p>
      <h2>카카오톡 공유</h2>
      <p>결과 화면에서 공유를 누르면 결과 제목, 짧은 문구, 이미지 주소, 페이지 주소가 기기의 공유 기능으로 넘어가거나 링크가 복사됩니다. 카카오톡 공유가 연결되어 있으면 같은 내용이 카카오톡 공유로 전달될 수 있습니다. 타로가 그 내용을 따로 보관하지는 않습니다.</p>
      <h2>분석과 광고</h2>
      <p>방문 통계를 위해 Google Analytics를 씁니다. Google Analytics는 쿠키로 방문을 구분하고, 연 페이지, 대략적인 지역, 기기와 브라우저 종류, 그리고 테스트 시작·완료, 나온 결과, 공유 버튼, 다른 테스트 클릭 같은 이용 기록을 Google에 보냅니다. 문항마다 고른 답은 보내지 않습니다. 이 정보는 어떤 테스트가 읽히는지 보는 데만 씁니다. 브라우저에서 쿠키를 막거나 <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">Google Analytics 차단 부가기능</a>을 쓰면 수집되지 않습니다.</p>
      <p>타로에는 Google AdSense 광고가 표시될 수 있습니다. Google을 포함한 제3자 광고 업체는 쿠키를 사용해, 이용자가 이 사이트나 다른 사이트를 방문한 기록을 바탕으로 광고를 보여 줍니다. Google은 광고 쿠키를 사용해 이용자가 이 사이트와 인터넷의 다른 사이트를 방문한 기록에 맞춰 광고를 게재합니다.</p>
      <p>맞춤 광고는 <a href="https://adssettings.google.com/" rel="noopener">Google 광고 설정</a>에서 끌 수 있고, 제3자 업체의 맞춤 광고 쿠키는 <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a>에서 끌 수 있습니다. Google이 이 정보를 어떻게 쓰는지는 <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">Google 파트너 사이트 데이터 사용 안내</a>에 나와 있습니다.</p>
      <h2>운영</h2>
      <p>마이멜로 (MyMallow). 문의: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
    </section>`,
      },
      {
        slug: "terms",
        title: "이용약관 | 타로",
        description: "타로는 마이멜로(MyMallow)의 무료 오락 사이트입니다. 결과는 재미를 위한 것입니다.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">안내</p>
      <h1>이용약관</h1>
      <p>타로는 마이멜로(MyMallow)가 운영하는 무료 오락 사이트입니다. 퀴즈와 월드컵 결과는 재미를 위한 것이며, 사실의 판단이나 전문적인 조언이 아닙니다. 2026년 11월 12일에 정리했습니다.</p>
      <h2>이용</h2>
      <p>따로 가입하지 않고 볼 수 있습니다. 결과 링크를 친구에게 공유하는 것도 이용에 포함됩니다.</p>
      <h2>결과</h2>
      <p>결과는 언제든지 바뀌거나 내려갈 수 있습니다. 이 페이지는 법적 효력을 단정하는 계약서가 아니라, 사이트가 어떤 곳인지 알리는 안내입니다.</p>
      <h2>운영</h2>
      <p>마이멜로 (MyMallow). 문의: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
    </section>`,
      },
    ],
  },
  en: {
    siteName: "Taro",
    tagline: "Weird little tests for when you're bored",
    skip: "Skip to content",
    home: "Home",
    browse: "Browse tests",
    close: "Close",
    here: " · you are here",
    langLabel: "Language",
    start: "Start",
    stampHot: "Hot",
    stampNew: "New",
    sortLabel: "Sort",
    sortHot: "Hot",
    sortNew: "New",
    tagAll: "All",
    empty: "Nothing with this tag yet. Hit All and keep scrolling.",
    preparing: "Grabbing the questions.",
    restart: "Start over",
    shareKakao: "Share to KakaoTalk",
    shareNative: "Share link",
    shareImage: "Share image",
    saveImage: "Save image",
    retry: "Take it again",
    more: "More unhinged tests",
    nextTests: "Next tests",
    nextEmpty: "That's the only one in English so far. More are on the way.",
    friendStamp: "Your friend got this",
    friendLead: "This is their result. Yours might be completely different.",
    takeTest: "Take the test yourself",
    comingTitle: "Nothing in this language yet",
    comingBody: "Tests are still being cooked. Try another language for now.",
    comingLink: "Pick a language",
    suggest: "Your browser is set to English.",
    suggestGo: "Continue in English",
    soonBadge: "Soon",
    finalResult: "Your result",
    commentLabel: "The take",
    footerNote: "Just for fun. Results expire by morning.",
    footerNav: "Info",
    about: "About",
    privacy: "Privacy",
    terms: "Terms",
    fontCredit: "Typeface: Gmarket Sans · Gmarket",
    kindCup: "This or that",
    kindQuiz: "Tap and find out",
    shareText(quizTitle, resultTitle) {
      return `[Taro] ${quizTitle}\nI got "${resultTitle}".\nYour turn.`
    },
    kickerQuiz: "QUIZ",
    kickerCup: "CUP",
    kickerResult: "RESULT",
    kickerHome: "ENTER",
    cornerHome: "NOT SCIENCE",
    homeTitle: "Taro | weird little tests for when you're bored",
    homeDescription:
      "Chaos, texting speed, lunch paralysis, late-night snacks. Grab one and send the card.",
    ticker:
      "※ NOT SCIENCE ※ FOR FUN ※ EXPIRES BY MORNING ※ DROP IT IN THE GROUP CHAT ※ SNACKS ARE SERIOUS ※ QUITTING IS A BIT ※ ",
    stampScience: "Not science",
    stampGrade: "Unverified",
    heroDesc: "Bored? Pick one. It's over before the group chat moves on.",
    homeIntro:
      "Taro is a bunch of quick, meaningless tests about everyday Korean life: ramyeon, convenience stores, the clichés that keep showing up in K-dramas. No sign-up. Takes about a minute.",
    galleryTitle: "The tests",
    galleryDesc: "Hot ones first. Filter by a tag, or start with whatever just dropped.",
    unverified: "Not science, 100% unverified",
    cupPrompt: "Tap the one you want.",
    cupFinal: "Final",
    cupRoundTemplate: "Round of {n}",
    missingResult: "Couldn't find a result. Head home and try again.",
    tags: {
      power: "Chaos",
      trend: "Trends",
      bored: "Bored",
      people: "People",
      food: "Food",
      work: "Work",
      screen: "K-Pop · Drama",
      travel: "Travel",
    },
    client: {
      kakaoTry: "Try it too",
      toastKakaoOk: "Copied a link you can paste into KakaoTalk.",
      toastKakaoFail: "Couldn't copy that. Long-press the address bar and copy it there.",
      toastLinkOk: "Link copied. Paste it in the chat.",
      toastLinkFail: "Couldn't copy that. Grab the link from the address bar.",
    },
    miss: {
      title: "This page isn't here | Taro",
      description: "That address isn't a thing. The tests are on the home page.",
      stamp: "Missing",
      heading: "This page isn't here.",
      body: "The tests are on the home page. Pick one and you're done.",
      home: "Back home",
    },
    infoPages: [
      {
        slug: "about",
        title: "About | Taro",
        description: "Taro is a boredom site run by MyMallow. Short quizzes, silly results, nothing scientific.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">Note</p>
      <h1>About</h1>
      <p>Taro is a just-for-fun quiz site run by MyMallow. Each test is built around an everyday moment, like ordering fried chicken, picking your favorite Korean side dish, or picking a K-drama boyfriend, and hands you a ridiculous result you can drop in the group chat. One round takes about a minute.</p>
      <h2>How the tests work</h2>
      <p>Quizzes ask you to pick one of two answers for each scene, then count your picks to land on a result. World Cups are brackets: two options face off and you keep the one you like more until one is left. Everything is calculated in your browser. Nothing is saved on a server and there is no sign-up.</p>
      <h2>What you will find</h2>
      <p>The English tests are about Korean culture for people outside Korea: food like ramyeon, tteokbokki and banchan, places to visit, K-dramas and K-pop. Every test comes with a short note on the real thing behind it, so you learn a little about Korea while you play.</p>
      <h2>Results are for fun</h2>
      <p>The results are entertainment. They do not judge your personality, your job, your health, or your relationships. MyMallow plans and reviews every test. If something is wrong, tell us and we will fix it.</p>
      <h2>Who runs this</h2>
      <p>MyMallow · <a href="https://mymallow.cloud/" rel="noopener">mymallow.cloud</a></p>
      <p>Contact: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
      <p>Taro is free. It may show ads to cover running costs. Details are in the <a href="/en/privacy.html">privacy page</a>.</p>
    </section>`,
      },
      {
        slug: "privacy",
        title: "Privacy | Taro",
        description: "Taro works without an account. Your answers stay in the browser.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">Note</p>
      <h1>Privacy</h1>
      <p>Taro is an entertainment site run by MyMallow. No account required. This page only describes what the site actually does. Updated December 8, 2026.</p>
      <h2>What gets stored</h2>
      <p>Quiz answers and bracket picks are calculated in your browser so the result page can load. Answers are not saved on a server, and no account is created. The result you just finished is kept in your browser's session storage to order the buttons on the result page, and it is gone when you close the tab.</p>
      <h2>Sharing</h2>
      <p>When you share a result, the title, a short line, the image address, and the page address go to your device's share sheet, or the link is copied. If KakaoTalk sharing is connected, that same bundle can be handed to KakaoTalk. Taro does not keep a copy.</p>
      <h2>Analytics and ads</h2>
      <p>Taro uses Google Analytics for visit stats. It uses cookies to tell visits apart and sends Google the pages you open, your rough location, your device and browser type, and events such as starting or finishing a test, the result you got, share buttons and clicks on other tests. The answer you pick for each question is not sent. We only use this to see which tests get read. Blocking cookies or using the <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">Google Analytics opt-out add-on</a> stops it.</p>
      <p>Taro may show ads through Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this site or other websites. Google’s use of advertising cookies lets it and its partners serve ads based on your visits to this site and other sites on the internet.</p>
      <p>You can turn off personalized ads in <a href="https://adssettings.google.com/" rel="noopener">Google Ads Settings</a>, and opt out of third-party vendors’ cookies for personalized ads at <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a>. See <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses data from partner sites</a>.</p>
      <h2>Who runs this</h2>
      <p>MyMallow. Contact: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
    </section>`,
      },
      {
        slug: "terms",
        title: "Terms | Taro",
        description: "Taro is MyMallow's free entertainment site. Results are for fun.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">Note</p>
      <h1>Terms</h1>
      <p>Taro is a free entertainment site run by MyMallow. Quiz and bracket results are for fun. They are not facts and not professional advice. Written November 12, 2026.</p>
      <h2>Using the site</h2>
      <p>You can read it without signing up. Sending a result link to a friend counts as using the site.</p>
      <h2>Results</h2>
      <p>Results can change or come down at any time. This page is a description of the site, not a contract that claims legal force.</p>
      <h2>Who runs this</h2>
      <p>MyMallow. Contact: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
    </section>`,
      },
    ],
  },
  es: {
    siteName: "Taro",
    tagline: "Tests raros para cuando no sabes qué hacer",
    skip: "Saltar al contenido",
    home: "Inicio",
    browse: "Ver otros tests",
    close: "Cerrar",
    here: " · estás aquí",
    langLabel: "Idioma",
    start: "Empezar",
    stampHot: "Top",
    stampNew: "Nuevo",
    sortLabel: "Orden",
    sortHot: "Top",
    sortNew: "Nuevo",
    tagAll: "Todo",
    empty: "Con esta etiqueta no hay nada. Dale a Todo.",
    preparing: "Sacando las preguntas.",
    restart: "Desde el principio",
    shareKakao: "Compartir en KakaoTalk",
    shareNative: "Compartir enlace",
    shareImage: "Compartir imagen",
    saveImage: "Guardar imagen",
    retry: "Otra vez",
    more: "Más tests raros",
    nextTests: "Siguientes tests",
    nextEmpty: "En español, de momento, no hay más. Van en camino.",
    friendStamp: "A tu amigo le salió esto",
    friendLead: "Este es su resultado. El tuyo puede salir por otro lado.",
    takeTest: "Haz el test tú",
    comingTitle: "En español todavía no hay tests",
    comingBody: "Los estamos armando, bien raros. Mientras, elige otro idioma y lía un rato.",
    comingLink: "Elegir idioma",
    suggest: "Tu navegador está en español.",
    suggestGo: "Seguir en español",
    soonBadge: "Pronto",
    finalResult: "Tu resultado",
    commentLabel: "El comentario",
    footerNote: "Es por reírse. Mañana el resultado ya no vale.",
    footerNav: "Info",
    about: "Qué es esto",
    privacy: "Privacidad",
    terms: "Condiciones",
    fontCredit: "Tipografía: Gmarket Sans · Gmarket",
    kindCup: "Lo que te late",
    kindQuiz: "Sin pensarlo",
    shareText(quizTitle, resultTitle) {
      return `[Taro] ${quizTitle}\nMe salió «${resultTitle}».\nTe toca.`
    },
    kickerQuiz: "TEST",
    kickerCup: "COPA",
    kickerResult: "RESULTADO",
    kickerHome: "ENTRA",
    cornerHome: "NO ES CIENCIA",
    homeTitle: "Taro | tests raros para cuando no sabes qué hacer",
    homeDescription: "Caos, chats, comida, aburrimiento. Elige uno y manda la tarjeta.",
    ticker:
      "※ NO ES CIENCIA ※ ES POR REÍRSE ※ CADUCA POR LA MAÑANA ※ MÁNDALO AL GRUPO ※ LA COMIDA VA EN SERIO ※ ",
    stampScience: "No es ciencia",
    stampGrade: "Sin verificar",
    heroDesc: "¿Sin nada que hacer? Elige uno. Se acaba antes de que el chat se mueva.",
    homeIntro:
      "Taro es un puñado de tests cortos, sin ciencia, sobre el día a día en Corea. El ramyeon, la tienda de conveniencia, los clichés que salen una y otra vez en los dramas. Sin registro. Se acaba en un minuto.",
    galleryTitle: "Los tests",
    galleryDesc: "Arriba, lo que marcamos como top. Filtra por etiqueta o empieza por lo último.",
    unverified: "No es ciencia. Cero verificación.",
    cupPrompt: "Toca el que más te tire.",
    cupFinal: "Final",
    cupRoundTemplate: "Quedan {n}",
    missingResult: "No aparece el resultado. Vuelve al inicio y prueba otra vez.",
    tags: {
      power: "Caos",
      trend: "Tendencias",
      bored: "Aburrimiento",
      people: "Gente",
      food: "Comida",
      work: "Curro",
      screen: "K-pop y dramas",
      travel: "Viajes",
    },
    client: {
      kakaoTry: "Hazlo tú también",
      toastKakaoOk: "Enlace copiado para pegarlo en KakaoTalk.",
      toastKakaoFail: "No se pudo copiar. Mantén pulsada la barra de dirección.",
      toastLinkOk: "Enlace copiado. Pégalo en el chat.",
      toastLinkFail: "No se pudo copiar. Cógelo de la barra de dirección.",
    },
    miss: {
      title: "Esta página no está | Taro",
      description: "Esa dirección no existe. Los tests están en el inicio.",
      stamp: "Desapareció",
      heading: "Esta página se esfumó.",
      body: "Los tests están en el inicio. Elige uno y listo.",
      home: "Al inicio",
    },
    infoPages: [
      {
        slug: "about",
        title: "Qué es esto | Taro",
        description: "Taro es un sitio para matar el rato, de MyMallow. Tests cortos, resultados absurdos.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">Nota</p>
      <h1>Qué es esto</h1>
      <p>Taro es un sitio de tests para matar el rato, de MyMallow. Cada test sale de un momento cotidiano, como pedir pollo frito coreano, elegir tu banchan favorito o elegir novio de K-drama, y te da un resultado absurdo para mandar al grupo. Una partida dura más o menos un minuto.</p>
      <h2>Cómo funcionan</h2>
      <p>En los tests eliges una de dos respuestas en cada escena y se cuentan tus elecciones para darte un resultado. Las eliminatorias enfrentan dos opciones y te quedas con la que más te gusta hasta que queda una. Todo se calcula en tu navegador. No se guarda nada en un servidor y no hace falta registrarse.</p>
      <h2>Qué hay</h2>
      <p>Los tests en español van de cultura coreana: comida como el ramyeon, el tteokbokki o el banchan, sitios para visitar, K-dramas y K-pop. Cada test trae una nota corta sobre lo que hay detrás, así aprendes algo de Corea mientras juegas.</p>
      <h2>El resultado es para reírse</h2>
      <p>No dice nada de tu personalidad, tu trabajo, tu salud ni tus relaciones. MyMallow planea y revisa cada test. Si ves algo mal, avísanos y lo arreglamos.</p>
      <h2>Quién lo lleva</h2>
      <p>MyMallow · <a href="https://mymallow.cloud/" rel="noopener">mymallow.cloud</a></p>
      <p>Contacto: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
      <p>Taro es gratis y puede mostrar anuncios para cubrir los gastos. Más detalles en <a href="/es/privacy.html">privacidad</a>.</p>
    </section>`,
      },
      {
        slug: "privacy",
        title: "Privacidad | Taro",
        description: "Taro no pide cuenta. Las respuestas se quedan en el navegador.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">Nota</p>
      <h1>Privacidad</h1>
      <p>Taro es un sitio de entretenimiento de MyMallow. No hace falta cuenta. Aquí solo está lo que el sitio hace de verdad. Actualizado el 8 de diciembre de 2026.</p>
      <h2>Qué se guarda</h2>
      <p>Las respuestas se calculan en tu navegador para abrir la página de resultado. No se guardan en un servidor y no se crea ninguna cuenta.</p>
      <h2>Compartir</h2>
      <p>Si compartes un resultado, el título, una frase, la imagen y la dirección pasan a la hoja de compartir de tu dispositivo, o se copia el enlace. Taro no se queda una copia.</p>
      <h2>Visitas y anuncios</h2>
      <p>Usamos Google Analytics para contar visitas. Usa cookies para distinguir visitas y manda a Google las páginas que abres, tu zona aproximada, el tipo de dispositivo y navegador, y eventos como empezar o terminar un test, el resultado que te salió, los botones de compartir y los clics en otros tests. La respuesta de cada pregunta no se manda. Si bloqueas las cookies o usas el <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">complemento de inhabilitación de Google Analytics</a>, no se recoge nada.</p>
      <p>Taro puede mostrar anuncios de Google AdSense. Otros proveedores, incluido Google, usan cookies para mostrar anuncios según tus visitas anteriores a este sitio o a otros. Las cookies de publicidad permiten a Google y a sus socios mostrarte anuncios según tus visitas a este sitio y a otros sitios de internet.</p>
      <p>Puedes desactivar los anuncios personalizados en la <a href="https://adssettings.google.com/" rel="noopener">configuración de anuncios de Google</a>, y las cookies de otros proveedores en <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a>. Aquí se explica <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">cómo usa Google los datos de los sitios asociados</a>.</p>
      <h2>Quién lo lleva</h2>
      <p>MyMallow. Contacto: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
    </section>`,
      },
      {
        slug: "terms",
        title: "Condiciones | Taro",
        description: "Taro es el sitio gratis de MyMallow. Los resultados son para reírse.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">Nota</p>
      <h1>Condiciones</h1>
      <p>Taro es un sitio gratis de MyMallow. Los resultados son para reírse. No son hechos ni un consejo profesional. Escrito el 12 de noviembre de 2026.</p>
      <h2>Uso</h2>
      <p>Se puede ver sin registrarse. Mandar el enlace de un resultado a un amigo también cuenta como uso.</p>
      <h2>Resultados</h2>
      <p>Los resultados pueden cambiar o desaparecer cuando sea. Esta página describe el sitio. No es un contrato.</p>
      <h2>Quién lo lleva</h2>
      <p>MyMallow. Contacto: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
    </section>`,
      },
    ],
  },
  id: {
    siteName: "Taro",
    tagline: "Tes iseng kalau lagi bosen",
    skip: "Langsung ke isi",
    home: "Beranda",
    browse: "Lihat tes lain",
    close: "Tutup",
    here: " · lagi di sini",
    langLabel: "Bahasa",
    start: "Mulai",
    stampHot: "Ramai",
    stampNew: "Baru",
    sortLabel: "Urutan",
    sortHot: "Ramai",
    sortNew: "Baru",
    tagAll: "Semua",
    empty: "Tag ini masih kosong. Pencet Semua aja.",
    preparing: "Soalnya lagi dikeluarkan.",
    restart: "Dari awal",
    shareKakao: "Bagikan ke KakaoTalk",
    shareNative: "Bagikan tautan",
    shareImage: "Bagikan gambar",
    saveImage: "Simpan gambar",
    retry: "Coba lagi",
    more: "Tes aneh lainnya",
    nextTests: "Tes berikutnya",
    nextEmpty: "Yang bahasa Indonesia baru ini. Yang lain menyusul.",
    friendStamp: "Temenmu dapat ini",
    friendLead: "Ini hasil dia. Punyamu bisa beda jauh.",
    takeTest: "Coba sendiri",
    comingTitle: "Belum ada tes bahasa Indonesia",
    comingBody: "Lagi dimasak. Sambil nunggu, main yang bahasa lain dulu.",
    comingLink: "Pilih bahasa",
    suggest: "Browser-nya pakai bahasa Indonesia.",
    suggestGo: "Lanjut bahasa Indonesia",
    soonBadge: "Segera",
    finalResult: "Hasilmu",
    commentLabel: "Komentarnya",
    footerNote: "Buat iseng. Besok paginya hasilnya hangus.",
    footerNav: "Info",
    about: "Tentang",
    privacy: "Privasi",
    terms: "Ketentuan",
    fontCredit: "Huruf: Gmarket Sans · Gmarket",
    kindCup: "Yang lebih nagih",
    kindQuiz: "Pilih yang enak",
    shareText(quizTitle, resultTitle) {
      return `[Taro] ${quizTitle}\nAku dapat "${resultTitle}".\nGiliranmu.`
    },
    kickerQuiz: "TES",
    kickerCup: "CUP",
    kickerResult: "HASIL",
    kickerHome: "MASUK",
    cornerHome: "BUKAN SAINS",
    homeTitle: "Taro | tes iseng kalau lagi bosen",
    homeDescription: "Kacau, chat, makan, bosen. Pilih satu, kirim kartunya.",
    ticker:
      "※ BUKAN SAINS ※ BUAT ISENG ※ BESOK PAGI HANGUS ※ LEMPAR KE GRUP ※ JAJAN ITU SERIUS ※ ",
    stampScience: "Bukan sains",
    stampGrade: "Belum dicek",
    heroDesc: "Lagi bosen? Pilih satu. Selesai sebelum grup-nya pindah topik.",
    homeIntro:
      "Taro itu kumpulan tes singkat yang nggak ada dasarnya, soal hidup sehari-hari di Korea. Ramyeon, minimarket, klise yang terus muncul di drama. Tanpa daftar. Sekitar semenit, beres.",
    galleryTitle: "Tesnya",
    galleryDesc: "Yang di atas dulu. Saring pakai tag, atau mulai dari yang baru.",
    unverified: "Bukan sains. Nol verifikasi.",
    cupPrompt: "Pencet yang lebih menggiurkan.",
    cupFinal: "Final",
    cupRoundTemplate: "Sisa {n}",
    missingResult: "Hasilnya tidak ketemu. Balik ke beranda, coba lagi.",
    tags: {
      power: "Kacau",
      trend: "Tren",
      bored: "Iseng",
      people: "Orang",
      food: "Makanan",
      work: "Kerja",
      screen: "K-Pop · Drama",
      travel: "Jalan-jalan",
    },
    client: {
      kakaoTry: "Coba juga",
      toastKakaoOk: "Tautan tersalin, tinggal tempel di KakaoTalk.",
      toastKakaoFail: "Gagal menyalin. Tekan lama bilah alamat.",
      toastLinkOk: "Tautan tersalin. Tempel di chat.",
      toastLinkFail: "Gagal menyalin. Ambil dari bilah alamat.",
    },
    miss: {
      title: "Halaman ini tidak ada | Taro",
      description: "Alamat itu bukan apa-apa. Tesnya di beranda.",
      stamp: "Hilang",
      heading: "Halaman ini menguap.",
      body: "Tesnya di beranda. Pilih satu, selesai.",
      home: "Ke beranda",
    },
    infoPages: [
      {
        slug: "about",
        title: "Tentang | Taro",
        description: "Taro situs iseng dari MyMallow. Tes pendek, hasil ngaco, bukan sains.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">Catatan</p>
      <h1>Tentang</h1>
      <p>Taro situs tes iseng dari MyMallow. Tiap tes diambil dari momen sehari-hari, kayak pesan ayam goreng Korea, milih banchan favorit, atau milih pacar ala K-drama, terus kasih hasil ngaco yang siap dilempar ke grup. Satu ronde kira-kira semenit.</p>
      <h2>Cara kerjanya</h2>
      <p>Di kuis, kamu pilih satu dari dua jawaban tiap adegan, lalu pilihanmu dihitung jadi hasil. Di World Cup, dua pilihan diadu dan kamu simpan yang paling kamu suka sampai tinggal satu. Semua dihitung di browsermu. Tidak ada yang disimpan di server dan tidak perlu daftar.</p>
      <h2>Isinya apa</h2>
      <p>Tes berbahasa Indonesia membahas budaya Korea: makanan seperti ramyeon, tteokbokki, dan banchan, tempat wisata, K-drama, dan K-pop. Tiap tes ada catatan singkat soal aslinya, jadi sambil main kamu juga kenal Korea sedikit.</p>
      <h2>Hasilnya buat hiburan</h2>
      <p>Tidak menilai kepribadian, kerjaan, kesehatan, atau hubunganmu. MyMallow merancang dan mengecek setiap tes. Kalau ada yang salah, kabari kami dan akan kami perbaiki.</p>
      <h2>Yang menjalankan</h2>
      <p>MyMallow · <a href="https://mymallow.cloud/" rel="noopener">mymallow.cloud</a></p>
      <p>Kontak: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
      <p>Taro gratis dan bisa menampilkan iklan untuk biaya operasional. Detailnya ada di <a href="/id/privacy.html">halaman privasi</a>.</p>
    </section>`,
      },
      {
        slug: "privacy",
        title: "Privasi | Taro",
        description: "Taro tanpa akun. Jawaban tetap di browser.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">Catatan</p>
      <h1>Privasi</h1>
      <p>Taro situs hiburan dari MyMallow. Tanpa akun. Halaman ini cuma menceritakan yang benar-benar dilakukan situs. Diperbarui 8 Desember 2026.</p>
      <h2>Yang disimpan</h2>
      <p>Jawaban dihitung di browsermu supaya halaman hasil bisa terbuka. Tidak disimpan di server, dan tidak ada akun yang dibuat.</p>
      <h2>Berbagi</h2>
      <p>Kalau kamu berbagi hasil, judul, kalimat pendek, alamat gambar, dan alamat halaman masuk ke lembar berbagi perangkatmu, atau tautannya disalin. Taro tidak menyimpan salinannya.</p>
      <h2>Kunjungan dan iklan</h2>
      <p>Kami pakai Google Analytics untuk menghitung kunjungan. Google Analytics memakai cookie untuk membedakan kunjungan dan mengirim ke Google halaman yang kamu buka, perkiraan lokasi, jenis perangkat dan browser, serta kejadian seperti mulai atau selesai tes, hasil yang keluar, tombol berbagi, dan klik ke tes lain. Jawaban tiap pertanyaan tidak dikirim. Kalau cookie diblokir atau kamu pakai <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">add-on penonaktifan Google Analytics</a>, tidak ada yang dikumpulkan.</p>
      <p>Taro bisa menampilkan iklan dari Google AdSense. Vendor pihak ketiga, termasuk Google, memakai cookie untuk menampilkan iklan berdasarkan kunjunganmu sebelumnya ke situs ini atau situs lain. Cookie iklan memungkinkan Google dan mitranya menampilkan iklan berdasarkan kunjunganmu ke situs ini dan situs lain di internet.</p>
      <p>Iklan yang dipersonalisasi bisa dimatikan di <a href="https://adssettings.google.com/" rel="noopener">Setelan Iklan Google</a>, dan cookie vendor pihak ketiga bisa dimatikan di <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a>. Lihat juga <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">cara Google memakai data dari situs mitra</a>.</p>
      <h2>Yang menjalankan</h2>
      <p>MyMallow. Kontak: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
    </section>`,
      },
      {
        slug: "terms",
        title: "Ketentuan | Taro",
        description: "Taro situs gratis MyMallow. Hasilnya buat iseng.",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">Catatan</p>
      <h1>Ketentuan</h1>
      <p>Taro situs gratis dari MyMallow. Hasil tes buat iseng. Bukan fakta dan bukan nasihat profesional. Ditulis 12 November 2026.</p>
      <h2>Pakai situs</h2>
      <p>Bisa dilihat tanpa daftar. Mengirim tautan hasil ke teman juga termasuk pemakaian.</p>
      <h2>Hasil</h2>
      <p>Hasil bisa berubah atau diturunkan kapan saja. Halaman ini menjelaskan situs, bukan kontrak.</p>
      <h2>Yang menjalankan</h2>
      <p>MyMallow. Kontak: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
    </section>`,
      },
    ],
  },
  ja: {
    siteName: "タロ",
    tagline: "暇なときのふざけテスト",
    skip: "本文へ",
    home: "ホーム",
    browse: "ほかのテストを見る",
    close: "閉じる",
    here: " · いまここ",
    langLabel: "言語",
    start: "はじめる",
    stampHot: "人気",
    stampNew: "新しい",
    sortLabel: "ならべ方",
    sortHot: "人気",
    sortNew: "新しい",
    tagAll: "全部",
    empty: "このタグはまだ空だ。全部を押して。",
    preparing: "問題を出してる。",
    restart: "最初から",
    shareKakao: "カカオトークで共有",
    shareNative: "リンクをシェア",
    shareImage: "画像をシェア",
    saveImage: "画像を保存",
    retry: "もう一回",
    more: "ほかのふざけテスト",
    nextTests: "次のテスト",
    nextEmpty: "日本語はまだこれだけ。ほかは準備中。",
    friendStamp: "友だちはこの結果",
    friendLead: "これは友だちの結果だよ。きみは全然ちがうかも。",
    takeTest: "自分でやってみる",
    comingTitle: "日本語のテストはまだない",
    comingBody: "いま作ってるところ。先にほかの言語で遊んでて。",
    comingLink: "言語を選ぶ",
    suggest: "ブラウザの言語は日本語だよ。",
    suggestGo: "日本語で見る",
    soonBadge: "準備中",
    finalResult: "きみの結果",
    commentLabel: "ひとこと",
    footerNote: "ネタだよ。結果は朝には無効。",
    footerNav: "案内",
    about: "このサイト",
    privacy: "プライバシー",
    terms: "利用の話",
    fontCredit: "書体 Gmarket Sans · Gmarket",
    kindCup: "欲しいほう",
    kindQuiz: "なんとなく選ぶ",
    shareText(quizTitle, resultTitle) {
      return `[タロ] ${quizTitle}\n結果は「${resultTitle}」。\nきみもやって。`
    },
    kickerQuiz: "クイズ",
    kickerCup: "対決",
    kickerResult: "結果",
    kickerHome: "入場",
    cornerHome: "科学じゃない",
    homeTitle: "タロ | 暇なときのふざけテスト",
    homeDescription: "カオス、チャット、ごはん、暇つぶし。ひとつ選んでカードを投げて。",
    ticker: "※ 科学じゃない ※ ネタ ※ 朝には無効 ※ グループに投げろ ※ 夜食は本気 ※ ",
    stampScience: "科学じゃない",
    stampGrade: "未検証",
    heroDesc: "暇ならどれか。チャットが次に進む前に終わる。",
    homeIntro:
      "タロは、韓国のふだんの生活をネタにした短いテストの寄せ集めだ。ラーメン、コンビニ、ドラマのあるある。登録はいらない。ひとつ一分くらい。",
    galleryTitle: "テスト置き場",
    galleryDesc: "人気順に置いてある。タグで絞っても、新しい順でもいい。",
    unverified: "科学じゃない。検証ゼロ。",
    cupPrompt: "ほしいほうを押せ。",
    cupFinal: "決勝",
    cupRoundTemplate: "あと{n}人",
    missingResult: "結果が見つからない。ホームからもう一回。",
    tags: {
      power: "カオス",
      trend: "トレンド",
      bored: "暇つぶし",
      people: "人間関係",
      food: "ごはん",
      work: "仕事",
      screen: "K-POP・ドラマ",
      travel: "旅行",
    },
    client: {
      kakaoTry: "きみもやって",
      toastKakaoOk: "カカオトークに貼れるリンクをコピーした。",
      toastKakaoFail: "コピーできない。アドレスバーを長押しして。",
      toastLinkOk: "リンクをコピーした。チャットに貼って。",
      toastLinkFail: "コピーできない。アドレスバーからコピーして。",
    },
    miss: {
      title: "このページはない | タロ",
      description: "そのアドレスはない。テストはホームにある。",
      stamp: "消失",
      heading: "このページは蒸発した。",
      body: "テストはホームにある。ひとつ選べばすぐ終わる。",
      home: "ホームへ",
    },
    infoPages: [
      {
        slug: "about",
        title: "このサイト | タロ",
        description: "タロは MyMallow の暇つぶしサイト。短いテストとふざけた結果。",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">案内</p>
      <h1>このサイト</h1>
      <p>タロは MyMallow がやってる暇つぶしテストサイトだよ。韓国のチキンを頼むとき、好きなパンチャンを選ぶとき、韓ドラの彼氏を選ぶとき、みたいな日常の場面からテストを作ってて、変な結果をそのままグループに投げられる。1回だいたい1分。</p>
      <h2>テストのしくみ</h2>
      <p>クイズは場面ごとに2択から選んで、選んだ答えを数えて結果が決まる。ワールドカップは2つずつ対決させて、好きな方を残していくトーナメント。計算は全部ブラウザの中で終わって、サーバーには何も残らない。登録もいらない。</p>
      <h2>どんなテストがある?</h2>
      <p>日本語のテストは韓国カルチャーがテーマ。ラーメン、トッポッキ、パンチャンみたいな食べ物、旅行先、韓ドラ、K-POP。テストごとに元ネタの短い解説がついてるから、遊びながら韓国のことも少しわかる。</p>
      <h2>結果はネタ</h2>
      <p>性格も仕事も健康も人間関係も判定しない。テストは MyMallow が企画してチェックしてる。間違いを見つけたら教えてくれれば直すよ。</p>
      <h2>運営</h2>
      <p>MyMallow · <a href="https://mymallow.cloud/" rel="noopener">mymallow.cloud</a></p>
      <p>連絡先: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
      <p>タロは無料。運営費のために広告が出ることがある。くわしくは<a href="/ja/privacy.html">プライバシー</a>へ。</p>
    </section>`,
      },
      {
        slug: "privacy",
        title: "プライバシー | タロ",
        description: "タロはアカウントなし。答えはブラウザの中だけ。",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">案内</p>
      <h1>プライバシー</h1>
      <p>タロは MyMallow の娯楽サイト。アカウントはいらない。ここには、サイトが実際にやってることだけ書いた。2026年12月8日に更新。</p>
      <h2>保存</h2>
      <p>答えは結果ページを出すために、使ってるブラウザの中だけで計算する。サーバーには残さない。アカウントも作らない。</p>
      <h2>共有</h2>
      <p>結果を共有すると、タイトル、短い文、画像のアドレス、ページのアドレスが端末の共有シートに渡るか、リンクがコピーされる。タロはそのコピーを持たない。</p>
      <h2>アクセスと広告</h2>
      <p>アクセス集計に Google Analytics を使ってる。Cookie で訪問を見分けて、開いたページ、だいたいの地域、端末とブラウザの種類、それにテストの開始・完了、出た結果、共有ボタン、ほかのテストのクリックみたいな記録を Google に送る。質問ごとに選んだ答えは送らない。Cookie をブロックするか <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">Google アナリティクス オプトアウト アドオン</a>を使えば集められない。</p>
      <p>タロには Google AdSense の広告が表示されることがある。Google を含む第三者配信事業者は Cookie を使って、このサイトやほかのサイトへの過去の訪問に基づいた広告を出す。Google は広告 Cookie を使うことで、このサイトやインターネット上のほかのサイトへの訪問に基づいた広告を配信できる。</p>
      <p>パーソナライズ広告は <a href="https://adssettings.google.com/" rel="noopener">Google 広告設定</a>でオフにできる。第三者配信事業者の Cookie は <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a> でオフにできる。Google のデータの使い方は<a href="https://policies.google.com/technologies/partner-sites" rel="noopener">こちら</a>。</p>
      <h2>運営</h2>
      <p>MyMallow。連絡先: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
    </section>`,
      },
      {
        slug: "terms",
        title: "利用の話 | タロ",
        description: "タロは MyMallow の無料の娯楽サイト。結果はネタ。",
        main: `<section class="miss doc">
      <p class="stamp stamp--result">案内</p>
      <h1>利用の話</h1>
      <p>タロは MyMallow の無料の娯楽サイト。結果はネタで、事実の判断でも専門の助言でもない。2026年11月12日。</p>
      <h2>利用</h2>
      <p>登録なしで見られる。結果のリンクを友だちに送るのも利用のうち。</p>
      <h2>結果</h2>
      <p>結果はいつでも変わるか、降りる。このページはサイトの説明で、契約書ではない。</p>
      <h2>運営</h2>
      <p>MyMallow。連絡先: <a href="mailto:contact@mymallow.cloud">contact@mymallow.cloud</a></p>
    </section>`,
      },
    ],
  },
}

export function copyFor(localeId) {
  const strings = copy[localeId]
  if (!strings) throw new Error(`missing UI copy for locale ${localeId} (src/i18n.js)`)
  return strings
}
