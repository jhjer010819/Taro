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
      <p>타로는 마이멜로(MyMallow)가 운영하는 심심풀이 사이트입니다. 짧은 퀴즈랑 월드컵으로 엉뚱한 결과가 나오고, 그 결과를 카카오톡으로 보낼 수 있습니다.</p>
      <p>결과는 재미용입니다. 성격, 진로, 건강, 사람 관계를 판단하거나 맞히지 않습니다.</p>
      <h2>운영</h2>
      <p>마이멜로 (MyMallow)</p>
      <p>문의 연락처는 이 사이트에 따로 공개되어 있지 않습니다.</p>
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
      <p>지금은 광고가 없습니다. 광고를 붙이게 되면 이 페이지를 먼저 고칩니다.</p>
      <h2>운영</h2>
      <p>마이멜로 (MyMallow). 문의 연락처는 이 사이트에 따로 공개되어 있지 않습니다.</p>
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
      <p>마이멜로 (MyMallow). 문의 연락처는 이 사이트에 따로 공개되어 있지 않습니다.</p>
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
      <p>Taro is a just-for-fun site run by MyMallow. Short quizzes and goofy brackets hand you a ridiculous result you can drop in the group chat.</p>
      <p>The results are entertainment. They do not judge your personality, your job, your health, or your relationships.</p>
      <h2>Who runs this</h2>
      <p>MyMallow</p>
      <p>There is no public contact address on this site.</p>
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
      <p>There are no ads right now. If ads are added, this page changes first.</p>
      <h2>Who runs this</h2>
      <p>MyMallow. There is no public contact address on this site.</p>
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
      <p>MyMallow. There is no public contact address on this site.</p>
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
      <p>Taro lo lleva MyMallow. Son tests cortos y eliminatorias tontas: te sale un resultado absurdo y lo puedes mandar al grupo.</p>
      <p>El resultado es para reírse. No dice nada de tu personalidad, tu trabajo, tu salud ni tus relaciones.</p>
      <h2>Quién lo lleva</h2>
      <p>MyMallow</p>
      <p>En el sitio no hay un contacto público.</p>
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
      <p>Ahora no hay anuncios. Si se ponen, esta página cambia antes.</p>
      <h2>Quién lo lleva</h2>
      <p>MyMallow. En el sitio no hay un contacto público.</p>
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
      <p>MyMallow. En el sitio no hay un contacto público.</p>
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
      <p>Taro dijalankan MyMallow. Tes pendek dan bagan iseng yang kasih hasil ngaco, siap dilempar ke grup.</p>
      <p>Hasilnya hiburan. Tidak menilai kepribadian, kerjaan, kesehatan, atau hubunganmu.</p>
      <h2>Yang menjalankan</h2>
      <p>MyMallow</p>
      <p>Tidak ada kontak publik di situs ini.</p>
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
      <p>Sekarang tidak ada iklan. Kalau nanti ada, halaman ini diubah dulu.</p>
      <h2>Yang menjalankan</h2>
      <p>MyMallow. Tidak ada kontak publik di situs ini.</p>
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
      <p>MyMallow. Tidak ada kontak publik di situs ini.</p>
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
      <p>タロは MyMallow がやってる暇つぶしサイトだよ。短いテストと対決で変な結果が出て、それをグループに投げられる。</p>
      <p>結果はネタ。性格も仕事も健康も人間関係も、判定しない。</p>
      <h2>運営</h2>
      <p>MyMallow</p>
      <p>このサイトに公開の連絡先はない。</p>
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
      <p>今は広告はない。広告を入れるときは、先にこのページを書き直す。</p>
      <h2>運営</h2>
      <p>MyMallow。このサイトに公開の連絡先はない。</p>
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
      <p>MyMallow。このサイトに公開の連絡先はない。</p>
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
