/* ============================================================
   ★★★ 여기부터 수정 영역 ★★★
   네모 번호: 1번 ~ 30번 (위치는 새로고침할 때마다 무작위로 바뀌어요)
   ============================================================ */

// 0) 네모 크기와 네모끼리 최소 간격 (단위 px)
const SQUARE_SIZE = 10;   // 정사각형 한 변 길이
const SQUARE_GAP = 20;    // 네모끼리 떨어진 최소 거리
const PAGE_MARGIN = 100;   // 화면 가장자리 여백 (네모가 이 안쪽에만 놓임)

// 1) 컬러 팔레트 (0번 ~ 1번)
const COLORS = [
  '#E1E1E3', // 0번: 연회색
  '#000000', // 1번: 검정
];

// 2) 각 네모에 어떤 색을 쓸지 (위 팔레트 번호 0~1로 적기, 1번 네모부터 순서대로)
const LAYOUT = [
  0, 0, 0, 0, 0, 0, 0, 0,   // 1 ~ 8번 (회색)
  0, 0, 0, 0, 0, 0, 0, 0,   // 9 ~ 16번 (회색)
  1, 1, 1, 1, 1, 1, 1, 1,   // 17 ~ 24번 (검정)
  1, 1, 1, 1, 1, 1, 1, 1,   // 25 ~ 32번 (검정)
];

// 3) 호버했을 때 팝업에 뜨는 텍스트 (칸 번호 순서대로)
const HOVER_TEXTS = [
  '1',  '2',  '3',  '4',  '5',  '6',  '7',  '8',
  '9',  '10', '11', '12', '13', '14', '15', '16',   // 1 ~ 16번
  '1',  '2',  '3',  '4',  '5',  '6',  '7',  '8',
  '9',  '10', '11', '12', '13', '14', '15', '16',   // 17 ~ 32번
];

// 6) 사이드바
const SPACING_FULL_WIDTH = 300;  // 사이드바(또는 겹친 부분)가 이 너비가 되면 자간이 SPACING_END에 도달 → 그 뒤로는 자간 그대로, 너비만 넓어짐
const LEFT_GROUP_END = 16;  // 1번 ~ 이 번호까지 끌면 왼쪽, 그 다음 번호부터 끌면 오른쪽

const SPACING_START = -0.3;      // 사이드바가 막 열릴 때 자간 (em, 좁음)
const SPACING_END = 0;           // 사이드바가 최대 너비일 때 자간 (em) ← info 문구와 같은 기본 자간

