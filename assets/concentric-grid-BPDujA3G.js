import{Zr as e,ei as t,gr as n}from"./index-BEPnIv44.js";var r=12;function i({radius:r,divisions:i=4,centerRadius:a=12,spokes:o=4,hasOuterRing:s=!0,stroke:c=`var(--instrument-frame-tertiary-color)`}){let l=[],u=s?i:i-1;for(let e=1;e<=u;e++)l.push(t`
      <circle
        cx="0"
        cy="0"
        r=${r*e/i}
        fill="none"
        stroke=${c}
        vector-effect="non-scaling-stroke"
      />
    `);let d=o%2==0,f=[];for(let e=0;e<(d?o/2:o);e++){let i=n(e*360/o),a=r*Math.sin(i),s=-r*Math.cos(i);f.push(t`
      <line
        x1=${d?-a:0}
        y1=${d?-s:0}
        x2=${a}
        y2=${s}
        stroke=${c}
        vector-effect="non-scaling-stroke"
      />
    `)}return t`
    ${l}
    ${a>0?t`
          <circle
            cx="0"
            cy="0"
            r=${a}
            fill="none"
            stroke=${c}
            vector-effect="non-scaling-stroke"
          />
        `:e}
    ${f}
  `}export{r as GRID_CENTER_CIRCLE_RADIUS,i as concentricGrid};