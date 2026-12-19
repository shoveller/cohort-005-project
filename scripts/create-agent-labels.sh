#!/usr/bin/env bash
# Create the labels the factory workflows in .github/workflows/ use.
# No workflow can create the label that starts it, so run this once per repo.
#
#   bash scripts/create-agent-labels.sh
#
# Needs: gh (logged in). It targets the repo of the current directory; set
# GH_REPO=owner/name to target another. --force updates a label that already
# exists, so running it again is safe.
set -euo pipefail

command -v gh >/dev/null || { echo "error: install the GitHub CLI: https://cli.github.com" >&2; exit 1; }

gh label create "agent:implement" --color 1D76DB --description "이 이슈를 구현 에이전트에게 넘긴다" --force
gh label create "agent:review" --color 0052CC --description "리뷰 워크플로에 이 PR을 읽게 한다" --force
gh label create "agent:explore" --color 7057FF --description "팩토리가 이 티켓을 탐색한다" --force
gh label create "agent:implement-spec" --color 3E4B9E --description "이 spec을 implement-spec 큐로 처리한다" --force
gh label create "agent:in-progress" --color FBCA04 --description "에이전트가 지금 작업 중이다" --force
gh label create "agent:queued" --color FEF2C0 --description "implement-spec 체인을 기다리는 중이다" --force
gh label create "agent:blocked" --color B60205 --description "에이전트 실행이 여기서 실패했다. 재시도 방법은 댓글에 있다" --force
gh label create "needs-a-human" --color FF69B4 --description "팩토리가 여기서 멈췄다" --force