// 7) 각 네모로 연 사이드바에 나오는 텍스트 (네모 번호 순서대로)
const SIDEBAR_TEXTS = [
  '저는 이것(파우치)을 뽑았는데요. 제가 스트라이프도 좋아하고 이것(파우치)과 비슷한 게 하나 있어요. 그래서 용도가 비슷해서 쓰면 좋겠다 라는 생각이 들어요. 색깔도 예쁘고 해서 이거를 골랐습니다. 그리고 이것을 제가 사용해야 된다면 제가 이 주머니에 노트북 관련된 모든 것을 넣어 다니는데요. 이게 선이랑 마우스랑 막 이렇게 다 있다 보니까 조금 헷갈려서 선이 있는 것 따로, 외장 하드랑 마우스 따로 이렇게 들고 다니고 싶습니다. 제가 이걸 열어봐도 되는지 모르겠는데 원래 주인 분은 이걸 파우치로 쓰시더라고요. 이런 주머니류의 가방이 많은 용량을 넣고 다니기에 좋은 것 같아요. 아마 그런 이유에서 구매하시지 않았을까 생각했습니다.', // 1번
  '그리고 제가 선택한 사물은 귀여운 강아지 모형인데요. 우선 이 비율을 보고 선택을 했어요. 너무 짧뚱하고 귀여워서 무조건 채가야겠다고 생각해서 데리고 왔고. 제가 이 아이를 어딘가에 사용을 하게 된다면 저희 집에 장이 있어요. 책장같은. 약간 구리구리한 브라운 색깔의 장이 있는데 그 위에 얹어놓으면 딱일 것 같다는 생각이 들었습니다. 그리고 이 아이의 특별한 점을 제가 파악했는데 끈을 목에 걸어주셔서 지금은 못 열지만 이게 갈라지더라고요. 갈랐을 때 눈을 바꿀 수 있어요. 그래서 엄청나게 귀여운 포인트라고 생각했습니다. 사실 이걸 보자마자 해피밀에 들어있을 법한 되게 작은 소품이라고 생각을 했는데요. 아마 소품샵 이런 곳에서 구매를 하시게 된 게 아닐까 합니다.', // 2번
  '일단 이 색이 마음에 들었고 또 특이한게 이게 홍차 향이라고 되어 있어서 머리에서 홍차 향이 나면 어떨까 하는 생각이 들고. 이걸 가지신 분이 나가기 직전에 이걸 딱 머리에 뿌리고 향을 느끼면서 좀 기분 좋게 나가시지 않을까 그런 생각이 듭니다.', // 3번
  '그리고 저는 이 안경을 고르게 됐는데. 뭔가 이 모든 소품들 중에서 제일 중요하다고 느껴진 소품이어서. 안경을 안 쓰면 잘 안 보이잖아요. 그러면 약간 감각 중에 하나인데. 그리고 이제 사람이 살면서 봐야 된다. 뭔가 이 부분이 제일 눈에 갔고 그리고 여기 은색 디테일이 너무 귀여워서 고르게 됐습니다. 그래서 오늘부터 제 거라면. 그래서 뭔가 이제 눈이 안 좋을 때 집에서 쓰거나 나갈 때 디테일로 쓰지 않을까 싶습니다. 그래서 이 주인은 눈이 안 보이는…', // 4번
  '할인 문구 앞에서 마음이 흔들린다. 필요하지 않았던 물건도 반값이 되면 갑자기 필요해 보인다. 결제 버튼을 누르고 나서야 묻는다. 나는 이걸 원했던 걸까, 아니면 놓치지 않았다는 기분을 원했던 걸까. 손해 보지 않으려는 마음이 가장 많은 것을 사게 만든다.', // 5번
  '중고 거래 앱에 오래 쓴 가방을 올렸다. 사진을 찍으며 흠집 하나하나를 들여다보니 그 가방과 함께 다닌 길들이 떠올랐다. 낯선 사람이 그것을 가져가면 내 시간의 일부도 같이 건너가는 걸까. 물건은 주인을 바꾸며 또 다른 이야기를 이어 쓰기 시작한다.', // 6번
  '브랜드 로고는 작지만 목소리는 크다. 같은 모양의 티셔츠라도 가슴에 찍힌 이름 하나로 전혀 다른 사람이 된다. 우리는 옷을 입는 것이 아니라 어떤 무리의 언어를 입는다. 그 언어를 고르는 순간, 나는 누구와 가까워지고 누구와 멀어지기로 한 걸까.', // 7번
  '엄마가 쓰던 화장품 냄새를 기억한다. 같은 제품을 사서 뚜껑을 열면 어린 시절의 부엌이 잠깐 돌아온다. 소비는 때로 새것을 얻는 일이 아니라 잃어버린 것을 잠시 빌려 오는 일이다. 향기 하나에 담긴 시간은 어떤 영수증에도 적혀 있지 않다.', // 8번
  '한정판이라는 말은 마법처럼 작동한다. 줄을 서고 알림을 맞추고 새로고침을 반복한다. 손에 넣은 뒤에야 깨닫는다. 내가 원한 것은 물건 자체보다 그것을 가진 몇 안 되는 사람 중 하나라는 사실이었다는 것을. 희소함은 나를 특별하게 느끼게 하는 가장 빠른 길이다.', // 9번
  '장을 보며 고른 채소 몇 가지가 일주일의 식탁을 정한다. 무엇을 먹을지는 어떻게 살지와 닮아 있다. 서두르는 주에는 간편식이, 여유로운 주에는 손이 많이 가는 재료가 바구니에 담긴다. 영수증을 보면 내 한 주가 얼마나 바빴는지 고스란히 드러난다.', // 10번
  '선물을 고르는 일은 상대를 상상하는 일이다. 그 사람이 좋아할 색, 자주 가는 곳, 요즘 고민하는 것들을 떠올린다. 결국 선물에는 받는 사람의 모습과 함께 그 사람을 바라보는 나의 시선이 담긴다. 포장을 여는 순간 두 사람의 마음이 조용히 겹쳐진다.', // 11번
  '휴대폰 속 장바구니에는 사지 못한 물건들이 쌓여 있다. 언젠가 살 것들, 어쩌면 영영 사지 않을 것들. 그 목록은 이루지 못한 작은 바람들의 기록 같다. 가끔 장바구니를 비우며 생각한다. 원하는 마음을 정리하는 일도 하나의 선택이고, 하나의 소비라고.', // 12번
  '오랫동안 아껴 둔 그릇을 처음 꺼냈다. 특별한 날을 위해 남겨 두었는데 그런 날은 좀처럼 오지 않았다. 평범한 저녁에 그 그릇에 밥을 담으니 식탁이 조금 달라 보였다. 물건을 아끼는 마음과 지금을 아끼는 마음 사이에서 나는 오늘 후자를 택하기로 했다.', // 13번
  '구독 서비스 목록을 정리하다 놀랐다. 매달 조금씩 빠져나가던 금액이 모이니 꽤 컸다. 쓰지 않는데도 해지하지 못한 이유는 언젠가 쓸지도 모른다는 마음 때문이었다. 우리는 물건뿐 아니라 가능성도 소비한다. 그리고 그 가능성은 생각보다 비싸다.', // 14번
  '동네 문구점이 문을 닫는다는 소식을 들었다. 어릴 적 용돈을 쥐고 들어가던 그곳은 나의 첫 번째 상점이었다. 무엇을 살지 고민하던 시간이 나에게 고르는 법을 가르쳐 주었다. 사라지는 가게와 함께 그때의 나를 기억해 줄 장소도 하나 사라진다.', // 15번
  '작업 노트를 펼치면 지난 몇 주의 내가 고스란히 남아 있다. 지운 선과 다시 그은 선, 귀퉁이에 적어 둔 짧은 메모들. 이 노트는 무언가를 사서 생긴 물건이 아니라 매일 조금씩 채워서 만들어진 물건이다. 가장 오래 곁에 둘 물건은 어쩌면 내가 직접 쓴 것일지도 모른다.', // 16번 (새로 추가)
  '같은 운동화를 신은 사람과 지하철에서 마주쳤다. 서로의 발을 보고 잠깐 웃었다. 모르는 사이인데도 묘한 친밀감이 생겼다. 비슷한 것을 고른다는 것은 비슷한 무언가를 좋아한다는 뜻일까. 물건은 말 한마디 없이 낯선 두 사람 사이에 작은 다리를 놓는다.', // 16번
  '쇼윈도에 비친 내 모습과 마네킹이 겹쳐 보였다. 저 옷을 입으면 저렇게 될 수 있을 것 같은 기분. 광고는 물건이 아니라 되고 싶은 나를 판다. 계산대 앞에서 지갑을 여는 순간 우리는 사실 아직 오지 않은 미래의 나에게 돈을 지불하고 있는지도 모른다.', // 17번
  '친환경 제품을 고르며 조금 안심한다. 그런데 그 안심도 결국 하나의 상품이 아닐까. 착한 소비라는 이름표가 붙은 물건을 사며 나는 괜찮은 사람이라는 감각을 함께 산다. 무엇을 사느냐만큼 얼마나 덜 사느냐도 나를 말해 준다는 사실을 가끔 잊는다.', // 18번
  '여행지에서 산 기념품은 집에 오면 낯설어진다. 그곳의 햇빛과 공기 속에서는 빛나던 물건이 방 한구석에서는 조용해진다. 그래도 버리지 못하는 이유는 그것이 물건이 아니라 그날의 기분을 붙잡아 둔 작은 핀이기 때문이다. 기억은 종종 사물의 모양을 하고 있다.', // 19번
  '새 노트를 사면 첫 장을 쓰기가 어렵다. 완벽하게 시작하고 싶은 마음이 손을 멈추게 한다. 결국 몇 권의 노트는 깨끗한 채로 남는다. 우리가 산 것은 노트가 아니라 새로 시작할 수 있다는 약속이었을지도 모른다. 그리고 그 약속은 펼치는 순간에만 완성된다.', // 20번
  '리뷰를 수십 개 읽고 나서야 겨우 하나를 고른다. 다른 사람들의 경험이 내 선택의 지도가 된다. 그런데 모두가 같은 지도를 보면 모두가 같은 곳에 도착한다. 별점 다섯 개 사이에서 나만의 취향은 어디쯤 숨어 있을까. 실패할 자유도 취향을 만드는 재료다.', // 21번
  '오래된 카메라를 고쳐 쓰기로 했다. 새것을 사는 편이 빠르고 쌌지만 손에 익은 무게를 놓기 싫었다. 수리점 아저씨는 이런 손님이 요즘 드물다며 웃었다. 고쳐 쓴다는 것은 물건과의 관계를 조금 더 이어 가겠다는 다짐이다. 그 다짐이 나를 닮아 간다.', // 22번
  '월급날이 되면 작은 보상을 하나 산다. 한 달을 버틴 나에게 주는 선물이라고 이름 붙인다. 그런데 그 보상이 없으면 한 달을 견딜 수 있을지 문득 궁금해진다. 소비가 위로가 되는 순간, 나는 무엇으로부터 위로받고 싶었던 걸까. 그 질문은 쉽게 닫히지 않는다.', // 23번
  '편의점 앞 진열대에는 계절이 먼저 온다. 봄에는 벚꽃 포장, 여름에는 시원한 색, 겨울에는 따뜻한 음료. 우리는 달력보다 상품을 보고 계절을 느낀다. 시간마저 판매되는 세상에서 나만의 계절을 갖는다는 것은 어떤 의미일까. 바람 냄새로 계절을 알던 때가 그립다.', // 24번
  '옷장 앞에서 입을 옷이 없다고 말한다. 옷장은 가득 차 있는데도. 없는 것은 옷이 아니라 오늘의 나에게 맞는 이름일지 모른다. 매일 아침 옷을 고르는 일은 오늘 어떤 사람으로 하루를 시작할지 정하는 일이다. 거울 앞의 몇 분이 하루의 첫 문장을 쓴다.', // 25번
  '아이돌 굿즈를 모으는 친구의 방은 작은 전시장 같다. 누군가는 쓸모없다고 말하지만 친구에게 그것은 좋아하는 마음을 눈에 보이게 만드는 방법이다. 소비는 때로 사랑을 증명하는 언어가 된다. 그 언어는 서툴러도 진심이 담겨 있다면 충분히 아름답다.', // 26번
  '무인 계산대에서 혼자 물건을 찍는다. 아무와도 말하지 않고 장보기가 끝난다. 편리함은 늘었지만 \'봉투 필요하세요\' 같은 짧은 대화도 함께 사라졌다. 우리는 시간을 아끼며 무엇을 잃고 있을까. 계산대 너머의 얼굴이 그리워지는 날이 가끔 찾아온다.', // 27번
  '빈티지 가게에서 누군가의 이름이 새겨진 컵을 발견했다. 모르는 사람의 이름이 적힌 물건을 사는 일은 조금 이상하다. 그래도 그 컵을 들고 있으면 낯선 사람의 하루가 잠깐 내 손에 머무는 것 같다. 물건은 주인이 떠난 뒤에도 그 사람의 흔적을 오래 간직한다.', // 28번
  '미니멀리즘 영상을 보고 물건을 버렸다. 비워진 방이 처음엔 시원했다. 그런데 며칠 뒤 버린 물건과 똑같은 것을 다시 샀다. 비우는 것도 채우는 것도 결국 나를 찾는 과정이다. 정답은 방의 크기가 아니라 그 안에서 내가 얼마나 편안한가에 달려 있다.', // 29번
  '마지막으로 산 물건이 무엇이었는지 떠올려 본다. 생각보다 쉽게 기억나지 않는다. 그렇게 많은 것을 사면서도 정작 기억에 남는 것은 몇 개 되지 않는다. 우리를 만드는 것은 산 물건의 개수가 아니라 그중 오래 곁에 둔 몇 가지의 이야기인지도 모른다.', // 30번
  '빈 페이지를 넘기다 작은 낙서 하나를 발견했다. 언제 그렸는지 기억나지 않는 선이 오늘의 나에게 말을 건다. 물건은 산 순간이 아니라 쓰는 동안 완성된다. 노트의 마지막 장이 채워질 때쯤이면 나는 또 어떤 사람이 되어 있을까. 그 질문이 다음 장을 넘기게 한다.', // 32번 (새로 추가)
];

