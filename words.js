// 단어 데이터: "단어|품사|뜻" 형식
// 품사: n 명사, v 동사, a 형용사, ad 부사, ph 구동사·표현
// T = 토익 빈출, O = 오픽 빈출(일상·말하기 표현)

const TOEIC_WORDS = `
accommodate|v|수용하다, 숙박시키다
acquire|v|얻다, 인수하다
adjacent|a|인접한
agenda|n|의제, 안건
allocate|v|할당하다
amenity|n|편의 시설
anticipate|v|예상하다
applicant|n|지원자
appointment|n|약속, 임명
appraisal|n|평가
approximately|ad|대략
attire|n|복장
audit|n|회계 감사
authorize|v|승인하다
availability|n|이용 가능성
beverage|n|음료
brochure|n|안내 책자
budget|n|예산
candidate|n|후보자
capacity|n|수용력, 용량
commence|v|시작하다
commute|v|통근하다
compensation|n|보상
competitive|a|경쟁력 있는
complimentary|a|무료의
comply|v|따르다, 준수하다
conference|n|회의
confidential|a|기밀의
consecutive|a|연속적인
consolidate|v|통합하다
contractor|n|계약자, 도급업자
coordinate|v|조정하다
courier|n|택배 회사
credential|n|자격 증명
deadline|n|마감 기한
defective|a|결함 있는
delegate|v|위임하다
designate|v|지정하다
dispatch|v|발송하다
distribute|v|배포하다
diverse|a|다양한
eligible|a|자격이 있는
enclose|v|동봉하다
endorse|v|지지하다, 보증하다
enroll|v|등록하다
estimate|n|견적
evaluate|v|평가하다
exceed|v|초과하다
expedite|v|신속히 처리하다
expenditure|n|지출
expire|v|만료되다
facilitate|v|촉진하다
feasible|a|실현 가능한
fluctuate|v|변동하다
forward|v|전달하다
fragile|a|깨지기 쉬운
headquarters|n|본사
implement|v|시행하다
inquiry|n|문의
inspection|n|점검
installment|n|할부
inventory|n|재고
invoice|n|송장, 청구서
itinerary|n|여행 일정표
liability|n|법적 책임
lucrative|a|수익성 좋은
maintenance|n|유지 보수
mandatory|a|의무적인
merchandise|n|상품
merger|n|합병
negotiate|v|협상하다
notify|v|통지하다
obligation|n|의무
obtain|v|획득하다
outstanding|a|뛰어난, 미지불의
overhead|n|간접비
patron|n|고객, 후원자
payroll|n|급여 대상자 명단
periodical|n|정기 간행물
personnel|n|직원, 인사과
postpone|v|연기하다
preliminary|a|예비의
premises|n|구내, 부지
prerequisite|n|전제 조건
proceed|v|진행하다
procurement|n|조달
productivity|n|생산성
prominent|a|저명한, 두드러진
promote|v|승진시키다, 홍보하다
proposal|n|제안서
prospective|a|장래의, 유망한
punctual|a|시간을 엄수하는
quarterly|a|분기별의
quota|n|할당량
receipt|n|영수증
recipient|n|수령인
reimburse|v|상환하다, 환급하다
relocate|v|이전하다
renovation|n|보수, 개조
renewal|n|갱신
representative|n|대표, 직원
requisition|n|요청서
reservation|n|예약
retail|n|소매
retain|v|보유하다
revenue|n|수익
revise|v|수정하다
shipment|n|배송, 수송품
souvenir|n|기념품
specification|n|사양, 명세
stationery|n|문구류
subscription|n|구독
subsidiary|n|자회사
substantial|a|상당한
supervisor|n|감독자, 상사
surplus|n|잉여, 흑자
tentative|a|잠정적인
transaction|n|거래
transfer|v|전근 가다, 이체하다
tuition|n|수업료
unanimous|a|만장일치의
upcoming|a|다가오는
utility|n|공공요금, 유용성
vacancy|n|공석, 빈방
vendor|n|판매업체
venue|n|장소
voucher|n|상품권, 쿠폰
warranty|n|품질 보증서
waive|v|면제하다
wholesale|n|도매
withdraw|v|인출하다, 철회하다
abundant|a|풍부한
accessible|a|접근 가능한
accordingly|ad|그에 따라
acknowledge|v|인정하다, 수신을 확인하다
adhere|v|고수하다, 지키다
adjust|v|조정하다
advocate|v|옹호하다
affordable|a|가격이 적당한
alternative|n|대안
annual|a|연례의
apparel|n|의류
assess|v|평가하다
assign|v|배정하다
attendee|n|참석자
benchmark|n|기준
bid|n|입찰
boost|v|늘리다, 북돋우다
browse|v|둘러보다
bulk|n|대량
cater|v|음식을 공급하다
clearance|n|정리 세일, 허가
collaborate|v|협력하다
commission|n|수수료
comprehensive|a|포괄적인
concise|a|간결한
contingency|n|비상사태
correspondence|n|서신
crucial|a|중대한
customize|v|맞춤 제작하다
deduct|v|공제하다
demonstrate|v|시연하다, 입증하다
deposit|n|보증금, 예금
discontinue|v|중단하다
discrepancy|n|불일치
durable|a|내구성 있는
efficient|a|효율적인
eliminate|v|제거하다
emerging|a|떠오르는
emphasize|v|강조하다
enhance|v|향상시키다
ensure|v|보장하다
entitle|v|자격을 주다
equivalent|a|동등한
exclusive|a|독점적인
exempt|a|면제된
expertise|n|전문 지식
extension|n|연장, 내선
fiscal|a|회계의
fulfill|v|이행하다
generate|v|창출하다
grant|n|보조금
hazardous|a|위험한
incentive|n|장려금
incur|v|(비용을) 발생시키다
initiative|n|계획, 주도권
interim|a|임시의
lease|n|임대차 계약
legitimate|a|합법적인
logistics|n|물류
malfunction|n|오작동
manufacture|v|제조하다
meticulous|a|꼼꼼한
minutes|n|회의록
modify|v|수정하다
objective|n|목표
occupancy|n|점유율, 입주
oversee|v|감독하다
outsource|v|외주를 주다
pending|a|미결의, 보류 중인
perishable|a|상하기 쉬운
pharmaceutical|a|제약의
portfolio|n|작품집, 자산 구성
precaution|n|예방 조치
prioritize|v|우선순위를 매기다
projection|n|예측, 추정
proficient|a|능숙한
prompt|a|즉각적인
property|n|부동산, 재산
qualified|a|자격을 갖춘
rebate|n|환불, 할인
recruit|v|모집하다
redeem|v|(쿠폰을) 상품으로 바꾸다
referral|n|추천, 소개
regulation|n|규정
reinforce|v|강화하다
reliable|a|믿을 만한
remittance|n|송금
resign|v|사임하다
respondent|n|응답자
restore|v|복구하다
resume|n|이력서
safeguard|v|보호하다
sanitation|n|위생
scrutinize|v|면밀히 조사하다
seasoned|a|경험 많은
solicit|v|요청하다, 간청하다
sponsor|v|후원하다
streamline|v|간소화하다
supplement|n|보충, 추가
surpass|v|능가하다
sustainable|a|지속 가능한
terminate|v|종료하다
testimonial|n|추천의 글
tenant|n|세입자
undergo|v|겪다, 받다
unprecedented|a|전례 없는
verify|v|확인하다
versatile|a|다재다능한
wage|n|임금
yield|v|산출하다, 양보하다
`;

