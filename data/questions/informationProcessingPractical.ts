import type { QuestionRow } from "@/data/questions/types";

// The exam facts follow the Q-Net notice for 정보처리기사 실기. Code results were run once.
export const informationProcessingPracticalQuestions: QuestionRow[] = [
  [
    "exam structure", "",
    "정보처리기사 실기 시험은 어떤 방식으로 답을 씁니까? ¦ In the practical test of Korea's Engineer Information Processing exam, how do you give your answers?",
    "용어나 실행 결과를 직접 적는다 ¦ You write the terms or program results yourself",
    "실기는 보기 없이 답을 직접 쓰는 필답형입니다. 그래서 용어를 정확히 떠올리는 연습이 필요합니다. ¦ The practical is a written test without options, so you need to recall exact terms.",
    ["네 개의 보기에서 고른다 ¦ You pick one of four options", "객관식은 필기 시험의 방식입니다. ¦ Multiple choice is the format of the earlier written stage."],
    ["면접관 앞에서 말로 설명한다 ¦ You explain them to an interviewer", "이 자격 시험에는 면접이 없습니다. ¦ This exam has no interview."],
    ["완성한 프로그램을 제출한다 ¦ You hand in a finished program", "프로그램을 만들어 제출하지 않고 답안을 작성합니다. ¦ You write answers. You do not submit a program."]
  ],
  [
    "information processing practical", "",
    "'정보처리기사'는 무엇을 인증하는 자격입니까? ¦ What does the Korean certificate Engineer Information Processing certify?",
    "소프트웨어를 설계하고 구현하는 능력 ¦ The ability to design and build software",
    "한국산업인력공단이 시행하는 국가기술자격이며, 필기에 합격한 뒤 실기를 봅니다. ¦ It is a Korean national technical qualification run by HRD Korea. The practical follows the written stage.",
    ["문서 작성 프로그램을 다루는 능력 ¦ Skill with office documents", "문서 작성과 사무 프로그램은 다른 자격에서 다룹니다. ¦ Office software is covered by other certificates."],
    ["컴퓨터 부품을 수리하는 능력 ¦ Skill in repairing computers", "하드웨어 수리는 이 자격의 범위가 아닙니다. ¦ Hardware repair is outside its scope."],
    ["영어로 개발 문서를 쓰는 능력 ¦ Skill in writing English documents", "외국어 능력을 평가하는 시험이 아닙니다. ¦ It does not test language ability."]
  ],
  [
    "answer format", "print('A', 'B', sep='-')",
    "이 파이썬 프로그램의 출력을 쓰라는 문제입니다. 정답으로 인정되는 답안은 무엇입니까? ¦ The exam asks you to write what this Python program prints. Which answer is correct?",
    "A-B",
    "`sep`은 값 사이에 넣을 문자를 정합니다. 출력 문제에서는 기호와 띄어쓰기까지 실제 출력과 같게 적어야 합니다. ¦ `sep` sets what goes between the values. For output questions, copy symbols and spaces exactly.",
    ["A B", "`sep`을 정하지 않았을 때의 출력입니다. ¦ That is the output without `sep`."],
    ["'A'-'B'", "문자열을 출력할 때 따옴표는 나오지 않습니다. ¦ Quotes are not printed."],
    ["AB-", "구분 문자는 끝이 아니라 값 사이에 들어갑니다. ¦ The separator goes between the values, not at the end."]
  ],
  [
    "software lifecycle", "요구사항 분석 → 설계 → 구현 → ______ → 유지보수 ¦ requirements → design → implementation → ______ → maintenance",
    "폭포수 모형의 빈칸에 들어갈 단계는 무엇입니까? ¦ Which step fills the blank in the waterfall model?",
    "테스트 ¦ Testing",
    "폭포수 모형은 한 단계를 끝낸 뒤 다음 단계로 넘어갑니다. 구현한 결과는 운영 전에 테스트합니다. ¦ The waterfall model finishes one step before the next. What was built is tested before it is operated.",
    ["타당성 검토 ¦ Feasibility study", "개발할 가치가 있는지 가장 먼저 확인하는 일입니다. ¦ That comes first, to decide whether to build at all."],
    ["프로토타입 제작 ¦ Prototyping", "프로토타입 모형에서 요구사항을 확인하려고 앞부분에 하는 일입니다. ¦ That belongs early on, in the prototype model."],
    ["스프린트 회고 ¦ Sprint retrospective", "애자일 방법론인 스크럼의 활동입니다. ¦ That is part of Scrum, an agile method."]
  ],
  [
    "requirements analysis", "",
    "다음 중 비기능 요구사항은 무엇입니까? ¦ Which of these is a nonfunctional requirement?",
    "검색 결과를 2초 안에 표시한다 ¦ Search results appear within 2 seconds",
    "무엇을 하는지가 아니라 얼마나 잘하는지(성능, 보안, 가용성 등)를 정하면 비기능 요구사항입니다. ¦ It says how well the system works (speed, security, availability), not what it does.",
    ["회원이 비밀번호를 바꿀 수 있다 ¦ Members can change their password", "시스템이 제공하는 기능이므로 기능 요구사항입니다. ¦ That is something the system does, so it is functional."],
    ["관리자가 주문을 취소할 수 있다 ¦ Admins can cancel orders", "수행하는 동작을 설명하므로 기능 요구사항입니다. ¦ It describes an action, so it is functional."],
    ["결제하면 영수증을 보낸다 ¦ A receipt is sent after payment", "입력에 대한 처리를 설명하므로 기능 요구사항입니다. ¦ It describes processing, so it is functional."]
  ],
  [
    "UML diagrams", "",
    "객체들이 주고받는 메시지를 시간 순서로 나타내는 다이어그램은 무엇입니까? ¦ Which UML diagram shows messages between objects in time order?",
    "시퀀스 다이어그램 ¦ Sequence diagram",
    "세로 방향이 시간이고, 객체 사이의 화살표가 메시지입니다. ¦ Time runs downward and arrows between objects are messages.",
    ["클래스 다이어그램 ¦ Class diagram", "클래스의 속성과 관계를 나타내는 정적 구조입니다. ¦ That shows classes and their relationships, a static structure."],
    ["유스케이스 다이어그램 ¦ Use case diagram", "사용자가 시스템으로 할 수 있는 일을 나타냅니다. ¦ That shows what users can do with the system."],
    ["배포 다이어그램 ¦ Deployment diagram", "소프트웨어가 어느 장비에 설치되는지 나타냅니다. ¦ That shows which machines the software runs on."]
  ],
  [
    "UI design", "",
    "'누구나 쉽게 이해하고 사용할 수 있어야 한다'는 UI 설계 원칙은 무엇입니까? ¦ Which UI principle says that anyone should understand and use it easily?",
    "직관성 ¦ Intuitiveness",
    "UI 설계의 네 원칙은 직관성, 유효성, 학습성, 유연성입니다. ¦ The four principles are intuitiveness, effectiveness, learnability, and flexibility.",
    ["유효성 ¦ Effectiveness", "사용자의 목적을 정확하게 달성하게 해야 한다는 원칙입니다. ¦ That is about reaching the user's goal accurately."],
    ["학습성 ¦ Learnability", "쉽게 배우고 익힐 수 있어야 한다는 원칙입니다. ¦ That is about being easy to learn and get used to."],
    ["유연성 ¦ Flexibility", "여러 상황을 받아들이고 실수를 줄여야 한다는 원칙입니다. ¦ That is about accepting varied use and limiting mistakes."]
  ],
  [
    "application design", "",
    "모듈 설계에서 바람직한 상태는 무엇입니까? ¦ What is desirable when designing modules?",
    "응집도는 높고 결합도는 낮다 ¦ High cohesion and low coupling",
    "모듈 하나는 관련된 일에 집중하고(응집도), 다른 모듈에는 적게 의존해야(결합도) 수정하기 쉽습니다. ¦ Each module should focus on related work and depend little on others, which makes change easier.",
    ["응집도는 낮고 결합도는 높다 ¦ Low cohesion and high coupling", "반대입니다. 하나를 고치면 여러 모듈이 영향을 받습니다. ¦ This is the reverse: one change affects many modules."],
    ["둘 다 높다 ¦ Both high", "결합도가 높으면 모듈을 따로 고치기 어렵습니다. ¦ High coupling makes modules hard to change alone."],
    ["둘 다 낮다 ¦ Both low", "응집도가 낮으면 관련 없는 일이 한 모듈에 섞입니다. ¦ Low cohesion mixes unrelated work in one module."]
  ],
  [
    "interface design", "{ \"id\": 1, \"name\": \"Kim\" }",
    "시스템 사이에 데이터를 주고받을 때 쓰는, 키와 값으로 이루어진 이 텍스트 형식은 무엇입니까? ¦ This text format of keys and values is used to exchange data between systems. What is it?",
    "JSON",
    "JSON은 중괄호 안에 키와 값의 쌍을 적는 가벼운 데이터 교환 형식입니다. ¦ JSON is a light exchange format that writes key-value pairs inside braces.",
    ["XML", "XML은 `<name>Kim</name>`처럼 태그로 감쌉니다. ¦ XML wraps values in tags, as in `<name>Kim</name>`."],
    ["CSV", "CSV는 값을 쉼표로 구분하며 키를 반복해 적지 않습니다. ¦ CSV separates values with commas and does not repeat keys."],
    ["YAML", "YAML은 주로 들여쓰기와 `name: Kim` 형태로 적습니다. ¦ YAML is usually written with indentation, as in `name: Kim`."]
  ],
  [
    "database design", "부서(부서코드 PK, 부서명)\n사원(사번 PK, 부서코드 ______) ¦ dept(dept_code PK, name)\nemp(emp_no PK, dept_code ______)",
    "사원의 부서코드가 부서 테이블을 가리키게 하는 키는 무엇입니까? ¦ Which key makes the employee's `dept_code` point to the department table?",
    "외래 키 ¦ Foreign key",
    "외래 키는 다른 테이블의 기본 키를 참조합니다. 없는 부서코드가 저장되는 것을 막습니다. ¦ A foreign key refers to another table's primary key and rejects codes that do not exist.",
    ["후보 키 ¦ Candidate key", "후보 키는 행을 유일하게 구별할 수 있는 최소한의 속성 집합입니다. ¦ A candidate key is a minimal set of columns that identifies a row."],
    ["대체 키 ¦ Alternate key", "대체 키는 기본 키로 선택되지 않은 후보 키입니다. ¦ An alternate key is a candidate key that was not chosen as primary."],
    ["슈퍼 키 ¦ Super key", "슈퍼 키는 유일성만 만족하는 속성 집합입니다. ¦ A super key is any set of columns that is unique."]
  ],
  [
    "SQL writing", "점수: 90, 80, 80, NULL ¦ score: 90, 80, 80, NULL",
    "`SELECT COUNT(DISTINCT 점수) FROM 성적;`의 결과는 무엇입니까? ¦ What does `SELECT COUNT(DISTINCT score) FROM grades;` return?",
    "2",
    "`DISTINCT`로 80의 중복을 없애고 `NULL`은 세지 않으므로 90과 80, 두 개입니다. ¦ `DISTINCT` removes the repeated 80 and `NULL` is not counted, leaving 90 and 80.",
    ["3", "`NULL`을 세었거나 80을 두 번 센 값입니다. ¦ That counts `NULL`, or counts 80 twice."],
    ["4", "모든 행을 세는 `COUNT(*)`의 결과입니다. ¦ That is `COUNT(*)`, which counts every row."],
    ["1", "80만 센 값입니다. 90도 서로 다른 값에 포함됩니다. ¦ That leaves out 90, which is also a distinct value."]
  ],
  [
    "programming basics", "int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i % 2 == 0) continue;\n    sum += i;\n}\nprintf(\"%d\", sum);",
    "이 C 코드의 출력은 무엇입니까? ¦ What does this C code print?",
    "9",
    "짝수를 건너뛰고 홀수 1, 3, 5만 더하므로 9입니다. ¦ Even numbers are skipped, so it adds 1, 3, and 5.",
    ["15", "1부터 5까지 모두 더한 값입니다. `continue`가 짝수를 건너뜁니다. ¦ That is the sum of 1 to 5. `continue` skips the even ones."],
    ["6", "짝수 2와 4를 더한 값입니다. 조건을 반대로 읽었습니다. ¦ That is 2 plus 4. The condition was read the wrong way round."],
    ["4", "`i`가 5일 때도 반복합니다(`i <= 5`). ¦ The loop also runs when `i` is 5, because of `i <= 5`."]
  ],
  [
    "C syntax", "int a[3] = {10, 20, 30};\nint *p = a;\nprintf(\"%d\", *(p + 1));",
    "이 코드의 출력은 무엇입니까? ¦ What does this code print?",
    "20",
    "`p`는 `a[0]`을 가리키고 `p + 1`은 다음 원소를 가리킵니다. `*`로 그 값을 읽습니다. ¦ `p` points to `a[0]`, `p + 1` to the next element, and `*` reads it.",
    ["11", "`*p + 1`의 결과입니다. 괄호가 있어서 먼저 위치를 옮깁니다. ¦ That is `*p + 1`. The parentheses move the pointer first."],
    ["10", "`*p`의 값입니다. 한 칸 옮긴 위치를 읽습니다. ¦ That is `*p`. The code reads one position further."],
    ["30", "`*(p + 2)`의 값입니다. ¦ That is `*(p + 2)`."]
  ],
  [
    "Java syntax", "class A { String hi() { return \"A\"; } }\nclass B extends A { String hi() { return \"B\"; } }\n\nA obj = new B();\nSystem.out.print(obj.hi());",
    "이 코드의 출력은 무엇입니까? ¦ What does this code print?",
    "B",
    "재정의된 메서드는 변수의 타입이 아니라 실제 객체의 타입에 따라 실행됩니다. ¦ An overridden method runs according to the actual object, not the variable's type.",
    ["A", "변수의 타입은 `A`이지만 만들어진 객체는 `B`입니다. ¦ The variable is of type `A`, but the object is a `B`."],
    ["AB", "부모의 메서드는 `super.hi()`를 호출할 때만 실행됩니다. ¦ The parent's method runs only if you call `super.hi()`."],
    ["컴파일 오류 ¦ A compile error", "자식 객체를 부모 타입의 변수에 담을 수 있습니다. ¦ A subclass object fits a variable of its parent type."]
  ],
  [
    "Python syntax", "s = 'PYTHON'\nprint(s[1:4])",
    "이 코드의 출력은 무엇입니까? ¦ What does this code print?",
    "YTH",
    "번호는 0부터 시작하고 끝 번호는 포함하지 않으므로 1, 2, 3번 글자입니다. ¦ Positions start at 0 and the end is excluded, so you get positions 1, 2, and 3.",
    ["YTHO", "끝 번호 4는 포함되지 않습니다. ¦ The end position 4 is not included."],
    ["PYT", "`s[0:3]`의 결과입니다. 1번 글자는 `Y`입니다. ¦ That is `s[0:3]`. Position 1 is `Y`."],
    ["PYTH", "`s[0:4]`의 결과입니다. 시작 번호가 1입니다. ¦ That is `s[0:4]`. The slice starts at 1."]
  ],
  [
    "operating system basics", "프로세스   P1  P2  P3\n실행 시간   6   2   4 ¦ process   P1  P2  P3\ntime       6   2   4",
    "세 프로세스가 동시에 도착했습니다. SJF 스케줄링에서 가장 먼저 실행되는 것은 무엇입니까? ¦ All three arrive together. Which runs first under SJF scheduling?",
    "P2",
    "SJF(Shortest Job First)는 실행 시간이 가장 짧은 작업을 먼저 처리합니다. ¦ SJF (Shortest Job First) picks the job with the shortest time.",
    ["P1", "도착 순서대로 처리하는 FCFS라면 P1이 먼저입니다. ¦ P1 would go first under FCFS, which follows arrival order."],
    ["P3", "실행 시간 4는 P2의 2보다 깁니다. ¦ Its time of 4 is longer than the 2 of P2."],
    ["셋이 번갈아 실행된다 ¦ They take turns", "시간을 나눠 번갈아 실행하는 방식은 라운드 로빈(RR)입니다. ¦ Taking turns in time slices is Round Robin."]
  ],
  [
    "network basics", "",
    "OSI 7계층에서 IP 주소를 사용해 경로를 정하는 계층은 무엇입니까? ¦ Which OSI layer uses IP addresses to choose a route?",
    "네트워크 계층 ¦ Network layer",
    "3계층인 네트워크 계층이 패킷의 경로를 정합니다. 라우터가 이 계층의 장비입니다. ¦ Layer 3, the network layer, routes packets. Routers work at this layer.",
    ["데이터 링크 계층 ¦ Data link layer", "2계층은 MAC 주소로 인접한 장비 사이의 전송을 맡습니다. ¦ Layer 2 moves frames between neighbors using MAC addresses."],
    ["전송 계층 ¦ Transport layer", "4계층은 포트 번호로 프로세스를 구별하며 TCP와 UDP가 있습니다. ¦ Layer 4 separates processes by port, with TCP and UDP."],
    ["응용 계층 ¦ Application layer", "7계층에는 HTTP, DNS처럼 프로그램이 직접 쓰는 프로토콜이 있습니다. ¦ Layer 7 holds protocols that programs use, such as HTTP and DNS."]
  ],
  [
    "security basics", "",
    "허가받지 않은 사람이 데이터를 바꾸지 못하게 하는 보안 요소는 무엇입니까? ¦ Which security goal keeps unauthorized people from changing data?",
    "무결성 ¦ Integrity",
    "보안의 세 요소는 기밀성, 무결성, 가용성입니다. 무결성은 데이터가 정확하게 유지되는 것입니다. ¦ The three goals are confidentiality, integrity, and availability. Integrity means data stays correct.",
    ["기밀성 ¦ Confidentiality", "기밀성은 허가받지 않은 사람이 보지 못하게 하는 것입니다. ¦ Confidentiality keeps them from seeing it."],
    ["가용성 ¦ Availability", "가용성은 필요할 때 언제든 사용할 수 있는 것입니다. ¦ Availability means it can be used when needed."],
    ["부인 방지 ¦ Non-repudiation", "부인 방지는 한 일을 나중에 하지 않았다고 말하지 못하게 하는 것입니다. ¦ Non-repudiation stops someone from denying what they did."]
  ]
];