// 8) 짝꿍 사이드바가 겹친 부분에 나오는 텍스트 (1-16, 2-17 … 15-30 짝 순서대로)
const OVERLAP_TEXTS = [
  '두 개의 서랍이 동시에 열리자 서로 다른 시간이 한 책상 위에서 만났다. 내가 고른 것과 네가 고른 것이 나란히 놓이니 비로소 우리가 무엇을 함께 원했는지 보이기 시작했다. 겹친 자리에서만 읽히는 문장이 있다.', // 1-16
  '같은 커피를 사는 두 사람이 같은 시간에 같은 가게 문을 열었다. 반복은 각자의 이름표였지만 겹치는 순간 하나의 풍경이 되었다. 습관과 습관이 만나는 자리에서 낯선 사람은 조금 덜 낯설어진다.', // 2-17
  '기다림과 기다림이 포개지면 설렘은 두 배가 될까, 아니면 서로를 지워 버릴까. 상자를 여는 손이 둘이 되는 순간 물건은 더 이상 혼자의 것이 아니다. 우리는 함께 같은 몇 초를 산다.', // 3-18
  '두 사람의 방이 한 장의 사진 안에서 겹쳐졌다. 책장과 포스터와 조명이 뒤섞이며 누구의 것인지 구분되지 않는 새로운 방이 생겼다. 물건들이 대신 쓰던 문장이 이제 하나의 문단이 된다.', // 4-19
  '놓치지 않으려는 마음과 덜 가지려는 마음이 같은 장바구니 앞에서 만났다. 서로 다른 이유로 같은 물건을 바라보는 두 사람. 겹친 자리에서야 우리는 무엇이 정말 필요한지 조용히 묻게 된다.', // 5-20
  '건너간 가방과 새로 산 운동화가 같은 길 위에서 마주쳤다. 주인을 바꾼 물건과 주인을 찾은 물건이 나란히 걷는다. 이야기는 끊기지 않고 서로의 문장을 빌려 이어진다.', // 6-21
  '서로 다른 로고를 입은 두 사람이 같은 자리에 섰다. 각자의 무리를 말하던 언어가 겹치자 뜻을 알 수 없는 새로운 말이 생겨났다. 가까워짐과 멀어짐의 경계는 생각보다 얇다.', // 7-22
  '기억 속의 향기와 지금 사는 물건이 겹쳐진다. 빌려 온 과거와 새로 산 현재가 한 공간에 머문다. 시간은 영수증 대신 겹친 냄새로 남아 오래도록 방 안을 맴돈다.', // 8-23
  '희소함을 쫓는 마음과 평범함을 아끼는 마음이 만났다. 특별해지고 싶은 나와 그냥 나이고 싶은 내가 같은 줄에 서 있다. 겹친 자리에서 특별함은 조금 다른 얼굴을 하고 있다.', // 9-24
  '한 주의 식탁과 오랫동안 아껴 둔 그릇이 만났다. 바쁜 날의 간편식이 특별한 그릇에 담기자 평범한 저녁이 조금 달라졌다. 겹친 자리에서 일상은 작은 의식이 된다.', // 10-25
  '주는 마음과 받는 마음이 포장지 한 장을 사이에 두고 겹친다. 상대를 상상하는 일과 상상된 내가 만나는 일. 선물은 두 시선이 포개지는 가장 작은 장소다.', // 11-26
  '사지 못한 목록과 이미 산 목록이 겹쳐 보였다. 원하던 것과 가진 것 사이의 거리가 생각보다 가까웠다. 비워 낸 장바구니 자리에 새로운 질문 하나가 놓인다.', // 12-27
  '아끼던 그릇과 쓰지 않던 구독이 같은 날 정리되었다. 남겨 둔 가능성과 꺼내 쓴 지금이 한 화면에 겹친다. 무엇을 아낄지 고르는 일은 결국 어떤 시간을 살지 고르는 일이다.', // 13-28
  '사라지는 문구점과 고쳐 쓰는 카메라가 겹쳐졌다. 잃어버리는 장소와 붙잡는 물건. 두 이야기는 모두 오래된 것을 곁에 두려는 마음에서 시작되어 같은 문장으로 끝난다.', // 14-29
  '처음 고른 물건과 마지막으로 산 물건이 나란히 놓였다. 그 사이의 수많은 선택들이 겹쳐져 지금의 나를 만들었다. 겹친 자리에서야 비로소 나라는 문장이 완성된다.', // 15-30
  '한 권의 노트 위에 두 개의 시간이 겹쳐졌다. 어제 쓴 문장과 오늘 덧붙인 문장이 같은 페이지 안에서 만난다. 겹친 자리에서 나는 나와 가장 오래 대화하고 있었다는 것을 알게 된다.', // 16-32 (새로 추가)
];

