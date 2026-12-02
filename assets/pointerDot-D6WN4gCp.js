import{a as e,n as t}from"./poi-graphic-line-CvLocxlt.js";import{$r as n,Zr as r,ai as i,ei as a}from"./index-BEPnIv44.js";var o=i({renderPointerDot:()=>c});function s({x:e,y:t,width:n,height:r,rx:i,stroke:o}){return a`<rect
    x="${e}"
    y="${t}"
    width="${n}"
    height="${r}"
    rx="${i}"
    stroke="${o}"
    fill="none"
  />`}function c({lineStyle:i,centerX:o,centerY:c,width:l,vbHeight:u,lineColor:d,outlineColor:f}){let p=a`<rect
        x="${o}"
        y="${c}"
        width="4"
        height="4"
        rx="2"
        fill="${d}"
      />`,m=r,h=c;return e(i)===t.Regular?p=a`<rect
        x="${o+1}"
        y="${c+1}"
        width="2"
        height="2"
        rx="1"
        fill="${d}"
      />`:(m=s({x:o-.5,y:c-.5,width:5,height:5,rx:2.5,stroke:f}),h=c-1),n`<svg
    width=${l}
    height="${u}"
    viewBox="0 0 ${l} ${u}"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    vector-effect="non-scaling-stroke"
  >
    <g filter="url(#pointerDotFilter)">${p} ${m}</g>
    <defs>
      <filter
        id="pointerDotFilter"
        x="${0}"
        y="${h}"
        width="${l}"
        height="${l}"
        filterUnits="userSpaceOnUse"
        color-interpolation-filters="sRGB"
      >
        <feFlood flood-opacity="0" result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset dy="1" />
        <feGaussianBlur stdDeviation="0.5" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"
        />
        <feBlend
          mode="normal"
          in2="BackgroundImageFix"
          result="pointerDotDropShadow"
        />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="pointerDotDropShadow"
          result="shape"
        />
      </filter>
    </defs>
  </svg>`}export{c as n,o as t};