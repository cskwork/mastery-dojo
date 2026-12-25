import type { QuestionRow } from "@/data/questions/types";

// Checked against the Apache Kafka documentation.
export const kafkaQuestions: QuestionRow[] = [
  [
    "broker", "",
    "브로커 3대로 된 클러스터에서 브로커가 하는 일은 무엇입니까? ¦ In a cluster of three brokers, what does a broker do?",
    "파티션을 저장하고 읽기와 쓰기 요청을 처리한다 ¦ It stores partitions and serves reads and writes",
    "브로커는 Kafka 서버입니다. 토픽의 파티션을 여러 브로커가 나눠 저장합니다. ¦ A broker is a Kafka server. The partitions of a topic are spread over the brokers.",
    ["이벤트를 만들어 보낸다 ¦ It creates and sends events", "이벤트를 보내는 쪽은 프로듀서입니다. ¦ Sending events is the producer's job."],
    ["읽은 이벤트로 업무를 처리한다 ¦ It runs business logic on events", "이벤트를 읽어 처리하는 쪽은 컨슈머입니다. ¦ Processing events is the consumer's job."],
    ["이벤트의 스키마를 설계한다 ¦ It designs event schemas", "브로커는 내용을 해석하지 않고 바이트로 저장합니다. ¦ A broker stores bytes and does not interpret them."]
  ],
  [
    "topic", "",
    "주문 이벤트를 배송팀과 분석팀이 모두 읽어야 합니다. 토픽을 어떻게 준비합니까? ¦ Both the shipping team and the analytics team need order events. How do you set up topics?",
    "`orders` 토픽 하나를 두 팀이 각자 읽는다 ¦ One orders topic that both teams read independently",
    "읽어도 레코드가 사라지지 않으므로, 컨슈머 그룹을 다르게 하면 각자 모든 이벤트를 받습니다. ¦ Reading does not remove records, so each team gets everything by using its own consumer group.",
    ["팀마다 토픽을 만들어 두 번 보낸다 ¦ A topic per team, sending each event twice", "같은 데이터를 두 번 저장하게 되고 두 토픽이 어긋날 수 있습니다. ¦ That stores the data twice, and the copies can drift apart."],
    ["먼저 읽은 팀이 다른 팀에 전달한다 ¦ The first team to read passes them on", "Kafka에서는 한 팀이 읽어도 다른 팀이 그대로 읽을 수 있습니다. ¦ In Kafka, one team's reading does not affect the other."],
    ["이벤트마다 토픽을 새로 만든다 ¦ A new topic for every event", "토픽은 같은 종류의 이벤트를 모으는 단위입니다. ¦ A topic groups events of one kind."]
  ],
  [
    "partition", "topic: orders (partitions 0, 1, 2)",
    "이 토픽에서 순서가 보장되는 범위는 무엇입니까? ¦ Within which scope is order guaranteed in this topic?",
    "같은 파티션 안 ¦ Inside one partition",
    "각 파티션은 순서대로 쌓이는 로그입니다. 서로 다른 파티션 사이의 순서는 보장되지 않습니다. ¦ Each partition is an ordered log. Nothing is promised between partitions.",
    ["토픽 전체 ¦ Across the whole topic", "파티션이 하나일 때만 가능합니다. ¦ That holds only with a single partition."],
    ["같은 브로커 안 ¦ Inside one broker", "브로커 하나가 여러 파티션을 가질 수 있고, 그 사이의 순서는 보장되지 않습니다. ¦ One broker can hold several partitions with no order between them."],
    ["어디에서도 보장되지 않는다 ¦ Nowhere", "파티션 안에서는 저장된 순서대로 읽습니다. ¦ Within a partition, records are read in stored order."]
  ],
  [
    "offset", "partition 0:  [0] [1] [2] [3]",
    "컨슈머가 오프셋 2까지 처리했습니다. 다음에 읽을 오프셋은 무엇입니까? ¦ A consumer has processed up to offset 2. Which offset does it read next?",
    "3",
    "오프셋은 파티션 안에서 레코드의 위치입니다. 하나씩 커지므로 다음은 3입니다. ¦ An offset is a record's position in its partition. It goes up one by one, so 3 is next.",
    ["2", "2는 이미 처리한 위치입니다. ¦ 2 has already been processed."],
    ["0", "처음부터 다시 읽도록 위치를 옮겼을 때만 0입니다. ¦ 0 is next only if you reset to the beginning."],
    ["컨슈머마다 무작위 ¦ Random for each consumer", "컨슈머는 순서대로 읽습니다. ¦ Consumers read in order."]
  ],
  [
    "record key and value", "",
    "같은 주문의 이벤트가 항상 순서대로 처리되게 하려면 어떻게 합니까? ¦ How do you keep the events of one order in sequence?",
    "주문 번호를 레코드의 키로 쓴다 ¦ Use the order number as the record key",
    "기본 설정에서 키가 같으면 같은 파티션으로 가고, 파티션 안에서는 순서가 유지됩니다. ¦ By default, equal keys go to the same partition, and a partition keeps its order.",
    ["주문 번호를 값에만 넣는다 ¦ Put the order number only in the value", "값은 파티션을 고르는 데 쓰이지 않습니다. ¦ The value plays no part in choosing the partition."],
    ["키를 비워 둔다 ¦ Leave the key empty", "키가 없으면 여러 파티션에 나뉘어 저장됩니다. ¦ Without a key, records are spread over partitions."],
    ["파티션을 최대한 늘린다 ¦ Add as many partitions as possible", "파티션을 늘려도 같은 주문이 한곳에 모이지는 않습니다. ¦ More partitions do not bring one order's events together."]
  ],
  [
    "producer", "ProducerRecord<>(\"orders\", \"42\", \"paid\")",
    "세 값은 순서대로 무엇입니까? ¦ What are the three values, in order?",
    "토픽, 키, 값 ¦ Topic, key, value",
    "`orders` 토픽에 키가 `42`이고 값이 `paid`인 레코드를 보냅니다. ¦ It sends a record with key `42` and value `paid` to the `orders` topic.",
    ["토픽, 파티션, 값 ¦ Topic, partition, value", "파티션을 직접 정하려면 숫자를 받는 다른 생성자를 씁니다. ¦ Choosing a partition uses another constructor with a number."],
    ["그룹, 키, 값 ¦ Group, key, value", "그룹은 컨슈머의 설정이며 프로듀서와 관계없습니다. ¦ Groups are a consumer setting."],
    ["브로커, 토픽, 값 ¦ Broker, topic, value", "브로커 주소는 `bootstrap.servers` 설정에 적습니다. ¦ Broker addresses go in `bootstrap.servers`."]
  ],
  [
    "consumer", "while (true) {\n  var records = consumer.poll(Duration.ofMillis(500));\n  ...\n}",
    "새 레코드가 없을 때 `poll`은 어떻게 동작합니까? ¦ What does `poll` do when there are no new records?",
    "최대 0.5초 기다린 뒤 빈 결과를 반환한다 ¦ It waits up to half a second and returns an empty result",
    "컨슈머가 브로커에 요청해 가져옵니다. 인수는 기다리는 최대 시간입니다. ¦ The consumer asks the broker for data. The argument is the longest time to wait.",
    ["예외를 던진다 ¦ It throws an exception", "가져올 레코드가 없는 것은 정상적인 상황입니다. ¦ Having nothing to read is normal."],
    ["새 레코드가 올 때까지 멈춘다 ¦ It stops until a record arrives", "정해진 시간이 지나면 돌아옵니다. ¦ It comes back after the given time."],
    ["마지막 레코드를 다시 반환한다 ¦ It returns the last record again", "이미 읽은 위치 다음부터만 가져옵니다. ¦ It only fetches records after the current position."]
  ],
  [
    "consumer group", "topic: orders (3 partitions)\ngroup: billing (4 consumers)",
    "같은 그룹의 컨슈머 4개 중 일하지 않는 컨슈머는 몇 개입니까? ¦ How many of the 4 consumers in this group sit idle?",
    "1",
    "그룹 안에서 파티션 하나는 컨슈머 하나에만 배정됩니다. 파티션이 3개이므로 하나가 남습니다. ¦ Within a group, a partition goes to one consumer. With 3 partitions, one consumer is left over.",
    ["0", "파티션 하나를 같은 그룹의 두 컨슈머가 나눠 읽지 않습니다. ¦ Two consumers of one group never share a partition."],
    ["3", "세 개는 파티션을 하나씩 맡아 일합니다. ¦ Three of them each own a partition and work."],
    ["4", "그룹에 속해 있으면 배정받은 파티션을 읽습니다. ¦ Members of the group read the partitions they are assigned."]
  ],
  [
    "bootstrap servers", "bootstrap.servers=broker1:9092,broker2:9092",
    "클러스터에 브로커가 5대 있는데 2대만 적었습니다. 어떻게 됩니까? ¦ The cluster has 5 brokers but only 2 are listed. What happens?",
    "그중 하나에 연결해 나머지 브로커도 알아낸다 ¦ The client connects to one and discovers the rest",
    "이 목록은 처음 연결할 때만 씁니다. 여러 개를 적는 이유는 하나가 꺼져 있을 때를 대비하기 위해서입니다. ¦ The list is only for the first contact. Listing several covers the case where one is down.",
    ["2대의 데이터만 읽을 수 있다 ¦ Only data on those 2 is available", "연결한 뒤에 클러스터 전체의 정보를 받습니다. ¦ After connecting, the client learns the whole cluster."],
    ["5대를 모두 적으라는 오류가 난다 ¦ An error asks for all 5", "하나만 적어도 동작합니다. ¦ Even a single address works."],
    ["나머지 3대가 클러스터에서 빠진다 ¦ The other 3 leave the cluster", "클라이언트의 설정은 클러스터의 구성을 바꾸지 않습니다. ¦ A client setting cannot change the cluster."]
  ],
  [
    "serialization", "key.serializer=...StringSerializer\nvalue.serializer=...StringSerializer",
    "프로듀서에 이 설정이 필요한 이유는 무엇입니까? ¦ Why does a producer need these settings?",
    "Kafka는 바이트만 저장하므로 변환 방법을 알려 줘야 한다 ¦ Kafka stores only bytes, so it needs to know how to convert",
    "보낼 때는 직렬화기, 읽을 때는 같은 형식의 역직렬화기를 씁니다. ¦ Senders use a serializer and readers use the matching deserializer.",
    ["데이터를 암호화하려고 ¦ To encrypt the data", "직렬화한 데이터는 암호화된 것이 아닙니다. 전송 암호화는 TLS가 합니다. ¦ Serialized data is not encrypted. TLS protects it in transit."],
    ["문자열만 보낼 수 있어서 ¦ Because only strings can be sent", "직렬화기를 바꾸면 숫자, JSON, Avro도 보낼 수 있습니다. ¦ With other serializers you can send numbers, JSON, or Avro."],
    ["중복 레코드를 없애려고 ¦ To remove duplicates", "중복 방지는 멱등성 프로듀서 설정(`enable.idempotence`)과 관련이 있습니다. ¦ Avoiding duplicates is about `enable.idempotence`."]
  ],
  [
    "replication factor", "replication.factor=3",
    "이 토픽의 파티션 하나는 몇 대의 브로커에 저장됩니까? ¦ On how many brokers is each partition of this topic stored?",
    "3",
    "복제 팩터는 원본을 포함한 전체 복사본의 수이며, 복사본은 서로 다른 브로커에 둡니다. ¦ The factor counts all copies including the leader, each on a different broker.",
    ["4", "원본 1개에 복사본 3개를 더한 것이 아니라 모두 합쳐 3개입니다. ¦ It is 3 in total, not an original plus 3 copies."],
    ["1", "복제하지 않을 때(`replication.factor=1`)의 값입니다. ¦ That is the case without replication, a factor of 1."],
    ["클러스터의 모든 브로커 ¦ Every broker in the cluster", "브로커가 더 많아도 3대에만 저장합니다. ¦ Even with more brokers, only 3 hold a copy."]
  ],
  [
    "leader and follower", "",
    "파티션의 리더가 있는 브로커가 갑자기 꺼졌습니다. Kafka는 어떻게 합니까? ¦ The broker with a partition's leader suddenly goes down. What does Kafka do?",
    "동기화된 팔로워 중 하나를 새 리더로 뽑는다 ¦ It promotes one of the in-sync followers",
    "팔로워는 평소에 리더의 데이터를 복제해 두었다가 이때 이어받습니다. ¦ Followers keep copying the leader so one of them can take over.",
    ["관리자가 고칠 때까지 토픽을 삭제한다 ¦ It deletes the topic until an admin fixes it", "데이터를 지우지 않습니다. 복제본으로 서비스를 이어 갑니다. ¦ Nothing is deleted. The replicas carry on."],
    ["컨슈머 중 하나가 리더가 된다 ¦ A consumer becomes the leader", "리더는 브로커에 있는 복제본만 될 수 있습니다. ¦ Only replicas on brokers can lead."],
    ["레코드를 다른 토픽으로 옮긴다 ¦ It moves the records to another topic", "토픽은 그대로이고 리더만 바뀝니다. ¦ The topic stays the same. Only the leader changes."]
  ],
  [
    "retention", "retention.ms=604800000   # 7 days",
    "컨슈머가 레코드를 모두 읽고 커밋했습니다. 레코드는 언제 지워집니까? ¦ All consumers have read and committed the records. When are they deleted?",
    "보존 기간 7일이 지난 뒤 ¦ After the 7-day retention period",
    "Kafka는 읽었는지와 관계없이 보존 정책에 따라 지웁니다. 그래서 다시 읽을 수 있습니다. ¦ Kafka deletes by retention policy, not by whether data was read. That is why you can reread it.",
    ["커밋하는 즉시 ¦ As soon as they are committed", "커밋은 읽은 위치를 기록할 뿐 레코드를 지우지 않습니다. ¦ A commit records a position and deletes nothing."],
    ["모든 그룹이 읽은 직후 ¦ Once every group has read them", "Kafka는 모든 그룹이 읽었는지 확인해 지우지 않습니다. ¦ Kafka does not wait for or check the groups."],
    ["컨슈머가 삭제를 요청할 때 ¦ When a consumer asks for it", "일반 컨슈머에는 레코드를 하나씩 지우는 기능이 없습니다. ¦ Ordinary consumers have no way to delete single records."]
  ],
  [
    "log segment", "orders-0/\n  00000000000000000000.log\n  00000000000000368769.log",
    "두 번째 파일 이름의 숫자는 무엇입니까? ¦ What is the number in the second file name?",
    "그 파일에 있는 첫 레코드의 오프셋 ¦ The offset of the first record in that file",
    "파티션은 여러 세그먼트 파일로 나뉘며, 이름은 시작 오프셋입니다. 오래된 파일부터 통째로 지울 수 있습니다. ¦ A partition is split into segment files named by their first offset, so old ones can be dropped whole.",
    ["파일의 크기(바이트) ¦ The file size in bytes", "크기는 이름에 적지 않습니다. ¦ The size is not in the name."],
    ["만든 날짜 ¦ The creation date", "시각은 별도의 시간 인덱스에서 관리합니다. ¦ Times are kept in a separate time index."],
    ["컨슈머 그룹의 번호 ¦ A consumer group number", "로그 파일에는 컨슈머의 정보가 없습니다. ¦ Log files know nothing about consumers."]
  ],
  [
    "KRaft basics", "",
    "Kafka 4.0 클러스터를 새로 만들 때 ZooKeeper는 어떻게 합니까? ¦ You are setting up a new Kafka 4.0 cluster. What about ZooKeeper?",
    "설치하지 않는다. KRaft가 메타데이터를 관리한다 ¦ Skip it. KRaft manages the metadata",
    "4.0부터는 ZooKeeper 모드가 없어졌고, Kafka 안의 컨트롤러가 직접 관리합니다. ¦ Version 4.0 removed ZooKeeper mode. Controllers inside Kafka do the work.",
    ["브로커마다 하나씩 설치한다 ¦ Install one per broker", "4.0에서는 ZooKeeper에 연결할 수 없습니다. ¦ Kafka 4.0 cannot connect to ZooKeeper at all."],
    ["컨슈머 그룹이 있을 때만 설치한다 ¦ Install it only if you use consumer groups", "컨슈머 그룹의 정보는 브로커가 관리합니다. ¦ Brokers manage consumer groups themselves."],
    ["KRaft와 함께 항상 두 개를 실행한다 ¦ Always run both", "KRaft는 ZooKeeper를 대신하는 방식입니다. ¦ KRaft replaces ZooKeeper."]
  ],
  [
    "CLI quickstart", "bin/kafka-console-consumer.sh --topic orders \\\n  --bootstrap-server localhost:9092 ______",
    "이미 저장된 레코드도 처음부터 보려면 무엇을 붙입니까? ¦ What do you add to see records that are already stored, too?",
    "--from-beginning",
    "이 옵션이 없으면 실행한 뒤에 들어오는 새 레코드만 보입니다. ¦ Without it, you only see records that arrive after you start.",
    ["--partitions 0", "`--partitions`는 토픽을 만들 때 파티션의 수를 정하는 옵션입니다. ¦ `--partitions` sets the number of partitions when creating a topic."],
    ["--group billing", "그룹 이름을 정할 뿐 처음부터 읽게 하지 않습니다. ¦ That names the group. It does not go back to the start."],
    ["--create", "`kafka-topics.sh`에서 토픽을 만들 때 쓰는 옵션입니다. ¦ `--create` belongs to `kafka-topics.sh`."]
  ],
  [
    "delivery semantics", "1. process(record)\n2. commit offset",
    "1번 뒤, 2번 전에 컨슈머가 꺼졌다가 다시 시작했습니다. 이 레코드는 어떻게 됩니까? ¦ The consumer crashes after step 1 but before step 2, then restarts. What happens to this record?",
    "다시 처리된다(최소 한 번) ¦ It is processed again (at least once)",
    "커밋하지 않은 위치부터 다시 읽기 때문입니다. 그래서 두 번 처리해도 괜찮게 만들어야 합니다. ¦ Reading resumes from the last commit, so processing should be safe to repeat.",
    ["처리되지 않고 사라진다(최대 한 번) ¦ It is lost (at most once)", "커밋을 먼저 하고 처리하기 전에 꺼졌을 때의 결과입니다. ¦ That happens when you commit first and crash before processing."],
    ["정확히 한 번만 처리된다 ¦ It is processed exactly once", "이 순서만으로는 보장되지 않으며 트랜잭션이 필요합니다. ¦ This order alone cannot promise that. It takes transactions."],
    ["브로커가 삭제한다 ¦ The broker deletes it", "브로커는 보존 정책에 따라서만 지웁니다. ¦ Brokers delete only by retention policy."]
  ],
  [
    "consumer offset commit", "",
    "그룹 `billing`의 커밋된 오프셋이 100일 때 컨슈머가 종료했습니다. 같은 그룹 이름으로 다시 시작하면 어디서부터 읽습니까? ¦ The group `billing` has a committed offset of 100 and stops. It restarts under the same name. Where does it resume?",
    "커밋한 위치 100부터 ¦ From the committed position, 100",
    "커밋한 오프셋은 '다음에 읽을 위치'이며 Kafka가 그룹 이름별로 저장합니다. ¦ A committed offset is the next position to read, and Kafka stores it per group.",
    ["항상 처음(0)부터 ¦ Always from the start, 0", "커밋한 기록이 있으면 처음으로 돌아가지 않습니다. ¦ A group with a commit does not go back to the start."],
    ["항상 가장 최신 레코드부터 ¦ Always from the newest record", "커밋 기록이 없을 때 기본값이 `latest`입니다. ¦ `latest` is the default only when no commit exists."],
    ["그룹을 새로 만들어야 읽을 수 있다 ¦ It must create a new group first", "같은 이름을 쓰면 이어서 읽습니다. ¦ The same name simply continues."]
  ]
];