// 9) 사이드바 텍스트 위에 나오는 물건 이름 (1~16번 순서, 17~32번은 짝꿍과 같은 이름)
const OBJECT_NAMES = [
  '그린스트라이프 파우치',            // 1번, 17번
  '맥도날드 해피밀 강아지',           // 2번, 18번
  '롱테이크 헤어오일',               // 3번, 19번
  '안경',                          // 4번, 20번
  '노란색 가방',                    // 5번, 21번
  '루이비통 이마지나시옹 향수',        // 6번, 22번
  '검정색 지갑',                    // 7번, 23번
  'Puking Rainbows Past and Future', // 8번, 24번
  '영화카드대전집',                  // 9번, 25번
  '라네즈 거미 베어 립밤',            // 10번, 26번
  '파워퍼프걸 키링',                 // 11번, 27번
  '프라이탁 파우치',                 // 12번, 28번
  '빈티지 해골 목걸이',              // 13번, 29번
  '쿠사마 야요이 키링',              // 14번, 30번
  'ALL-IN Magazine Nº9',            // 15번, 31번
  '작업 노트',                      // 16번, 32번
];

/* ============================================================
   ★★★ 수정 영역 끝 — 아래는 동작 코드라 건드리지 않아도 돼요 ★★★
   ============================================================ */

