import type { Language } from "@/lib/i18n";
import { learningDomains } from "@/data/dojoDomain";

const subjectList = learningDomains.map((domain) => domain.subject.name).join(", ");

export function siteTitle(lang: Language): string {
  return lang === "ko"
    ? `MasteryDojo - 짧은 문제로 익히는 기술 과목 ${learningDomains.length}개`
    : `MasteryDojo - Learn ${learningDomains.length} technical subjects in short questions`;
}

export const siteDescription = `${subjectList}: 짧은 문제를 풀고, 틀린 문제는 간격을 두고 다시 풉니다. 기초부터 숙련까지 가입 없이 연습합니다.`;
