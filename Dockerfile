# 軽量なWebサーバー Caddy を使用
FROM caddy:2-alpine

# ファイルをサーバーの公開ディレクトリにコピー
COPY . /usr/share/caddy

# Caddyの設定 (コマンド引数で簡易実行)
CMD ["caddy", "file-server", "--root", "/usr/share/caddy", "--listen", ":8080"]