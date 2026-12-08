// 청첩장 내용. 이 파일만 고치면 화면 내용이 바뀝니다.
// 줄바꿈은 문자열 안에 \n 으로 넣습니다.
// ko = 한국어(기본), en = 영어 버튼을 눌렀을 때 ko 위에 덮어쓰는 값.
// en에 없는 항목(사진, 섹션 순서 등)은 ko 값을 그대로 씁니다.
window.CONTENT = {
  ko: {
    // 화면에 나오는 섹션 순서. 순서를 바꾸거나 항목을 지우면 그대로 반영됩니다.
    // 예식장 이름은 커버 안, 주소는 오시는 길(directions) 첫 항목, 계좌는 마음 전하실 곳(closing) 안에 들어가 있어 여기엔 없습니다.
    sections: ['cover', 'greeting', 'gallery', 'directions', 'closing'],

    // 커버
    groom: '황현',
    bride: '최혜진',
    date: '2027.03.01 AM 11:30',

    // 예식장. 이름은 커버, 주소는 오시는 길 첫 항목에 나옴. 주소의 \n 은 화면 줄바꿈 위치 (복사할 땐 한 줄로 붙음)
    venue: {
      name: '메종 디탈리',
      address: '경기 성남시 수정구 설개로 39',
    },

    // 인사말
    greeting: {
      body: '모든 계절을 함께 지나며\n서로의 사계절이 되겠습니다.',
    },

    // 커버 사진 (한 장 고정)
    photo: 'assets/cover.jpg', // 스튜디오 (커버용, 원본 아래쪽 끝까지 써서 발밑 여백 확보)

    // 갤러리: 인사말 아래, 가로로 한 장씩 넘어갑니다. 순서대로 표시, 추가/삭제하면 그대로 반영
    gallery: ['assets/photo2.jpg', 'assets/photo1.jpg', 'assets/cover.jpg'], // 컬러, 흑백, 스튜디오(커버와 같은 사진). 사진은 자르지 않고 원본 비율 그대로

    // 오시는 길: 항목을 추가/삭제하면 그대로 반영
    directions: {
      title: '오시는 길',
      items: [
        { title: '셔틀버스', body: '예식 1시간 전부터 약 10 ~ 15분 간격으로\n수서역 6번 출구 앞에서 운행합니다.\n낮 12시 이후에는 예식장에서 귀가 셔틀로 운행합니다.' },
        { title: '버스 이용 시', body: '성남 농협 영종 종합 지원센터 정류장 하차, 도보 5분 소요\n9800, 9400, 9408' },
        { title: '주차 안내', body: '예식장 전용 주차장 이용 가능\n입구부터 배치된 주차 요원의 안내에 따라\n주차하실 수 있습니다.' },
      ],
    },

    // 마음 전하실 곳: 문구 + 아래 계좌가 함께 접히고 펼쳐집니다
    closing: {
      title: '마음 전하실 곳',
      body: '마음 전해주시는 분들께 진심으로 감사드립니다.\n축복해 주신 만큼 서로 아끼며 잘 살겠습니다.',
    },

    // 계좌: 그룹·계좌를 추가/삭제하면 그대로 반영 (번호를 바꾸면 en 쪽도 같이 바꾸세요)
    accounts: [
      { title: '신랑측', list: [{ name: '황현', bank: '국민은행', number: '60640204108913' }] },
      { title: '신부측', list: [{ name: '최혜진', bank: '하나은행', number: '288 890529 97507' }] },
    ],

    // 공유하기 버튼
    share: { title: '황현 ♥ 최혜진 결혼합니다', text: '2027년 3월 1일 오전 11시 30분, 메종 디탈리' },

    // 버튼·알림 문구. lang = 언어 전환 버튼에 보이는 글자
    ui: { address: '주소', lang: 'EN', copy: '복사', copied: '복사되었습니다', linkCopied: '링크가 복사되었습니다', copyFailed: '복사에 실패했습니다', share: '공유하기' },
  },

  en: {
    groom: 'Hyeon Hwang',
    bride: 'Haejin Choi',
    venue: {
      name: 'Maison Ditalie',
      address: '39 Seolgae-ro, Sujeong-gu,\nSeongnam-si, Gyeonggi-do',
    },
    greeting: {
      body: 'Through every season together,\nwe will become each other’s four seasons.',
    },
    directions: {
      title: 'Directions',
      items: [
        { title: 'Shuttle Bus', body: 'From 1 hour before the ceremony, every 10–15 minutes\nin front of Suseo Station Exit 6.\nAfter 12 PM, return shuttles depart from the venue.' },
        { title: 'By Bus', body: 'Get off at “성남 농협 영종 종합 지원센터” stop, 5-minute walk\n9800, 9400, 9408' },
        { title: 'Parking', body: 'Parking is available at the venue.\nPlease follow the parking staff from the entrance.' },
      ],
    },
    closing: {
      title: 'Gift Accounts',
      body: 'Thank you sincerely for sending your love.\nAs you have blessed us, we will cherish each other.',
    },
    accounts: [
      { title: 'Groom', list: [{ name: 'Hyeon Hwang', bank: 'KB Kookmin Bank', number: '60640204108913' }] },
      { title: 'Bride', list: [{ name: 'Haejin Choi', bank: 'Hana Bank', number: '288 890529 97507' }] },
    ],
    share: { title: 'Hyeon Hwang ♥ Haejin Choi are getting married', text: 'March 1, 2027, 11:30 AM at Maison Ditalie' },
    ui: { address: 'Address', lang: 'KO', copy: 'Copy', copied: 'Copied', linkCopied: 'Link copied', copyFailed: 'Copy failed', share: 'Share' },
  },
};
