import{Zr as e,_t as t,ai as n,bt as r,ei as i,gt as a}from"./index-h7jRc6dQ.js";import{t as o}from"./tickmark-BehXk5IF.js";var s=n({renderAdvice:()=>l});function c(e,t,n,r,a){let o=-t*e/100-8-2,s=-n*e/100+8-2,c=`M 12 ${o} 
                    A 4 4 0 0 0 20 ${o}
                    V ${s}
                    A 4 4 0 0 0 12 ${s}
                    Z`;return i`<path d=${c} fill=${r} stroke=${a} stroke-width="1" vector-effect="non-scaling-stroke" />`}function l(n,s,l){if(s.type===t.caution){let t,u=null;s.state===a.hinted?t=`var(--instrument-frame-tertiary-color)`:s.state===a.regular?t=`var(--instrument-tick-mark-tertiary-color)`:(t=`var(--on-caution-active-color)`,u=`var(--alert-caution-color)`);let d=[],f=l?50:-50;for(let e=-100;e<300;e+=16)d.push(i`<g transform="translate(0 ${-e}) ">
            <path d="M 50 0 L 0 ${f}" stroke=${t} stroke-width="6"/>
            </g>
            `);let p=`adviceMask-${s.min}-${s.max}`,m=r.regular;return s.state===a.regular?m=r.regular:s.state===a.triggered&&(m=r.enhanced),i`
            <mask id=${p}>
                ${c(n,s.min,s.max,`white`,`black`)}
            </mask>
            <g mask="url(#${p})">
                ${u?i`<rect x="-256" y="-512" width="512" height="1024" fill="${u}"/>`:e}
                ${d}
            </g>
            ${c(n,s.min,s.max,`none`,t)}
            ${o(n,s.min,m)}
            ${o(n,s.max,m)}
        `}{let e,t,l;return s.state===a.hinted?(e=`var(--instrument-frame-tertiary-color)`,l=`none`,t=r.regular):s.state===a.regular?(e=`var(--instrument-regular-secondary-color)`,l=`none`,t=r.regular):(e=`var(--instrument-enhanced-secondary-color)`,l=e,t=r.regular),i`
            ${c(n,s.min,s.max,l,e)}
            ${o(n,s.min,t)}
            ${o(n,s.max,t)}
        `}}export{l as n,s as t};