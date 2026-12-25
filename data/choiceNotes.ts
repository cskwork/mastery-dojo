import type { LearningDrill } from "@/data/dojoTypes";
import { en, type Bilingual } from "@/data/questions/types";

// Why each wrong option of a hand-written drill is wrong, in the order the wrong options
// appear in `choices`. A note never states the right answer outright: it is shown while the
// learner may still try again.
type Notes = readonly [Bilingual, Bilingual, Bilingual];

const python: Record<string, Notes> = {
  "foundations-variable": [
    "3은 더하는 값입니다. `score`에는 더한 결과가 저장됩니다. ¦ 3 is the amount added. `score` stores the result of the addition.",
    "4는 첫 줄에서 저장한 값입니다. 둘째 줄에서 값이 바뀝니다. ¦ 4 is the value from the first line. The second line changes it.",
    "식 자체가 아니라 계산한 결과가 저장됩니다. ¦ Python stores the computed result, not the expression."
  ],
  "foundations-string-type": [
    "42에는 따옴표가 없으므로 정수(`int`)입니다. ¦ 42 has no quotes, so it is an integer (`int`).",
    "4.2는 소수점이 있는 실수(`float`)입니다. ¦ 4.2 is a number with a decimal point (`float`).",
    "`True`는 참을 나타내는 불리언(`bool`)입니다. ¦ `True` is a boolean (`bool`)."
  ],
  "foundations-branch": [
    "`slow`는 `speed`가 5보다 작을 때 실행됩니다. 지금은 8입니다. ¦ `slow` runs when `speed` is below 5. Here it is 8.",
    "`if`와 `else`는 둘 중 하나만 실행됩니다. ¦ Only one of `if` and `else` ever runs.",
    "조건이 거짓이면 `else`가 실행되므로 항상 하나는 실행됩니다. ¦ `else` covers the false case, so one of them always runs."
  ],
  "foundations-debug-indent": [
    "`range(2)`는 0과 1을 만드는 올바른 코드입니다. ¦ `range(2)` is correct and produces 0 and 1.",
    "변수 이름 `n`에는 문제가 없습니다. ¦ There is nothing wrong with the name `n`.",
    "`for`에는 `in`을 씁니다. `==`는 값을 비교하는 기호입니다. ¦ `for` needs `in`. `==` compares values."
  ],
  "data-list-index": [
    "`Ada`는 `names[0]`입니다. 번호는 0부터 시작합니다. ¦ `Ada` is `names[0]`. Positions start at 0.",
    "`Grace`는 `names[2]`입니다. ¦ `Grace` is `names[2]`.",
    "1번은 있는 번호입니다. `names[3]`부터 `IndexError`가 납니다. ¦ Position 1 exists. `IndexError` starts at `names[3]`."
  ],
  "data-dict-get": [
    "`Ada`는 키 `name`의 값입니다. 여기서는 `city`를 찾습니다. ¦ `Ada` belongs to the key `name`. This looks up `city`.",
    "`city`는 찾는 키이며, `get`은 키를 반환하지 않습니다. ¦ `city` is the key being looked up. `get` does not return keys.",
    "`KeyError`는 `profile[\"city\"]`로 찾을 때 납니다. `get`은 오류를 내지 않습니다. ¦ `profile[\"city\"]` would raise `KeyError`. `get` does not."
  ],
  "data-comprehension": [
    "`n + 4`는 4, 5, 6을 만듭니다. ¦ `n + 4` gives 4, 5, 6.",
    "`range`에는 곱셈을 할 수 없어서 `TypeError`가 납니다. ¦ A `range` cannot be multiplied, so this raises `TypeError`.",
    "`for` 뒤에는 숫자가 아니라 변수 이름이 와야 합니다. ¦ `for` needs a variable name, not a number."
  ],
  "data-debug-key": [
    "파이썬에는 끝에 `!`를 붙이는 문법이 없습니다. ¦ Python has no `!` after an expression.",
    "딕셔너리의 키는 점(`.`)으로 읽을 수 없습니다. `AttributeError`가 납니다. ¦ Dictionary keys cannot be read with a dot. This raises `AttributeError`.",
    "빈 리스트로 바꾸면 이름으로 값을 찾을 수 없습니다. ¦ With an empty list you cannot look up a value by name."
  ],
  "design-return": [
    "6은 전달한 값입니다. 함수가 곱한 값을 반환합니다. ¦ 6 is what you passed in. The function returns it multiplied.",
    "`double`은 함수의 이름이며 반환값이 아닙니다. ¦ `double` is the name of the function, not its result.",
    "`None`은 `return`이 없을 때 나옵니다. ¦ `None` would appear if there were no `return`."
  ],
  "design-exception": [
    "`KeyError`는 딕셔너리에 없는 키를 찾을 때 납니다. ¦ `KeyError` is for a missing dictionary key.",
    "`TypeError`는 타입이 맞지 않을 때 납니다. 문자열은 `int`가 받을 수 있는 타입입니다. ¦ `TypeError` is for a wrong type. `int` does accept strings.",
    "`StopIteration`은 이터레이터가 끝났을 때 납니다. ¦ `StopIteration` marks the end of an iterator."
  ],
  "design-module": [
    "순서가 바뀌었습니다. 모듈이 이름보다 먼저 나와야 합니다. ¦ The order is reversed. The module comes before the name.",
    "맨 앞에 모듈을 지정하는 단어가 빠졌습니다. ¦ The word that introduces the module is missing at the start.",
    "`include`는 파이썬의 문법이 아닙니다. ¦ `include` is not Python syntax."
  ],
  "design-test": [
    "`=`는 값을 저장하는 기호라 `assert` 안에서 쓰면 문법 오류입니다. ¦ `=` assigns a value and is a syntax error inside `assert`.",
    "`expect`는 파이썬의 문장이 아니며 비교할 값도 없습니다. ¦ `expect` is not a Python statement, and nothing is compared.",
    "`check`는 파이썬의 문장이 아닙니다. ¦ `check` is not a Python statement."
  ],
  "mastery-class": [
    "클래스를 가져오는 것은 `import` 문입니다. ¦ Bringing in a class is the job of `import`.",
    "반복은 `for`와 `while`이 합니다. ¦ Loops come from `for` and `while`.",
    "오류는 `try`와 `except`로 처리합니다. ¦ Errors are handled with `try` and `except`."
  ],
  "mastery-context": [
    "`auto open`은 파이썬에 없는 문법입니다. ¦ `auto open` does not exist in Python.",
    "파이썬에는 이런 `close` 함수가 없고, 열자마자 닫게 되어 읽을 수도 없습니다. ¦ There is no such `close` function, and the file would be closed before you read it.",
    "`try`는 오류를 처리하는 문장이며 스스로 파일을 닫지 않습니다. ¦ `try` handles errors. It does not close files by itself."
  ],
  "mastery-async": [
    "`await`는 스레드를 만들지 않습니다. 보통 스레드 하나에서 차례를 바꿉니다. ¦ `await` creates no threads. Tasks usually take turns on one thread.",
    "태스크를 취소하려면 `task.cancel()`을 호출합니다. ¦ Cancelling a task takes `task.cancel()`.",
    "글자를 바이트로 바꾸는 것은 `encode()`입니다. ¦ Text becomes bytes with `encode()`."
  ],
  "mastery-big-o": [
    "리스트에서는 앞에서부터 하나씩 비교하므로 O(n)입니다. ¦ A list is searched item by item, which is O(n).",
    "중첩 반복은 보통 O(n²)입니다. ¦ A nested loop is usually O(n²).",
    "정렬은 O(n log n)이며 조회가 아닙니다. ¦ Sorting is O(n log n) and is not a lookup."
  ],
  "foundations-bool-logic": [
    "`False`가 되려면 두 비교 중 하나가 거짓이어야 합니다. 20은 18 이상이고 65보다 작습니다. ¦ For `False`, one comparison would have to fail. 20 is at least 18 and below 65.",
    "비교의 결과는 항상 참이나 거짓이며 `None`이 되지 않습니다. ¦ A comparison gives true or false, never `None`.",
    "따옴표가 있으면 글자(`str`)입니다. 비교의 결과는 글자가 아니라 참·거짓 값(`bool`)입니다. ¦ The quotes make it text (`str`). A comparison produces a truth value (`bool`), not text."
  ],
  "foundations-none": [
    "0은 '없음'이 아니라 숫자입니다. ¦ 0 is a number, not the absence of one.",
    "빈 문자열도 문자열이라는 값입니다. ¦ An empty string is still a string.",
    "`False`는 '거짓'이라는 의미가 있는 값입니다. ¦ `False` is a meaningful value: not true."
  ],
  "foundations-debug-equality": [
    "`if` 줄의 들여쓰기에는 문제가 없습니다. ¦ The `if` line is indented correctly.",
    "`:=`는 값을 저장하면서 쓰는 기호이며 비교하지 않습니다. ¦ `:=` stores a value inside an expression. It does not compare.",
    "`if` 줄 끝에는 콜론이 있어야 합니다. ¦ An `if` line must end with a colon."
  ],
  "foundations-while-break": [
    "1에서는 조건이 맞지 않아 반복을 계속합니다. ¦ At 1 the condition is false, so the loop continues.",
    "2에서도 조건이 맞지 않아 반복을 계속합니다. ¦ At 2 the condition is still false, so the loop continues.",
    "4가 되기 전에 `break`가 반복을 끝냅니다. ¦ `break` ends the loop before it can reach 4."
  ],
  "foundations-match-case": [
    "`switch`는 자바나 C의 문법이며 파이썬에는 없습니다. ¦ `switch` belongs to Java and C. Python does not have it.",
    "`case`는 블록 안에서 각 패턴을 적을 때 씁니다. 시작하는 단어가 아닙니다. ¦ `case` lists each pattern inside the block. It does not start it.",
    "`pattern`은 파이썬의 문법이 아닙니다. ¦ `pattern` is not Python syntax."
  ],
  "foundations-debug-mutable-default": [
    "튜플은 바꿀 수 없으므로 `append`할 수 없습니다. ¦ A tuple cannot be changed, so nothing could be appended.",
    "전역으로 만들면 모든 호출이 여전히 같은 리스트를 씁니다. ¦ A global list would still be shared by every call.",
    "두 번 추가하면 공유된 리스트에 값이 더 쌓일 뿐입니다. ¦ Appending twice only adds more to the shared list."
  ],
  "data-tuple-unpack": [
    "10은 첫 번째 값이므로 `x`에 저장됩니다. ¦ 10 comes first, so it goes to `x`.",
    "변수가 두 개이므로 튜플 전체가 아니라 값이 하나씩 저장됩니다. ¦ With two names, each gets one value instead of the whole tuple.",
    "`y`는 이 줄에서 값을 받으므로 오류가 나지 않습니다. ¦ This line gives `y` a value, so there is no error."
  ],
  "data-set-membership": [
    "리스트는 중복을 허용하고 하나씩 비교해 찾습니다. ¦ A list allows duplicates and is searched item by item.",
    "튜플도 중복을 허용하고 하나씩 비교해 찾습니다. ¦ A tuple also allows duplicates and is searched item by item.",
    "문자열은 글자를 담는 타입이며 값의 모음이 아닙니다. ¦ A string holds text, not a collection of values."
  ],
  "data-debug-copy": [
    "이름을 바꿔도 같은 리스트를 가리킵니다. ¦ A different name still points to the same list.",
    "출력은 리스트를 복제하지 않습니다. ¦ Printing does not duplicate the list.",
    "정렬은 순서만 바꾸며, `sort()`는 원본까지 바꿉니다. ¦ Sorting changes order, and `sort()` even changes the original."
  ],
  "data-pathlib": [
    "`pathlib`에는 `File`이라는 클래스가 없습니다. ¦ `pathlib` has no class named `File`.",
    "`pathlib`에는 `Folder`라는 클래스가 없습니다. ¦ `pathlib` has no class named `Folder`.",
    "`open`은 파일을 여는 함수이며 경로를 나타내지 않습니다. ¦ `open` is a function that opens a file, not a path."
  ],
  "data-csv-dictreader": [
    "단어의 순서가 바뀐 이름이며 `csv` 모듈에 없습니다. ¦ The words are swapped. The `csv` module has no such name.",
    "`json.loads`는 CSV가 아니라 JSON 문자열을 읽습니다. ¦ `json.loads` reads JSON text, not CSV.",
    "`Path`에는 `csv`라는 기능이 없습니다. ¦ `Path` has no `csv` feature."
  ],
  "data-debug-encoding": [
    "바이너리 모드로 읽으면 글자가 아니라 바이트를 얻으므로 직접 변환해야 합니다. ¦ Binary mode gives bytes, which you would still have to decode.",
    "줄바꿈을 지워도 글자를 잘못 읽는 문제는 남습니다. ¦ Removing line breaks does not fix misread characters.",
    "`eval`은 코드를 실행하는 함수이며 위험하기까지 합니다. ¦ `eval` runs code, which is unrelated and unsafe."
  ],
  "design-higher-order": [
    "4는 전달한 값입니다. `apply`가 함수를 한 번 적용합니다. ¦ 4 is the input. `apply` still runs the function on it.",
    "`double`은 전달한 함수이며 결과가 아닙니다. ¦ `double` is the function passed in, not the result.",
    "`apply`에는 `return`이 있으므로 `None`이 아닙니다. ¦ `apply` has a `return`, so the result is not `None`."
  ],
  "design-dependency-injection": [
    "전역 변수는 테스트끼리 영향을 주어 오히려 어렵게 만듭니다. ¦ Globals let tests affect each other and make this harder.",
    "숨긴 임포트는 가짜로 바꾸기 어렵습니다. ¦ Hidden imports are hard to replace with a fake.",
    "모든 예외를 잡으면 실패를 알아차리지 못합니다. ¦ Catching everything hides failures from the test."
  ],
  "design-debug-broad-except": [
    "모든 오류를 무시하면 문제를 찾을 수 없습니다. ¦ Ignoring every error makes problems invisible.",
    "무작위 값은 잘못된 결과를 만들 뿐입니다. ¦ Random values only produce wrong results.",
    "`raise`만 먼저 쓰면 처리할 예외가 없어 다른 오류가 납니다. ¦ A bare `raise` with no active exception causes another error."
  ],
  "design-contextmanager": [
    "이터레이터는 `for` 문에서 씁니다. ¦ Iterators power `for` loops.",
    "데코레이터는 `@`로 함수를 감싸는 기능입니다. ¦ Decorators wrap functions with `@`.",
    "메타클래스는 클래스를 만드는 방식을 정합니다. ¦ A metaclass controls how classes are created."
  ],
  "design-pytest-fixture": [
    "스레드는 동시에 실행하는 단위입니다. ¦ A thread is a unit of concurrent execution.",
    "휠은 패키지를 배포하는 파일 형식입니다. ¦ A wheel is a package file format.",
    "로거는 실행 기록을 남기는 객체입니다. ¦ A logger records what happens."
  ],
  "design-debug-circular-import": [
    "맨 위의 임포트를 늘리면 서로 기다리는 고리가 더 단단해집니다. ¦ More top-level imports only tighten the cycle.",
    "`eval`로 미루면 구조의 문제는 남고 코드가 위험해집니다. ¦ `eval` leaves the structure broken and adds risk.",
    "테스트를 지워도 두 모듈은 여전히 서로를 임포트합니다. ¦ Without tests, the modules still import each other."
  ],
  "mastery-descriptor": [
    "`__read__`라는 특별 메서드는 없습니다. ¦ There is no special method named `__read__`.",
    "`__attr__`라는 특별 메서드는 없습니다. ¦ There is no special method named `__attr__`.",
    "`__call__`은 객체를 함수처럼 호출할 때 실행됩니다. ¦ `__call__` runs when you call the object like a function."
  ],
  "mastery-protocol": [
    "`Enum`은 정해진 값의 목록을 만듭니다. ¦ `Enum` defines a fixed list of values.",
    "`Final`은 다시 대입하지 않을 이름을 표시합니다. ¦ `Final` marks a name that is never reassigned.",
    "`Literal`은 허용할 값을 직접 적습니다. ¦ `Literal` lists the exact values allowed."
  ],
  "mastery-debug-gil": [
    "CPython의 스레드는 GIL 때문에 파이썬 코드를 동시에 계산하지 못합니다. ¦ In CPython, the GIL keeps threads from computing Python code at the same time.",
    "`sleep`은 쉬는 시간만 늘립니다. ¦ `sleep` only adds waiting.",
    "이 코드에는 이벤트 루프가 없습니다. ¦ This code has no event loop."
  ],
  "mastery-taskgroup": [
    "`asyncio`에는 `ThreadGroup`이 없습니다. ¦ `asyncio` has no `ThreadGroup`.",
    "`asyncio`에는 `FutureList`가 없습니다. ¦ `asyncio` has no `FutureList`.",
    "`asyncio`에는 `QueuePool`이 없습니다. ¦ `asyncio` has no `QueuePool`."
  ],
  "mastery-profiling": [
    "`timeit`은 짧은 코드의 시간을 재며 함수별로 나눠 보여 주지 않습니다. ¦ `timeit` times a small snippet without a breakdown by function.",
    "`logging`은 메시지를 기록하는 모듈입니다. ¦ `logging` records messages.",
    "`traceback`은 오류가 난 경로를 보여 줍니다. ¦ `traceback` shows the path to an error."
  ],
  "mastery-debug-observability": [
    "성공 메시지만으로는 왜 실패했는지 알 수 없습니다. ¦ Success messages say nothing about a failure.",
    "지금 코드의 `pass`가 바로 그 문제입니다. ¦ That is exactly what the `pass` already does.",
    "제한 없는 재시도는 실패를 숨기고 부담을 늘립니다. ¦ Endless retries hide the failure and add load."
  ]
};

