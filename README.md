# dokokichi-site

corporate.dokokichi.com の静的サイト（GitHub Pages）。デザインは旧ポートフォリオ（dokokichi_portfolio）を Tailwind CSS で再現したもの。

- `build-pages.mjs` … index / about / contact の HTML を生成
- `npm run build` … `styles.css` を生成（Tailwind）
- 更新手順: `node build-pages.mjs && npm run build` → `index.html` `about.html` `contact.html` `styles.css` をコミットして main に push
