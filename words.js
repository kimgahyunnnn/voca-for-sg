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

// ---------- 추가 단어 묶음 1 (2026-12-11 추가) ----------
// 형식: "단어|품사|뜻|구분"  구분: T = 토익, O = 오픽
// 주의: 이미 올린 묶음은 순서를 바꾸거나 지우지 말고, 새 단어는 새 묶음으로 추가하세요.
const EXTRA_WORDS_1 = `
abolish|v|폐지하다|T
absorb|v|흡수하다, 떠맡다|T
accelerate|v|가속하다, 촉진하다|T
accompany|v|동반하다, 수반하다|T
accomplish|v|성취하다, 완수하다|T
accumulate|v|축적하다|T
accuse|v|고발하다, 비난하다|T
activate|v|활성화하다, 작동시키다|T
address|v|다루다, 연설하다|T
administer|v|관리하다, 시행하다|T
admire|v|감탄하다, 존경하다|T
advise|v|조언하다, 통지하다|T
affiliate|v|제휴하다|T
aggregate|v|합계하다, 모으다|T
alleviate|v|완화하다|T
allot|v|할당하다|T
alter|v|바꾸다, 고치다|T
amend|v|개정하다, 수정하다|T
analyze|v|분석하다|T
announce|v|발표하다|T
appeal|v|호소하다, 관심을 끌다|T
apply|v|지원하다, 적용하다|T
appoint|v|임명하다|T
appreciate|v|감사하다, 진가를 알다|T
approve|v|승인하다|T
arrange|v|준비하다, 배열하다|T
ascertain|v|확인하다|T
assemble|v|조립하다, 모이다|T
assure|v|보장하다, 안심시키다|T
attain|v|달성하다|T
attract|v|끌어들이다|T
attribute|v|~의 탓으로 돌리다|T
audition|v|오디션을 보다|T
award|v|수여하다|T
balance|v|균형을 맞추다|T
broaden|v|넓히다|T
calculate|v|계산하다|T
categorize|v|분류하다|T
certify|v|증명하다, 자격을 인증하다|T
circulate|v|회람시키다, 유통하다|T
claim|v|주장하다, 청구하다|T
clarify|v|명확히 하다|T
classify|v|분류하다|T
compile|v|편집하다, 모으다|T
complement|v|보완하다|T
complete|v|완료하다, 작성하다|T
compose|v|구성하다, 작곡하다|T
comprise|v|구성되다, 포함하다|T
concentrate|v|집중하다|T
conclude|v|결론짓다, 끝내다|T
conduct|v|수행하다, 실시하다|T
confirm|v|확인하다|T
conform|v|따르다, 일치하다|T
consult|v|상담하다, 참고하다|T
consume|v|소비하다|T
contribute|v|기여하다, 기부하다|T
convene|v|소집하다, 모이다|T
convert|v|전환하다, 바꾸다|T
convey|v|전달하다|T
cooperate|v|협력하다|T
cultivate|v|기르다, 경작하다|T
curtail|v|축소하다, 삭감하다|T
debate|v|토론하다|T
decline|v|거절하다, 감소하다|T
dedicate|v|헌신하다, 바치다|T
defer|v|연기하다|T
delay|v|지연시키다|T
deliberate|v|숙고하다|T
depart|v|출발하다|T
depend|v|의존하다|T
depict|v|묘사하다|T
deplete|v|고갈시키다|T
derive|v|얻다, 유래하다|T
detect|v|감지하다, 발견하다|T
deteriorate|v|악화되다|T
determine|v|결정하다, 알아내다|T
devise|v|고안하다|T
diminish|v|줄어들다|T
direct|v|안내하다, 지시하다|T
disclose|v|공개하다, 밝히다|T
dismiss|v|해고하다, 묵살하다|T
display|v|진열하다, 보여주다|T
dispose|v|처리하다, 처분하다|T
disrupt|v|방해하다, 지장을 주다|T
diversify|v|다각화하다|T
document|v|기록하다, 문서화하다|T
draft|v|초안을 작성하다|T
duplicate|v|복제하다|T
educate|v|교육하다|T
elect|v|선출하다|T
embrace|v|받아들이다|T
employ|v|고용하다, 사용하다|T
enable|v|가능하게 하다|T
encounter|v|마주치다, 겪다|T
encourage|v|장려하다, 격려하다|T
endeavor|v|노력하다|T
enforce|v|시행하다, 집행하다|T
engage|v|참여시키다, 관여하다|T
enlarge|v|확대하다|T
enrich|v|풍부하게 하다|T
envision|v|구상하다, 상상하다|T
equip|v|장비를 갖추다|T
escalate|v|확대되다, 상승하다|T
establish|v|설립하다, 확립하다|T
examine|v|검토하다, 조사하다|T
execute|v|실행하다|T
exhibit|v|전시하다|T
expand|v|확장하다|T
explore|v|탐구하다, 탐험하다|T
extend|v|연장하다, 확장하다|T
fabricate|v|제작하다, 조작하다|T
fasten|v|고정하다, 매다|T
finalize|v|마무리하다, 확정하다|T
finance|v|자금을 대다|T
forecast|v|예측하다|T
formulate|v|만들어 내다, 공식화하다|T
foster|v|촉진하다, 육성하다|T
found|v|설립하다|T
guarantee|v|보증하다|T
handle|v|처리하다, 다루다|T
hesitate|v|주저하다|T
highlight|v|강조하다|T
identify|v|확인하다, 식별하다|T
illustrate|v|설명하다, 삽화를 넣다|T
impose|v|부과하다|T
indicate|v|나타내다, 가리키다|T
inform|v|알리다|T
inherit|v|물려받다|T
initiate|v|시작하다, 착수하다|T
insert|v|삽입하다|T
inspect|v|검사하다|T
install|v|설치하다|T
instruct|v|지시하다, 가르치다|T
insure|v|보험에 들다|T
integrate|v|통합하다|T
intend|v|의도하다|T
interact|v|상호 작용하다|T
interpret|v|해석하다, 통역하다|T
interrupt|v|방해하다, 중단시키다|T
introduce|v|도입하다, 소개하다|T
invest|v|투자하다|T
investigate|v|조사하다|T
justify|v|정당화하다|T
launch|v|출시하다, 시작하다|T
lengthen|v|늘리다|T
lessen|v|줄이다|T
locate|v|위치시키다, 찾아내다|T
lower|v|낮추다|T
maximize|v|극대화하다|T
mediate|v|중재하다|T
merge|v|합병하다|T
minimize|v|최소화하다|T
monitor|v|감시하다, 관찰하다|T
motivate|v|동기를 부여하다|T
nominate|v|지명하다, 추천하다|T
observe|v|관찰하다, 준수하다|T
occupy|v|차지하다, 점유하다|T
offset|v|상쇄하다|T
operate|v|운영하다, 작동하다|T
optimize|v|최적화하다|T
organize|v|조직하다, 정리하다|T
originate|v|유래하다, 시작되다|T
outline|v|개요를 말하다|T
overcharge|v|과다 청구하다|T
overlook|v|간과하다, 내려다보다|T
owe|v|빚지다|T
perform|v|수행하다, 공연하다|T
permit|v|허용하다|T
persuade|v|설득하다|T
place|v|(주문을) 하다, 두다|T
predict|v|예측하다|T
preserve|v|보존하다|T
prevent|v|막다, 예방하다|T
process|v|처리하다|T
prohibit|v|금지하다|T
prolong|v|연장하다|T
propose|v|제안하다|T
publicize|v|홍보하다|T
pursue|v|추구하다|T
qualify|v|자격을 얻다|T
quote|v|견적을 내다, 인용하다|T
raise|v|올리다, 모금하다|T
reassure|v|안심시키다|T
recall|v|회수하다, 기억해 내다|T
reconcile|v|조정하다, 화해시키다|T
refer|v|참조하다, 언급하다|T
reflect|v|반영하다|T
refrain|v|삼가다|T
register|v|등록하다|T
regulate|v|규제하다|T
reject|v|거절하다|T
release|v|출시하다, 발표하다|T
remind|v|상기시키다|T
renew|v|갱신하다|T
replace|v|교체하다|T
require|v|요구하다|T
reschedule|v|일정을 변경하다|T
resolve|v|해결하다|T
respond|v|응답하다|T
restrict|v|제한하다|T
retire|v|은퇴하다|T
retrieve|v|되찾다, 회수하다|T
reveal|v|드러내다|T
review|v|검토하다|T
reward|v|보상하다|T
secure|v|확보하다|T
simplify|v|간소화하다|T
specialize|v|전문으로 하다|T
specify|v|명시하다|T
stimulate|v|자극하다, 활성화하다|T
strengthen|v|강화하다|T
submit|v|제출하다|T
succeed|v|성공하다, 뒤를 잇다|T
summarize|v|요약하다|T
supervise|v|감독하다|T
supply|v|공급하다|T
suspend|v|중단하다, 정지시키다|T
sustain|v|유지하다, 지속하다|T
tailor|v|맞추다, 맞춤 제작하다|T
transform|v|변형시키다|T
transmit|v|전송하다|T
transport|v|수송하다|T
troubleshoot|v|문제를 해결하다|T
upgrade|v|개선하다, 업그레이드하다|T
urge|v|촉구하다|T
utilize|v|활용하다|T
vary|v|다르다, 다양하다|T
absence|n|결근, 부재|T
accountant|n|회계사|T
accounting|n|회계|T
accuracy|n|정확성|T
acquisition|n|인수, 획득|T
addition|n|추가|T
adjustment|n|조정|T
administration|n|관리, 행정|T
admission|n|입장, 입학|T
advertisement|n|광고|T
affiliation|n|제휴, 소속|T
agency|n|대행사, 기관|T
agreement|n|합의, 계약|T
allowance|n|수당, 허용량|T
amendment|n|개정, 수정|T
analysis|n|분석|T
analyst|n|분석가|T
announcement|n|발표, 공지|T
anticipation|n|예상, 기대|T
application|n|지원서, 적용|T
appreciation|n|감사, 가치 상승|T
approval|n|승인|T
architect|n|건축가|T
archive|n|기록 보관소|T
arrangement|n|준비, 배열|T
article|n|기사, 물품|T
assembly|n|조립, 집회|T
assessment|n|평가|T
asset|n|자산|T
assignment|n|과제, 배정|T
assistance|n|도움, 지원|T
associate|n|동료, 제휴자|T
association|n|협회, 연관|T
assumption|n|가정, 추정|T
attachment|n|첨부 파일|T
attendance|n|출석, 참석자 수|T
attention|n|주의, 관심|T
auditorium|n|강당|T
authority|n|권한, 당국|T
authorization|n|승인, 허가|T
awareness|n|인식|T
background|n|배경, 경력|T
baggage|n|수하물|T
banquet|n|연회|T
bankruptcy|n|파산|T
benefit|n|혜택, 이익|T
bill|n|청구서, 법안|T
blueprint|n|청사진, 설계도|T
board|n|이사회, 게시판|T
bonus|n|상여금|T
booth|n|부스, 칸막이 공간|T
branch|n|지점|T
breakthrough|n|돌파구|T
broadcast|n|방송|T
bulletin|n|게시, 공고|T
bureau|n|사무국, 부서|T
business card|n|명함|T
cabinet|n|캐비닛, 수납장|T
cancellation|n|취소|T
capital|n|자본, 수도|T
cargo|n|화물|T
cashier|n|계산원|T
catering|n|출장 요리|T
ceremony|n|의식, 식|T
certificate|n|증명서, 자격증|T
chairperson|n|의장|T
characteristic|n|특징|T
charge|n|요금, 책임|T
charity|n|자선 단체|T
checkout|n|계산대, 퇴실|T
circulation|n|유통, 발행 부수|T
circumstance|n|상황|T
client|n|고객, 의뢰인|T
coordinator|n|진행자, 코디네이터|T
colleague|n|동료|T
commerce|n|상업|T
committee|n|위원회|T
commodity|n|상품, 원자재|T
compartment|n|칸, 구획|T
competition|n|경쟁, 대회|T
competitor|n|경쟁자|T
complaint|n|불만, 항의|T
completion|n|완료|T
compliance|n|준수|T
component|n|부품, 구성 요소|T
compromise|n|타협|T
concern|n|우려, 관심사|T
conclusion|n|결론|T
condition|n|상태, 조건|T
confirmation|n|확인|T
conflict|n|갈등, 충돌|T
consensus|n|합의|T
consent|n|동의|T
consequence|n|결과|T
conservation|n|보존|T
consideration|n|고려|T
construction|n|건설, 공사|T
consultant|n|상담가, 컨설턴트|T
consultation|n|상담, 협의|T
consumer|n|소비자|T
contract|n|계약|T
contribution|n|기여, 기부|T
convention|n|대회, 관례|T
cooperation|n|협력|T
corporation|n|기업|T
coverage|n|보도, 보장 범위|T
craft|n|공예, 기술|T
criteria|n|기준|T
critic|n|비평가|T
criticism|n|비판|T
currency|n|통화, 화폐|T
curriculum|n|교육 과정|T
database|n|데이터베이스|T
dealer|n|판매업자|T
debt|n|빚, 부채|T
decade|n|10년|T
decrease|n|감소|T
deduction|n|공제, 차감|T
defect|n|결함|T
delegation|n|대표단, 위임|T
delivery|n|배달|T
demand|n|수요, 요구|T
demonstration|n|시연, 시범|T
departure|n|출발|T
description|n|설명|T
development|n|개발, 발전|T
device|n|장치|T
diagram|n|도표|T
dimension|n|치수, 차원|T
direction|n|방향, 지시|T
director|n|이사, 감독|T
directory|n|안내판, 명부|T
discount|n|할인|T
discussion|n|논의|T
dispute|n|분쟁|T
distribution|n|분배, 유통|T
distributor|n|유통업체|T
district|n|지역, 구역|T
dividend|n|배당금|T
division|n|부서, 분할|T
donation|n|기부|T
duty|n|의무, 관세|T
edition|n|판, 호|T
editor|n|편집자|T
effect|n|효과, 영향|T
efficiency|n|효율성|T
element|n|요소|T
eligibility|n|자격|T
emergency|n|비상사태|T
emphasis|n|강조|T
employee|n|직원|T
employer|n|고용주|T
employment|n|고용|T
enclosure|n|동봉물|T
encouragement|n|격려|T
enrollment|n|등록|T
enterprise|n|기업, 사업|T
entrance|n|입구, 입장|T
entrepreneur|n|기업가|T
entry|n|출품작, 입장|T
equipment|n|장비|T
evaluation|n|평가|T
evidence|n|증거|T
examination|n|검사, 시험|T
excess|n|초과|T
executive|n|임원|T
exhibition|n|전시회|T
expansion|n|확장|T
expectation|n|기대|T
expense|n|비용, 경비|T
experiment|n|실험|T
expert|n|전문가|T
exposure|n|노출|T
facility|n|시설|T
factor|n|요인|T
faculty|n|교직원, 능력|T
fare|n|요금, 운임|T
feature|n|특징, 특집 기사|T
fee|n|수수료, 요금|T
feedback|n|피드백, 의견|T
figure|n|수치, 인물|T
finding|n|조사 결과|T
firm|n|회사|T
fitness|n|건강, 신체 단련|T
fixture|n|고정 설비|T
flexibility|n|유연성|T
fluctuation|n|변동|T
form|n|양식, 서식|T
format|n|형식|T
founder|n|설립자|T
franchise|n|가맹점, 프랜차이즈|T
freight|n|화물, 운송|T
function|n|기능, 행사|T
fund|n|기금, 자금|T
fundraiser|n|모금 행사|T
garment|n|의류|T
goods|n|상품|T
growth|n|성장|T
guideline|n|지침|T
handout|n|유인물|T
hardware|n|하드웨어, 철물|T
hospitality|n|환대, 접객업|T
household|n|가정|T
housing|n|주택|T
identification|n|신분증, 식별|T
impact|n|영향|T
implementation|n|시행|T
improvement|n|개선|T
income|n|소득|T
industry|n|산업|T
inflation|n|물가 상승|T
inspector|n|검사관|T
installation|n|설치|T
institute|n|기관, 협회|T
instruction|n|지시, 설명서|T
instructor|n|강사|T
insurance|n|보험|T
intern|n|인턴|T
introduction|n|도입, 소개|T
investment|n|투자|T
investor|n|투자자|T
journal|n|학술지, 일지|T
journalist|n|기자|T
judge|n|심사위원, 판사|T
label|n|라벨, 상표|T
laboratory|n|실험실|T
labor|n|노동|T
landscape|n|풍경, 조경|T
layout|n|배치, 구성|T
leadership|n|지도력|T
leave|n|휴가|T
legislation|n|법률, 입법|T
license|n|면허, 허가증|T
limit|n|한도|T
loan|n|대출|T
location|n|위치, 지점|T
loyalty|n|충성도|T
luncheon|n|오찬|T
machinery|n|기계류|T
management|n|경영, 경영진|T
manual|n|설명서|T
manufacturer|n|제조업체|T
margin|n|여백, 이윤|T
material|n|자료, 재료|T
membership|n|회원 자격|T
memo|n|메모, 회람|T
milestone|n|중요한 단계, 이정표|T
mission|n|임무, 사명|T
modification|n|수정|T
mortgage|n|주택 담보 대출|T
negotiation|n|협상|T
newsletter|n|소식지|T
notice|n|공지, 통지|T
notification|n|통지|T
occupation|n|직업|T
operation|n|운영, 작업|T
opportunity|n|기회|T
organization|n|조직, 단체|T
orientation|n|오리엔테이션|T
outcome|n|결과|T
outlet|n|할인점, 콘센트|T
output|n|생산량|T
overview|n|개요|T
packet|n|소포, 꾸러미|T
pamphlet|n|소책자|T
panel|n|패널, 토론 위원단|T
participant|n|참가자|T
partnership|n|동업, 협력 관계|T
passenger|n|승객|T
patent|n|특허|T
payment|n|지불|T
penalty|n|벌금, 처벌|T
pension|n|연금|T
percentage|n|비율|T
performance|n|성과, 공연|T
period|n|기간|T
perspective|n|관점|T
phase|n|단계|T
pharmacist|n|약사|T
plant|n|공장, 식물|T
policy|n|정책, 보험 증권|T
position|n|직책, 위치|T
possession|n|소유물|T
potential|n|잠재력|T
practice|n|관행, 연습|T
precision|n|정밀성|T
preference|n|선호|T
premium|n|보험료, 할증금|T
presentation|n|발표|T
priority|n|우선 사항|T
procedure|n|절차|T
proceeds|n|수익금|T
production|n|생산|T
profession|n|직업, 전문직|T
professional|n|전문가|T
profile|n|개요, 프로필|T
profit|n|이익|T
progress|n|진행, 진척|T
prospect|n|전망, 가능성|T
prototype|n|시제품|T
provider|n|공급자|T
provision|n|조항, 공급|T
publicity|n|홍보|T
publisher|n|출판사|T
qualification|n|자격 요건|T
quantity|n|수량|T
questionnaire|n|설문지|T
range|n|범위, 종류|T
rate|n|요금, 비율|T
reaction|n|반응|T
real estate|n|부동산|T
recession|n|경기 침체|T
reception|n|접수처, 환영회|T
receptionist|n|접수 담당자|T
recognition|n|인정, 표창|T
recommendation|n|추천|T
reduction|n|감소, 할인|T
reference|n|참조, 추천서|T
refreshments|n|다과|T
region|n|지역|T
registration|n|등록|T
reimbursement|n|상환, 환급|T
reliability|n|신뢰성|T
reminder|n|알림, 독촉장|T
rental|n|임대|T
replacement|n|교체, 후임자|T
reputation|n|평판|T
requirement|n|요건|T
research|n|연구|T
resident|n|거주자|T
resignation|n|사임|T
resource|n|자원|T
response|n|응답|T
responsibility|n|책임|T
restoration|n|복원|T
restriction|n|제한|T
résumé|n|이력서|T
retailer|n|소매업자|T
retirement|n|은퇴|T
return|n|반품, 수익|T
revision|n|수정|T
risk|n|위험|T
sample|n|견본|T
satisfaction|n|만족|T
savings|n|저축|T
scale|n|규모|T
scheme|n|계획|T
section|n|부분, 구역|T
sector|n|부문|T
security|n|보안|T
selection|n|선택, 구색|T
seminar|n|세미나|T
session|n|회의, 기간|T
setting|n|환경, 설정|T
shareholder|n|주주|T
shift|n|교대 근무, 변화|T
shortage|n|부족|T
signature|n|서명|T
site|n|현장, 부지|T
source|n|출처, 원천|T
spokesperson|n|대변인|T
staff|n|직원|T
standard|n|기준|T
statement|n|성명, 명세서|T
statistics|n|통계|T
status|n|상태, 지위|T
stock|n|재고, 주식|T
storage|n|보관, 저장|T
strategy|n|전략|T
structure|n|구조|T
submission|n|제출|T
subscriber|n|구독자|T
substitute|n|대체물, 대리인|T
suggestion|n|제안|T
summary|n|요약|T
supplier|n|공급업체|T
survey|n|설문 조사|T
target|n|목표, 대상|T
tariff|n|관세|T
technique|n|기법|T
term|n|조건, 기간|T
territory|n|영역, 지역|T
timeline|n|일정표|T
token|n|표시, 상품권|T
tour|n|견학, 관광|T
trade|n|무역|T
trainee|n|연수생|T
training|n|교육, 연수|T
transit|n|운송, 대중교통|T
transportation|n|교통, 운송|T
treasurer|n|회계 담당자|T
trial|n|시험, 재판|T
turnover|n|이직률, 매출액|T
usage|n|사용|T
valuable|n|귀중품|T
vehicle|n|차량|T
venture|n|벤처 사업|T
version|n|버전, 판|T
warehouse|n|창고|T
workforce|n|노동력, 인력|T
workload|n|업무량|T
workshop|n|워크숍, 작업장|T
workstation|n|작업 공간|T
absent|a|결석한, 부재한|T
acceptable|a|받아들일 수 있는|T
accurate|a|정확한|T
active|a|활동적인, 적극적인|T
additional|a|추가의|T
adequate|a|적절한, 충분한|T
administrative|a|관리의, 행정의|T
advanced|a|고급의, 진보한|T
affluent|a|부유한|T
aggressive|a|공격적인, 적극적인|T
ambitious|a|야심 찬|T
ample|a|충분한|T
anonymous|a|익명의|T
apparent|a|명백한|T
applicable|a|적용할 수 있는|T
appropriate|a|적절한|T
approximate|a|대략의|T
attentive|a|주의 깊은|T
attractive|a|매력적인|T
authentic|a|진짜의|T
automatic|a|자동의|T
available|a|이용 가능한|T
aware|a|알고 있는|T
beneficial|a|유익한|T
brief|a|간단한, 짧은|T
capable|a|능력 있는|T
cautious|a|조심스러운|T
certain|a|확실한, 특정한|T
challenging|a|어려운, 도전적인|T
cohesive|a|결속력 있는|T
commercial|a|상업의|T
compatible|a|호환되는|T
competent|a|유능한|T
complex|a|복잡한|T
complicated|a|복잡한|T
conservative|a|보수적인|T
considerable|a|상당한|T
consistent|a|일관된|T
constant|a|지속적인|T
constructive|a|건설적인|T
contemporary|a|현대의, 동시대의|T
cooperative|a|협조적인|T
corporate|a|기업의|T
costly|a|비싼|T
courteous|a|공손한|T
critical|a|중요한, 비판적인|T
current|a|현재의|T
damaged|a|손상된|T
decisive|a|결정적인|T
dedicated|a|헌신적인, 전용의|T
dependable|a|믿을 수 있는|T
desirable|a|바람직한|T
detailed|a|상세한|T
diligent|a|부지런한|T
distinguished|a|저명한, 뛰어난|T
dominant|a|지배적인|T
economic|a|경제의|T
economical|a|경제적인, 절약하는|T
effective|a|효과적인, 시행되는|T
elaborate|a|정교한|T
electronic|a|전자의|T
eminent|a|저명한|T
energetic|a|활기찬|T
enormous|a|막대한|T
entire|a|전체의|T
essential|a|필수적인|T
established|a|확립된, 인정받는|T
excessive|a|과도한|T
existing|a|기존의|T
experienced|a|경험 있는|T
experimental|a|실험적인|T
extensive|a|광범위한|T
external|a|외부의|T
favorable|a|호의적인, 유리한|T
financial|a|재정의|T
flexible|a|유연한|T
following|a|다음의|T
formal|a|공식적인|T
former|a|이전의|T
frequent|a|잦은|T
functional|a|기능적인|T
fundamental|a|근본적인|T
generous|a|관대한, 넉넉한|T
genuine|a|진짜의|T
global|a|세계적인|T
gradual|a|점진적인|T
handy|a|편리한|T
immediate|a|즉각적인|T
impressive|a|인상적인|T
inaccurate|a|부정확한|T
incomplete|a|불완전한|T
independent|a|독립적인|T
industrial|a|산업의|T
inexpensive|a|저렴한|T
informative|a|유익한|T
initial|a|처음의|T
innovative|a|혁신적인|T
insufficient|a|불충분한|T
intensive|a|집중적인|T
interactive|a|상호 작용하는|T
internal|a|내부의|T
international|a|국제적인|T
invaluable|a|매우 귀중한|T
knowledgeable|a|박식한|T
lasting|a|지속적인|T
latest|a|최신의|T
leading|a|선도적인|T
legal|a|법률의, 합법적인|T
limited|a|제한된|T
loyal|a|충성스러운|T
luxurious|a|호화로운|T
major|a|주요한, 큰|T
managerial|a|경영의|T
maximum|a|최대의|T
minimal|a|최소의|T
minor|a|작은, 사소한|T
missing|a|빠진, 분실된|T
moderate|a|적당한|T
modest|a|적당한, 겸손한|T
multiple|a|다수의|T
mutual|a|상호의|T
necessary|a|필요한|T
negative|a|부정적인|T
notable|a|주목할 만한|T
numerous|a|수많은|T
occasional|a|가끔의|T
official|a|공식적인|T
operational|a|운영의, 가동 중인|T
optimistic|a|낙관적인|T
optional|a|선택적인|T
organized|a|정리된, 조직적인|T
original|a|원래의, 독창적인|T
overdue|a|기한이 지난|T
overseas|a|해외의|T
overall|a|전반적인|T
partial|a|부분적인|T
particular|a|특정한, 까다로운|T
permanent|a|영구적인, 정규직의|T
persistent|a|끈질긴|T
personal|a|개인적인|T
pleasant|a|쾌적한|T
positive|a|긍정적인|T
practical|a|실용적인|T
precise|a|정확한|T
preferred|a|선호되는|T
previous|a|이전의|T
primary|a|주된|T
prior|a|사전의|T
private|a|사적인, 민간의|T
probable|a|있을 법한|T
profitable|a|수익성 있는|T
promising|a|유망한|T
promotional|a|홍보의|T
proper|a|적절한|T
prosperous|a|번영하는|T
public|a|공공의|T
rapid|a|빠른|T
rare|a|드문|T
reasonable|a|합리적인, 적당한|T
recent|a|최근의|T
regional|a|지역의|T
regular|a|정기적인|T
relevant|a|관련 있는|T
remarkable|a|주목할 만한|T
remote|a|먼, 원격의|T
renowned|a|유명한|T
reputable|a|평판 좋은|T
resourceful|a|수완 있는|T
respective|a|각각의|T
responsible|a|책임 있는|T
responsive|a|반응하는|T
rigorous|a|엄격한|T
satisfactory|a|만족스러운|T
scenic|a|경치 좋은|T
selective|a|선별적인|T
senior|a|상급의|T
sensitive|a|민감한|T
separate|a|별개의|T
severe|a|심각한|T
significant|a|상당한, 중요한|T
skilled|a|숙련된|T
sophisticated|a|정교한, 세련된|T
specific|a|구체적인|T
stable|a|안정적인|T
steady|a|꾸준한|T
strategic|a|전략적인|T
strict|a|엄격한|T
subject|a|~의 대상인, ~하기 쉬운|T
subsequent|a|그 후의|T
successful|a|성공적인|T
successive|a|연속적인|T
sufficient|a|충분한|T
suitable|a|적합한|T
superb|a|최고의|T
superior|a|우수한|T
temporary|a|임시의|T
thorough|a|철저한|T
timely|a|시기적절한|T
total|a|전체의|T
typical|a|전형적인|T
unavailable|a|이용할 수 없는|T
unexpected|a|예상치 못한|T
unique|a|독특한|T
urgent|a|긴급한|T
vacant|a|비어 있는|T
valid|a|유효한|T
various|a|다양한|T
vital|a|필수적인|T
voluntary|a|자발적인|T
widespread|a|널리 퍼진|T
worthwhile|a|가치 있는|T
absolutely|ad|전적으로|T
accidentally|ad|우연히|T
actively|ad|적극적으로|T
additionally|ad|게다가|T
adequately|ad|적절히|T
alternatively|ad|그 대신에|T
annually|ad|매년|T
apparently|ad|보아하니|T
appropriately|ad|적절하게|T
automatically|ad|자동으로|T
briefly|ad|잠시, 간단히|T
closely|ad|면밀히, 긴밀히|T
commonly|ad|흔히|T
completely|ad|완전히|T
consequently|ad|그 결과|T
considerably|ad|상당히|T
consistently|ad|일관되게|T
conveniently|ad|편리하게|T
currently|ad|현재|T
directly|ad|직접|T
drastically|ad|대폭|T
effectively|ad|효과적으로|T
efficiently|ad|효율적으로|T
entirely|ad|완전히|T
eventually|ad|결국|T
exclusively|ad|독점적으로|T
extremely|ad|극도로|T
formerly|ad|이전에|T
fortunately|ad|다행히|T
fully|ad|완전히|T
furthermore|ad|더욱이|T
generally|ad|일반적으로|T
gradually|ad|점차|T
greatly|ad|크게|T
heavily|ad|심하게, 크게|T
highly|ad|매우|T
immediately|ad|즉시|T
increasingly|ad|점점 더|T
initially|ad|처음에|T
largely|ad|주로|T
likewise|ad|마찬가지로|T
mainly|ad|주로|T
meanwhile|ad|그동안에|T
moreover|ad|게다가|T
mostly|ad|대부분|T
nearly|ad|거의|T
nevertheless|ad|그럼에도 불구하고|T
newly|ad|새로|T
normally|ad|보통|T
noticeably|ad|눈에 띄게|T
officially|ad|공식적으로|T
originally|ad|원래|T
otherwise|ad|그렇지 않으면|T
partially|ad|부분적으로|T
particularly|ad|특히|T
periodically|ad|주기적으로|T
permanently|ad|영구적으로|T
personally|ad|직접, 개인적으로|T
precisely|ad|정확히|T
previously|ad|이전에|T
primarily|ad|주로|T
promptly|ad|즉시, 정각에|T
properly|ad|제대로|T
punctually|ad|시간을 엄수하여|T
rapidly|ad|급속히|T
rarely|ad|좀처럼 ~않는|T
readily|ad|쉽게, 기꺼이|T
recently|ad|최근에|T
regularly|ad|정기적으로|T
relatively|ad|비교적|T
reportedly|ad|전하는 바에 의하면|T
respectively|ad|각각|T
roughly|ad|대략|T
separately|ad|따로|T
seriously|ad|심각하게|T
sharply|ad|급격히|T
shortly|ad|곧|T
significantly|ad|상당히|T
simultaneously|ad|동시에|T
slightly|ad|약간|T
specifically|ad|특별히, 명확히|T
steadily|ad|꾸준히|T
strictly|ad|엄격히|T
substantially|ad|상당히|T
successfully|ad|성공적으로|T
temporarily|ad|일시적으로|T
therefore|ad|그러므로|T
thoroughly|ad|철저히|T
typically|ad|일반적으로|T
ultimately|ad|궁극적으로|T
unexpectedly|ad|뜻밖에|T
unfortunately|ad|불행히도|T
urgently|ad|급히|T
virtually|ad|사실상|T
widely|ad|널리|T
abide by|ph|준수하다|T
account for|ph|설명하다, 차지하다|T
adhere to|ph|고수하다|T
in advance|ph|미리|T
apply for|ph|~에 지원하다|T
as of|ph|~부로|T
at no cost|ph|무료로|T
at one's convenience|ph|편할 때에|T
at the latest|ph|늦어도|T
back order|ph|이월 주문, 재고가 없어 나중에 처리하는 주문|T
be eligible for|ph|~할 자격이 있다|T
be entitled to|ph|~할 권리가 있다|T
be responsible for|ph|~을 책임지다|T
be subject to|ph|~의 대상이다|T
break ground|ph|착공하다|T
by means of|ph|~을 써서|T
call off|ph|취소하다|T
carry out|ph|수행하다|T
comply with|ph|~을 준수하다|T
contrary to|ph|~와 반대로|T
cut back on|ph|~을 줄이다|T
deal with|ph|처리하다, 다루다|T
due to|ph|~ 때문에|T
fill in for|ph|~을 대신하다|T
fill out|ph|작성하다|T
free of charge|ph|무료로|T
hand in|ph|제출하다|T
in charge of|ph|~을 담당하는|T
in compliance with|ph|~에 따라|T
in effect|ph|시행 중인|T
in light of|ph|~을 고려하여|T
in person|ph|직접|T
in stock|ph|재고가 있는|T
out of stock|ph|품절된|T
in terms of|ph|~ 면에서|T
in the meantime|ph|그동안에|T
keep track of|ph|~을 기록하다, 파악하다|T
lay off|ph|해고하다|T
look into|ph|조사하다|T
make up for|ph|보충하다, 만회하다|T
on behalf of|ph|~을 대신하여|T
on duty|ph|근무 중인|T
on short notice|ph|갑자기, 촉박하게|T
out of order|ph|고장 난|T
pass out|ph|나누어 주다|T
prior to|ph|~ 전에|T
regardless of|ph|~에 상관없이|T
run out of|ph|~이 다 떨어지다|T
set up|ph|설치하다, 준비하다|T
sign up for|ph|~에 등록하다|T
take over|ph|인수하다, 넘겨받다|T
take part in|ph|~에 참가하다|T
turn in|ph|제출하다|T
turn down|ph|거절하다|T
up to date|ph|최신의|T
with regard to|ph|~에 관하여|T
year-end|a|연말의|T
state-of-the-art|a|최첨단의|T
long-term|a|장기적인|T
short-term|a|단기적인|T
full-time|a|정규직의|T
part-time|a|시간제의|T
well-known|a|잘 알려진|T
cost-effective|a|비용 효율이 높은|T
user-friendly|a|사용하기 쉬운|T
time-consuming|a|시간이 많이 걸리는|T
high-quality|a|고품질의|T
award-winning|a|수상 경력이 있는|T
labor-intensive|a|노동 집약적인|T
eco-friendly|a|친환경적인|T
on-site|a|현장의|T
in-house|a|사내의|T
first-hand|a|직접 얻은|T
follow-up|n|후속 조치|T
walk-in|a|예약 없이 오는|T
assembly line|n|조립 라인|T
board meeting|n|이사회 회의|T
boarding pass|n|탑승권|T
cash register|n|금전 등록기|T
city council|n|시의회|T
conference call|n|전화 회의|T
customer service|n|고객 서비스|T
expiration date|n|만료일|T
fiscal year|n|회계 연도|T
job opening|n|일자리 공석|T
keynote speaker|n|기조 연설자|T
office supplies|n|사무용품|T
parking lot|n|주차장|T
press release|n|보도 자료|T
price quote|n|가격 견적|T
board of directors|n|이사회|T
safety regulations|n|안전 규정|T
sales figures|n|판매 수치|T
shipping cost|n|배송비|T
trade show|n|무역 박람회|T
annual report|n|연례 보고서|T
market share|n|시장 점유율|T
job description|n|직무 기술서|T
performance review|n|인사 고과|T
human resources|n|인사부|T
accounts payable|n|미지급금|T
work order|n|작업 지시서|T
power outage|n|정전|T
tax return|n|세금 신고서|T
round trip|n|왕복 여행|T
one-way ticket|n|편도 티켓|T
aisle seat|n|통로 쪽 좌석|T
window seat|n|창가 좌석|T
layover|n|경유, 잠깐 머묾|T
carry-on|n|기내 반입 수하물|T
boarding gate|n|탑승구|T
terminal|n|터미널|T
fleet|n|(차량·선박의) 무리|T
toll|n|통행료|T
detour|n|우회로|T
commuting|n|통근|T
pedestrian|n|보행자|T
intersection|n|교차로|T
platform|n|승강장|T
timetable|n|시간표|T
ferry|n|여객선|T
dock|n|부두|T
crate|n|나무 상자|T
pallet|n|화물 운반대|T
forklift|n|지게차|T
ladder|n|사다리|T
scaffolding|n|비계(공사장 발판)|T
wheelbarrow|n|외바퀴 손수레|T
shovel|n|삽|T
lawn|n|잔디밭|T
hedge|n|산울타리|T
fountain|n|분수|T
railing|n|난간|T
staircase|n|계단|T
podium|n|연단|T
easel|n|이젤|T
lectern|n|강의대|T
projector|n|프로젝터|T
microphone|n|마이크|T
drawer|n|서랍|T
shelf|n|선반|T
counter|n|계산대|T
display case|n|진열장|T
merchandise display|n|상품 진열|T
awning|n|차양|T
canopy|n|덮개, 차양|T
outdoor seating|n|야외 좌석|T
stack|v|쌓다|T
pile|v|쌓아 올리다|T
lean|v|기대다|T
mount|v|설치하다, 올라타다|T
hang|v|걸다|T
unload|v|짐을 내리다|T
load|v|싣다|T
sweep|v|쓸다|T
mop|v|대걸레로 닦다|T
pour|v|따르다, 붓다|T
water|v|물을 주다|T
trim|v|다듬다|T
paddle|v|노를 젓다|T
greet|v|맞이하다|T
point|v|가리키다|T
reach|v|손을 뻗다, 도달하다|T
kneel|v|무릎을 꿇다|T
fold|v|접다|T
wipe|v|닦다|T
rake|v|갈퀴로 긁다|T
weigh|v|무게를 달다|T
abstract|n|요약, 개요|T
acclaim|n|찬사|T
admiration|n|감탄|T
advent|n|출현, 도래|T
aptitude|n|적성|T
attrition|n|자연 감소|T
backlog|n|밀린 일|T
bottleneck|n|병목 현상|T
brainstorming|n|브레인스토밍|T
capitalization|n|자본화|T
clause|n|조항|T
collateral|n|담보|T
commendation|n|칭찬, 표창|T
commitment|n|헌신, 약속|T
consortium|n|컨소시엄, 연합|T
contingent|a|~에 달려 있는|T
deficit|n|적자|T
depreciation|n|가치 하락|T
discretion|n|재량|T
downturn|n|침체|T
endorsement|n|지지, 홍보|T
entitlement|n|자격, 권리|T
equity|n|자기 자본, 공평|T
fraction|n|일부, 분수|T
incentive plan|n|장려금 제도|T
infrastructure|n|기반 시설|T
insight|n|통찰력|T
installment plan|n|할부|T
intermission|n|휴식 시간|T
jurisdiction|n|관할권|T
leverage|n|영향력, 지렛대|T
liquidation|n|청산|T
memorandum|n|메모, 비망록|T
momentum|n|기세|T
monopoly|n|독점|T
morale|n|사기|T
niche|n|틈새시장|T
outlay|n|지출|T
overtime|n|초과 근무|T
oversight|n|감독, 간과|T
paperwork|n|서류 작업|T
perk|n|특전|T
premiere|n|초연, 개봉|T
proficiency|n|능숙함|T
proximity|n|근접|T
quarter|n|분기|T
ratio|n|비율|T
receivable|a|받을 수 있는, 미수의|T
reorganization|n|재편성|T
restructuring|n|구조 조정|T
retention|n|유지, 보유|T
seniority|n|연공서열, 고참|T
severance|n|퇴직금, 해고|T
stakeholder|n|이해관계자|T
stipend|n|급여, 수당|T
subsidy|n|보조금|T
successor|n|후임자|T
synergy|n|시너지, 상승효과|T
transparency|n|투명성|T
turnout|n|참가자 수|T
upturn|n|호전|T
valuation|n|가치 평가|T
verification|n|확인, 검증|T
viability|n|실행 가능성|T
warrant|v|정당화하다|T
adjourn|v|휴회하다|T
amass|v|모으다|T
appease|v|달래다|T
bolster|v|강화하다|T
collate|v|대조하다, 정리하다|T
compensate|v|보상하다|T
conceive|v|생각해 내다|T
consign|v|위탁하다|T
deem|v|여기다|T
diversion|n|우회, 기분 전환|T
embark|v|착수하다, 승선하다|T
enact|v|제정하다|T
endow|v|기부하다, 부여하다|T
excel|v|뛰어나다|T
exert|v|발휘하다|T
forfeit|v|몰수당하다, 잃다|T
garner|v|얻다, 모으다|T
hinder|v|방해하다|T
inaugurate|v|취임시키다, 개시하다|T
inundate|v|쇄도하다|T
itemize|v|항목별로 나누다|T
liquidate|v|청산하다|T
mitigate|v|완화하다|T
necessitate|v|필요하게 만들다|T
outperform|v|능가하다|T
pinpoint|v|정확히 찾아내다|T
procure|v|조달하다|T
ratify|v|비준하다|T
rectify|v|바로잡다|T
remit|v|송금하다|T
replenish|v|다시 채우다|T
revamp|v|개편하다|T
saturate|v|포화시키다|T
spearhead|v|선두에서 이끌다|T
stipulate|v|규정하다|T
subsidize|v|보조금을 주다|T
supersede|v|대체하다|T
tabulate|v|표로 만들다|T
undertake|v|착수하다, 떠맡다|T
underwrite|v|보증하다|T
uphold|v|유지하다, 지지하다|T
validate|v|입증하다, 승인하다|T
vouch|v|보증하다|T
apartment|n|아파트|O
studio|n|원룸|O
roommate|n|룸메이트|O
neighbor|n|이웃|O
downtown|n|시내|O
suburb|n|교외|O
countryside|n|시골|O
hometown|n|고향|O
residential area|n|주거 지역|O
high-rise|n|고층 건물|O
closet|n|옷장, 벽장|O
hallway|n|복도|O
basement|n|지하실|O
rooftop|n|옥상|O
elevator|n|엘리베이터|O
floor plan|n|평면도|O
interior|n|실내, 인테리어|O
couch|n|소파|O
rug|n|깔개|O
curtain|n|커튼|O
wardrobe|n|옷장|O
refrigerator|n|냉장고|O
microwave|n|전자레인지|O
washing machine|n|세탁기|O
air conditioner|n|에어컨|O
heater|n|난방기|O
vacuum cleaner|n|진공청소기|O
dishwasher|n|식기세척기|O
houseplant|n|실내 화초|O
renovate|v|개조하다|O
move in|ph|이사 들어오다|O
move out|ph|이사 나가다|O
do the laundry|ph|빨래하다|O
do the dishes|ph|설거지하다|O
take out the trash|ph|쓰레기를 내다 버리다|O
clean up|ph|청소하다, 치우다|O
tidy up|ph|정리하다|O
vacuum|v|진공청소기로 청소하다|O
iron|v|다림질하다|O
bake|v|굽다|O
grill|v|굽다|O
fry|v|튀기다|O
boil|v|끓이다|O
chop|v|썰다|O
stir|v|젓다|O
season|v|양념하다|O
taste|v|맛보다|O
delivery app|n|배달 앱|O
meal kit|n|밀키트|O
homemade|a|집에서 만든|O
spicy|a|매운|O
greasy|a|기름진|O
bland|a|싱거운|O
diet|n|식단, 다이어트|O
vegetarian|n|채식주의자|O
cuisine|n|요리, 음식|O
dish|n|요리, 접시|O
portion|n|1인분|O
waiter|n|웨이터|O
tip|n|팁|O
convenience store|n|편의점|O
department store|n|백화점|O
shopping mall|n|쇼핑몰|O
traditional market|n|전통 시장|O
online shopping|n|온라인 쇼핑|O
on sale|ph|할인 중인|O
price tag|n|가격표|O
cart|n|카트, 장바구니|O
try on|ph|입어 보다|O
fitting room|n|탈의실|O
pricey|a|비싼|O
worth it|ph|그만한 가치가 있는|O
impulse buying|n|충동구매|O
window-shopping|n|아이쇼핑|O
stretch|v|스트레칭하다|O
cycling|n|자전거 타기|O
hiking trail|n|등산로|O
summit|n|정상|O
picnic|n|소풍|O
camping|n|캠핑|O
tent|n|텐트|O
campfire|n|모닥불|O
barbecue|n|바비큐|O
fishing|n|낚시|O
outdoor|a|야외의|O
indoor|a|실내의|O
sweat|v|땀을 흘리다|O
in shape|ph|몸 상태가 좋은|O
out of shape|ph|몸 상태가 나쁜|O
lose weight|ph|살을 빼다|O
gain weight|ph|살이 찌다|O
stay healthy|ph|건강을 유지하다|O
personal trainer|n|개인 트레이너|O
muscle|n|근육|O
stamina|n|체력|O
injure|v|다치다|O
warm up|ph|준비 운동을 하다|O
cool down|ph|정리 운동을 하다, 진정하다|O
musical|n|뮤지컬|O
gallery|n|미술관|O
audience|n|관객|O
character|n|등장인물|O
scene|n|장면|O
ending|n|결말|O
sequel|n|속편|O
trailer|n|예고편|O
subtitle|n|자막|O
streaming service|n|스트리밍 서비스|O
drama|n|드라마|O
episode|n|(드라마의) 회|O
comedy|n|코미디|O
horror|n|공포물|O
thriller|n|스릴러|O
romance|n|로맨스|O
action movie|n|액션 영화|O
documentary|n|다큐멘터리|O
animation|n|애니메이션|O
soundtrack|n|영화 음악|O
band|n|밴드|O
lyrics|n|가사|O
melody|n|멜로디|O
rhythm|n|리듬|O
live music|n|라이브 음악|O
karaoke|n|노래방|O
play the guitar|ph|기타를 치다|O
play the piano|ph|피아노를 치다|O
lesson|n|수업, 레슨|O
pastime|n|여가 활동|O
free time|n|여가 시간|O
spare time|n|여가 시간|O
e-book|n|전자책|O
podcast|n|팟캐스트|O
photography|n|사진 촬영|O
take pictures|ph|사진을 찍다|O
selfie|n|셀카|O
painting|n|그림, 페인트칠|O
gardening|n|정원 가꾸기|O
board game|n|보드게임|O
collect|v|수집하다|O
knitting|n|뜨개질|O
baking|n|제빵|O
feed|v|먹이를 주다|O
leash|n|목줄|O
animal shelter|n|동물 보호소|O
journey|n|여정|O
travel agency|n|여행사|O
package tour|n|패키지 여행|O
visa|n|비자|O
airline|n|항공사|O
delayed|a|지연된|O
cancelled|a|취소된|O
security check|n|보안 검색|O
duty-free|a|면세의|O
unpack|v|짐을 풀다|O
guesthouse|n|게스트하우스|O
hostel|n|호스텔|O
front desk|n|프런트|O
room service|n|룸서비스|O
tourist attraction|n|관광 명소|O
guidebook|n|여행 안내서|O
tour guide|n|여행 가이드|O
local food|n|현지 음식|O
wander|v|돌아다니다|O
get lost|ph|길을 잃다|O
ask for directions|ph|길을 묻다|O
breathtaking|a|숨이 멎을 듯한|O
stunning|a|굉장히 멋진|O
gorgeous|a|아주 멋진|O
picturesque|a|그림 같은|O
exotic|a|이국적인|O
historic|a|역사적인|O
ancient|a|고대의|O
palace|n|궁전|O
temple|n|사원, 절|O
coast|n|해안|O
ocean view|n|바다 전망|O
road trip|n|자동차 여행|O
rent a car|ph|차를 빌리다|O
day trip|n|당일치기 여행|O
travel alone|ph|혼자 여행하다|O
time difference|n|시차|O
exchange rate|n|환율|O
currency exchange|n|환전|O
bike lane|n|자전거 도로|O
parking space|n|주차 공간|O
gas station|n|주유소|O
transportation card|n|교통카드|O
on time|ph|정각에|O
miss the bus|ph|버스를 놓치다|O
foggy|a|안개 낀|O
freezing|a|몹시 추운|O
mild|a|온화한|O
heat wave|n|폭염|O
monsoon season|n|장마철|O
fine dust|n|미세먼지|O
climate|n|기후|O
climate change|n|기후 변화|O
global warming|n|지구 온난화|O
natural disaster|n|자연재해|O
earthquake|n|지진|O
flood|n|홍수|O
typhoon|n|태풍|O
drought|n|가뭄|O
save energy|ph|에너지를 절약하다|O
disposable|a|일회용의|O
waste|n|쓰레기, 낭비|O
tumbler|n|텀블러|O
log in|ph|로그인하다|O
follower|n|팔로워|O
video call|n|영상 통화|O
technology|n|기술|O
artificial intelligence|n|인공지능|O
addicted|a|중독된|O
screen time|n|화면 사용 시간|O
privacy|n|사생활|O
digital|a|디지털의|O
crack|v|금이 가다|O
fix|v|고치다|O
customer center|n|고객 센터|O
coworker|n|동료|O
team leader|n|팀장|O
work from home|ph|재택근무하다|O
remote work|n|원격 근무|O
lunch break|n|점심시간|O
day off|n|쉬는 날|O
paid leave|n|유급 휴가|O
get promoted|ph|승진하다|O
job interview|n|취업 면접|O
career|n|경력, 직업|O
graduate|v|졸업하다|O
semester|n|학기|O
study abroad|ph|유학하다|O
professor|n|교수|O
part-time job|n|아르바이트|O
scholarship|n|장학금|O
sibling|n|형제자매|O
nephew|n|조카(남)|O
niece|n|조카(여)|O
get along with|ph|~와 잘 지내다|O
childhood friend|n|어릴 적 친구|O
keep in touch|ph|연락하고 지내다|O
hang out with|ph|~와 어울려 놀다|O
get together|ph|모이다|O
holiday season|n|연휴 기간|O
Lunar New Year|n|설날|O
Chuseok|n|추석|O
greeting|n|인사|O
personality|n|성격|O
cheerful|a|쾌활한|O
talkative|a|수다스러운|O
patient|a|참을성 있는|O
humble|a|겸손한|O
confident|a|자신감 있는|O
hardworking|a|근면한|O
creative|a|창의적인|O
stubborn|a|고집 센|O
picky|a|까다로운|O
mature|a|성숙한|O
sociable|a|사교적인|O
pessimistic|a|비관적인|O
calm|a|침착한|O
thoughtful|a|사려 깊은|O
emotional|a|감정적인|O
stressed|a|스트레스를 받은|O
upset|a|속상한|O
lonely|a|외로운|O
anxious|a|불안한|O
grateful|a|고마워하는|O
proud|a|자랑스러운|O
shocked|a|충격받은|O
confused|a|혼란스러운|O
moved|a|감동받은|O
comfortable|a|편안한|O
uncomfortable|a|불편한|O
awkward|a|어색한|O
awesome|a|굉장한|O
fascinating|a|매혹적인|O
relaxing|a|느긋한, 편안하게 해 주는|O
stressful|a|스트레스가 많은|O
tiring|a|피곤하게 하는|O
rewarding|a|보람 있는|O
meaningful|a|의미 있는|O
ordinary|a|평범한|O
noisy|a|시끄러운|O
modern|a|현대적인|O
old-fashioned|a|구식의|O
traditional|a|전통적인|O
convenient location|n|편리한 위치|O
narrow|a|좁은|O
wide|a|넓은|O
fancy|a|고급스러운|O
plain|a|평범한, 소박한|O
colorful|a|화려한|O
seldom|ad|좀처럼 ~않는|O
once a week|ph|일주일에 한 번|O
every other day|ph|이틀에 한 번|O
these days|ph|요즘|O
lately|ad|최근에|O
at first|ph|처음에는|O
in the end|ph|결국|O
after that|ph|그 후에|O
right away|ph|즉시|O
all of a sudden|ph|갑자기|O
for a while|ph|한동안|O
from time to time|ph|가끔|O
since then|ph|그 이후로|O
when I was young|ph|어렸을 때|O
a few years ago|ph|몇 년 전에|O
the other day|ph|일전에|O
first of all|ph|우선|O
in addition|ph|게다가|O
on the other hand|ph|반면에|O
for example|ph|예를 들어|O
in other words|ph|다시 말해서|O
as a result|ph|결과적으로|O
in my opinion|ph|내 생각에는|O
I guess|ph|~인 것 같아요|O
I'd say|ph|~라고 말할 수 있겠네요|O
let me think|ph|생각해 볼게요|O
how can I put it|ph|뭐라고 말해야 할까요|O
what I mean is|ph|제 말은|O
you know what|ph|있잖아요|O
to be specific|ph|구체적으로 말하면|O
the thing is|ph|문제는, 사실은|O
anyway|ad|어쨌든|O
kind of|ph|약간, 일종의|O
a little bit|ph|조금|O
pretty|ad|꽤|O
quite|ad|상당히|O
totally|ad|완전히|O
probably|ad|아마|O
obviously|ad|분명히|O
literally|ad|말 그대로|O
that's why|ph|그래서|O
that reminds me|ph|그러고 보니 생각나는데|O
I can't remember exactly|ph|정확히 기억나지 않아요|O
it was a long time ago|ph|오래전 일이에요|O
I'll never forget|ph|절대 잊지 못할 거예요|O
it turned out|ph|~로 밝혀졌다|O
make a decision|ph|결정하다|O
make plans|ph|계획을 세우다|O
make friends|ph|친구를 사귀다|O
make a mistake|ph|실수하다|O
make a reservation|ph|예약하다|O
make money|ph|돈을 벌다|O
spend money|ph|돈을 쓰다|O
save money|ph|돈을 모으다|O
spend time|ph|시간을 보내다|O
kill time|ph|시간을 때우다|O
have fun|ph|즐겁게 지내다|O
have a good time|ph|좋은 시간을 보내다|O
take a walk|ph|산책하다|O
take a nap|ph|낮잠을 자다|O
take a day off|ph|하루 쉬다|O
take care of|ph|~을 돌보다|O
take time|ph|시간이 걸리다|O
get dressed|ph|옷을 입다|O
get ready|ph|준비하다|O
get home|ph|집에 도착하다|O
get stuck in traffic|ph|교통 체증에 갇히다|O
get some rest|ph|좀 쉬다|O
get better|ph|나아지다|O
get bored|ph|지루해지다|O
get nervous|ph|긴장하다|O
go on a trip|ph|여행을 가다|O
go for a walk|ph|산책하러 가다|O
look around|ph|둘러보다|O
look after|ph|돌보다|O
look up|ph|찾아보다|O
put on|ph|입다, 바르다|O
take off|ph|벗다, 이륙하다|O
try out|ph|시험 삼아 해 보다|O
find out|ph|알아내다|O
give up|ph|포기하다|O
set aside|ph|따로 떼어 두다|O
slow down|ph|속도를 줄이다|O
stay up late|ph|늦게까지 깨어 있다|O
be into|ph|~에 빠져 있다|O
be fond of|ph|~을 좋아하다|O
be good at|ph|~을 잘하다|O
be bad at|ph|~을 못하다|O
be interested in|ph|~에 관심이 있다|O
be satisfied with|ph|~에 만족하다|O
be tired of|ph|~에 질리다|O
be busy with|ph|~로 바쁘다|O
be familiar with|ph|~에 익숙하다|O
be used to|ph|~에 익숙하다|O
used to|ph|(예전에) ~하곤 했다|O
can't wait to|ph|빨리 ~하고 싶다|O
can't stand|ph|참을 수 없다|O
feel like|ph|~하고 싶다|O
would rather|ph|차라리 ~하겠다|O
had better|ph|~하는 게 좋겠다|O
have trouble -ing|ph|~하는 데 어려움을 겪다|O
it takes|ph|(시간이) 걸리다|O
it's worth|ph|~할 가치가 있다|O
no wonder|ph|~하는 게 당연하다|O
so far|ph|지금까지|O
as soon as|ph|~하자마자|O
in front of|ph|~ 앞에|O
next to|ph|~ 옆에|O
across from|ph|~ 맞은편에|O
around the corner|ph|모퉁이를 돌면, 아주 가까이|O
within walking distance|ph|걸어갈 수 있는 거리에|O
a stone's throw away|ph|엎어지면 코 닿을 데|O
`;

function parseWords(text, tag, batch = 1) {
  return text.trim().split("\n").map((line) => {
    const [word, pos, meaning, t] = line.split("|");
    const tg = t ? (t.trim() === "O" ? "OPIc" : "TOEIC") : tag;
    return { word: word.trim(), pos: pos.trim(), meaning: meaning.trim(), tag: tg, batch };
  });
}

// 중복 단어 제거 후 전체 단어장
const WORD_POOL = (() => {
  const seen = new Set();
  return [
    ...parseWords(TOEIC_WORDS, "TOEIC"),
    ...parseWords(OPIC_WORDS, "OPIc"),
    ...parseWords(EXTRA_WORDS_1, null, 1),
    // 단어를 더 추가할 때: 아래에 EXTRA_WORDS_2 묶음을 만들고 batch 번호를 2로 넣기
    // 예) ...parseWords(EXTRA_WORDS_2, null, 2),
  ].filter((w) => {
    const key = w.word.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})();
