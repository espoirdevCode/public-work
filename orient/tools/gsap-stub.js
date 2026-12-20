/* Mini-GSAP de test (aucun réseau) : exécute les fonctions, saute les durées. Ne sert qu'à check-dessins. */
(function(){function tl(o){var t={calls:[],_d:0,to:function(){return t},fromTo:function(){return t},from:function(){return t},set:function(){return t},kill:function(){},progress:function(){return t},duration:function(){return 1},
 add:function(f){if(typeof f==="function")try{f()}catch(e){console.error("tl.add: "+e.message)};return t}};if(o&&o.onComplete)setTimeout(o.onComplete,0);return t}
window.gsap={timeline:tl,to:function(){},from:function(){},fromTo:function(){},set:function(){},globalTimeline:{clear:function(){}}}})();
