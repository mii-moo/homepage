#!/bin/bash
# 最新コミットのハッシュを OpenTimestamps で刻印するスクリプト
#
# 使い方（Git リポジトリの中で実行）:
#   bash stamp.sh          最新コミットのハッシュを刻印する
#   bash stamp.sh upgrade  数時間〜1日後に実行。証明を完成させる
set -euo pipefail

# リポジトリのルートに移動
cd "$(git rev-parse --show-toplevel)"

# ots コマンドが入っているか確認
if ! command -v ots >/dev/null 2>&1; then
  echo "ots コマンドが見つかりません。先に次を実行してください:"
  echo "  brew install pipx && pipx install opentimestamps-client"
  exit 1
fi

# upgrade モード: timestamps フォルダ内の .ots を順に完成させる
if [ "${1:-}" = "upgrade" ]; then
  for f in timestamps/*.ots; do
    [ -e "$f" ] || { echo "timestamps フォルダに .ots ファイルがありません。"; exit 0; }
    echo "== $f"
    ots upgrade "$f" || echo "（まだ確認待ちの可能性があります。時間をおいて再実行してください）"
  done
  exit 0
fi

# コミットが1つもない場合は終了
if ! git rev-parse HEAD >/dev/null 2>&1; then
  echo "コミットがありません。先に最初のコミットを作ってください。"
  exit 1
fi

# 未コミットの変更があれば知らせる（刻印されるのは最新のコミットまで）
if [ -n "$(git status --porcelain)" ]; then
  echo "注意: コミットされていない変更があります。刻印されるのは最新のコミットまでです。"
fi

mkdir -p timestamps
name="timestamps/$(date +%F)-$(git rev-parse --short HEAD)"

if [ -e "$name.txt.ots" ]; then
  echo "このコミットはすでに刻印済みです: $name.txt.ots"
  exit 0
fi

git rev-parse HEAD > "$name.txt"
ots stamp "$name.txt"

echo
echo "刻印を依頼しました: $name.txt.ots"
echo "数時間〜1日後に 'bash stamp.sh upgrade' を実行して、証明を完成させてください。"
echo "その後、timestamps フォルダを VS Code のソース管理からコミットしてください。"
