/* Optional visual navigation only; does not read or change corpus/chart data. */
(function(){
  'use strict';
  function addFieldGuideActions(){
    const hero=document.querySelector('#home.hero');
    if(!hero||hero.querySelector('.guide-actions'))return;
    const intro=hero.querySelector('p:not(.method-note)');
    if(!intro)return;
    const actions=document.createElement('div');
    actions.className='guide-actions';
    const explore=document.createElement('a');
    explore.className='guide-action guide-action--main';
    explore.href='#explorer';
    explore.dataset.en='Explore the corpus';
    explore.dataset.zh='探索鳥名語料';
    explore.textContent='Explore the corpus  →';
    const cases=document.createElement('a');
    cases.className='guide-action guide-action--quiet';
    cases.href='#cases';
    cases.dataset.en='View 40 cases';
    cases.dataset.zh='查看40條案例';
    cases.textContent='View 40 cases';
    actions.append(explore,cases);
    intro.insertAdjacentElement('afterend',actions);
    const updateLabels=()=>{
      const chinese=document.documentElement.lang.toLowerCase().startsWith('zh');
      explore.textContent=(chinese?explore.dataset.zh:explore.dataset.en)+'  →';
      cases.textContent=chinese?cases.dataset.zh:cases.dataset.en;
    };
    updateLabels();
    new MutationObserver(updateLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addFieldGuideActions);
  else addFieldGuideActions();
})();
