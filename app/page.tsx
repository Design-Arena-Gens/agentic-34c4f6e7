"use client";

import { useEffect, useRef, useState } from "react";

export default function Page() {
  const [playing, setPlaying] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing) return;
    const totalMs = 20000; // 20s
    const timer = setTimeout(() => {
      setPlaying(false); // reset after end
    }, totalMs + 500);
    return () => clearTimeout(timer);
  }, [playing]);

  return (
    <main className="app">
      <div ref={stageRef} className={`stage ${playing ? "playing" : ""}`}>
        {!playing && (
          <div className="overlay-play">
            <button className="play-button" onClick={() => setPlaying(true)}>
              <span className="dot" /> Luaj videon 20s
            </button>
          </div>
        )}

        {/* Scene 1: Busy */}
        <section className={`scene-busy ${playing ? "ringing" : ""}`}>
          <div className="noise" />

          <div className="text-line t1">
            Biznes i vog?l. Sh?rbime t? qerpik?ve. Telefon pa pushim.
          </div>
          <div className="text-line t2">
            Mesazhe, ndryshime orari, anulime? shqet?sim pa fund.
          </div>
          <div className="text-line t3">Si t? menaxhosh gjith?ka nd?rkoh? q? punon?</div>

          <div className="worker">
            <div className="avatar">
              <div className="hair" />
              <div className="face">
                <div className="head" />
                <div className="eyes">
                  <div className="eye" />
                  <div className="eye" />
                </div>
                <div className="mouth stressed" />
                <div className="mouth smile" />
              </div>
            </div>
          </div>

          <div className="tools">
            <div className="phone">
              <div className="screen" />
            </div>
          </div>

          <div className="table" />

          {/* Notifications popping */}
          <div className="notif n1 red">?A mund ta shtyjm? p?r n? 15:30??</div>
          <div className="notif n2">?P?rsh?ndetje, dua t? rezervoj p?r t? enjten.?</div>
          <div className="notif n3 red">?M? vjen keq, do e anuloj.?</div>
          <div className="notif n4">?Ka ndonj? orar t? lir? nes?r??</div>
          <div className="notif n5">?Mbushje qerpik?sh, ju lutem.?</div>
          <div className="notif n6 green">?Faleminderit!?</div>

          <div className="ring-dot" />
        </section>

        {/* Scene 2: Calm */}
        <section className="scene-calm">
          <div className="text-line t4">
            Tani ?sht? m? e leht?: rezervimet online pa telefonata t? pafundme.
          </div>
          <div className="text-line t5">Vendi juaj i qet? p?r t? punuar.</div>

          <div className="phone">
            <div className="screen">
              <div className="calm-ui">
                <div className="url">rezervotani.com</div>
                <div className="book-card">
                  <div className="book-title">Salloni i Qerpik?ve ?Elegance?</div>
                  <div style={{ fontSize: 13, color: "#4b5563" }}>
                    Zgjidh sh?rbimin dhe orarin. Konfirmim i menj?hersh?m.
                  </div>
                  <a className="btn-primary" href="https://rezervotani.com" target="_blank" rel="noreferrer">
                    Rezervo tani
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="badge">Klient?t rezervojn? vet?. Ju punoni i qet?.</div>

          <div className="watermark">@rezervotani</div>
        </section>
      </div>
    </main>
  );
}
