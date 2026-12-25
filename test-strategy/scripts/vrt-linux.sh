#!/bin/sh
# Linux のコンテナの中で、見た目の差分テストを実行する。
# 使い方(このフォルダで):
#   sh scripts/vrt-linux.sh                    # 比べる
#   sh scripts/vrt-linux.sh --update-snapshots # Linux の基準の画像を撮り直す
# 手元の node_modules は使えない(OS が違うと中のバイナリが違う)ので、
# コンテナの中にコピーしてから npm ci する。イメージの版は @playwright/test とそろえる
set -eu
docker run --rm --ipc=host \
  -e STORYBOOK_DISABLE_TELEMETRY=1 \
  -v "$PWD:/src" \
  mcr.microsoft.com/playwright:v1.66.1-noble \
  sh -c '
    mkdir /work &&
    tar -C /src --exclude=node_modules --exclude=.next --exclude=storybook-static --exclude=test-results -cf - . | tar -C /work -xf - &&
    cd /work &&
    npm ci --no-audit --no-fund --loglevel=error &&
    npm run build-storybook &&
    npm run vrt:test -- "$@"
    status=$?
    # 基準の画像と、失敗したときの差分の画像を手元に書き戻す
    cp -r vrt /src/
    if [ -d test-results ]; then cp -r test-results /src/; fi
    exit $status
  ' sh "$@"
