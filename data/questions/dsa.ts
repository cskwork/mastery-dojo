import type { QuestionRow } from "@/data/questions/types";

// Standard results from introductory algorithms texts. Pseudocode was run once in Python.
export const dsaQuestions: QuestionRow[] = [
  [
    "Big O", "for i in range(n):\n    for j in range(n):\n        check(i, j)",
    "`n`이 2배가 되면 `check`를 호출하는 횟수는 어떻게 됩니까? ¦ If `n` doubles, what happens to the number of `check` calls?",
    "4배가 된다 ¦ It becomes 4 times as large",
    "호출 횟수는 n × n이므로 시간 복잡도는 O(n²)입니다. (2n)² = 4n²입니다. ¦ There are n × n calls, so this is O(n²), and (2n)² = 4n².",
    ["2배가 된다 ¦ It doubles", "반복문이 하나인 O(n)일 때의 결과입니다. ¦ That is O(n), with a single loop."],
    ["그대로다 ¦ It stays the same", "입력과 관계없는 O(1)일 때의 결과입니다. ¦ That is O(1), which ignores the input size."],
    ["1만큼 늘어난다 ¦ It grows by 1", "O(log n)에서 입력이 2배일 때 단계가 하나 늘어납니다. ¦ One extra step per doubling is O(log n)."]
  ],
  [
    "arrays", "",
    "배열에서 `a[1000]`을 읽는 시간이 `a[0]`과 같은 이유는 무엇입니까? ¦ Why does reading `a[1000]` take as long as reading `a[0]`?",
    "번호로 위치를 바로 계산할 수 있다 ¦ The position is computed directly from the start address",
    "원소가 같은 크기로 이어져 있어서 '시작 + 번호 × 크기'로 계산합니다. ¦ Items are equal in size and adjacent, so the address is start + index × size.",
    ["배열은 항상 정렬되어 있다 ¦ Arrays are always sorted", "정렬과 관계없이 번호로 바로 읽을 수 있습니다. ¦ Access by index works whether or not it is sorted."],
    ["앞에서부터 빠르게 훑는다 ¦ It scans quickly from the front", "훑는다면 번호가 클수록 느려집니다. 연결 리스트가 그렇습니다. ¦ Scanning would get slower for larger indexes, as in a linked list."],
    ["모든 원소의 주소를 따로 저장한다 ¦ It stores the address of every item", "주소를 저장할 필요 없이 계산으로 구합니다. ¦ Addresses are calculated, not stored."]
  ],
  [
    "dynamic arrays", "용량 4: [1, 2, 3, 4] ¦ capacity 4: [1, 2, 3, 4]",
    "가득 찬 동적 배열에 원소를 하나 더 추가하면 보통 어떤 일이 생깁니까? ¦ A dynamic array is full. What usually happens when you append one more item?",
    "더 큰 공간을 만들어 모두 복사한 뒤 추가한다 ¦ A larger block is allocated, everything is copied, then the item is added",
    "이 한 번은 O(n)이지만, 용량을 배수로 늘리면 평균적으로 추가는 O(1)입니다. ¦ That one append is O(n), but growing by a factor keeps the average at O(1).",
    ["항상 오류가 난다 ¦ It always fails", "길이가 고정된 배열의 이야기입니다. ¦ That is true of fixed-length arrays."],
    ["첫 번째 원소를 지우고 추가한다 ¦ The first item is removed", "기존 원소는 지워지지 않습니다. ¦ Existing items are kept."],
    ["새 원소만 다른 곳에 두고 연결한다 ¦ Only the new item is stored elsewhere and linked", "원소를 따로 두고 연결하는 것은 연결 리스트입니다. ¦ Linking separate items is a linked list."]
  ],
  [
    "linked lists", "head → A → B → C",
    "연결 리스트가 배열보다 유리한 작업은 무엇입니까? ¦ Which task is a linked list better at than an array?",
    "맨 앞에 원소 추가 ¦ Adding an item at the front",
    "새 노드가 기존 `head`를 가리키게 하면 되므로 O(1)입니다. 배열은 모든 원소를 한 칸씩 밀어야 합니다. ¦ The new node just points to the old `head`, which is O(1). An array must shift everything.",
    ["500번째 원소 읽기 ¦ Reading the 500th item", "앞에서부터 따라가야 하므로 O(n)입니다. 배열은 O(1)입니다. ¦ You must follow the links, O(n). An array does it in O(1)."],
    ["이진 탐색 ¦ Binary search", "가운데로 바로 갈 수 없어서 알맞지 않습니다. ¦ You cannot jump to the middle."],
    ["메모리를 적게 쓰는 것 ¦ Using less memory", "노드마다 다음 위치를 저장하므로 더 많이 씁니다. ¦ Each node also stores a link, so it uses more."]
  ],
  [
    "stacks", "push 1, push 2, pop, push 3, pop",
    "스택에서 `pop`으로 나온 값은 순서대로 무엇입니까? ¦ Which values does `pop` return, in order?",
    "2, 3",
    "스택은 마지막에 넣은 것이 먼저 나옵니다(LIFO). 1은 아직 남아 있습니다. ¦ A stack returns the last item first (LIFO). 1 is still inside.",
    ["1, 2", "먼저 넣은 것이 먼저 나오는 큐의 결과입니다. ¦ That is a queue, first in first out."],
    ["2, 1", "두 번째 `pop` 전에 3을 넣었으므로 3이 맨 위에 있습니다. ¦ 3 was pushed before the second `pop`, so it is on top."],
    ["1, 3", "첫 번째 `pop`에서는 가장 최근에 넣은 2가 나옵니다. ¦ The first `pop` returns 2, the most recent item."]
  ],
  [
    "queues", "",
    "다음 중 큐가 가장 알맞은 상황은 무엇입니까? ¦ Which situation fits a queue best?",
    "인쇄 요청을 들어온 순서대로 처리 ¦ Printing jobs in the order they arrive",
    "큐는 먼저 들어온 것이 먼저 나갑니다(FIFO). ¦ A queue serves the first item first (FIFO).",
    ["편집기의 실행 취소 ¦ Undo in an editor", "가장 최근의 동작부터 되돌리므로 스택이 알맞습니다. ¦ Undo starts with the latest action, which is a stack."],
    ["이름으로 전화번호 찾기 ¦ Finding a phone number by name", "키로 값을 찾으므로 해시 테이블이 알맞습니다. ¦ Looking up by key suits a hash table."],
    ["괄호의 짝 검사 ¦ Checking matching brackets", "가장 최근에 연 괄호부터 닫히므로 스택이 알맞습니다. ¦ The latest opened bracket closes first, which is a stack."]
  ],
  [
    "hash tables", "",
    "해시 테이블에서 서로 다른 두 키의 해시값이 같은 칸을 가리키면 어떻게 합니까? ¦ Two different keys land in the same slot of a hash table. What happens?",
    "두 값을 모두 보관하고 키를 비교해 구별한다 ¦ Both are kept and told apart by comparing keys",
    "이것을 충돌이라고 합니다. 같은 칸에 목록으로 두거나 다른 빈칸을 찾아 저장합니다. ¦ This is a collision. The table chains them in one slot or probes for another.",
    ["나중에 넣은 값이 앞의 값을 지운다 ¦ The later value erases the first", "키가 같을 때만 덮어씁니다. 여기서는 키가 다릅니다. ¦ Only an equal key overwrites. These keys differ."],
    ["두 번째 키를 저장할 수 없다 ¦ The second key cannot be stored", "충돌은 흔한 일이며 처리 방법이 정해져 있습니다. ¦ Collisions are common and handled."],
    ["해시 함수가 무작위 값을 새로 만든다 ¦ The hash function returns a new random value", "같은 키의 해시값은 항상 같아야 찾을 수 있습니다. ¦ A key must always hash the same way or it could not be found."]
  ],
  [
    "sets and maps", "words = ['a', 'b', 'a']",
    "단어마다 몇 번 나왔는지 세려면 어떤 자료구조가 알맞습니까? ¦ You want to count how often each word appears. Which structure fits?",
    "맵 ¦ A map",
    "단어를 키로, 횟수를 값으로 저장합니다. 결과는 a가 2, b가 1입니다. ¦ Store the word as the key and the count as the value: a is 2 and b is 1.",
    ["집합 ¦ A set", "집합은 있는지 없는지만 알려 주고 횟수를 저장하지 않습니다. ¦ A set knows whether an item exists, not how often."],
    ["스택 ¦ A stack", "스택으로는 특정 단어를 바로 찾을 수 없습니다. ¦ A stack cannot look up a particular word."],
    ["큐 ¦ A queue", "큐는 순서대로 꺼낼 때 씁니다. ¦ A queue is for taking items in order."]
  ],
  [
    "recursion", "def fact(n):\n    return n * fact(n - 1)",
    "`fact(3)`을 호출하면 끝나지 않고 오류가 납니다. 빠진 것은 무엇입니까? ¦ Calling `fact(3)` never finishes and fails. What is missing?",
    "멈추는 조건(기저 사례) ¦ A stopping condition (base case)",
    "`if n <= 1: return 1`처럼 더 이상 자신을 호출하지 않는 경우가 있어야 합니다. ¦ There must be a case that does not call itself, such as `if n <= 1: return 1`.",
    ["반복문 ¦ A loop", "재귀는 반복문 없이도 반복할 수 있습니다. ¦ Recursion repeats without a loop."],
    ["전역 변수 ¦ A global variable", "값은 인수와 반환값으로 전달합니다. ¦ Values travel through arguments and return values."],
    ["더 큰 입력 ¦ A larger input", "입력을 키우면 호출이 더 깊어질 뿐입니다. ¦ A larger input only makes the calls deeper."]
  ],
  [
    "iteration", "",
    "재귀를 반복문으로 바꾸면 얻을 수 있는 장점은 무엇입니까? ¦ What can you gain by turning recursion into a loop?",
    "호출 스택이 깊어져 생기는 오류를 피한다 ¦ You avoid errors from a call stack that grows too deep",
    "재귀는 호출할 때마다 스택을 쓰지만, 반복문은 변수 몇 개로 진행 상황을 저장합니다. ¦ Each recursive call uses stack space, while a loop keeps its progress in a few variables.",
    ["시간 복잡도가 항상 낮아진다 ¦ The time complexity always drops", "하는 일이 같으면 시간 복잡도도 같습니다. ¦ The same work has the same complexity."],
    ["멈추는 조건이 필요 없어진다 ¦ No stopping condition is needed", "반복문도 끝나는 조건이 있어야 합니다. ¦ A loop needs an end condition too."],
    ["입력을 정렬할 필요가 없어진다 ¦ The input no longer needs sorting", "정렬 여부는 반복 방식과 관계없습니다. ¦ Sorting is unrelated to how you repeat."]
  ],
  [
    "invariants", "best = a[0]\nfor x in a[1:]:\n    if x > best:\n        best = x",
    "반복이 한 번 끝날 때마다 항상 참인 것은 무엇입니까? ¦ What is true after every round of this loop?",
    "`best`는 지금까지 본 값 중 가장 크다 ¦ best is the largest value seen so far",
    "이런 조건을 루프 불변 조건이라고 합니다. 끝까지 유지되므로 마지막의 `best`가 최댓값입니다. ¦ This is a loop invariant. Because it always holds, `best` is the maximum at the end.",
    ["`best`는 배열 전체에서 가장 크다 ¦ best is the largest of the whole array", "아직 보지 않은 값이 더 클 수 있습니다. 마지막에만 참입니다. ¦ A value not yet seen may be larger. This holds only at the end."],
    ["`x`는 `best`보다 크다 ¦ x is larger than best", "비교한 뒤에는 `best`가 `x` 이상입니다. ¦ After the comparison, `best` is at least `x`."],
    ["배열이 정렬되어 있다 ¦ The array is sorted", "이 코드는 배열의 순서를 바꾸지 않습니다. ¦ The code never reorders the array."]
  ],
  [
    "sorting basics", "[('Kim', 80), ('Lee', 90), ('Park', 80)]",
    "점수가 높은 순서로 안정 정렬(stable sort)하면 어떻게 됩니까? ¦ What is the result of a stable sort by score, highest first?",
    "Lee, Kim, Park",
    "안정 정렬은 점수가 같은 Kim과 Park의 원래 순서를 유지합니다. ¦ A stable sort keeps Kim before Park, because their scores are equal.",
    ["Lee, Park, Kim", "점수가 같은 두 사람의 순서가 바뀌었으므로 안정 정렬이 아닙니다. ¦ The equal scores changed places, so this is not stable."],
    ["Kim, Park, Lee", "점수가 낮은 순서로 정렬한 결과입니다. ¦ That is lowest first."],
    ["Kim, Lee, Park", "정렬하기 전의 순서입니다. ¦ That is the original order."]
  ],
  [
    "binary search", "[3, 8, 15, 21, 40, 57, 90]",
    "이 배열에서 이진 탐색으로 57을 찾을 때 처음 두 번 확인하는 값은 무엇입니까? ¦ Binary search looks for 57 in this array. Which two values does it check first?",
    "21, 57",
    "가운데인 21보다 크므로 오른쪽 절반 [40, 57, 90]의 가운데를 확인합니다. ¦ 57 is larger than the middle, 21, so it checks the middle of [40, 57, 90].",
    ["3, 8", "앞에서부터 하나씩 보는 순차 탐색입니다. ¦ That is a linear search from the front."],
    ["90, 57", "이진 탐색은 끝이 아니라 가운데부터 확인합니다. ¦ Binary search starts in the middle, not at the end."],
    ["21, 8", "57은 21보다 크므로 왼쪽이 아니라 오른쪽을 봅니다. ¦ 57 is larger than 21, so it goes right, not left."]
  ],
  [
    "two pointers", "[1, 3, 4, 6, 9]   target = 9\n ^           ^",
    "정렬된 배열에서 합이 9인 두 수를 찾습니다. 지금 합은 1 + 9 = 10입니다. 어떤 포인터를 옮깁니까? ¦ You look for two numbers that add up to 9 in a sorted array. The current sum is 1 + 9 = 10. Which pointer moves?",
    "오른쪽 포인터를 왼쪽으로 ¦ The right pointer, to the left",
    "합이 크면 더 작은 수가 필요하므로 큰 쪽을 줄입니다. 배열이 정렬되어 있어서 가능합니다. ¦ The sum is too large, so take a smaller number on the high side. This works because the array is sorted.",
    ["왼쪽 포인터를 오른쪽으로 ¦ The left pointer, to the right", "합이 더 커지므로 반대입니다. 합이 작을 때 옮깁니다. ¦ That makes the sum larger. Do it when the sum is too small."],
    ["둘 다 처음으로 ¦ Both back to the start", "다시 시작하면 이미 확인한 쌍을 반복합니다. ¦ Restarting repeats pairs already checked."],
    ["아무것도 옮기지 않는다 ¦ Neither", "합이 맞을 때만 멈춥니다. ¦ You stop only when the sum matches."]
  ],
  [
    "sliding window", "[2, 1, 5, 1, 3]   k = 3",
    "연속한 3개의 합이 8([2, 1, 5])일 때, 한 칸 오른쪽 구간의 합을 가장 적은 계산으로 구하는 식은 무엇입니까? ¦ The sum of the first three items, [2, 1, 5], is 8. What is the cheapest way to get the sum of the next window?",
    "8 - 2 + 1",
    "빠지는 값 2를 빼고 새로 들어오는 값 1을 더하면 [1, 5, 1]의 합 7이 됩니다. ¦ Subtract the 2 that leaves and add the 1 that enters, giving 7 for [1, 5, 1].",
    ["1 + 5 + 1", "결과는 같지만 모든 원소를 다시 더합니다. 구간이 길수록 느려집니다. ¦ The result is right, but it adds everything again and slows down for longer windows."],
    ["8 + 1", "구간에서 빠지는 2를 빼지 않았습니다. ¦ The 2 that leaves was not subtracted."],
    ["8 - 5 + 3", "맨 앞의 값이 빠지고 바로 다음 값이 들어와야 합니다. ¦ The first item should leave and the very next one should enter."]
  ],
  [
    "prefix sums", "a      = [2, 4, 1, 3]\nprefix = [0, 2, 6, 7, 10]",
    "`prefix`로 `a[1] + a[2] + a[3]`을 구하는 식은 무엇입니까? ¦ How do you get `a[1] + a[2] + a[3]` from `prefix`?",
    "prefix[4] - prefix[1]",
    "`prefix[i]`는 앞의 i개를 더한 값입니다. 10 - 2 = 8이며 덧셈을 반복하지 않습니다. ¦ `prefix[i]` is the sum of the first i items, so 10 - 2 = 8 with no repeated adding.",
    ["prefix[3] - prefix[1]", "7 - 2 = 5로, `a[3]`이 빠져 있습니다. ¦ 7 - 2 = 5 leaves out `a[3]`."],
    ["prefix[4] - prefix[0]", "10으로, `a[0]`까지 포함합니다. ¦ 10 also includes `a[0]`."],
    ["prefix[1] + prefix[3]", "누적 합끼리 더하면 앞부분을 중복해 셉니다. ¦ Adding prefix sums counts the front part twice."]
  ],
  [
    "modular arithmetic", "['월', '화', '수', '목', '금', '토', '일']\n   0    1    2    3    4    5    6 ¦ ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']\n    0      1      2      3      4      5      6",
    "오늘이 토요일(번호 5)입니다. 10일 뒤의 요일 번호를 구하는 식은 무엇입니까? ¦ Today is Saturday (index 5). Which expression gives the weekday index 10 days from now?",
    "(5 + 10) % 7",
    "15를 7로 나눈 나머지는 1이므로 화요일입니다. 나머지 연산은 끝에서 처음으로 돌아가는 계산에 씁니다. ¦ The remainder of 15 divided by 7 is 1, which is Tuesday. Modulo wraps from the end back to the start.",
    ["5 + 10 % 7", "나머지를 먼저 계산해 5 + 3 = 8이 되고, 번호의 범위를 벗어납니다. ¦ `%` runs first, giving 5 + 3 = 8, which is out of range."],
    ["(5 + 10) / 7", "나눗셈은 요일이 아니라 몇 주가 지났는지를 구합니다. ¦ Division tells you how many weeks passed, not the day."],
    ["(5 * 10) % 7", "날짜는 곱하지 않고 더합니다. ¦ Days are added, not multiplied."]
  ],
  [
    "complexity proof", "while n > 1:\n    n = n // 2",
    "`n`이 1024일 때 이 반복문은 몇 번 실행됩니까? ¦ How many times does this loop run when `n` is 1024?",
    "10",
    "절반으로 줄이는 횟수는 log₂ 1024 = 10입니다. 그래서 시간 복잡도는 O(log n)입니다. ¦ Halving 1024 down to 1 takes log₂ 1024 = 10 steps, so this is O(log n).",
    ["1023", "하나씩 줄일 때의 횟수입니다. ¦ That is the count when subtracting 1 each time."],
    ["512", "첫 번째 반복이 끝났을 때의 `n` 값입니다. ¦ That is the value of `n` after the first round."],
    ["2", "2는 나누는 수이며 횟수가 아닙니다. ¦ 2 is the divisor, not the count."]
  ]
];
