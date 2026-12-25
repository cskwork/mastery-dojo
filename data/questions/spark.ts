import type { QuestionRow } from "@/data/questions/types";

// Checked against the Apache Spark SQL guide, RDD guide, and PySpark API reference.
export const sparkQuestions: QuestionRow[] = [
  [
    "SparkSession", "spark = ______.builder.appName('shop').getOrCreate()\ndf = spark.read.csv('orders.csv')",
    "빈칸에 들어갈 클래스는 무엇입니까? ¦ Which class belongs in the blank?",
    "SparkSession",
    "`SparkSession`은 DataFrame을 읽고 SQL을 실행하는 시작점입니다. ¦ `SparkSession` is where you start reading DataFrames and running SQL.",
    ["DataFrame", "`DataFrame`은 `spark.read`가 돌려주는 결과입니다. ¦ A `DataFrame` is what `spark.read` gives back."],
    ["SparkConf", "`SparkConf`는 설정값을 담는 객체이며 데이터를 읽지 않습니다. ¦ `SparkConf` holds settings and cannot read data."],
    ["StreamingQuery", "실행 중인 스트리밍 작업을 나타내는 객체입니다. ¦ That represents a streaming job that is already running."]
  ],
  [
    "DataFrame", "",
    "DataFrame이 단순한 파이썬 리스트와 다른 점은 무엇입니까? ¦ How is a DataFrame different from a plain Python list?",
    "열 이름과 타입이 있고 여러 컴퓨터에 나뉘어 있다 ¦ It has named, typed columns and is spread over many machines",
    "Spark는 이 구조를 이용해 필요한 열만 읽고 작업을 나눠 처리합니다. ¦ Spark uses that structure to read only needed columns and split the work.",
    ["만든 뒤에 원소를 직접 바꿀 수 있다 ¦ Its items can be changed in place", "DataFrame은 바뀌지 않으며, 연산하면 새 DataFrame이 나옵니다. ¦ DataFrames never change. Every operation gives a new one."],
    ["항상 드라이버의 메모리에 있다 ¦ It always sits in the driver's memory", "`collect()`를 호출할 때만 드라이버로 모입니다. ¦ Data comes to the driver only when you call `collect()`."],
    ["숫자만 담을 수 있다 ¦ It can hold only numbers", "문자열, 날짜, 배열 등 여러 타입을 담습니다. ¦ It holds strings, dates, arrays, and more."]
  ],
  [
    "Dataset", "",
    "컴파일할 때 타입을 검사해 주는 `Dataset[User]`를 쓸 수 없는 언어는 무엇입니까? ¦ Which language does not offer the typed `Dataset[User]` with compile-time checks?",
    "Python",
    "타입이 있는 Dataset은 스칼라와 자바에만 있습니다. 파이썬에서는 DataFrame을 씁니다. ¦ Typed Datasets exist only in Scala and Java. In Python you use DataFrames.",
    ["Scala", "스칼라에서는 케이스 클래스와 함께 Dataset을 씁니다. ¦ Scala uses Datasets with case classes."],
    ["Java", "자바에서도 인코더를 지정해 Dataset을 쓸 수 있습니다. ¦ Java supports Datasets through encoders."],
    ["모든 언어에서 쓸 수 있다 ¦ Every language supports it", "컴파일 단계의 타입 검사는 스칼라와 자바처럼 컴파일하는 언어에서만 가능합니다. ¦ Compile-time checks need a compiled language such as Scala or Java."]
  ],
  [
    "RDD", "",
    "대부분의 새 코드에서 RDD보다 DataFrame을 권하는 이유는 무엇입니까? ¦ Why is a DataFrame recommended over an RDD for most new code?",
    "Spark가 쿼리를 이해하고 최적화할 수 있다 ¦ Spark can understand and optimize the query",
    "RDD의 람다 함수는 Spark가 내용을 알 수 없어 최적화하지 못합니다. ¦ Spark cannot look inside the lambda functions of an RDD, so it cannot optimize them.",
    ["RDD는 더 이상 실행되지 않는다 ¦ RDDs no longer run", "RDD는 지금도 DataFrame의 바탕이 되며 직접 쓸 수도 있습니다. ¦ RDDs still sit underneath DataFrames and can be used directly."],
    ["RDD는 한 컴퓨터에서만 동작한다 ¦ RDDs work on one machine only", "RDD도 여러 컴퓨터에 나뉘어 처리됩니다. ¦ RDDs are distributed too."],
    ["DataFrame은 셔플이 전혀 없다 ¦ DataFrames never shuffle", "`groupBy`나 조인에서는 DataFrame도 셔플합니다. ¦ DataFrames also shuffle for `groupBy` and joins."]
  ],
  [
    "transformations", "",
    "다음 중 트랜스포메이션(바로 실행되지 않는 연산)은 무엇입니까? ¦ Which of these is a transformation, an operation that does not run right away?",
    "df.filter('age > 20')",
    "`filter`는 새 DataFrame의 계획만 만듭니다. 실제 계산은 액션을 호출할 때 합니다. ¦ `filter` only adds to the plan. The work happens when an action is called.",
    ["df.count()", "개수를 돌려줘야 하므로 바로 실행하는 액션입니다. ¦ It must return a number, so it is an action."],
    ["df.collect()", "모든 행을 드라이버로 가져오는 액션입니다. ¦ It is an action that brings all rows to the driver."],
    ["df.show()", "화면에 출력하는 액션입니다. ¦ It is an action that prints rows."]
  ],
  [
    "actions", "df = spark.read.parquet('orders')\nbig = df.filter('amount > 100')\nn = big.count()",
    "실제로 데이터를 처리하기 시작하는 줄은 무엇입니까? ¦ On which line does Spark actually process the rows?",
    "n = big.count()",
    "`count()`는 결과가 필요한 액션이므로 이때 앞의 계획을 모두 실행합니다. ¦ `count()` is an action that needs a result, so it runs the whole plan.",
    ["df = spark.read.parquet('orders')", "이 줄은 스키마를 확인할 뿐 모든 행을 읽지 않습니다. ¦ This looks at the schema but does not read all rows."],
    ["big = df.filter('amount > 100')", "`filter`는 계획에 단계를 더할 뿐입니다. ¦ `filter` only adds a step to the plan."],
    ["세 줄 모두 ¦ All three lines", "액션은 마지막 줄 하나뿐입니다. ¦ Only the last line is an action."]
  ],
  [
    "lazy evaluation", "df.select('id', 'name', 'memo').filter('id = 1').select('name').show()",
    "Spark가 `memo` 열을 읽지 않아도 되는 이유는 무엇입니까? ¦ Why can Spark avoid reading the `memo` column?",
    "실행하기 전에 전체 계획을 보고 필요 없는 열을 뺀다 ¦ It sees the whole plan first and drops columns nobody needs",
    "바로 실행하지 않고 모아 두기 때문에, 마지막에 `name`만 필요하다는 것을 알고 최적화합니다. ¦ Because steps are collected first, Spark knows only `name` is needed in the end.",
    ["`memo`는 예약어라서 무시한다 ¦ memo is a reserved word", "`memo`는 평범한 열 이름입니다. ¦ `memo` is an ordinary column name."],
    ["`filter`가 열을 지운다 ¦ filter removes columns", "`filter`는 행을 걸러 내며 열은 바꾸지 않습니다. ¦ `filter` removes rows, not columns."],
    ["`show()`는 첫 열만 출력한다 ¦ show() prints only the first column", "`show()`는 남아 있는 모든 열을 출력합니다. ¦ `show()` prints every remaining column."]
  ],
  [
    "schema", "",
    "큰 CSV를 읽을 때 `inferSchema` 대신 스키마를 직접 적으면 좋은 점은 무엇입니까? ¦ When reading a large CSV, what do you gain by giving the schema instead of using `inferSchema`?",
    "타입을 알아내려고 파일을 한 번 더 읽지 않는다 ¦ Spark skips an extra pass over the file to guess types",
    "또한 파일 내용에 따라 타입이 달라지는 일도 막을 수 있습니다. ¦ It also keeps the types from changing with the file's content.",
    ["CSV가 Parquet로 바뀐다 ¦ The CSV becomes Parquet", "파일의 형식은 저장할 때 정하며 스키마로 바뀌지 않습니다. ¦ The format is chosen when writing. A schema does not convert it."],
    ["잘못된 행이 자동으로 고쳐진다 ¦ Bad rows are repaired", "맞지 않는 값은 기본으로 `null`이 되며 고쳐지지 않습니다. ¦ By default a value that does not fit becomes `null`. It is not repaired."],
    ["파일의 크기가 줄어든다 ¦ The file gets smaller", "읽기만 하므로 원본 파일은 그대로입니다. ¦ Reading leaves the source file as it is."]
  ],
  [
    "select and filter", "id | city\n1  | Seoul\n2  | Busan\n3  | Seoul",
    "`df.filter(\"city = 'Seoul'\").select('id')`의 결과는 무엇입니까? ¦ What does `df.filter(\"city = 'Seoul'\").select('id')` return?",
    "1, 3",
    "`filter`가 서울인 행을 남기고 `select`가 `id` 열만 고릅니다. ¦ `filter` keeps the Seoul rows and `select` keeps only the `id` column.",
    ["1, 2, 3", "`filter`에서 부산인 2번 행이 빠집니다. ¦ `filter` drops row 2, which is Busan."],
    ["Seoul, Seoul", "`select('id')`이므로 도시가 아니라 `id`가 나옵니다. ¦ `select('id')` returns ids, not cities."],
    ["2", "조건에 맞지 않는 행입니다. ¦ That is the row that does not match."]
  ],
  [
    "withColumn", "df.withColumn('total', df.price * df.qty)\ndf.show()",
    "출력한 표에 `total` 열이 없습니다. 이유는 무엇입니까? ¦ The printed table has no `total` column. Why?",
    "새 DataFrame을 변수에 저장하지 않았다 ¦ The new DataFrame was never stored",
    "`withColumn`은 `df`를 바꾸지 않고 새 DataFrame을 반환합니다. `df = df.withColumn(...)`으로 저장합니다. ¦ `withColumn` returns a new DataFrame and leaves `df` alone. Write `df = df.withColumn(...)`.",
    ["`withColumn`은 숫자 열에 쓸 수 없다 ¦ withColumn does not work on numbers", "숫자를 포함해 모든 타입에 쓸 수 있습니다. ¦ It works with every type."],
    ["`show()`는 새 열을 숨긴다 ¦ show() hides new columns", "`show()`는 그 DataFrame의 모든 열을 출력합니다. ¦ `show()` prints every column of that DataFrame."],
    ["곱셈은 SQL에서만 가능하다 ¦ Multiplication works only in SQL", "열끼리 바로 곱할 수 있습니다. ¦ Columns can be multiplied directly."]
  ],
  [
    "aggregations", "city  | amount\nSeoul | 10\nBusan | 5\nSeoul | 20",
    "`df.groupBy('city').sum('amount')`에서 Seoul의 값은 무엇입니까? ¦ In `df.groupBy('city').sum('amount')`, what is the value for Seoul?",
    "30",
    "도시별로 묶은 뒤 각 그룹의 `amount`를 더합니다. 서울은 10과 20입니다. ¦ Rows are grouped by city and summed. Seoul has 10 and 20.",
    ["35", "모든 행을 더한 값입니다. 부산은 다른 그룹입니다. ¦ That adds every row. Busan is another group."],
    ["2", "행의 수인 `count()`의 결과입니다. ¦ That is `count()`, the number of rows."],
    ["15", "평균인 `avg('amount')`의 결과입니다. ¦ That is the average, `avg('amount')`."]
  ],
  [
    "joins", "users: 1, 2, 3\norders.user_id: 1, 1, 4",
    "`users.join(orders, users.id == orders.user_id, 'left')`의 행은 몇 개입니까? ¦ How many rows does `users.join(orders, users.id == orders.user_id, 'left')` have?",
    "4",
    "1번 사용자는 주문 2건과 이어지고, 2번과 3번은 주문이 없어도 한 행씩 남습니다. 사용자가 없는 주문 4는 빠집니다. ¦ User 1 matches two orders, and users 2 and 3 stay with one row each. The order of unknown user 4 is dropped.",
    ["3", "사용자 수와 같지 않습니다. 주문이 2건인 1번은 두 행이 됩니다. ¦ It is not the number of users. User 1 has two orders and becomes two rows."],
    ["2", "양쪽이 일치하는 행만 남기는 `inner` 조인의 결과입니다. ¦ That is an `inner` join, which keeps only matches."],
    ["5", "양쪽을 모두 남기는 `outer` 조인의 결과입니다. ¦ That is a full `outer` join, which keeps both sides."]
  ],
  [
    "SQL temp views", "df.______('orders')\nspark.sql('SELECT count(*) FROM orders').show()",
    "이 SQL이 동작하려면 빈칸에 무엇이 필요합니까? ¦ What belongs in the blank so that this SQL works?",
    "createOrReplaceTempView",
    "DataFrame에 이름을 붙여 SQL에서 테이블처럼 쓰게 해 줍니다. 세션이 끝나면 사라집니다. ¦ It gives the DataFrame a name that SQL can use as a table until the session ends.",
    ["cache", "`cache`는 결과를 메모리에 보관할 뿐 이름을 만들지 않습니다. ¦ `cache` keeps the result in memory but creates no name."],
    ["select", "`select`는 열을 고르는 연산입니다. ¦ `select` picks columns."],
    ["printSchema", "열 이름과 타입을 출력하기만 합니다. ¦ That only prints column names and types."]
  ],
  [
    "file sources", "",
    "열이 100개인 큰 표에서 2개 열만 자주 읽습니다. 가장 유리한 파일 형식은 무엇입니까? ¦ You often read 2 of 100 columns from a large table. Which file format helps most?",
    "Parquet",
    "Parquet는 열 단위로 저장하므로 필요한 열만 읽을 수 있고, 스키마도 파일에 들어 있습니다. ¦ Parquet stores data by column, so Spark reads only what it needs. The schema is in the file too.",
    ["CSV", "행 단위의 글자 파일이라 모든 열을 읽고 해석해야 합니다. ¦ It is row-based text, so every column must be read and parsed."],
    ["JSON", "행마다 열 이름이 반복되고 전체를 해석해야 합니다. ¦ Names repeat in every row and everything must be parsed."],
    ["TXT", "열 구분이 없어서 줄 전체를 하나의 값으로 읽습니다. ¦ There are no columns. Each line is one value."]
  ],
  [
    "partitioning", "df.rdd.getNumPartitions()   # 200",
    "코어가 50개인 클러스터에서 이 데이터를 처리하면 동시에 실행되는 태스크는 최대 몇 개입니까? ¦ On a cluster with 50 cores, how many tasks can process this data at the same time?",
    "50",
    "파티션 하나를 태스크 하나가 처리하고, 태스크는 기본적으로 코어 하나를 씁니다. 나머지 150개는 차례를 기다립니다. ¦ One task handles one partition and by default uses one core. The other 150 wait their turn.",
    ["200", "태스크는 모두 200개이지만 코어의 수만큼만 동시에 실행됩니다. ¦ There are 200 tasks in total, but only as many run at once as there are cores."],
    ["1", "파티션이 하나일 때의 결과입니다. ¦ That would be true with one partition."],
    ["250", "코어와 파티션의 수를 더하지 않습니다. ¦ Cores and partitions are not added together."]
  ],
  [
    "cache and persist", "clean = raw.filter(...).cache()\nclean.count()\nclean.groupBy('day').count().show()",
    "`cache()` 덕분에 달라지는 것은 무엇입니까? ¦ What does `cache()` change here?",
    "두 번째 액션이 저장된 결과를 다시 쓴다 ¦ The second action reuses the stored result",
    "`cache()`가 없으면 액션마다 `raw`를 읽고 거르는 일을 처음부터 반복합니다. ¦ Without it, each action reads and filters `raw` again from the start.",
    ["`cache()`를 호출한 순간 바로 계산된다 ¦ The data is computed the moment cache() is called", "`cache()`도 바로 실행되지 않습니다. 첫 액션인 `count()`에서 저장됩니다. ¦ `cache()` is lazy too. The first action, `count()`, fills it."],
    ["결과가 영구적으로 저장된다 ¦ The result is kept forever", "애플리케이션이 끝나면 사라집니다. 남기려면 파일로 씁니다. ¦ It is gone when the application ends. Write a file to keep it."],
    ["`raw`가 삭제된다 ¦ raw is deleted", "원본은 그대로 남습니다. ¦ The source stays as it is."]
  ],
  [
    "explain plans", "== Physical Plan ==\n...\nExchange hashpartitioning(city, 200)\n...",
    "실행 계획의 `Exchange`는 무엇을 뜻합니까? ¦ What does `Exchange` in a physical plan mean?",
    "셔플이 일어난다 ¦ A shuffle happens",
    "데이터를 네트워크로 다시 나누는 비용이 큰 단계입니다. 느린 쿼리에서 먼저 확인합니다. ¦ Data is redistributed over the network, which is costly. It is a good place to look when a query is slow.",
    ["파일의 형식을 바꾼다 ¦ A file format is converted", "`Exchange`는 형식이 아니라 데이터의 위치를 바꾸는 단계입니다. ¦ `Exchange` moves data. It does not change formats."],
    ["두 열의 값을 서로 바꾼다 ¦ Two columns are swapped", "열의 값은 바뀌지 않습니다. ¦ Column values stay as they are."],
    ["오류가 나서 다시 시도한다 ¦ A step failed and is retried", "계획은 실행하기 전에 만든 것이라 오류를 나타내지 않습니다. ¦ The plan is made before running, so it shows no failures."]
  ],
  [
    "spark-submit", "",
    "완성한 `job.py`를 YARN 클러스터에서 실행하는 명령은 무엇입니까? ¦ Which command runs the finished `job.py` on a YARN cluster?",
    "spark-submit --master yarn job.py",
    "`--master`로 실행할 클러스터를 정합니다. 노트북에서는 `local[*]`로 시험할 수 있습니다. ¦ `--master` chooses where to run. On a laptop you can try it with `local[*]`.",
    ["python --master yarn job.py", "`--master`는 파이썬이 아니라 `spark-submit`의 옵션입니다. ¦ `--master` is an option of `spark-submit`, not of Python."],
    ["spark-shell job.py", "`spark-shell`은 스칼라 코드를 직접 입력해 보는 대화형 셸입니다. ¦ `spark-shell` is an interactive Scala shell."],
    ["yarn job.py", "`yarn` 명령은 파이썬 파일을 Spark 작업으로 실행하지 못합니다. ¦ `yarn` cannot run a Python file as a Spark job."]
  ]
];
