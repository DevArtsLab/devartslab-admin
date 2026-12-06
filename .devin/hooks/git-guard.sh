#!/usr/bin/env bash
# PreToolUse guard: hard-blocks destructive git/filesystem commands that
# lab policy never allows an agent to run silently, even when approved.
# Ordinary git mutations are handled by permissions.ask entries (the user
# gets an approval prompt) and are not blocked here.
set -euo pipefail

payload=$(cat)
cmd=$(printf '%s' "$payload" | jq -r '.tool_input.command // empty')
[ -z "$cmd" ] && exit 0

block() {
  jq -n --arg reason "$1" '{decision: "block", reason: $reason}'
  exit 0
}

case "$cmd" in
  *"rm -rf"*|*"rm -fr"*)
    block "Destructive delete blocked by lab policy: run rm -rf yourself or scope it to a single explicit path after user confirmation." ;;
esac

case "$cmd" in
  *"push --force"*|*"push -f "*|*"push -f"*|*"--force-with-lease"*|*"push --delete"*)
    block "Force/destructive push blocked by lab policy: history rewriting requires the user to run it directly." ;;
  *"reset --hard"*|*"clean -f"*|*"clean -fd"*|*"clean -df"*)
    block "Working-tree destruction blocked by lab policy: reset --hard/clean discards uncommitted work; the user must run it." ;;
  *"checkout -- "*|*"checkout ."*|*"restore "*)
    block "Checkout/restore of tracked files blocked by lab policy: it discards local changes; the user must run it." ;;
  *"branch -D"*|*"branch -d --force"*)
    block "Branch deletion blocked by lab policy." ;;
  *"stash drop"*|*"stash clear"*)
    block "Stash destruction blocked by lab policy." ;;
  *"--no-verify"*|*"git config "*)
    block "Hook bypass and git config changes blocked by lab policy." ;;
esac

exit 0