const postgresql: Record<string, Notes> = {
  "pg-foundations-select": [
    "SQL에는 데이터를 읽는 `GET` 명령이 없습니다. ¦ SQL has no `GET` command for reading rows.",
    "`FROM`이 `SELECT`보다 앞에 올 수 없습니다. ¦ `FROM` cannot come before `SELECT`.",
    "`SHOW`는 서버 설정값을 보여 줍니다. ¦ `SHOW` displays server settings."
  ],
  "pg-foundations-where": [
    "`ORDER BY`는 순서만 바꾸고 행을 빼지 않습니다. ¦ `ORDER BY` changes the order and removes nothing.",
    "`LIMIT`는 조건이 아니라 개수로 자릅니다. ¦ `LIMIT` cuts by number, not by condition.",
    "`RETURNING`은 바꾼 행의 값을 돌려줍니다. ¦ `RETURNING` gives back rows that were changed."
  ],
  "pg-foundations-debug-quotes": [
    "`WHERE`를 지우면 모든 사용자가 나옵니다. ¦ Without `WHERE` you get every user.",
    "`status`는 열 이름이라 이미 맞습니다. 문제는 비교하는 값입니다. ¦ `status` is a column and is fine. The value is the problem.",
    "테이블 이름에는 문제가 없습니다. ¦ The table name is fine."
  ],
  "pg-foundations-columns": [
    "열과 테이블의 자리가 바뀌었습니다. ¦ The columns and the table are swapped.",
    "SQL에는 `GET` 명령이 없습니다. ¦ SQL has no `GET` command.",
    "이렇게 쓰는 `SELECT ONLY`는 없고, 열 사이의 쉼표와 `FROM`도 빠졌습니다. ¦ There is no such `SELECT ONLY`, and the comma and `FROM` are missing."
  ],
  "pg-foundations-null": [
    "`= NULL`의 결과는 항상 알 수 없음이라 한 행도 나오지 않습니다. ¦ `= NULL` is always unknown, so it matches no rows.",
    "PostgreSQL에는 `==` 연산자가 없습니다. ¦ PostgreSQL has no `==` operator.",
    "`EMPTY`라는 조건식은 없습니다. ¦ There is no `EMPTY` predicate."
  ],
  "pg-foundations-order": [
    "`WHERE`에는 정렬이 아니라 참·거짓 조건을 적습니다. ¦ `WHERE` takes a true-or-false condition, not a sort.",
    "SQL의 정렬 절은 `SORT`가 아닙니다. ¦ The sorting clause of SQL is not `SORT`.",
    "`LIMIT`에는 열이 아니라 행의 개수를 적습니다. ¦ `LIMIT` takes a number of rows, not a column."
  ],
  "pg-foundations-insert-returning": [
    "`OUTPUT`은 SQL Server의 문법입니다. ¦ `OUTPUT` is SQL Server syntax.",
    "`SHOW`는 서버 설정값을 보여 줍니다. ¦ `SHOW` displays server settings.",
    "`SELECT NEW`라는 문법은 없습니다. ¦ There is no `SELECT NEW` syntax."
  ],
  "pg-foundations-update-where": [
    "`UPDATE`는 테이블을 만들지 않습니다. ¦ `UPDATE` never creates tables.",
    "글자 값도 바꿀 수 있습니다. ¦ Text can be updated.",
    "한 문장은 한 번만 커밋됩니다. ¦ A single statement commits once."
  ],
  "pg-foundations-like": [
    "`=`는 정확히 같은지 비교하므로 별표도 글자로 봅니다. ¦ `=` compares exactly and treats the star as a character.",
    "`ENDS`라는 연산자는 없습니다. ¦ There is no `ENDS` operator.",
    "`MATCH`라는 연산자는 없습니다. 정규식은 `~`로 비교합니다. ¦ There is no `MATCH` operator. Regular expressions use `~`."
  ],
  "pg-foundations-case": [
    "`IF ... RETURN`은 SQL 표현식이 아닙니다. ¦ `IF ... RETURN` is not an SQL expression.",
    "`WHEN`은 혼자 시작할 수 없습니다. ¦ `WHEN` cannot stand at the start by itself.",
    "`WHEN`과 `THEN`, `END`가 빠졌습니다. ¦ `WHEN`, `THEN`, and `END` are missing."
  ],
  "pg-foundations-debug-double-quotes": [
    "지금 코드가 바로 큰따옴표를 쓴 상태입니다. ¦ The query already uses double quotes.",
    "`status`를 지우면 비교할 대상이 없어집니다. ¦ Without `status` there is nothing to compare.",
    "`GROUP BY`는 행을 묶을 뿐 따옴표 문제를 고치지 않습니다. ¦ `GROUP BY` groups rows and does not fix the quotes."
  ],
  "pg-querying-join": [
    "`LEFT JOIN`은 왼쪽 테이블의 일치하지 않는 행도 남깁니다. ¦ `LEFT JOIN` also keeps unmatched rows of the left table.",
    "`FULL JOIN`은 양쪽의 일치하지 않는 행까지 모두 남깁니다. ¦ `FULL JOIN` keeps unmatched rows of both tables.",
    "`CROSS JOIN`은 조건 없이 모든 조합을 만듭니다. ¦ `CROSS JOIN` makes every combination without a condition."
  ],
  "pg-querying-order": [
    "SQL의 정렬 절은 `SORT`가 아닙니다. ¦ The sorting clause of SQL is not `SORT`.",
    "`WHERE`에는 정렬이 아니라 조건을 적습니다. ¦ `WHERE` takes a condition, not a sort.",
    "`GROUP BY`는 행을 묶는 절이며 `DESC`를 쓸 수 없습니다. ¦ `GROUP BY` forms groups and does not accept `DESC`."
  ],
  "pg-querying-debug-group": [
    "`COUNT(*)`를 지우면 구하려던 개수가 사라집니다. ¦ Removing `COUNT(*)` removes the number you wanted.",
    "`WHERE` 안에서는 집계 함수를 쓸 수 없습니다. ¦ Aggregates are not allowed in `WHERE`.",
    "이름을 바꿔도 집계하지 않은 열이 남아 있습니다. ¦ A new name still leaves a column that is not aggregated."
  ],
  "pg-querying-left-join": [
    "`INNER JOIN`은 주문이 없는 고객을 뺍니다. ¦ `INNER JOIN` drops customers without orders.",
    "`CROSS JOIN`은 모든 고객과 모든 주문을 짝짓습니다. ¦ `CROSS JOIN` pairs every customer with every order.",
    "PostgreSQL에는 `SEMI JOIN`이라고 적는 문법이 없습니다. ¦ PostgreSQL has no `SEMI JOIN` keyword."
  ],
  "pg-querying-having": [
    "`WHERE`는 그룹을 만들기 전에 실행되어 개수를 아직 모릅니다. ¦ `WHERE` runs before grouping, when no count exists yet.",
    "`GROUP` 뒤에는 `BY`와 열이 와야 합니다. ¦ `GROUP` must be followed by `BY` and columns.",
    "`FILTER GROUPS`라는 절은 없습니다. ¦ There is no `FILTER GROUPS` clause."
  ],
  "pg-querying-distinct-on": [
    "`ONLY ONE`이라는 문법은 없습니다. ¦ There is no `ONLY ONE` syntax.",
    "`GROUP BY` 뒤에는 `newest` 같은 말이 아니라 열을 적습니다. ¦ `GROUP BY` takes columns, not a word such as `newest`.",
    "`UNIQUE ROW`라는 문법은 없습니다. ¦ There is no `UNIQUE ROW` syntax."
  ],
  "pg-querying-window-row-number": [
    "`row_number()`는 인수를 받지 않습니다. 나누는 기준은 다른 곳에 적습니다. ¦ `row_number()` takes no arguments. The grouping goes elsewhere.",
    "문장처럼 적은 것이며 SQL 문법이 아닙니다. ¦ This reads like a sentence but is not SQL.",
    "`GROUP BY`를 쓰면 행이 계정마다 하나로 합쳐집니다. ¦ `GROUP BY` collapses each account into one row."
  ],
  "pg-querying-exists": [
    "`HAS`라는 조건식은 없습니다. ¦ There is no `HAS` predicate.",
    "`COUNT`와 `EXISTS`를 이렇게 이어 쓸 수 없습니다. ¦ `COUNT` and `EXISTS` cannot be combined like this.",
    "`JOIN EXISTS`라는 문법은 없습니다. ¦ There is no `JOIN EXISTS` syntax."
  ],
  "pg-querying-debug-left-where": [
    "`LEFT JOIN` 자체는 일치하지 않는 행을 남깁니다. 그 뒤에 빠집니다. ¦ `LEFT JOIN` itself keeps them. They are lost afterwards.",
    "기본 키가 없어도 조인의 결과는 같습니다. ¦ A primary key does not change the join result.",
    "개수를 세는 것과 관계없는 문제입니다. ¦ Counting has nothing to do with it."
  ],
  "pg-querying-union-all": [
    "`UNION DISTINCT`는 중복을 없앱니다. ¦ `UNION DISTINCT` removes duplicates.",
    "`INTERSECT ALL`은 양쪽에 모두 있는 행만 남깁니다. ¦ `INTERSECT ALL` keeps only rows found in both.",
    "`APPEND UNIQUE`라는 연산자는 없습니다. ¦ There is no `APPEND UNIQUE` operator."
  ],
  "pg-querying-debug-window-where": [
    "윈도우 함수는 `GROUP BY` 안에서 쓸 수 없습니다. ¦ Window functions are not allowed in `GROUP BY`.",
    "`OVER`가 없으면 `row_number()`가 동작하지 않습니다. ¦ `row_number()` needs `OVER`.",
    "`DISTINCT`를 붙여도 `WHERE`에서는 `rn`을 알 수 없습니다. ¦ `WHERE` still does not know `rn` with `DISTINCT`."
  ],
  "pg-schema-primary-key": [
    "`SELECT *`의 속도를 보장하지 않습니다. 데이터의 규칙을 정합니다. ¦ It sets a rule for the data. It does not promise a faster `SELECT *`.",
    "백업은 따로 준비해야 합니다. ¦ Backups are a separate task.",
    "글자의 길이는 열의 타입이 정합니다. ¦ Text length depends on the column type."
  ],
  "pg-schema-index": [
    "PostgreSQL에는 `ADD INDEX` 문이 없습니다. ¦ PostgreSQL has no `ADD INDEX` statement.",
    "`CREATE SEARCH`라는 문은 없습니다. ¦ There is no `CREATE SEARCH` statement.",
    "`INDEX`만으로 시작하는 문은 없습니다. ¦ No statement starts with `INDEX` alone."
  ],
  "pg-schema-debug-unique": [
    "`VARCHAR`도 `TEXT`도 중복을 막지 않습니다. ¦ Neither `VARCHAR` nor `TEXT` stops duplicates.",
    "`id`를 지우면 행을 구별하기 더 어려워집니다. ¦ Dropping `id` only makes rows harder to tell apart.",
    "`ORDER BY`는 조회할 때의 순서만 정합니다. ¦ `ORDER BY` only sorts query results."
  ],
  "pg-schema-check": [
    "`UNIQUE`는 중복을 막으며 값의 범위를 확인하지 않습니다. ¦ `UNIQUE` prevents duplicates and does not test a range.",
    "`DEFAULT`는 값을 적지 않았을 때 넣을 값을 정합니다. ¦ `DEFAULT` supplies a value when none is given.",
    "`INDEX CHECK`라는 문법은 없습니다. ¦ There is no `INDEX CHECK` syntax."
  ],
  "pg-schema-not-null": [
    "`REQUIRED`는 SQL의 제약이 아닙니다. ¦ `REQUIRED` is not an SQL constraint.",
    "`NOT EMPTY`는 SQL의 제약이 아닙니다. ¦ `NOT EMPTY` is not an SQL constraint.",
    "`CHECK` 뒤에는 괄호로 묶은 조건식이 필요합니다. ¦ `CHECK` needs a condition in parentheses."
  ],
  "pg-schema-composite-index": [
    "`tenant_id`가 없어서 한 테넌트의 행을 바로 찾지 못합니다. ¦ Without `tenant_id` it cannot jump to one tenant.",
    "쿼리에서 쓰지 않는 열을 인덱싱합니다. ¦ It indexes a column the query never uses.",
    "`WHERE` 뒤에는 참·거짓 조건이 필요하고, 정렬에도 도움이 되지 않습니다. ¦ `WHERE` needs a condition, and the sort gets no help."
  ],
  "pg-schema-partial-index": [
    "`CREATE PARTIAL`이라는 문은 없습니다. ¦ There is no `CREATE PARTIAL` statement.",
    "테이블과 열이 빠져 있고 조건도 완성되지 않았습니다. ¦ The table and columns are missing and the condition is incomplete.",
    "모든 행을 인덱스에 넣으므로 대기 중인 작업만 담지 않습니다. ¦ This would index every row, not only pending ones."
  ],
  "pg-schema-debug-jsonb-index": [
    "BRIN은 저장 순서와 값이 비슷한 큰 테이블에 씁니다. ¦ BRIN suits large tables stored in value order.",
    "외래 키는 다른 테이블의 행을 가리키는 제약입니다. ¦ A foreign key points to rows in another table.",
    "`VACUUM`은 정리 작업이며 검색 경로를 만들지 않습니다. ¦ `VACUUM` cleans up. It does not create a search path."
  ],
  "pg-schema-migration-transaction": [
    "인덱스를 숨기는 기능과 관계없습니다. ¦ It has nothing to do with hiding indexes.",
    "트랜잭션 안에서도 제약은 그대로 검사합니다. ¦ Constraints are still checked inside a transaction.",
    "`SELECT`는 끝난 뒤에 다시 실행할 수 있습니다. ¦ `SELECT` can run again afterwards."
  ],
  "pg-schema-debug-check-cross-row": [
    "`CHECK`는 숫자와 시각을 비교할 수 있습니다. ¦ `CHECK` can compare numbers and times.",
    "`CHECK`는 모든 타입의 열에 쓸 수 있습니다. ¦ `CHECK` works on columns of any type.",
    "`CHECK`는 백업을 만들지 않습니다. ¦ `CHECK` never creates backups."
  ],
  "pg-schema-enum-lookup": [
    "쿼리마다 적어 두면 바꿀 때 모든 쿼리를 고쳐야 합니다. ¦ Hardcoding means editing every query for each change.",
    "제약이 없으면 잘못 적은 상태도 저장됩니다. ¦ With no constraint, misspelled statuses get in.",
    "인덱스는 상태의 설명이나 순서를 저장하지 못합니다. ¦ Indexes cannot hold labels or ordering for a status."
  ],
  "pg-production-transaction": [
    "`SAVE`라는 명령은 없습니다. ¦ There is no `SAVE` command.",
    "`FINISH`라는 명령은 없습니다. ¦ There is no `FINISH` command.",
    "`APPLY`라는 명령은 없습니다. ¦ There is no `APPLY` command."
  ],
  "pg-production-vacuum": [
    "`CHECKPOINT`는 메모리의 변경을 디스크에 기록합니다. ¦ `CHECKPOINT` flushes changes from memory to disk.",
    "`REINDEX`는 인덱스를 다시 만듭니다. ¦ `REINDEX` rebuilds indexes.",
    "`LISTEN`은 알림을 받을 때 씁니다. ¦ `LISTEN` subscribes to notifications."
  ],
  "pg-production-debug-pool": [
    "인덱스를 끄면 쿼리만 느려집니다. ¦ Disabling indexes only slows queries.",
    "`VACUUM`은 연결의 수와 관계없습니다. ¦ `VACUUM` has nothing to do with connections.",
    "비밀번호를 SQL에 적으면 위험할 뿐 연결은 줄지 않습니다. ¦ Passwords in SQL are a risk and save no connections."
  ],
  "pg-production-isolation": [
    "`Serializable`은 가장 엄격한 수준이며 직접 지정해야 합니다. ¦ `Serializable` is the strictest level and must be requested.",
    "PostgreSQL에서 이 수준은 한 단계 위의 수준과 똑같이 동작하며 기본값도 아닙니다. ¦ In PostgreSQL this behaves like the next level up, and it is not the default.",
    "`Snapshot Only`라는 수준은 없습니다. ¦ There is no level called `Snapshot Only`."
  ],
  "pg-production-serializable-retry": [
    "실패한 문장만 무시해도 트랜잭션 전체가 이미 취소된 상태입니다. ¦ The whole transaction is already aborted, not just one statement.",
    "제약을 끄면 데이터만 위험해집니다. ¦ Disabling constraints only puts the data at risk.",
    "`VACUUM FULL`은 저장 공간을 정리하는 무거운 작업입니다. ¦ `VACUUM FULL` is a heavy space clean-up."
  ],
  "pg-production-debug-seq-scan": [
    "`SELECT *`를 늘리면 읽는 데이터만 많아집니다. ¦ More `SELECT *` only reads more data.",
    "`WHERE`를 지우면 모든 행이 결과로 나옵니다. ¦ Without `WHERE`, every row is returned.",
    "`COMMIT`은 조회 방법을 바꾸지 않습니다. ¦ `COMMIT` does not change how rows are found."
  ],
  "pg-production-debug-idle-transaction": [
    "`SELECT` 문법은 그대로 쓸 수 있습니다. ¦ `SELECT` syntax still works.",
    "인덱스는 테이블로 바뀌지 않습니다. ¦ Indexes never turn into tables.",
    "역할의 권한은 바뀌지 않습니다. ¦ Role permissions are not affected."
  ],
  "pg-production-deadlock": [
    "순서가 무작위이면 서로 기다릴 가능성이 커집니다. ¦ A random order makes waiting on each other more likely.",
    "외래 키를 꺼도 행 잠금은 남고 데이터만 위험해집니다. ¦ Row locks remain, and the data loses protection.",
    "연결을 늘리면 동시에 부딪칠 일이 많아집니다. ¦ More connections mean more collisions."
  ],
  "pg-production-logical-replication": [
    "토픽과 컨슈머 그룹은 Kafka의 용어입니다. ¦ Topics and consumer groups belong to Kafka.",
    "기본 키는 필요할 수 있지만 트리거로 복제하지 않습니다. ¦ A primary key can matter, but triggers do not do the replication.",
    "`VACUUM`과 `ANALYZE`는 관리 작업입니다. ¦ `VACUUM` and `ANALYZE` are maintenance."
  ],
  "pg-production-pitr": [
    "스키마 덤프에는 데이터의 변경 기록이 없습니다. ¦ A schema dump has no history of data changes.",
    "연결 풀은 접속을 관리할 뿐 복구와 관계없습니다. ¦ A pool manages connections, not recovery.",
    "`CHECK`는 값의 규칙이며 과거로 되돌리지 못합니다. ¦ `CHECK` validates values and cannot go back in time."
  ],
  "pg-production-least-privilege": [
    "역할 이름은 소문자로 써도 됩니다. ¦ Role names may be lowercase.",
    "애플리케이션도 역할로 접속합니다. ¦ Applications do connect with roles.",
    "`GRANT`와 `VACUUM`은 관계가 없습니다. ¦ `GRANT` has nothing to do with `VACUUM`."
  ]
};

