import type { QuestionRow } from "@/data/questions/types";

// Checked against the Apache Flink concepts, DataStream API, and operations documentation.
export const flinkQuestions: QuestionRow[] = [
  [
    "DataStream API", "",
    "이벤트마다 직접 상태를 읽고 타이머를 걸어야 합니다. 어떤 API가 알맞습니까? ¦ You need to read state and set timers yourself for each event. Which API fits?",
    "DataStream API",
    "DataStream API는 레코드 하나하나와 상태, 시간을 코드로 직접 다룹니다. ¦ The DataStream API gives code-level control over records, state, and time.",
    ["Flink SQL", "SQL은 무엇을 원하는지만 적고 상태는 Flink가 알아서 관리합니다. ¦ With SQL you state what you want and Flink manages the state."],
    ["Table API", "테이블 단위의 연산이며 타이머를 직접 걸지 않습니다. ¦ It works on whole tables and has no user-set timers."],
    ["REST API", "작업의 상태를 조회하고 관리하는 용도입니다. ¦ That is for monitoring and managing jobs."]
  ],
  [
    "Table API", "orders.groupBy($(\"city\"))\n      .select($(\"city\"), $(\"amount\").sum())",
    "이 코드는 어떤 API로 작성했습니까? ¦ Which API is this code written in?",
    "Table API",
    "SQL 문자열 대신 메서드로 `groupBy`, `select` 같은 관계형 연산을 표현합니다. ¦ It expresses relational operations such as `groupBy` and `select` as methods instead of SQL text.",
    ["DataStream API", "DataStream에서는 `keyBy`와 `map` 같은 연산을 레코드 단위로 씁니다. ¦ DataStream code uses record-level steps such as `keyBy` and `map`."],
    ["Flink SQL", "SQL이라면 `SELECT city, SUM(amount) ...` 문장으로 적습니다. ¦ In SQL this would be a `SELECT city, SUM(amount) ...` statement."],
    ["State Processor API", "저장된 세이브포인트의 상태를 읽고 고치는 API입니다. ¦ That one reads and edits state in savepoints."]
  ],
  [
    "Flink SQL", "SELECT city, COUNT(*) FROM orders GROUP BY city;",
    "`orders`가 끝없이 들어오는 스트림일 때 이 쿼리는 어떻게 동작합니까? ¦ `orders` is an endless stream. How does this query behave?",
    "새 주문이 올 때마다 결과를 계속 갱신한다 ¦ It keeps updating the counts as orders arrive",
    "Flink는 스트림을 계속 바뀌는 동적 테이블로 보고, 결과도 계속 고칩니다. ¦ Flink treats the stream as a changing table and keeps revising the result.",
    ["한 번 계산하고 종료한다 ¦ It computes once and stops", "끝이 있는 배치 데이터일 때의 동작입니다. ¦ That is how it behaves on bounded batch data."],
    ["스트림이 끝날 때까지 아무 결과도 없다 ¦ It shows nothing until the stream ends", "끝나지 않는 스트림도 중간 결과를 계속 내보냅니다. ¦ Results are emitted along the way even if the stream never ends."],
    ["`GROUP BY`를 쓸 수 없어 오류가 난다 ¦ It fails because GROUP BY is not allowed", "스트림에서도 `GROUP BY`를 쓸 수 있습니다. ¦ `GROUP BY` works on streams."]
  ],
  [
    "event time", "클릭한 시각 10:00\n도착한 시각 10:07 ¦ clicked at 10:00\narrived at 10:07",
    "'10시~10시 5분의 클릭 수'를 이벤트 시간으로 셀 때 이 클릭은 어떻게 됩니까? ¦ You count clicks from 10:00 to 10:05 by event time. What about this click?",
    "10시~10시 5분 구간에 포함된다 ¦ It belongs to the 10:00 to 10:05 window",
    "이벤트 시간은 도착한 때가 아니라 이벤트가 실제로 생긴 시각을 씁니다. 다만 워터마크가 이 지연을 허용해야 합니다. ¦ Event time uses when it happened, not when it arrived. The watermark must allow for this much delay.",
    ["10시 5분~10시 10분 구간에 포함된다 ¦ It belongs to 10:05 to 10:10", "도착한 시각을 기준으로 하는 처리 시간일 때의 결과입니다. ¦ That is the result with processing time, which uses the arrival."],
    ["두 구간에 모두 포함된다 ¦ It counts in both", "겹치지 않는 구간에서는 한 번만 셉니다. ¦ With non-overlapping windows it counts once."],
    ["시각이 달라서 항상 버려진다 ¦ It is always dropped", "늦게 온 이벤트를 다루려고 이벤트 시간과 워터마크를 씁니다. ¦ Handling late arrivals is the reason event time and watermarks exist."]
  ],
  [
    "processing time", "",
    "처리 시간(processing time)을 쓰면 생기는 단점은 무엇입니까? ¦ What is the drawback of processing time?",
    "같은 데이터를 다시 처리하면 결과가 달라질 수 있다 ¦ Reprocessing the same data can give a different result",
    "처리하는 컴퓨터의 시계를 기준으로 하므로 도착이 늦거나 다시 실행하면 다른 구간에 들어갑니다. ¦ It follows the machine's clock, so delays or a rerun put events into other windows.",
    ["워터마크를 직접 만들어야 한다 ¦ You must create watermarks", "처리 시간에는 워터마크가 필요 없습니다. 이벤트 시간에 필요합니다. ¦ Watermarks are for event time. Processing time needs none."],
    ["지연이 가장 길다 ¦ It has the highest latency", "늦은 이벤트를 기다리지 않으므로 오히려 가장 빠릅니다. ¦ It never waits for late events, so it is the fastest."],
    ["윈도우를 쓸 수 없다 ¦ Windows cannot be used", "처리 시간 윈도우도 있습니다. ¦ Processing-time windows exist."]
  ],
  [
    "watermarks", "Watermark(10:05)",
    "이 워터마크가 Flink에 알려 주는 것은 무엇입니까? ¦ What does this watermark tell Flink?",
    "10시 5분까지의 이벤트는 거의 다 도착했다 ¦ Events up to 10:05 are expected to have arrived",
    "워터마크를 받으면 10시 5분에 끝나는 구간을 계산해도 된다고 판단합니다. ¦ With it, Flink considers windows that end by 10:05 ready to compute.",
    ["지금 시각이 10시 5분이다 ¦ The current time is 10:05", "실제 시계가 아니라 이벤트 시간이 얼마나 진행되었는지를 나타냅니다. ¦ It shows how far event time has progressed, not the wall clock."],
    ["10시 5분에 작업을 멈춘다 ¦ The job stops at 10:05", "워터마크는 작업을 멈추지 않습니다. ¦ Watermarks do not stop jobs."],
    ["10시 5분에 체크포인트를 만든다 ¦ A checkpoint is taken at 10:05", "체크포인트는 배리어(barrier)라는 다른 신호로 진행합니다. ¦ Checkpoints use a different signal called a barrier."]
  ],
  [
    "source", "env.fromSource(kafkaSource, watermarks, \"orders\")\n   .map(...)\n   .sinkTo(fileSink);",
    "이 작업에서 데이터가 들어오는 곳은 무엇입니까? ¦ Where does the data enter this job?",
    "kafkaSource",
    "소스는 외부 시스템의 데이터를 작업으로 가져옵니다. ¦ A source brings data from an outside system into the job.",
    ["fileSink", "싱크는 결과를 내보내는 곳입니다. ¦ A sink is where results leave."],
    ["map", "`map`은 들어온 레코드를 변환합니다. ¦ `map` transforms records that are already inside."],
    ["watermarks", "워터마크 전략은 이벤트 시간을 정하는 규칙입니다. ¦ The watermark strategy defines event time."]
  ],
  [
    "sink", "",
    "집계한 결과를 Kafka 토픽으로 내보내려면 파이프라인의 끝에 무엇을 붙입니까? ¦ What do you attach to the end of the pipeline to send results to a Kafka topic?",
    ".sinkTo(kafkaSink)",
    "싱크는 처리한 결과를 외부 시스템에 씁니다. 싱크가 없으면 결과가 밖으로 나가지 않습니다. ¦ A sink writes results to an outside system. Without one, nothing leaves the job.",
    [".fromSource(kafkaSource)", "소스는 데이터를 읽는 쪽이며 파이프라인의 시작에 있습니다. ¦ A source reads data and sits at the beginning."],
    [".keyBy(kafka)", "`keyBy`는 작업 안에서 데이터를 키별로 나눕니다. ¦ `keyBy` splits data by key inside the job."],
    [".window(kafka)", "윈도우는 레코드를 구간으로 묶습니다. ¦ A window groups records into ranges."]
  ],
  [
    "keyed streams", "clicks.keyBy(c -> c.userId)",
    "`keyBy` 다음에 상태를 쓰면 어떻게 저장됩니까? ¦ How is state stored after this `keyBy`?",
    "사용자마다 따로 저장된다 ¦ Separately for each user",
    "같은 키의 레코드는 같은 서브태스크로 가고, 상태도 키별로 나뉩니다. ¦ Records with the same key go to the same subtask, and state is split by key.",
    ["모든 사용자가 하나를 함께 쓴다 ¦ One value shared by all users", "그러려면 키를 나누지 않아야 합니다. ¦ That would require not splitting by key."],
    ["레코드마다 새로 만들어진다 ¦ A new one for every record", "같은 사용자의 다음 레코드에서도 이전 상태를 읽을 수 있습니다. ¦ The next record of that user still sees the earlier state."],
    ["`userId` 순서로 정렬된 목록에 저장된다 ¦ In a list sorted by userId", "`keyBy`는 나눌 뿐 정렬하지 않습니다. ¦ `keyBy` splits. It does not sort."]
  ],
  [
    "map filter flatMap", "\"a b c\"  →  \"a\", \"b\", \"c\"",
    "문장 하나를 단어 여러 개로 나누기에 알맞은 연산은 무엇입니까? ¦ Which operation turns one sentence into several words?",
    "flatMap",
    "`flatMap`은 레코드 하나에서 0개, 1개, 여러 개를 내보낼 수 있습니다. ¦ `flatMap` can emit zero, one, or many records for each input.",
    ["map", "`map`은 레코드 하나를 정확히 하나로 바꿉니다. ¦ `map` turns each record into exactly one."],
    ["filter", "`filter`는 레코드를 남기거나 버릴 뿐 바꾸지 않습니다. ¦ `filter` keeps or drops records without changing them."],
    ["keyBy", "`keyBy`는 키별로 나누기만 합니다. ¦ `keyBy` only partitions by key."]
  ],
  [
    "windows", "",
    "'최근 10분의 평균을 1분마다' 계산하려면 어떤 윈도우를 씁니까? ¦ You want the average of the last 10 minutes, updated every minute. Which window?",
    "길이 10분, 간격 1분의 슬라이딩 윈도우 ¦ Sliding window: size 10 minutes, slide 1 minute",
    "슬라이딩 윈도우는 구간이 겹치므로 한 이벤트가 여러 구간에 들어갑니다. ¦ Sliding windows overlap, so one event belongs to several of them.",
    ["길이 10분의 텀블링 윈도우 ¦ Tumbling window of 10 minutes", "텀블링은 겹치지 않아 10분에 한 번만 결과가 나옵니다. ¦ Tumbling windows do not overlap and report once every 10 minutes."],
    ["길이 1분의 텀블링 윈도우 ¦ Tumbling window of 1 minute", "1분마다 나오지만 최근 1분의 값만 봅니다. ¦ It reports every minute but covers only that minute."],
    ["간격 10분의 세션 윈도우 ¦ Session window with a 10-minute gap", "세션 윈도우는 10분 동안 이벤트가 없을 때 끝납니다. ¦ A session window ends when nothing arrives for 10 minutes."]
  ],
  [
    "process function", "",
    "'주문한 뒤 30분 안에 결제하지 않으면 알림'을 만들려고 합니다. 무엇이 필요합니까? ¦ You want an alert if an order is not paid within 30 minutes. What do you need?",
    "키별 상태와 타이머가 있는 KeyedProcessFunction ¦ A KeyedProcessFunction with keyed state and a timer",
    "주문을 상태에 적고 30분 뒤 타이머를 겁니다. 결제가 오면 타이머를 지웁니다. ¦ Store the order in state and set a timer for 30 minutes. Delete the timer when the payment arrives.",
    ["filter", "`filter`는 레코드가 들어올 때만 실행되어 '오지 않은 것'을 알 수 없습니다. ¦ `filter` runs only when a record comes in, so it cannot notice a missing one."],
    ["map과 Thread.sleep ¦ map with Thread.sleep", "기다리는 동안 다른 레코드의 처리까지 멈춥니다. ¦ Sleeping would block every other record too."],
    ["병렬도 30 ¦ A parallelism of 30", "병렬도는 처리량을 바꿀 뿐 시간을 재지 않습니다. ¦ Parallelism changes throughput and measures no time."]
  ],
  [
    "parallelism", "source (parallelism 3)  ←  Kafka topic (3 partitions)",
    "소스의 병렬도를 6으로 올리면 어떻게 됩니까? ¦ What happens if you raise the source parallelism to 6?",
    "서브태스크 3개는 읽을 파티션이 없다 ¦ Three subtasks have no partition to read",
    "파티션 하나는 서브태스크 하나만 읽습니다. 더 빨리 읽으려면 파티션도 늘려야 합니다. ¦ Each partition is read by one subtask. Reading faster needs more partitions too.",
    ["읽는 속도가 두 배가 된다 ¦ Reading becomes twice as fast", "파티션이 3개이므로 동시에 읽는 서브태스크도 3개입니다. ¦ With 3 partitions, only 3 subtasks can read at once."],
    ["Kafka 파티션이 6개로 늘어난다 ¦ The topic grows to 6 partitions", "Flink는 토픽의 파티션 수를 바꾸지 않습니다. ¦ Flink does not change the topic."],
    ["같은 레코드를 두 번 읽는다 ¦ Every record is read twice", "파티션은 겹치지 않게 배정됩니다. ¦ Partitions are assigned without overlap."]
  ],
  [
    "task slots", "TaskManager x 2\ntaskmanager.numberOfTaskSlots: 4",
    "기본 설정에서 이 클러스터가 실행할 수 있는 작업 하나의 최대 병렬도는 얼마입니까? ¦ With default settings, what is the highest parallelism one job can have on this cluster?",
    "8",
    "슬롯은 2 × 4로 8개입니다. 기본 설정에서는 연산자들이 슬롯을 함께 쓰므로 병렬도만큼의 슬롯이 필요합니다. ¦ There are 2 × 4 = 8 slots. By default operators share slots, so a job needs as many slots as its parallelism.",
    ["4", "4는 TaskManager 하나의 슬롯 수입니다. ¦ 4 is the number of slots in one TaskManager."],
    ["2", "2는 TaskManager의 수입니다. ¦ 2 is the number of TaskManagers."],
    ["6", "2와 4를 더하지 않고 곱합니다. ¦ Multiply 2 and 4 instead of adding them."]
  ],
  [
    "checkpoints", "env.enableCheckpointing(60_000);",
    "작업이 실패한 뒤 Flink는 어디서부터 다시 시작합니까? ¦ After a failure, where does Flink resume?",
    "마지막으로 완료된 체크포인트 ¦ The last completed checkpoint",
    "60초마다 상태와 읽은 위치를 함께 저장합니다. 복구할 때 둘 다 되돌리므로 결과가 맞습니다. ¦ State and read positions are saved together every 60 seconds and restored together.",
    ["항상 스트림의 처음 ¦ Always the start of the stream", "체크포인트가 없다면 저장된 상태를 이어받을 수 없습니다. 여기서는 켜져 있습니다. ¦ That is a risk without checkpoints. Here they are on."],
    ["실패한 바로 그 레코드 ¦ Exactly the record that failed", "마지막 체크포인트 이후의 레코드는 다시 읽습니다. ¦ Records after the last checkpoint are read again."],
    ["60초 뒤의 최신 데이터 ¦ The newest data after 60 seconds", "중간 데이터를 건너뛰지 않습니다. ¦ Nothing in between is skipped."]
  ],
  [
    "savepoints", "",
    "작업의 코드를 고쳐 새 버전으로 바꾸려고 합니다. 상태를 유지하는 방법은 무엇입니까? ¦ You want to deploy a new version of a job. How do you keep its state?",
    "세이브포인트를 만들고 멈춘 뒤, 거기서 새 버전을 시작한다 ¦ Stop with a savepoint and start the new version from it",
    "세이브포인트는 사람이 원할 때 만드는 저장 지점이라 업그레이드나 이전에 씁니다. ¦ A savepoint is taken on request, which suits upgrades and moves.",
    ["그냥 취소하고 새로 시작한다 ¦ Cancel it and start fresh", "상태를 지정하지 않고 시작하면 처음부터 다시 쌓아야 합니다. ¦ Starting without a snapshot means rebuilding the state."],
    ["병렬도를 0으로 낮춘다 ¦ Set the parallelism to 0", "병렬도는 1 이상이어야 하며 상태를 저장하지도 않습니다. ¦ Parallelism must be at least 1, and it saves nothing."],
    ["워터마크를 멈춘다 ¦ Stop the watermarks", "워터마크는 시간의 진행을 알릴 뿐 상태를 저장하지 않습니다. ¦ Watermarks signal time. They do not store state."]
  ],
  [
    "stateful functions", "",
    "다음 중 이전 레코드를 기억하는 상태가 필요한 일은 무엇입니까? ¦ Which task needs state, a memory of earlier records?",
    "사용자별 누적 구매 금액 계산 ¦ A running purchase total per user",
    "누적값을 구하려면 지금까지의 합을 저장해 두고 새 금액을 더해야 합니다. ¦ A running total must remember the sum so far and add each new amount.",
    ["금액의 단위를 원에서 달러로 고정 환산 ¦ Converting won to dollars at a fixed rate", "레코드 하나만 보면 계산할 수 있습니다. ¦ Each record can be converted on its own."],
    ["금액이 음수인 레코드 제거 ¦ Dropping records with a negative amount", "그 레코드의 값만 확인하면 됩니다. ¦ Only that record's value matters."],
    ["이메일을 소문자로 변환 ¦ Turning emails into lower case", "다른 레코드의 정보가 필요 없습니다. ¦ No other record is involved."]
  ],
  [
    "connector basics", "java.lang.ClassNotFoundException: ...KafkaSource",
    "로컬에서는 되던 작업이 클러스터에서 이 오류를 냅니다. 가장 먼저 확인할 것은 무엇입니까? ¦ The job worked locally but fails like this on the cluster. What do you check first?",
    "커넥터 라이브러리가 작업 JAR에 들어 있는지 ¦ Whether the connector library is inside the job JAR",
    "Kafka 같은 커넥터는 Flink 배포판에 들어 있지 않으므로 작업과 함께 묶어야 합니다. ¦ Connectors such as Kafka are not part of the Flink distribution and must be shipped with the job.",
    ["Kafka 토픽의 파티션 수 ¦ The number of Kafka partitions", "클래스를 찾지 못한 오류이며 토픽에 연결하기 전 단계입니다. ¦ The class is missing. The topic has not even been contacted."],
    ["체크포인트의 간격 ¦ The checkpoint interval", "체크포인트 설정은 클래스를 찾는 일과 관계없습니다. ¦ Checkpointing has nothing to do with loading classes."],
    ["워터마크의 지연 시간 ¦ The watermark delay", "워터마크는 실행된 뒤에 이벤트 시간을 다루는 설정입니다. ¦ Watermarks matter only once the job is running."]
  ]
];
