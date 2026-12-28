/* wx-mm-v9.js (v9.2 修复版) | 内置默认通讯录/三群聊/自愈空缓存 + 可选语音/表情分组/锁人设/代付/日期定位 */
(function(){
  const W = window;
  if (W.__WX_MM_V9_LOADED__) return;
  W.__WX_MM_V9_LOADED__ = true;

  const CSS = `
:root{--bg:#EDEDED;--wh:#FFFFFF;--tx:#191919;--tx2:#333333;--sub:#888888;--loc:#999999;--gr:#07C160;--sf:#95EC69;--ln:#E5E5E5;--ln2:#EDEDED;--lk:#576B95;--cmbg:#F7F7F7;--tb:#FF5000;--or:#FA9D3B;--or2:#FCE1C2;--rd:#FA5151;--rp:#E85D4A}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Helvetica Neue","Microsoft YaHei",sans-serif}
input,textarea,select,.sel{-webkit-user-select:text;user-select:text}
html,body{width:100%;height:100%;background:#111;display:flex;justify-content:center;align-items:center;overflow:hidden}
#app{width:100%;max-width:440px;height:100dvh;max-height:940px;background:var(--bg);display:flex;flex-direction:column;position:relative;overflow:hidden;box-shadow:0 0 28px rgba(0,0,0,.5)}
.stbar{height:24px;min-height:24px;background:var(--bg);display:flex;align-items:center;justify-content:space-between;padding:0 15px;font-size:11.5px;font-weight:600;color:var(--tx);z-index:20}
.nav{height:46px;min-height:46px;background:var(--bg);border-bottom:.5px solid #DCDCDC;display:flex;align-items:center;justify-content:space-between;padding:0 10px;position:relative;z-index:20}
.nav-t{position:absolute;left:50%;transform:translateX(-50%);font-size:16.5px;font-weight:600;color:var(--tx);max-width:64%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nb{background:none;border:0;color:var(--tx);height:36px;min-width:34px;display:flex;align-items:center;gap:3px;font-size:15px;cursor:pointer;z-index:2;padding:0 4px}
.nb.r{justify-content:flex-end}.nb.pri{background:var(--gr);color:#fff;height:29px;padding:0 11px;border-radius:4px;font-size:13.5px;font-weight:500}
.main{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;background:var(--bg)}
.pane{display:none;min-height:100%}.pane.on{display:block}
.srch{padding:8px 10px;background:var(--bg)}.srch-b{background:var(--wh);border-radius:6px;height:34px;display:flex;align-items:center;padding:0 10px;gap:6px}.srch-b input{flex:1;border:0;outline:0;font-size:14px;background:transparent;color:var(--tx)}
.av-w{position:relative;width:46px;height:46px;flex:none}.av{width:46px;height:46px;border-radius:4px;overflow:hidden;background:#DCE3EC;display:flex;align-items:center;justify-content:center;flex:none}.av.sm{width:38px;height:38px;border-radius:4px}.av.lg{width:64px;height:64px;border-radius:4px}.av img,.av svg{width:100%;height:100%;object-fit:cover;display:block}
.bdg{position:absolute;top:-5px;right:-5px;background:var(--rd);color:#fff;font-size:10.5px;font-weight:600;min-width:17px;height:17px;border-radius:9px;padding:0 4px;display:flex;align-items:center;justify-content:center;line-height:1;z-index:3}
.g-av{width:46px;height:46px;border-radius:4px;background:#DCDFE4;padding:2px;display:grid;gap:1.5px;overflow:hidden;flex:none}.g-av.g2{grid-template-columns:repeat(2,1fr)}.g-av.g3{grid-template-columns:repeat(3,1fr)}.g-av>div{border-radius:2px;overflow:hidden;background:#fff}.g-av img,.g-av svg{width:100%;height:100%;object-fit:cover;display:block}
.list{background:var(--wh)}.citem{display:flex;align-items:center;padding:11px 14px;gap:12px;position:relative;cursor:pointer;background:var(--wh)}.citem.pin{background:#F7F7F7}.citem:active{background:#ECECEC}.citem:not(:last-child)::after{content:'';position:absolute;left:72px;right:0;bottom:0;height:.5px;background:var(--ln)}
.cbody{flex:1;min-width:0}.ctop{display:flex;justify-content:space-between;align-items:baseline;gap:6px;margin-bottom:3px}.cname{font-size:15.5px;color:var(--tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:5px}.gtag{font-size:10px;background:#EEF3FA;color:var(--lk);padding:1px 4px;border-radius:3px;flex:none}.ctime{font-size:11.5px;color:var(--loc);flex:none}.cprev{font-size:13px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sec{padding:7px 14px;font-size:12px;color:var(--sub);background:var(--bg)}.grp{background:var(--wh);margin-bottom:8px}
.cell{padding:13px 15px;display:flex;align-items:center;justify-content:space-between;position:relative;cursor:pointer;gap:10px}.cell:active{background:#F5F5F5}.cell:not(:last-child)::after{content:'';position:absolute;left:46px;right:0;bottom:0;height:.5px;background:var(--ln)}.cell.ni:not(:last-child)::after{left:15px}
.cl{display:flex;align-items:center;gap:11px;font-size:15.5px;color:var(--tx);flex:none}.cr{display:flex;align-items:center;gap:6px;font-size:13.5px;color:var(--sub);min-width:0;justify-content:flex-end}.cr span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:190px}
.meh{background:var(--wh);padding:22px 16px 20px;display:flex;align-items:center;gap:14px;margin-bottom:8px;cursor:pointer}
.tabbar{height:52px;min-height:52px;background:#F7F7F7;border-top:.5px solid #DCDCDC;display:flex;z-index:20}.titem{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:10px;color:var(--tx);cursor:pointer;position:relative}.titem.on{color:var(--gr)}.ticon{position:relative;width:24px;height:24px;display:flex;align-items:center;justify-content:center}
.subpage{position:absolute;inset:0;background:var(--bg);z-index:40;display:none;flex-direction:column}.subpage.on{display:flex}.sub-top{padding-top:24px;background:var(--bg)}
.chat-msgs{flex:1;overflow-y:auto;padding:10px 12px 14px;-webkit-overflow-scrolling:touch;background:var(--bg);background-size:cover;background-position:center}
.god-tip{background:#FFF8E8;color:#8A5A00;font-size:11.5px;padding:5px 12px;border-bottom:.5px solid #F0D29A;text-align:center}
.env-bar{background:#F7F7F7;color:#666;font-size:11px;padding:4px 12px;border-bottom:.5px solid #E5E5E5;display:flex;justify-content:space-between;gap:8px}
.tdiv{text-align:center;margin:12px 0 8px}.tdiv span{font-size:11.5px;color:var(--sub);background:rgba(220,220,220,.72);padding:2px 8px;border-radius:4px}.sys{text-align:center;margin:8px 0;font-size:11.5px;color:var(--sub)}
.mrow{display:flex;align-items:flex-start;gap:9px;margin-bottom:13px;padding:2px 4px;border-radius:6px;transition:background-color .4s ease}.mrow.jump-flash{background-color:rgba(7,193,96,.24)!important}.mrow.self{flex-direction:row-reverse}
.mchk{width:20px;height:20px;border-radius:50%;border:1.5px solid #C0C0C0;display:flex;align-items:center;justify-content:center;flex:none;margin-top:9px;background:#fff}.mchk.on{background:var(--gr);border-color:var(--gr)}
.mcol{max-width:74%;display:flex;flex-direction:column;align-items:flex-start}.mrow.self .mcol{align-items:flex-end}.msender{font-size:11.5px;color:var(--sub);margin:0 0 3px 2px}
.bub{padding:9px 11.5px;border-radius:5px;font-size:15px;line-height:1.45;color:var(--tx2);background:var(--wh);position:relative;word-break:break-word;cursor:pointer;white-space:pre-wrap}
.mrow.other .bub::before{content:'';position:absolute;left:-4px;top:13px;width:9px;height:9px;background:var(--wh);transform:rotate(45deg)}
.mrow.self .bub{background:var(--sf);color:var(--tx)}.mrow.self .bub::before{content:'';position:absolute;right:-4px;top:13px;width:9px;height:9px;background:var(--sf);transform:rotate(45deg)}
.bub.img,.bub.stk{padding:0;background:transparent!important}.bub.img::before,.bub.stk::before{display:none}.bub.img img{max-width:190px;max-height:220px;border-radius:5px;display:block;border:.5px solid rgba(0,0,0,.08)}.bub.stk img{max-width:128px;max-height:128px;border-radius:6px;display:block}
.voice-in{display:flex;align-items:center;gap:7px;min-width:64px}.mrow.self .voice-in{flex-direction:row-reverse}.vwave svg{width:17px;height:17px;display:block}.playing .va2{animation:wxP 1s infinite .15s}.playing .va3{animation:wxP 1s infinite .35s}@keyframes wxP{0%,100%{opacity:.22}50%{opacity:1}}
.vtrans{margin-top:4px;background:rgba(255,255,255,.94);padding:6px 9px;border-radius:4px;font-size:13px;color:#333;line-height:1.4;box-shadow:0 1px 2px rgba(0,0,0,.05)}
.bub.live{padding:0;width:214px;background:var(--wh)!important;border-radius:7px;overflow:hidden;border:.5px solid #E2E2E2}.bub.live::before{display:none}.live-ph{position:relative;background:linear-gradient(145deg,#252B33,#434C59);min-height:126px;display:flex;align-items:center;justify-content:center;color:#E5E9F0;font-size:12px;text-align:center;padding:10px}.live-ph img{width:100%;height:150px;object-fit:cover;display:block}.live-tag{position:absolute;left:7px;top:7px;background:rgba(0,0,0,.55);color:#fff;font-size:10px;padding:1.5px 6px;border-radius:3px}.live-ft{padding:7px 9px;background:#fff}.live-desc{font-size:12px;color:#555;line-height:1.4}.live-acts{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}.live-acts button{border:.5px solid #DCDCDC;background:#F8F8F8;color:var(--lk);font-size:11px;padding:2px 7px;border-radius:4px;cursor:pointer}
.bub.rp{background:var(--rp)!important;color:#fff;width:220px;padding:11px 13px 7px;border-radius:5px}.bub.rp.done{background:#F3B4A9!important}.mrow.other .bub.rp::before,.mrow.self .bub.rp::before{background:var(--rp)}.mrow.other .bub.rp.done::before,.mrow.self .bub.rp.done::before{background:#F3B4A9}
.bub.tf{background:var(--or)!important;color:#fff;width:220px;padding:11px 13px 7px;border-radius:5px}.bub.tf.done{background:var(--or2)!important}.mrow.other .bub.tf::before,.mrow.self .bub.tf::before{background:var(--or)}.mrow.other .bub.tf.done::before,.mrow.self .bub.tf.done::before{background:var(--or2)}
.tf-t{display:flex;align-items:center;gap:9px;padding-bottom:9px;border-bottom:.5px solid rgba(255,255,255,.3)}.tf-ic{width:34px;height:34px;border-radius:50%;border:2px solid #fff;display:flex;align-items:center;justify-content:center;flex:none}.tf-amt{font-size:15.5px;font-weight:600}.tf-nt{font-size:11.5px;opacity:.92;margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tf-f{padding-top:4px;font-size:10.5px;opacity:.88;display:flex;justify-content:space-between}
.bub.pay{background:#fff!important;width:232px;padding:0;border-radius:7px;overflow:hidden;border:.5px solid #FFD3B8}.bub.pay::before{display:none}.pay-hd{background:#FFF3EC;color:var(--tb);font-size:11.5px;font-weight:600;padding:5px 10px;display:flex;justify-content:space-between}.pay-bd{display:flex;gap:8px;padding:9px 10px;align-items:center}.pay-pic{width:46px;height:46px;border-radius:5px;background:#F5F5F5;display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--tb);font-weight:600;flex:none;border:.5px solid #FFE0CC}.pay-ft{padding:6px 10px;border-top:.5px solid #F2F2F2;font-size:11.5px;display:flex;justify-content:space-between;align-items:center}.pay-btn{background:var(--tb);color:#fff;border:0;border-radius:12px;padding:3px 10px;font-size:11.5px;cursor:pointer}
.bub.loc{background:#fff!important;width:226px;padding:0;border-radius:6px;overflow:hidden;border:.5px solid #E2E2E2}.bub.loc::before{display:none}.loc-map{height:84px;background:repeating-linear-gradient(0deg,#E8EFEA 0 18px,#F7FAF8 18px 19px),repeating-linear-gradient(90deg,transparent 0 26px,#E0E7E2 26px 27px);position:relative;display:flex;align-items:center;justify-content:center}.loc-info{padding:7px 10px}
.bub.dice{padding:6px;background:var(--wh)!important;border-radius:8px;display:flex;align-items:center;justify-content:center}.bub.dice.roll svg{animation:diceSpin .5s ease-out}@keyframes diceSpin{0%{transform:rotate(0) scale(.75)}50%{transform:rotate(190deg) scale(1.12)}100%{transform:rotate(360deg) scale(1)}}
.bub.music{padding:10px;width:236px;background:var(--wh)!important;border-radius:7px;border:.5px solid #E5E5E5}.mcard{display:flex;align-items:center;gap:10px}.vinyl{width:46px;height:46px;border-radius:50%;background:radial-gradient(circle,#D43C33 0 28%,#181818 29% 100%);display:flex;align-items:center;justify-content:center;flex:none}.vinyl::after{content:'';width:10px;height:10px;border-radius:50%;background:#fff}.vinyl.spin{animation:vspin 3.2s linear infinite}@keyframes vspin{to{transform:rotate(360deg)}}.mfoot{margin-top:6px;padding-top:5px;border-top:.5px solid #F0F0F0;font-size:10.5px;color:#999;display:flex;justify-content:space-between;align-items:center}
.qref{margin-top:4px;background:rgba(220,220,220,.72);padding:4px 8px;border-radius:4px;font-size:12px;color:#555;max-width:100%}
.cfoot{background:#F7F7F7;border-top:.5px solid #DCDCDC;z-index:25}.qbar{display:none;align-items:center;justify-content:space-between;background:#EAEAEA;margin:6px 12px 0;padding:4px 9px;border-radius:4px;font-size:12px;color:#555}.qbar.on{display:flex}
.mbar{display:none;align-items:center;justify-content:space-around;padding:9px 10px;background:#F7F7F7;border-top:.5px solid #DCDCDC}.mbar.on{display:flex}.mbar button{border:0;background:none;color:var(--tx);font-size:13px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}
.ibar{display:flex;align-items:flex-end;padding:7px 9px;gap:6px}.ibtn{width:32px;height:35px;background:none;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none}#ctext{flex:1;min-height:35px;max-height:92px;background:#fff;border:0;border-radius:5px;padding:7.5px 10px;font-size:15px;line-height:1.35;resize:none;outline:0;color:var(--tx)}#vcompose{display:none;flex:1;height:35px;background:#fff;border:.5px solid #D5D5D5;border-radius:5px;font-size:14.5px;font-weight:500;color:var(--tx);cursor:pointer}#csend{display:none;height:33px;padding:0 12px;background:var(--gr);color:#fff;border:0;border-radius:4px;font-size:13.5px;font-weight:500;cursor:pointer;margin-bottom:1px}
.drawer{display:none;grid-template-columns:repeat(4,1fr);gap:14px 6px;padding:15px 12px 18px;border-top:.5px solid #E2E2E2;background:#F7F7F7}.drawer.on{display:grid}.dit{display:flex;flex-direction:column;align-items:center;gap:5px;cursor:pointer}.dic{width:54px;height:54px;background:#fff;border-radius:12px;display:flex;align-items:center;justify-content:center}.dit:active .dic{background:#EAEAEA}.dlb{font-size:11px;color:#666}
.stk-panel{display:none;border-top:.5px solid #E2E2E2;background:#F7F7F7;padding:8px 10px 14px;max-height:220px;overflow-y:auto}.stk-panel.on{display:block}.stk-tabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:8px;scrollbar-width:none}.stk-tab{padding:4px 10px;border-radius:12px;background:#fff;font-size:12px;color:#555;border:.5px solid #DDD;flex:none;cursor:pointer}.stk-tab.on{background:var(--gr);color:#fff;border-color:var(--gr)}.stk-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.stk-cell{aspect-ratio:1/1;background:#fff;border-radius:6px;overflow:hidden;border:.5px solid #E5E5E5;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:11px;color:#666;text-align:center;padding:4px}.stk-cell img{width:100%;height:100%;object-fit:cover;display:block}
.ggrid{background:#fff;padding:16px 14px 12px;display:grid;grid-template-columns:repeat(5,1fr);gap:14px 8px;margin-bottom:8px}.gmem{display:flex;flex-direction:column;align-items:center;gap:5px;cursor:pointer;min-width:0}.gmem-n{font-size:11.5px;color:#666;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gact{width:46px;height:46px;border-radius:4px;border:1px dashed #CFCFCF;display:flex;align-items:center;justify-content:center;color:#999}
.sw{width:46px;height:26px;border-radius:13px;background:#DDD;position:relative;cursor:pointer;transition:.2s;flex:none}.sw.on{background:var(--gr)}.sw::after{content:'';position:absolute;top:2px;left:2px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2);transition:.2s}.sw.on::after{transform:translateX(20px)}
.pyq-nav{position:absolute;top:0;left:0;right:0;height:54px;padding:10px 14px 0;display:flex;align-items:center;justify-content:space-between;z-index:25;pointer-events:none;background:linear-gradient(to bottom,rgba(0,0,0,.45),transparent)}.pyq-nav.sc{background:rgba(30,33,38,.88);backdrop-filter:blur(8px)}.pyq-nb{pointer-events:auto;width:36px;height:36px;border:0;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#FFFFFF;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}
.pyq-scr{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#fff}.pyq-cov{position:relative;width:100%;height:268px;background:linear-gradient(150deg,#1F252E,#354150 52%,#5E5358);margin-bottom:36px;cursor:pointer;background-size:cover;background-position:center}.pyq-self{position:absolute;right:14px;bottom:-22px;display:flex;align-items:flex-start;gap:11px}.pyq-snm{color:#fff;font-size:17px;font-weight:600;text-shadow:0 1px 4px rgba(0,0,0,.55);margin-top:9px}.pyq-sav{width:66px;height:66px;border-radius:4px;border:2px solid #fff;overflow:hidden;background:#EDEDED;flex:none}.pyq-sav img,.pyq-sav svg{width:100%;height:100%;object-fit:cover;display:block}
.pyq-bar{display:flex;align-items:center;justify-content:space-between;padding:9px 15px;border-bottom:.5px solid var(--ln2);gap:8px}.pyq-sbar{font-size:12.5px;color:#666;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pyq-ref{background:#fff;color:var(--lk);border:1px solid #C6D3E6;border-radius:16px;padding:4px 12px;font-size:12.5px;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;gap:4px;flex:none}
.pyq-post{display:flex;gap:11px;padding:14px 15px;border-bottom:.5px solid var(--ln2)}.pyq-pav{width:40px;height:40px;border-radius:4px;overflow:hidden;background:#EDEDED;flex:none}.pyq-pav img,.pyq-pav svg{width:100%;height:100%;object-fit:cover;display:block}.pyq-pb{flex:1;min-width:0}.pyq-pa{font-size:15px;font-weight:600;color:var(--lk);margin-bottom:3px}.pyq-pt{font-size:14.5px;line-height:1.5;color:var(--tx2);white-space:pre-wrap;word-break:break-word;margin-bottom:7px}.pyq-gr{display:grid;gap:4px;grid-template-columns:repeat(3,1fr);width:252px;max-width:100%;margin-bottom:7px}.pyq-gr div{aspect-ratio:1/1;overflow:hidden;background:#F2F2F2;cursor:pointer}.pyq-gr img{width:100%;height:100%;object-fit:cover;display:block}.pyq-loc{display:flex;align-items:center;gap:3px;font-size:12px;color:var(--loc);margin-bottom:4px}.pyq-mt{display:flex;align-items:center;justify-content:space-between;min-height:22px;position:relative;font-size:12px;color:var(--loc)}.pyq-dots{width:30px;height:19px;border:0;border-radius:4px;background:var(--cmbg);display:flex;align-items:center;justify-content:center;cursor:pointer}.pyq-pop{position:absolute;right:36px;top:-6px;background:#4C4C4C;color:#fff;border-radius:4px;display:none;align-items:center;z-index:16;overflow:hidden}.pyq-pop.on{display:flex}.pyq-pop button{background:none;border:0;color:#fff;font-size:12.5px;padding:6px 12px;cursor:pointer;white-space:nowrap}.pyq-pop button:first-child{border-right:.5px solid rgba(255,255,255,.16)}
.pyq-ib{margin-top:7px;background:var(--cmbg);border-radius:4px;padding:5px 9px;font-size:13px;line-height:1.45}.pyq-lk{color:var(--lk);display:flex;gap:5px;align-items:flex-start;padding-bottom:3px}.pyq-cm{color:var(--tx2);padding:2px 0;cursor:pointer}.pyq-cm b{color:var(--lk);font-weight:500}.pyq-cb{background:#F7F7F7;border-top:.5px solid #DCDCDC;padding:7px 10px;display:none;gap:7px;align-items:center}.pyq-cb.on{display:flex}.pyq-cb input{flex:1;height:34px;border:.5px solid #DCDCDC;border-radius:4px;padding:0 9px;font-size:14px;background:#fff;outline:0}.pyq-cb button{height:32px;padding:0 12px;border:0;border-radius:4px;background:var(--gr);color:#fff;font-size:13.5px;cursor:pointer}
.shop-tabs{display:flex;gap:6px;overflow-x:auto;padding:8px 12px;background:#fff;border-bottom:.5px solid var(--ln);scrollbar-width:none}.shop-tab{padding:5px 11px;border-radius:14px;background:#F4F4F4;font-size:12.5px;color:#555;flex:none;cursor:pointer}.shop-tab.on{background:#FFF0E8;color:var(--tb);font-weight:600}.shop-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;padding:10px}.goods-card{background:#fff;border-radius:8px;overflow:hidden;border:.5px solid #EFEFEF;display:flex;flex-direction:column}.goods-pic{height:106px;background:linear-gradient(135deg,#FFF5EE,#FFE6D6);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;text-align:center;color:var(--tb)}.goods-body{padding:8px 9px;flex:1;display:flex;flex-direction:column;justify-content:space-between}.goods-nm{font-size:13px;color:var(--tx);font-weight:500;line-height:1.35;margin-bottom:5px}.goods-pr{color:var(--tb);font-size:15px;font-weight:700}.goods-acts{display:flex;gap:4px;margin-top:6px}.goods-acts button{flex:1;border:0;border-radius:12px;padding:4px 0;font-size:11px;cursor:pointer}.goods-acts .add{background:#FFF0E8;color:var(--tb)}.goods-acts .buy{background:var(--tb);color:#fff}
.dpills{display:flex;flex-wrap:wrap;gap:7px;padding:11px 14px;background:#fff}.dpill{padding:5px 11px;border-radius:14px;background:#F2F3F5;color:var(--lk);font-size:12.5px;border:0;cursor:pointer}.hit{padding:10px 14px;border-bottom:.5px solid var(--ln);background:#fff;display:flex;gap:10px;align-items:center;cursor:pointer}.hit:active{background:#F5F5F5}
.card{background:#fff;padding:13px 15px;margin-bottom:8px}.fld{margin-bottom:10px}.fld label{display:block;font-size:12px;color:#777;margin-bottom:4px}.fld input,.fld textarea,.fld select{width:100%;border:.5px solid #D5D5D5;border-radius:5px;padding:8px 10px;font-size:14px;background:#FAFAFA;outline:0;color:var(--tx)}
.btn{width:100%;height:38px;border:0;border-radius:6px;font-size:14.5px;font-weight:500;cursor:pointer;background:var(--gr);color:#fff}.btn.s{background:#fff;color:var(--tx);border:.5px solid #D0D0D0;margin-top:8px}.btn.d{background:#fff;color:var(--rd);border:.5px solid #F2C0C0;margin-top:8px}.btn.tb{background:var(--tb);color:#fff}.row2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.row2 .btn{margin-top:0}
.seg{display:flex;background:#F0F0F0;border-radius:6px;padding:3px;margin-bottom:10px}.seg button{flex:1;border:0;background:transparent;padding:6px 4px;font-size:12.5px;border-radius:4px;color:#555;cursor:pointer}.seg button.on{background:#fff;color:var(--tx);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.ref-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}.ref-slot{aspect-ratio:1/1;border:1px dashed #D0D0D0;border-radius:6px;background:#FAFAFA;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;color:#888;overflow:hidden;position:relative;cursor:pointer}.ref-slot img{width:100%;height:100%;object-fit:cover;display:block}.ref-rm{position:absolute;top:2px;right:2px;width:18px;height:18px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;font-size:11px;cursor:pointer}
.ctx{position:fixed;background:#3A3A3A;color:#fff;border-radius:6px;padding:4px;display:none;flex-wrap:wrap;max-width:320px;z-index:120;box-shadow:0 4px 14px rgba(0,0,0,.35)}.ctx.on{display:flex}.ctx button{background:none;border:0;color:#fff;font-size:12.5px;padding:6px 9px;cursor:pointer;white-space:nowrap}
.mask{position:absolute;inset:0;background:rgba(0,0,0,.48);display:none;align-items:center;justify-content:center;padding:18px;z-index:100}.mask.on{display:flex}.mdl{width:100%;max-width:342px;background:#fff;border-radius:9px;overflow:hidden}.mdl-h{padding:15px 16px 6px;text-align:center;font-size:16px;font-weight:600;color:var(--tx)}.mdl-b{padding:8px 16px 15px;font-size:13.5px;color:#444;max-height:64vh;overflow-y:auto}.mdl-b input,.mdl-b textarea,.mdl-b select{width:100%;border:.5px solid #D5D5D5;border-radius:5px;padding:8px 9px;font-size:13.5px;margin-top:7px;outline:0}.mdl-f{display:flex;border-top:.5px solid var(--ln)}.mdl-f button{flex:1;height:44px;background:none;border:0;font-size:15.5px;cursor:pointer}.mdl-f .no{color:var(--tx);border-right:.5px solid var(--ln)}.mdl-f .ok{color:var(--lk);font-weight:600}
.lbox{position:absolute;inset:0;background:rgba(0,0,0,.95);z-index:150;display:none;flex-direction:column;align-items:center;justify-content:center;padding:14px}.lbox.on{display:flex}.lbox img{max-width:100%;max-height:80%;border-radius:3px}.lbox-acts{display:flex;gap:12px;margin-top:14px}.lbox-acts button{background:rgba(255,255,255,.16);color:#fff;border:.5px solid rgba(255,255,255,.35);padding:7px 18px;border-radius:18px;font-size:13px;cursor:pointer}
.toast{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(20,20,20,.88);color:#fff;padding:9px 16px;border-radius:6px;font-size:13px;z-index:200;display:none;max-width:82%;text-align:center;pointer-events:none}
.chip{display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:12px;border:.5px solid #D5D5D5;background:#F5F5F5;font-size:12px;margin:4px 4px 0 0;cursor:pointer}.chip.on{background:#E8F8EE;border-color:var(--gr);color:#098443;font-weight:500}
.w-hero{background:var(--gr);color:#fff;margin:12px;border-radius:9px;padding:24px 18px;text-align:center}.sb-tip{padding:8px 12px;border-radius:6px;font-size:12px;margin-bottom:10px;line-height:1.45}.sb-ok{background:#EEF9F2;color:#117A3E;border:.5px solid #B7E4C7}.sb-warn{background:#FFF7E8;color:#8A5A00;border:.5px solid #F0D29A}
`;
  const stEl = document.createElement('style'); stEl.textContent = CSS; document.head.appendChild(stEl);

  document.body.innerHTML = `<div id="app">
  <input type="file" id="f-av" accept="image/*" style="display:none"><input type="file" id="f-img" accept="image/*" style="display:none"><input type="file" id="f-cov" accept="image/*" style="display:none"><input type="file" id="f-stk" accept="image/*" multiple style="display:none"><input type="file" id="f-ref" accept="image/*" style="display:none"><input type="file" id="f-pyq-imgs" accept="image/*" multiple style="display:none"><input type="file" id="f-json" accept=".json,application/json" style="display:none">
  <div class="stbar"><span id="st-clk">8月23日 19:02</span><span style="display:flex;align-items:center;gap:5px"><svg width="14" height="10" viewBox="0 0 15 11"><rect x="0" y="7" width="2.5" height="4" rx=".5" fill="#191919"/><rect x="4" y="5" width="2.5" height="6" rx=".5" fill="#191919"/><rect x="8" y="2.5" width="2.5" height="8.5" rx=".5" fill="#191919"/><rect x="12" y="0" width="2.5" height="11" rx=".5" fill="#191919"/></svg><svg width="21" height="10" viewBox="0 0 22 11"><rect x=".5" y=".5" width="18" height="10" rx="2" stroke="#191919" fill="none"/><rect x="2" y="2" width="14" height="7" rx="1" fill="#191919"/><rect x="19.5" y="3.5" width="2" height="4" rx=".8" fill="#191919"/></svg></span></div>
  <div class="nav"><div class="nb"></div><div class="nav-t" id="main-t">微信</div><button class="nb r" id="btn-top-plus" aria-label="新建"></button></div>
  <div class="main">
    <div class="pane on" id="p-chats"><div class="srch"><div class="srch-b"><span id="ic-s1"></span><input id="q-chat" placeholder="搜索聊天记录或日期（如 8月19日）"></div></div><div id="home-hits" style="display:none"></div><div class="list" id="chat-list"></div></div>
    <div class="pane" id="p-contacts"><div class="srch"><div class="srch-b"><span id="ic-s2"></span><input id="q-cnt" placeholder="搜索联系人"></div></div><div class="cell ni" id="btn-add-cnt" style="background:#fff;border-bottom:.5px solid var(--ln)"><div class="cl"><div class="av sm" style="background:var(--or);color:#fff" id="ic-addu"></div><span>添加联系人</span></div></div><div class="sec">群聊</div><div class="list" id="grp-list"></div><div class="sec">通讯录好友</div><div class="list" id="cnt-list"></div></div>
    <div class="pane" id="p-discover"><div class="grp" style="margin-top:8px"><div class="cell" id="btn-pyq"><div class="cl"><span id="ic-pyq"></span><span>朋友圈</span></div><div class="cr"><div class="av sm" style="width:28px;height:28px" id="disc-av"></div><span id="ic-a1"></span></div></div></div><div class="grp"><div class="cell" id="btn-shop"><div class="cl"><span id="ic-shop"></span><span>精选好物商店</span></div><div class="cr"><span style="color:var(--tb)">24款现货</span><span id="ic-a2"></span></div></div><div class="cell" id="btn-god-grp"><div class="cl"><span id="ic-god"></span><span>顺义驻京办（上帝视角）</span></div><div class="cr"><span>旁观模式</span><span id="ic-a3"></span></div></div></div></div>
    <div class="pane" id="p-me"><div class="meh" id="btn-me-prof"><div class="av lg" id="me-av"></div><div style="flex:1;min-width:0"><div style="font-size:19px;font-weight:600" id="me-nm"></div><div style="font-size:13px;color:var(--sub);margin-top:4px" id="me-wx"></div></div><span id="ic-a4"></span></div><div class="grp"><div class="cell" id="btn-wallet"><div class="cl"><span id="ic-wal"></span><span>服务（钱包）</span></div><div class="cr"><span id="me-bal"></span><span id="ic-a5"></span></div></div><div class="cell" id="btn-bag"><div class="cl"><span id="ic-bag"></span><span>我的背包</span></div><div class="cr"><span id="me-bag-n"></span><span id="ic-a6"></span></div></div><div class="cell" id="btn-fav"><div class="cl"><span id="ic-fav"></span><span>收藏夹</span></div><div class="cr"><span id="me-fav-n"></span><span id="ic-a7"></span></div></div></div><div class="grp"><div class="cell" id="btn-stk-mgr"><div class="cl"><span id="ic-stk"></span><span>表情包管理</span></div><div class="cr"><span id="me-stk-n"></span><span id="ic-a8"></span></div></div><div class="cell" id="btn-pyq-cfg"><div class="cl"><span id="ic-pcfg"></span><span>朋友圈与聊天偏好</span></div><div class="cr"><span id="me-mut"></span><span id="ic-a9"></span></div></div><div class="cell" id="btn-api"><div class="cl"><span id="ic-api"></span><span>API 设置（文字/生图/语音）</span></div><div class="cr"><span id="me-api"></span><span id="ic-a10"></span></div></div><div class="cell" id="btn-bak"><div class="cl"><span id="ic-bak"></span><span>同步与安全备份</span></div><div class="cr"><span>检测/导出</span><span id="ic-a11"></span></div></div></div></div>
  </div>
  <div class="tabbar" id="tabbar"></div>
  <div class="subpage" id="sp-chat"><div class="sub-top"><div class="nav"><button class="nb" id="chat-bk"></button><div class="nav-t" id="chat-t"></div><button class="nb r" id="chat-more"></button></div></div><div class="env-bar" id="env-bar" style="display:none"><span id="env-l"></span><span id="env-r"></span></div><div class="god-tip" id="god-tip" style="display:none">上帝视角旁观群聊 · 你不在此群通讯录中，仅作观察</div><div class="chat-msgs" id="chat-msgs"></div><div class="cfoot"><div class="qbar" id="qbar"><span id="qbar-t" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1"></span><button id="qbar-x" style="border:0;background:none;color:#888;cursor:pointer;padding-left:8px">取消</button></div><div class="mbar" id="mbar"><button id="mb-copy">合并复制</button><button id="mb-fav">收藏</button><button id="mb-del" style="color:var(--rd)">删除</button><button id="mb-x" style="color:var(--sub)">取消</button></div><div class="ibar" id="ibar"><button class="ibtn" id="btn-v-toggle" style="display:none" aria-label="语音"></button><textarea id="ctext" rows="1" placeholder="发消息..."></textarea><button id="vcompose">点击发送语音</button><button id="csend">发送</button><button class="ibtn" id="btn-stk-toggle" aria-label="表情"></button><button class="ibtn" id="btn-plus" aria-label="更多"></button></div><div class="stk-panel" id="stk-panel"></div><div class="drawer" id="drawer"></div></div></div>
  <div class="subpage" id="sp-hist"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-hist"></button><div class="nav-t" id="hist-t">查找聊天记录</div><div class="nb r"></div></div></div><div class="main"><div class="srch"><div class="srch-b"><span id="ic-s3"></span><input id="hist-kw" placeholder="搜索聊天内容"></div></div><div class="sec">按真实剧情日期快速定位</div><div class="dpills" id="hist-pills"></div><div class="sec">消息预览（点击精准跳转）</div><div id="hist-list"></div></div></div>
  <div class="subpage" id="sp-ginfo"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-ginfo"></button><div class="nav-t">聊天信息</div><div class="nb r"></div></div></div><div class="main" id="ginfo-body"></div></div>
  <div class="subpage" id="sp-prof"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-prof"></button><div class="nav-t" id="prof-t">详细资料</div><div class="nb r"></div></div></div><div class="main" id="prof-body"></div></div>
  <div class="subpage" id="sp-pyq"><div class="pyq-nav" id="pyq-nav"><button class="pyq-nb" id="pyq-gear" aria-label="设置"></button><button class="pyq-nb" id="pyq-cam" aria-label="发动态"></button></div><div class="pyq-scr" id="pyq-scr"><div class="pyq-cov" id="pyq-cov"><div class="pyq-self"><div class="pyq-snm" id="pyq-snm"></div><div class="pyq-sav" id="pyq-sav"></div></div></div><div class="pyq-bar"><div class="pyq-sbar" id="pyq-sbar"></div><button class="pyq-ref" id="pyq-ref">刷新动态</button></div><div id="pyq-list" style="padding-bottom:34px"></div></div><div class="pyq-cb" id="pyq-cb"><input id="pyq-ci" placeholder="评论"><button id="pyq-cs">发送</button></div></div>
  <div class="subpage" id="sp-pub"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-pub">取消</button><div class="nav-t">发布动态</div><button class="nb pri" id="pub-go">发表</button></div></div><div class="main" id="pub-body"></div></div>
  <div class="subpage" id="sp-shop"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-shop"></button><div class="nav-t">精选好物商店</div><button class="nb r" id="shop-cart-btn" style="font-size:13px;color:var(--tb)">购物车</button></div></div><div class="shop-tabs" id="shop-tabs"></div><div class="main" id="shop-body"></div></div>
  <div class="subpage" id="sp-bag"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-bag"></button><div class="nav-t">我的背包</div><div class="nb r"></div></div></div><div class="main" id="bag-body"></div></div>
  <div class="subpage" id="sp-fav"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-fav"></button><div class="nav-t">收藏夹</div><div class="nb r"></div></div></div><div class="main" id="fav-body"></div></div>
  <div class="subpage" id="sp-stk"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-stk"></button><div class="nav-t">表情包管理</div><button class="nb pri" id="stk-add-grp">新建分组</button></div></div><div class="main" id="stk-body"></div></div>
  <div class="subpage" id="sp-wallet"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-wallet"></button><div class="nav-t">钱包</div><div class="nb r"></div></div></div><div class="main" id="wal-body"></div></div>
  <div class="subpage" id="sp-api"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-api"></button><div class="nav-t">API 设置（文字/生图/语音）</div><div class="nb r"></div></div></div><div class="main" style="padding:12px" id="api-body"></div></div>
  <div class="subpage" id="sp-bak"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-bak"></button><div class="nav-t">同步与安全备份</div><div class="nb r"></div></div></div><div class="main" style="padding:12px" id="bak-body"></div></div>
  <div class="subpage" id="sp-pyqcfg"><div class="sub-top"><div class="nav"><button class="nb" data-cl="sp-pyqcfg"></button><div class="nav-t">朋友圈与聊天偏好</div><div class="nb r"></div></div></div><div class="main" style="padding:12px" id="pyqcfg-body"></div></div>
  <div class="ctx" id="ctx"></div>
  <div class="mask" id="mask"><div class="mdl"><div class="mdl-h" id="mdl-h"></div><div class="mdl-b" id="mdl-b"></div><div class="mdl-f"><button class="no" id="mdl-no">取消</button><button class="ok" id="mdl-ok">确定</button></div></div></div>
  <div class="lbox" id="lbox"><img id="lbox-i" src="" alt=""><div class="lbox-acts"><button id="lbox-save">保存图片</button><button id="lbox-close">关闭</button></div></div>
  <div class="toast" id="toast"></div>
</div>`;

  const $=id=>document.getElementById(id);
  const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uid=p=>(p||'m')+'_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,6);
  const fm=n=>'¥'+Number(n||0).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
  const p2=n=>String(n).padStart(2,'0');
  const SKEY='wx_mm_v9',AKEY='wx_mm_v9_api',MEM={};
  let lsOk=true;try{localStorage.setItem('__wxt','1');localStorage.removeItem('__wxt')}catch(e){lsOk=false}
  const rd=k=>{try{return localStorage.getItem(k)}catch(e){return MEM[k]||null}};
  const wr=(k,v)=>{MEM[k]=v;try{localStorage.setItem(k,v);return true}catch(e){lsOk=false;return false}};

  function mkSvg(body,w=22,h=22,c='currentColor',sw=1.75){return `<svg width="${w}" height="${h}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`}
  const IC={
    back:mkSvg('<polyline points="15 18 9 12 15 6"/>',21,21,'currentColor',2),
    more:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
    srch:mkSvg('<circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/>',15,15,'#B2B2B2',2),
    arr:mkSvg('<polyline points="9 18 15 12 9 6"/>',15,15,'#B2B2B2',2),
    plusC:mkSvg('<circle cx="12" cy="12" r="9.2"/><line x1="12" y1="7.5" x2="12" y2="16.5"/><line x1="7.5" y1="12" x2="16.5" y2="12"/>',24,24,'#191919',1.65),
    smile:mkSvg('<circle cx="12" cy="12" r="9.2"/><path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2"/><line x1="9" y1="9.5" x2="9.01" y2="9.5" stroke-width="2.4"/><line x1="15" y1="9.5" x2="15.01" y2="9.5" stroke-width="2.4"/>',24,24,'#191919',1.6),
    voice:mkSvg('<circle cx="12" cy="12" r="9.2"/><path d="M9.5 9.5a3.5 3.5 0 0 1 0 5M12.5 7.5a6 6 0 0 1 0 9"/><circle cx="7.2" cy="12" r=".9" fill="#191919"/>',24,24,'#191919',1.6),
    kbd:mkSvg('<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M6 9h2M10 9h2M14 9h2M18 9h.01M6 12h2M10 12h2M14 12h2M18 12h.01M8 15h8"/>',24,24,'#191919',1.6),
    addU:mkSvg('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/>',20,20,'#fff',2),
    chat:mkSvg('<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/>',23,23,'currentColor',1.8),
    cnt:mkSvg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',23,23,'currentColor',1.8),
    disc:'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><polygon points="10,10 15.6,8.4 14,14 8.4,15.6" fill="currentColor" stroke="none"/></svg>',
    me:mkSvg('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',23,23,'currentColor',1.8),
    pyq:mkSvg('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 9m0 0a9 9 0 0 1 7.8 4.5M12 12a9 9 0 0 1-7.8 4.5"/>',21,21,'#3B82F6',1.8),
    shop:mkSvg('<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',21,21,'#FF5000',1.8),
    god:mkSvg('<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',21,21,'#FA9D3B',1.8),
    wal:mkSvg('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M16 14h2"/>',21,21,'#07C160',1.8),
    bag:mkSvg('<rect x="4" y="7" width="16" height="14" rx="2"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/>',21,21,'#FF5000',1.8),
    fav:mkSvg('<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',21,21,'#FA9D3B',1.8),
    gear:mkSvg('<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',22,22,'#FFFFFF',1.9),
    cam:mkSvg('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',23,23,'#FFFFFF',1.9),
    img:mkSvg('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><polyline points="21 15 16 10 6 20"/>',23,23,'#333',1.6),
    live:mkSvg('<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.5" cy="8.5" r="1"/>',23,23,'#576B95',1.6),
    rp:mkSvg('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9c5 3 11 3 16 0"/><circle cx="12" cy="11" r="2.2"/>',23,23,'#E85D4A',1.6),
    tf:mkSvg('<polyline points="17 2 21 6 17 10"/><line x1="3" y1="6" x2="21" y2="6"/><polyline points="7 22 3 18 7 14"/><line x1="21" y1="18" x2="3" y2="18"/>',23,23,'#333',1.7),
    gift:mkSvg('<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',23,23,'#FF5000',1.6),
    loc:mkSvg('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',22,22,'#333',1.6),
    locSm:mkSvg('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',11.5,11.5,'#999',2),
    music:mkSvg('<circle cx="7" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M10 18V6l10-2v12"/>',23,23,'#D43C33',1.7),
    dice:mkSvg('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.3"/><circle cx="16" cy="8" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="8" cy="16" r="1.3"/><circle cx="16" cy="16" r="1.3"/>',22,22,'#333',1.7),
    copy:mkSvg('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',22,22,'#333',1.6),
    multi:mkSvg('<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',22,22,'#333',1.6),
    wait:mkSvg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h8M8 13h5"/>',23,23,'#07C160',1.7),
    dots:'<svg width="15" height="10" viewBox="0 0 24 12" fill="#576B95"><circle cx="7" cy="6" r="2.5"/><circle cx="17" cy="6" r="2.5"/></svg>',
    hrt:mkSvg('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/>',13,13,'#576B95',2),
    api:mkSvg('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',21,21,'#FA9D3B',1.8),
    bak:mkSvg('<path d="M21 12a9 9 0 0 1-9 9 9.7 9.7 0 0 1-6.7-2.7L3 16"/><path d="M3 21v-5h5M3 12a9 9 0 0 1 9-9 9.7 9.7 0 0 1 6.7 2.7L21 8"/><path d="M21 3v5h-5"/>',21,21,'#576B95',1.8),
    chk:mkSvg('<polyline points="20 6 9 17 4 12"/>',12,12,'#fff',3)
  };
  function diceSvg(n){const P={1:[[18,18]],2:[[10,10],[26,26]],3:[[10,10],[18,18],[26,26]],4:[[10,10],[26,10],[10,26],[26,26]],5:[[10,10],[26,10],[18,18],[10,26],[26,26]],6:[[10,9],[26,9],[10,18],[26,18],[10,27],[26,27]]};return `<svg width="36" height="36" viewBox="0 0 36 36"><rect x="1" y="1" width="34" height="34" rx="6" fill="#fff" stroke="#DDD"/>${(P[n]||P[1]).map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="3.2" fill="${n===1||n===4?'#D93025':'#222'}"/>`).join('')}</svg>`}
  function avSvg(name){const pal=[['#DCE7F5','#2F5278'],['#EFE3E7','#7A4252'],['#E1EEE4','#366442'],['#F2EBD9','#6E552F'],['#E7E4F4','#4A3E7A'],['#E0EFF0','#2D5F66'],['#F4E6DD','#7C4B32']];const s=String(name||'?'),ch=s.slice(0,1);let h=0;for(let i=0;i<s.length;i++)h=(h+s.charCodeAt(i))%pal.length;return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${pal[h][0]}"/><text x="50" y="63" text-anchor="middle" font-size="40" font-weight="600" fill="${pal[h][1]}" font-family="PingFang SC,Microsoft YaHei,sans-serif">${E(ch)}</text></svg>`}

  const DEFAULT_GOODS=[
    {id:'g1',cat:'摄影',name:'徕卡 50mm f/1.4 ASPH',price:32800},{id:'g2',cat:'摄影',name:'哈苏 X2D 100C 机身',price:54900},
    {id:'g3',cat:'摄影',name:'索尼 70-200 GM II 长焦',price:18999},{id:'g4',cat:'摄影',name:'柯达 Portra 400 五卷装',price:580},
    {id:'g5',cat:'穿搭',name:'MiuMiu 格纹百褶短裙',price:9600},{id:'g6',cat:'穿搭',name:'Acne 宽松做旧印花短袖',price:2450},
    {id:'g7',cat:'穿搭',name:'Prada 厚底乐福皮鞋',price:8900},{id:'g8',cat:'穿搭',name:'Loro Piana 羊绒开衫',price:14800},
    {id:'g9',cat:'美妆',name:'海蓝之谜精萃水 150ml',price:1280},{id:'g10',cat:'美妆',name:'YSL 粉气垫 B10',price:680},
    {id:'g11',cat:'美妆',name:'Byredo 白茶淡香水 100ml',price:1950},{id:'g12',cat:'美妆',name:'TF 细管唇膏 16号',price:420},
    {id:'g13',cat:'甜品',name:'十三香小龙虾豪华双拼',price:268},{id:'g14',cat:'甜品',name:'LadyM 千层蛋糕整只',price:680},
    {id:'g15',cat:'甜品',name:'冰摇杨梅茉莉果茶',price:32},{id:'g16',cat:'甜品',name:'法式马卡龙 12粒礼盒',price:360},
    {id:'g17',cat:'数码',name:'MacBook Pro M4 Max',price:28999},{id:'g18',cat:'数码',name:'索尼 A7R5 备用机',price:25999},
    {id:'g19',cat:'数码',name:'AirPods Max 星光色',price:3999},{id:'g20',cat:'数码',name:'雷克沙 CFexpress 512G',price:1680},
    {id:'g21',cat:'礼物',name:'梵克雅宝四叶草手链',price:36500},{id:'g22',cat:'礼物',name:'卡地亚 Love 素圈对戒',price:19800},
    {id:'g23',cat:'礼物',name:'威士忌麦卡伦 18年',price:3680},{id:'g24',cat:'礼物',name:'爱马仕丝巾方巾 90cm',price:4350}
  ];

  /* 内置默认通讯录、顺义发小(含谢临夔)与3个群聊——彻底避免 WX_DATA 只传 chats 时列表为空 */
  const DEF_CONTACTS = () => [
    {id:'mingzhan',name:'明湛',remark:'明湛',wxid:'ming_zhan',avatar:'',rel:'亲姨表哥·澄湛工作室联合创始人',persona:'性格很刺有个性；公开场合装不认识保护妹妹，私下平等互怼、由着她闹并兜底。称舒楠楠为妈，称舒楚楚为小姨，称姜维国为小姨夫。禁戴眼镜。',stkGroups:['sg_def'],chatPref:{shortBubble:true,voiceFreq:'rare',voiceWhen:'片场收工懒得打字时',stkFreq:'rare',emojiFreq:'off',voiceId:''},imgLock:{look:'26岁中国青年影帝，锋利骨相，黑发短寸利落，无眼镜，宽肩',style:'global',refs:['','',''],locked:false}},
    {id:'songye',name:'宋野',remark:'宋野',wxid:'song_ye_cz',avatar:'',rel:'澄湛工作室合伙人兼总经纪人（男）',persona:'男性，干练直爽，帮忙挂靠媒体证和后台通证。禁女性化细节与眼镜。',stkGroups:['sg_def'],chatPref:{shortBubble:true,voiceFreq:'off',voiceWhen:'',stkFreq:'off',emojiFreq:'off',voiceId:''},imgLock:{look:'短发硬朗男性，藏青西服',style:'global',refs:['','',''],locked:false}},
    {id:'yuanyuan',name:'圆圆',remark:'圆圆',wxid:'yuan_asst',avatar:'',rel:'贴身看管兼追星助手',persona:'原明湛执行助理，现跟随姜初灿跑活动盯现场。',stkGroups:['sg_def'],chatPref:{shortBubble:true,voiceFreq:'rare',voiceWhen:'',stkFreq:'natural',emojiFreq:'natural',voiceId:''},imgLock:{look:'',style:'global',refs:['','',''],locked:false}},
    {id:'shuhenian',name:'舒鹤年',remark:'外公',wxid:'shu_hn',avatar:'',rel:'老外公·舒家家主',persona:'豁达开明，器材收藏隔代传给初灿。',stkGroups:[],imgLock:{look:'',style:'global',refs:['','',''],locked:false}},
    {id:'shunannan',name:'舒楠楠',remark:'大姨',wxid:'shu_nn',avatar:'',rel:'大姨（大舒）·明湛的妈',persona:'舒家执话人兼明家女主人，端庄周正，对初灿十分宠溺。',stkGroups:[],imgLock:{look:'',style:'global',refs:['','',''],locked:false}},
    {id:'mingzhenting',name:'明振廷',remark:'大姨夫',wxid:'ming_zt',avatar:'',rel:'大姨夫·明湛的爸·明氏董事长',persona:'面冷心软，对初灿温和纵容。',stkGroups:[],imgLock:{look:'',style:'global',refs:['','',''],locked:false}},
    {id:'shuchuchu',name:'舒楚楚',remark:'妈妈',wxid:'shu_cc',avatar:'',rel:'妈妈（小舒）·明湛的小姨',persona:'天真烂漫，活泼护女。',stkGroups:['sg_def'],imgLock:{look:'',style:'global',refs:['','',''],locked:false}},
    {id:'jiangweiguo',name:'姜维国',remark:'爸爸',wxid:'jiang_wg',avatar:'',rel:'爸爸（老姜）·明湛的小姨夫',persona:'高端酒业与中欧贸易，宠妻护女。',stkGroups:[],imgLock:{look:'',style:'global',refs:['','',''],locked:false}},
    {id:'mingrong',name:'明荣',remark:'大表哥',wxid:'ming_rong',avatar:'',rel:'大表哥（亲姨表哥）',persona:'稳重寡言，在明氏集团掌管核心业务。',stkGroups:[],imgLock:{look:'',style:'global',refs:['','',''],locked:false}},
    {id:'mingsong',name:'明松',remark:'二表哥',wxid:'ming_song',avatar:'',rel:'二表哥（亲姨表哥）',persona:'常驻海外管分公司，爱跟初灿拌嘴。',stkGroups:['sg_def'],imgLock:{look:'',style:'global',refs:['','',''],locked:false}},
    {id:'chenhe',name:'陈禾',remark:'陈禾',wxid:'chen_he',avatar:'',rel:'圈外发小·宅家游戏搭子',persona:'外向社牛、游戏大神，知道初灿双重身份。',stkGroups:['sg_def'],imgLock:{look:'',style:'global',refs:['','',''],locked:false}},
    {id:'shennianci',name:'沈念慈',remark:'沈念慈',wxid:'shen_nc',avatar:'',rel:'女爱豆·筹备Solo·微博互关',persona:'业务顶级、温柔重情。',stkGroups:['sg_def'],imgLock:{look:'',style:'global',refs:['','',''],locked:false}}
  ];
  const DEF_CAST = () => [
    {id:'xielinkui',name:'谢临夔',avatar:'',rel:'谢式娱乐太子爷·顶流演员兼唱跳歌手',persona:'自然松弛笃定话少、短句、手插裤兜、浅褐眸、白茶烟草香、禁戴眼镜；切入演戏音乐偏执严苛，绝非摆烂废人；尚不知一口小火山是明湛表妹。',stkGroups:[],chatPref:{shortBubble:true,voiceFreq:'off',voiceWhen:'开车或刚睡醒懒得打字时',stkFreq:'off',emojiFreq:'off',voiceId:''},imgLock:{look:'26岁男性，188cm宽肩窄腰，冷白皮，浅褐眼眸，无眼镜，炭黑罗纹背心搭做旧丹宁衬衫',style:'film',refs:['','',''],locked:false}},
    {id:'hezheng',name:'贺征',avatar:'',rel:'贺氏酒店文旅公子·攒局东道主',persona:'八面玲珑，两边交好。'},
    {id:'peishu',name:'裴殊',avatar:'',rel:'裴氏汽车重工公子·GT赛车手',persona:'沉稳克制，跑赛道的狠人。'},
    {id:'jidu',name:'季渡',avatar:'',rel:'季氏传媒电竞公子·乐子人',persona:'嘴欠爱拱火，吃瓜搬运工。'},
    {id:'qinshuyao',name:'秦舒窈',avatar:'',rel:'秦氏当代艺术画廊主理人',persona:'毒舌通透，玩得野。'},
    {id:'shenyuzhou',name:'沈屿洲',avatar:'',rel:'沈氏红圈律所青年合伙人',persona:'冷峻毒舌，法务智囊，不戴眼镜。'},
    {id:'kangyuhuai',name:'康聿怀',avatar:'',rel:'康氏私立医院外科主治医师',persona:'温润有洁癖，不戴眼镜。'}
  ];
  const DEF_GROUPS = () => [
    {id:'grp_family',name:'零花钱紧急救援全家桶',pin:true,god:false,members:['shuhenian','shunannan','shuchuchu','mingzhenting','jiangweiguo','mingrong','mingsong','mingzhan','self']},
    {id:'grp_cz',name:'澄湛内部群',pin:true,god:false,members:['mingzhan','songye','yuanyuan','self']},
    {id:'grp_sy',name:'顺义驻京办',pin:false,god:true,members:['xielinkui','mingzhan','hezheng','peishu','jidu','qinshuyao','shenyuzhou','kangyuhuai']}
  ];
  const DEF_CHATS = () => ({
    mingzhan:[
      {id:'mz1',sender:'self',type:'text',text:'我来你公寓了，晚上给我带小龙虾回来！不许回来太晚！',date:'2026-08-19',tm:'8月19日 20:03',read:true},
      {id:'mz2',sender:'other',sid:'mingzhan',type:'text',text:'小龙虾自己点外卖 门禁密码没换 别碰我书房的东西',date:'2026-08-19',tm:'20:06',read:true},
      {id:'mz3',sender:'other',sid:'mingzhan',type:'text',text:'周日城北炽野音乐节后台通证让宋野找程牧拿了，让圆圆给你送老宅去。',date:'2026-08-20',tm:'8月20日 22:38',read:true}
    ],
    grp_family:[
      {id:'gf1',sender:'self',type:'text',text:'快来看看！！明湛一个月就给我两万！！两万块够买根什么镜头',date:'2026-08-19',tm:'8月19日 20:12',read:true},
      {id:'gf2',sender:'other',sid:'shuchuchu',type:'text',text:'两万？！姐，你快管管你家老三！',date:'2026-08-19',tm:'20:12',read:true},
      {id:'gf3',sender:'other',sid:'shunannan',type:'text',text:'我的副卡一直在你那儿，随便刷。回头我找他算账。',date:'2026-08-19',tm:'20:13',read:true},
      {id:'gf4',sender:'other',sid:'jiangweiguo',type:'rp',amount:2000,note:'先拿去买糖吃',rpMode:'single',opened:true,date:'2026-08-19',tm:'20:13',read:true}
    ],
    grp_cz:[
      {id:'gc1',sender:'other',sid:'songye',type:'text',text:'全区后台工作证和两枚VIP高台手环搞定了，明天圆圆取了送老宅。',date:'2026-08-21',tm:'8月21日 11:05',read:true},
      {id:'gc2',sender:'other',sid:'yuanyuan',type:'text',text:'电池卡全满了，花露水也带了两瓶，我就在B区分岔口等你！',date:'2026-08-23',tm:'8月23日 18:45',read:true}
    ],
    grp_sy:[
      {id:'gs1',sender:'other',sid:'jidu',type:'text',text:'临夔今晚炽野压轴真不垫音？听说《冷灰》桥段砍了合成器。',date:'2026-08-23',tm:'8月23日 18:52',read:true},
      {id:'gs2',sender:'other',sid:'xielinkui',type:'text',text:'嗯。',date:'2026-08-23',tm:'18:55',read:true}
    ]
  });

  const FREQ_LBL={off:'关闭',rare:'偶尔',natural:'自然',high:'高频'};
  const DEF_CHAT_CFG={voiceEnabled:false,shortBubble:true,voiceFreq:'off',voiceWhen:'开车、刚睡醒、双手忙或懒得打字时发；平时打字',stkFreq:'rare',emojiFreq:'natural'};
  const getCCfg=()=>Object.assign({},DEF_CHAT_CFG,S.chatCfg||{});
  const getCPref=p=>Object.assign({shortBubble:true,voiceFreq:'off',voiceWhen:'',stkFreq:'off',emojiFreq:'off',voiceId:''},(p&&p.chatPref)||{});

  const ext = W.WX_DATA || {};
  function mkBase(){
    return {
      saveName: ext.saveName || '炽野音乐节·2026.08.23',
      clock: ext.clock || {date:'2026-08-23',time:'19:02',auto:true},
      env: ext.env || [],
      scene: ext.scene || '',
      profile: Object.assign({name:'姜初灿',wxid:'volcano_jcc',avatar:'',chatBg:'',cover:'',persona:'舒/明/姜三家唯一女孩，爱尔兰归国，追星账号「一口小火山」'}, ext.profile || {}),
      wallet: ext.wallet || {balance:3000.00,ledger:[{id:'l1',title:'亲密付支出-镜头配件（额度20000）',time:'2026-08-01 10:20',amount:17000,type:'minus'}]},
      goods: DEFAULT_GOODS.slice(), cart:[], bag:[], favs:[],
      stkGroups: [{id:'sg_def',name:'日常萌梗',items:[{id:'st1',label:'暗中观察',url:''},{id:'st2',label:'略略略',url:''},{id:'st3',label:'给我打钱',url:''},{id:'st4',label:'吃瓜',url:''}]}],
      pyqCfg: {onlyMutual:true,genCount:5},
      chatCfg: Object.assign({}, DEF_CHAT_CFG),
      sharePref: {fmt:'summary',withTime:true},
      contacts: (Array.isArray(ext.contacts) && ext.contacts.length) ? ext.contacts : DEF_CONTACTS(),
      cast: (Array.isArray(ext.cast) && ext.cast.length) ? ext.cast : DEF_CAST(),
      groups: (Array.isArray(ext.groups) && ext.groups.length) ? ext.groups : DEF_GROUPS(),
      pins: ext.pins || {mingzhan:true},
      chats: DEF_CHATS(),
      moments: Array.isArray(ext.moments) ? ext.moments : []
    };
  }
  let S = (function(){
    const r = rd(SKEY);
    if (r) { try { const p = JSON.parse(r); if (p && typeof p === 'object') return p; } catch(e){} }
    const d = mkBase(); wr(SKEY, JSON.stringify(d)); return d;
  })();

  /* 自愈：如果旧缓存里 contacts/groups/cast 是空的，立刻补回默认数据 */
  if (!Array.isArray(S.contacts) || !S.contacts.length) S.contacts = DEF_CONTACTS();
  if (!Array.isArray(S.cast) || !S.cast.length) S.cast = DEF_CAST();
  if (!Array.isArray(S.groups) || !S.groups.length) S.groups = DEF_GROUPS();
  if (!S.chats || typeof S.chats !== 'object') S.chats = DEF_CHATS();
  if (!Array.isArray(S.moments)) S.moments = [];
  if (!Array.isArray(S.goods) || !S.goods.length) S.goods = DEFAULT_GOODS.slice();
  if (!Array.isArray(S.stkGroups) || !S.stkGroups.length) S.stkGroups = [{id:'sg_def',name:'日常萌梗',items:[{id:'st1',label:'暗中观察',url:''}]}];
  if (!S.pins) S.pins = {mingzhan:true};
  if (!S.profile) S.profile = {name:'姜初灿',wxid:'volcano_jcc',avatar:'',chatBg:'',cover:''};
  if (!S.wallet) S.wallet = {balance:3000.00,ledger:[]};
  if (!S.pyqCfg) S.pyqCfg = {onlyMutual:true,genCount:5};
  if (!S.sharePref) S.sharePref = {fmt:'summary',withTime:true};
  S.chatCfg = Object.assign({}, DEF_CHAT_CFG, S.chatCfg || {});

  /* 增量合并 AI 传进来的 WX_DATA（不丢旧消息/旧收藏） */
  if (ext && typeof ext === 'object') {
    if (ext.saveName) S.saveName = ext.saveName;
    if (ext.clock) S.clock = Object.assign(S.clock || {}, ext.clock);
    if (ext.scene) S.scene = ext.scene;
    if (Array.isArray(ext.env)) S.env = ext.env;
    if (Array.isArray(ext.contacts)) ext.contacts.forEach(c => { if (c && c.id && !S.contacts.find(x => x.id === c.id)) S.contacts.push(c); });
    if (Array.isArray(ext.cast)) ext.cast.forEach(c => { if (c && c.id && !S.cast.find(x => x.id === c.id)) S.cast.push(c); });
    if (Array.isArray(ext.groups)) ext.groups.forEach(g => { if (g && g.id && !S.groups.find(x => x.id === g.id)) S.groups.push(g); });
    if (ext.chats && typeof ext.chats === 'object') {
      Object.keys(ext.chats).forEach(cid => {
        if (!S.chats[cid]) S.chats[cid] = [];
        const seen = new Set(S.chats[cid].map(m => m.id));
        (ext.chats[cid] || []).forEach(m => { if (m && m.id && !seen.has(m.id)) S.chats[cid].push(m); });
        // 如果 AI 传了一个新的聊天 key 但不在 contacts/groups 里，也确保不会空白消失（自动归为临时联系人）
        if (!S.contacts.find(x => x.id === cid) && !S.groups.find(x => x.id === cid) && cid !== 'xielinkui') {
          const castP = S.cast.find(x => x.id === cid);
          S.contacts.push({id:cid,name:castP?castP.name:cid,remark:castP?castP.name:cid,wxid:'wx_'+cid,avatar:'',rel:castP?castP.rel:'聊天对象',persona:castP?castP.persona:'',stkGroups:[],imgLock:{look:'',style:'global',refs:['','',''],locked:false}});
        }
      });
    }
    if (Array.isArray(ext.moments)) {
      const seenP = new Set(S.moments.map(p => p.id));
      ext.moments.forEach(p => { if (p && p.id && !seenP.has(p.id)) S.moments.unshift(p); });
    }
    wr(SKEY, JSON.stringify(S));
  }

  const DEF_API={txt:{url:'',key:'',model:''},img:{mode:'openai',openai:{url:'',key:'',model:'dall-e-3'},nai:{url:'',key:'',model:'nai-diffusion-3'},prompt:'candid 35mm film photo, natural lighting, no glasses',sceneChat:true,scenePyq:true},tts:{url:'https://api.minimaxi.com/v1/t2a_v2',groupId:'',key:'',model:'speech-02-hd',voiceId:'male-qn-qingse'}};
  let API=(function(){const r=rd(AKEY);if(r){try{const p=JSON.parse(r);return{txt:Object.assign({},DEF_API.txt,p.txt),img:Object.assign({},DEF_API.img,p.img),tts:Object.assign({},DEF_API.tts,p.tts)}}catch(e){}}return JSON.parse(JSON.stringify(DEF_API))})();
  const sv=()=>wr(SKEY,JSON.stringify(S)),svApi=()=>wr(AKEY,JSON.stringify(API));

  let curChat=null,quote=null,mdlOk=null,ctxMid=null,multiMode=false,multiSel=new Set(),voiceMode=false,avTarget=null,refTarget=null,stkGrpSel='sg_def',shopCat='全部',pyqPop=null,pyqCmtPid=null,pyqCmtTo='',pubImgs=[],pubLoc='',pubNotif=[],lboxSrc='',liveSwapId=null,curAudio=null;

  function toast(m,ms=1900){const e=$('toast');e.textContent=m;e.style.display='block';clearTimeout(e._t);e._t=setTimeout(()=>e.style.display='none',ms)}
  function modal(t,html,okFn,noC){$('mdl-h').textContent=t;$('mdl-b').innerHTML=html;$('mdl-no').style.display=noC?'none':'block';mdlOk=okFn||null;$('mask').classList.add('on')}
  function closeM(){$('mask').classList.remove('on');mdlOk=null}
  $('mdl-no').onclick=closeM;$('mdl-ok').onclick=()=>{if(mdlOk){if(!mdlOk())closeM()}else closeM()};
  function copySafe(str,msg){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(str).then(()=>toast(msg||'已复制')).catch(()=>fbCopy(str,msg))}else fbCopy(str,msg)}
  function fbCopy(str,msg){const t=document.createElement('textarea');t.value=str;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();try{document.execCommand('copy');toast(msg||'已复制')}catch(e){toast('请长按文本框手动复制')}t.remove()}
  function compImg(f,max,cb){const r=new FileReader();r.onload=e=>{const im=new Image();im.onload=()=>{let w=im.width,h=im.height;if(w>max||h>max){if(w>h){h=Math.round(h*max/w);w=max}else{w=Math.round(w*max/h);h=max}}const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);cb(c.toDataURL('image/jpeg',.8))};im.onerror=()=>cb(e.target.result);im.src=e.target.result};r.readAsDataURL(f)}

  const getP=id=>id==='self'?{id:'self',name:S.profile.name,avatar:S.profile.avatar}:(S.contacts.find(x=>x.id===id)||S.cast.find(x=>x.id===id)||{id,name:id,avatar:''});
  const getG=id=>S.groups.find(g=>g.id===id);
  const isG=id=>!!getG(id);
  const isFr=id=>id==='self'||S.contacts.some(c=>c.id===id);
  const avEl=(p,cls)=>`<div class="av ${cls||''}">${p&&p.avatar?`<img src="${p.avatar}">`:avSvg(p?p.name:'?')}</div>`;
  const grpAv=g=>{const ms=g.members.slice(0,9);return `<div class="g-av ${ms.length<=4?'g2':'g3'}">${ms.map(id=>{const p=getP(id);return `<div>${p.avatar?`<img src="${p.avatar}">`:avSvg(p.name)}</div>`}).join('')}</div>`};
  const getClk=()=>{const [y,mo,da]=(S.clock.date||'2026-08-23').split('-').map(Number),[h,m]=(S.clock.time||'19:02').split(':').map(Number);return new Date(y,mo-1,da,h,m,0)};
  const dLabel=d=>{if(!d)return '未知';const [,mo,da]=String(d).split('-');return da?`${Number(mo)}月${Number(da)}日`:d};
  const mkStamp=cid=>{const dt=getClk(),d=`${dt.getFullYear()}-${p2(dt.getMonth()+1)}-${p2(dt.getDate())}`,hm=`${p2(dt.getHours())}:${p2(dt.getMinutes())}`,a=S.chats[cid]||[],l=a[a.length-1];return{date:d,tm:(!l||l.date!==d)?`${dt.getMonth()+1}月${dt.getDate()}日 ${hm}`:hm}};
  setInterval(()=>{if(S.clock&&S.clock.auto){const d=getClk();d.setMinutes(d.getMinutes()+1);S.clock.date=`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;S.clock.time=`${p2(d.getHours())}:${p2(d.getMinutes())}`;sv();updHead()}},60000);

  function prevOf(m,cid){
    if(!m)return '';if(m.recalled)return m.sender==='self'?'你撤回了一条消息':'撤回了一条消息';
    const pre=cid&&isG(cid)&&m.sid?getP(m.sid).name+': ':'';
    if(m.type==='image')return pre+'[图片]';if(m.type==='sticker')return pre+'[表情] '+(m.label||'');
    if(m.type==='voice')return pre+`[语音] ${m.duration||4}"`;
    if(m.type==='live')return pre+'[随拍] '+(m.desc||'');if(m.type==='rp')return pre+'[红包] '+(m.note||'恭喜发财');
    if(m.type==='tf')return pre+'[转账] '+fm(m.amount);if(m.type==='pay')return pre+'[代付] '+(m.itemName||'好物');
    if(m.type==='loc')return pre+'[位置] '+(m.locName||'');if(m.type==='music')return pre+'[音乐] '+(m.title||'');
    if(m.type==='dice')return pre+`[骰子 ${m.val}点]`;return pre+(m.text||m.x||'');
  }
  function ep(u){u=(u||'').trim().replace(/\/+$/,'');if(!u)return'';if(!u.endsWith('/chat/completions'))u+=(u.endsWith('/v1')||u.endsWith('/v1beta/openai'))?'/chat/completions':'/v1/chat/completions';return u}

  async function playTTS(text,voiceId,onStart,onEnd){
    const t=API.tts||{};
    if(!t.key||!t.groupId){toast('未填 MiniMax Key/GroupId（长按气泡可点「转文字」）',2300);return false}
    try{
      if(curAudio){curAudio.pause();curAudio=null}
      toast('正在合成真声...',1200);
      const u=`${(t.url||'https://api.minimaxi.com/v1/t2a_v2').replace(/\/+$/,'')}?GroupId=${encodeURIComponent(t.groupId)}`;
      const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+t.key},body:JSON.stringify({model:t.model||'speech-02-hd',text:String(text||'').slice(0,260),stream:false,voice_setting:{voice_id:voiceId||t.voiceId||'male-qn-qingse',speed:0.95,vol:1,pitch:0},audio_setting:{sample_rate:32000,bitrate:128000,format:'mp3'}})});
      if(!r.ok)throw new Error('HTTP '+r.status);
      const j=await r.json();
      if(j.base_resp&&j.base_resp.status_code!==0)throw new Error(j.base_resp.status_msg||('错误码 '+j.base_resp.status_code));
      const raw=j.data&&j.data.audio;if(!raw)throw new Error('未返回音频');
      let src=raw;
      if(!/^https?:|^data:/i.test(raw)){const bs=new Uint8Array(raw.length/2);for(let i=0;i<bs.length;i++)bs[i]=parseInt(raw.substr(i*2,2),16);src=URL.createObjectURL(new Blob([bs],{type:'audio/mpeg'}))}
      curAudio=new Audio(src);if(onStart)onStart();
      curAudio.onended=curAudio.onerror=()=>{if(onEnd)onEnd();curAudio=null};
      await curAudio.play();return true;
    }catch(e){if(onEnd)onEnd();toast('语音合成失败：'+e.message,2800);return false}
  }

  $('btn-top-plus').innerHTML=IC.plusC;$('ic-s1').innerHTML=IC.srch;$('ic-s2').innerHTML=IC.srch;$('ic-s3').innerHTML=IC.srch;
  $('ic-addu').innerHTML=IC.addU;$('ic-pyq').innerHTML=IC.pyq;$('ic-shop').innerHTML=IC.shop;$('ic-god').innerHTML=IC.god;
  $('ic-wal').innerHTML=IC.wal;$('ic-bag').innerHTML=IC.bag;$('ic-fav').innerHTML=IC.fav;$('ic-stk').innerHTML=IC.smile;
  $('ic-pcfg').innerHTML=IC.pyq;$('ic-api').innerHTML=IC.api;$('ic-bak').innerHTML=IC.bak;
  for(let i=1;i<=11;i++)$('ic-a'+i).innerHTML=IC.arr;
  $('chat-bk').innerHTML=IC.back;$('chat-more').innerHTML=IC.more;$('btn-v-toggle').innerHTML=IC.voice;$('btn-stk-toggle').innerHTML=IC.smile;$('btn-plus').innerHTML=IC.plusC;
  $('pyq-gear').innerHTML=IC.gear;$('pyq-cam').innerHTML=IC.cam;
  document.querySelectorAll('[data-cl]').forEach(b=>{if(!b.textContent.trim())b.innerHTML=IC.back;b.onclick=()=>$(b.dataset.cl).classList.remove('on')});
  $('tabbar').innerHTML=[['chats','微信',IC.chat],['contacts','通讯录',IC.cnt],['discover','发现',IC.disc],['me','我',IC.me]].map(([k,l,ic],i)=>`<div class="titem ${i===0?'on':''}" data-tab="${k}"><div class="ticon">${ic}${k==='chats'?'<div class="bdg" id="tb-bdg" style="display:none">0</div>':''}</div><span>${l}</span></div>`).join('');
  document.querySelectorAll('.titem').forEach(el=>el.onclick=()=>{
    document.querySelectorAll('.titem').forEach(x=>x.classList.remove('on'));el.classList.add('on');
    const t=el.dataset.tab;document.querySelectorAll('.pane').forEach(p=>p.classList.remove('on'));$('p-'+t).classList.add('on');
    $('main-t').textContent={chats:'微信',contacts:'通讯录',discover:'发现',me:'我'}[t];updHead();
    if(t==='chats')rChats();if(t==='contacts')rContacts();
  });

  function updHead(){
    const [,mo,da]=(S.clock.date||'2026-08-23').split('-');$('st-clk').textContent=`${Number(mo)}月${Number(da)}日 ${S.clock.time}`;
    let un=0;Object.keys(S.chats).forEach(k=>(S.chats[k]||[]).forEach(m=>{if(!m.read&&m.sender==='other'&&!m.recalled)un++}));
    const b=$('tb-bdg');b.style.display=un?'flex':'none';b.textContent=un>99?'99+':un;
    if(document.querySelector('.titem.on')?.dataset.tab==='chats')$('main-t').textContent=un?`微信(${un})`:'微信';
    $('me-av').innerHTML=S.profile.avatar?`<img src="${S.profile.avatar}">`:avSvg(S.profile.name);
    $('me-nm').textContent=S.profile.name;$('me-wx').textContent='微信号：'+S.profile.wxid;
    $('me-bal').textContent=fm(S.wallet.balance);$('me-bag-n').textContent=S.bag.length+' 件';
    $('me-fav-n').textContent=S.favs.length+' 条';$('me-stk-n').textContent=S.stkGroups.reduce((a,g)=>a+g.items.length,0)+' 张';
    const cc=getCCfg();$('me-mut').textContent=`语音${cc.voiceEnabled?'开':'关'} · ${S.pyqCfg.onlyMutual?'共同好友':'全看'}`;
    $('me-api').textContent=API.txt.url&&API.txt.key&&API.txt.model?API.txt.model:'手动免费模式';
    $('btn-v-toggle').style.display=cc.voiceEnabled?'flex':'none';
    if(!cc.voiceEnabled&&voiceMode){voiceMode=false;$('ctext').style.display='block';$('vcompose').style.display='none';$('btn-v-toggle').innerHTML=IC.voice}
    const lm=S.moments[0],la=lm?getP(lm.authorId):S.profile;$('disc-av').innerHTML=la.avatar?`<img src="${la.avatar}">`:avSvg(la.name);
  }

  function rChats(kw=''){
    const k=kw.trim().toLowerCase(),hitsBox=$('home-hits');
    if(k){
      const hits=[];[...S.groups.map(g=>({id:g.id,name:g.name})),...S.contacts.map(c=>({id:c.id,name:c.remark||c.name}))].forEach(ch=>{(S.chats[ch.id]||[]).forEach(m=>{if(m.recalled)return;const s=(prevOf(m,ch.id)+' '+(m.tm||'')+' '+(m.date||'')+' '+dLabel(m.date)).toLowerCase();if(s.includes(k))hits.push({ch,m})})});
      hitsBox.style.display='block';hitsBox.innerHTML=hits.length?`<div class="sec">匹配聊天记录 / 日期 (${hits.length})</div>`+hits.slice(0,20).map(h=>`<div class="hit" data-jc="${h.ch.id}" data-jm="${h.m.id}"><div style="flex:1;min-width:0"><div style="font-size:13.5px;font-weight:500">${E(h.ch.name)}</div><div style="font-size:12px;color:#666;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${E(prevOf(h.m,h.ch.id))}</div></div><div style="font-size:11px;color:#999">${E(dLabel(h.m.date))}</div></div>`).join(''):`<div style="padding:10px 14px;background:#fff;font-size:13px;color:#999">无匹配记录</div>`;
      hitsBox.querySelectorAll('[data-jc]').forEach(el=>el.onclick=()=>{hitsBox.style.display='none';$('q-chat').value='';openChat(el.dataset.jc,el.dataset.jm)});
    }else hitsBox.style.display='none';
    const rows=[];
    S.groups.forEach(g=>{const ms=S.chats[g.id]||[],l=ms[ms.length-1];rows.push({id:g.id,name:g.name,g,l,pin:!!g.pin,un:ms.filter(m=>!m.read&&m.sender==='other'&&!m.recalled).length,ts:l?String(l.date||'')+String(l.tm||''):''})});
    S.contacts.forEach(c=>{const ms=S.chats[c.id]||[],l=ms[ms.length-1];if(l||S.pins[c.id])rows.push({id:c.id,name:c.remark||c.name,c,l,pin:!!S.pins[c.id],un:ms.filter(m=>!m.read&&m.sender==='other'&&!m.recalled).length,ts:l?String(l.date||'')+String(l.tm||''):''})});
    rows.sort((a,b)=>a.pin!==b.pin?(a.pin?-1:1):b.ts.localeCompare(a.ts));
    $('chat-list').innerHTML=rows.map(r=>`<div class="citem ${r.pin?'pin':''}" data-cid="${r.id}"><div class="av-w">${r.g?grpAv(r.g):avEl(r.c)}${r.un?`<div class="bdg">${r.un>99?'99+':r.un}</div>`:''}</div><div class="cbody"><div class="ctop"><div class="cname">${E(r.name)}${r.g&&r.g.god?'<span class="gtag">上帝视角</span>':''}</div><div class="ctime">${E(r.l?r.l.tm:'')}</div></div><div class="cprev">${E(r.l?prevOf(r.l,r.id):'暂无消息')}</div></div></div>`).join('');
    document.querySelectorAll('.citem[data-cid]').forEach(el=>el.onclick=()=>openChat(el.dataset.cid));
  }
  $('q-chat').oninput=e=>rChats(e.target.value);

  function rContacts(kw=''){
    const k=kw.trim().toLowerCase();
    $('grp-list').innerHTML=S.groups.filter(g=>!k||g.name.toLowerCase().includes(k)).map(g=>`<div class="citem" data-og="${g.id}">${grpAv(g)}<div class="cbody"><div class="cname">${E(g.name)} (${g.members.length})${g.god?'<span class="gtag">旁观</span>':''}</div><div class="cprev">${g.god?'仅上帝视角可见':'群聊'}</div></div></div>`).join('');
    $('cnt-list').innerHTML=S.contacts.filter(c=>!k||(c.name+c.remark+c.rel).toLowerCase().includes(k)).map(c=>`<div class="citem" data-oc="${c.id}">${avEl(c,'sm')}<div class="cbody"><div class="cname">${E(c.remark||c.name)}</div><div class="cprev">${E(c.rel||'')}</div></div></div>`).join('');
    document.querySelectorAll('[data-og]').forEach(e=>e.onclick=()=>openChat(e.dataset.og));
    document.querySelectorAll('[data-oc]').forEach(e=>e.onclick=()=>openProf(e.dataset.oc));
  }
  $('q-cnt').oninput=e=>rContacts(e.target.value);
  $('btn-add-cnt').onclick=()=>modal('添加联系人',`<input id="ac-n" placeholder="姓名（必填）"><input id="ac-r" placeholder="备注"><input id="ac-rel" placeholder="关系"><textarea id="ac-p" rows="3" placeholder="人设..."></textarea>`,()=>{const n=$('ac-n').value.trim();if(!n){toast('请填姓名');return true}const id=uid('c');S.contacts.push({id,name:n,remark:$('ac-r').value.trim()||n,wxid:'wx_'+id,avatar:'',rel:$('ac-rel').value.trim()||'好友',persona:$('ac-p').value.trim(),stkGroups:['sg_def'],chatPref:{shortBubble:true,voiceFreq:'off',voiceWhen:'',stkFreq:'rare',emojiFreq:'natural',voiceId:''},imgLock:{look:'',style:'global',refs:['','',''],locked:false}});S.chats[id]=[];sv();rContacts();toast('已添加')});
  $('btn-top-plus').onclick=()=>{modal('新建',`<button class="btn" id="mk-g">发起新群聊</button><button class="btn s" id="mk-c">添加联系人</button>`,null,true);setTimeout(()=>{$('mk-g').onclick=()=>{closeM();let sel=['self'];modal('发起群聊',`<input id="ng-n" placeholder="群聊名称"><div style="margin-top:8px">${S.contacts.map(c=>`<span class="chip" data-gs="${c.id}">${E(c.remark||c.name)}</span>`).join('')}</div>`,()=>{const n=$('ng-n').value.trim();if(!n||sel.length<2){toast('填群名并选人');return true}const id=uid('grp');S.groups.push({id,name:n,pin:false,god:false,members:sel});S.chats[id]=[];sv();rChats();openChat(id)});setTimeout(()=>document.querySelectorAll('[data-gs]').forEach(ch=>ch.onclick=()=>{const i=sel.indexOf(ch.dataset.gs);if(i>=0){sel.splice(i,1);ch.classList.remove('on')}else{sel.push(ch.dataset.gs);ch.classList.add('on')}}),10)};$('mk-c').onclick=()=>{closeM();$('btn-add-cnt').click()}},10)};

  function openChat(cid,jumpMid=null){
    curChat=cid;quote=null;multiMode=false;multiSel.clear();updQ();updMbar();
    $('drawer').classList.remove('on');$('stk-panel').classList.remove('on');
    (S.chats[cid]||[]).forEach(m=>m.read=true);sv();updHead();
    const g=getG(cid),c=S.contacts.find(x=>x.id===cid);
    $('chat-t').textContent=g?`${g.name}(${g.members.length})`:(c?c.remark||c.name:cid);
    $('god-tip').style.display=g&&g.god?'block':'none';
    if(Array.isArray(S.env)&&S.env.length){$('env-bar').style.display='flex';$('env-l').textContent=S.env[0]||'';$('env-r').textContent=S.env[1]||''}else{$('env-bar').style.display='none'}
    $('chat-msgs').style.backgroundImage=S.profile.chatBg?`url(${S.profile.chatBg})`:'none';
    rMsgs();$('sp-chat').classList.add('on');
    const box=$('chat-msgs');
    if(jumpMid){setTimeout(()=>{const row=box.querySelector(`.mrow[data-mid="${jumpMid}"]`);if(row){row.scrollIntoView({behavior:'smooth',block:'center'});row.classList.add('jump-flash');setTimeout(()=>row.classList.remove('jump-flash'),1700)}},40)}else box.scrollTop=box.scrollHeight;
  }
  $('chat-bk').onclick=()=>{$('sp-chat').classList.remove('on');curChat=null;hideCtx();rChats()};
  $('chat-more').onclick=()=>{if(!curChat)return;isG(curChat)?openGInfo(curChat):openProf(curChat)};

  function openHist(cid){
    const g=getG(cid),c=S.contacts.find(x=>x.id===cid),nm=g?g.name:(c?c.remark||c.name:cid);
    $('hist-t').textContent=`${nm}·查找聊天记录`;$('hist-kw').value='';
    const ms=(S.chats[cid]||[]).filter(m=>!m.recalled),dm=new Map();
    ms.forEach(m=>{const lb=dLabel(m.date);if(!dm.has(lb))dm.set(lb,m.id)});
    $('hist-pills').innerHTML=Array.from(dm.entries()).map(([lb,id])=>`<button class="dpill" data-jm="${id}">${E(lb)}</button>`).join('')||'<span style="font-size:12.5px;color:#999">暂无日期</span>';
    $('hist-pills').querySelectorAll('[data-jm]').forEach(b=>b.onclick=()=>{['sp-hist','sp-ginfo','sp-prof'].forEach(x=>$(x).classList.remove('on'));openChat(cid,b.dataset.jm)});
    const draw=(kw='')=>{const k=kw.trim().toLowerCase(),f=ms.filter(m=>!k||(prevOf(m,cid)+' '+(m.tm||'')+' '+dLabel(m.date)).toLowerCase().includes(k));$('hist-list').innerHTML=f.map(m=>`<div class="hit" data-jm="${m.id}">${avEl(getP(m.sender==='self'?'self':(m.sid||cid)),'sm')}<div style="flex:1;min-width:0"><div style="font-size:13.5px;font-weight:500">${E(m.sender==='self'?S.profile.name:getP(m.sid||cid).name)}</div><div style="font-size:12px;color:#666;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${E(prevOf(m,cid))}</div></div><div style="font-size:11px;color:#999">${E(dLabel(m.date))}</div></div>`).join('')||'<div style="padding:20px;text-align:center;color:#999;font-size:13px">无匹配消息</div>';$('hist-list').querySelectorAll('[data-jm]').forEach(el=>el.onclick=()=>{['sp-hist','sp-ginfo','sp-prof'].forEach(x=>$(x).classList.remove('on'));openChat(cid,el.dataset.jm)})};
    draw();$('hist-kw').oninput=e=>draw(e.target.value);$('sp-hist').classList.add('on');
  }

  function rMsgs(){
    const box=$('chat-msgs'),g=getG(curChat),ms=S.chats[curChat]||[];let lt='',h='';
    ms.forEach(m=>{
      if(m.tm&&m.tm!==lt){h+=`<div class="tdiv"><span>${E(m.tm)}</span></div>`;lt=m.tm}
      if(m.recalled){h+=`<div class="sys">${E(m.sender==='self'?'你':getP(m.sid||curChat).name)}撤回了一条消息</div>`;return}
      const self=m.sender==='self',p=getP(self?'self':(m.sid||curChat));
      let cls='bub',inH='',extra='';
      if(m.type==='image'){cls+=' img';inH=`<img src="${m.src}" alt="图片">`}
      else if(m.type==='sticker'){cls+=' stk';inH=m.url?`<img src="${m.url}" alt="${E(m.label)}">`:`<div style="padding:10px 14px;background:#fff;border-radius:10px;border:.5px solid #E2E2E2;font-size:13px;color:#555">[表情] ${E(m.label)}</div>`}
      else if(m.type==='voice'){const w=Math.min(165,58+(m.duration||4)*5);inH=`<div class="voice-in" style="width:${w}px"><div class="vwave" style="${self?'transform:rotate(180deg)':''}"><svg viewBox="0 0 24 24" fill="none" stroke="#191919" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="12" r="1.5" fill="#191919"/><path class="va2" d="M9.5 8.5a5 5 0 0 1 0 7"/><path class="va3" d="M13.5 5.5a9 9 0 0 1 0 13"/></svg></div><span style="font-size:14px">${m.duration||4}"</span></div>`;if(m.transcribed)extra=`<div class="vtrans">${E(m.text||m.x||'')}</div>`}
      else if(m.type==='live'){cls+=' live';inH=`<div class="live-ph">${m.src?`<img src="${m.src}">`:`<span>${E(m.desc||'LIVE随拍画面')}</span>`}<span class="live-tag">LIVE随拍</span></div><div class="live-ft"><div class="live-desc">${E(m.desc||'')}</div><div class="live-acts"><button data-la="wash" data-id="${m.id}">AI冲洗</button><button data-la="redo" data-id="${m.id}">重画</button><button data-la="swap" data-id="${m.id}">换真图</button>${m.origSrc?`<button data-la="undo" data-id="${m.id}">撤回原图</button>`:''}</div></div>`}
      else if(m.type==='rp'){cls+=' rp'+(m.opened?' done':'');inH=`<div class="tf-t"><div class="tf-ic">${IC.rp.replace('#E85D4A','#fff')}</div><div style="min-width:0"><div class="tf-amt">${E(m.note||'恭喜发财，大吉大利')}</div><div class="tf-nt">${m.opened?'已领取':'查看红包'}</div></div></div><div class="tf-f"><span>微信红包${m.rpMode==='luck'?'·拼手气':''}</span><span>${fm(m.amount)}</span></div>`}
      else if(m.type==='tf'){const dn=m.status==='accepted'||m.status==='refunded';cls+=' tf'+(dn?' done':'');inH=`<div class="tf-t"><div class="tf-ic">${IC.tf.replace('#333','#fff')}</div><div style="min-width:0"><div class="tf-amt">${fm(m.amount)}</div><div class="tf-nt">${E(m.status==='accepted'?'已收款':m.status==='refunded'?'已退还':m.note||'微信转账')}</div></div></div><div class="tf-f"><span>微信转账</span></div>`}
      else if(m.type==='pay'){cls+=' pay';const st=m.payStatus||'pending';inH=`<div class="pay-hd"><span>帮我付 · 精选好物</span><span>${st==='paid'?'已代付':st==='refused'?'已婉拒':'待支付'}</span></div><div class="pay-bd"><div class="pay-pic">好物</div><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:500;color:#222">${E(m.itemName)}</div><div style="font-size:14px;color:var(--tb);font-weight:700;margin-top:3px">${fm(m.price)}</div></div></div><div class="pay-ft"><span style="color:#888">${E(m.note||'求代付')}</span>${st==='pending'?`<button class="pay-btn" data-pd="${m.id}">代付入包</button>`:''}</div>`}
      else if(m.type==='loc'){cls+=' loc';inH=`<div class="loc-map">${IC.loc.replace('#333','#07C160')}</div><div class="loc-info"><div style="font-size:13.5px;font-weight:500;color:#222">${E(m.locName)}</div><div style="font-size:11.5px;color:#999;margin-top:2px">${E(m.locAddr||'点击打开高德地图')}</div></div>`}
      else if(m.type==='music'){cls+=' music';inH=`<div class="mcard"><div class="vinyl ${m.playing?'spin':''}"></div><div style="flex:1;min-width:0"><div style="font-size:13.5px;font-weight:600;color:#222">${E(m.title)}</div><div style="font-size:11.5px;color:#888;margin-top:2px">${E(m.artist)}</div></div></div><div class="mfoot"><span>网易云音乐</span><a href="https://music.163.com/#/search/m/?s=${encodeURIComponent(m.title)}" target="_blank" style="color:var(--lk);text-decoration:none">真跳转打开</a></div>`}
      else if(m.type==='dice'){cls+=' dice';inH=diceSvg(m.val||1)}
      else inH=E(m.text||m.x||'');
      const chk=multiMode?`<div class="mchk ${multiSel.has(m.id)?'on':''}" data-mc="${m.id}">${multiSel.has(m.id)?IC.chk:''}</div>`:'';
      const sn=g&&!self?`<div class="msender">${E(p.name)}</div>`:'';
      const qr=m.quote?`<div class="qref">${E(m.quote.a)}：${E(m.quote.t)}</div>`:'';
      h+=`<div class="mrow ${self?'self':'other'}" data-mid="${m.id}">${chk}${avEl(p,'sm')}<div class="mcol">${sn}<div class="${cls}" data-bm="${m.id}">${inH}</div>${extra}${qr}</div></div>`;
    });
    box.innerHTML=h;
    box.querySelectorAll('[data-mc]').forEach(c=>c.onclick=()=>{const id=c.dataset.mc;if(multiSel.has(id))multiSel.delete(id);else multiSel.add(id);rMsgs()});
    box.querySelectorAll('[data-la]').forEach(b=>b.onclick=e=>{e.stopPropagation();handleLiveAct(b.dataset.la,b.dataset.id)});
    box.querySelectorAll('[data-pd]').forEach(b=>b.onclick=e=>{e.stopPropagation();handlePayDone(b.dataset.pd)});
    box.querySelectorAll('[data-bm]').forEach(b=>{
      const id=b.dataset.bm;let tm=null,lp=false;
      b.oncontextmenu=e=>{e.preventDefault();if(!multiMode)showCtx(id,b)};
      b.addEventListener('touchstart',()=>{lp=false;if(!multiMode)tm=setTimeout(()=>{lp=true;showCtx(id,b)},440)},{passive:true});
      b.addEventListener('touchmove',()=>clearTimeout(tm),{passive:true});
      b.addEventListener('touchend',e=>{clearTimeout(tm);if(lp)e.preventDefault()});
      b.onclick=()=>{if(multiMode){if(multiSel.has(id))multiSel.delete(id);else multiSel.add(id);rMsgs();return}if(lp){lp=false;return}tapMsg(id,b)};
    });
  }

  function tapMsg(id,el){
    hideCtx();const m=(S.chats[curChat]||[]).find(x=>x.id===id);if(!m)return;
    if(m.type==='image'||(m.type==='live'&&m.src)){lboxSrc=m.src;$('lbox-i').src=m.src;$('lbox').classList.add('on')}
    else if(m.type==='voice'){
      const p=getP(m.sender==='self'?'self':(m.sid||curChat)),vid=(p.chatPref&&p.chatPref.voiceId)||'';
      el.classList.add('playing');
      playTTS(m.text||m.x,vid,null,()=>el.classList.remove('playing')).then(ok=>{if(!ok)setTimeout(()=>el.classList.remove('playing'),Math.min(3200,(m.duration||4)*550))});
    }
    else if(m.type==='music'){m.playing=!m.playing;sv();rMsgs()}
    else if(m.type==='loc'){window.open(`https://uri.amap.com/search?keyword=${encodeURIComponent(m.locName)}`,'_blank')}
    else if(m.type==='rp'){if(m.opened){toast('红包已领取');return}modal('拆开微信红包',`<div style="text-align:center"><div style="font-size:15px;font-weight:600;color:var(--rp)">${E(m.note||'恭喜发财')}</div><div style="font-size:26px;font-weight:700;color:#222;margin:10px 0">${fm(m.amount)}</div><div style="font-size:12px;color:#888">拆开后自动存入零钱钱包</div></div>`,()=>{m.opened=true;S.wallet.balance=+(S.wallet.balance+Number(m.amount)).toFixed(2);S.wallet.ledger.unshift({id:uid('l'),title:'红包-'+(m.note||'微信红包'),time:S.clock.date+' '+S.clock.time,amount:Number(m.amount),type:'plus'});sv();rMsgs();toast('已存入零钱')})}
    else if(m.type==='tf'&&m.status==='pending'){modal('确认收款',`金额：<b>${fm(m.amount)}</b><div style="font-size:12px;color:#888;margin-top:4px">${E(m.note||'')}</div>`,()=>{m.status='accepted';if(m.sender==='other'){S.wallet.balance=+(S.wallet.balance+Number(m.amount)).toFixed(2);S.wallet.ledger.unshift({id:uid('l'),title:'收款-'+getP(m.sid||curChat).name,time:S.clock.date+' '+S.clock.time,amount:Number(m.amount),type:'plus'})}sv();rMsgs();toast('已确认收款')})}
  }
  $('lbox-close').onclick=()=>$('lbox').classList.remove('on');
  $('lbox-save').onclick=()=>{if(!lboxSrc)return;try{const a=document.createElement('a');a.href=lboxSrc;a.download='wechat_img_'+Date.now()+'.jpg';a.click();toast('已触发保存图片')}catch(e){toast('请长按图片保存')}};

  function showCtx(mid,el){
    const m=(S.chats[curChat]||[]).find(x=>x.id===mid);if(!m||m.recalled)return;ctxMid=mid;
    const list=[];if(m.type==='voice')list.push(['trans',m.transcribed?'收起':'转文字']);
    list.push(['copy','复制'],['edit','改']);if(m.sender==='other')list.push(['reroll','重Roll']);
    list.push(['fav','藏'],['multi','多选'],['quote','引'],['recall','撤'],['del','删']);
    const c=$('ctx');c.innerHTML=list.map(([k,l])=>`<button data-ca="${k}">${l}</button>`).join('');c.classList.add('on');
    const r=el.getBoundingClientRect(),w=c.offsetWidth||280;c.style.left=Math.max(6,Math.min(window.innerWidth-w-6,r.left+r.width/2-w/2))+'px';c.style.top=(r.top<80?r.bottom+6:r.top-44)+'px';
    c.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();doCtx(b.dataset.ca);hideCtx()});
  }
  function hideCtx(){$('ctx').classList.remove('on')}
  document.addEventListener('click',e=>{if(!e.target.closest('#ctx')&&!e.target.closest('[data-bm]'))hideCtx()});
  function doCtx(act){
    const arr=S.chats[curChat]||[],i=arr.findIndex(x=>x.id===ctxMid);if(i<0)return;const m=arr[i];
    if(act==='trans'){m.transcribed=!m.transcribed;sv();rMsgs()}
    else if(act==='copy')copySafe(m.text||prevOf(m,curChat),'已复制');
    else if(act==='edit')modal('修改消息',`<textarea id="ed-m" rows="4">${E(m.text||m.desc||'')}</textarea>`,()=>{if(m.type==='live')m.desc=$('ed-m').value;else m.text=$('ed-m').value;sv();rMsgs();rChats()});
    else if(act==='reroll'){toast('已发起重Roll');triggerReply(true,i)}
    else if(act==='fav'){S.favs.unshift({id:uid('f'),from:getP(m.sender==='self'?'self':(m.sid||curChat)).name,text:prevOf(m,curChat),time:S.clock.date+' '+S.clock.time});sv();updHead();toast('已加入收藏夹')}
    else if(act==='multi'){multiMode=true;multiSel.clear();multiSel.add(m.id);updMbar();rMsgs()}
    else if(act==='quote'){quote={a:m.sender==='self'?S.profile.name:getP(m.sid||curChat).name,t:prevOf(m,curChat)};updQ();$('ctext').focus()}
    else if(act==='recall'){m.recalled=true;sv();rMsgs();rChats()}
    else if(act==='del'){arr.splice(i,1);sv();rMsgs();rChats();toast('已删除')}
  }
  function updQ(){const b=$('qbar');if(quote){b.classList.add('on');$('qbar-t').textContent=`${quote.a}：${quote.t}`}else b.classList.remove('on')}
  $('qbar-x').onclick=()=>{quote=null;updQ()};
  function updMbar(){$('mbar').classList.toggle('on',multiMode);$('ibar').style.display=multiMode?'none':'flex'}
  $('mb-x').onclick=()=>{multiMode=false;multiSel.clear();updMbar();rMsgs()};
  $('mb-copy').onclick=()=>{const txt=(S.chats[curChat]||[]).filter(m=>multiSel.has(m.id)).map(m=>`${m.sender==='self'?S.profile.name:getP(m.sid||curChat).name}：${prevOf(m,curChat)}`).join('\n');copySafe(txt,'已合并复制');$('mb-x').click()};
  $('mb-fav').onclick=()=>{const txt=(S.chats[curChat]||[]).filter(m=>multiSel.has(m.id)).map(m=>`${m.sender==='self'?S.profile.name:getP(m.sid||curChat).name}：${prevOf(m,curChat)}`).join('\n');if(txt){S.favs.unshift({id:uid('f'),from:'合并记录',text:txt,time:S.clock.date+' '+S.clock.time});sv();updHead();toast('已收藏合并记录')}$('mb-x').click()};
  $('mb-del').onclick=()=>{S.chats[curChat]=(S.chats[curChat]||[]).filter(m=>!multiSel.has(m.id));sv();toast('已批量删除');$('mb-x').click()};

  function pushM(cid,obj){if(!S.chats[cid])S.chats[cid]=[];const st=mkStamp(cid),it=Object.assign({id:uid('m'),date:st.date,tm:st.tm,read:cid===curChat},obj);S.chats[cid].push(it);sv();if(cid===curChat){rMsgs();$('chat-msgs').scrollTop=$('chat-msgs').scrollHeight}rChats();return it}

  const ct=$('ctext'),cs=$('csend'),bp=$('btn-plus'),bv=$('btn-v-toggle'),vc=$('vcompose');
  ct.oninput=()=>{ct.style.height='auto';ct.style.height=Math.min(92,ct.scrollHeight)+'px';const h=ct.value.trim().length>0;cs.style.display=h?'block':'none';bp.style.display=h?'none':'flex'};
  ct.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendTxt()}};
  function sendTxt(){const v=ct.value.trim();if(!v||!curChat)return;pushM(curChat,{sender:'self',type:'text',text:v,quote:quote?{...quote}:null});ct.value='';ct.style.height='35px';quote=null;updQ();cs.style.display='none';bp.style.display='flex'}
  cs.onclick=sendTxt;
  bv.onclick=()=>{voiceMode=!voiceMode;ct.style.display=voiceMode?'none':'block';vc.style.display=voiceMode?'block':'none';bv.innerHTML=voiceMode?IC.kbd:IC.voice;if(voiceMode){cs.style.display='none';bp.style.display='flex'}};
  vc.onclick=()=>modal('发送语音条',`<textarea id="vc-t" rows="3" placeholder="输入语音文字内容（默认折叠，长按气泡可转文字）"></textarea><input id="vc-d" type="number" value="4" min="1" max="60" placeholder="秒数">`,()=>{const tx=$('vc-t').value.trim();if(!tx)return true;pushM(curChat,{sender:'self',type:'voice',duration:Math.max(1,Math.min(60,+$('vc-d').value||4)),text:tx,transcribed:false})});
  bp.onclick=()=>{$('stk-panel').classList.remove('on');$('drawer').classList.toggle('on')};
  $('btn-stk-toggle').onclick=()=>{$('drawer').classList.remove('on');rStkPanel();$('stk-panel').classList.toggle('on')};

  const dItems=[['img','照片',IC.img],['live','拍图生图',IC.live],['rp','红包',IC.rp],['tf','转账',IC.tf],['stk','表情包',IC.smile],['gift','送好物',IC.gift],['loc','位置',IC.loc],['music','网易云',IC.music],['dice','摇骰子',IC.dice],['copy','秒拷回执',IC.copy],['multi','多选',IC.multi],['wait','等待回复',IC.wait]];
  $('drawer').innerHTML=dItems.map(([k,l,ic])=>`<div class="dit" data-dk="${k}"><div class="dic">${ic}</div><span class="dlb">${l}</span></div>`).join('');
  document.querySelectorAll('.dit').forEach(e=>e.onclick=()=>onDrawer(e.dataset.dk));
  function onDrawer(k){
    $('drawer').classList.remove('on');
    if(k==='img')$('f-img').click();
    else if(k==='live')modal('拍图生图·LIVE随拍',`<textarea id="lv-d" rows="3" placeholder="画面描述"></textarea>`,()=>{const d=$('lv-d').value.trim();if(!d)return true;pushM(curChat,{sender:'self',type:'live',desc:d,src:'',origSrc:''})});
    else if(k==='rp')modal('发微信红包',`<input id="rp-a" type="number" placeholder="金额（元）" value="200"><input id="rp-n" placeholder="祝福语" value="恭喜发财，大吉大利">${isG(curChat)?`<select id="rp-m"><option value="luck">拼手气红包</option><option value="single">普通红包</option></select>`:''}`,()=>{const a=parseFloat($('rp-a').value);if(!a||a<=0||a>S.wallet.balance){toast('金额无效或余额不足');return true}S.wallet.balance=+(S.wallet.balance-a).toFixed(2);S.wallet.ledger.unshift({id:uid('l'),title:'发红包-'+($('rp-n').value||'微信红包'),time:S.clock.date+' '+S.clock.time,amount:a,type:'minus'});pushM(curChat,{sender:'self',type:'rp',amount:a,note:$('rp-n').value||'恭喜发财',rpMode:isG(curChat)?$('rp-m').value:'single',opened:false})});
    else if(k==='tf')modal('转账',`<div style="font-size:12px;color:#888">零钱余额：${fm(S.wallet.balance)}</div><input id="tf-a" type="number" placeholder="金额"><input id="tf-n" placeholder="备注">`,()=>{const a=parseFloat($('tf-a').value);if(!a||a<=0||a>S.wallet.balance){toast('金额无效或余额不足');return true}S.wallet.balance=+(S.wallet.balance-a).toFixed(2);S.wallet.ledger.unshift({id:uid('l'),title:'转账-'+((getG(curChat)||getP(curChat)).name),time:S.clock.date+' '+S.clock.time,amount:a,type:'minus'});pushM(curChat,{sender:'self',type:'tf',amount:a,note:$('tf-n').value||'微信转账',status:'pending'})});
    else if(k==='stk'){rStkPanel();$('stk-panel').classList.add('on')}
    else if(k==='gift')openBag();
    else if(k==='loc')modal('发送位置',`<input id="lc-n" value="北京·城北湿地公园" placeholder="地点名称"><input id="lc-a" value="炽野音乐节后台B区" placeholder="详细地址">`,()=>{const n=$('lc-n').value.trim();if(!n)return true;pushM(curChat,{sender:'self',type:'loc',locName:n,locAddr:$('lc-a').value.trim()})});
    else if(k==='music')modal('网易云音乐卡片',`<input id="mu-t" value="冷灰 (Live)" placeholder="歌名"><input id="mu-a" value="谢临夔" placeholder="歌手">`,()=>{const t=$('mu-t').value.trim();if(!t)return true;pushM(curChat,{sender:'self',type:'music',title:t,artist:$('mu-a').value.trim()||'未知',playing:false})});
    else if(k==='dice'){const v=1+Math.floor(Math.random()*6),m=pushM(curChat,{sender:'self',type:'dice',val:v});setTimeout(()=>{const el=document.querySelector(`[data-bm="${m.id}"]`);if(el)el.classList.add('roll')},15)}
    else if(k==='copy'){const txt=(S.chats[curChat]||[]).slice(-6).map(m=>`${m.sender==='self'?S.profile.name:getP(m.sid||curChat).name}：${prevOf(m,curChat)}`).join('\n');copySafe(`【微信回执｜${(getG(curChat)||getP(curChat)).name}】\n${txt}`,'已拷回执')}
    else if(k==='multi'){multiMode=true;multiSel.clear();updMbar();rMsgs();toast('勾选消息进行多选操作')}
    else if(k==='wait')triggerReply(false,-1);
  }
  $('f-img').onchange=function(){const f=this.files[0];if(!f||!curChat)return;compImg(f,700,d=>{if(liveSwapId){const m=(S.chats[curChat]||[]).find(x=>x.id===liveSwapId);if(m){m.origSrc=m.src;m.src=d;sv();rMsgs()}liveSwapId=null}else pushM(curChat,{sender:'self',type:'image',src:d})});this.value=''};
  async function handleLiveAct(act,mid){
    const m=(S.chats[curChat]||[]).find(x=>x.id===mid);if(!m)return;
    if(act==='swap'){liveSwapId=mid;$('f-img').click();return}
    if(act==='undo'){if(m.origSrc){m.src=m.origSrc;m.origSrc='';sv();rMsgs();toast('已撤回原图')}return}
    const ic=API.img.mode==='nai'?API.img.nai:API.img.openai;
    if(!ic.url||!ic.key){toast('生图 API 未配置，可在「我→API 设置」填写或点换真图',2600);return}
    toast('正在调用生图接口...');
    try{
      const c=getP(curChat),lk=c.imgLock||{},pr=[lk.style==='only'&&lk.look?lk.look:(API.img.prompt+' '+(lk.look||'')),m.desc].filter(Boolean).join(', ');
      if(API.img.mode==='openai'){
        const r=await fetch(ic.url.replace(/\/+$/,'')+'/images/generations',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+ic.key},body:JSON.stringify({model:ic.model||'dall-e-3',prompt:pr,n:1,size:'1024x1024'})});
        if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json(),d=j.data?.[0];
        m.origSrc=m.src;m.src=d?.b64_json?'data:image/png;base64,'+d.b64_json:(d?.url||'');sv();rMsgs();toast('冲洗完成');
      }else toast('NovelAI 接口已就绪，请按代理端点调试');
    }catch(e){toast('生图失败：'+e.message,2600)}
  }
  function handlePayDone(mid){const m=(S.chats[curChat]||[]).find(x=>x.id===mid);if(!m)return;m.payStatus='paid';S.bag.unshift({id:uid('bg'),name:m.itemName,price:m.price,from:'代付已收'});sv();rMsgs();updHead();toast('代付完成，好物已入背包')}

  function rStkPanel(){
    const p=$('stk-panel'),g=S.stkGroups.find(x=>x.id===stkGrpSel)||S.stkGroups[0];if(!g)return;
    p.innerHTML=`<div class="stk-tabs">${S.stkGroups.map(x=>`<span class="stk-tab ${x.id===g.id?'on':''}" data-st="${x.id}">${E(x.name)}</span>`).join('')}</div><div class="stk-grid">${g.items.map(it=>`<div class="stk-cell" data-si="${it.id}">${it.url?`<img src="${it.url}">`:E(it.label||'表情')}</div>`).join('')}</div>`;
    p.querySelectorAll('[data-st]').forEach(t=>t.onclick=()=>{stkGrpSel=t.dataset.st;rStkPanel()});
    p.querySelectorAll('[data-si]').forEach(c=>c.onclick=()=>{const it=g.items.find(x=>x.id===c.dataset.si);pushM(curChat,{sender:'self',type:'sticker',label:it.label,url:it.url});p.classList.remove('on')});
  }
  $('btn-stk-mgr').onclick=()=>{rStkMgr();$('sp-stk').classList.add('on')};
  function rStkMgr(){
    $('stk-body').innerHTML=S.stkGroups.map(g=>`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b>${E(g.name)} (${g.items.length})</b><div style="display:flex;gap:6px"><button class="nb" style="font-size:12px;color:var(--lk)" data-up="${g.id}">相册多传</button><button class="nb" style="font-size:12px;color:var(--lk)" data-ul="${g.id}">贴直链</button></div></div><div class="stk-grid">${g.items.map(it=>`<div class="stk-cell">${it.url?`<img src="${it.url}">`:E(it.label)}</div>`).join('')}</div></div>`).join('');
    document.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{stkGrpSel=b.dataset.up;$('f-stk').click()});
    document.querySelectorAll('[data-ul]').forEach(b=>b.onclick=()=>modal('贴网图直链表情',`<input id="sk-l" placeholder="名称"><input id="sk-u" placeholder="https://...">`,()=>{const u=$('sk-u').value.trim();if(!/^https?:\/\//i.test(u))return true;const g=S.stkGroups.find(x=>x.id===b.dataset.ul);g.items.push({id:uid('st'),label:$('sk-l').value.trim()||'表情',url:u});sv();rStkMgr();updHead()}));
  }
  $('stk-add-grp').onclick=()=>modal('新建表情分组',`<input id="sg-n" placeholder="分组名称">`,()=>{const n=$('sg-n').value.trim();if(!n)return true;S.stkGroups.push({id:uid('sg'),name:n,items:[]});sv();rStkMgr()});
  $('f-stk').onchange=function(){const g=S.stkGroups.find(x=>x.id===stkGrpSel);if(!g)return;Array.from(this.files||[]).forEach(f=>compImg(f,240,d=>{g.items.push({id:uid('st'),label:f.name.slice(0,6),url:d});sv();rStkMgr();updHead()}));this.value=''};

  function buildChatPrefRule(targetId){
    const gc=getCCfg(),p=getP(targetId),cp=getCPref(p);
    const vf=gc.voiceEnabled?cp.voiceFreq:'off';
    const stkNames=[];(p.stkGroups||[]).forEach(gid=>{const grp=S.stkGroups.find(x=>x.id===gid);if(grp)grp.items.forEach(it=>stkNames.push(it.label))});
    return `【聊天习惯设定】短气泡回复:${cp.shortBubble?'开启(按自然口语短句分条发出)':'关闭'}；语音频率:${FREQ_LBL[vf]||'关闭'}${vf!=='off'&&cp.voiceWhen?`(仅在:${cp.voiceWhen})`:''}；表情包频率:${FREQ_LBL[cp.stkFreq]||'关闭'}${stkNames.length?`(可用:[${stkNames.slice(0,12).join('/')}])`:''}；正文Emoji频率:${FREQ_LBL[cp.emojiFreq]||'关闭'}。`;
  }
  async function triggerReply(isReroll,targetIdx){
    const cid=curChat,g=getG(cid),hist=(S.chats[cid]||[]).filter(m=>!m.recalled).slice(-14).map(m=>`${m.sender==='self'?S.profile.name:getP(m.sid||cid).name}：${prevOf(m,cid)}`).join('\n');
    const rule=g?`【聊天习惯】按成员人设决定短气泡/语音(${getCCfg().voiceEnabled?'可发voice':'禁用voice'})/表情频率`:buildChatPrefRule(cid);
    const fmtHint='仅返回JSON数组：[{"sid":"id","type":"text","text":"内容"}]（开启语音时可含 {"sid":"id","type":"voice","duration":4,"text":"台词"}，表情包可用 type:"sticker",label:"名"，代付可用 pay_done/pay_refuse）。';
    if(!API.txt.url||!API.txt.key||!API.txt.model){
      const pr=`${g?'群聊【'+g.name+'】':'微信扮演【'+getP(cid).name+'】'}\n时间：${S.clock.date} ${S.clock.time}\n情境：${S.scene}\n${rule}\n记录：\n${hist}\n${fmtHint}`;
      modal('免费手动模式（未配文字 API）',`<div style="font-size:12px;color:#666">① 复制发给主对话 AI：</div><textarea id="fm-q" rows="4" class="sel">${E(pr)}</textarea><button class="btn s" id="fm-cp" style="margin-top:6px">复制指令</button><div style="font-size:12px;color:#666;margin-top:8px">② 粘贴 AI 返回的 JSON：</div><textarea id="fm-a" rows="3" class="sel"></textarea>`,()=>{try{applyAI(cid,JSON.parse($('fm-a').value.replace(/```json|```/gi,'').trim()),isReroll,targetIdx);toast('已导入')}catch(e){toast('JSON 格式有误');return true}});
      setTimeout(()=>$('fm-cp').onclick=()=>copySafe($('fm-q').value,'已复制'),10);return;
    }
    const t=$('chat-t'),ot=t.textContent;t.textContent='对方正在输入...';
    try{
      const sys=`扮演微信角色。时间：${S.clock.date} ${S.clock.time}。情境：${S.scene}。${rule} 严守称谓铁律（明湛管舒楠楠叫妈、舒楚楚叫小姨、姜维国叫小姨夫），宋野为男性，禁戴眼镜。${fmtHint}`;
      const r=await fetch(ep(API.txt.url),{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+API.txt.key},body:JSON.stringify({model:API.txt.model,temperature:.78,messages:[{role:'system',content:sys},{role:'user',content:`会话：${g?g.name:getP(cid).name}\n记录：\n${hist}`}]})});
      if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();
      applyAI(cid,JSON.parse((j.choices?.[0]?.message?.content||'[]').replace(/```json|```/gi,'').trim()),isReroll,targetIdx);
    }catch(e){toast('请求失败：'+e.message,2600)}finally{t.textContent=ot}
  }
  function applyAI(cid,arr,isReroll,targetIdx){
    const list=Array.isArray(arr)?arr:[arr],g=getG(cid);
    if(isReroll&&targetIdx>=0&&list[0]?.text){S.chats[cid][targetIdx].text=String(list[0].text);sv();rMsgs();return}
    list.slice(0,4).forEach(it=>{
      if(it.type==='pay_done'){const pm=(S.chats[cid]||[]).slice().reverse().find(x=>x.type==='pay'&&x.payStatus==='pending');if(pm){pm.payStatus='paid';S.bag.unshift({id:uid('bg'),name:pm.itemName,price:pm.price,from:'代付已收'});sv();rMsgs();updHead()}return}
      if(it.type==='pay_refuse'){const pm=(S.chats[cid]||[]).slice().reverse().find(x=>x.type==='pay'&&x.payStatus==='pending');if(pm){pm.payStatus='refused';sv();rMsgs()}return}
      let sid=it.sid||(g?g.members.find(x=>x!=='self'):cid);
      if(g){const f=g.members.find(id=>id===sid||getP(id).name===sid);sid=f||g.members.find(x=>x!=='self')}
      if(it.type==='voice'&&it.text){pushM(cid,{sender:'other',sid,type:'voice',duration:Math.max(2,Math.min(55,Number(it.duration)||4)),text:String(it.text),transcribed:false});return}
      if(it.type==='sticker'&&it.label){let url='';S.stkGroups.forEach(gr=>{const h=gr.items.find(z=>z.label===it.label);if(h&&h.url)url=h.url});pushM(cid,{sender:'other',sid,type:'sticker',label:String(it.label),url});return}
      if(it.text)pushM(cid,{sender:'other',sid,type:'text',text:String(it.text)});
    });
  }

  function openGInfo(gid){
    const g=getG(gid);if(!g)return;
    $('ginfo-body').innerHTML=`<div class="ggrid">${g.members.map(id=>{const p=getP(id);return `<div class="gmem" data-gm="${id}">${avEl(p)}<div class="gmem-n">${E(p.name)}</div></div>`}).join('')}<div class="gmem" id="gi-add"><div class="gact">+</div><div class="gmem-n">拉人</div></div><div class="gmem" id="gi-rm"><div class="gact">−</div><div class="gmem-n">踢人</div></div></div><div class="grp"><div class="cell ni" id="gi-hist"><div class="cl"><span>查找聊天记录</span></div><div class="cr"><span>按剧情日期定位</span>${IC.arr}</div></div><div class="cell ni" id="gi-nm"><div class="cl"><span>群聊名称</span></div><div class="cr"><span>${E(g.name)}</span>${IC.arr}</div></div><div class="cell ni"><div class="cl"><span>置顶聊天</span></div><div class="sw ${g.pin?'on':''}" id="gi-pin"></div></div><div class="cell ni"><div class="cl"><span>上帝视角模式（旁观）</span></div><div class="sw ${g.god?'on':''}" id="gi-god"></div></div></div>`;
    $('sp-ginfo').classList.add('on');
    $('ginfo-body').querySelectorAll('[data-gm]').forEach(el=>el.onclick=()=>{const id=el.dataset.gm;if(id==='self')return;openProf(id)});
    $('gi-hist').onclick=()=>openHist(gid);
    $('gi-nm').onclick=()=>modal('改群名',`<input id="gn-i" value="${E(g.name)}">`,()=>{const v=$('gn-i').value.trim();if(!v)return true;g.name=v;sv();openGInfo(gid);if(curChat===gid)$('chat-t').textContent=`${g.name}(${g.members.length})`;rChats()});
    $('gi-pin').onclick=function(){g.pin=!g.pin;this.classList.toggle('on',g.pin);sv();rChats()};
    $('gi-god').onclick=function(){g.god=!g.god;this.classList.toggle('on',g.god);sv();if(curChat===gid)$('god-tip').style.display=g.god?'block':'none';rChats()};
    $('gi-add').onclick=()=>{const pool=[...S.contacts,...S.cast].filter(p=>!g.members.includes(p.id));if(!pool.length){toast('无可拉成员');return}modal('拉人入群',`<div>${pool.map(p=>`<span class="chip" data-ad="${p.id}">${E(p.name)}</span>`).join('')}</div>`,null,true);setTimeout(()=>document.querySelectorAll('[data-ad]').forEach(c=>c.onclick=()=>{g.members.push(c.dataset.ad);sv();closeM();openGInfo(gid);rChats()}),10)};
    $('gi-rm').onclick=()=>{const pool=g.members.filter(x=>x!=='self');if(!pool.length)return;modal('踢人',`<div>${pool.map(id=>`<span class="chip" data-rm="${id}">${E(getP(id).name)}</span>`).join('')}</div>`,null,true);setTimeout(()=>document.querySelectorAll('[data-rm]').forEach(c=>c.onclick=()=>{g.members=g.members.filter(x=>x!==c.dataset.rm);sv();closeM();openGInfo(gid);rChats()}),10)};
  }

  function openProf(cid){
    const isCast=!S.contacts.find(x=>x.id===cid);
    const c=isCast?S.cast.find(x=>x.id===cid):S.contacts.find(x=>x.id===cid);if(!c)return;
    c.stkGroups=c.stkGroups||[];c.chatPref=getCPref(c);c.imgLock=c.imgLock||{look:'',style:'global',refs:['','',''],locked:false};
    const cp=c.chatPref,opts=(cur)=>['off','rare','natural','high'].map(k=>`<option value="${k}" ${cur===k?'selected':''}>${FREQ_LBL[k]}</option>`).join('');
    const stkChecks=S.stkGroups.map(g=>{const on=c.stkGroups.includes(g.id);return `<span class="chip ${on?'on':''}" data-stkg="${g.id}">${on?'√ ':''}${E(g.name)}</span>`}).join('');
    const slots=[0,1,2].map(i=>{const u=c.imgLock.refs[i];return `<div class="ref-slot" data-rs="${i}">${u?`<img src="${u}"><button class="ref-rm" data-rr="${i}">×</button>`:`参考图${i+1}`}</div>`}).join('');
    $('prof-t').textContent=isCast?`${c.name}（未加好友）`:'详细资料';
    $('prof-body').innerHTML=`<div class="meh" style="cursor:default"><div class="av lg" id="pf-av" style="cursor:pointer">${c.avatar?`<img src="${c.avatar}">`:avSvg(c.name)}</div><div><div style="font-size:19px;font-weight:600">${E(c.remark||c.name)}</div><div style="font-size:12.5px;color:#888;margin-top:3px">${isCast?'未加微信 · 可预置偏好/音色/锁脸':'姓名：'+E(c.name)+'｜'+E(c.rel||'')}</div></div></div>
    ${isCast?'':`<div class="grp"><div class="cell ni" id="pf-hist"><div class="cl"><span>查找聊天记录</span></div><div class="cr"><span>按真实剧情日期定位</span>${IC.arr}</div></div><div class="cell ni"><div class="cl"><span>置顶聊天</span></div><div class="sw ${S.pins[cid]?'on':''}" id="pf-pin"></div></div></div>`}
    <div class="card"><div style="font-size:13.5px;font-weight:600;margin-bottom:8px">聊天习惯与语音偏好（本角色独立）</div>
      <div class="cell ni" style="padding:6px 0"><div class="cl"><span style="font-size:14px">短气泡回复</span></div><div class="sw ${cp.shortBubble?'on':''}" id="pf-sb"></div></div>
      <div class="fld" style="margin-top:8px"><label>语音发送频率（需开启总开关才生效）</label><select id="pf-vf">${opts(cp.voiceFreq)}</select></div>
      <div class="fld"><label>什么时候发语音（时机偏好）</label><input id="pf-vw" value="${E(cp.voiceWhen)}" placeholder="如：开车、刚睡醒、懒得打字时"></div>
      <div class="row2"><div class="fld" style="margin:0"><label>表情包频率</label><select id="pf-sf">${opts(cp.stkFreq)}</select></div><div class="fld" style="margin:0"><label>Emoji 频率</label><select id="pf-ef">${['off','rare','natural'].map(k=>`<option value="${k}" ${cp.emojiFreq===k?'selected':''}>${FREQ_LBL[k]}</option>`).join('')}</select></div></div>
      <div class="fld" style="margin-top:8px"><label>专属 MiniMax 音色 ID（可留空用默认）</label><input id="pf-vid" value="${E(cp.voiceId)}" placeholder="如：male-qn-qingse"></div>
      <button class="btn s" id="pf-svcp">保存聊天习惯</button>
    </div>
    <div class="card"><div style="font-size:13.5px;font-weight:600;margin-bottom:4px">可用表情分组（点击打√授权）</div><div>${stkChecks}</div></div>
    <div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="font-size:13.5px">生图锁定 · 锁人设</b><div class="sw ${c.imgLock.locked?'on':''}" id="pf-lock"></div></div><div class="fld"><label>外观描述</label><textarea id="pf-look" rows="2">${E(c.imgLock.look)}</textarea></div><div class="fld"><label>专属画风</label><select id="pf-sty"><option value="global" ${c.imgLock.style==='global'?'selected':''}>跟随全局</option><option value="only" ${c.imgLock.style==='only'?'selected':''}>兼容仅用自己词</option><option value="film" ${c.imgLock.style==='film'?'selected':''}>抓拍胶片</option></select></div><div class="ref-slots">${slots}</div><button class="btn s" id="pf-svlk">保存锁人设</button></div>
    <div style="padding:4px 14px 24px">${isCast?`<button class="btn" id="pf-addf">剧情已加上？移入微信好友</button>`:`<button class="btn" id="pf-go">发消息</button><button class="btn d" id="pf-del">删除联系人</button>`}</div>`;
    $('sp-prof').classList.add('on');
    $('pf-av').onclick=()=>{avTarget=cid;$('f-av').click()};
    if($('pf-hist'))$('pf-hist').onclick=()=>openHist(cid);
    if($('pf-pin'))$('pf-pin').onclick=function(){S.pins[cid]=!S.pins[cid];this.classList.toggle('on',!!S.pins[cid]);sv();rChats()};
    $('pf-sb').onclick=function(){cp.shortBubble=!cp.shortBubble;this.classList.toggle('on',cp.shortBubble);sv()};
    $('pf-svcp').onclick=()=>{cp.voiceFreq=$('pf-vf').value;cp.voiceWhen=$('pf-vw').value.trim();cp.stkFreq=$('pf-sf').value;cp.emojiFreq=$('pf-ef').value;cp.voiceId=$('pf-vid').value.trim();sv();toast('已保存该角色习惯')};
    $('pf-lock').onclick=function(){c.imgLock.locked=!c.imgLock.locked;this.classList.toggle('on',c.imgLock.locked);sv()};
    $('pf-svlk').onclick=()=>{c.imgLock.look=$('pf-look').value.trim();c.imgLock.style=$('pf-sty').value;sv();toast('已保存锁人设')};
    document.querySelectorAll('[data-stkg]').forEach(ch=>ch.onclick=()=>{const id=ch.dataset.stkg,i=c.stkGroups.indexOf(id);if(i>=0)c.stkGroups.splice(i,1);else c.stkGroups.push(id);sv();openProf(cid)});
    document.querySelectorAll('[data-rs]').forEach(sl=>sl.onclick=e=>{if(e.target.dataset.rr)return;refTarget={cid,idx:+sl.dataset.rs};$('f-ref').click()});
    document.querySelectorAll('[data-rr]').forEach(b=>b.onclick=e=>{e.stopPropagation();c.imgLock.refs[+b.dataset.rr]='';sv();openProf(cid)});
    if(isCast){$('pf-addf').onclick=()=>{S.contacts.push(Object.assign({remark:c.name,wxid:'wx_'+c.id},c));S.cast=S.cast.filter(x=>x.id!==c.id);S.chats[c.id]=S.chats[c.id]||[];sv();rContacts();toast('已移入通讯录好友');openProf(c.id)}}
    else{$('pf-go').onclick=()=>{$('sp-prof').classList.remove('on');openChat(cid)};$('pf-del').onclick=()=>modal('删除联系人',`确定删除「${E(c.remark||c.name)}」？`,()=>{S.contacts=S.contacts.filter(x=>x.id!==cid);delete S.chats[cid];$('sp-prof').classList.remove('on');sv();rChats();rContacts()})}
  }
  $('f-av').onchange=function(){const f=this.files[0];if(!f)return;compImg(f,240,d=>{if(avTarget==='self'){S.profile.avatar=d;updHead();rPyq()}else{const c=S.contacts.find(x=>x.id===avTarget)||S.cast.find(x=>x.id===avTarget);if(c){c.avatar=d;openProf(avTarget)}}sv();rChats();rContacts();toast('头像已更新')});this.value=''};
  $('f-ref').onchange=function(){const f=this.files[0];if(!f||!refTarget)return;compImg(f,420,d=>{const c=S.contacts.find(x=>x.id===refTarget.cid)||S.cast.find(x=>x.id===refTarget.cid);if(c){c.imgLock.refs[refTarget.idx]=d;sv();openProf(refTarget.cid)}refTarget=null});this.value=''};
  $('btn-me-prof').onclick=()=>{avTarget='self';$('f-av').click()};

  $('btn-shop').onclick=()=>{rShop();$('sp-shop').classList.add('on')};
  function rShop(){
    const cats=['全部','摄影','穿搭','美妆','甜品','数码','礼物'];
    $('shop-tabs').innerHTML=cats.map(c=>`<span class="shop-tab ${shopCat===c?'on':''}" data-sc="${c}">${c}</span>`).join('')+`<span class="shop-tab" id="shop-diy" style="color:var(--lk)">+ 上架</span>`;
    document.querySelectorAll('[data-sc]').forEach(t=>t.onclick=()=>{shopCat=t.dataset.sc;rShop()});
    $('shop-diy').onclick=()=>modal('自定义上架好物',`<input id="gd-n" placeholder="商品名"><input id="gd-p" type="number" placeholder="价格"><select id="gd-c">${cats.slice(1).map(c=>`<option>${c}</option>`).join('')}</select>`,()=>{const n=$('gd-n').value.trim(),p=parseFloat($('gd-p').value);if(!n||!p||p<=0)return true;S.goods.unshift({id:uid('g'),cat:$('gd-c').value,name:n,price:p});sv();rShop()});
    const list=S.goods.filter(g=>shopCat==='全部'||g.cat===shopCat);
    $('shop-body').innerHTML=`<div class="shop-grid">${list.map(g=>`<div class="goods-card"><div class="goods-pic"><div style="font-size:11px;opacity:.75">${E(g.cat)}</div><div style="font-size:13px;font-weight:600;margin-top:4px">${E(g.name)}</div></div><div class="goods-body"><div class="goods-nm">${E(g.name)}</div><div class="goods-pr">${fm(g.price)}</div><div class="goods-acts"><button class="add" data-ga="${g.id}">加车</button><button class="buy" data-gb="${g.id}">买/代付</button></div></div></div>`).join('')}</div>`;
    document.querySelectorAll('[data-ga]').forEach(b=>b.onclick=()=>{const g=S.goods.find(x=>x.id===b.dataset.ga);S.cart.push(g);sv();toast('已加入购物车')});
    document.querySelectorAll('[data-gb]').forEach(b=>b.onclick=()=>{const g=S.goods.find(x=>x.id===b.dataset.gb);openPayOpt(g)});
  }
  $('shop-cart-btn').onclick=()=>modal('购物车',S.cart.length?S.cart.map(g=>`<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:.5px solid #eee"><span>${E(g.name)}</span><span style="color:var(--tb)">${fm(g.price)}</span></div>`).join(''):'购物车空空如也',()=>{S.cart.forEach(g=>{if(S.wallet.balance>=g.price){S.wallet.balance=+(S.wallet.balance-g.price).toFixed(2);S.bag.unshift({id:uid('bg'),name:g.name,price:g.price,from:'自购'})}});S.cart=[];sv();updHead();toast('已结算入背包')});
  function openPayOpt(g){
    const targets=[{id:'grp_family',name:'零花钱紧急救援全家桶'},...S.contacts];
    modal(g.name,`<div style="font-size:15px;color:var(--tb);font-weight:700;margin-bottom:8px">${fm(g.price)}</div><button class="btn tb" id="op-self">自付扣零钱入背包</button><div style="font-size:12px;color:#888;margin:10px 0 4px">或找人代付（发送卡片到微信）：</div><select id="op-to">${targets.map(t=>`<option value="${t.id}">${E(t.name)}</option>`).join('')}</select><input id="op-nt" value="求报销！买个好东西" placeholder="代付备注"><button class="btn s" id="op-ask" style="margin-top:8px">发送找人代付卡片</button>`,null,true);
    setTimeout(()=>{$('op-self').onclick=()=>{if(S.wallet.balance<g.price){toast('零钱不足，可点找人代付');return}S.wallet.balance=+(S.wallet.balance-g.price).toFixed(2);S.wallet.ledger.unshift({id:uid('l'),title:'好物-'+g.name,time:S.clock.date+' '+S.clock.time,amount:g.price,type:'minus'});S.bag.unshift({id:uid('bg'),name:g.name,price:g.price,from:'自购'});sv();updHead();closeM();toast('已入背包')};$('op-ask').onclick=()=>{const to=$('op-to').value;pushM(to,{sender:'self',type:'pay',itemName:g.name,price:g.price,note:$('op-nt').value.trim(),payStatus:'pending'});closeM();$('sp-shop').classList.remove('on');openChat(to);toast('已发送代付请求')}},10);
  }
  function openBag(){
    $('bag-body').innerHTML=S.bag.length?S.bag.map(it=>`<div class="card" style="display:flex;justify-content:space-between;align-items:center"><div><b>${E(it.name)}</b><div style="font-size:12px;color:#888">${E(it.from)} · ${fm(it.price)}</div></div><button class="nb pri" data-snd="${it.id}">送出</button></div>`).join(''):`<div style="padding:32px;text-align:center;color:#999">背包空空如也，去发现页「精选好物商店」逛逛</div>`;
    $('sp-bag').classList.add('on');
    document.querySelectorAll('[data-snd]').forEach(b=>b.onclick=()=>{const it=S.bag.find(x=>x.id===b.dataset.snd),to=curChat||'mingzhan';S.bag=S.bag.filter(x=>x.id!==it.id);pushM(to,{sender:'self',type:'text',text:`[送出礼物] ${it.name}（${fm(it.price)}）`});sv();updHead();openBag();toast('已送出到聊天')});
  }
  $('btn-bag').onclick=openBag;
  $('btn-fav').onclick=()=>{$('fav-body').innerHTML=S.favs.length?S.favs.map(f=>`<div class="card"><div style="font-size:12px;color:#888;margin-bottom:4px">${E(f.from)} · ${E(f.time)}</div><div style="font-size:14px;color:#222;white-space:pre-wrap">${E(f.text)}</div></div>`).join(''):'<div style="padding:32px;text-align:center;color:#999">暂无收藏</div>';$('sp-fav').classList.add('on')};

  $('btn-pyq').onclick=()=>{rPyq();$('sp-pyq').classList.add('on')};
  $('btn-god-grp').onclick=()=>openChat('grp_sy');
  $('pyq-scr').onscroll=function(){$('pyq-nav').classList.toggle('sc',this.scrollTop>180)};
  $('pyq-gear').onclick=()=>{$('sp-pyq').classList.remove('on');openPyqCfg()};
  $('pyq-cov').onclick=()=>{modal('更换朋友圈封面',`<input id="cv-u" placeholder="粘贴图片直链 URL (https://...)"><button class="btn s" id="cv-pk" style="margin-top:8px">从手机相册选择</button>`,()=>{const u=$('cv-u').value.trim();if(!/^https?:\/\//i.test(u))return true;S.profile.cover=u;sv();rPyq();toast('封面已更换')});setTimeout(()=>{const b=$('cv-pk');if(b)b.onclick=()=>{closeM();$('f-cov').click()}},10)};
  $('f-cov').onchange=function(){const f=this.files[0];if(!f)return;compImg(f,900,d=>{S.profile.cover=d;sv();rPyq();toast('封面已更换')});this.value=''};
  $('pyq-cam').onclick=()=>{pubImgs=[];pubLoc='北京市·城北湿地公园';pubNotif=[];rPub();$('sp-pub').classList.add('on')};
  function rPub(){
    $('pub-body').innerHTML=`<div class="card"><textarea id="pb-t" rows="4" style="width:100%;border:0;outline:0;font-size:15px;resize:none" placeholder="这一刻的想法..."></textarea><div class="ref-slots" style="margin-top:8px">${pubImgs.map((u,i)=>`<div class="ref-slot"><img src="${u}"><button class="ref-rm" data-pr="${i}">×</button></div>`).join('')}${pubImgs.length<9?`<div class="ref-slot" id="pb-add">+ 图片</div>`:''}</div></div><div class="grp"><div class="cell ni" id="pb-lc"><div class="cl"><span>所在位置</span></div><div class="cr"><span>${E(pubLoc)}</span>${IC.arr}</div></div><div class="cell ni"><div class="cl"><span>提醒谁看</span></div><div class="cr"><span>${pubNotif.length?pubNotif.map(i=>getP(i).name).join('、'):'未选择'}</span></div></div><div style="padding:0 14px 12px">${S.contacts.map(c=>`<span class="chip ${pubNotif.includes(c.id)?'on':''}" data-pn="${c.id}">${E(c.name)}</span>`).join('')}</div></div>`;
    document.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{pubImgs.splice(+b.dataset.pr,1);rPub()});
    if($('pb-add'))$('pb-add').onclick=()=>$('f-pyq-imgs').click();
    $('pb-lc').onclick=()=>modal('修改定位',`<input id="pl-i" value="${E(pubLoc)}">`,()=>{pubLoc=$('pl-i').value.trim();rPub()});
    document.querySelectorAll('[data-pn]').forEach(ch=>ch.onclick=()=>{const i=pubNotif.indexOf(ch.dataset.pn);if(i>=0)pubNotif.splice(i,1);else pubNotif.push(ch.dataset.pn);rPub()});
  }
  $('f-pyq-imgs').onchange=function(){Array.from(this.files||[]).slice(0,9-pubImgs.length).forEach(f=>compImg(f,700,d=>{pubImgs.push(d);rPub()}));this.value=''};
  $('pub-go').onclick=()=>{const t=$('pb-t').value.trim();if(!t&&!pubImgs.length){toast('填文字或选图');return}S.moments.unshift({id:uid('py'),authorId:'self',text:t,images:pubImgs.slice(),location:pubLoc,time:'刚刚',likes:[],comments:[]});sv();$('sp-pub').classList.remove('on');rPyq();toast('已发表')};

  function rPyq(){
    $('pyq-cov').style.backgroundImage=S.profile.cover?`url(${S.profile.cover})`:'';
    $('pyq-snm').textContent=S.profile.name;$('pyq-sav').innerHTML=S.profile.avatar?`<img src="${S.profile.avatar}">`:avSvg(S.profile.name);
    $('pyq-sbar').innerHTML=`当前存档：<strong>${E(S.saveName)}</strong>`;
    const onlyM=S.pyqCfg.onlyMutual;
    $('pyq-list').innerHTML=S.moments.map(m=>{
      if(onlyM&&!isFr(m.authorId))return '';
      const au=getP(m.authorId),imgs=m.images||[];
      const gr=imgs.length?`<div class="pyq-gr">${imgs.map(s=>`<div data-pv="${E(s)}"><img src="${s}"></div>`).join('')}</div>`:'';
      const lks=(m.likes||[]).filter(id=>!onlyM||isFr(id));
      const cms=(m.comments||[]).filter(c=>!onlyM||isFr(c.authorId));
      const selfLk=(m.likes||[]).includes('self');
      const ib=(lks.length||cms.length)?`<div class="pyq-ib">${lks.length?`<div class="pyq-lk">${IC.hrt}<span>${lks.map(id=>E(getP(id).name)).join('，')}</span></div>`:''}${cms.map(c=>`<div class="pyq-cm" data-rcm="${m.id}" data-rn="${E(getP(c.authorId).name)}"><b>${E(getP(c.authorId).name)}</b>${c.replyTo?`回复<b>${E(c.replyTo)}</b>`:''}：${E(c.text)}</div>`).join('')}</div>`:'';
      return `<div class="pyq-post"><div class="pyq-pav">${au.avatar?`<img src="${au.avatar}">`:avSvg(au.name)}</div><div class="pyq-pb"><div class="pyq-pa">${E(au.name)}</div>${m.text?`<div class="pyq-pt">${E(m.text)}</div>`:''}${gr}${m.location?`<div class="pyq-loc">${IC.locSm}<span>${E(m.location)}</span></div>`:''}<div class="pyq-mt"><span>${E(m.time)}</span><button class="pyq-dots" data-pp="${m.id}">${IC.dots}</button><div class="pyq-pop ${pyqPop===m.id?'on':''}"><button data-pl="${m.id}">${selfLk?'取消':'赞'}</button><button data-pc="${m.id}">评论</button></div></div>${ib}</div></div>`;
    }).join('');
    document.querySelectorAll('[data-pv]').forEach(e=>e.onclick=()=>{lboxSrc=e.dataset.pv;$('lbox-i').src=lboxSrc;$('lbox').classList.add('on')});
    document.querySelectorAll('[data-pp]').forEach(b=>b.onclick=e=>{e.stopPropagation();pyqPop=pyqPop===b.dataset.pp?null:b.dataset.pp;rPyq()});
    document.querySelectorAll('[data-pl]').forEach(b=>b.onclick=e=>{e.stopPropagation();const m=S.moments.find(x=>x.id===b.dataset.pl),i=m.likes.indexOf('self');if(i>=0)m.likes.splice(i,1);else m.likes.push('self');pyqPop=null;sv();rPyq()});
    document.querySelectorAll('[data-pc]').forEach(b=>b.onclick=e=>{e.stopPropagation();pyqPop=null;pyqCmtPid=b.dataset.pc;pyqCmtTo='';$('pyq-ci').placeholder='评论';$('pyq-cb').classList.add('on');$('pyq-ci').focus()});
    document.querySelectorAll('[data-rcm]').forEach(r=>r.onclick=()=>{pyqCmtPid=r.dataset.rcm;pyqCmtTo=r.dataset.rn;$('pyq-ci').placeholder='回复'+pyqCmtTo+'：';$('pyq-cb').classList.add('on');$('pyq-ci').focus()});
  }
  $('pyq-cs').onclick=()=>{const v=$('pyq-ci').value.trim();if(!v||!pyqCmtPid)return;S.moments.find(x=>x.id===pyqCmtPid).comments.push({id:uid('pc'),authorId:'self',text:v,replyTo:pyqCmtTo});$('pyq-ci').value='';$('pyq-cb').classList.remove('on');sv();rPyq()};
  $('pyq-ref').onclick=async function(){
    const n=S.pyqCfg.genCount||5;
    if(!API.txt.url||!API.txt.key||!API.txt.model){
      const p=`【朋友圈生成】\n时间：${S.clock.date} ${S.clock.time}\n情境：${S.scene}\n从好友（${S.contacts.map(c=>c.name).join('、')}）中生成${n}条朋友圈，仅返回JSON数组：[{"authorId":"","text":"","location":"","time":"刚刚"}]`;
      modal('刷新动态（免费手动模式）',`<textarea id="pr-q" rows="4" class="sel">${E(p)}</textarea><button class="btn s" id="pr-c" style="margin-top:6px">复制指令</button><textarea id="pr-a" rows="3" class="sel" placeholder="粘贴返回JSON"></textarea>`,()=>{try{const a=JSON.parse($('pr-a').value.replace(/```json|```/gi,'').trim());(Array.isArray(a)?a:[a]).forEach(x=>{const c=S.contacts.find(k=>k.id===x.authorId||k.name===x.authorId)||S.contacts[0];S.moments.unshift({id:uid('py'),authorId:c.id,text:x.text,images:[],location:x.location||'北京市',time:x.time||'刚刚',likes:[],comments:[]})});sv();rPyq();toast('已刷入新动态')}catch(e){toast('JSON无效');return true}});
      setTimeout(()=>$('pr-c').onclick=()=>copySafe($('pr-q').value,'已复制'),10);return;
    }
    this.textContent='刷新中...';
    try{
      const r=await fetch(ep(API.txt.url),{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+API.txt.key},body:JSON.stringify({model:API.txt.model,temperature:.8,messages:[{role:'system',content:`生成${n}条朋友圈JSON数组：[{"authorId":"","text":"","location":"","time":"刚刚"}]，仅从${S.contacts.map(c=>c.id+':'+c.name).join('、')}选。`},{role:'user',content:S.scene}]})});
      const j=await r.json(),a=JSON.parse((j.choices?.[0]?.message?.content||'[]').replace(/```json|```/gi,'').trim());
      (Array.isArray(a)?a:[a]).forEach(x=>{const c=S.contacts.find(k=>k.id===x.authorId||k.name===x.authorId)||S.contacts[0];S.moments.unshift({id:uid('py'),authorId:c.id,text:x.text,images:[],location:x.location||'北京市',time:x.time||'刚刚',likes:[],comments:[]})});sv();rPyq();toast(`已新增 ${n} 条动态`);
    }catch(e){toast('刷新失败：'+e.message)}finally{this.textContent='刷新动态'}
  };

  $('btn-wallet').onclick=()=>{
    $('wal-body').innerHTML=`<div class="w-hero"><div style="font-size:13px;opacity:.9">零钱余额（元）</div><div style="font-size:30px;font-weight:600;margin-top:6px">${fm(S.wallet.balance)}</div></div><div style="padding:0 12px 12px"><button class="btn" id="w-top">零钱入账</button></div><div class="sec">账单明细</div><div class="list">${S.wallet.ledger.map(l=>`<div class="cell ni" style="cursor:default"><div><div style="font-size:14px">${E(l.title)}</div><div style="font-size:11.5px;color:#888">${E(l.time)}</div></div><div style="font-weight:600;color:${l.type==='plus'?'#FA9D3B':'#191919'}">${l.type==='plus'?'+':'-'}${fm(l.amount)}</div></div>`).join('')}</div>`;
    $('sp-wallet').classList.add('on');
    $('w-top').onclick=()=>modal('零钱入账',`<input id="wa" type="number" value="5000"><input id="wn" value="家里打款">`,()=>{const a=parseFloat($('wa').value);if(!a||a<=0)return true;S.wallet.balance=+(S.wallet.balance+a).toFixed(2);S.wallet.ledger.unshift({id:uid('l'),title:$('wn').value||'入账',time:S.clock.date+' '+S.clock.time,amount:a,type:'plus'});sv();$('btn-wallet').click()});
  };

  function openPyqCfg(){
    const cc=getCCfg();
    $('pyqcfg-body').innerHTML=`<div class="card"><b style="font-size:14px">全局语音与聊天习惯（可进单人资料页单独改）</b>
      <div class="cell ni" style="padding:8px 0"><div class="cl"><span style="font-size:14px">启用语音功能（总开关）</span></div><div class="sw ${cc.voiceEnabled?'on':''}" id="pc-ve"></div></div>
      <div style="font-size:12px;color:#888;margin:2px 0 6px">关闭时隐藏语音按钮；开启后不填 MiniMax Key 也能玩免费模拟语音条＋长按转文字。</div>
      <div class="cell ni" style="padding:6px 0"><div class="cl"><span style="font-size:14px">仅显示共同好友的赞与评论</span></div><div class="sw ${S.pyqCfg.onlyMutual?'on':''}" id="pc-m"></div></div>
    </div>
    <div class="card"><div class="fld"><label>剧情日期</label><input type="date" id="pc-d" value="${S.clock.date}"></div><div class="fld"><label>剧情时间</label><input type="time" id="pc-t" value="${S.clock.time}"></div><div class="fld"><label>朋友圈每次刷新条数</label><select id="pc-gn">${[3,5,7].map(n=>`<option value="${n}" ${S.pyqCfg.genCount===n?'selected':''}>${n} 条</option>`).join('')}</select></div><button class="btn" id="pc-sv">保存</button></div>`;
    $('sp-pyqcfg').classList.add('on');
    $('pc-ve').onclick=function(){S.chatCfg.voiceEnabled=!S.chatCfg.voiceEnabled;this.classList.toggle('on',S.chatCfg.voiceEnabled);sv();updHead();toast(S.chatCfg.voiceEnabled?'已开启语音功能（进聊天栏左下角切换）':'已关闭并隐藏语音按钮')};
    $('pc-m').onclick=function(){S.pyqCfg.onlyMutual=!S.pyqCfg.onlyMutual;this.classList.toggle('on',S.pyqCfg.onlyMutual);sv();updHead()};
    $('pc-sv').onclick=()=>{S.clock.date=$('pc-d').value;S.clock.time=$('pc-t').value;S.pyqCfg.genCount=+$('pc-gn').value||5;sv();updHead();toast('已保存');$('sp-pyqcfg').classList.remove('on')};
  }
  $('btn-pyq-cfg').onclick=openPyqCfg;

  let imgTab='cfg';
  function rApi(){
    const cur=API.img.mode==='nai'?API.img.nai:API.img.openai,t=API.tts,cc=getCCfg();
    $('api-body').innerHTML=`<div class="card"><b style="font-size:14px">文字 API（留空启用免费手动模式）</b><div class="fld" style="margin-top:8px"><label>Base URL</label><input id="at-u" value="${E(API.txt.url)}" placeholder="https://api.openai.com/v1"></div><div class="fld"><label>API Key（仅存本机，导出自动剔除）</label><input type="password" id="at-k" value="${E(API.txt.key)}"></div><div class="fld"><label>Model</label><input id="at-m" value="${E(API.txt.model)}"></div><button class="btn" id="at-sv">保存文字 API</button></div>
    <div class="card"><b style="font-size:14px">生图 API（独立分离）</b><div class="seg" style="margin-top:8px"><button class="${imgTab==='cfg'?'on':''}" data-it="cfg">接口设置</button><button class="${imgTab==='pr'?'on':''}" data-it="pr">提示词</button><button class="${imgTab==='sc'?'on':''}" data-it="sc">使用场景</button></div>
    ${imgTab==='cfg'?`<div class="fld"><label>渠道分存</label><select id="ai-mode"><option value="openai" ${API.img.mode==='openai'?'selected':''}>OpenAI 兼容中转站</option><option value="nai" ${API.img.mode==='nai'?'selected':''}>NovelAI 原生</option></select></div><div class="fld"><label>URL</label><input id="ai-u" value="${E(cur.url)}"></div><div class="fld"><label>Key</label><input type="password" id="ai-k" value="${E(cur.key)}"></div><div class="fld"><label>Model</label><input id="ai-m" value="${E(cur.model)}"></div>`:imgTab==='pr'?`<div class="fld"><label>全局基础提示词</label><textarea id="ai-pr" rows="4">${E(API.img.prompt)}</textarea></div>`:`<div class="cell ni" style="padding:8px 0"><div class="cl"><span>聊天拍图生图</span></div><div class="sw ${API.img.sceneChat?'on':''}" id="sc-c"></div></div><div class="cell ni" style="padding:8px 0"><div class="cl"><span>朋友圈配图冲洗</span></div><div class="sw ${API.img.scenePyq?'on':''}" id="sc-p"></div></div>`}
    <button class="btn s" id="ai-sv">保存生图配置</button></div>
    <div class="card"><b style="font-size:14px">语音 TTS · MiniMax（可选，国内直连）</b>
      <div class="cell ni" style="padding:8px 0"><div class="cl"><span style="font-size:14px">语音功能总开关</span></div><div class="sw ${cc.voiceEnabled?'on':''}" id="tt-en"></div></div>
      <div style="font-size:11.5px;color:#888;margin-bottom:6px">随时换音色不用重传文件；不填 Key 则走免费模拟声波＋长按转文字。</div>
      <div class="fld"><label>API URL</label><input id="tt-u" value="${E(t.url)}"></div>
      <div class="fld"><label>GroupId</label><input id="tt-g" value="${E(t.groupId)}" placeholder="MiniMax 开放平台 GroupId"></div>
      <div class="fld"><label>API Key（仅存本机，导出自动剔除）</label><input type="password" id="tt-k" value="${E(t.key)}"></div>
      <div class="fld"><label>模型</label><input id="tt-m" value="${E(t.model)}" placeholder="speech-02-hd"></div>
      <div class="fld"><label>默认音色 ID（单人可在资料页单独覆盖）</label><input id="tt-v" value="${E(t.voiceId)}" placeholder="如：male-qn-qingse"></div>
      <div class="row2"><button class="btn" id="tt-sv">保存语音配置</button><button class="btn s" id="tt-try">试听音色</button></div>
    </div>`;
    document.querySelectorAll('[data-it]').forEach(b=>b.onclick=()=>{imgTab=b.dataset.it;rApi()});
    $('at-sv').onclick=()=>{API.txt={url:$('at-u').value.trim(),key:$('at-k').value.trim(),model:$('at-m').value.trim()};svApi();updHead();toast('文字 API 已保存')};
    if($('ai-mode'))$('ai-mode').onchange=function(){API.img.mode=this.value;svApi();rApi()};
    if($('sc-c'))$('sc-c').onclick=function(){API.img.sceneChat=!API.img.sceneChat;this.classList.toggle('on',API.img.sceneChat);svApi()};
    if($('sc-p'))$('sc-p').onclick=function(){API.img.scenePyq=!API.img.scenePyq;this.classList.toggle('on',API.img.scenePyq);svApi()};
    $('ai-sv').onclick=()=>{if($('ai-u')){const o=API.img.mode==='nai'?API.img.nai:API.img.openai;o.url=$('ai-u').value.trim();o.key=$('ai-k').value.trim();o.model=$('ai-m').value.trim()}if($('ai-pr'))API.img.prompt=$('ai-pr').value.trim();svApi();toast('生图配置已保存')};
    $('tt-en').onclick=function(){S.chatCfg.voiceEnabled=!S.chatCfg.voiceEnabled;this.classList.toggle('on',S.chatCfg.voiceEnabled);sv();updHead()};
    const grabTTS=()=>{API.tts={url:$('tt-u').value.trim()||'https://api.minimaxi.com/v1/t2a_v2',groupId:$('tt-g').value.trim(),key:$('tt-k').value.trim(),model:$('tt-m').value.trim()||'speech-02-hd',voiceId:$('tt-v').value.trim()};svApi()};
    $('tt-sv').onclick=()=>{grabTTS();toast('语音配置已保存')};
    $('tt-try').onclick=()=>{grabTTS();playTTS('嗯，听见了。',API.tts.voiceId)};
  }
  $('btn-api').onclick=()=>{rApi();$('sp-api').classList.add('on')};

  $('btn-bak').onclick=()=>{
    $('bak-body').innerHTML=`<div class="sb-tip ${lsOk?'sb-ok':'sb-warn'}">存储状态检测：${lsOk?'localStorage 可用，数据已本地持久化（独立键名 wx_mm_v9）。':'当前处于沙盒/无痕受限环境，退出将丢失进度，请务必导出 JSON 备份！'}</div><div class="card"><div style="font-size:14.5px;font-weight:600;margin-bottom:6px">安全备份 JSON（自动剔除全部 API Key）</div><label style="display:flex;align-items:center;gap:6px;font-size:13px;color:#555;margin-bottom:10px"><input type="checkbox" id="bk-strip" checked style="width:15px;height:15px"> 剥离大体积 Base64 图片</label><div class="row2"><button class="btn" id="bk-cp">生成并复制</button><button class="btn s" id="bk-dl">下载 .json</button></div><div class="fld" style="margin-top:10px"><textarea id="bk-tx" rows="7" class="sel" placeholder="点击生成导出或粘贴 JSON..."></textarea></div><div class="row2"><button class="btn s" id="bk-file">选文件导入</button><button class="btn" id="bk-imp">从文本框恢复</button></div></div>`;
    $('sp-bak').classList.add('on');
    const build=()=>{const cl=JSON.parse(JSON.stringify(S));if($('bk-strip').checked){cl.profile.avatar='';cl.profile.chatBg='';cl.profile.cover='';cl.contacts.forEach(c=>{c.avatar='';if(c.imgLock)c.imgLock.refs=['','','']});cl.cast.forEach(c=>c.avatar='');cl.stkGroups.forEach(g=>g.items.forEach(it=>{if(it.url&&it.url.startsWith('data:'))it.url=''}));Object.keys(cl.chats).forEach(k=>cl.chats[k].forEach(m=>{if(m.src&&m.src.startsWith('data:'))m.src='';if(m.origSrc&&m.origSrc.startsWith('data:'))m.origSrc=''}));cl.moments.forEach(m=>m.images=(m.images||[]).filter(u=>!u.startsWith('data:')))}return JSON.stringify(cl)};
    $('bk-cp').onclick=()=>{const r=build();$('bk-tx').value=r;$('bk-tx').select();copySafe(r,'已生成并复制（不含任何 Key）')};
    $('bk-dl').onclick=()=>{const r=build();$('bk-tx').value=r;try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([r],{type:'application/json'}));a.download='wx_mm_v9_backup.json';a.click();toast('已触发下载')}catch(e){toast('请直接复制文本框内容')}};
    $('bk-file').onclick=()=>$('f-json').click();
    $('bk-imp').onclick=()=>{try{const p=JSON.parse($('bk-tx').value.trim());if(!p.contacts||!p.groups||!p.chats)throw new Error('结构无效');S=p;sv();updHead();rChats();rContacts();toast('恢复成功');$('sp-bak').classList.remove('on')}catch(e){toast('导入失败：'+e.message)}};
  };
  $('f-json').onchange=function(){const f=this.files[0];if(!f)return;const r=new FileReader();r.onload=e=>{$('bk-tx').value=e.target.result;toast('已读取，点「从文本框恢复」')};r.readAsText(f);this.value=''};

  updHead();rChats();rContacts();
})();
