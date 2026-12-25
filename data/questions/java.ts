import type { QuestionRow } from "@/data/questions/types";

// Checked against the Java Language Specification and the JDK tool and API documentation.
export const javaQuestions: QuestionRow[] = [
  [
    "JDK vs JRE", "",
    "`javac` 명령을 찾을 수 없다는 오류가 납니다. 무엇을 설치해야 합니까? ¦ Your terminal says `javac` was not found. What do you need to install?",
    "JDK",
    "JDK에는 컴파일러(`javac`) 같은 개발 도구와 실행 환경이 모두 들어 있습니다. ¦ The JDK contains development tools such as the `javac` compiler as well as the runtime.",
    ["JRE", "JRE는 만들어진 프로그램을 실행하는 환경이라 컴파일러가 없습니다. ¦ A JRE runs finished programs and has no compiler."],
    ["JVM", "JVM은 바이트코드를 실행하는 부분이며 JDK 안에 포함되어 있습니다. ¦ The JVM executes bytecode and is already part of the JDK."],
    ["JAR", "JAR는 클래스 파일을 묶은 압축 파일의 형식입니다. ¦ A JAR is an archive format for class files."]
  ],
  [
    "javac", "javac Hello.java",
    "오류 없이 끝나면 어떤 파일이 생깁니까? ¦ It finishes without errors. Which file appears?",
    "Hello.class",
    "`javac`는 소스 코드를 바이트코드로 바꿔 `.class` 파일에 저장합니다. ¦ `javac` turns source code into bytecode and stores it in a `.class` file.",
    ["Hello.exe", "자바는 운영체제용 실행 파일이 아니라 JVM이 읽는 바이트코드를 만듭니다. ¦ Java produces bytecode for the JVM, not a native program."],
    ["Hello.jar", "JAR로 묶는 것은 `jar` 명령이 하는 일입니다. ¦ Packing files into a JAR is the job of the `jar` command."],
    ["파일은 생기지 않고 바로 실행된다 ¦ No file; the program runs right away", "`javac`는 컴파일만 합니다. 실행은 `java Hello`로 합니다. ¦ `javac` only compiles. `java Hello` runs it."]
  ],
  [
    "java launcher", "Hello.java\nHello.class",
    "컴파일이 끝난 `Hello` 클래스를 실행하는 명령은 무엇입니까? ¦ Which command runs the compiled `Hello` class?",
    "java Hello",
    "`java` 뒤에는 파일 이름이 아니라 클래스 이름을 적습니다. ¦ After `java` comes the class name, not a file name.",
    ["java Hello.class", "`Hello.class`라는 이름의 클래스를 찾다가 실패합니다. 확장자를 빼야 합니다. ¦ Java would look for a class called `Hello.class`. Leave the extension out."],
    ["javac Hello", "`javac`는 실행이 아니라 컴파일을 하는 명령입니다. ¦ `javac` compiles. It does not run anything."],
    ["run Hello", "`run`이라는 자바 명령은 없습니다. ¦ There is no Java command named `run`."]
  ],
  [
    "source files", "public class Order { }",
    "이 클래스는 어떤 이름의 파일에 저장해야 합니까? ¦ What must the file containing this class be called?",
    "Order.java",
    "`public` 최상위 클래스의 이름은 파일 이름과 대소문자까지 같아야 합니다. ¦ A public top-level class must match its file name, including upper and lower case.",
    ["order.java", "대소문자가 다르면 컴파일러가 오류를 냅니다. ¦ The case differs, so the compiler reports an error."],
    ["Main.java", "`public` 클래스가 아니라면 가능하지만 여기서는 이름이 같아야 합니다. ¦ That is allowed only for a class that is not public."],
    ["Order.class", "`.class`는 컴파일한 결과 파일입니다. ¦ `.class` files are compiler output."]
  ],
  [
    "main method", "",
    "자바 17에서 `java App`으로 실행할 때 시작 지점이 되는 선언은 무엇입니까? ¦ In Java 17, which declaration is the starting point for `java App`?",
    "public static void main(String[] args)",
    "JVM은 객체를 만들지 않고 호출할 수 있는 `static` 메서드 `main`을 찾습니다. ¦ The JVM looks for a `static` method named `main` that it can call without creating an object.",
    ["public void main(String[] args)", "`static`이 없어서 자바 17에서는 시작 지점으로 인정되지 않습니다. ¦ Without `static`, Java 17 does not accept it as an entry point."],
    ["public static int main(String[] args)", "반환형은 `void`여야 합니다. 종료 코드는 `System.exit`로 정합니다. ¦ The return type must be `void`. Exit codes are set with `System.exit`."],
    ["public static void start(String[] args)", "이름이 정확히 `main`이어야 합니다. ¦ The name must be exactly `main`."]
  ],
  [
    "primitive types", "int a = 5;\nint b = a;\nb = 9;\nSystem.out.println(a);",
    "이 코드는 무엇을 출력합니까? ¦ What does this code print?",
    "5",
    "기본형은 값 자체를 복사하므로 `b`를 바꿔도 `a`는 그대로입니다. ¦ Primitives copy the value itself, so changing `b` leaves `a` alone.",
    ["9", "`b`에는 `a`의 값이 복사되었을 뿐, 두 변수는 연결되어 있지 않습니다. ¦ `b` received a copy. The variables are not linked."],
    ["0", "`a`에는 5를 저장했습니다. 0은 값을 넣지 않은 `int` 필드의 기본값입니다. ¦ `a` holds 5. 0 is the default of an unset `int` field."],
    ["컴파일 오류 ¦ A compile error", "기본형 변수 사이의 대입은 문제없습니다. ¦ Assigning one primitive variable to another is fine."]
  ],
  [
    "variables", "var count = 10;\ncount = \"ten\";",
    "두 번째 줄에서 어떤 일이 생깁니까? ¦ What happens on the second line?",
    "컴파일 오류가 난다 ¦ A compile error",
    "`var`를 써도 타입은 처음 대입할 때 `int`로 정해지고 이후 바뀌지 않습니다. ¦ Even with `var`, the type is fixed as `int` by the first assignment.",
    ["`count`가 문자열로 바뀐다 ¦ count becomes a String", "자바의 변수는 타입이 바뀌지 않습니다. 자바스크립트의 `var`와 다릅니다. ¦ Java variables keep their type. This is not JavaScript's `var`."],
    ["`count`가 0이 된다 ¦ count becomes 0", "자바는 맞지 않는 값을 조용히 바꾸지 않습니다. ¦ Java does not quietly convert a value that does not fit."],
    ["실행할 때 예외가 난다 ¦ An exception at run time", "실행하기 전에 컴파일러가 막습니다. ¦ The compiler stops it before the program can run."]
  ],
  [
    "operators", "System.out.println(7 / 2);",
    "이 코드는 무엇을 출력합니까? ¦ What does this code print?",
    "3",
    "정수끼리 나누면 소수 부분을 버립니다. 3.5가 필요하면 `7 / 2.0`처럼 한쪽을 실수로 씁니다. ¦ Dividing two integers drops the fraction. Write `7 / 2.0` to get 3.5.",
    ["3.5", "두 값이 모두 `int`이므로 결과도 `int`입니다. ¦ Both values are `int`, so the result is an `int` too."],
    ["4", "반올림하지 않고 버립니다. ¦ The fraction is dropped, not rounded."],
    ["1", "1은 나머지(`7 % 2`)입니다. ¦ 1 is the remainder, `7 % 2`."]
  ],
  [
    "control flow", "int day = 1;\nswitch (day) {\n    case 1: System.out.print(\"A\");\n    case 2: System.out.print(\"B\"); break;\n    default: System.out.print(\"C\");\n}",
    "이 코드는 무엇을 출력합니까? ¦ What does this code print?",
    "AB",
    "`case 1`에 `break`가 없어서 다음 `case`까지 이어서 실행하고, `case 2`의 `break`에서 멈춥니다. ¦ `case 1` has no `break`, so execution falls into the next case and stops at the `break` there.",
    ["A", "`case 1` 끝에 `break`가 있었다면 맞습니다. ¦ That would need a `break` at the end of `case 1`."],
    ["ABC", "`case 2`의 `break`가 `default`로 가는 것을 막습니다. ¦ The `break` in `case 2` keeps it from reaching `default`."],
    ["C", "`default`는 맞는 `case`가 없을 때 시작 지점이 됩니다. ¦ `default` is the entry only when no case matches."]
  ],
  [
    "arrays", "int[] scores = new int[3];\nscores[3] = 90;",
    "두 번째 줄을 실행하면 어떻게 됩니까? ¦ What happens when the second line runs?",
    "ArrayIndexOutOfBoundsException",
    "길이가 3이면 쓸 수 있는 번호는 0, 1, 2입니다. ¦ With length 3, the valid positions are 0, 1, and 2.",
    ["네 번째 칸이 자동으로 생긴다 ¦ A fourth slot is added", "배열의 길이는 만든 뒤에 바뀌지 않습니다. 늘어나는 목록은 `ArrayList`입니다. ¦ An array never changes length. `ArrayList` is the one that grows."],
    ["마지막 칸에 90이 저장된다 ¦ 90 is stored in the last slot", "마지막 칸의 번호는 3이 아니라 2입니다. ¦ The last slot is number 2, not 3."],
    ["컴파일 오류 ¦ A compile error", "컴파일러는 번호의 범위를 확인하지 않습니다. 실행할 때 예외가 납니다. ¦ The compiler does not check the range. It fails at run time."]
  ],
  [
    "String", "String s = \"java\";\ns.toUpperCase();\nSystem.out.println(s);",
    "이 코드는 무엇을 출력합니까? ¦ What does this code print?",
    "java",
    "`String`은 바뀌지 않으므로 `toUpperCase()`는 새 문자열을 반환합니다. 여기서는 그 결과를 저장하지 않았습니다. ¦ A `String` never changes, so `toUpperCase()` returns a new one. Here that result is thrown away.",
    ["JAVA", "`s = s.toUpperCase();`처럼 결과를 다시 저장해야 합니다. ¦ You would have to store the result: `s = s.toUpperCase();`."],
    ["Java", "첫 글자만 바꾸는 메서드가 아닙니다. ¦ The method does not capitalize just the first letter."],
    ["null", "반환값을 쓰지 않아도 `s`는 그대로 남아 있습니다. ¦ Ignoring the return value does not clear `s`."]
  ],
  [
    "methods", "static int twice(int n) { return n * 2; }",
    "`twice(twice(3))`의 결과는 무엇입니까? ¦ What is the result of `twice(twice(3))`?",
    "12",
    "안쪽 호출이 먼저 6을 반환하고, 바깥쪽 호출이 6을 받아 12를 반환합니다. ¦ The inner call returns 6 first, then the outer call turns 6 into 12.",
    ["6", "6은 안쪽 호출까지만 계산한 값입니다. ¦ 6 is the result of the inner call alone."],
    ["9", "3을 제곱하는 것이 아니라 두 배로 만듭니다. ¦ The method doubles. It does not square."],
    ["컴파일 오류 ¦ A compile error", "`int`를 반환하므로 그대로 `int` 인수로 쓸 수 있습니다. ¦ It returns an `int`, which fits the `int` parameter."]
  ],
  [
    "packages", "package com.shop;\n\npublic class Cart { }",
    "다른 패키지의 클래스에서 `Cart`라는 짧은 이름으로 쓰려면 무엇을 추가합니까? ¦ In a class of another package, what lets you use the short name `Cart`?",
    "import com.shop.Cart;",
    "`import`는 전체 이름을 짧게 쓸 수 있게 해 줍니다. ¦ `import` lets you use the short form of a full name.",
    ["package com.shop.Cart;", "`package`는 지금 이 파일이 속한 패키지를 선언합니다. ¦ `package` declares where the current file belongs."],
    ["import com/shop/Cart.java;", "`import`에는 파일 경로가 아니라 점으로 이은 이름을 적습니다. ¦ `import` takes a dotted name, not a file path."],
    ["include \"Cart\";", "`include`는 C 계열의 문법이며 자바에는 없습니다. ¦ `include` comes from C. Java does not have it."]
  ],
  [
    "access modifiers", "class Account {\n    ______ int balance;\n}",
    "같은 패키지의 다른 클래스에서도 `balance`를 직접 읽지 못하게 하려면 무엇을 넣습니까? ¦ What keeps even other classes of the same package from reading `balance` directly?",
    "private",
    "`private` 멤버는 선언한 클래스 안에서만 접근할 수 있습니다. ¦ A `private` member can be used only inside the class that declares it.",
    ["protected", "`protected`는 같은 패키지와 하위 클래스에서 접근할 수 있습니다. ¦ `protected` allows the same package and subclasses."],
    ["public", "`public`은 어디서나 접근할 수 있습니다. ¦ `public` allows access from everywhere."],
    ["final", "`final`은 값을 다시 대입하지 못하게 할 뿐 읽기를 막지 않습니다. ¦ `final` prevents reassignment, not reading."]
  ],
  [
    "exceptions", "void read() {\n    throw new IOException(\"disk\");\n}",
    "이 코드가 컴파일되지 않는 이유는 무엇입니까? ¦ Why does this code not compile?",
    "체크 예외를 처리하거나 선언하지 않았다 ¦ A checked exception is neither handled nor declared",
    "`IOException`은 체크 예외이므로 `try`로 처리하거나 메서드에 `throws IOException`을 적어야 합니다. ¦ `IOException` is checked, so catch it or add `throws IOException` to the method.",
    ["`throw`는 `main`에서만 쓸 수 있다 ¦ throw is only allowed in main", "`throw`는 어느 메서드에서나 쓸 수 있습니다. ¦ `throw` works in any method."],
    ["예외에는 메시지를 넣을 수 없다 ¦ Exceptions cannot carry a message", "대부분의 예외는 메시지를 받는 생성자가 있습니다. ¦ Most exceptions have a constructor that takes a message."],
    ["반환값이 없다 ¦ The method returns nothing", "`void` 메서드이므로 반환값이 필요 없습니다. ¦ It is a `void` method, so no value is required."]
  ],
  [
    "try-with-resources", "try (var in = new FileReader(\"a.txt\")) {\n    in.read();\n}",
    "`in.close()`를 직접 적지 않아도 되는 이유는 무엇입니까? ¦ Why is there no need to write `in.close()`?",
    "블록이 끝나면 오류가 나더라도 자동으로 닫는다 ¦ It is closed automatically when the block ends, even after an error",
    "괄호 안에서 만든 `AutoCloseable` 객체는 블록을 벗어날 때 자동으로 닫힙니다. ¦ An `AutoCloseable` created in the parentheses is closed when the block is left.",
    ["`FileReader`는 닫을 필요가 없다 ¦ A FileReader never needs closing", "닫지 않으면 열린 파일이 계속 쌓입니다. ¦ Without closing, open files pile up."],
    ["`var`로 선언하면 바로 닫힌다 ¦ var closes it at once", "`var`는 타입을 추론할 뿐이며 닫는 일과 관계없습니다. ¦ `var` only infers the type."],
    ["프로그램이 끝날 때만 닫힌다 ¦ It closes only when the program ends", "블록이 끝나는 즉시 닫습니다. ¦ It closes as soon as the block ends."]
  ],
  [
    "records", "record Point(int x, int y) {}\n\nvar p = new Point(1, 2);",
    "`x` 값을 읽는 올바른 방법은 무엇입니까? ¦ What is the correct way to read the value of `x`?",
    "p.x()",
    "레코드는 필드와 같은 이름의 접근 메서드를 자동으로 만듭니다. ¦ A record generates an accessor method with the same name as the component.",
    ["p.getX()", "레코드의 접근 메서드에는 `get`이 붙지 않습니다. ¦ Record accessors do not start with `get`."],
    ["p[0]", "대괄호는 배열에만 씁니다. ¦ Square brackets are for arrays."],
    ["Point.x", "`x`는 클래스가 아니라 각 객체에 있는 값입니다. ¦ `x` belongs to each object, not to the class."]
  ],
  [
    "jshell", "$ jshell\njshell> 3 + 4",
    "파일을 만들지 않고 이렇게 입력하면 어떻게 됩니까? ¦ You type this without creating any file. What happens?",
    "결과 7이 바로 표시된다 ¦ The result 7 appears right away",
    "`jshell`은 클래스나 `main` 없이 자바 코드를 한 줄씩 실행해 보는 도구입니다. ¦ `jshell` runs Java line by line, with no class or `main` needed.",
    ["세미콜론이 없어서 오류가 난다 ¦ An error, because the semicolon is missing", "`jshell`에서는 한 줄짜리 식의 세미콜론을 생략할 수 있습니다. ¦ In `jshell` the semicolon of a single expression is optional."],
    ["`main` 메서드가 없어서 오류가 난다 ¦ An error, because there is no main method", "`jshell`에는 `main`이 필요 없습니다. ¦ `jshell` does not need `main`."],
    ["`jshell.class` 파일이 생긴다 ¦ A file named jshell.class is created", "입력한 코드는 파일로 저장되지 않습니다. ¦ What you type is not saved to a file."]
  ]
];
