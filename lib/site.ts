import { learningDomains } from "@/data/dojoDomain";

const subjectList = learningDomains.map((domain) => domain.subject.name).join(", ");

export const siteTitle = `MasteryDojo - 기술 도메인 ${learningDomains.length}종 학습 도장`;
export const siteDescription = `KanaDojo에서 영감을 받은 ${subjectList} 훈련 도장. 짧은 드릴과 타이핑 연습으로 초급부터 숙련까지.`;
