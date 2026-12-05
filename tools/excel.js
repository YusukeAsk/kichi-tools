// エクセル基礎：初級編・中級編…の入口のページ
// 各編の練習ページは /excel/<編>/ に単独のページとして置いている（全画面でキー操作を受け取るため）。
import { injectCss } from "./common.js";

const LEVELS = [
  {
    href: "/excel/shokyu/", name: "初級編", ready: true,
    desc: "Excel がほとんど初めての人向け。事務でよく使う操作と、超基本の関数を覚えます。",
    chapters: ["画面と入力のきほん", "失敗してもだいじょうぶ（元に戻す・保存）", "コピー・貼り付け", "一瞬で移動・選択", "表を見やすく整える", "かんたん関数", "探す・並べる・絞り込む", "印刷・PDF", "総仕上げ（交通費精算表を仕上げる）"],
    keys: [["Ctrl", "Z"], ["Ctrl", "C"], ["Ctrl", "Shift", "↓"]],
    file: { href: "/excel/shokyu/excel-renshu-shokyu.xlsx", name: "Excel練習ファイル_初級編.xlsx" }
  },
  { name: "中級編", ready: false, desc: "準備中です。" }
];

injectCss("tk-excel-style", `
.xl-lead { font-size: 14px; line-height: 1.9; }
.xl-levels { margin-top: 16px; display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px; }
.xl-level { border: 1px solid var(--line); border-radius: 8px; padding: 16px; background: var(--card); display: flex; flex-direction: column; gap: 8px; }
.xl-level.wip { opacity: .7; align-self: start; }
.xl-level h2 { font-size: 17px; display: flex; align-items: center; gap: 8px; }
.xl-level p { color: var(--sub); font-size: 13px; line-height: 1.7; }
.xl-level ol { margin: 2px 0 0 1.4em; font-size: 13px; line-height: 1.8; }
.xl-keys { display: flex; flex-wrap: wrap; gap: 6px 16px; font-size: 13px; }
.xl-kc { display: inline-block; min-width: 1.9em; padding: 0 .45em; border: 1px solid var(--line); border-bottom-width: 3px; border-radius: 5px; background: var(--card); text-align: center; font-weight: 700; font-size: 12px; }
.xl-go { margin-top: 6px; display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.xl-go a.btn { text-decoration: none; display: inline-flex; align-items: center; }
.xl-go a.dl { font-size: 12px; color: var(--accent); }
`);

const kc = (k) => `<span style="white-space:nowrap">${k.map((x) => `<span class="xl-kc">${x}</span>`).join("＋")}</span>`;

export function mount(el) {
  el.innerHTML = `
    <div class="xl-lead">
      Excel の操作を、<b>ブラウザの中の練習用 Excel で、実際に手を動かしながら</b>覚える講座です。
      やり方を読んだら、すぐ右の画面で試せます。正しくできると自動でチェックがつきます。
    </div>
    <div class="notice" style="margin-top:12px"><div>キーボードを使う練習なので、<b>パソコン（Windows）のブラウザ</b>で開いてください。練習の進み具合は、そのブラウザに記録されます。</div></div>
    <div class="xl-levels">
      ${LEVELS.map((l) => l.ready ? `
        <div class="xl-level">
          <h2>${l.name}</h2>
          <p>${l.desc}</p>
          <div class="xl-keys">${l.keys.map(kc).join("")}</div>
          <ol>${l.chapters.map((c) => `<li>${c}</li>`).join("")}</ol>
          <div class="xl-go">
            <a class="btn primary" href="${l.href}">${l.name}をはじめる</a>
            <a class="dl" href="${l.file.href}" download="${l.file.name}">本物の Excel で練習するファイル（.xlsx）</a>
          </div>
        </div>` : `
        <div class="xl-level wip">
          <h2>${l.name}<span class="status">工事中</span></h2>
          <p>${l.desc}</p>
        </div>`).join("")}
    </div>`;
}
