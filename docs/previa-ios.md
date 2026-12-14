@font-face {
  font-family: ManropeMI;
  src: url('../../../public/previa/manrope.woff2') format('woff2');
  font-weight: 400 800;
  font-display: swap;
}
.ios {
  --paper:#f4f4f1;
  --coal:#151514;
  --orange:#ff5b21;
  --dim:#b0afa9;
  --pad:clamp(24px,4.1vw,108px);
  --glide:cubic-bezier(.18,.86,.24,1);
  --round:clamp(24px,3.8vw,74px);
  --face:ManropeMI,'Helvetica Neue',sans-serif;
  background:var(--coal);
  color:var(--paper);
  font:500 16px/1.48 var(--face);
  letter-spacing:-.03em;
  overflow:clip;
  isolation:isolate;
}
.ios ::selection {background:#ffc498;color:var(--coal)}
.ios :focus-visible {outline:3px solid #177ff6;outline-offset:5px}
.ios [id] {scroll-margin-top:0}
.ios h2,.ios h3,.ios h1 {font-family:var(--face);font-weight:700;letter-spacing:-.074em;line-height:1.06}
.ios h2 {font-size:clamp(60px,9vw,185px)}
.ios a,.ios button {touch-action:manipulation}
.ios .inset {padding-inline:var(--pad)}
.ios .topbar {
  position:fixed;z-index:20;inset:0 0 auto;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;
  padding:clamp(18px,3.3svh,44px) var(--pad);pointer-events:none;color:var(--coal);
  transition:padding .6s var(--glide);font-size:14px;font-weight:700;
}
.ios .topbar :is(a,button,nav){pointer-events:auto}
.ios .mi {width:46px;height:48px;display:grid;align-items:center;transition:transform .45s var(--glide)}
.ios .mi svg{width:100%}
.ios .topbar nav,.ios .right,.ios .talk,.ios .pill,.ios .outbound,.ios .show-work,.ios .actions,.ios .socials,.ios .filters {display:flex;align-items:center}
.ios .topbar nav {border-radius:60px;background:#fff9;border:1px solid #fffc;padding:5px;backdrop-filter:blur(22px);box-shadow:0 3px 16px #16151307}
.ios .topbar nav a {border-radius:40px;padding:0 clamp(13px,1.4vw,28px);height:39px;display:grid;align-items:center;transition:color .3s,background .35s}
.ios .topbar nav a:hover{background:#0001}
.ios .topbar a[aria-current],.ios .topbar a[aria-current]:hover{background:var(--coal);color:white}
.ios .swap {display:flex;overflow:hidden;line-height:1.55}
.ios .swap i{position:relative;font-style:normal}
.ios .swap i:after{content:attr(data-letter);position:absolute;top:100%;left:0}
.ios .right {justify-content:flex-end;gap:1.7vw}
.ios .language {font-size:12px;word-spacing:2px;height:44px;white-space:nowrap;color:#666662}
.ios .language b{color:var(--coal);font-weight:800}
.ios .talk,.ios .pill {border-radius:60px;padding:0 22px;gap:12px;background:var(--coal);color:white;min-height:48px;font-weight:650;transition:background .3s,transform .45s var(--glide)}
.ios .talk:hover,.ios .pill:hover{background:#343432;transform:translateY(-3px)}
.ios .talk svg{color:#ff824c}
.ios .topbar.compact {padding-block:12px}
.ios .compact .right>:not(.sound-toggle){display:none}
.ios .compact .mi{visibility:hidden;opacity:0}
.ios .compact nav{background:#fafaf9ee;box-shadow:0 3px 24px #10101012}
.ios .menu {display:none}
.ios .scene{height:127svh;min-height:680px;position:relative}
.ios .frame{height:100svh;min-height:535px;perspective:1500px;position:sticky;top:0}
.ios .sky{height:100%;overflow:hidden;position:relative;isolation:isolate;color:var(--coal);background:radial-gradient(ellipse at 50% 96%,#d1cfca,transparent 64%),linear-gradient(165deg,#f9f9f6 4%,#ebece9 74%,#efefec);transform-origin:50% 75%}
.ios .name{position:absolute;display:flex;justify-content:space-between;align-items:center;top:40.5%;transform:translateY(-50%);left:3.6%;width:92.6%;font-size:11.15vw;letter-spacing:-.088em;line-height:1;white-space:nowrap;font-weight:800}
.ios .name span{display:block}
.ios .hero-photo{position:absolute;top:-3%;height:min(164%,108vw);aspect-ratio:941/1672;left:1%;right:0;margin-inline:auto;z-index:1;pointer-events:none;perspective:1600px}
.ios .hero-photo>div,.ios .hero-photo img{height:100%;width:100%}
.ios .hero-photo img{filter:grayscale(1) contrast(1.14) brightness(1.035);object-fit:contain;object-position:center bottom}
.ios .sky:before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 34% 55% at 47% 37%,#fff9,transparent 90%),radial-gradient(ellipse 38% 50% at 53% 95%,#27251f33,transparent)}
.ios .hero-photo>div{filter:drop-shadow(12px 16px 24px #241d151a)}
.ios .orbit{position:absolute;width:100%;height:100%;pointer-events:none;inset:0;opacity:.72}
.ios .satellite{position:absolute;perspective:800px;width:var(--size);aspect-ratio:1}
.ios .sat0 {--size:clamp(78px,8.1vw,162px);left:19%;top:70%;--angle:-14deg;--side:19deg;--back:#bc7920}
.ios .sat1 {--size:clamp(68px,7.3vw,145px);left:75%;top:55%;--angle:13deg;--side:-21deg;--back:#cd4716}
.ios .sat2 {--size:clamp(45px,4.6vw,89px);left:29%;top:19%;--angle:14deg;--side:-22deg;--back:#061317}
.ios .satellite>div,.ios .satellite a,.ios .tile{width:100%;height:100%;display:block;transform-style:preserve-3d}
.ios .satellite a{position:relative;animation:drift 6s ease-in-out infinite;animation-delay:-2.7s;border-radius:24%}
.ios .sat1 a{animation-delay:-.9s}
.ios .sat2 a{animation-delay:-4.6s}
.ios .tile{
  border-radius:24%;position:relative;background:var(--back);
  transform:rotateZ(var(--angle)) rotateY(var(--side)) rotateX(12deg);
  box-shadow:0 1px var(--back),0 3px var(--back),0 5px var(--back),0 7px 2px #16100c26,0 19px 19px -6px #36211142,0 44px 38px -19px #30271930;
  transition:transform .65s var(--glide),box-shadow .6s;
}
.ios .tile:after{content:'';position:absolute;inset:0;border-radius:inherit;box-shadow:inset 1px 2px 3px #ffffff8a,inset -2px -2px 4px #0003;background:linear-gradient(135deg,#ffffff30 0%,transparent 44%)}
.ios .tile img{width:100%;height:100%;border-radius:inherit}
.ios .satellite a:is(:hover,:focus-visible) .tile {transform:rotateZ(0) rotateY(0) translateZ(50px) scale(1.14);box-shadow:0 4px var(--back),0 22px 35px #0003}
.ios .tooltip{pointer-events:none;position:absolute;bottom:calc(100% + 16px);left:50%;transform:translate(-50%,12px);white-space:nowrap;background:var(--coal);color:white;padding:7px 12px;font-size:13px;border-radius:80px;opacity:0;transition:all .4s var(--glide)}
.ios .satellite a:is(:hover,:focus-visible) .tooltip{opacity:1;transform:translate(-50%,0)}
@keyframes drift{0%,100%{transform:translateY(-5%)}50%{transform:translateY(5%)}}
.ios .bio-line,.ios .show-work,.ios .drop{position:absolute;bottom:5.8svh}
.ios .bio-line{left:var(--pad)}
.ios .bio-line p{display:flex;align-items:center;gap:.44em;font-size:clamp(20px,1.88vw,40px);font-weight:750;letter-spacing:-.056em}
.ios .bio-line svg{color:var(--orange);width:1.23em;height:1.23em}
.ios .bio-line>span{display:block;margin-top:5px;color:#545553;font-size:clamp(14px,1.15vw,24px)}
.ios .show-work {right:var(--pad);gap:1em;font-weight:700;font-size:clamp(18px,1.47vw,32px);letter-spacing:-.05em}
.ios .show-work span,.ios .drop,.ios .circle,.ios .pager button{display:grid;place-items:center;border-radius:50%;transition:transform .52s var(--glide),background .4s,color .4s}
.ios .show-work span{width:3.1em;height:3.1em;background:var(--orange);color:#181818}
.ios .show-work svg{width:50%;height:50%}
.ios .show-work:hover span{transform:rotate(45deg) scale(1.1)}
.ios .drop{left:50%;translate:-50%;width:48px;height:48px;border:1px solid #fff6;color:white;backdrop-filter:blur(10px);background:#ffffff14}
.ios .drop:hover{transform:translateY(6px);background:#fff3}
.ios .about-ios{padding-top:2svh;padding-bottom:clamp(90px,16svh,210px);position:relative}
.ios .kicker{display:flex;align-items:center;gap:14px;font-size:clamp(18px,1.6vw,32px);letter-spacing:-.045em}
.ios .kicker img{height:2.5em;width:2.5em;border-radius:100%}
.ios .bio{margin-top:5svh;font-size:clamp(34px,4.55vw,100px);font-weight:600;letter-spacing:-.059em;max-width:25em;line-height:1.15;text-wrap:pretty}
.ios .bio i{font-style:normal}
.ios .word{display:inline-block}
.ios .tools {margin-top:13svh;border-top:1px solid #ffffff36;padding-top:2.5rem;display:grid;grid-template-columns:1fr 2.1fr;align-items:start;gap:2rem}
.ios .tools h3{font-size:clamp(25px,2.6vw,48px);letter-spacing:-.05em}
.ios .toolbox{display:flex;gap:6px;perspective:860px;justify-content:space-between}
.ios .toolbox button{display:grid;place-items:center;gap:12px;font-size:clamp(12px,1.1vw,21px);padding:0 6px 14px;position:relative;color:#aaa}
.ios .toolbox button>svg{width:2.3em;height:2.3em;transition:transform .5s var(--glide)}
.ios .toolbox button[aria-pressed=true]{color:white}
.ios .toolbox button[aria-pressed=true]>svg{transform:translateY(-6px) scale(1.14)}
.ios .toolbox button[aria-pressed=true]:after{content:'';width:6px;height:6px;border-radius:50%;position:absolute;bottom:0;background:var(--orange)}
.ios .skill{grid-column:2;display:flex;justify-content:space-between;align-items:baseline;gap:1rem;color:#ccc;min-height:5em;font-size:clamp(16px,1.37vw,26px);animation:lift .5s var(--glide)}
.ios .skill p,.ios .frameworks p{font-size:clamp(16px,1.37vw,26px);line-height:1.55;max-width:34em;color:#ccc}
.ios .skill a,.ios .end a{display:flex;align-items:center;gap:8px;white-space:nowrap;color:white}
.ios .skill a:hover,.ios .end a:hover{color:#ffa277}
@keyframes lift{from{transform:translateY(12px)}}
.ios .work{background:var(--paper);color:var(--coal);border-radius:var(--round) var(--round) 0 0}
.ios .work-title,.ios .index-head{display:flex;justify-content:space-between;align-items:baseline;gap:1.8rem;flex-wrap:wrap}
.ios .work-title{padding-block:13svh 8svh}
.ios .outbound{font-size:clamp(15px,1.3vw,23px);font-weight:700;gap:.5em;letter-spacing:-.045em;white-space:nowrap}
.ios .outbound svg,.ios .journey a svg,.ios .talk svg{transition:transform .45s var(--glide)}
.ios .outbound:hover svg,.ios .journey a:hover>svg,.ios .talk:hover svg{transform:translate(3px,-3px)}
.ios .chapter{position:sticky;top:0;perspective:1600px;min-height:100svh;display:grid;padding:12px}
.ios .sheet{border-radius:var(--round);background:var(--paint);display:grid;overflow:hidden;perspective:1500px;transform-origin:50% 100%}
.ios .sheet-inner{display:grid;grid-template-columns:40% 60%;align-items:center;padding:85px var(--pad) 50px}
.ios .eyebrow{display:flex;align-items:center;gap:12px;font-size:clamp(14px,1.15vw,23px);font-weight:700}
.ios .eyebrow img{width:3em;border-radius:24%;box-shadow:0 5px 9px #0002}
.ios .eyebrow span{opacity:.5}
.ios .deck h3{font-size:clamp(76px,9vw,184px);margin:3vh 0}
.ios .deck p,.ios .case-copy p{font-size:clamp(18px,1.52vw,32px);letter-spacing:-.035em;line-height:1.45;max-width:24em}
.ios .actions{gap:16px 2vw;flex-wrap:wrap;margin-top:6vh}
.ios .stack {display:grid;place-items:center;perspective:1200px;isolation:isolate;padding-left:3vw}
.ios .stack>span{display:block;grid-area:1/1;width:min(20vw,33svh);aspect-ratio:.46;transform-origin:center;transition:translate .55s var(--glide),rotate .65s var(--glide)}
.ios .stack img{display:block;width:100%;height:100%;border-radius:1.5vw;box-shadow:0 36px 46px -16px #41250942,0 3px 8px #3017001f;object-fit:cover}
.ios .stack>span:first-child{translate:-59% 2%;rotate:-12deg;scale:.91}
.ios .stack>span:nth-child(2){translate:59% 2%;rotate:12deg;scale:.91}
.ios .stack:hover>span:first-child{translate:-69% -3%;rotate:-15deg}
.ios .stack:hover>span:nth-child(2){translate:69% -3%;rotate:15deg}
.ios .stack:hover>span:last-child{translate:0 -3%}
.ios .stack.landscape>span{aspect-ratio:4/3;width:min(37vw,71svh)}
.ios .landscape>span:first-child{translate:-9% -19%;rotate:-10deg}
.ios .landscape>span:nth-child(2){translate:9% 19%;rotate:10deg}
.ios .landscape:hover>span:first-child{translate:-11% -24%;rotate:-13deg}
.ios .landscape:hover>span:nth-child(2){translate:11% 24%;rotate:13deg}
.ios .archive{position:relative;background:var(--paper);padding-block:14svh 16svh}
.ios .archive h2{font-size:clamp(52px,6.2vw,140px)}
.ios .archive sup{font-size:.3em;letter-spacing:-.04em;top:-1.6em;margin-left:.4em}
.ios .filters{gap:6px;flex-wrap:wrap}
.ios .filters button{border-radius:40px;padding:0 18px;font-weight:650;border:1px solid #14141233;min-height:44px;transition:background .3s,color .3s}
.ios .filters button[aria-pressed=true]{background:var(--coal);color:white}
.ios .filters button:hover{box-shadow:0 0 0 1px var(--coal)}
.ios .archive ul{margin-top:7svh;border-bottom:1px solid #15151530}
.ios .row{position:relative;display:grid;align-items:center;grid-template-columns:8.5% 29% 1fr 8% 48px;gap:2vw;padding-block:clamp(17px,1.65vw,38px);border-top:1px solid #15151530;isolation:isolate;perspective:900px}
.ios .row:before{content:'';position:absolute;inset:0 calc(-1 * var(--pad));z-index:-1;background:var(--paint);transform:scaleY(0);transition:transform .48s var(--glide);transform-origin:bottom}
.ios .row:is(:hover,:focus-visible):before{transform:scaleY(1)}
.ios .index-name{font-size:clamp(22px,2.2vw,54px);font-weight:700;letter-spacing:-.055em;line-height:1.1}
.ios .index-name small{display:block;font-size:clamp(13px,1.04vw,21px);font-weight:550;letter-spacing:-.02em;margin-top:.65em}
.ios .index-info{font-size:clamp(15px,1.13vw,24px);color:#474642;line-height:1.4}
.ios .index-year{text-align:center;font-variant-numeric:tabular-nums}
.ios .index-img{display:grid;place-items:center;background:var(--paint);height:clamp(66px,6.1vw,130px);border-radius:14%;overflow:hidden;transition:transform .6s var(--glide),box-shadow .6s}
.ios .index-img img{height:85%;max-width:88%;width:auto;object-fit:contain;border-radius:14%;max-height:clamp(56px,5.1vw,109px)}
.ios .emblem{width:100%;height:100%;display:grid;place-items:center}
.ios .emblem svg{width:50%;height:58%}
.ios .circle,.ios .pager button{width:46px;height:46px;border:1px solid #15151540}
.ios .row:is(:hover,:focus-visible) .index-img{transform:rotate(-6deg) rotateY(12deg) scale(1.13);box-shadow:0 16px 22px #15151522}
.ios .row:is(:hover,:focus-visible) .circle,.ios .pager button:hover{background:var(--coal);color:white}
.ios .journey{padding-block:16svh;display:grid;grid-template-columns:46% 1fr}
.ios .journey h2{position:sticky;align-self:start;top:15svh;font-size:clamp(52px,7.5vw,160px)}
.ios .journey ol{position:relative;margin:16px 0}
.ios .journey ol:before{content:'';position:absolute;left:0;top:10px;bottom:0;width:1px;background:linear-gradient(to bottom,var(--orange) var(--fill,100%),#555 var(--fill,100%))}
.ios .journey li{position:relative;padding:0 0 9vh 4vw}
.ios .journey li:before{content:'';position:absolute;width:13px;height:13px;left:-6px;top:5px;border-radius:50%;background:var(--orange);box-shadow:0 0 0 6px var(--coal)}
.ios .journey strong{display:block;font-size:clamp(29px,3.65vw,84px);letter-spacing:-.055em}
.ios .journey li:last-child{padding-bottom:1rem}
.ios .journey p,.ios .journey small{color:var(--dim);font-size:clamp(16px,1.29vw,24px)}
.ios footer{display:flex;flex-direction:column;justify-content:space-between;min-height:90svh;perspective:1200px;text-align:center;border-radius:var(--round) var(--round) 0 0;color:var(--coal);background:var(--orange);padding-block:15svh 5svh}
.ios .invitation{margin:auto 0}
.ios .invitation h2{font-size:clamp(72px,10.15vw,240px)}
.ios .invitation h2 span{color:white}
.ios .socials{justify-content:center;gap:14px;margin-top:7vh}
.ios .socials a{font-size:clamp(16px,1.4vw,24px);height:3.5em;gap:1em;padding-inline:1.5em}
.ios .socials a:last-child{background:var(--paper);color:var(--coal)}
.ios .end{display:flex;align-items:center;justify-content:space-between;gap:12px;font-weight:700;padding-top:24px;border-top:1px solid #15151545;margin-top:80px}
.ios .end a{color:inherit}
.ios .end a:last-child{border:1px solid;border-radius:50%;padding:12px}
.ios .detail{margin:0;width:100%;height:100dvh;max-width:none;max-height:none;overscroll-behavior:contain;background:var(--paint);color:var(--coal);padding:0;overflow:auto}
.ios .detail[open]{animation:expand .65s var(--glide)}
.ios .detail::backdrop {background:#15151499}
@keyframes expand{from{clip-path:circle(1% at var(--from,50% 50%))}to{clip-path:circle(150% at var(--from,50% 50%))}}
.ios .close{position:fixed;top:22px;right:var(--pad);z-index:5}
.ios .case-inner{min-height:100%;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:5vw;padding:95px var(--pad) 56px}
.ios .case-gallery{display:grid;align-content:center;justify-items:center;gap:25px;perspective:1100px}
.ios .active-shot{display:grid;place-items:center;animation:turn .55s var(--glide);max-width:100%;touch-action:pan-y}
@keyframes turn{from{transform:translateX(5%) rotateY(-32deg) translateZ(-135px)}}
.ios .active-shot img{border-radius:18px;width:auto;max-height:67svh;box-shadow:0 22px 42px -12px #1b131a45}
.ios .artwork{width:min(28vw,50svh);aspect-ratio:1}
.ios .artwork img{width:100%;max-height:100%;border-radius:23%}
.ios .artwork .emblem{background:#ffffff50;box-shadow:inset 2px 2px 4px #fff8,0 25px 40px #0001;border-radius:24%}
.ios .pager{display:flex;gap:22px;align-items:center;min-height:46px;font-size:14px;font-weight:700}
.ios .pager span{min-width:116px;text-align:center;font-variant-numeric:tabular-nums}
.ios .case-copy h2{font-size:clamp(48px,6vw,122px);margin:.26em 0;overflow-wrap:anywhere}
.ios .case-copy h3{font-size:1.1em;letter-spacing:-.025em;margin:1.9em 0 .4em}
.ios .case-copy h3+p{font-size:clamp(16px,1.2vw,25px);max-width:34em;overflow-wrap:anywhere}
.ios .case-copy .outbound{display:inline-flex;background:var(--coal);color:white;padding:.9em 1.4em;border-radius:50px;margin-top:2em}

.ios :is(.satellite,.drop,.bio-line,.show-work){z-index:2}
.ios .swap{width:max-content}
.ios .toolbox button span{display:flex;align-items:center}
.ios .toolbox span svg{width:1.2em;height:1.2em;color:var(--orange);transition:rotate .4s var(--glide)}
.ios .toolbox [aria-expanded=true] span svg{rotate:180deg}
.ios .toolbox button:hover{color:white}
.ios .frameworks{grid-column:2;perspective:800px}
.ios .frameworks div{display:grid;position:relative;background:#ffffff0e;padding:4px;border:1px solid #ffffff21;border-radius:32px;transform-origin:left top;animation:unfold .52s var(--glide)}
.ios .frameworks div span{position:absolute;inset:4px auto 4px 4px;border-radius:30px;background:var(--orange);transition:transform .45s var(--glide)}
.ios .frameworks button{position:relative;min-height:44px;font-size:clamp(13px,1.1vw,20px);font-weight:700;border-radius:28px;transition:color .3s}
.ios .frameworks button[aria-pressed=true]{color:var(--coal)}
.ios .frameworks p{margin-top:1.5em;min-height:6em}
.ios .frameworks p span{display:block;animation:lift .42s var(--glide)}
@keyframes unfold{from{transform:translateY(-18px) rotateX(-55deg) scale(.82);opacity:0}}
.ios .period-apps{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:18px}
.ios .period-apps a{display:flex;align-items:center;gap:8px;min-height:48px;font-weight:650;font-size:clamp(14px,1.1vw,22px)}
.ios .period-apps a>span{display:grid;place-items:center;width:2.25em;aspect-ratio:1;border-radius:25%;overflow:hidden;color:var(--coal);transition:transform .45s var(--glide)}
.ios .period-apps img{width:100%;height:100%}
.ios .period-apps a:is(:hover,:focus-visible){color:#ffa277}
.ios .period-apps a:is(:hover,:focus-visible)>span{transform:perspective(180px) rotateY(-18deg) rotateZ(-7deg) translateZ(22px)}
@media(max-width:940px){
 .ios .talk{display:none}
 .ios .tools,.ios .journey{grid-template-columns:minmax(0,1fr)}
 .ios .skill,.ios .frameworks{grid-column:1}
 .ios .journey h2{position:static;margin-bottom:40px}
 .ios .journey li{padding-left:25px}
 .ios .bio-line p{font-size:16px}
 .ios .show-work{font-size:15px}
}
@media(max-width:700px){
 .ios .menu{display:flex;align-items:center;gap:6px;padding:10px 16px;border-radius:30px;background:var(--paper);color:var(--coal)}
 .ios .topbar nav{display:none;position:absolute;top:100%;left:50%;translate:-50%;flex-direction:column;border-radius:26px;background:#fafaf9f5;padding:10px;width:min(88vw,320px)}
 .ios .topbar.expanded nav{display:flex}
 .ios .topbar nav a{width:100%;justify-content:center;height:45px}
 .ios .name{top:22%;font-size:14.2vw}
 .ios .bio-line{bottom:5%;color:white;text-shadow:0 1px 5px #000}
 .ios .bio-line>span{color:white}
 .ios .sky:after{content:'';position:absolute;inset:76% 0 0;background:linear-gradient(transparent,#0d0d0de0);z-index:1;pointer-events:none}
 .ios .show-work{bottom:5%;font-size:0}
 .ios .show-work span{width:50px;height:50px}
 .ios .drop{display:none}
 .ios .sat0{left:4%;top:54%;--size:15vw}
 .ios .sat1{left:82%;top:36%;--size:14vw}
 .ios .sat2{left:10%;top:32%;--size:10vw}
 .ios .toolbox{display:grid;grid-template-columns:repeat(5,1fr);gap:0}
 .ios .toolbox button{padding-inline:0;font-size:clamp(10px,2.8vw,14px);align-content:start}
 .ios .skill{flex-wrap:wrap}
 .ios .case-inner,.ios .sheet-inner{grid-template-columns:minmax(0,1fr);gap:44px}
 .ios .active-shot img{max-height:52svh;max-width:100%}
 .ios .artwork{width:50vw}
 .ios .stack>span{width:min(32vw,17svh);border-radius:14px}
 .ios .stack.landscape>span{width:56vw}
 .ios .sheet-inner{padding-bottom:80px}
 .ios .deck h3{font-size:16vw;margin:14px 0}
 .ios .actions{margin-top:24px}
 .ios .row{grid-template-columns:14% 1fr 44px;gap:4vw}
 .ios .index-info,.ios .index-year,.ios .end a:first-of-type{display:none}
 .ios .filters button{padding-inline:10px;font-size:13px}
 .ios .invitation h2{font-size:15vw}
 .ios .socials a{padding-inline:12px;gap:6px;font-size:14px}
}
@media(prefers-reduced-motion:reduce){
 .ios *,.ios *:before,.ios *:after{animation:none!important;transition:none!important}
}
.ios .toolbox button:hover>svg{transform:translateY(-5px) scale(1.1)}
@media(max-width:700px){
 .ios .hero-photo{top:18%;left:54%;right:auto;height:min(132%,260vw);margin-left:min(0px, max(-37.145svh,-73.16vw))}
 .ios .toolbox button>svg{align-self:center}
 .ios .toolbox button{grid-template-rows:3em auto}
}
@media(max-width:520px){
 .ios .toolbox{grid-template-columns:.85fr 1.45fr 1.25fr 1fr .7fr}
 .ios .frameworks button{font-size:clamp(11px,3.2vw,14px);padding:0}
}
@media(min-width:701px) and (max-aspect-ratio: 6/5){
 .ios .hero-photo{top:auto;bottom:-45%;height:min(155%,125vw)}
 .ios .name{top:26%}
 .ios .sat2{top:13%}
}

.ios .color-wash,.ios .color-photo{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ios .color-photo{z-index:2;filter:contrast(1.14) brightness(1.035)}
.ios .sky :is(.satellite,.drop,.bio-line,.show-work){z-index:3}
.ios .pointer-dot{position:fixed;top:-6px;left:-6px;width:12px;height:12px;border-radius:50%;background:var(--orange);box-shadow:0 0 0 1px #fff9,0 1px 6px #411b0d33;pointer-events:none;z-index:40;opacity:0;transition:opacity .2s}
.ios .pointer-dot.visible{opacity:1}
.preview-opening { position: fixed; inset: 0; z-index: 100; isolation: isolate; }
.intro-backdrop { position: absolute; inset: 0; background: radial-gradient(ellipse at 48% 46%, #29272a, #19191d 74%); }
.intro-canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.intro-skip { position: absolute; bottom: max(20px, env(safe-area-inset-bottom)); right: max(24px, env(safe-area-inset-right)); min-height: 44px; padding: 0 12px; font: 500 13px system-ui, sans-serif; color: #fff5e4; background: #19191dcc; border: 0; border-radius: 24px; }
.header-mark, .header-mark canvas { display: block; width: 44px; height: 44px; }
html[data-intro-active] [data-intro-brand] { visibility: hidden; }
.skip-preview-opening .preview-opening{display:none}
@media(prefers-reduced-motion:reduce){.preview-opening{display:none}}

/* Slow, overlapping bands of silver and warm graphite behind the opening. */
.intro-backdrop{overflow:hidden;background:radial-gradient(ellipse at 46% 48%,#363538,#1b1b20 75%)}
.intro-backdrop::before,.intro-backdrop::after{
  content:'';position:absolute;inset:-45%;pointer-events:none;
  background:radial-gradient(ellipse 47% 29% at 48% 28%,transparent 48%,#abbed21a 75%,#dfeaff21 81%,transparent 82%),
    radial-gradient(ellipse 43% 36% at 56% 74%,#090a1000 55%,#0c0c1344 78%,#d5d1cc14 79%,transparent 100%);
  animation:graphite-flow 13s ease-in-out infinite alternate;
}
.intro-backdrop::after{animation-duration:17s;animation-delay:-6s;animation-direction:alternate-reverse;opacity:.68;scale:-1 1;filter:blur(9px)}
@keyframes graphite-flow{
  from{transform:rotate(-24deg) translate(-6%,4%)}
  50%{transform:rotate(8deg) translate(3%,-4%) scale(1.08)}
  to{transform:rotate(36deg) translate(6%,5%)}
}
@media(prefers-reduced-motion:reduce){.intro-backdrop::before,.intro-backdrop::after{animation:none}}

.ios .header-mark{position:relative;pointer-events:none}
.ios .mark-spark{position:absolute;top:20px;left:20px;width:4px;height:4px;border-radius:50%;opacity:0;background:#1677ff}
.ios .mark-spark:nth-child(3n){background:var(--coal);width:3px;height:3px}
.ios .mark-spark:nth-child(4n){width:5px;height:5px}
.ios .mi:active canvas{scale:.8;transition:scale 90ms ease-out}
@media(prefers-reduced-motion:reduce){
 .ios .mi:active canvas{scale:1;opacity:.55}
}

.intro-skip:hover{background:#36353a}
@media(max-width:370px){.intro-skip{font-size:12px;padding-inline:7px}.intro-skip{right:8px}}

.ios .sound-toggle{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;border-radius:50%;transition:background .2s}
.ios .sound-toggle:hover,.ios .compact .sound-toggle{background:#fafaf9ed}
.ios .sound-toggle:active{scale:.9}
.ios .right{gap:clamp(4px,1vw,18px)}
@media(max-width:1030px){.ios .talk{display:none}}
@media(max-width:380px){.ios .language{font-size:10px}.ios .menu{padding-inline:10px}}

/* Keep controls inside the usable display, including landscape iPhone insets. */
.ios {
  --safe-top:env(safe-area-inset-top,0px);
  --safe-bottom:env(safe-area-inset-bottom,0px);
  --safe-left:env(safe-area-inset-left,0px);
  --safe-right:env(safe-area-inset-right,0px);
}
.ios .inset {
  padding-left:max(var(--pad),var(--safe-left));
  padding-right:max(var(--pad),var(--safe-right));
}
.ios .topbar {
  padding-top:calc(clamp(18px,3.3svh,44px) + var(--safe-top));
  padding-left:max(var(--pad),var(--safe-left));
  padding-right:max(var(--pad),var(--safe-right));
}
.ios .topbar.compact {padding-top:calc(12px + var(--safe-top))}
.ios .bio-line,.ios .show-work {bottom:max(5.8svh,calc(16px + var(--safe-bottom)))}
.ios .drop {bottom:max(5.8svh,calc(12px + var(--safe-bottom)))}
.ios footer {padding-bottom:calc(5svh + var(--safe-bottom))}
.ios .close {top:calc(22px + var(--safe-top));right:max(var(--pad),var(--safe-right))}
.ios .case-inner {
  padding-top:calc(95px + var(--safe-top));
  padding-bottom:calc(56px + var(--safe-bottom));
  padding-left:max(var(--pad),var(--safe-left));
  padding-right:max(var(--pad),var(--safe-right));
}
.intro-skip {
  bottom:calc(20px + env(safe-area-inset-bottom,0px));
  right:calc(24px + env(safe-area-inset-right,0px));
}
@media(max-width:700px){
  .ios .topbar,.ios .topbar.compact {padding-top:calc(16px + var(--safe-top))}
  .ios .bio-line,.ios .show-work {bottom:max(5%,calc(16px + var(--safe-bottom)))}
  .ios .topbar nav {max-height:calc(100dvh - 110px - var(--safe-top) - var(--safe-bottom));overflow-y:auto}
}

/* Paint the document behind the page, including iOS overscroll and safe areas. */
html:has(.ios),body:has(.ios) {
  background-color:#151514;
  min-height:100%;
}
