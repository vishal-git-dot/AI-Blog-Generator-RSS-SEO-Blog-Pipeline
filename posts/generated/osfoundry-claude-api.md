---
title: "osFoundry에서 Claude 쓸 때 구독과 API 키, 요금은 어떻게 다를까"
slug: "osfoundry-claude-api"
author: "BBT"
source: "devto_ai"
published: "Sun, 27 Dec 2026 04:55:13 +0000"
description: "Max를 쓰는데 API 청구서가 또 날아왔다는 얘기를 자주 본다. Claude 구독과 API 키는 같은 모델을 쓰지만 지갑이 다르다. 한쪽에 돈을 내도 다른 쪽이 깎이지 않는다. 그래서 어떤 상황에 어느 쪽이 맞는지 정리했다. 이렇게 쓴다면 맞는 쪽 한 달 비용 브라우저에서 묻고,..."
keywords: "claude, api, max, anthropic, haiku, code, console, pro"
generated: "2026-12-27T05:07:53.655158"
---

# osFoundry에서 Claude 쓸 때 구독과 API 키, 요금은 어떻게 다를까

## Overview

Max를 쓰는데 API 청구서가 또 날아왔다는 얘기를 자주 본다. Claude 구독과 API 키는 같은 모델을 쓰지만 지갑이 다르다. 한쪽에 돈을 내도 다른 쪽이 깎이지 않는다. 그래서 어떤 상황에 어느 쪽이 맞는지 정리했다. 이렇게 쓴다면 맞는 쪽 한 달 비용 브라우저에서 묻고, 매일 Claude Code를 쓴다 구독 Pro $20 (연 결제 $200) Claude Code를 하루 종일 돌린다 구독 Max $100 Claude Code를 한 달에 몇 번만 쓴다 API 키 쓴 토큰만큼 직접 만든 스크립트나 앱에서 Claude를 부른다 API 키 쓴 토큰만큼 매일 쓰는 Claude Code와 내 앱, 둘 다 Max $100, API용 크레딧 월 $100 포함 금액은 세금 별도이고, 2026년 12월 25일에 Anthropic 요금 페이지 와 API 가격표 에서 확인했다. 구독은 금액만 정해져 있고 양은 안 알려 준다 Pro에는 5시간 한도와 주간 한도가 있다. Max는 둘 다 Pro의 5배다. $200짜리 Ultra는 주간 한도가 10배고, 인증된 계정이면 5시간 한도가 없다. 그런데 Pro로 토큰을 몇 개 쓸 수 있는지는 Anthropic이 공개하지 않는다. 나와 있는 건 배수뿐이다. "Pro면 충분하다"를 숫자로 답하는 글은 전부 추정이라고 보면 된다. 내 사용량 화면을 보는 수밖에 없다. 한도를 다 쓰면 초기화를 기다리거나, 요금제를 올리거나, usage credits를 사서 이어 쓴다. usage credits 단가는 API와 같다. API 키는 어떤 모델을 쓰느냐가 거의 전부다 100만 토큰당 가격이다. 모델 입력 캐시 읽기 출력 Opus 5.6 $4 $0.20 $20 Sonnet 5.6 $2 $0.10 $10 Haiku 5.5, 프롬프트 100k 토큰 이하 $0.10 $0.01 $0.50 Haiku 5.5, 그보다 긴 프롬프트 $0.50 $0.05 $2.50 Opus와 Haiku는 입력 단가만 40배 차이다. Anthropic은 기업 도입 기준으로 Claude Code 비용이 개발자 1명당 활동일 하루 약 $13 라고 밝혔다. 매일 쓰는 사람에게 구독이 유리한 이유다. Max에 붙는 API 크레딧으로 Claude Code는 못 쓴다 예전 비교 글에는 잘 안 나오는 부분이다. Max에는 월 $100, Ultra에는 월 $200의 API 크레딧 이 붙는다. Pro는 없다. Claude API, Managed Agents, Agent SDK, Console 플레이그라운드에 쓸 수 있다 Claude Code와 Claude 앱의 추가 사용에는 못 쓴다 자동으로 들어오지 않는다. claude.ai 설정 > 결제에서 Console 조직을 연결해야 받는다 가입하고 7일이 지나야 받을 수 있고, 연결한 조직은 내가 직접 못 바꾼다 남은 금액은 결제 주기가 끝나면 사라진다 내 앱 API 비용이 이미 월 $80이라면 "Pro + API"와 "Max"가 똑같이 $100이다. Claude Code 한도 5배는 덤으로 따라온다. osFoundry에서는 지갑 두 개가 탭 두 개로 나뉜다 osFoundry 는 여러 AI 모델을 한곳에서 쓰는 데스크톱 앱이다. 헤더의 열쇠 아이콘을 누르면 구독 쪽과 API 키 쪽이 따로 있다. 구독 쪽은 External AI 탭이다. 컴퓨터에 깔린 Claude Code를 찾아서 이미 로그인된 상태 그대로 돌린다. 키를 붙여 넣을 곳이 없다. 예시: External AI 탭의 Claude Code. 구독으로 로그인돼 있고, 환경 변수에 API 키가 있다고 알려 준다 여기서 돌린 것도 터미널이나 채팅과 같은 한도에서 빠진다. Anthropic 도움말에도 요금제로 로그인한 경우 서드파티 앱 사용량은 지금은 구독 한도에서 차감된다 고 적혀 있다. API 쪽은 Keys 탭이다. Claude Console에서 만든 키를 등록하면 그 Console 조직으로 청구된다. Max 크레딧을 받은 조직의 키라면 크레딧부터 쓴다. 예시: Anthropic 키를 등록하기 전의 Keys 탭 어느 지갑에서 나가는지는 모델을 고를 때 보인다. cli:claude 로 시작하면 구독, Anthropic 아래에 있는 claude-haiku-5-5 같은 이름이면 API다. 예시: Worker 역할의 모델 목록. 구독으로 도는 Claude Code와 API 모델이 다른 그룹에 있다 긴 코딩 작업은 구독 Claude Code에, 제목 짓기나 요약 같은 잔일은 API의 Haiku 5.5에 맡기는 식으로 나눌 수 있다. 잔일 쪽은 단가가 낮고 주간 한도도 안 깎는다. 두 번 내기 싫으면 환경 변수부터 보자 처음 얘기로 돌아가면, 범인은 대개 ANTHROPIC_API_KEY 다. 이 변수가 잡혀 있으면 Claude Code가 구독 대신 키를 쓸 수 있다. 대화형 세션에서는 처음 한 번 묻고 답을 기억한다. claude -p 는 키가 있으면 묻지 않고 무조건 키를 쓴다 . $ unset ANTHROPIC_API_KEY $ claude > /status /status 에 지금 어떤 로그인이 쓰이는지 나온다. .zshrc 나 .env 에 적어 둔 줄도 지워야 다음 터미널에서 되살아나지 않는다. osFoundry는 Claude Code를 띄우기 전에 이 변수를 빼고, 첫 번째 화면처럼 "API key in env"라고 알려 준다. 직접 연 터미널에는 해당이 없으니 그쪽은 따로 고쳐야 한다. 브라우저와 Claude Code만 쓴다면 API 키는 안 만들어도 된다. 내가 없을 때 Claude를 부르는 뭔가를 만들었거나, 키만 받는 도구를 쓰고 싶어졌을 때 만들면 된다. 등록하는 곳은 osFoundry 키 관리 페이지 에 나와 있다.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/bbt-ko/osfoundryeseo-claude-sseul-ddae-gudoggwa-api-ki-yogeumeun-eoddeohge-dareulgga-1hlj

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
