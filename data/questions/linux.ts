import type { QuestionRow } from "@/data/questions/types";

// Checked against the GNU coreutils and Bash manuals and the Filesystem Hierarchy Standard.
export const linuxQuestions: QuestionRow[] = [
  [
    "filesystem hierarchy", "",
    "리눅스에서 시스템 전체의 설정 파일이 주로 있는 디렉터리는 무엇입니까? ¦ In which directory do system-wide configuration files usually live on Linux?",
    "/etc",
    "`/etc/hosts`, `/etc/passwd`처럼 시스템 설정은 `/etc`에 모입니다. ¦ System settings such as `/etc/hosts` and `/etc/passwd` are kept in `/etc`.",
    ["/var", "`/var`에는 로그처럼 실행하는 동안 계속 바뀌는 데이터가 있습니다. ¦ `/var` holds data that keeps changing, such as logs."],
    ["/tmp", "`/tmp`는 지워져도 되는 임시 파일을 두는 곳입니다. ¦ `/tmp` is for temporary files that may be deleted."],
    ["/bin", "`/bin`에는 `ls` 같은 기본 명령의 실행 파일이 있습니다. ¦ `/bin` contains basic commands such as `ls`."]
  ],
  [
    "shell prompt", "mina@web:~$",
    "프롬프트의 `~`는 무엇을 나타냅니까? ¦ What does the `~` in this prompt stand for?",
    "현재 위치가 홈 디렉터리라는 것 ¦ The current directory is the home directory",
    "이 프롬프트는 사용자(`mina`), 컴퓨터(`web`), 현재 위치(`~`) 순서입니다. `~`는 내 홈 디렉터리의 줄임말입니다. ¦ This prompt shows the user, the machine, and the location. `~` is short for your home directory.",
    ["관리자(root)로 로그인했다는 것 ¦ You are logged in as root", "root의 프롬프트는 보통 `$` 대신 `#`으로 끝납니다. ¦ A root prompt usually ends in `#` instead of `$`."],
    ["명령이 아직 실행 중이라는 것 ¦ A command is still running", "프롬프트가 보이면 새 명령을 입력할 수 있습니다. ¦ A visible prompt means the shell is ready for a command."],
    ["직전 명령이 실패했다는 것 ¦ The last command failed", "기본 프롬프트는 실패를 표시하지 않습니다. `echo $?`로 확인합니다. ¦ The default prompt does not show failures. Check with `echo $?`."]
  ],
  [
    "absolute and relative paths", "$ pwd\n/home/mina/app",
    "`../logs`가 가리키는 절대 경로는 무엇입니까? ¦ Which absolute path does `../logs` point to?",
    "/home/mina/logs",
    "`..`은 한 단계 위인 `/home/mina`를 뜻하고, 그 아래의 `logs`를 가리킵니다. ¦ `..` is one level up, `/home/mina`, and `logs` is looked up there.",
    ["/home/mina/app/logs", "이 경로는 `logs` 또는 `./logs`라고 적습니다. ¦ That would be `logs` or `./logs`."],
    ["/logs", "`/`로 시작하는 경로는 최상위에서 시작합니다. `../`는 한 단계만 올라갑니다. ¦ That starts from the root. `../` goes up only one level."],
    ["/home/logs", "두 단계 위에서 찾는 `../../logs`입니다. ¦ That is two levels up: `../../logs`."]
  ],
  [
    "ls cd pwd", "",
    "지금 내가 있는 디렉터리의 전체 경로를 보여 주는 명령은 무엇입니까? ¦ Which command prints the full path of the directory you are in?",
    "pwd",
    "`pwd`는 print working directory의 줄임말입니다. ¦ `pwd` stands for print working directory.",
    ["ls", "`ls`는 디렉터리 안에 있는 파일의 목록을 보여 줍니다. ¦ `ls` lists the files in a directory."],
    ["cd", "인수 없이 실행한 `cd`는 홈 디렉터리로 이동합니다. ¦ `cd` without arguments moves you to your home directory."],
    ["path", "표준 리눅스 명령이 아닙니다. ¦ This is not a standard Linux command."]
  ],
  [
    "files and directories", "$ ls -l\ndrwxr-xr-x 2 mina mina 4096 Jan  5 10:00 logs\n-rw-r--r-- 1 mina mina  120 Jan  5 10:00 app.conf",
    "`logs`가 디렉터리라는 것은 어디에서 알 수 있습니까? ¦ What tells you that `logs` is a directory?",
    "맨 앞 글자 d ¦ The first letter, d",
    "첫 글자가 종류를 나타냅니다. `d`는 디렉터리, `-`는 일반 파일, `l`은 심볼릭 링크입니다. ¦ The first character is the type: `d` for directory, `-` for a regular file, `l` for a symbolic link.",
    ["크기 4096 ¦ The size, 4096", "일반 파일도 크기가 4096일 수 있습니다. ¦ A regular file can be 4096 bytes too."],
    ["이름에 확장자가 없는 것 ¦ The missing file extension", "리눅스에서는 확장자가 없는 파일도 흔합니다. ¦ On Linux, files without an extension are common."],
    ["mina라는 이름 ¦ The name mina", "`mina`는 소유자와 그룹이며 두 줄에 모두 있습니다. ¦ `mina` is the owner and group, and both lines have it."]
  ],
  [
    "cat less head tail", "",
    "계속 늘어나는 로그 파일의 새 줄을 실시간으로 보는 명령은 무엇입니까? ¦ Which command shows new lines of a growing log file as they arrive?",
    "tail -f app.log",
    "`-f`는 파일 끝을 계속 따라가며(follow) 새 내용을 보여 줍니다. 끝낼 때는 Ctrl+C를 누릅니다. ¦ `-f` follows the end of the file. Press Ctrl+C to stop.",
    ["head -f app.log", "`head`는 파일의 앞부분만 보여 주며 `-f` 옵션이 없습니다. ¦ `head` shows the beginning and has no `-f` option."],
    ["cat app.log", "`cat`은 지금까지의 내용을 한 번 출력하고 끝납니다. ¦ `cat` prints the current content once and exits."],
    ["wc -l app.log", "`wc -l`은 줄의 수를 셉니다. ¦ `wc -l` counts lines."]
  ],
  [
    "cp mv rm safety", "$ ls\na.txt  b.txt\n$ mv a.txt b.txt",
    "실행한 뒤 어떤 파일이 남습니까? ¦ Which files remain afterwards?",
    "a.txt의 내용이 담긴 b.txt만 ¦ Only b.txt, with the content of a.txt",
    "`mv`는 대상이 이미 있으면 기본적으로 묻지 않고 덮어씁니다. `mv -i`를 쓰면 먼저 물어봅니다. ¦ `mv` replaces an existing target without asking. `mv -i` asks first.",
    ["두 파일이 모두 그대로 남는다 ¦ Both files, unchanged", "`mv`는 이름을 바꾸는 명령이라 `a.txt`는 사라집니다. ¦ `mv` renames, so `a.txt` is gone."],
    ["두 파일의 내용이 합쳐진 b.txt ¦ b.txt with both contents joined", "`mv`는 내용을 합치지 않습니다. 이어 붙이려면 `cat a.txt >> b.txt`를 씁니다. ¦ `mv` does not join. `cat a.txt >> b.txt` would append."],
    ["원래의 b.txt와 b.txt.bak ¦ The old b.txt and b.txt.bak", "백업은 자동으로 만들지 않습니다. ¦ No backup is made by default."]
  ],
  [
    "mkdir and touch", "",
    "`data` 디렉터리가 아직 없습니다. `data/2026/01`을 한 번에 만드는 명령은 무엇입니까? ¦ The `data` directory does not exist yet. Which command creates `data/2026/01` in one go?",
    "mkdir -p data/2026/01",
    "`-p`는 중간에 없는 상위 디렉터리까지 함께 만듭니다. ¦ `-p` also creates the missing parent directories.",
    ["mkdir data/2026/01", "상위 디렉터리가 없으면 오류가 납니다. ¦ This fails because the parents do not exist."],
    ["touch data/2026/01", "`touch`는 파일을 만드는 명령이며 상위 디렉터리를 만들지 않습니다. ¦ `touch` makes files and does not create parents."],
    ["cd data/2026/01", "`cd`는 이미 있는 디렉터리로 이동합니다. ¦ `cd` moves into a directory that already exists."]
  ],
  [
    "globbing", "$ ls\na.log  b.log  notes.txt\n$ rm *.log",
    "`rm`이 실제로 전달받는 인수는 무엇입니까? ¦ Which arguments does `rm` actually receive?",
    "a.log b.log",
    "명령을 실행하기 전에 셸이 `*.log`를 맞는 파일 이름으로 바꿉니다. ¦ The shell replaces `*.log` with matching names before `rm` starts.",
    ["*.log", "별표를 해석하는 것은 `rm`이 아니라 셸입니다. ¦ The shell expands the star, not `rm`."],
    ["a.log b.log notes.txt", "`notes.txt`는 `.log`로 끝나지 않습니다. ¦ `notes.txt` does not end in `.log`."],
    [".log", "별표는 '아무 글자나'라는 뜻이며 지워지지 않습니다. ¦ The star stands for any characters. It is not simply removed."]
  ],
  [
    "quoting", "NAME=mina\necho '$NAME'",
    "이 명령은 무엇을 출력합니까? ¦ What does this print?",
    "$NAME",
    "작은따옴표 안에서는 아무것도 바뀌지 않습니다. 값을 넣으려면 큰따옴표를 씁니다. ¦ Nothing is expanded inside single quotes. Use double quotes to insert the value.",
    ["mina", "큰따옴표(`\"$NAME\"`)를 썼을 때의 결과입니다. ¦ That is the result with double quotes, `\"$NAME\"`."],
    ["'$NAME'", "따옴표는 셸이 처리하고 출력하지 않습니다. ¦ The shell uses up the quotes. They are not printed."],
    ["빈 줄 ¦ An empty line", "변수를 찾지 않고 글자 그대로 출력합니다. ¦ No variable is looked up. The text is printed as is."]
  ],
  [
    "redirection", "echo one > log.txt\necho two > log.txt",
    "실행한 뒤 `log.txt`의 내용은 무엇입니까? ¦ What is in `log.txt` afterwards?",
    "two",
    "`>`는 파일을 비운 뒤에 씁니다. 뒤에 덧붙이려면 `>>`를 씁니다. ¦ `>` empties the file before writing. `>>` appends.",
    ["one two", "두 단어가 한 줄에 이어지지 않습니다. ¦ The words are not joined on one line."],
    ["one", "두 번째 명령이 파일을 새로 씁니다. ¦ The second command rewrites the file."],
    ["one과 two가 각각 한 줄 ¦ one and two on separate lines", "두 번째 줄에서 `>>`를 썼다면 맞습니다. ¦ That would need `>>` in the second command."]
  ],
  [
    "pipes", "ls | wc -l",
    "이 명령에서 `|`가 하는 일은 무엇입니까? ¦ What does `|` do here?",
    "ls의 출력을 wc의 입력으로 보낸다 ¦ Sends the output of ls to wc as input",
    "`ls`가 출력한 줄을 `wc -l`이 세므로 항목의 개수가 나옵니다. ¦ `wc -l` counts the lines that `ls` prints, so you get the number of entries.",
    ["ls가 실패하면 wc를 실행한다 ¦ Runs wc if ls fails", "앞이 실패했을 때 실행하는 기호는 `||`입니다. ¦ Running on failure is `||`."],
    ["결과를 wc라는 파일에 저장한다 ¦ Saves the result in a file named wc", "파일로 저장하는 기호는 `>`입니다. ¦ Saving to a file is `>`."],
    ["두 명령을 따로 실행한다 ¦ Runs the two separately", "연결하지 않고 차례로 실행하려면 `;`을 씁니다. ¦ `;` runs commands one after another without connecting them."]
  ],
  [
    "grep", "",
    "`app.log`에서 대소문자를 구분하지 않고 `error`가 있는 줄을 찾는 명령은 무엇입니까? ¦ Which command finds lines of `app.log` that contain `error`, ignoring case?",
    "grep -i error app.log",
    "`-i`(ignore case)를 쓰면 `Error`와 `ERROR`도 찾습니다. ¦ With `-i` (ignore case), `Error` and `ERROR` match too.",
    ["grep -v error app.log", "`-v`는 반대로 `error`가 없는 줄을 보여 줍니다. ¦ `-v` does the opposite: lines without `error`."],
    ["grep -c error app.log", "`-c`는 줄의 내용이 아니라 개수를 보여 줍니다. ¦ `-c` prints a count instead of the lines."],
    ["grep app.log error", "순서가 바뀌어 `error`라는 파일에서 `app.log`를 찾습니다. ¦ The order is swapped: this searches a file named `error`."]
  ],
  [
    "find", "",
    "현재 위치 아래의 모든 폴더에서 `.conf`로 끝나는 파일을 찾는 명령은 무엇입니까? ¦ Which command finds files ending in `.conf` in all folders below the current one?",
    "find . -name '*.conf'",
    "`find`는 하위 폴더까지 내려가며 찾습니다. 따옴표는 셸이 별표를 먼저 바꾸지 않게 합니다. ¦ `find` walks through subfolders. The quotes keep the shell from expanding the star first.",
    ["grep '*.conf' .", "`grep`은 파일의 이름이 아니라 내용을 찾습니다. ¦ `grep` searches file contents, not names."],
    ["ls *.conf", "현재 폴더만 확인하고 하위 폴더는 보지 않습니다. ¦ This looks only in the current folder."],
    ["cd *.conf", "`cd`는 폴더로 이동하는 명령입니다. ¦ `cd` changes the directory."]
  ],
  [
    "man pages", "",
    "`ls`의 모든 옵션이 적힌 설명서를 여는 명령은 무엇입니까? ¦ Which command opens the manual with every option of `ls`?",
    "man ls",
    "`man`은 설치된 매뉴얼 페이지를 엽니다. `/`로 검색하고 `q`로 닫습니다. ¦ `man` opens the installed manual page. Search with `/` and close with `q`.",
    ["ls man", "`man`이라는 이름의 파일이나 폴더를 보여 달라는 뜻입니다. ¦ That asks for a file or folder named `man`."],
    ["cat ls", "현재 폴더에서 `ls`라는 파일을 찾아 출력합니다. ¦ That prints a file named `ls` from the current folder."],
    ["which ls", "`which`는 명령의 실행 파일이 어디에 있는지 알려 줍니다. ¦ `which` tells you where the program is stored."]
  ],
  [
    "permissions basics", "-rw-r--r-- 1 mina dev 120 app.conf",
    "그룹 `dev`에 속한 다른 사용자가 이 파일에 할 수 있는 일은 무엇입니까? ¦ What can another user in the group `dev` do with this file?",
    "읽기만 할 수 있다 ¦ Only read it",
    "권한은 소유자(`rw-`), 그룹(`r--`), 그 밖(`r--`)의 순서입니다. 그룹에는 `r`만 있습니다. ¦ Permissions go owner (`rw-`), group (`r--`), others (`r--`). The group only has `r`.",
    ["읽고 쓸 수 있다 ¦ Read and write it", "`rw-`는 소유자인 `mina`에게만 해당합니다. ¦ `rw-` applies only to the owner, `mina`."],
    ["실행할 수 있다 ¦ Run it", "실행 권한인 `x`가 어디에도 없습니다. ¦ There is no `x`, the execute permission, anywhere."],
    ["아무것도 할 수 없다 ¦ Nothing", "그룹 권한에 `r`이 있으므로 읽을 수 있습니다. ¦ The group part has `r`, so reading works."]
  ],
  [
    "sudo", "$ apt update\nPermission denied",
    "관리자 권한이 있는 계정에서 이 명령 하나만 관리자로 실행하려면 어떻게 합니까? ¦ Your account may use admin rights. How do you run just this one command as administrator?",
    "sudo apt update",
    "`sudo`는 뒤에 적은 명령 하나만 관리자 권한으로 실행합니다. ¦ `sudo` runs only the command after it with administrator rights.",
    ["chmod 777 apt", "모든 사용자에게 권한을 여는 위험한 방법이며, 관리자 권한을 주지도 않습니다. ¦ That opens permissions to everyone and still does not make you administrator."],
    ["root apt update", "`root`는 명령이 아니라 계정의 이름입니다. ¦ `root` is an account, not a command."],
    ["apt update --force", "옵션을 붙여도 내 계정의 권한은 바뀌지 않습니다. ¦ An option cannot change what your account may do."]
  ],
  [
    "exit status", "$ grep error app.log\n$ echo $?\n1",
    "이 결과가 뜻하는 것은 무엇입니까? ¦ What does this result mean?",
    "일치하는 줄을 찾지 못했다 ¦ No matching line was found",
    "`$?`는 직전 명령의 종료 코드입니다. `grep`은 찾으면 0, 못 찾으면 1, 오류가 나면 2를 돌려줍니다. ¦ `$?` is the last exit code. `grep` returns 0 for a match, 1 for none, and 2 for an error.",
    ["일치하는 줄이 1개 있다 ¦ One matching line was found", "1은 개수가 아니라 종료 코드입니다. 찾은 줄이 있으면 화면에 나옵니다. ¦ The 1 is an exit code, not a count. A match would have been printed."],
    ["app.log 파일이 없다 ¦ app.log does not exist", "파일이 없으면 오류 메시지가 나오고 종료 코드는 2입니다. ¦ A missing file prints a message and returns 2."],
    ["명령이 성공했다 ¦ The command succeeded", "셸에서 성공은 0입니다. ¦ In the shell, success is 0."]
  ]
];
