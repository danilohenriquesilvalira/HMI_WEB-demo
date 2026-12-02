import{ai as e,ei as t,gr as n}from"./index-BM83JqvP.js";import"./watch-DEVsfGMK.js";var r=e({BAND_INNER_RADIUS:()=>112,BAND_OUTER_RADIUS:()=>160,LANE_DIVIDER_RADIUS:()=>124,LANE_DIVIDER_WIDTH:()=>8,PRIMARY_SUBBAND_INNER_RADIUS:()=>128,PRIMARY_SUBBAND_NEEDLE_LENGTH:()=>32,SECONDARY_LANE_RADIUS:()=>116,SECONDARY_LINE_WIDTH:()=>8,arcPath:()=>i,renderSecondaryLine:()=>a});function i(e,t,r){let i=e=>n(e-90),a=e*Math.cos(i(t)),o=e*Math.sin(i(t)),s=e*Math.cos(i(r)),c=e*Math.sin(i(r));return`M ${a} ${o} A ${e} ${e} 0 ${+(Math.abs(r-t)>180)} ${+(r>t)} ${s} ${c}`}function a(e){let{originAngle:n,endAngle:r,color:a,minArcDeg:o=.5}=e,s=t`<circle
    transform="rotate(${r})"
    cy=${-116}
    r=${4}
    fill=${a}
  ></circle>`;return Math.abs(r-n)<o?s:t`
    <path
      d=${i(116,n,r)}
      fill="none"
      stroke=${a}
      stroke-width=${8}
      stroke-linecap="butt"
    ></path>
    ${s}
  `}export{a as n,r,i as t};