import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

const TESTFLIGHT_URL = "https://testflight.apple.com/join/YOUR_CODE_HERE";

export default function JoinPage() {
  const router = useRouter();
  const { roomCode } = router.query;
  const [status, setStatus] = useState("opening");

  useEffect(() => {
    if (!roomCode) return;
    window.location.href = `mememe://join/${roomCode}`;
    const t = setTimeout(() => setStatus("fallback"), 2500);
    return () => clearTimeout(t);
  }, [roomCode]);

  return (
    <>
      <Head>
        <title>Join Meme Me — Room {roomCode}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F5A623" />
      </Head>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Sans:wght@400;600&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{--amber:#F5A623;--pink:#E8317A;--purple:#7B4FD4;--cyan:#00BCD4;--green:#4CAF50;--ink:#1A1A1A;--bg:#FFFEF7;--surface:#FFF9E6;--b:3px solid #1A1A1A;--sh:6px 6px 0 #1A1A1A}
        body{background:var(--bg);font-family:'DM Sans',sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center;overflow:hidden;-webkit-font-smoothing:antialiased}
        h1,h2{font-family:'Archivo Black',sans-serif;line-height:1.05}
        .blob{position:fixed;border-radius:50%;filter:blur(80px);opacity:.16;pointer-events:none;animation:drift 7s ease-in-out infinite alternate}
        .b1{width:380px;height:380px;background:var(--amber);top:-100px;left:-100px;animation-delay:0s}
        .b2{width:280px;height:280px;background:var(--pink);bottom:-80px;right:-80px;animation-delay:-3s}
        .b3{width:220px;height:220px;background:var(--purple);top:40%;left:55%;animation-delay:-5s}
        @keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(18px,28px) scale(1.07)}}
        .card{position:relative;background:var(--surface);border:var(--b);border-radius:24px;padding:48px 36px;max-width:400px;width:calc(100vw - 40px);text-align:center;box-shadow:var(--sh);animation:pop .5s cubic-bezier(.34,1.56,.64,1) both}
        @keyframes pop{from{opacity:0;transform:scale(.82) translateY(24px)}to{opacity:1;transform:scale(1) translateY(0)}}
        .emoji{font-size:60px;display:block;margin-bottom:14px;animation:wag 1.4s ease-in-out infinite}
        @keyframes wag{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
        h1{font-size:30px;color:var(--ink);margin-bottom:10px}
        h1 em{font-style:normal;color:white;background:var(--ink);padding:2px 10px;border-radius:6px;transform:rotate(-1deg);display:inline-block}
        .sub{font-size:16px;color:#555;margin-bottom:24px;line-height:1.5}
        .code{display:inline-block;font-family:'Archivo Black',sans-serif;font-size:26px;letter-spacing:6px;color:var(--purple);background:white;border:2px solid var(--purple);border-radius:10px;padding:8px 20px;margin-bottom:28px}
        .spin{display:inline-block;width:18px;height:18px;border:3px solid rgba(0,0,0,.12);border-top-color:var(--ink);border-radius:50%;animation:spin .7s linear infinite;vertical-align:middle;margin-right:8px}
        @keyframes spin{to{transform:rotate(360deg)}}
        .btn{display:block;width:100%;padding:15px 22px;border:var(--b);border-radius:13px;font-family:'Archivo Black',sans-serif;font-size:17px;cursor:pointer;text-decoration:none;box-shadow:4px 4px 0 var(--ink);transition:transform .1s,box-shadow .1s;margin-bottom:10px}
        .btn:active{transform:translate(3px,3px);box-shadow:1px 1px 0 var(--ink)}
        .btn:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--ink)}
        .bp{background:var(--amber);color:var(--ink)}
        .bs{background:white;color:var(--ink);font-size:14px}
        hr{border:none;border-top:2px dashed #ddd;margin:20px 0}
        .foot{font-size:12px;color:#aaa;margin-top:20px}
        .home{display:block;font-family:'Archivo Black',sans-serif;font-size:13px;color:#999;text-decoration:none;margin-top:16px}
        .home:hover{color:var(--ink)}
      `}</style>

      <div className="blob b1"/><div className="blob b2"/><div className="blob b3"/>

      <div className="card">
        <span className="emoji">🎭</span>
        <h1>Join <em>Meme Me</em></h1>

        {roomCode && <div className="code">{String(roomCode).toUpperCase()}</div>}

        {status === "opening" && (
          <>
            <p className="sub"><span className="spin"/>Opening the app…</p>
            <a href={`mememe://join/${roomCode}`} className="btn bp">Open Meme Me</a>
            <p className="sub" style={{fontSize:13,color:"#aaa"}}>Didn't open automatically? Tap above.</p>
          </>
        )}

        {status === "fallback" && (
          <>
            <p className="sub">Looks like Meme Me isn't installed. Get it on TestFlight and jump into the game!</p>
            <a href={TESTFLIGHT_URL} className="btn bp">📲 Get on TestFlight</a>
            <hr/>
            <a href={`mememe://join/${roomCode}`} className="btn bs">Already installed — try again</a>
          </>
        )}

        <p className="foot">Room code: {roomCode}</p>
        <a href="/" className="home">← About Meme Me</a>
      </div>
    </>
  );
}