const OPIC_WORDS = `
neighborhood|n|동네, 이웃
hang out|ph|어울려 놀다
grocery|n|식료품
errand|n|심부름, 볼일
chore|n|집안일
spacious|a|널찍한
cozy|a|아늑한
furniture|n|가구
decorate|v|장식하다
appliance|n|가전제품
workout|n|운동
hike|v|하이킹하다
scenery|n|경치
destination|n|목적지
sightseeing|n|관광
memorable|a|기억에 남는
unforgettable|a|잊을 수 없는
luggage|n|짐, 수하물
binge-watch|v|몰아서 보다
genre|n|장르
plot|n|줄거리
playlist|n|재생 목록
instrument|n|악기
leisure|n|여가
relieve|v|(스트레스를) 풀다
recharge|v|재충전하다
routine|n|일과, 일상
habit|n|습관
recipe|n|조리법
ingredient|n|재료
leftover|n|남은 음식
takeout|n|포장 음식
appetite|n|식욕
nutritious|a|영양가 있는
crowded|a|붐비는
convenient|a|편리한
inconvenient|a|불편한
public transportation|n|대중교통
traffic jam|n|교통 체증
rush hour|n|출퇴근 시간
landmark|n|랜드마크, 명소
atmosphere|n|분위기
vibrant|a|활기찬
peaceful|a|평화로운
rent|n|집세
purchase|v|구매하다
bargain|n|싼 물건, 흥정
refund|n|환불
exchange|v|교환하다
gadget|n|기기, 도구
break down|ph|고장 나다
repair|v|수리하다
technician|n|기술자
frustrated|a|좌절한, 답답한
embarrassed|a|당황한
thrilled|a|아주 신이 난
exhausted|a|기진맥진한
relieved|a|안도한
nervous|a|긴장한
satisfied|a|만족한
disappointed|a|실망한
impressed|a|감명받은
curious|a|호기심 있는
recommend|v|추천하다
prefer|v|선호하다
compare|v|비교하다
similarity|n|유사점
nowadays|ad|요즘에는
back in the day|ph|예전에는
trend|n|유행
generation|n|세대
influence|n|영향
advantage|n|장점
disadvantage|n|단점
environment|n|환경
recycle|v|재활용하다
pollution|n|오염
reusable|a|재사용 가능한
volunteer|v|자원봉사하다
community|n|공동체
participate|v|참여하다
challenge|n|도전, 어려움
overcome|v|극복하다
solution|n|해결책
issue|n|문제, 쟁점
describe|v|묘사하다
mention|v|언급하다
actually|ad|사실은
basically|ad|기본적으로
definitely|ad|확실히
honestly|ad|솔직히
occasionally|ad|가끔
frequently|ad|자주
especially|ad|특히
by the way|ph|그런데
to be honest|ph|솔직히 말하면
as far as I know|ph|내가 아는 한
it depends on|ph|~에 따라 다르다
look forward to|ph|~을 고대하다
get used to|ph|~에 익숙해지다
take a break|ph|휴식을 취하다
catch up with|ph|따라잡다, 근황을 나누다
run into|ph|우연히 만나다
figure out|ph|알아내다
put off|ph|미루다
end up|ph|결국 ~하게 되다
come up with|ph|생각해 내다
make it|ph|해내다, 제시간에 도착하다
stick to|ph|고수하다
work out|ph|운동하다, 잘 풀리다
show up|ph|나타나다
give it a try|ph|한번 해 보다
burn out|ph|지쳐 버리다
calm down|ph|진정하다
cheer up|ph|기운 내다
dress up|ph|차려입다
eat out|ph|외식하다
stay in|ph|집에 있다
sleep in|ph|늦잠 자다
check out|ph|확인하다, 퇴실하다
pick up|ph|사다, 데리러 가다
drop by|ph|잠깐 들르다
hit the road|ph|길을 나서다
on a budget|ph|예산을 아껴서
spontaneous|a|즉흥적인
outgoing|a|외향적인
introverted|a|내성적인
easygoing|a|느긋한, 무난한
considerate|a|사려 깊은
annoying|a|짜증 나는
hectic|a|정신없이 바쁜
tidy|a|깔끔한
messy|a|지저분한
balcony|n|발코니
landlord|n|집주인
adopt|v|입양하다
walk the dog|ph|개를 산책시키다
vet|n|수의사
campsite|n|캠핑장
accommodation|n|숙소
check in|ph|입실하다, 탑승 수속하다
customs|n|세관
jet lag|n|시차증
abroad|ad|해외에
domestic|a|국내의
backpack|v|배낭여행하다
festival|n|축제
tradition|n|전통
celebrate|v|축하하다
gathering|n|모임
relative|n|친척
anniversary|n|기념일
occasion|n|행사, 경우
symptom|n|증상
prescription|n|처방전
pharmacy|n|약국
recover|v|회복하다
injury|n|부상
sore|a|아픈, 쑤시는
nap|n|낮잠
productive|a|생산적인
procrastinate|v|미루다
motivated|a|동기 부여된
commuter|n|통근자
weather forecast|n|일기 예보
humid|a|습한
chilly|a|쌀쌀한
`;

function parseWords(text, tag) {
  return text.trim().split("\n").map((line) => {
    const [word, pos, meaning] = line.split("|");
    return { word: word.trim(), pos: pos.trim(), meaning: meaning.trim(), tag };
  });
}

// 중복 단어 제거 후 전체 단어장
const WORD_POOL = (() => {
  const seen = new Set();
  return [...parseWords(TOEIC_WORDS, "TOEIC"), ...parseWords(OPIC_WORDS, "OPIc")].filter((w) => {
    const key = w.word.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();
