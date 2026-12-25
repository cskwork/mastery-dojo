import type { QuestionRow } from "@/data/questions/types";

// Follows the first subject of the official DataQ SQLD scope (understanding data modeling).
export const sqldQuestions: QuestionRow[] = [
  [
    "data modeling overview", "",
    "데이터 모델링을 가장 먼저 하는 이유로 알맞은 것은 무엇입니까? ¦ Why does a project start with data modeling?",
    "업무에서 관리할 데이터와 규칙을 먼저 합의하려고 ¦ To agree on which data and rules the business needs",
    "모델링은 현실의 업무를 단순하게 표현해 관계자가 같은 뜻으로 이해하게 하는 작업입니다. ¦ Modeling describes the real business in a simplified form so everyone shares one understanding.",
    ["SQL의 실행 속도를 측정하려고 ¦ To measure how fast SQL runs", "실행 속도는 데이터베이스를 만든 뒤에 측정합니다. ¦ Speed is measured after a database exists."],
    ["화면의 색과 배치를 정하려고 ¦ To choose screen colors and layout", "화면 설계는 별도의 작업입니다. ¦ Screen design is a separate task."],
    ["서버를 몇 대 살지 정하려고 ¦ To decide how many servers to buy", "장비 규모는 데이터 구조가 정해진 뒤에 검토합니다. ¦ Hardware is sized after the data structure is known."]
  ],
  [
    "entity", "",
    "대학의 수강 신청 업무에서 엔터티로 보기 어려운 것은 무엇입니까? ¦ This is a university enrollment system. Which one is not a good entity?",
    "학번 ¦ Student number",
    "학번은 학생을 설명하고 구별하는 값이므로 엔터티가 아니라 '학생'의 속성입니다. ¦ A student number describes and identifies a student, so it is an attribute of the student entity.",
    ["학생 ¦ Student", "학생은 여러 명이 있고 각각 관리해야 하므로 엔터티입니다. ¦ There are many students and each is managed, so this is an entity."],
    ["과목 ¦ Course", "과목도 여러 개의 인스턴스가 있는 관리 대상입니다. ¦ Courses also have many instances to manage."],
    ["수강 신청 ¦ Enrollment", "수강 신청은 업무에서 발생하는 사건이며, 사건도 엔터티가 됩니다. ¦ Enrollment is a business event, and events can be entities."]
  ],
  [
    "attribute", "",
    "생년월일로 계산해서 얻는 '나이'는 어떤 속성입니까? ¦ Age is calculated from the date of birth. What kind of attribute is it?",
    "파생 속성 ¦ Derived attribute",
    "다른 속성의 값으로 계산해 만드는 속성을 파생 속성이라고 합니다. ¦ An attribute calculated from others is a derived attribute.",
    ["기본 속성 ¦ Basic attribute", "기본 속성은 업무에서 직접 얻는 값입니다. 여기서는 생년월일이 해당합니다. ¦ A basic attribute comes directly from the business. Here that is the date of birth."],
    ["설계 속성 ¦ Designed attribute", "설계 속성은 일련번호나 코드처럼 모델링을 위해 새로 만든 값입니다. ¦ A designed attribute is made up for the model, such as a serial number or code."],
    ["외래 식별자 ¦ Foreign identifier", "다른 엔터티에서 넘어온 값이 아닙니다. ¦ It does not come from another entity."]
  ],
  [
    "relationship", "고객 1 ─── N 주문 ¦ customer 1 ─── N order",
    "이 관계를 바르게 읽은 것은 무엇입니까? ¦ Which sentence reads this relationship correctly?",
    "고객 한 명은 주문을 여러 건 할 수 있다 ¦ One customer can place many orders",
    "1:N 관계에서 1 쪽의 고객 하나가 N 쪽의 주문 여러 건과 연결됩니다. ¦ In a 1:N relationship, one customer on the 1 side links to many orders on the N side.",
    ["주문 한 건에 고객이 여러 명 있다 ¦ One order belongs to many customers", "방향이 반대입니다. 주문 한 건의 고객은 한 명입니다. ¦ That is the wrong direction. Each order has one customer."],
    ["고객마다 주문을 한 건만 할 수 있다 ¦ Each customer can place only one order", "그 경우는 1:1 관계입니다. ¦ That would be a 1:1 relationship."],
    ["고객과 주문은 서로 관계가 없다 ¦ Customers and orders are unrelated", "선으로 이어져 있으므로 관계가 있습니다. ¦ The line shows that they are related."]
  ],
  [
    "identifier", "사원(사번, 주민등록번호, 이름, 부서) ¦ employee(emp_no, national_id, name, dept)",
    "주식별자로 가장 알맞은 것은 무엇입니까? ¦ Which one is the best primary identifier?",
    "사번 ¦ emp_no",
    "주식별자는 유일하고, 비어 있지 않으며, 바뀌지 않고, 업무에서 자주 쓰는 값이어야 합니다. ¦ A primary identifier should be unique, always present, stable, and commonly used in the business.",
    ["이름 ¦ name", "같은 이름을 가진 사원이 있을 수 있습니다. ¦ Two employees can share a name."],
    ["부서 ¦ dept", "여러 사원이 같은 부서에 속하고, 부서는 바뀔 수도 있습니다. ¦ Many employees share a department, and it can change."],
    ["주민등록번호 ¦ national_id", "유일하지만 민감한 개인 정보라 식별자로 널리 쓰기에 알맞지 않습니다. ¦ It is unique, but it is sensitive personal data and a poor everyday key."]
  ],
  [
    "normalization", "수강(학번, 과목코드, 과목명, 성적)\n기본 키: (학번, 과목코드) ¦ enrollment(student_no, course_code, course_name, grade)\nprimary key: (student_no, course_code)",
    "`과목명`이 `과목코드`에만 종속될 때, 이 테이블이 만족하지 못하는 정규형은 무엇입니까? ¦ `course_name` depends only on `course_code`. Which normal form does this table fail?",
    "제2정규형 ¦ Second normal form",
    "키의 일부에만 종속되는 부분 함수 종속이 있으면 제2정규형이 아닙니다. 과목을 별도 테이블로 분리합니다. ¦ Depending on only part of the key breaks second normal form. Move courses into their own table.",
    ["제1정규형 ¦ First normal form", "각 칸에 값이 하나씩 있으므로 제1정규형은 만족합니다. ¦ Every cell holds a single value, so first normal form is met."],
    ["제3정규형만 ¦ Only third normal form", "제3정규형은 제2정규형을 만족한 뒤에 확인합니다. 여기서는 그 전 단계에서 어긋납니다. ¦ Third normal form comes after second. This table already fails the earlier step."],
    ["모두 만족한다 ¦ It satisfies all of them", "과목명이 수강 신청마다 반복되고, 이름을 바꿀 때 여러 행을 고쳐야 합니다. ¦ The course name repeats for each enrollment, so a rename touches many rows."]
  ],
  [
    "denormalization", "",
    "조회할 때마다 조인하지 않도록 주문 테이블에 고객 이름을 중복해 저장했습니다. 이때 생기는 단점은 무엇입니까? ¦ To avoid a join, you also store the customer name in the order table. What is the downside?",
    "이름이 바뀌면 여러 곳을 함께 고쳐야 한다 ¦ A name change must be updated in several places",
    "반정규화는 조회 성능을 얻는 대신 중복된 데이터를 일치시키는 부담이 생깁니다. ¦ Denormalization gains read speed but makes you keep duplicates in step.",
    ["조회가 항상 더 느려진다 ¦ Reads always get slower", "조회를 빠르게 하려고 쓰는 방법입니다. ¦ Faster reads are the reason for doing it."],
    ["기본 키를 쓸 수 없게 된다 ¦ The table can no longer have a primary key", "열을 하나 더한 것뿐이라 기본 키는 그대로입니다. ¦ Adding a column does not affect the key."],
    ["저장 공간이 줄어든다 ¦ It uses less storage", "같은 값을 더 저장하므로 공간은 늘어납니다. ¦ Storing a value again takes more space."]
  ],
  [
    "ERD reading", "고객 ──||────o<── 주문 ¦ customer ──||────o<── order",
    "IE(까마귀발) 표기에서 주문 쪽의 `o<`가 뜻하는 것은 무엇입니까? ¦ In crow's foot notation, what does `o<` on the order side mean?",
    "0건 이상 ¦ Zero or more",
    "`o`는 없어도 된다는 뜻이고, 까마귀발(`<`)은 여러 개일 수 있다는 뜻입니다. ¦ The `o` means it may be absent and the crow's foot means there may be many.",
    ["정확히 1건 ¦ Exactly one", "정확히 1건은 세로줄 두 개(`||`)로 표시합니다. ¦ Exactly one is drawn as two bars, `||`."],
    ["1건 이상 ¦ One or more", "1건 이상이면 `o` 대신 세로줄(`|`)을 씁니다. ¦ One or more uses a bar instead of the `o`."],
    ["0건 또는 1건 ¦ Zero or one", "여러 개를 뜻하는 까마귀발이 있으므로 1건으로 제한되지 않습니다. ¦ The crow's foot allows many, so it is not limited to one."]
  ],
  [
    "cardinality", "학생 ─── 동아리 ¦ student ─── club",
    "학생은 여러 동아리에 들 수 있고 동아리에도 여러 학생이 있습니다. 관계 차수는 무엇입니까? ¦ A student can join many clubs and a club has many students. What is the cardinality?",
    "M:N",
    "양쪽 모두 여러 개이면 M:N입니다. 실제 테이블에서는 '동아리 가입' 같은 중간 엔터티로 풀어냅니다. ¦ Many on both sides is M:N. Tables resolve it with a middle entity such as club membership.",
    ["1:N", "학생이 동아리를 하나만 들 수 있을 때의 차수입니다. ¦ That would fit if a student could join only one club."],
    ["1:1", "양쪽이 모두 하나씩만 연결될 때의 차수입니다. ¦ That would need one on each side."],
    ["N:1", "한쪽이 하나로 제한될 때의 차수입니다. 여기에는 제한이 없습니다. ¦ That limits one side to one. There is no such limit here."]
  ],
  [
    "optionality", "",
    "'회원은 주문이 없을 수도 있지만, 주문에는 반드시 회원이 있어야 한다.' 회원에게 주문은 어떤 참여입니까? ¦ A member may have no orders, but every order must have a member. From the member's side, what is the order?",
    "선택 참여 ¦ Optional",
    "없어도 되는 쪽은 선택 참여이고, 반드시 있어야 하는 쪽은 필수 참여입니다. ¦ What may be missing is optional. What must exist is mandatory.",
    ["필수 참여 ¦ Mandatory", "주문에게 회원은 필수이지만, 회원에게 주문은 필수가 아닙니다. ¦ The member is mandatory for an order, not the other way round."],
    ["배타 참여 ¦ Exclusive", "배타는 여러 관계 중 하나만 성립할 때 쓰는 말입니다. ¦ Exclusive means only one of several relationships can hold."],
    ["관계없음 ¦ None", "주문이 0건일 수 있을 뿐 관계는 존재합니다. ¦ There may be zero orders, but the relationship exists."]
  ],
  [
    "transaction modeling", "1. 계좌 A에서 100을 뺀다\n2. 계좌 B에 100을 더한다 ¦ 1. subtract 100 from account A\n2. add 100 to account B",
    "계좌 이체에서 두 작업을 하나의 트랜잭션으로 묶는 이유는 무엇입니까? ¦ In a bank transfer, why are both updates one transaction?",
    "한쪽만 반영되는 일을 막으려고 ¦ So that one can never happen without the other",
    "트랜잭션은 모두 성공하거나 모두 취소되어야 합니다. 이 성질을 원자성이라고 합니다. ¦ A transaction succeeds as a whole or is cancelled as a whole. This is atomicity.",
    ["두 계좌를 동시에 조회하려고 ¦ To read both accounts at once", "조회가 아니라 변경을 함께 묶는 것입니다. ¦ The point is grouping changes, not reads."],
    ["SQL 문장의 수를 줄이려고 ¦ To write fewer SQL statements", "문장의 수는 그대로 두 개입니다. ¦ There are still two statements."],
    ["이체 수수료를 계산하려고 ¦ To calculate a fee", "수수료 계산은 업무 규칙이며 트랜잭션의 목적이 아닙니다. ¦ Fees are a business rule, not the purpose of a transaction."]
  ],
  [
    "NULL attributes", "급여: 100, 200, NULL ¦ salary: 100, 200, NULL",
    "`AVG(급여)`의 결과는 무엇입니까? ¦ What does `AVG(salary)` return?",
    "150",
    "집계 함수는 `NULL`을 제외합니다. 합계 300을 행 3개가 아니라 값이 있는 2개로 나눕니다. ¦ Aggregates skip `NULL`. The sum of 300 is divided by the 2 known values, not by 3 rows.",
    ["100", "`NULL`을 0으로 보고 3으로 나눈 값입니다. `NULL`은 0이 아닙니다. ¦ That treats `NULL` as 0 and divides by 3. `NULL` is not 0."],
    ["NULL", "덧셈에서는 `NULL`이 결과를 `NULL`로 만들지만 집계 함수는 제외하고 계산합니다. ¦ A plain `+` with `NULL` gives `NULL`, but aggregates leave it out."],
    ["300", "300은 합계(`SUM`)입니다. ¦ 300 is the `SUM`."]
  ],
  [
    "natural key", "",
    "다음 중 본질 식별자(자연키)는 무엇입니까? ¦ Which of these is a natural key?",
    "도서의 ISBN ¦ The ISBN of a book",
    "ISBN은 업무에 원래 있는 값입니다. 시스템이 편의를 위해 만든 값이 아닙니다. ¦ An ISBN already exists in the business. The system did not invent it.",
    ["자동 증가하는 일련번호 ¦ An auto-increment number", "시스템이 만든 값이므로 인조 식별자(대리키)입니다. ¦ The system creates it, so it is a surrogate key."],
    ["무작위 UUID ¦ A random UUID", "업무적인 의미가 없는 인조 식별자입니다. ¦ It has no business meaning, so it is a surrogate key."],
    ["행의 저장 위치 ¦ The physical position of the row", "저장 위치는 바뀔 수 있어서 식별자로 쓰지 않습니다. ¦ A storage position can change, so it does not identify a row."]
  ],
  [
    "surrogate key", "주문상세(주문번호, 상품번호, 배송지, 옵션, ...) ¦ order_item(order_no, product_no, address, option, ...)",
    "식별자가 너무 길어져 `상세번호`라는 일련번호를 새로 만들었습니다. 함께 확인해야 할 점은 무엇입니까? ¦ The key became too long, so you add a serial `item_no`. What must you still check?",
    "같은 주문 내용이 중복으로 저장되지 않는지 ¦ That the same item is not stored twice",
    "대리키는 항상 새 값이라 업무상 중복을 막지 못합니다. 원래의 열에는 유일성 제약을 따로 둡니다. ¦ A surrogate key is always new, so it cannot stop business duplicates. Keep a unique constraint on the original columns.",
    ["일련번호가 상품 이름과 같은지 ¦ That the number matches the product name", "대리키에는 업무적인 의미가 없습니다. ¦ A surrogate key carries no business meaning."],
    ["모든 조인을 없앴는지 ¦ That all joins are gone", "대리키는 조인을 단순하게 만들 뿐 없애지 않습니다. ¦ It simplifies joins but does not remove them."],
    ["일련번호가 매일 바뀌는지 ¦ That the number changes daily", "식별자는 바뀌지 않아야 합니다. ¦ An identifier must stay the same."]
  ],
  [
    "domain integrity", "grade CHAR(1) CHECK (grade IN ('A', 'B', 'C'))",
    "이 제약이 지키는 것은 무엇입니까? ¦ What does this constraint protect?",
    "도메인 무결성 ¦ Domain integrity",
    "도메인은 한 속성이 가질 수 있는 값의 범위입니다. 범위를 벗어난 값은 저장되지 않습니다. ¦ A domain is the set of values an attribute may hold. Anything else is rejected.",
    ["참조 무결성 ¦ Referential integrity", "참조 무결성은 외래 키가 실제로 있는 행을 가리키게 하는 규칙입니다. ¦ That makes foreign keys point to rows that exist."],
    ["개체 무결성 ¦ Entity integrity", "개체 무결성은 기본 키가 유일하고 비어 있지 않아야 한다는 규칙입니다. ¦ That requires primary keys to be unique and not null."],
    ["트랜잭션 격리성 ¦ Transaction isolation", "격리성은 동시에 실행되는 트랜잭션 사이의 성질입니다. ¦ Isolation concerns transactions that run at the same time."]
  ],
  [
    "logical model", "",
    "논리적 데이터 모델링 단계에서 하는 일은 무엇입니까? ¦ What do you do during logical data modeling?",
    "속성, 식별자, 관계를 모두 정의하고 정규화한다 ¦ Define all attributes, identifiers, and relationships, and normalize them",
    "논리 모델은 특정 DBMS에 매이지 않고 데이터의 구조를 완성하는 단계입니다. ¦ The logical model completes the structure without tying it to a particular DBMS.",
    ["인덱스와 저장 공간을 설계한다 ¦ Design indexes and storage", "물리적 모델링에서 하는 일입니다. ¦ That belongs to physical modeling."],
    ["핵심 엔터티만 넓게 그린다 ¦ Sketch only the main entities", "추상화 수준이 높은 개념적 모델링에서 하는 일입니다. ¦ That is conceptual modeling, the most abstract step."],
    ["SQL의 실행 계획을 조정한다 ¦ Tune SQL execution plans", "데이터베이스를 만든 뒤의 튜닝 작업입니다. ¦ That is tuning, done once the database exists."]
  ],
  [
    "physical model", "",
    "다음 중 물리적 모델링에서 결정하는 것은 무엇입니까? ¦ Which of these is decided in physical modeling?",
    "열의 데이터 타입과 인덱스 ¦ Column data types and indexes",
    "물리 모델은 사용할 DBMS에 맞춰 테이블, 타입, 인덱스, 저장 방식을 정합니다. ¦ The physical model sets tables, types, indexes, and storage for the chosen DBMS.",
    ["업무에 어떤 엔터티가 있는지 ¦ Which entities the business has", "개념적 모델링에서 먼저 정합니다. ¦ That is settled earlier, in conceptual modeling."],
    ["엔터티 사이의 관계 차수 ¦ The cardinality between entities", "논리적 모델링까지의 단계에서 정합니다. ¦ That is settled by the end of logical modeling."],
    ["시스템을 만들지 여부 ¦ Whether to build the system", "모델링을 시작하기 전에 정하는 일입니다. ¦ That is decided before modeling begins."]
  ],
  [
    "model quality", "customer.address\ndelivery.customer_address",
    "같은 고객 주소가 두 테이블에 서로 다르게 저장되어 있습니다. 어떤 문제입니까? ¦ The same customer address is stored differently in two tables. What is wrong?",
    "중복 때문에 일관성이 깨졌다 ¦ Duplication has broken consistency",
    "같은 사실은 한 곳에만 저장해야 서로 다른 값이 생기지 않습니다. ¦ Storing a fact once is what keeps its values from drifting apart.",
    ["정규화를 지나치게 했다 ¦ It was normalized too much", "정규화를 하면 이런 중복이 줄어듭니다. ¦ Normalizing would reduce this duplication."],
    ["인덱스가 부족하다 ¦ An index is missing", "인덱스는 조회 속도를 바꿀 뿐 값을 일치시키지 않습니다. ¦ An index affects speed, not whether values agree."],
    ["기본 키가 너무 짧다 ¦ The primary key is too short", "키의 길이와 관계없는 문제입니다. ¦ The length of the key is unrelated."]
  ]
];
