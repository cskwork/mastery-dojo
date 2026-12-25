import type { QuestionRow } from "@/data/questions/types";

// Checked against the Spring Boot and Spring Framework reference documentation.
export const springBootQuestions: QuestionRow[] = [
  [
    "Spring Initializr", "",
    "`start.spring.io`에서 할 수 있는 일은 무엇입니까? ¦ What do you do at `start.spring.io`?",
    "빌드 도구와 의존성을 골라 새 프로젝트를 내려받는다 ¦ Choose a build tool and dependencies, then download a new project",
    "Spring Initializr는 실행 가능한 기본 프로젝트를 만들어 줍니다. IDE의 새 프로젝트 기능도 이 서비스를 사용합니다. ¦ Spring Initializr generates a runnable starting project. Many IDEs use the same service.",
    ["작성한 앱을 서버에 배포한다 ¦ Deploy a finished app to a server", "Initializr는 시작할 코드만 만들며 배포 기능은 없습니다. ¦ Initializr only creates the starting code. It does not deploy."],
    ["실행 중인 앱의 상태를 확인한다 ¦ Watch the health of a running app", "실행 중인 앱의 상태는 Actuator로 확인합니다. ¦ Actuator is what reports on a running app."],
    ["데이터베이스 테이블을 설계한다 ¦ Design database tables", "드라이버 의존성은 고를 수 있지만 테이블은 만들지 않습니다. ¦ You can add a driver, but it does not create tables."]
  ],
  [
    "Maven or Gradle build", "",
    "Maven으로 만든 Boot 프로젝트를 실행 가능한 JAR로 묶는 명령은 무엇입니까? ¦ Which command packages a Maven-based Boot project as an executable JAR?",
    "./mvnw package",
    "`package` 단계에서 컴파일과 테스트를 거쳐 `target` 폴더에 JAR를 만듭니다. ¦ The `package` phase compiles, tests, and writes the JAR to the `target` folder.",
    ["./mvnw clean", "`clean`은 이전 빌드 결과를 지우기만 합니다. ¦ `clean` only deletes earlier build output."],
    ["./gradlew bootJar", "Gradle 프로젝트에서 쓰는 명령입니다. ¦ That is the command for a Gradle project."],
    ["java package", "`java`는 이미 만든 프로그램을 실행하는 명령입니다. ¦ `java` runs a program that has already been built."]
  ],
  [
    "@SpringBootApplication", "com.shop.ShopApplication   // @SpringBootApplication\ncom.shop.order.OrderService\ncom.billing.BillService",
    "모두 `@Service`가 붙어 있을 때 기본 설정에서 빈으로 등록되지 않는 클래스는 무엇입니까? ¦ Both services carry `@Service`. With default settings, which class is not registered as a bean?",
    "com.billing.BillService",
    "컴포넌트 스캔은 `@SpringBootApplication` 클래스가 있는 패키지와 그 아래만 확인합니다. ¦ Component scanning covers the package of the `@SpringBootApplication` class and those below it.",
    ["com.shop.order.OrderService", "`com.shop`의 하위 패키지이므로 스캔에 포함됩니다. ¦ It sits below `com.shop`, so it is scanned."],
    ["com.shop.ShopApplication", "시작 클래스 자신도 설정 클래스로 등록됩니다. ¦ The starting class itself is registered as configuration."],
    ["둘 다 등록된다 ¦ Both services are registered", "`com.billing`은 `com.shop`의 바깥에 있어서 스캔하지 않습니다. ¦ `com.billing` is outside `com.shop`, so it is not scanned."]
  ],
  [
    "main method", "public static void main(String[] args) {\n    ______(ShopApplication.class, args);\n}",
    "빈칸에 들어갈 메서드는 무엇입니까? ¦ Which method belongs in the blank?",
    "SpringApplication.run",
    "이 호출이 애플리케이션 컨텍스트를 만들고 내장 웹 서버를 시작합니다. ¦ This call creates the application context and starts the embedded web server.",
    ["System.out.println", "화면에 글자를 출력할 뿐 스프링을 시작하지 않습니다. ¦ It prints text and never starts Spring."],
    ["ShopApplication.main", "`main`이 자신을 다시 호출하게 되어 끝나지 않습니다. ¦ `main` would call itself forever."],
    ["ApplicationContext.getBean", "이미 시작된 컨텍스트에서 빈을 꺼내는 메서드입니다. ¦ That fetches a bean from a context that is already running."],
    "내 클래스를 받아 스프링을 시작하는 호출입니다. 이때는 아직 빈이 없습니다. ¦ This call takes your class and starts Spring. No bean exists at this point."
  ],
  [
    "auto-configuration", "",
    "직접 `DataSource` 빈을 정의했습니다. Boot의 자동 구성은 어떻게 동작합니까? ¦ You define your own `DataSource` bean. What does Boot's auto-configuration do?",
    "물러나고 내가 만든 빈을 사용한다 ¦ It backs off and uses your bean",
    "자동 구성은 대개 '해당 빈이 없을 때만' 기본값을 만듭니다(`@ConditionalOnMissingBean`). ¦ Auto-configuration usually supplies a default only when the bean is missing (`@ConditionalOnMissingBean`).",
    ["내 빈을 지우고 기본 빈으로 바꾼다 ¦ It replaces your bean with the default", "직접 만든 빈이 우선입니다. ¦ Your own bean takes priority."],
    ["항상 시작에 실패한다 ¦ The app always fails to start", "직접 정의해 기본값을 바꾸는 것은 권장되는 방법입니다. ¦ Defining your own bean is the intended way to override a default."],
    ["두 빈을 번갈아 사용한다 ¦ It alternates between the two", "조건이 맞지 않아 기본 빈은 만들어지지 않습니다. ¦ The condition fails, so the default bean is never created."]
  ],
  [
    "application properties", "# application.properties\nserver.port=8080\n\n# run\njava -jar app.jar --server.port=9090",
    "이 앱은 몇 번 포트에서 실행됩니까? ¦ On which port does this app run?",
    "9090",
    "명령줄 인수는 `application.properties`보다 우선합니다. 그래서 같은 JAR를 환경마다 다르게 실행할 수 있습니다. ¦ Command-line arguments override `application.properties`, so one JAR can run with different settings.",
    ["8080", "파일의 값은 명령줄에서 같은 이름을 주지 않았을 때 쓰입니다. ¦ The file's value is used only when the command line does not set it."],
    ["두 포트 모두 ¦ Both ports", "같은 설정은 우선순위가 높은 값 하나만 적용됩니다. ¦ One setting has one value: the one with higher priority."],
    ["무작위 포트 ¦ A random port", "무작위 포트를 쓰려면 `server.port=0`으로 설정합니다. ¦ A random port takes `server.port=0`."]
  ],
  [
    "profiles", "application.properties\napplication-dev.properties\napplication-prod.properties",
    "`spring.profiles.active=prod`로 실행하면 어떤 파일을 읽습니까? ¦ With `spring.profiles.active=prod`, which files are read?",
    "공통 파일과 prod 파일 ¦ The common file and the prod file",
    "`application.properties`를 항상 읽고, 활성 프로파일의 파일이 같은 항목을 덮어씁니다. ¦ `application.properties` is always read, and the active profile's file overrides matching entries.",
    ["prod 파일만 ¦ Only the prod file", "공통 파일도 함께 읽습니다. prod 파일에는 다른 값만 적으면 됩니다. ¦ The common file is read too, so the prod file only needs the differences."],
    ["세 파일 모두 ¦ All three files", "`dev`는 활성화하지 않았으므로 읽지 않습니다. ¦ `dev` is not active, so its file is skipped."],
    ["공통 파일만 ¦ Only the common file", "프로파일을 지정하지 않았을 때의 동작입니다. ¦ That is what happens with no active profile."]
  ],
  [
    "dependency injection", "@Service\nclass OrderService {\n    private final Mailer mailer;\n    OrderService(Mailer mailer) { this.mailer = mailer; }\n}",
    "이 방식이 테스트하기 쉬운 이유는 무엇입니까? ¦ Why is this style easy to test?",
    "스프링 없이 `new OrderService(fake)`로 만들 수 있다 ¦ You can write new OrderService(fake) without Spring",
    "생성자가 필요한 객체를 드러내므로 테스트에서 가짜 객체를 바로 넣을 수 있습니다. ¦ The constructor states what the class needs, so a test can hand it a fake.",
    ["스프링이 테스트 코드를 만들어 준다 ¦ Spring writes the test for you", "주입 방식이 테스트를 자동으로 만들지는 않습니다. ¦ Injection never generates tests."],
    ["`Mailer`를 만들 필요가 없다 ¦ You never need a Mailer", "여전히 하나를 전달해야 합니다. 생략하면 컴파일되지 않습니다. ¦ You still have to pass one, or the code does not compile."],
    ["`final`이라서 메일이 실제로 전송되지 않는다 ¦ final stops real mail from being sent", "`final`은 필드를 다시 대입하지 못하게 할 뿐입니다. ¦ `final` only prevents reassigning the field."]
  ],
  [
    "components", "@______\nclass UserRepository { ... }",
    "데이터베이스 접근 클래스에 붙이면 빈으로 등록되고 데이터 접근 예외도 변환되는 애너테이션은 무엇입니까? ¦ Which annotation registers a database class as a bean and also has its data access exceptions translated?",
    "Repository",
    "`@Repository`는 `@Component`의 한 종류이며, 저장소 기술의 예외를 스프링의 `DataAccessException`으로 바꾸는 대상이 됩니다. ¦ `@Repository` is a kind of `@Component` that also marks the class for translation into Spring's `DataAccessException`.",
    ["Controller", "웹 요청을 처리하는 클래스에 붙입니다. ¦ This is for classes that handle web requests."],
    ["Service", "업무 로직을 담는 클래스에 붙입니다. 빈으로는 등록되지만 예외 변환은 없습니다. ¦ This marks business logic. It becomes a bean, but without exception translation."],
    ["Bean", "`@Bean`은 클래스가 아니라 설정 클래스의 메서드에 붙입니다. ¦ `@Bean` goes on a method of a configuration class, not on a class."]
  ],
  [
    "configuration properties", "mail.host=smtp.test\nmail.port=587",
    "이 두 값을 타입이 있는 객체 하나로 묶어 받으려면 무엇을 씁니까? ¦ What binds these two values into one typed object?",
    "@ConfigurationProperties(\"mail\")",
    "접두사 `mail` 아래의 값을 `host`, `port` 필드에 타입에 맞게 넣어 줍니다. ¦ Values under the `mail` prefix are converted and set on the `host` and `port` fields.",
    ["@Value(\"mail\")", "`@Value`는 `${mail.host}`처럼 값을 하나씩 받을 때 씁니다. ¦ `@Value` injects one value at a time, such as `${mail.host}`."],
    ["@Profile(\"mail\")", "`@Profile`은 특정 프로파일에서만 빈을 등록합니다. ¦ `@Profile` registers a bean only for a given profile."],
    ["@RequestMapping(\"mail\")", "HTTP 주소를 메서드에 연결하는 애너테이션입니다. ¦ That maps an HTTP path to a method."]
  ],
  [
    "logging", "",
    "`com.shop` 패키지의 DEBUG 로그만 켜는 설정은 무엇입니까? ¦ Which setting turns on DEBUG logs only for the `com.shop` package?",
    "logging.level.com.shop=debug",
    "`logging.level.` 뒤에 패키지 이름을 적으면 그 아래의 로그 수준만 바뀝니다. ¦ A package name after `logging.level.` changes only the loggers below it.",
    ["logging.level.root=debug", "모든 라이브러리의 DEBUG 로그까지 켜져서 출력이 매우 많아집니다. ¦ That enables DEBUG for every library too, which is very noisy."],
    ["spring.profiles.active=debug", "`debug`라는 이름의 프로파일을 켜는 설정입니다. ¦ That activates a profile named `debug`."],
    ["server.port=debug", "포트에는 숫자를 적어야 하며 로그와 관계없습니다. ¦ A port must be a number and has nothing to do with logs."]
  ],
  [
    "embedded server", "java -jar app.jar",
    "Tomcat을 따로 설치하지 않은 서버에서 이 웹 앱이 실행되는 이유는 무엇입니까? ¦ Tomcat is not installed on the server. Why does this web app still run?",
    "JAR 안에 웹 서버가 함께 들어 있다 ¦ The web server is packed inside the JAR",
    "`spring-boot-starter-web`이 내장 서버를 의존성으로 포함하므로 자바만 있으면 됩니다. ¦ `spring-boot-starter-web` brings an embedded server as a dependency, so only Java is needed.",
    ["자바에 Tomcat이 기본으로 들어 있다 ¦ Tomcat ships with Java", "JDK에는 Tomcat이 없습니다. ¦ The JDK does not contain Tomcat."],
    ["실행할 때마다 Tomcat을 내려받는다 ¦ It downloads Tomcat on every start", "빌드할 때 이미 JAR에 포함됩니다. ¦ It is added at build time."],
    ["웹 서버 없이 HTTP를 처리한다 ¦ It handles HTTP without a web server", "요청을 받을 서버는 필요합니다. 앱 안에서 시작될 뿐입니다. ¦ A server is still needed. It just starts inside the app."]
  ],
  [
    "controllers", "@______\nclass HelloController {\n    @GetMapping(\"/hello\")\n    String hello() { return \"hi\"; }\n}",
    "`/hello`의 응답 본문이 글자 `hi`가 되려면 빈칸에 무엇을 넣습니까? ¦ What goes in the blank so that `/hello` answers with the text `hi`?",
    "RestController",
    "`@RestController`는 `@Controller`와 `@ResponseBody`를 합친 것이라 반환값이 그대로 본문이 됩니다. ¦ `@RestController` combines `@Controller` and `@ResponseBody`, so the return value becomes the body.",
    ["Controller", "이 경우 `hi`를 뷰(화면 템플릿)의 이름으로 해석합니다. ¦ Then `hi` is taken as the name of a view template."],
    ["Service", "`@Service` 클래스의 메서드는 HTTP 요청에 연결되지 않습니다. ¦ Methods of a `@Service` class are not mapped to HTTP requests."],
    ["Entity", "`@Entity`는 데이터베이스 테이블에 대응하는 클래스에 붙입니다. ¦ `@Entity` marks a class that maps to a database table."]
  ],
  [
    "request mapping", "@GetMapping(\"/users/{id}\")\nUser find(@______ long id) { ... }",
    "`/users/42`의 `42`를 `id`로 받으려면 빈칸에 무엇을 넣습니까? ¦ What goes in the blank to receive the `42` of `/users/42` as `id`?",
    "PathVariable",
    "`{id}`처럼 경로에 있는 값은 `@PathVariable`로 받습니다. ¦ A value inside the path, such as `{id}`, is read with `@PathVariable`.",
    ["RequestParam", "`/users?id=42`처럼 물음표 뒤에 있는 값을 받을 때 씁니다. ¦ This reads a value after the question mark, as in `/users?id=42`."],
    ["RequestBody", "요청 본문 전체를 객체로 바꿀 때 씁니다. ¦ This converts the whole request body into an object."],
    ["RequestHeader", "HTTP 헤더의 값을 받을 때 씁니다. ¦ This reads an HTTP header."]
  ],
  [
    "JSON serialization", "record User(long id, String name) {}\n\n@GetMapping(\"/me\")\nUser me() { return new User(1, \"Mina\"); }",
    "`@RestController` 안에서 `/me`의 응답 본문은 무엇입니까? ¦ Inside a `@RestController`, what is the response body of `/me`?",
    "{\"id\":1,\"name\":\"Mina\"}",
    "Boot는 기본으로 Jackson을 사용해 반환한 객체를 JSON으로 바꿉니다. ¦ By default Boot uses Jackson to turn the returned object into JSON.",
    ["User[id=1, name=Mina]", "`toString()`의 결과입니다. 응답에는 JSON 변환이 적용됩니다. ¦ That is the `toString()` text. Responses go through JSON conversion."],
    ["<User><id>1</id></User>", "XML은 전용 라이브러리를 추가하고 클라이언트가 요청할 때 나옵니다. ¦ XML needs an extra library and a client that asks for it."],
    ["{\"User\":{}}", "클래스 이름은 JSON에 들어가지 않고 필드의 값이 들어갑니다. ¦ The class name is not included. The fields are."]
  ],
  [
    "validation basics", "record SignUp(@NotBlank String name) {}\n\n@PostMapping(\"/users\")\nvoid add(@______ @RequestBody SignUp form) { ... }",
    "빈 `name`을 거부하려면 빈칸에 무엇이 있어야 합니까? ¦ What must be in the blank so that an empty `name` is rejected?",
    "Valid",
    "`@Valid`가 있어야 `@NotBlank` 같은 규칙을 검사합니다. 위반하면 기본으로 400 응답을 보냅니다. ¦ `@Valid` triggers rules such as `@NotBlank`. A violation answers with status 400 by default.",
    ["NotNull", "`form` 자체가 null인지 확인할 뿐, 안에 있는 `name`까지 검사하지 않습니다. ¦ That concerns `form` itself, not the `name` inside it."],
    ["Autowired", "빈을 주입할 때 쓰는 애너테이션입니다. ¦ That injects a bean."],
    ["Transactional", "데이터베이스 트랜잭션의 범위를 정합니다. ¦ That sets the boundary of a database transaction."]
  ],
  [
    "devtools", "",
    "`spring-boot-devtools`를 추가하면 개발할 때 무엇이 편해집니까? ¦ What gets easier during development when you add `spring-boot-devtools`?",
    "클래스를 다시 컴파일하면 앱이 자동으로 재시작된다 ¦ The app restarts by itself when classes are recompiled",
    "바뀌지 않는 라이브러리는 그대로 두고 내 코드만 다시 불러오므로 처음부터 시작하는 것보다 빠릅니다. ¦ It reloads your code and keeps unchanged libraries loaded, so it is faster than a cold start.",
    ["운영 서버의 속도가 빨라진다 ¦ The production server runs faster", "`java -jar`로 실행한 완성된 앱에서는 자동으로 꺼집니다. ¦ It switches itself off in a packaged app started with `java -jar`."],
    ["오류가 있는 코드를 고쳐 준다 ¦ It fixes broken code", "코드를 고치지는 않습니다. ¦ It never edits your code."],
    ["테스트 없이 배포할 수 있다 ¦ You can deploy without tests", "테스트나 배포와 관계없는 개발용 도구입니다. ¦ It is a development aid, unrelated to tests or deployment."]
  ],
  [
    "actuator health", "GET /actuator/health\n\n{\"status\":\"UP\"}",
    "이 응답이 알려 주는 것은 무엇입니까? ¦ What does this response tell you?",
    "앱이 실행 중이고 확인한 구성 요소에 문제가 없다 ¦ The app is running and the checked components are fine",
    "헬스 엔드포인트는 데이터베이스 연결과 디스크 공간 같은 항목을 확인해 합친 상태를 보여 줍니다. ¦ The health endpoint combines checks such as the database connection and disk space.",
    ["새 버전이 배포되었다 ¦ A new version was deployed", "버전 정보는 `/actuator/info`에 직접 담을 수 있습니다. ¦ Version details belong in `/actuator/info`."],
    ["모든 테스트가 통과했다 ¦ All tests passed", "테스트 결과는 빌드할 때 확인합니다. ¦ Test results come from the build."],
    ["사용자가 접속해 있다 ¦ Users are connected", "접속자 수는 나타내지 않습니다. ¦ It says nothing about visitors."]
  ]
];
