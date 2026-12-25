import type { QuestionRow } from "@/data/questions/types";

// Checked against the Python 3 tutorial, language reference, and library reference.
export const pythonQuestions: QuestionRow[] = [
  [
    "interpreter and CLI", "",
    "현재 폴더에 있는 `app.py`를 실행하는 명령은 무엇입니까? ¦ Which command runs the file `app.py` in the current folder?",
    "python app.py",
    "`python` 뒤에 파일 이름을 쓰면 파이썬이 그 파일을 위에서부터 실행합니다. ¦ `python` followed by a file name runs that file from top to bottom.",
    ["python -m app.py", "`-m` 뒤에는 파일 이름이 아니라 `.py`가 없는 모듈 이름을 씁니다. ¦ `-m` takes a module name without `.py`, not a file name."],
    ["python import app.py", "`import`는 코드 안에서 쓰는 문장이며 명령줄에서 쓰는 말이 아닙니다. ¦ `import` is a statement inside code, not part of a command."],
    ["pip install app.py", "`pip install`은 패키지를 설치하는 명령입니다. ¦ `pip install` installs packages."],
    "인터프리터에는 실행할 파일의 이름을 그대로 넘길 수 있습니다. ¦ You can hand the interpreter the name of the file to run."
  ],
  [
    "source files and encoding", "",
    "인코딩을 따로 적지 않은 `.py` 파일을 파이썬 3는 어떤 인코딩으로 읽습니까? ¦ Which encoding does Python 3 use to read a `.py` file that declares none?",
    "UTF-8",
    "파이썬 3 소스 파일의 기본 인코딩은 UTF-8이므로 한글 문자열을 그대로 쓸 수 있습니다. ¦ UTF-8 is the default for Python 3 source files, so you can write non-English text directly.",
    ["ASCII", "ASCII는 파이썬 2의 기본값이었습니다. ¦ ASCII was the default in Python 2."],
    ["UTF-16", "UTF-16은 소스 파일의 인코딩으로 지원되지 않습니다. ¦ UTF-16 is not supported as a source file encoding."],
    ["운영체제의 기본 인코딩 ¦ The operating system's default", "운영체제 설정은 `open()`으로 읽는 파일에 영향을 줄 수 있지만 소스 파일에는 영향을 주지 않습니다. ¦ The system setting can affect files read with `open()`, but not source files."]
  ],
  [
    "truthiness", "items = []\nif items:\n    print('process')\nelse:\n    print('skip')",
    "이 코드는 무엇을 출력합니까? ¦ What does this code print?",
    "skip",
    "빈 리스트는 조건에서 거짓으로 평가되므로 `else` 블록이 실행됩니다. ¦ An empty list counts as false in a condition, so the `else` block runs.",
    ["process", "`items`가 비어 있어서 조건이 거짓입니다. 원소가 하나라도 있어야 이 줄이 실행됩니다. ¦ `items` is empty, so the condition is false. This line needs at least one item."],
    ["[]", "리스트 자체를 출력하는 코드는 없습니다. `if`는 값을 확인만 합니다. ¦ Nothing prints the list. `if` only tests it."],
    ["TypeError", "`if`에는 불리언이 아닌 값도 쓸 수 있으므로 오류가 나지 않습니다. ¦ `if` accepts values that are not booleans, so there is no error."]
  ],
  [
    "equality vs identity", "a = [1, 2]\nb = [1, 2]\nprint(a == b, a is b)",
    "이 코드는 무엇을 출력합니까? ¦ What does this code print?",
    "True False",
    "`==`는 값을 비교하고 `is`는 같은 객체인지 확인합니다. 두 리스트는 값이 같지만 서로 다른 객체입니다. ¦ `==` compares values and `is` checks for the same object. The lists are equal but separate.",
    ["True True", "`a`와 `b`는 각각 새로 만든 리스트이므로 `a is b`는 거짓입니다. ¦ `a` and `b` were created separately, so `a is b` is false."],
    ["False False", "`==`는 원소를 비교합니다. 원소가 모두 같으므로 첫 번째 값은 참입니다. ¦ `==` compares the items. They all match, so the first value is true."],
    ["False True", "두 연산자의 뜻이 바뀌었습니다. 값을 비교하는 쪽이 `==`입니다. ¦ The two operators are swapped. `==` is the one that compares values."]
  ],
  [
    "numeric types", "from decimal import Decimal\nprint(Decimal('0.1') + Decimal('0.2'))",
    "이 코드는 무엇을 출력합니까? ¦ What does this code print?",
    "0.3",
    "`Decimal`은 십진수를 그대로 저장하므로 0.1과 0.2의 합이 정확히 0.3입니다. 금액 계산에 자주 씁니다. ¦ `Decimal` stores decimal digits exactly, so the sum is exactly 0.3. It is a common choice for money.",
    ["0.30000000000000004", "이 값은 `float`으로 `0.1 + 0.2`를 계산할 때 나옵니다. ¦ That is the result of `0.1 + 0.2` with `float`."],
    ["Decimal('0.3')", "`print`는 `Decimal(...)` 표기를 빼고 값만 보여 줍니다. 대화형 셸에서 식만 입력하면 이 표기가 보입니다. ¦ `print` shows only the value. You would see this form when echoing the expression in the interactive shell."],
    ["0", "소수 부분은 버려지지 않습니다. 정수로 바꾸는 코드가 없습니다. ¦ The fraction is kept. Nothing converts it to an integer."]
  ],
  [
    "formatted strings", "price = 3.14159\nprint(f'{price:.2f}')",
    "이 코드는 무엇을 출력합니까? ¦ What does this code print?",
    "3.14",
    "콜론 뒤의 `.2f`는 소수점 아래 두 자리까지 표시하라는 뜻입니다. ¦ After the colon, `.2f` means show two digits after the decimal point.",
    ["3.14159", "`:.2f`라는 표시 형식이 있어서 두 자리까지만 표시합니다. ¦ The `:.2f` format limits it to two digits."],
    ["{price:.2f}", "문자열 앞의 `f` 때문에 중괄호 안의 식이 값으로 바뀝니다. ¦ The `f` before the string replaces the braces with a value."],
    ["3.1", "`.2`는 전체 자릿수가 아니라 소수점 아래 자릿수입니다. ¦ With `f`, `.2` counts digits after the point, not digits in total."]
  ],
  [
    "structural pattern matching", "point = (0, 5)\nmatch point:\n    case (0, y):\n        print(y)\n    case _:\n        print('other')",
    "이 코드는 무엇을 출력합니까? ¦ What does this code print?",
    "5",
    "첫 번째 값이 0이므로 `(0, y)`와 일치하고, 두 번째 값 5가 `y`에 저장됩니다. ¦ The first value is 0, so `(0, y)` matches and `y` receives 5.",
    ["0", "0은 비교에 쓰인 값입니다. 출력하는 것은 `y`에 저장된 두 번째 값입니다. ¦ 0 is only compared. The code prints `y`, the second value."],
    ["other", "`case _`는 위의 패턴이 모두 맞지 않을 때만 실행됩니다. ¦ `case _` runs only when no pattern above it matches."],
    ["(0, 5)", "출력하는 것은 `point` 전체가 아니라 `y`입니다. ¦ The code prints `y`, not the whole `point`."]
  ],
  [
    "loop control", "for n in [1, 2, 3]:\n    if n == 2:\n        continue\n    print(n)",
    "이 코드가 출력하는 숫자는 무엇입니까? ¦ Which numbers does this code print?",
    "1, 3",
    "`continue`는 이번 반복의 나머지를 건너뛰고 다음 값으로 넘어갑니다. ¦ `continue` skips the rest of this round and moves to the next value.",
    ["1", "반복을 완전히 끝내는 것은 `break`입니다. `continue` 뒤에는 3이 이어집니다. ¦ `break` would end the loop. After `continue` the loop goes on to 3."],
    ["1, 2, 3", "`n`이 2일 때는 `continue` 때문에 `print`에 도달하지 않습니다. ¦ When `n` is 2, `continue` runs before `print`."],
    ["2", "2는 건너뛰는 값입니다. ¦ 2 is the value that gets skipped."]
  ],
  [
    "function parameters", "def move(x, *, speed):\n    return x + speed",
    "이 함수를 오류 없이 호출하는 줄은 무엇입니까? ¦ Which call works without an error?",
    "move(1, speed=2)",
    "`*` 뒤에 있는 매개변수는 반드시 이름을 붙여 전달해야 합니다. ¦ Parameters after `*` must be passed by name.",
    ["move(1, 2)", "`speed`가 `*` 뒤에 있으므로 이름 없이 전달하면 `TypeError`가 납니다. ¦ `speed` comes after `*`, so passing it without a name raises `TypeError`."],
    ["move(1)", "`speed`에는 기본값이 없으므로 꼭 전달해야 합니다. ¦ `speed` has no default, so it is required."],
    ["move(1, *, speed=2)", "`*`만 쓰는 표기는 함수를 정의할 때만 사용합니다. 호출할 때 쓰면 문법 오류입니다. ¦ A bare `*` belongs in the definition. In a call it is a syntax error."]
  ],
  [
    "exception handling", "try:\n    load_config()\nexcept FileNotFoundError:\n    create_default_config()",
    "`load_config()`에서 `PermissionError`가 나면 어떻게 됩니까? ¦ What happens if `load_config()` raises `PermissionError`?",
    "예외가 처리되지 않고 밖으로 전달된다 ¦ The exception is not caught and continues outward",
    "`except FileNotFoundError`는 그 예외와 하위 클래스만 처리합니다. 예상하지 못한 다른 오류는 숨지 않고 드러납니다. ¦ `except FileNotFoundError` handles only that exception and its subclasses, so other failures stay visible.",
    ["`create_default_config()`가 실행된다 ¦ create_default_config() runs", "그 줄은 파일이 없을 때(`FileNotFoundError`)만 실행됩니다. ¦ That line runs only when the file is missing (`FileNotFoundError`)."],
    ["아무 일 없이 다음 줄로 넘어간다 ¦ Python ignores it and goes on", "처리하지 않은 예외는 무시되지 않습니다. ¦ An unhandled exception is never ignored."],
    ["`load_config()`를 다시 실행한다 ¦ Python calls load_config() again", "`try`에는 자동으로 다시 시도하는 기능이 없습니다. ¦ `try` does not retry anything."]
  ],
  [
    "context managers", "with open('log.txt', 'w') as file:\n    file.write('start')\n    raise ValueError('stop')",
    "`with` 블록 안에서 오류가 났을 때 파일은 어떻게 됩니까? ¦ What happens to the file when the error leaves the `with` block?",
    "파일을 닫은 뒤 오류를 전달한다 ¦ It is closed, then the error continues",
    "`with`는 블록이 정상으로 끝나든 오류로 끝나든 정리 작업을 실행합니다. ¦ `with` runs the cleanup whether the block ends normally or with an error.",
    ["파일이 열린 채로 남는다 ¦ It stays open", "열린 채로 남는 위험을 없애려고 `with`를 씁니다. ¦ Avoiding exactly that is the reason to use `with`."],
    ["파일이 삭제된다 ¦ It is deleted", "닫는 것과 지우는 것은 다릅니다. 파일은 그대로 남습니다. ¦ Closing is not deleting. The file stays on disk."],
    ["오류가 사라지고 계속 실행된다 ¦ The error is swallowed and the code goes on", "파일 객체는 예외를 삼키지 않습니다. 닫은 뒤에 `ValueError`를 그대로 전달합니다. ¦ File objects do not hide exceptions. `ValueError` still continues after closing."]
  ],
  [
    "modules and imports", "shop/\n    __init__.py\n    cart.py\n    price.py   # def total(): ...",
    "`cart.py`에서 `price.py`의 `total`을 절대 임포트로 가져오는 줄은 무엇입니까? ¦ In `cart.py`, which line brings in `total` from `price.py` with an absolute import?",
    "from shop.price import total",
    "절대 임포트는 최상위 패키지 이름부터 전체 경로를 적습니다. ¦ An absolute import spells out the full path from the top-level package.",
    ["from .price import total", "점으로 시작하면 상대 임포트입니다. 동작은 하지만 절대 임포트가 아닙니다. ¦ A leading dot makes it a relative import. It works, but it is not absolute."],
    ["import total from shop.price", "파이썬의 순서는 `from 모듈 import 이름`입니다. ¦ Python's order is `from module import name`."],
    ["from shop/price.py import total", "임포트에는 파일 경로가 아니라 점으로 이은 모듈 이름을 씁니다. ¦ Imports use dotted module names, not file paths."]
  ],
  [
    "virtual environments", "",
    "현재 폴더에 `.venv`라는 이름의 가상 환경을 만드는 명령은 무엇입니까? ¦ Which command creates a virtual environment named `.venv` in the current folder?",
    "python -m venv .venv",
    "표준 라이브러리의 `venv` 모듈이 별도의 설치 공간을 만듭니다. 마지막 `.venv`는 만들 폴더의 이름입니다. ¦ The standard `venv` module creates a separate install space. The last `.venv` is the folder name.",
    ["pip install .venv", "`pip install`은 패키지를 설치하는 명령입니다. ¦ `pip install` installs packages."],
    ["source .venv/bin/activate", "이미 만든 가상 환경을 켜는 명령입니다. 먼저 만들어야 합니다. ¦ This turns on an environment that already exists."],
    ["python --version .venv", "`--version`은 파이썬 버전을 보여 줍니다. ¦ `--version` prints the Python version."]
  ],
  [
    "package installation", "",
    "`requirements.txt`에 적힌 패키지를 모두 설치하는 명령은 무엇입니까? ¦ Which command installs every package listed in `requirements.txt`?",
    "python -m pip install -r requirements.txt",
    "`-r`은 뒤에 오는 파일에서 설치 목록을 읽으라는 옵션입니다. ¦ `-r` tells pip to read the list from the file that follows.",
    ["python -m pip install requirements.txt", "`-r`이 없으면 pip는 `requirements.txt`를 패키지 이름으로 받아들입니다. ¦ Without `-r`, pip treats `requirements.txt` as a package name."],
    ["python -m pip freeze", "`freeze`는 설치된 패키지 목록을 출력합니다. ¦ `freeze` prints what is already installed."],
    ["python requirements.txt", "이 파일은 목록이며 실행할 파이썬 코드가 아닙니다. ¦ That file is a list, not Python code to run."]
  ],
  [
    "debugging basics", "def total(items):\n    breakpoint()\n    return sum(items)",
    "`total([1, 2])`를 실행하면 `breakpoint()`에서 어떤 일이 생깁니까? ¦ When you run `total([1, 2])`, what happens at `breakpoint()`?",
    "실행이 멈추고 디버거가 열린다 ¦ Execution pauses and a debugger opens",
    "`breakpoint()`는 기본으로 `pdb`를 열어 변수 값을 확인하고 한 줄씩 진행하게 해 줍니다. ¦ By default `breakpoint()` opens `pdb`, where you can inspect variables and step line by line.",
    ["함수가 바로 종료된다 ¦ The function returns right away", "멈출 뿐이며, 디버거에서 계속하면 `sum`까지 실행됩니다. ¦ It only pauses. Continue in the debugger and `sum` still runs."],
    ["`items`가 자동으로 출력된다 ¦ items is printed automatically", "값은 디버거에서 `p items`처럼 직접 확인합니다. ¦ You ask for values yourself, for example with `p items`."],
    ["`items`가 비워진다 ¦ items is emptied", "디버거를 여는 것만으로는 값이 바뀌지 않습니다. ¦ Opening the debugger does not change any value."]
  ]
];
