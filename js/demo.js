/* AI 工作流示範：依學院切換情境，逐步播放動畫 */
(function () {
  'use strict';
  var SC = window.SCENARIOS;
  if (!SC) return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  function wait(ms){return new Promise(function(r){setTimeout(r,reduce?Math.min(ms,30):ms)})}
  var keys=Object.keys(SC),cur=keys[0],busy=false;
  var tabs=document.getElementById('tabs'),run=document.getElementById('run'),inbox=document.getElementById('inbox'),flow=document.getElementById('flow'),sth=document.getElementById('sth'),stb=document.getElementById('stb'),doneMsg=document.getElementById('doneMsg'),jump=document.getElementById('jump'),out=document.getElementById('out');
  var steps=[],links=[];
  keys.forEach(function(k){
    var b=document.createElement('button');b.type='button';b.textContent=k;b.setAttribute('role','tab');
    b.id='tab-'+keys.indexOf(k);b.setAttribute('aria-controls','out');
    b.addEventListener('click',function(){if(!busy){cur=k;render()}});
    tabs.appendChild(b);
  });
  /* 方向鍵切換學院（WAI-ARIA tabs 模式） */
  tabs.addEventListener('keydown',function(e){
    if(busy)return;
    var i=keys.indexOf(cur),n=keys.length,j=null;
    if(e.key==='ArrowRight'||e.key==='ArrowDown')j=(i+1)%n;
    else if(e.key==='ArrowLeft'||e.key==='ArrowUp')j=(i-1+n)%n;
    else if(e.key==='Home')j=0;
    else if(e.key==='End')j=n-1;
    if(j===null)return;
    e.preventDefault();cur=keys[j];render();tabs.children[j].focus();
  });
  jump.addEventListener('click',function(e){
    e.preventDefault();
    out.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
    out.focus({preventScroll:true});
  });
  function rawLines(d,shown){
    return d.raw.map(function(l){return '<p class="ln'+(shown?' in':'')+'">'+l.replace(/\[\[(.+?)\]\]/g,'<mark>$1</mark>')+'</p>'}).join('');
  }
  function render(){
    var d=SC[cur];
    Array.prototype.forEach.call(tabs.children,function(b){var on=b.textContent===cur;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1});
    out.setAttribute('aria-labelledby','tab-'+keys.indexOf(cur));
    doneMsg.textContent='';jump.hidden=true;
    inbox.innerHTML='<b>丟進來的資料</b>'+d.input;
    flow.innerHTML='';steps=[];links=[];
    d.steps.forEach(function(st,i){
      var li=document.createElement('li');li.className='step';
      li.innerHTML='<span class="no">'+(i+1)+'</span><div><b>'+st[0]+'</b><span>'+st[1]+'</span></div>';
      flow.appendChild(li);steps.push(li);
      if(i<d.steps.length-1){var l=document.createElement('li');l.className='link';l.setAttribute('aria-hidden','true');flow.appendChild(l);links.push(l)}
    });
    sth.innerHTML='原始資料，還沒整理<span class="sample">示意內容</span>';
    stb.innerHTML='<div class="doc dim">'+rawLines(d,true)+'</div><p class="idle" style="margin-top:14px">按下「執行範例流程」，看這些資料一步一步被整理。</p>';
    run.textContent='執行範例流程';
  }
  function setBusy(v){busy=v;run.disabled=v;Array.prototype.forEach.call(tabs.children,function(b){b.disabled=v})}
  function head(i,d){sth.innerHTML='步驟 '+(i+1)+'：'+d.steps[i][0]+'<span class="sample">示意內容</span>'}

  async function s1(d){
    stb.innerHTML='<div class="file"><span class="tag">'+d.tag+'</span><div><b>'+d.file+'</b><div class="prog"><i id="pb"></i></div></div></div><p class="stnote" id="sn"></p>';
    await wait(80);document.getElementById('pb').style.width='100%';
    await wait(1100);document.getElementById('sn').textContent='已收到，開始處理';
    await wait(600);
  }
  async function s2(d){
    stb.innerHTML='<div class="doc">'+rawLines(d,false)+'</div><p class="count" id="cn">AI 正在閱讀…</p>';
    var ln=stb.querySelectorAll('.ln');
    for(var i=0;i<ln.length;i++){ln[i].classList.add('in');await wait(220)}
    await wait(300);
    var mk=stb.querySelectorAll('mark'),c=document.getElementById('cn');
    for(var j=0;j<mk.length;j++){mk[j].classList.add('hit');c.textContent='AI 標出 '+(j+1)+' 個重點';await wait(520)}
    await wait(400);
  }
  async function s3(d){
    stb.innerHTML='<div class="doc typed" id="tp"></div>';
    var tp=document.getElementById('tp');
    for(var i=0;i<d.typed.length;i++){
      var p=document.createElement('p');tp.appendChild(p);
      if(reduce){p.textContent=d.typed[i];continue}
      p.classList.add('cur');
      for(var k=0;k<d.typed[i].length;k++){p.textContent+=d.typed[i][k];await wait(32)}
      p.classList.remove('cur');await wait(180);
    }
    await wait(500);
  }
  async function s4(d){
    stb.innerHTML='<div class="msg pop"><div class="from"><span class="av">AI</span>'+d.from+'・'+d.time+'</div>'+d.msg.map(function(m){return '<p>'+m+'</p>'}).join('')+'</div><p class="status" id="stt">已送出，負責的人收到了</p>';
    await wait(900);document.getElementById('stt').classList.add('on');
    await wait(900);
    stb.insertAdjacentHTML('beforeend','<div class="cmp"><div class="row"><span>手動做</span><div class="bar"><i data-w="100"></i></div><b>'+d.manual+'</b></div><div class="row"><span>用工作流</span><div class="bar"><i class="fast" data-w="3"></i></div><b>約 30 秒</b></div></div><p class="next">這類流程，你會在第 5–8 週親手做出來。<a href="#path">看課程架構</a></p>');
    await wait(60);
    Array.prototype.forEach.call(stb.querySelectorAll('.bar i'),function(el){el.style.width=el.getAttribute('data-w')+'%'});
  }
  var fns=[s1,s2,s3,s4];
  run.addEventListener('click',async function(){
    var d=SC[cur];
    setBusy(true);doneMsg.textContent='';jump.hidden=true;
    steps.forEach(function(s){s.className='step'});
    for(var i=0;i<fns.length;i++){
      if(i>0){var l=links[i-1];l.classList.add('go');await wait(450);l.classList.remove('go')}
      steps[i].className='step on';head(i,d);
      await fns[i](d);
      steps[i].className='step done';
    }
    run.textContent='再執行一次';setBusy(false);
    doneMsg.textContent='範例已完成';jump.hidden=false;
  });
  render();
})();