const grid = document.getElementById('grid');
const popup = document.getElementById('popup');

// --- 네모 30개 만들기 ---
const cells = LAYOUT.map((colorIndex, i) => {
  const cell = document.createElement('div');
  cell.className = 'cell';
  cell.dataset.index = i;
  cell.style.width = SQUARE_SIZE + 'px';
  cell.style.height = SQUARE_SIZE + 'px';
  cell.style.animationDelay = (i * 80) + 'ms';   // 80ms 간격으로 1번부터 차례대로 나타남
  const text = document.createElement('span');
  text.className = 'cell-text';
  cell.appendChild(text);
  setCellColor(cell, COLORS[colorIndex]);
  grid.appendChild(cell);
  return cell;
});

// --- 네모들을 흰 배경 위에 무작위로 흩어 놓기 (서로 겹치지 않게) ---
function scatterCells() {
  const W = grid.clientWidth - SQUARE_SIZE - PAGE_MARGIN * 2;
  const H = grid.clientHeight - SQUARE_SIZE - PAGE_MARGIN * 2;
  const placed = [];
  cells.forEach(cell => {
    let x, y, tries = 0;
    do {
      x = Math.random() * W;
      y = Math.random() * H;
      tries++;
    } while (
      tries < 1000 &&
      placed.some(p => Math.abs(p.x - x) < SQUARE_SIZE + SQUARE_GAP &&
                       Math.abs(p.y - y) < SQUARE_SIZE + SQUARE_GAP)
    );
    placed.push({ x, y });
    // 창 크기가 바뀌어도 화면 안에 머물도록 비율로 저장
        const inner = SQUARE_SIZE + PAGE_MARGIN * 2;
    cell.style.left = `calc(${PAGE_MARGIN}px + (100% - ${inner}px) * ${x / W})`;
    cell.style.top = `calc(${PAGE_MARGIN}px + (100% - ${inner}px) * ${y / H})`;
  });
}
scatterCells();