const redis: Record<string, Notes> = {
  "stream-foundations-xadd": [
    "`LPUSH`는 리스트의 앞에 값을 넣습니다. ¦ `LPUSH` adds to the front of a list.",
    "`SET`은 문자열 키의 값을 저장합니다. ¦ `SET` stores a string value.",
    "`PUBLISH`는 구독자에게 보낼 뿐 저장하지 않습니다. ¦ `PUBLISH` sends to subscribers and stores nothing."
  ],
  "stream-foundations-range": [
    "`SCAN`은 키의 이름을 훑습니다. ¦ `SCAN` walks through key names.",
    "`BLPOP`은 리스트에서 값을 꺼냅니다. ¦ `BLPOP` takes values out of a list.",
    "`GETRANGE`는 문자열의 일부를 읽습니다. ¦ `GETRANGE` reads part of a string."
  ],
  "stream-foundations-debug-type": [
    "JSON을 쓰더라도 필드의 값으로 넣어야 합니다. ¦ Even JSON has to be the value of a field.",
    "`GET`은 문자열을 읽는 명령이라 관계없습니다. ¦ `GET` reads strings and does not help.",
    "`SET`으로 바꾸면 스트림이 아니라 값 하나만 남습니다. ¦ With `SET` you get one value, not a stream."
  ],
  "stream-foundations-id-format": [
    "UUID는 시간 순서대로 커지지 않습니다. ¦ UUIDs do not grow with time.",
    "토픽과 파티션으로 위치를 나타내는 것은 Kafka입니다. ¦ Topic and partition positions are how Kafka works.",
    "ID는 JSON 필드가 아니라 엔트리에 따로 붙습니다. ¦ The ID is attached to the entry, not a JSON field."
  ],
  "stream-foundations-bounds": [
    "`$`는 `XREAD`에서 '지금 이후'를 뜻합니다. ¦ `$` means from now on in `XREAD`.",
    "`*`는 ID 생성에, `>`는 `XREADGROUP`에 씁니다. ¦ `*` generates IDs and `>` belongs to `XREADGROUP`.",
    "`START`와 `END`라는 특별한 ID는 없습니다. ¦ `START` and `END` are not special IDs."
  ],
  "stream-foundations-xrevrange": [
    "`XRANGE`에는 `DESC` 옵션이 없습니다. ¦ `XRANGE` has no `DESC` option.",
    "`XREAD`에는 `REVERSE` 옵션이 없습니다. ¦ `XREAD` has no `REVERSE` option.",
    "`XTAIL`이라는 명령은 없습니다. ¦ There is no `XTAIL` command."
  ],
  "stream-foundations-xread": [
    "`XREADGROUP`은 컨슈머 그룹이 있어야 합니다. ¦ `XREADGROUP` requires a consumer group.",
    "`XRANGEGROUP`이라는 명령은 없습니다. ¦ There is no `XRANGEGROUP` command.",
    "`SUBSCRIBE`는 스트림이 아니라 Pub/Sub 채널을 듣습니다. ¦ `SUBSCRIBE` listens to Pub/Sub channels, not streams."
  ],
  "stream-foundations-multi-stream": [
    "`STREAMS`가 없고 키와 ID를 번갈아 적었습니다. ¦ `STREAMS` is missing, and keys and IDs alternate.",
    "키와 ID를 콜론으로 붙이지 않습니다. 단어도 `STREAMS`입니다. ¦ Keys and IDs are not joined with a colon, and the word is `STREAMS`.",
    "`MULTI` 옵션은 없고 시작할 ID도 빠졌습니다. ¦ There is no `MULTI` option, and the start IDs are missing."
  ],
  "stream-foundations-debug-start-id": [
    "스트림은 엔트리를 보관하므로 다시 읽을 수 있습니다. ¦ Streams keep their entries, so replay works.",
    "이 명령은 `BLOCK`을 쓰지도 않습니다. ¦ This command does not use `BLOCK` at all.",
    "`XREAD`는 컨슈머 그룹 없이 씁니다. ¦ `XREAD` works without a consumer group."
  ],
  "stream-foundations-debug-old-id": [
    "`XADD`에는 ID를 직접 적을 수 있습니다. ¦ `XADD` does accept explicit IDs.",
    "필드는 JSON이 아니어도 됩니다. ¦ Fields do not have to be JSON.",
    "만료 시간을 설정한 명령이 없습니다. ¦ Nothing here sets an expiry."
  ],
  "stream-foundations-xdel": [
    "`DELENTRY`라는 명령은 없습니다. ¦ There is no `DELENTRY` command.",
    "`XACK`은 처리했다고 표시할 뿐 엔트리를 지우지 않습니다. ¦ `XACK` marks an entry as handled but does not delete it.",
    "`XTRIM`은 길이나 최소 ID를 기준으로 오래된 엔트리를 잘라 냅니다. ¦ `XTRIM` cuts old entries by length or minimum ID."
  ],
  "stream-producers-basic": [
    "`XREAD`는 읽는 명령입니다. ¦ `XREAD` reads entries.",
    "`HSET`은 해시에 필드를 저장합니다. ¦ `HSET` stores fields in a hash.",
    "`PUBLISH`는 채널로 보낼 뿐 저장하지 않습니다. ¦ `PUBLISH` sends to a channel and stores nothing."
  ],
  "stream-producers-dollar": [
    "`>`는 `XREADGROUP`에서 아직 전달하지 않은 엔트리를 뜻합니다. ¦ `>` means never-delivered entries in `XREADGROUP`.",
    "`*`는 `XADD`에서 ID를 만들게 합니다. ¦ `*` asks `XADD` to generate an ID.",
    "`0-0`은 처음부터 모두 읽습니다. ¦ `0-0` reads everything from the start."
  ],
  "stream-producers-debug-bounds": [
    "스트림을 지우면 이전 엔트리도 사라집니다. ¦ Deleting the stream deletes the history too.",
    "`SET`은 스트림을 읽는 위치와 관계없습니다. ¦ `SET` does not affect where a stream is read.",
    "이 명령은 `BLOCK`을 쓰지 않으며, 문제는 시작 위치입니다. ¦ There is no `BLOCK` here. The starting point is the issue."
  ],
  "stream-producers-approx-trim": [
    "`FAST`라는 옵션은 없습니다. ¦ There is no `FAST` option.",
    "`XADD`에는 `TRIM APPROX`가 없습니다. ¦ `XADD` has no `TRIM APPROX`.",
    "`COUNT`는 읽을 때 개수를 제한합니다. ¦ `COUNT` limits how much is read."
  ],
  "stream-producers-minid": [
    "`MAXLEN`은 ID가 아니라 개수를 기준으로 자릅니다. ¦ `MAXLEN` trims by count, not by ID.",
    "`MAXID`라는 옵션은 없습니다. ¦ There is no `MAXID` option.",
    "`OLDERTHAN`이라는 옵션은 없습니다. ¦ There is no `OLDERTHAN` option."
  ],
  "stream-producers-schema-version": [
    "무작위 값으로는 형식을 구별할 수 없습니다. ¦ Random data does not identify a format.",
    "이벤트에 비밀번호를 넣으면 안 됩니다. ¦ A password never belongs in an event.",
    "마지막으로 읽은 ID는 컨슈머가 관리합니다. ¦ The last ID read is the consumer's own state."
  ],
  "stream-producers-debug-field-order": [
    "`XREADGROUP`은 읽는 명령입니다. ¦ `XREADGROUP` reads entries.",
    "`STREAMS`는 `XREAD`에서 씁니다. ¦ `STREAMS` belongs to `XREAD`.",
    "`type`은 올바른 필드 이름입니다. ¦ `type` is a valid field name."
  ],
  "stream-producers-count-batch": [
    "Redis의 `XREAD`에는 `LIMIT`가 없습니다. ¦ `XREAD` in Redis has no `LIMIT`.",
    "`MAXLEN`은 저장할 개수를 정합니다. ¦ `MAXLEN` limits what is stored.",
    "`BATCHONLY`라는 옵션은 없습니다. ¦ There is no `BATCHONLY` option."
  ],
  "stream-producers-pipeline": [
    "`KEYS`는 모든 키를 훑어 Redis를 느리게 합니다. ¦ `KEYS` scans every key and slows Redis down.",
    "필드마다 스트림을 나누면 명령이 더 늘어납니다. ¦ One stream per field means more commands.",
    "프로듀서가 기다리면 전송이 더 느려집니다. ¦ Blocking the producer only slows sending."
  ],
  "stream-producers-debug-unbounded": [
    "컨슈머 이름은 추가하는 명령에 적지 않습니다. ¦ Consumer names are not part of an append.",
    "`XADD`에는 `GROUP` 옵션이 없습니다. ¦ `XADD` has no `GROUP` option.",
    "Redis에는 `COMMIT` 명령이 없습니다. ¦ Redis has no `COMMIT` command."
  ],
  "stream-producers-xtrim-exact": [
    "`XDEL`은 ID를 적어 지우며 `MAXLEN`을 받지 않습니다. ¦ `XDEL` deletes by ID and does not take `MAXLEN`.",
    "`XRANGE`는 읽기만 합니다. ¦ `XRANGE` only reads.",
    "`TRIM`이라는 명령은 없습니다. ¦ There is no `TRIM` command."
  ],
  "stream-producers-debug-json-blob": [
    "값은 문자열이므로 JSON도 저장할 수 있습니다. ¦ Values are strings, so JSON is allowed.",
    "`XADD`는 문자열을 저장합니다. ¦ `XADD` stores strings.",
    "확인 처리는 형식과 관계없이 직접 해야 합니다. ¦ Acknowledging is always explicit, whatever the format."
  ],
  "stream-consumers-group": [
    "`XREAD`에는 `CREATE`가 없습니다. ¦ `XREAD` has no `CREATE`.",
    "`GROUP BY`는 SQL의 문법입니다. ¦ `GROUP BY` is SQL.",
    "`XACK`은 처리 완료를 표시합니다. ¦ `XACK` marks entries as handled."
  ],
  "stream-consumers-ack": [
    "`XDEL`은 엔트리를 지우지만 펜딩 목록의 ID는 남습니다. ¦ `XDEL` deletes the entry, but its ID stays pending.",
    "`XTRIM`은 오래된 엔트리를 잘라 낼 뿐입니다. ¦ `XTRIM` only cuts old entries.",
    "`XINFO`는 정보를 보여 주기만 합니다. ¦ `XINFO` only shows information."
  ],
  "stream-consumers-debug-pending": [
    "처리하기 전에 지우면 실패했을 때 데이터를 잃습니다. ¦ Deleting first loses the data if processing fails.",
    "읽는 위치를 바꿔도 이미 받은 엔트리는 남습니다. ¦ Changing the start does not clear entries already delivered.",
    "메시지마다 그룹을 만들면 펜딩 목록만 더 늘어납니다. ¦ A group per message only multiplies pending lists."
  ],
  "stream-consumers-create-mkstream": [
    "`NOMKSTREAM`은 반대로 만들지 않게 하는 `XADD` 옵션입니다. ¦ `NOMKSTREAM` does the opposite and belongs to `XADD`.",
    "`CREATEKEY`라는 옵션은 없습니다. ¦ There is no `CREATEKEY` option.",
    "`AUTOSTREAM`이라는 옵션은 없습니다. ¦ There is no `AUTOSTREAM` option."
  ],
  "stream-consumers-readgroup-syntax": [
    "스트림의 이름은 `STREAMS` 뒤에 적어야 합니다. ¦ The stream name must follow `STREAMS`.",
    "`XREAD`에는 `GROUP`이 없습니다. ¦ `XREAD` has no `GROUP`.",
    "`XGROUP`은 그룹을 관리하는 명령이며 읽지 않습니다. ¦ `XGROUP` manages groups. It does not read."
  ],
  "stream-consumers-xpending": [
    "`XWAITING`이라는 명령은 없습니다. ¦ There is no `XWAITING` command.",
    "`XINFO STREAM`은 스트림 전체의 정보를 보여 줍니다. ¦ `XINFO STREAM` describes the stream as a whole.",
    "`XREAD`에는 `PENDING` 옵션이 없습니다. ¦ `XREAD` has no `PENDING` option."
  ],
  "stream-consumers-history-id": [
    "`>`는 아직 전달하지 않은 새 엔트리를 받습니다. ¦ `>` asks for new entries that were never delivered.",
    "`$`는 `XREAD`에서 '지금 이후'를 뜻합니다. ¦ `$` means from now on in `XREAD`.",
    "`*`는 `XADD`에서 ID를 만들게 합니다. ¦ `*` asks `XADD` to generate an ID."
  ],
  "stream-consumers-noack": [
    "`AUTOACK`이라는 옵션은 없습니다. ¦ There is no `AUTOACK` option.",
    "`SKIPPEL`이라는 옵션은 없습니다. ¦ There is no `SKIPPEL` option.",
    "`ACKEDONLY`라는 옵션은 없습니다. ¦ There is no `ACKEDONLY` option."
  ],
  "stream-consumers-debug-no-shared-name": [
    "두 워커의 그룹은 모두 `workers`입니다. ¦ Both workers use the group `workers`.",
    "`BLOCK`은 컨슈머 그룹에서도 쓸 수 있습니다. ¦ `BLOCK` works with consumer groups.",
    "읽는 쪽이 `XADD`를 먼저 실행할 필요는 없습니다. ¦ Readers do not need to run `XADD`."
  ],
  "stream-consumers-xinfo-groups": [
    "`XPENDING` 뒤에는 스트림과 그룹의 이름을 적으며, 지연 정보는 나오지 않습니다. ¦ `XPENDING` takes a stream and a group, and does not report lag.",
    "`XREADGROUP`에는 `INFO`가 없습니다. ¦ `XREADGROUP` has no `INFO`.",
    "`INFO`는 서버의 정보를 보여 주는 명령입니다. ¦ `INFO` describes the server."
  ],
  "stream-consumers-debug-autoclaim-vs-xpending": [
    "지우면 처리하지 못한 작업을 잃습니다. ¦ Deleting loses the unfinished work.",
    "`NOACK`을 쓰면 실패한 작업을 추적할 수 없습니다. ¦ `NOACK` gives up tracking failed work.",
    "새 스트림을 만들어도 이전 스트림의 펜딩 작업은 남습니다. ¦ The old stream still has its pending work."
  ],
  "stream-operations-claim": [
    "`XADD`는 새 엔트리를 추가합니다. ¦ `XADD` appends new entries.",
    "`XTRIM`은 오래된 엔트리를 잘라 냅니다. ¦ `XTRIM` cuts old entries.",
    "`MONITOR`는 서버가 받는 명령을 보여 줍니다. ¦ `MONITOR` prints commands the server receives."
  ],
  "stream-operations-info": [
    "`INFO`에는 `STREAMS`라는 항목이 없습니다. ¦ `INFO` has no `STREAMS` section.",
    "Redis에는 `DESCRIBE` 명령이 없습니다. ¦ Redis has no `DESCRIBE` command.",
    "`XSTATS`라는 명령은 없습니다. ¦ There is no `XSTATS` command."
  ],
  "stream-operations-debug-backpressure": [
    "확인 처리를 끄면 실패한 작업을 다시 할 수 없습니다. ¦ Without acknowledgements, failed work cannot be retried.",
    "`KEYS`는 모든 키를 훑어 Redis를 더 느리게 합니다. ¦ `KEYS` scans every key and adds load.",
    "두 번 쓰면 처리할 양이 두 배가 됩니다. ¦ Writing twice doubles the work."
  ],
  "stream-operations-xautoclaim-cursor": [
    "비밀번호는 응답에 들어 있지 않습니다. ¦ The password is not part of the reply.",
    "`COUNT`는 요청할 때 내가 정하는 값입니다. ¦ `COUNT` is a value you choose in the request.",
    "필드의 순서로는 어디까지 확인했는지 알 수 없습니다. ¦ Field order does not say how far the scan got."
  ],
  "stream-operations-poison-message": [
    "계속 두면 펜딩 목록이 늘고 원인도 알 수 없습니다. ¦ The pending list grows and nobody looks at the cause.",
    "스트림 전체를 자르면 정상 이벤트까지 잃습니다. ¦ Trimming everything loses good events too.",
    "그룹의 이름을 바꿔도 같은 엔트리에서 다시 실패합니다. ¦ With a new name, the same entry fails again."
  ],
  "stream-operations-retention-vs-pel": [
    "`XADD`는 자른 뒤에도 ID를 계속 만듭니다. ¦ `XADD` keeps generating IDs after trimming.",
    "명령의 종류는 바뀌지 않습니다. ¦ Commands do not change into others.",
    "자르는 것은 확인 처리가 아닙니다. ¦ Trimming does not acknowledge anything."
  ],
  "stream-operations-fanout": [
    "이름이 같으면 한 컨슈머로 취급되어 이벤트를 나눠 갖게 됩니다. ¦ With one shared name they count as one consumer and split the events.",
    "`NOACK`은 추적을 끌 뿐 이벤트를 두 번 주지 않습니다. ¦ `NOACK` stops tracking. It does not deliver twice.",
    "지우면 분석 쪽이 이벤트를 받지 못합니다. ¦ After deletion, analytics would miss the events."
  ],
  "stream-operations-ordering": [
    "필드 이름은 순서에 영향을 주지 않습니다. ¦ Field names do not affect order.",
    "컨슈머마다 처리 속도가 달라 끝나는 순서는 바뀔 수 있습니다. ¦ Consumers work at different speeds, so finishing order varies.",
    "스트림이 다르면 서로의 순서는 보장되지 않습니다. ¦ Nothing is promised between different streams."
  ],
  "stream-operations-debug-non-idempotent": [
    "코드에서 `XACK`은 결제 뒤에 있습니다. ¦ In this code `XACK` comes after the charge.",
    "ID의 길이는 문제가 되지 않습니다. ¦ The length of the ID does not matter.",
    "이 코드에는 `COUNT`가 없습니다. ¦ There is no `COUNT` in this code."
  ],
  "stream-operations-monitoring": [
    "키의 개수로는 밀린 작업을 알 수 없습니다. ¦ The number of keys does not show a backlog.",
    "호스트 이름은 처리 상태를 알려 주지 않습니다. ¦ A hostname says nothing about processing.",
    "필드 이름으로는 문제가 생겼는지 알 수 없습니다. ¦ Field names do not reveal a problem."
  ],
  "stream-operations-debug-count-zero": [
    "`COUNT`는 키가 아니라 옵션입니다. ¦ `COUNT` is an option, not a key.",
    "`NOACK`을 쓰면 멈춘 작업을 찾을 수 없습니다. ¦ With `NOACK`, stuck work cannot be found.",
    "처리하기 전에 지우면 실패한 작업을 되살릴 수 없습니다. ¦ Deleting first makes failures unrecoverable."
  ],
  "stream-operations-xack-before-side-effect": [
    "읽는 위치는 이 코드에 나오지 않습니다. ¦ This code does not choose a read position.",
    "필드와 값의 쌍은 정상적인 형식입니다. ¦ Field-value pairs are the normal format.",
    "정확히 자르는지는 메일 전송과 관계없습니다. ¦ Exact trimming has nothing to do with sending the email."
  ]
};

export const choiceNotes: Record<string, Notes> = { ...python, ...postgresql, ...redis };

// Notes of a hand-written drill by canonical option value, in one language.
export function choiceNotesFor(drill: LearningDrill, read: (text: Bilingual) => string): Record<string, string> | undefined {
  const notes = choiceNotes[drill.id];
  if (!notes) return undefined;
  const wrong = drill.choices.filter((choice) => choice !== drill.answer);
  return Object.fromEntries(wrong.map((choice, index) => [choice, read(notes[index])]));
}

export function withChoiceNotes(drill: LearningDrill): LearningDrill {
  return { ...drill, choiceNotes: choiceNotesFor(drill, en) };
}
