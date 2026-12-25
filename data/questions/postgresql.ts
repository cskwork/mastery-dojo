import type { QuestionRow } from "@/data/questions/types";

// Checked against the PostgreSQL documentation (tutorial, SQL language, psql reference).
export const postgresqlQuestions: QuestionRow[] = [
  [
    "relational model", "users(id, name)\norders(id, user_id, amount)",
    "관계형 모델에서 '주문 한 건'은 어디에 저장됩니까? ¦ In the relational model, where is one single order stored?",
    "orders 테이블의 행 하나 ¦ One row of the orders table",
    "테이블은 같은 종류의 사실을 모으고, 행 하나가 사실 한 건, 열이 그 사실의 항목을 나타냅니다. ¦ A table collects one kind of fact: each row is one fact and each column is one detail of it.",
    ["orders 테이블의 열 하나 ¦ One column of the orders table", "열은 모든 주문의 같은 항목(예: `amount`)을 나타냅니다. ¦ A column holds the same detail, such as `amount`, for every order."],
    ["주문마다 새로 만든 테이블 ¦ A new table for each order", "주문이 늘어도 테이블은 그대로 두고 행을 추가합니다. ¦ More orders mean more rows, not more tables."],
    ["users 테이블의 name 열 ¦ The name column of users", "`users`에는 사용자 정보가 있습니다. 두 테이블은 `user_id`로 연결됩니다. ¦ `users` describes people. The two tables are linked through `user_id`."]
  ],
  [
    "psql basics", "",
    "`psql`에서 `users` 테이블의 열과 인덱스를 확인하는 명령은 무엇입니까? ¦ In `psql`, which command shows the columns and indexes of the `users` table?",
    "\\d users",
    "`\\d 이름`은 테이블의 구조를 보여 주는 psql 메타 명령입니다. ¦ `\\d name` is the psql meta command that describes a table.",
    ["\\q users", "`\\q`는 `psql`을 끝내는 명령입니다. ¦ `\\q` quits `psql`."],
    ["\\l users", "`\\l`은 데이터베이스 목록을 보여 줍니다. ¦ `\\l` lists databases."],
    ["DESCRIBE users;", "`DESCRIBE`는 MySQL 등에서 쓰는 명령이며 PostgreSQL에는 없습니다. ¦ `DESCRIBE` belongs to MySQL and others, not PostgreSQL."]
  ],
  [
    "SELECT list", "SELECT * FROM users;",
    "앱은 `id`와 `email`만 사용합니다. 나중에 열이 추가되어도 결과의 모양이 바뀌지 않는 쿼리는 무엇입니까? ¦ The app only uses `id` and `email`. Which query keeps the same result shape even if columns are added later?",
    "SELECT id, email FROM users;",
    "필요한 열을 직접 적으면 테이블에 열이 추가되어도 결과가 달라지지 않고, 읽는 데이터도 줄어듭니다. ¦ Naming the columns keeps the result stable when the table grows, and reads less data.",
    ["SELECT * FROM users LIMIT 2;", "`LIMIT`는 열이 아니라 행의 수를 제한합니다. ¦ `LIMIT` restricts rows, not columns."],
    ["SELECT users FROM id, email;", "`SELECT` 뒤에는 열을, `FROM` 뒤에는 테이블을 적습니다. ¦ Columns go after `SELECT` and the table after `FROM`."],
    ["SELECT DISTINCT * FROM users;", "`*`는 여전히 모든 열을 뜻하므로 열이 추가되면 결과도 바뀝니다. ¦ `*` still means every column, so new columns still appear."]
  ],
  [
    "WHERE predicates", "SELECT status, count(*)\nFROM orders\nWHERE amount > 100\nGROUP BY status;",
    "`amount`가 100 이하인 주문은 어떻게 됩니까? ¦ What happens to orders whose `amount` is 100 or less?",
    "그룹을 만들기 전에 빠지므로 개수에 들어가지 않는다 ¦ They are removed before grouping, so they are not counted",
    "`WHERE`는 `GROUP BY`보다 먼저 행을 걸러 냅니다. ¦ `WHERE` filters rows before `GROUP BY` forms groups.",
    ["개수를 센 뒤에 결과에서만 숨긴다 ¦ They are counted first and then hidden", "집계한 뒤에 거르는 것은 `HAVING`입니다. ¦ Filtering after counting is the job of `HAVING`."],
    ["모두 별도의 그룹으로 묶인다 ¦ They form a group of their own", "그룹은 `status` 값으로만 나뉩니다. ¦ Groups are formed only by `status`."],
    ["개수가 0으로 표시된다 ¦ They appear with a count of 0", "걸러진 행만 있던 상태는 0으로 나오지 않고 결과에 아예 나타나지 않습니다. ¦ A status with only filtered rows does not show up at all."]
  ],
  [
    "NULL logic", "SELECT NULL = NULL;",
    "이 쿼리의 결과는 무엇입니까? ¦ What is the result of this query?",
    "NULL",
    "`NULL`은 '알 수 없는 값'이므로 비교 결과도 알 수 없음, 즉 `NULL`입니다. 비어 있는지 확인할 때는 `IS NULL`을 씁니다. ¦ `NULL` means unknown, so comparing it gives unknown, which is `NULL`. Use `IS NULL` to test for it.",
    ["true", "알 수 없는 두 값이 같다고 말할 수 없습니다. 참을 얻으려면 `NULL IS NULL`을 씁니다. ¦ Two unknown values cannot be called equal. `NULL IS NULL` is what returns true."],
    ["false", "다르다고 확정할 수도 없습니다. 결과는 거짓이 아니라 알 수 없음입니다. ¦ You cannot be sure they differ either. The result is unknown, not false."],
    ["syntax error", "문법은 맞습니다. 다만 결과가 기대와 다를 수 있어서 `IS NULL`을 권장합니다. ¦ The syntax is valid. The result is just rarely what people expect."]
  ],
  [
    "ORDER BY and LIMIT", "SELECT * FROM posts LIMIT 5;",
    "이 쿼리로 '최신 글 5개'를 얻을 수 없는 이유는 무엇입니까? ¦ Why does this query not give you the 5 newest posts?",
    "정렬 기준이 없어서 어떤 5개가 나올지 보장되지 않는다 ¦ Without ORDER BY, which 5 rows you get is not guaranteed",
    "`ORDER BY created_at DESC`로 순서를 먼저 정한 다음 `LIMIT 5`로 잘라야 합니다. ¦ Set the order first with `ORDER BY created_at DESC`, then cut it with `LIMIT 5`.",
    ["`LIMIT`는 항상 가장 오래된 행을 반환한다 ¦ LIMIT always returns the oldest rows", "`LIMIT`는 정렬하지 않습니다. 오래된 행이 나올 수도 있지만 보장되지 않습니다. ¦ `LIMIT` does no sorting. You may see old rows, but nothing guarantees it."],
    ["`LIMIT`는 최대 1개만 반환한다 ¦ LIMIT returns at most one row", "`LIMIT 5`는 최대 5개를 반환합니다. ¦ `LIMIT 5` returns up to five rows."],
    ["`LIMIT`는 `WHERE`와 함께 써야 한다 ¦ LIMIT requires a WHERE clause", "`LIMIT`는 `WHERE` 없이도 쓸 수 있습니다. ¦ `LIMIT` works without `WHERE`."]
  ],
  [
    "DML RETURNING", "UPDATE products\nSET price = price * 2\nWHERE id = 7",
    "바뀐 `price`를 `SELECT` 없이 바로 받으려면 끝에 무엇을 붙입니까? ¦ What do you add at the end to get the new `price` back without a separate `SELECT`?",
    "RETURNING price",
    "`RETURNING`은 `INSERT`, `UPDATE`, `DELETE`가 바꾼 행의 값을 돌려줍니다. `UPDATE`에서는 바뀐 뒤의 값이 나옵니다. ¦ `RETURNING` sends back values of the rows an `INSERT`, `UPDATE`, or `DELETE` changed. For `UPDATE` you get the new value.",
    ["SHOW price", "`SHOW`는 서버 설정값을 보여 주는 명령입니다. ¦ `SHOW` displays server settings."],
    ["OUTPUT price", "`OUTPUT`은 SQL Server의 문법입니다. ¦ `OUTPUT` is SQL Server syntax."],
    ["ORDER BY price", "`UPDATE`에는 `ORDER BY`를 쓸 수 없고, 정렬은 값을 돌려주지도 않습니다. ¦ `UPDATE` has no `ORDER BY`, and sorting returns nothing by itself."]
  ],
  [
    "transaction basics", "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nROLLBACK;",
    "이 문장을 모두 실행한 뒤 두 계좌의 잔액은 어떻게 됩니까? ¦ After all of these statements, what happened to the two balances?",
    "둘 다 처음 값 그대로다 ¦ Both are unchanged",
    "`ROLLBACK`은 `BEGIN` 이후의 변경을 모두 취소합니다. 저장하려면 `COMMIT`을 실행합니다. ¦ `ROLLBACK` cancels everything since `BEGIN`. `COMMIT` would have saved it.",
    ["1번에서 2번으로 100이 옮겨진다 ¦ 100 moved from account 1 to account 2", "마지막이 `COMMIT`이었다면 맞습니다. ¦ That would be true if the last line were `COMMIT`."],
    ["1번에서만 100이 빠진다 ¦ Only account 1 lost 100", "트랜잭션의 변경은 모두 저장되거나 모두 취소됩니다. ¦ Changes in a transaction are saved together or cancelled together."],
    ["2번에만 100이 더해진다 ¦ Only account 2 gained 100", "마지막 `UPDATE`만 남는 일은 없습니다. 전부 취소됩니다. ¦ The last `UPDATE` cannot survive alone. Everything is cancelled."]
  ],
  [
    "data types", "",
    "금액 `19.99`를 오차 없이 저장하기에 가장 알맞은 타입은 무엇입니까? ¦ Which type best stores the amount `19.99` without rounding error?",
    "numeric(12, 2)",
    "`numeric`은 십진수를 정확히 저장합니다. 여기서 2는 소수점 아래 자릿수입니다. ¦ `numeric` stores decimal digits exactly. The 2 is the number of digits after the point.",
    ["double precision", "이진 부동소수점이라 많은 십진 소수를 근삿값으로 저장합니다. ¦ It is binary floating point, so many decimal fractions are stored approximately."],
    ["text", "글자로 저장하면 합계나 크기 비교를 바로 할 수 없고 숫자가 아닌 값도 들어갑니다. ¦ As text you cannot sum or compare amounts directly, and non-numbers get in."],
    ["integer", "소수 부분을 저장하지 못해 20으로 반올림됩니다. ¦ It has no fraction, so the value would round to 20."]
  ],
  [
    "time handling", "",
    "서울과 뉴욕의 사용자가 보는 '결제한 순간'을 저장할 때 알맞은 타입은 무엇입니까? ¦ Users in Seoul and New York both look at the moment of a payment. Which type should store it?",
    "timestamptz",
    "`timestamptz`는 입력을 UTC로 바꿔 한 시점을 저장하고, 조회할 때 세션의 시간대로 보여 줍니다. ¦ `timestamptz` converts input to UTC, stores one instant, and displays it in the session's time zone.",
    ["timestamp", "시간대 정보를 무시하므로 어느 지역의 9시인지 알 수 없습니다. ¦ It ignores the time zone, so you cannot tell whose 9 o'clock it is."],
    ["date", "날짜만 저장하고 시각은 저장하지 않습니다. ¦ It keeps the day but not the time."],
    ["interval", "`interval`은 '3시간'처럼 길이를 나타내는 타입입니다. ¦ `interval` is a length of time, such as three hours."]
  ],
  [
    "expressions and functions", "price = 1000, quantity = 3",
    "행마다 합계 금액을 `total`이라는 열로 보여 주는 쿼리는 무엇입니까? ¦ Which query shows the total amount of each row in a column named `total`?",
    "SELECT price * quantity AS total FROM items;",
    "`SELECT` 목록에는 열뿐 아니라 계산식도 쓸 수 있고, `AS`로 결과 열의 이름을 붙입니다. ¦ The `SELECT` list accepts expressions as well as columns, and `AS` names the result.",
    ["SELECT sum(price) AS total FROM items;", "`sum`은 모든 행을 하나로 합치며 수량도 반영하지 않습니다. ¦ `sum` collapses all rows into one and ignores the quantity."],
    ["SELECT total FROM items;", "`total`이라는 열이 테이블에 없으므로 오류가 납니다. ¦ The table has no `total` column, so this fails."],
    ["SELECT price AS quantity FROM items;", "`AS`는 이름만 바꿉니다. 곱셈은 일어나지 않습니다. ¦ `AS` only renames. Nothing is multiplied."]
  ],
  [
    "CASE and COALESCE", "nickname = NULL, name = 'Mina'",
    "`COALESCE(nickname, name, 'guest')`의 결과는 무엇입니까? ¦ What does `COALESCE(nickname, name, 'guest')` return?",
    "Mina",
    "`COALESCE`는 왼쪽부터 확인해 처음으로 `NULL`이 아닌 값을 반환합니다. ¦ `COALESCE` checks from left to right and returns the first value that is not `NULL`.",
    ["NULL", "`nickname`은 `NULL`이지만 뒤에 값이 있으므로 거기까지 찾아갑니다. ¦ `nickname` is `NULL`, but the function keeps looking and finds a value."],
    ["guest", "마지막 값은 앞의 값이 모두 `NULL`일 때만 쓰입니다. ¦ The last value is used only when all earlier ones are `NULL`."],
    ["Minaguest", "`COALESCE`는 값을 이어 붙이지 않고 하나만 고릅니다. ¦ `COALESCE` picks one value. It does not join them."]
  ],
  [
    "views", "CREATE VIEW active_users AS\n  SELECT id, email FROM users WHERE active;",
    "`users`에 활성 사용자를 추가한 뒤 `active_users`를 조회하면 어떻게 됩니까? ¦ You add an active user to `users` and then query `active_users`. What do you see?",
    "새 사용자가 바로 보인다 ¦ The new user is included right away",
    "뷰는 데이터가 아니라 쿼리를 저장합니다. 조회할 때마다 원래 테이블에서 다시 읽습니다. ¦ A view stores the query, not the data. Each read runs it against the table again.",
    ["뷰를 다시 만들 때까지 보이지 않는다 ¦ The user is missing until the view is recreated", "결과를 저장해 두는 것은 구체화된 뷰(`MATERIALIZED VIEW`)입니다. ¦ Stored results that need a refresh belong to a `MATERIALIZED VIEW`."],
    ["`users`와 뷰에 각각 저장된다 ¦ The user is stored twice, in the table and in the view", "일반 뷰는 행을 저장하지 않습니다. ¦ A plain view stores no rows."],
    ["뷰는 읽을 수 없다는 오류가 난다 ¦ You get an error because views cannot be read", "뷰는 테이블처럼 `SELECT`할 수 있습니다. ¦ You can `SELECT` from a view just like a table."]
  ],
  [
    "query parameters", "SELECT * FROM users WHERE email = $1",
    "이메일을 쿼리에 직접 이어 붙이지 않고 `$1`로 전달하는 가장 큰 이유는 무엇입니까? ¦ What is the main reason to pass the email as `$1` instead of joining it into the query text?",
    "입력값이 SQL 명령으로 해석되지 않게 하려고 ¦ So input can never be read as SQL commands",
    "값과 SQL 문장을 따로 전달하면 `' OR 1=1 --` 같은 입력도 그냥 문자열로 비교됩니다. ¦ Values travel separately from the SQL text, so input such as `' OR 1=1 --` is compared as plain text.",
    ["이메일을 암호화해 저장하려고 ¦ To store the email encrypted", "바인드 값은 암호화와 관계가 없습니다. ¦ Bound values have nothing to do with encryption."],
    ["첫 번째 행만 가져오려고 ¦ To fetch only the first row", "`$1`의 1은 첫 번째 매개변수라는 뜻입니다. 행의 수를 제한하지 않습니다. ¦ The 1 in `$1` means the first parameter, not one row."],
    ["인덱스 없이도 빠르게 찾으려고 ¦ To make the lookup fast without an index", "빠른 조회에는 여전히 `email` 인덱스가 필요합니다. ¦ A fast lookup still needs an index on `email`."]
  ],
  [
    "schemas and search_path", "SET search_path TO sales, public;\nSELECT * FROM orders;",
    "`sales.orders`와 `public.orders`가 모두 있을 때 어느 테이블을 읽습니까? ¦ Both `sales.orders` and `public.orders` exist. Which one does this read?",
    "sales.orders",
    "스키마를 적지 않은 이름은 `search_path`에 적힌 순서대로 찾고, 먼저 찾은 것을 사용합니다. ¦ A name without a schema is looked up in `search_path` order, and the first match wins.",
    ["public.orders", "`public`은 두 번째입니다. `sales`에 없을 때만 여기서 찾습니다. ¦ `public` comes second and is used only if `sales` has no match."],
    ["두 테이블을 합친 결과 ¦ Both tables combined", "이름 하나는 테이블 하나를 가리킵니다. 합치려면 `UNION`을 씁니다. ¦ One name means one table. Combining them takes a `UNION`."],
    ["이름이 겹쳐서 오류가 난다 ¦ An error, because the name is ambiguous", "스키마가 다르면 같은 이름을 쓸 수 있고, 순서로 하나를 정합니다. ¦ Different schemas may share names, and the order decides."]
  ]
];