// --- 색 관련 도우미 ---
function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex(rgb) {
  return '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('');
}
// 두 색을 셀로판지처럼 겹친 색 (곱하기 혼합)
function overlapColors(a, b) {
  const A = hexToRgb(a), B = hexToRgb(b);
  return rgbToHex(A.map((v, i) => Math.round((v * B[i]) / 255)));
}
// 칸 색을 바꾸고, 배경이 어두우면 글자를 흰색으로
function setCellColor(cell, hex) {
  cell.dataset.color = hex;
  cell.style.backgroundColor = hex;
  const [r, g, b] = hexToRgb(hex);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  cell.querySelector('.cell-text').style.color = brightness < 120 ? '#fff' : '#222';
}

// --- 호버 팝업 ---
let dragging = null;

let hoveredCell = null;   // 지금 호버 중인 정사각형
function setHovered(cell) {
  if (hoveredCell) hoveredCell.classList.remove('hovered');
  hoveredCell = cell;
  if (cell) cell.classList.add('hovered');
}

grid.addEventListener('pointermove', e => {
  if (dragging) return;
    // 왼쪽·오른쪽 사이드바가 둘 다 열려 있으면 → 팝업 안 띄움
  const openSides = new Set([...panels.values()].map(p => p.side));
  if (openSides.size === 2) { popup.style.display = 'none'; setHovered(null); return; }
  const cell = e.target.closest('.cell');
  if (!cell) { popup.style.display = 'none'; setHovered(null); return; }
    // 사이드바를 열어 둔 정사각형이면 → 팝업 안 띄움
  if (cell.classList.contains('opened')) { popup.style.display = 'none'; setHovered(null); return; }
  popup.textContent = HOVER_TEXTS[cell.dataset.index];
  // 1~15번(회색) → 파란 팝업 / 16~30번(파랑) → 회색 팝업
  const isGray = Number(cell.dataset.index) + 1 <= LEFT_GROUP_END;
  popup.className = isGray ? 'from-gray' : 'from-blue';
  popup.style.display = 'flex';
  setHovered(cell);   // 호버 중인 정사각형을 팝업 위로
  placePopup(e.clientX, e.clientY);
});
grid.addEventListener('pointerleave', () => { popup.style.display = 'none'; setHovered(null); });

function placePopup(x, y) {
  // 팝업 한가운데가 커서에 오도록
  popup.style.left = x + 'px';   // 팝업 왼쪽 위 꼭짓점 = 커서 위치
  popup.style.top = y + 'px';
}

// --- 사이드바 ---
const sidebarBox = {
  left: document.getElementById('sidebar-left'),
  right: document.getElementById('sidebar-right'),
};
const panels = new Map();   // 네모 → 그 네모가 연 사이드바

// 짝꿍 네모 번호 (1↔16, 2↔17 … 15↔30) — 코드 안에서는 번호를 0부터 셈
function partnerOf(index) {
  return index < LEFT_GROUP_END ? index + LEFT_GROUP_END : index - LEFT_GROUP_END;
}
// 번호로 그 네모가 연 사이드바 찾기 (없으면 null)
function findPanel(index) {
  for (const p of panels.values()) if (p.index === index) return p;
  return null;
}
// 너비에 따른 자간: 0일 때 SPACING_START → SPACING_FULL_WIDTH부터는 SPACING_END로 고정
function spacingFor(w) {
  const ratio = Math.min(1, w / SPACING_FULL_WIDTH);
  return (SPACING_START + (SPACING_END - SPACING_START) * ratio) + 'em';
}

// 네모 하나에 대한 사이드바를 새로 만들어서 맨 위에 겹치기
function openPanel(cell, side) {
  const el = document.createElement('div');
  el.className = 'sidebar-panel';
  const text = document.createElement('div');
  text.className = 'sidebar-text';
  // 텍스트 맨 위에 물건 이름 (짝꿍끼리 같은 이름)
  const title = document.createElement('div');
  title.className = 'sidebar-title';
  title.textContent = OBJECT_NAMES[Number(cell.dataset.index) % LEFT_GROUP_END];
  text.appendChild(title);
  // 그 아래에 원래 사이드바 텍스트
  text.appendChild(document.createTextNode(SIDEBAR_TEXTS[cell.dataset.index]));
  el.appendChild(text);
  sidebarBox[side].appendChild(el);   // 나중에 연 사이드바가 위에 겹쳐짐
  const panel = { el, text, side, index: Number(cell.dataset.index), width: 0 };
  panels.set(cell, panel);
  return panel;
}

