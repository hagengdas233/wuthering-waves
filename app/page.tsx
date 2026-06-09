import type { CSSProperties } from "react";
import TideCanvas from "../components/TideCanvas";

type CustomStyle = CSSProperties & Record<`--${string}`, string>;

const cssImageVar = (name: string) => `var(${name})`;

const cardImageStyle = (imageVar: string, position: string): CustomStyle => ({
  "--card-img": cssImageVar(imageVar),
  "--card-pos": position,
});

const portraitStyle = (imageVar: string, position: string, tone: string): CustomStyle => ({
  "--portrait-img": cssImageVar(imageVar),
  "--portrait-pos": position,
  "--tone": tone,
});

const shotStyle = (imageVar: string, position: string): CustomStyle => ({
  "--shot-img": cssImageVar(imageVar),
  "--shot-pos": position,
});

export default function Home() {
  return (
    <>
      <div className="noise" aria-hidden="true" />

      <nav className="nav">
        <a className="brand" href="#top" aria-label="返回顶部">
          <span className="mark" aria-hidden="true" />
          <span>鸣潮资料页</span>
        </a>
        <div className="nav-links" aria-label="页面导航">
          <a href="#systems">玩法</a>
          <a href="#world">索拉里斯</a>
          <a href="#resonators">共鸣者</a>
          <a href="#gallery">印象</a>
        </div>
      </nav>

      <main id="top">
        <header className="hero">
          <TideCanvas />
          <div className="hero-inner">
            <div>
              <span className="eyebrow">Open World Action RPG</span>
              <h1>鸣潮</h1>
              <p className="subtitle">
                在灾变后的索拉里斯-3，漂泊者从沉睡中醒来，沿着失落的频率、残响与战斗的节拍，重新拼合世界的真相。
              </p>
              <div className="actions">
                <a className="btn primary" href="#systems">
                  进入共鸣
                </a>
                <a className="btn" href="#world">
                  查看世界
                </a>
              </div>
            </div>

            <aside className="signal-card" aria-label="游戏信息">
              <div className="character" aria-hidden="true">
                <span className="echo" />
                <span className="blade" />
                <span className="coat" />
                <span className="body" />
                <span className="head" />
              </div>
              <div className="stats">
                <div className="stat">
                  <strong>探索</strong>
                  <span>立体开放世界</span>
                </div>
                <div className="stat">
                  <strong>战斗</strong>
                  <span>闪避与协奏</span>
                </div>
                <div className="stat">
                  <strong>声骸</strong>
                  <span>吸收残响力量</span>
                </div>
              </div>
            </aside>
          </div>
        </header>

        <section id="systems">
          <div className="wrap">
            <div className="section-head">
              <h2>核心体验</h2>
              <p>
                页面以玩家视角整理《鸣潮》的几个关键词：高速动作、声骸养成、地图探索与队伍协同。
              </p>
            </div>
            <div className="grid">
              <article className="card" style={cardImageStyle("--img-battle", "50% 36%")}>
                <div className="icon">避</div>
                <h3>动作战斗</h3>
                <p>
                  闪避、弹刀、空中连段与角色切换形成紧凑节奏。战斗更强调时机判断，而不是单纯堆数值。
                </p>
              </article>
              <article className="card" style={cardImageStyle("--img-echoes", "58% 42%")}>
                <div className="icon">骸</div>
                <h3>声骸系统</h3>
                <p>
                  击败残象后可收集声骸，获得属性、套装效果与主动技能，让养成和探索互相连接。
                </p>
              </article>
              <article className="card" style={cardImageStyle("--img-cliff", "48% 44%")}>
                <div className="icon">跃</div>
                <h3>立体移动</h3>
                <p>
                  钩索、攀爬、冲刺与滑翔降低跑图负担，也让城市废墟、山脊和遗迹更适合被主动探索。
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="world">
          <div className="wrap">
            <div className="section-head">
              <h2>索拉里斯-3</h2>
              <p>
                文明被“悲鸣”重塑，幸存者在新秩序里建立城邦，也在未知频率中寻找未来。
              </p>
            </div>
            <div className="world">
              <div className="map" aria-label="抽象世界地图">
                <svg viewBox="0 0 900 560" role="img" aria-label="索拉里斯-3 抽象地貌">
                  <path
                    d="M0 358 C120 286 188 324 298 268 C411 211 522 238 630 166 C730 98 818 128 900 80 L900 560 L0 560 Z"
                    fill="rgba(84,214,255,.08)"
                  />
                  <path
                    d="M0 440 C150 382 242 426 390 360 C565 282 656 342 900 246"
                    fill="none"
                    stroke="rgba(84,214,255,.35)"
                    strokeWidth="2"
                  />
                  <path
                    d="M86 184 C170 106 270 132 310 214 C350 296 468 262 520 338 C572 414 690 366 760 430"
                    fill="none"
                    stroke="rgba(242,199,110,.28)"
                    strokeWidth="2"
                  />
                  <circle cx="600" cy="146" r="92" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.08)" />
                </svg>
                <span className="pin one" title="今州" />
                <span className="pin two" title="荒石高地" />
                <span className="pin three" title="未知残象区域" />
              </div>
              <div className="timeline">
                <div className="line-item">
                  <b>悲鸣之后</b>
                  <span>灾变留下了异常频率与残象，世界的生态、技术与人类命运被推进新的轨道。</span>
                </div>
                <div className="line-item">
                  <b>漂泊者苏醒</b>
                  <span>失去记忆的主角与共鸣者同行，在一次次任务里接近自身来历。</span>
                </div>
                <div className="line-item">
                  <b>频率与秩序</b>
                  <span>人类城市守住日常，前线调查异常，研究者则试图理解声骸与频率的规律。</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="resonators">
          <div className="wrap">
            <div className="section-head">
              <h2>共鸣者印象</h2>
              <p>
                这里不复刻官方立绘，而是用网页原生图形做四种战斗气质的视觉化表达。
              </p>
            </div>
            <div className="resonators">
              <article
                className="portrait"
                style={portraitStyle("--img-rovers", "42% 42%", "linear-gradient(140deg, #123a4a, #09141b 58%, #2a1f0c)")}
              >
                <h3>迅刀型</h3>
                <p>节奏快，切入深，适合在敌人破绽出现时打出爆发。</p>
              </article>
              <article
                className="portrait"
                style={portraitStyle("--img-resonance", "62% 44%", "linear-gradient(140deg, #2e1835, #09141b 62%, #4d2525)")}
              >
                <h3>重刃型</h3>
                <p>动作厚重，压制感强，用更明确的出手换取高伤害。</p>
              </article>
              <article
                className="portrait"
                style={portraitStyle("--img-city", "48% 42%", "linear-gradient(140deg, #0d3426, #09141b 58%, #102f55)")}
              >
                <h3>导引型</h3>
                <p>兼顾辅助与输出，通过技能循环稳定队伍节奏。</p>
              </article>
              <article
                className="portrait"
                style={portraitStyle("--img-ruins", "54% 40%", "linear-gradient(140deg, #3b3214, #09141b 60%, #17383e)")}
              >
                <h3>远击型</h3>
                <p>保持距离，观察战局，把移动和蓄力转化成优势。</p>
              </article>
            </div>
          </div>
        </section>

        <section id="gallery">
          <div className="wrap">
            <div className="section-head">
              <h2>视觉印象</h2>
              <p>用抽象场景表现游戏的几个常见感受：废墟、潮汐、频谱、残响。</p>
            </div>
            <div className="gallery">
              <article className="shot large" style={shotStyle("--img-storm", "54% 42%")}>
                <span className="land" />
                <b>潮声中的废墟</b>
                <span>破碎城市与自然重新交叠，探索路线经常藏在高低差之间。</span>
              </article>
              <div>
                <article className="shot" style={shotStyle("--img-city", "50% 40%")}>
                  <span className="land" />
                  <b>频谱裂隙</b>
                  <span>异常区域像一段未调准的声音。</span>
                </article>
                <article
                  className="shot"
                  style={{
                    ...shotStyle("--img-echoes", "58% 42%"),
                    marginTop: 16,
                  }}
                >
                  <span className="land" />
                  <b>声骸残响</b>
                  <span>战斗结束后，力量仍以另一种形式回到队伍。</span>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>非官方粉丝向单页，仅用于网页展示练习。</span>
          <span>Wuthering Waves / 鸣潮 相关名称归其权利方所有。</span>
        </div>
      </footer>
    </>
  );
}
