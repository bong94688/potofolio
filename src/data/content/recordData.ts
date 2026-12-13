import profile from '../professionalProfile.json';

export const recordData: { data?: string; title: string; role: string; infos: string[]; stacks: string[] }[] = [
  ...profile.education.map((education) => ({
    data: education.status,
    title: education.school,
    role: `@ ${education.major}`,
    infos: [],
    stacks: [] as string[],
  })),
  {
    title: '네이버클라우드·비트캠프 클라우드 교육',
    role: '@ 클라우드 교육',
    infos: ['클라우드 서버 환경 구성 및 웹 서비스 배포 실습'],
    stacks: ['ncp'],
  },
  {
    title: '원티드 프리온보딩 백엔드 인턴십',
    role: '@ 백엔드 교육',
    infos: ['대규모 트래픽 설계와 알고리즘 스터디'],
    stacks: ['java'],
  },
  {
    title: '구로청년이룸 코-취',
    role: '@ 우수 수료',
    infos: ['Java·Python 알고리즘 학습 및 기업 과제 모의 개발'],
    stacks: ['java', 'python'],
  },
];