// 사이드바 한 장의 너비 바꾸기 + 자간 + 화면 좁히기 + 겹친 부분 갱신
function setPanelWidth(panel, w) {
  // 짝꿍이 아닌 반대쪽 사이드바는 침범할 수 없음
  let blocked = 0;
  panels.forEach(p => {
    if (p.side !== panel.side && p.index !== partnerOf(panel.index)) blocked = Math.max(blocked, p.width);
  });
  panel.width = Math.max(0, Math.min(window.innerWidth - blocked, w));
  panel.el.style.width = panel.width + 'px';
  panel.text.style.letterSpacing = spacingFor(panel.width);
  // 네모 영역은 그쪽에서 가장 넓은 사이드바만큼 좁아짐
  let widest = 0;
  panels.forEach(p => { if (p.side === panel.side) widest = Math.max(widest, p.width); });
  document.body.style.setProperty(panel.side === 'left' ? '--left-w' : '--right-w', widest + 'px');
  updateOverlaps();
}

// --- 짝꿍 사이드바가 겹친 부분 ---
const overlaps = {};   // 짝 번호 → 겹친 부분
function updateOverlaps() {
  for (let i = 0; i < LEFT_GROUP_END; i++) {
    const L = findPanel(i);
    const R = findPanel(partnerOf(i));
    // 겹친 너비 = 왼쪽 너비 + 오른쪽 너비 - 화면 너비
    const w = (L && R) ? Math.max(0, L.width + R.width - window.innerWidth) : 0;
    let o = overlaps[i];
    if (w === 0) {
      if (o) { o.el.remove(); delete overlaps[i]; }
      continue;
    }
    if (!o) {
      const el = document.createElement('div');
      el.className = 'overlap';
      const text = document.createElement('div');
      text.className = 'sidebar-text';
      text.textContent = OVERLAP_TEXTS[i];
      el.appendChild(text);
      document.body.appendChild(el);
      o = overlaps[i] = { el, text };
    }
    o.el.style.left = (window.innerWidth - R.width) + 'px';
    o.el.style.width = w + 'px';
    o.text.style.letterSpacing = spacingFor(w);
  }
}

// --- 클릭해서 사이드바 닫기 ---
const CLICK_TOLERANCE = 3;   // 이 거리(px) 이하로 움직이면 '클릭'으로 봄
function closePanel(cell, panel) {
  setPanelWidth(panel, 0);   // 너비 0 → 네모 영역과 겹친 부분 다시 계산
  panel.el.remove();
  panels.delete(cell);
  cell.classList.remove('opened');
  setCellColor(cell, cell.dataset.originalColor);   // 검정 → 원래 색
  cell.style.border = '';   // 선택 라인 없애기
}

// --- 드래그 & 드롭 ---
function setBox(el, left, top, width, height) {
  el.style.left = left + 'px';
  el.style.top = top + 'px';
  el.style.width = width + 'px';
  el.style.height = height + 'px';
}

grid.addEventListener('pointerdown', e => {
  const cell = e.target.closest('.cell');
  if (!cell) return;
  e.preventDefault();
  const rect = cell.getBoundingClientRect();
  const ghost = document.createElement('div');
  ghost.className = 'ghost';
  ghost.style.backgroundColor = cell.dataset.color;
  setBox(ghost, rect.left, rect.top, rect.width, rect.height);
  document.body.appendChild(ghost);

  dragging = {
    source: cell,
    ghost,
    offsetX: e.clientX - rect.left,
    offsetY: e.clientY - rect.top,
    w: rect.width,
    h: rect.height,
    target: null,
  };
    // 사이드바: 1~15번이면 왼쪽, 16~30번이면 오른쪽
  dragging.side = Number(cell.dataset.index) + 1 <= LEFT_GROUP_END ? 'left' : 'right';
  dragging.startX = e.clientX;
  dragging.startY = e.clientY;
  // 이 네모가 이미 사이드바를 열어 둔 상태면 → 그 사이드바를 이어서 늘림, 아니면 → 새로 열기
  dragging.panel = panels.get(cell) || null;
  dragging.startWidth = dragging.panel ? dragging.panel.width : 0;
  dragging.moved = false;   // 실제로 끌었는지 (false면 클릭)
  
  popup.style.display = 'none';
  document.body.classList.add('dragging');
});

