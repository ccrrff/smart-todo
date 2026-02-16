# Project Guidelines

## ODSI Policy (필수)

모든 작업에 항상 **ODSI(Opus Design/Strategy/Instructions, Sonnet Implementation)** 방식을 적용한다.

- **Opus**: 설계, 전략, 지시, 아키텍처 결정, 코드 리뷰, 방향 설정
- **Sonnet**: 코드 작성, 구현, 파일 수정 등 실제 코딩 작업

에이전트팀 없이 단독 작업 시에도 서브에이전트(Task tool)를 Sonnet 모델로 스폰하여 코드 구현을 위임하고, Opus는 설계와 지시만 담당한다.

## Agent Team Policy

에이전트팀 구성 시에는 추가로 **debug 에이전트**(빌드 검증, 타입 체크, 에러 수정)를 반드시 포함한다.
