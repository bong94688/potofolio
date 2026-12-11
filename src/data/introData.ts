export const MindData = {
 title: 'Mind', subtitle: '업무 로직과 운영 조건을 함께 보는 백엔드 개발자',
 text: '금융 시스템의 업무 규칙을 화면과 데이터 처리 로직에 반영합니다. WLF 고도화, 이벤트 대기열, 운영 도구 개발 경험을 바탕으로 요청이 처리되는 과정까지 살핍니다. 건국대학교 공학대학원 인공지능융합학과에 재학 중입니다.',
};
export const interviewData = [
 { q: '업무와 운영을 연결하는 개발', a: ['이엘온소프트에서 **AML·FATCA/CRS·WLF·책무구조도** 관련 기능을 개발하고 유지보수합니다.', '파츠몰에서는 **Redis 대기열 기반 진입 제어**, 아이페이지온에서는 운영 대상별 초기화와 계층형 데이터 관리를 구현했습니다.'] },
 { q: '서비스로 확장하는 프로젝트', a: ['**헬쑤**에서는 운동·식단·러닝 기록과 웹·Android 연동을 다룹니다.', '**위스키다모아**에서는 판매처 수집·적재와 카탈로그 조회 경로를 분리해 가격 비교 서비스를 개발합니다.'] },
 { q: 'AI 활용과 변경 검증', a: ['규칙 문서를 바탕으로 AI를 코드 분석·구현·검토에 활용합니다.', 'AI 검토 의견과 테스트 결과를 참고하되, **변경 코드·업무 규칙·예외 조건은 직접 확인**합니다. 변경 범위와 남은 이슈를 기록합니다.'] },
];
export const splitEmphasis = (text: string) => text.split('**');

export const StackData = {
  title: 'Skill & Tools',
  stack: {
    AI: ['ai'],
    FrontEnd: ['javascript', 'react', 'thymeleaf'],
    BackEnd: ['java', 'spring', 'python', 'flask', 'django'],
    Sever: ['ncp', 'aws'],
  },
};