window.addEventListener('pointermove', e => {
  if (!dragging) return;
  const d = dragging;
    // 드래그한 거리만큼 사이드바 늘리기 (최대 SIDEBAR_MAX)
  const dist = Math.hypot(e.clientX - d.startX, e.clientY - d.startY);
  if (dist > CLICK_TOLERANCE) d.moved = true;
  if (d.moved) {
    if (!d.panel) {
      // 같은 쪽에 이미 열린 사이드바가 있으면 → 먼저 닫기 (한쪽에 하나씩만)
      panels.forEach((p, c) => { if (p.side === d.side) closePanel(c, p); });
      // 드래그가 시작되는 순간: 새 사이드바를 맨 위에 만들고, 원래 색을 기억한 뒤 검정으로 표시
      d.panel = openPanel(d.source, d.side);
      d.source.dataset.originalColor = d.source.dataset.color;
      // 선택된 정사각형 표시
      if (d.side === 'left') {
        // 회색 정사각형(1~15번) → 검정 채움 + 회색 라인
        setCellColor(d.source, '#000000');
        d.source.style.border = '2px solid #E1E1E3';
      } else {
        // 검정 정사각형(16~30번) → 회색 채움 + 검정 라인
        setCellColor(d.source, '#E1E1E3');
        d.source.style.border = '2px solid #000000';
      }
      d.source.classList.add('opened');
    }
    // 어느 방향이든 끈 거리만큼 계속 늘어남
    setPanelWidth(d.panel, d.startWidth + dist);
  }

  // 끄는 정사각형은 항상 커서를 따라다님
  setBox(d.ghost, e.clientX - d.offsetX, e.clientY - d.offsetY, d.w, d.h);

});

window.addEventListener('pointerup', () => {
  if (!dragging) return;
  const { source, target, ghost, panel, moved } = dragging;
  ghost.remove();
  dragging = null;
  document.body.classList.remove('dragging');
  // 끌지 않고 클릭만 했으면 → 그 네모가 연 사이드바 닫기
  if (!moved) {
    if (panel) closePanel(source, panel);
    return;
  }

});


// --- 상단 버튼: home / how to / info ---
document.querySelectorAll('.top-box').forEach(btn => {
  btn.addEventListener('click', () => {
    const page = btn.dataset.page;
    const onMain = !document.body.classList.contains('on-howto') &&
                   !document.body.classList.contains('on-info');
    if (page === 'home') {
      if (onMain) {
        sessionStorage.setItem('skipIntro', '1');   // 다시 열릴 때 인트로 건너뛰라는 표시
        location.reload();   // 첫 화면에서 home → 전부 초기화, 정사각형 애니메이션부터
      } else {
        document.body.classList.remove('on-howto', 'on-info');   // 다른 화면에서 home → 첫 화면으로
      }
      return;
    }
    // how to / info → 그 화면으로
    document.body.classList.remove('on-howto', 'on-info');
    document.body.classList.add('on-' + page);
  });
});

// --- 인트로: 검정 interviewing을 회색 interviewing에 겹치면 시작 ---
const intro = document.getElementById('intro');
const introDrag = document.getElementById('intro-drag');
const introTarget = intro.querySelector('.intro-target');
const INTRO_SNAP = 20;   // 두 글자 중심이 이 거리(px) 안이면 '겹쳤다'고 봄
let introMove = null;

// home으로 다시 불러온 경우 → 인트로 건너뛰고 바로 기존 화면 + 정사각형 애니메이션
if (sessionStorage.getItem('skipIntro')) {
  sessionStorage.removeItem('skipIntro');
  intro.style.display = 'none';
  document.body.classList.add('started');
}

// 힌트: 이 시간 동안 가만히 있으면 검정 글자가 회색 쪽으로 살짝 움직임
const INTRO_HINT_DELAY = 4000;   // 4000 = 4초
let introHintTimer = null;
function startIntroHintTimer() {
  clearTimeout(introHintTimer);
  introHintTimer = setTimeout(() => introDrag.classList.add('hint'), INTRO_HINT_DELAY);
}
function stopIntroHint() {
  clearTimeout(introHintTimer);
  introDrag.classList.remove('hint');
}
startIntroHintTimer();

introDrag.addEventListener('pointerdown', e => {
  e.preventDefault();
  const r = introDrag.getBoundingClientRect();
  introMove = { dx: e.clientX - (r.left + r.width / 2), dy: e.clientY - (r.top + r.height / 2) };
  introDrag.classList.remove('snap');
});
window.addEventListener('pointermove', e => {
  if (!introMove) return;
  introDrag.style.left = (e.clientX - introMove.dx) + 'px';
  introDrag.style.top = (e.clientY - introMove.dy) + 'px';
});
window.addEventListener('pointerup', () => {
  if (!introMove) return;
  introMove = null;
  const a = introDrag.getBoundingClientRect();
  const b = introTarget.getBoundingClientRect();
  const dist = Math.hypot((a.left + a.width / 2) - (b.left + b.width / 2),
                          (a.top + a.height / 2) - (b.top + b.height / 2));
  if (dist < INTRO_SNAP) {
    // 겹쳤으면 → 회색 글자에 딱 붙고, 잠시 뒤 인트로가 사라지며 기존 페이지로
    introDrag.classList.add('snap');
    stopIntroHint();
    introDrag.style.left = getComputedStyle(introTarget).left;   // 회색 글자의 실제 위치로
    introDrag.style.top = getComputedStyle(introTarget).top;
    setTimeout(() => {
      intro.classList.add('hide');                // 인트로 사라짐
      document.body.classList.add('started');     // 정사각형 나타나는 애니메이션 시작
    }, 300);
  } else {
    startIntroHintTimer();   // 못 맞췄으면 → 다시 가만히 있을 때 힌트
  }
});