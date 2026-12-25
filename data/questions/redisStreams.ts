import type { QuestionRow } from "@/data/questions/types";

// Checked against the Redis Streams guide and the command reference on redis.io.
export const redisStreamsQuestions: QuestionRow[] = [
  [
    "streams vs lists and pubsub", "",
    "서비스가 꺼져 있던 동안 들어온 이벤트를 나중에 다시 읽어야 합니다. 무엇을 써야 합니까? ¦ A service must later read events that arrived while it was down. What should you use?",
    "Stream",
    "스트림은 엔트리를 남겨 두므로 마지막으로 읽은 ID부터 다시 읽을 수 있습니다. ¦ A stream keeps its entries, so a reader can continue from the last ID it saw.",
    ["Pub/Sub", "Pub/Sub은 그 순간 연결된 구독자에게만 보내고 저장하지 않습니다. ¦ Pub/Sub reaches only subscribers connected at that moment and stores nothing."],
    ["List + BLPOP", "`BLPOP`으로 꺼낸 값은 리스트에서 사라지므로 다시 읽을 수 없습니다. ¦ `BLPOP` removes the value from the list, so it cannot be read again."],
    ["Key + EXPIRE", "키 하나에는 마지막 값만 남고 이벤트의 순서가 저장되지 않습니다. ¦ A single key keeps only its last value, not the order of events."]
  ],
  [
    "XADD shape", "XADD events * type signup user_id 42",
    "이 명령에서 `*`의 뜻은 무엇입니까? ¦ What does `*` mean in this command?",
    "ID를 Redis가 만들게 한다 ¦ Let Redis generate the ID",
    "`*` 자리는 엔트리 ID입니다. 그 뒤는 필드와 값이 번갈아 나옵니다. ¦ That position holds the entry ID. After it come fields and values in turn.",
    ["모든 스트림에 추가한다 ¦ Add to every stream", "추가할 스트림은 `events` 하나입니다. ¦ The only target is the `events` stream."],
    ["모든 필드를 저장한다 ¦ Store all fields", "저장할 필드는 뒤에 직접 적은 `type`과 `user_id`입니다. ¦ The fields are the ones written after it: `type` and `user_id`."],
    ["기존 엔트리를 덮어쓴다 ¦ Overwrite an existing entry", "`XADD`는 항상 끝에 새 엔트리를 추가합니다. ¦ `XADD` always appends a new entry."]
  ],
  [
    "stream ID semantics", "1717000000000-1",
    "이 자동 생성 ID에서 뒤의 `1`은 무엇입니까? ¦ In this generated ID, what is the `1` at the end?",
    "같은 밀리초 안의 순번 ¦ The sequence number within that millisecond",
    "앞부분은 밀리초 시각이고, 같은 밀리초에 여러 엔트리가 들어오면 뒤의 번호가 0, 1, 2로 늘어납니다. ¦ The first part is a time in milliseconds. When several entries share it, the second part counts 0, 1, 2.",
    ["컨슈머의 번호 ¦ The consumer number", "ID는 추가할 때 정해지며 누가 읽는지와 관계없습니다. ¦ The ID is set when the entry is added, regardless of who reads it."],
    ["엔트리의 필드 개수 ¦ The number of fields", "필드의 수는 ID에 나타나지 않습니다. ¦ The field count is not part of the ID."],
    ["전달된 횟수 ¦ The delivery count", "전달 횟수는 컨슈머 그룹의 펜딩 목록에 따로 기록됩니다. ¦ Deliveries are counted in the group's pending list instead."]
  ],
  [
    "field/value entries", "",
    "`{\"user\": {\"id\": 42}}`처럼 중첩된 데이터를 스트림 엔트리에 넣으려면 어떻게 합니까? ¦ How can you put nested data such as `{\"user\": {\"id\": 42}}` in a stream entry?",
    "JSON 문자열로 바꿔 필드 하나의 값으로 넣는다 ¦ Turn it into a JSON string and store it as one field's value",
    "엔트리는 필드와 값으로 된 평평한 목록이며 값은 문자열입니다. 중첩 구조는 직접 직렬화해야 합니다. ¦ An entry is a flat list of fields and string values, so you serialize nested structures yourself.",
    ["중첩 구조를 그대로 전달하면 Redis가 저장한다 ¦ Pass it as is and Redis stores the nesting", "스트림 엔트리는 중첩을 이해하지 못합니다. ¦ Stream entries have no notion of nesting."],
    ["엔트리 안에 해시 키를 만든다 ¦ Create a hash key inside the entry", "엔트리 안에 다른 Redis 자료형을 넣을 수 없습니다. ¦ An entry cannot contain another Redis data type."],
    ["불가능하므로 리스트를 써야 한다 ¦ It is impossible, so use a list", "값은 문자열이면 되므로 JSON도 저장할 수 있습니다. ¦ Any string is a valid value, so JSON works."]
  ],
  [
    "XRANGE", "XRANGE events - + COUNT 2",
    "엔트리가 5개 있을 때 이 명령은 무엇을 반환합니까? ¦ The stream has 5 entries. What does this command return?",
    "가장 오래된 엔트리 2개 ¦ The 2 oldest entries",
    "`-`와 `+`는 처음부터 끝까지를 뜻하고, `XRANGE`는 작은 ID부터 읽으므로 앞의 2개가 나옵니다. ¦ `-` and `+` mean the whole range, and `XRANGE` reads from the smallest ID, so you get the first two.",
    ["가장 최근 엔트리 2개 ¦ The 2 newest entries", "최신부터 읽는 명령은 `XREVRANGE`입니다. ¦ `XREVRANGE` is the one that starts from the newest."],
    ["엔트리 5개 전부 ¦ All 5 entries", "`COUNT 2`가 반환 개수를 2개로 제한합니다. ¦ `COUNT 2` limits the reply to two."],
    ["숫자 2 ¦ The number 2", "`COUNT`는 개수를 세는 것이 아니라 제한합니다. 개수를 세는 명령은 `XLEN`입니다. ¦ `COUNT` limits, it does not count. `XLEN` counts entries."]
  ],
  [
    "XREVRANGE", "",
    "`events` 스트림의 가장 최근 엔트리 하나를 보는 명령은 무엇입니까? ¦ Which command shows the single newest entry of the `events` stream?",
    "XREVRANGE events + - COUNT 1",
    "`XREVRANGE`는 큰 ID에서 작은 ID로 읽으므로 끝(`+`)을 먼저 적습니다. ¦ `XREVRANGE` reads from high to low IDs, so the end (`+`) comes first.",
    ["XREVRANGE events - + COUNT 1", "`XREVRANGE`는 순서가 반대라 `+`를 먼저 적어야 합니다. 이렇게 쓰면 빈 결과가 나옵니다. ¦ The order is reversed here, so `+` must come first. This returns nothing."],
    ["XRANGE events - + COUNT 1", "이 명령은 가장 오래된 엔트리를 반환합니다. ¦ This returns the oldest entry."],
    ["XLEN events", "`XLEN`은 내용이 아니라 개수를 반환합니다. ¦ `XLEN` returns the count, not an entry."]
  ],
  [
    "direct XREAD", "XREAD COUNT 10 STREAMS events 0",
    "두 프로그램이 이 명령을 각각 실행하면 어떤 결과를 받습니까? ¦ Two programs each run this command. What do they receive?",
    "둘 다 같은 엔트리를 받는다 ¦ Both receive the same entries",
    "`XREAD`는 컨슈머 그룹 없이 읽으므로 누가 읽었는지 기록하지 않습니다. 나눠 받으려면 `XREADGROUP`을 씁니다. ¦ `XREAD` works without a consumer group and records nothing about readers. Use `XREADGROUP` to share the work.",
    ["엔트리를 절반씩 나눠 받는다 ¦ Each receives half", "나눠 받는 것은 같은 그룹에서 `XREADGROUP`을 쓸 때입니다. ¦ Entries are split only within one group using `XREADGROUP`."],
    ["먼저 실행한 쪽만 받는다 ¦ Only the first one receives them", "`XREAD`는 엔트리를 지우거나 잠그지 않습니다. ¦ `XREAD` neither removes nor locks entries."],
    ["두 번째 프로그램은 오류를 받는다 ¦ The second one gets an error", "여러 프로그램이 동시에 읽어도 됩니다. ¦ Any number of programs may read at the same time."]
  ],
  [
    "BLOCK option", "XREAD BLOCK 5000 STREAMS events $",
    "이 명령을 실행한 뒤 새 엔트리가 오지 않으면 어떻게 됩니까? ¦ No new entry arrives after you run this. What happens?",
    "5초 동안 기다린 뒤 빈 응답을 받는다 ¦ It waits 5 seconds, then returns an empty reply",
    "`BLOCK`의 단위는 밀리초입니다. 그 안에 엔트리가 오면 바로 반환합니다. ¦ `BLOCK` is measured in milliseconds. If an entry arrives earlier, it returns at once.",
    ["바로 빈 응답을 받는다 ¦ It returns empty at once", "`BLOCK`이 없을 때의 동작입니다. ¦ That is what happens without `BLOCK`."],
    ["5000초 동안 기다린다 ¦ It waits 5000 seconds", "단위는 초가 아니라 밀리초입니다. ¦ The unit is milliseconds, not seconds."],
    ["새 엔트리가 올 때까지 끝없이 기다린다 ¦ It waits forever", "끝없이 기다리게 하려면 `BLOCK 0`을 씁니다. ¦ `BLOCK 0` is the one that waits without a limit."]
  ],
  [
    "COUNT option", "",
    "밀린 엔트리가 100만 개입니다. 한 번에 최대 100개씩 읽는 명령은 무엇입니까? ¦ A million entries are waiting. Which command reads at most 100 at a time?",
    "XREAD COUNT 100 STREAMS events 0",
    "`COUNT`는 스트림마다 한 번에 돌려줄 엔트리의 최대 개수입니다. `STREAMS`보다 앞에 적습니다. ¦ `COUNT` is the maximum number of entries per stream in one reply. It goes before `STREAMS`.",
    ["XREAD BLOCK 100 STREAMS events 0", "`BLOCK 100`은 기다리는 시간(100밀리초)이며 개수를 제한하지 않습니다. ¦ `BLOCK 100` is a waiting time of 100 milliseconds. It does not limit the amount."],
    ["XREAD STREAMS events 100", "여기서 100은 '이 ID 다음부터 읽으라'는 뜻이 됩니다. ¦ Here 100 is an ID: read entries after it."],
    ["XREAD STREAMS events 0 COUNT 100", "`STREAMS`는 마지막 옵션이어야 합니다. 뒤의 단어는 모두 키와 ID로 해석됩니다. ¦ `STREAMS` must be the last option. Everything after it is read as keys and IDs."]
  ],
  [
    "multi-stream reads", "",
    "`orders`는 ID 5-0 다음부터, `payments`는 ID 9-0 다음부터 읽는 명령은 무엇입니까? ¦ Which command reads `orders` after ID 5-0 and `payments` after ID 9-0?",
    "XREAD STREAMS orders payments 5-0 9-0",
    "`STREAMS` 뒤에는 키를 모두 적은 다음 같은 순서로 ID를 적습니다. ¦ After `STREAMS`, list all keys first and then the IDs in the same order.",
    ["XREAD STREAMS orders 5-0 payments 9-0", "키와 ID를 번갈아 적으면 `orders`와 `5-0`이 키로 해석됩니다. ¦ When alternated, `orders` and `5-0` are both read as keys."],
    ["XREAD STREAMS orders payments 9-0 5-0", "ID의 순서가 바뀌어 `orders`를 9-0 다음부터 읽게 됩니다. ¦ The IDs are swapped, so `orders` would start after 9-0."],
    ["XREAD orders payments 5-0 9-0", "`STREAMS`라는 단어를 빼면 문법 오류가 납니다. ¦ Leaving out the word `STREAMS` is a syntax error."]
  ],
  [
    "XLEN", "XADD events 1-0 a 1\nXADD events 2-0 a 1 b 2",
    "빈 스트림에 이 명령을 실행했습니다. `XLEN events`의 결과는 무엇입니까? ¦ These commands ran on an empty stream. What does `XLEN events` return?",
    "2",
    "`XLEN`은 필드가 아니라 엔트리의 개수를 셉니다. `XADD`를 두 번 실행했으므로 2입니다. ¦ `XLEN` counts entries, not fields. `XADD` ran twice, so it is 2.",
    ["3", "3은 필드와 값 쌍의 개수입니다. ¦ 3 is the number of field-value pairs."],
    ["1", "두 번째 `XADD`는 덮어쓰지 않고 새 엔트리를 추가합니다. ¦ The second `XADD` appends an entry instead of overwriting."],
    ["2-0", "마지막 ID는 `XINFO STREAM`에서 확인합니다. ¦ The last ID is what `XINFO STREAM` reports."]
  ],
  [
    "XDEL", "XDEL events 1717000000000-0",
    "컨슈머가 이미 받아 간 엔트리를 `XACK` 없이 이렇게 지우면 어떻게 됩니까? ¦ A consumer already received this entry but never ran `XACK`. What does this deletion leave behind?",
    "그룹의 펜딩 목록에는 ID가 남는다 ¦ Its ID stays in the group's pending list",
    "`XDEL`은 엔트리의 데이터를 지울 뿐 확인 처리(`XACK`)를 대신하지 않습니다. ¦ `XDEL` removes the data but does not replace the acknowledgement made by `XACK`.",
    ["펜딩 목록에서도 함께 지워진다 ¦ It is removed from the pending list too", "펜딩 목록에서 빼려면 `XACK`이 필요합니다. ¦ Leaving the pending list takes an `XACK`."],
    ["스트림 전체가 지워진다 ¦ The whole stream is deleted", "적은 ID의 엔트리만 지웁니다. 전체를 지우는 명령은 `DEL`입니다. ¦ Only the listed ID goes. `DEL` removes a whole stream."],
    ["컨슈머 그룹이 지워진다 ¦ The consumer group is deleted", "그룹을 지우는 명령은 `XGROUP DESTROY`입니다. ¦ `XGROUP DESTROY` is what deletes a group."]
  ],
  [
    "stream memory", "",
    "모든 컨슈머가 `XACK`을 잘 실행하는데도 스트림의 메모리가 계속 늘어납니다. 이유는 무엇입니까? ¦ Every consumer runs `XACK` correctly, yet the stream's memory keeps growing. Why?",
    "`XACK`은 엔트리를 지우지 않으므로 따로 잘라 내야 한다 ¦ XACK does not delete entries, so the stream must be trimmed",
    "`XADD ... MAXLEN ~ 10000`이나 `XTRIM`으로 보존할 양을 정해야 합니다. ¦ Set how much to keep with `XADD ... MAXLEN ~ 10000` or `XTRIM`.",
    ["`XACK`이 엔트리를 복사하기 때문이다 ¦ XACK makes a copy of each entry", "`XACK`은 펜딩 목록에서 ID를 뺄 뿐입니다. ¦ `XACK` only removes an ID from the pending list."],
    ["스트림은 항상 디스크에만 저장되기 때문이다 ¦ Streams live only on disk", "스트림도 다른 Redis 데이터처럼 메모리에 있습니다. ¦ Like other Redis data, streams live in memory."],
    ["컨슈머가 너무 적기 때문이다 ¦ There are too few consumers", "모두 처리한 뒤에도 엔트리는 남습니다. 컨슈머를 늘려도 줄지 않습니다. ¦ Entries remain even after processing. More consumers will not shrink the stream."]
  ],
  [
    "read offsets", "",
    "스트림의 처음부터 모든 엔트리를 다시 읽는 명령은 무엇입니까? ¦ Which command replays every entry from the start of the stream?",
    "XREAD STREAMS events 0",
    "`XREAD`는 적은 ID보다 큰 엔트리를 반환합니다. 모든 ID는 0보다 크므로 전부 나옵니다. ¦ `XREAD` returns entries with a greater ID. Every ID is greater than 0, so you get them all.",
    ["XREAD STREAMS events $", "`$`는 '지금 이후'라는 뜻이라 과거의 엔트리를 건너뜁니다. ¦ `$` means from now on, so past entries are skipped."],
    ["XREAD STREAMS events >", "`>`는 `XREADGROUP`에서만 쓰는 특별한 ID입니다. ¦ `>` is a special ID for `XREADGROUP` only."],
    ["XREAD STREAMS events *", "`*`는 `XADD`에서 새 ID를 만들게 하는 기호입니다. ¦ `*` asks `XADD` to generate an ID."]
  ],
  [
    "XREAD exclusivity", "1-0, 2-0, 3-0",
    "스트림에 이 세 엔트리가 있습니다. `XREAD STREAMS events 2-0`은 무엇을 반환합니까? ¦ The stream holds these three entries. What does `XREAD STREAMS events 2-0` return?",
    "3-0",
    "적은 ID는 '마지막으로 본 것'이라는 뜻이라 그보다 큰 ID만 나옵니다. ¦ The ID you give is the last one you saw, so only greater IDs come back.",
    ["2-0, 3-0", "2-0은 이미 본 것으로 취급합니다. 포함하려면 `XRANGE events 2-0 +`를 씁니다. ¦ 2-0 counts as already seen. `XRANGE events 2-0 +` would include it."],
    ["2-0", "ID 하나를 찾는 명령이 아니라 그 다음부터 읽는 명령입니다. ¦ It does not look up one ID. It reads what comes after."],
    ["1-0, 2-0", "뒤가 아니라 앞쪽 엔트리입니다. ¦ Those come before the ID, not after it."]
  ]
];
