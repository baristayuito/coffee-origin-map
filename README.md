# 産地観測図（コーヒー哲学研究所）
世界のコーヒー産地の、収穫までの進み具合と旬が分かる地図。https://baristayuito.github.io/coffee-origin-map/

- `data/countries.js`：国ごとの時期・話題・出典・現地の言葉
- `data/calc.js`：進み具合の計算（推定）
- `data/imports.json`：財務省貿易統計（0901.11-000）を加工した月別の割合
- `data/weather.json`：NASA POWER と MET Norway（CC BY 4.0）。毎朝自動で更新
- `map.js`：観測画面の地図、`draw.js`：観測盤と植物の図、`app.js`：画面
- 地図：Natural Earth（world-atlas）、国旗：flag-icons（MIT）、描画：D3・topojson-client（ISC）、書体：Google Fonts（OFL）
- `scripts/post_job.js`と`.github/workflows/post.yml`：毎日の投稿。火曜23:59に7日分を作り、毎朝送る。置き場は`posts`ブランチ。鍵はGitHubのSecretsだけに置く
