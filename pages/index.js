import Head from "next/head";
import { useEffect, useRef } from "react";

const TESTFLIGHT_URL = "https://testflight.apple.com/join/YOUR_CODE_HERE";

const roles = [
  { emoji: "🎬", name: "Director", color: "#E8317A", bg: "#FFF0F5", desc: "You see the meme. Guide your performer using only words — no pointing, no acting." },
  { emoji: "🕺", name: "Performer", color: "#7B4FD4", bg: "#F5F0FF", desc: "You can't see the meme. Strike the perfect pose based on the Director's clues." },
  { emoji: "👀", name: "Audience", color: "#00BCD4", bg: "#F0FBFD", desc: "Watch the chaos unfold. Rate how close the recreation is to the original meme." },
];

const steps = [
  { n: "01", text: "Host creates a room and shares the code or invite link" },
  { n: "02", text: "Everyone joins on their phone — no account needed" },
  { n: "03", text: "Roles are assigned: Director, Performer, and Audience" },
  { n: "04", text: "Director sees a meme and guides the Performer's pose in words only" },
  { n: "05", text: "Director snaps the photo — AI scores the recreation out of 100" },
  { n: "06", text: "Laugh, repeat, crown the ultimate meme machine" },
];

export default function Home() {
  const tickerRef = useRef(null);
  useEffect(() => {
    const el = tickerRef.current;
    if (el) el.innerHTML += el.innerHTML;
  }, []);

  return (
    <>
      <Head>
        <title>Meme Me — The Meme Pose Party Game</title>
        <meta name="description" content="Recreate iconic meme poses with your friends. Scored by AI. Chaos guaranteed." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F5A623" />
      </Head>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Sans:wght@400;600&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{--amber:#F5A623;--pink:#E8317A;--purple:#7B4FD4;--cyan:#00BCD4;--green:#4CAF50;--ink:#1A1A1A;--bg:#FFFEF7;--surface:#FFF9E6;--b:3px solid #1A1A1A;--sh:6px 6px 0 #1A1A1A}
        html{scroll-behavior:smooth}
        body{background:var(--bg);color:var(--ink);font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased}
        h1,h2,h3{font-family:'Archivo Black',sans-serif;line-height:1.05}
        nav{display:flex;align-items:center;justify-content:space-between;padding:20px 48px;border-bottom:var(--b);position:sticky;top:0;background:var(--bg);z-index:100}
        .logo{font-family:'Archivo Black',sans-serif;font-size:22px;color:var(--ink);text-decoration:none}
        .logo em{color:var(--amber);font-style:normal}
        .nbtn{display:inline-block;background:var(--amber);color:var(--ink);font-family:'Archivo Black',sans-serif;font-size:14px;padding:10px 22px;border:var(--b);border-radius:8px;text-decoration:none;box-shadow:3px 3px 0 var(--ink);transition:transform .1s,box-shadow .1s}
        .nbtn:hover{transform:translate(-2px,-2px);box-shadow:5px 5px 0 var(--ink)}
        .tw{overflow:hidden;background:var(--ink);border-top:var(--b);border-bottom:var(--b);padding:12px 0;white-space:nowrap}
        .tinner{display:inline-block;animation:scroll 22s linear infinite}
        .ti{display:inline-block;font-family:'Archivo Black',sans-serif;font-size:14px;color:white;padding:0 28px}
        .ti.a{color:var(--amber)}
        @keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        .hero{display:grid;grid-template-columns:1fr 1fr;min-height:88vh;border-bottom:var(--b)}
        .hl{padding:80px 56px;display:flex;flex-direction:column;justify-content:center;border-right:var(--b)}
        .tag{display:inline-block;background:var(--pink);color:white;font-family:'Archivo Black',sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;padding:6px 14px;border:var(--b);border-radius:4px;margin-bottom:28px;width:fit-content}
        .ht{font-size:clamp(58px,8vw,106px);margin-bottom:26px}
        .la{color:var(--amber);display:block}
        .lo{-webkit-text-stroke:3px var(--ink);color:transparent;display:block}
        .hs{font-size:18px;line-height:1.55;color:#444;max-width:390px;margin-bottom:40px}
        .hs strong{color:var(--ink)}
        .hbtns{display:flex;gap:14px;flex-wrap:wrap}
        .bp{display:inline-block;background:var(--amber);color:var(--ink);font-family:'Archivo Black',sans-serif;font-size:17px;padding:14px 28px;border:var(--b);border-radius:12px;text-decoration:none;box-shadow:var(--sh);transition:transform .1s,box-shadow .1s}
        .bp:hover{transform:translate(-3px,-3px);box-shadow:9px 9px 0 var(--ink)}
        .bs{display:inline-block;background:white;color:var(--ink);font-family:'Archivo Black',sans-serif;font-size:17px;padding:14px 28px;border:var(--b);border-radius:12px;text-decoration:none;box-shadow:var(--sh);transition:transform .1s,box-shadow .1s}
        .bs:hover{transform:translate(-3px,-3px);box-shadow:9px 9px 0 var(--ink)}
        .hr{background:var(--surface);display:flex;align-items:center;justify-content:center;padding:60px;position:relative;overflow:hidden}
        .blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:.18;pointer-events:none}
        .b1{width:300px;height:300px;background:var(--amber);top:-80px;right:-80px}
        .b2{width:200px;height:200px;background:var(--cyan);bottom:-40px;left:-40px}
        .cs{position:relative;width:270px;height:330px}
        .mc{position:absolute;width:225px;height:280px;background:white;border:var(--b);border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:76px}
        .mc:nth-child(1){transform:rotate(-8deg) translate(-12px,14px);box-shadow:5px 5px 0 var(--pink);z-index:1}
        .mc:nth-child(2){transform:rotate(5deg) translate(18px,-8px);box-shadow:5px 5px 0 var(--purple);z-index:2}
        .mc:nth-child(3){transform:rotate(-2deg);box-shadow:var(--sh);z-index:3;animation:fl 3s ease-in-out infinite}
        @keyframes fl{0%,100%{transform:rotate(-2deg) translateY(0)}50%{transform:rotate(-2deg) translateY(-13px)}}
        .sc{position:absolute;bottom:16px;right:-6px;background:var(--green);color:white;font-family:'Archivo Black',sans-serif;font-size:18px;padding:8px 15px;border:var(--b);border-radius:10px;box-shadow:var(--sh);z-index:10;animation:pi .4s .9s cubic-bezier(.34,1.56,.64,1) both}
        @keyframes pi{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:scale(1)}}
        .roles{padding:80px 56px;border-bottom:var(--b)}
        .sl{font-family:'Archivo Black',sans-serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#999;margin-bottom:14px}
        .st{font-size:clamp(32px,5vw,56px);margin-bottom:42px}
        .rg{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
        .rc{border:var(--b);border-radius:18px;padding:32px 24px;transition:transform .15s}
        .rc:hover{transform:translate(-4px,-4px)}
        .re{font-size:44px;display:block;margin-bottom:12px}
        .rn{font-family:'Archivo Black',sans-serif;font-size:21px;margin-bottom:10px}
        .rd{font-size:15px;line-height:1.65;color:#555}
        .how{padding:80px 56px;background:var(--ink);border-bottom:var(--b)}
        .how .sl{color:#555}
        .how .st{color:white}
        .sg{display:grid;grid-template-columns:repeat(2,1fr);gap:2px;background:#2a2a2a;border:2px solid #2a2a2a;border-radius:14px;overflow:hidden}
        .sp{background:var(--ink);padding:28px;display:flex;gap:16px;align-items:flex-start}
        .sn{font-family:'Archivo Black',sans-serif;font-size:12px;color:var(--amber);letter-spacing:1px;flex-shrink:0;margin-top:2px}
        .sx{font-size:16px;line-height:1.55;color:#ddd}
        .cta{padding:96px 56px;text-align:center;background:var(--amber);position:relative;overflow:hidden;border-bottom:var(--b)}
        .cta::before{content:'🎭';position:absolute;font-size:260px;opacity:.07;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-12deg);pointer-events:none;line-height:1}
        .ct{font-size:clamp(36px,6vw,72px);margin-bottom:18px;position:relative}
        .cs2{font-size:18px;margin-bottom:40px;color:rgba(26,26,26,.65);position:relative}
        .cb{display:inline-block;background:var(--ink);color:white;font-family:'Archivo Black',sans-serif;font-size:20px;padding:17px 42px;border:3px solid var(--ink);border-radius:14px;text-decoration:none;box-shadow:7px 7px 0 rgba(0,0,0,.2);transition:transform .1s,box-shadow .1s;position:relative}
        .cb:hover{transform:translate(-3px,-3px);box-shadow:10px 10px 0 rgba(0,0,0,.2)}
        footer{padding:26px 48px;display:flex;align-items:center;justify-content:space-between}
        .fl{font-family:'Archivo Black',sans-serif;font-size:17px}
        .fl em{color:var(--amber);font-style:normal}
        .fn{font-size:13px;color:#999}
        @media(max-width:768px){
          nav{padding:16px 20px}.hero{grid-template-columns:1fr}.hl{padding:44px 20px}.hr{display:none}
          .roles{padding:44px 20px}.rg{grid-template-columns:1fr}.how{padding:44px 20px}
          .sg{grid-template-columns:1fr}.cta{padding:60px 20px}
          footer{padding:20px;flex-direction:column;gap:8px;text-align:center}
        }
      `}</style>

      <nav>
        <a href="/" className="logo">Meme<em>Me</em></a>
        <a href={TESTFLIGHT_URL} className="nbtn">📲 Get on TestFlight</a>
      </nav>

      <div className="tw">
        <div className="tinner" ref={tickerRef}>
          {["🎭 MEME ME","STRIKE THE POSE","🎬 DIRECTOR","🕺 PERFORMER","👀 AUDIENCE","AI SCORING","🎭 PARTY GAME","TESTFLIGHT NOW","🏆 WHO WINS","RECREATE MEMES","CHAOS GUARANTEED"].map((t,i)=>(
            <span key={i} className={`ti${i%2===1?" a":""}`}>{t}</span>
          ))}
        </div>
      </div>

      <section className="hero">
        <div className="hl">
          <span className="tag">🎭 Now on TestFlight</span>
          <h1 className="ht">
            <span className="la">Strike</span>
            <span>the</span>
            <span className="lo">Pose.</span>
          </h1>
          <p className="hs">Recreate iconic meme poses with your friends. <strong>AI judges how accurate you are.</strong> Chaos, laughter, and questionable body positions guaranteed.</p>
          <div className="hbtns">
            <a href={TESTFLIGHT_URL} className="bp">📲 Get on TestFlight</a>
            <a href="#how" className="bs">How it works →</a>
          </div>
        </div>
        <div className="hr">
          <div className="blob b1"/><div className="blob b2"/>
          <div className="cs">
            <div className="mc">🙆</div>
            <div className="mc">🤌</div>
            <div className="mc">🧍</div>
            <div className="sc">94 / 100 🔥</div>
          </div>
        </div>
      </section>

      <section className="roles">
        <p className="sl">The three roles</p>
        <h2 className="st">Everyone plays differently</h2>
        <div className="rg">
          {roles.map(r=>(
            <div key={r.name} className="rc" style={{background:r.bg,boxShadow:`6px 6px 0 ${r.color}`}}>
              <span className="re">{r.emoji}</span>
              <h3 className="rn" style={{color:r.color}}>{r.name}</h3>
              <p className="rd">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="how" id="how">
        <p className="sl">How to play</p>
        <h2 className="st">Six steps to chaos</h2>
        <div className="sg">
          {steps.map(s=>(
            <div key={s.n} className="sp">
              <span className="sn">{s.n}</span>
              <p className="sx">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2 className="ct">Ready to embarrass yourself?</h2>
        <p className="cs2">Grab your friends. Download on TestFlight. Strike a pose.</p>
        <a href={TESTFLIGHT_URL} className="cb">📲 Download on TestFlight</a>
      </section>

      <footer>
        <span className="fl">Meme<em>Me</em></span>
        <span className="fn">Currently in TestFlight beta · iOS only</span>
      </footer>
    </>
  );
}
