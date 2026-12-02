import{ai as e,ei as t}from"./index-CmsU_36H.js";var n=e({getLabelPositions:()=>r,renderLabels:()=>i,renderNorthArrow:()=>s,renderNorthMarker:()=>o});function r(e){let{scale:t,inside:n,innerRadius:r,includeNorth:i,insideFlush:a}=e,o=a?r-8/t:r-8/t-8,s=e=>e*(n?o:184+8/t+8),c=[{label:`E`,x:s(1),y:0},{label:`S`,x:0,y:s(1)},{label:`W`,x:s(-1),y:0}];return(i||t<.58||n)&&c.push({label:`N`,x:0,y:s(-1)}),c}function i(e,n){let i,a,o,s,c,l;typeof e==`number`?(i=e,a=n,o=!1,s=184):(i=e.scale,a=e.rotation,o=e.inside??!1,s=e.innerRadius??184,c=e.includeNorth,l=e.insideFlush);let u=r({scale:i,inside:o,innerRadius:s,includeNorth:c,insideFlush:l});return t`
    ${u.map(e=>t`
        <text
          x="${e.x}"
          y="${e.y}"
          class="label"
          transform="rotate(${-(a??0)})"
          transform-origin="${e.x} ${e.y}"
        >
          ${e.label}
        </text>
      `)}
  `}var a=`M212.597 22.5019C213.808 23.8852 212.665 26.0529 210.836 25.8748C204.639 25.2715 198.356 24.9628 192 24.9628C185.645 24.9628 179.362 25.2715 173.165 25.8748C171.336 26.0529 170.193 23.8852 171.404 22.502L190.495 0.68299C191.292 -0.227664 192.709 -0.227663 193.506 0.682991L212.597 22.5019Z`;function o(e){let{scale:n,rotation:r}=e,i=-(184+8/n+8);return t`
    <g transform="translate(0, ${i}) scale(${.75/n}) translate(-192, -16.963)">
      <path d=${a} fill="var(--instrument-tick-mark-secondary-color)"/>
    </g>
    <text
      x="0"
      y="${i}"
      class="label north-marker"
      transform="rotate(${-(r??0)})"
      transform-origin="0 ${i}"
    >
      N
    </text>
  `}function s(e){let{scale:n,rotation:r,inside:i=!1}=e;return n<.58?i?t`
        <g transform="translate(0, ${-184})">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M-17.8457 24.984 0 0 17.8458 24.984C11.9868 24.3338 6.0324 24 0 24-6.0323 24-11.9867 24.3338-17.8457 24.984Z"
            fill="var(--instrument-frame-tertiary-color)"/>
        </g>`:t`
        <defs>
          <mask id="circleMask">
            <rect x="-${184}" y="-${184}" width="${368}" height="${368}" fill="black"/>
            <circle cx="0" cy="0" r="${184}" fill="white"/>
          </mask>
        </defs>
        <g mask="url(#circleMask)" transform="translate(0, ${-184})">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M-17.8457 24.984 0 0 17.8458 24.984C11.9868 24.3338 6.0324 24 0 24-6.0323 24-11.9867 24.3338-17.8457 24.984Z"
            fill="var(--instrument-frame-tertiary-color)"/>
        </g>`:i?t`
      <path transform="translate(-256, -256)" fill-rule="evenodd" clip-rule="evenodd"
        d="M238.152 96.9842L255.998 72L273.844 96.9839C267.985 96.3338 262.031 96 256 96C249.967 96 244.012 96.3339 238.152 96.9842Z"
        fill="var(--instrument-frame-tertiary-color)"/>
    `:t`
    <g transform="translate(0, ${(1/n-1)*188}) scale(${1/n})">
      <path transform="translate(-192, -224)"
        d="M 221.521 35.425 C 222.388 36.4644 222.821 36.9841 222.809 37.3627 C 222.8 37.6941 222.632 37.9916 222.354 38.1721 C 222.037 38.3783 221.361 38.2774 220.011 38.0756 A ${188*n} ${188*n} 0 0 0 163.989 38.0756 C 162.639 38.2774 161.964 38.3783 161.646 38.1721 C 161.368 37.9916 161.201 37.6941 161.191 37.3627 C 161.18 36.9841 161.613 36.4644 162.479 35.425 L 190.771 1.475 C 191.193 0.9685 191.404 0.7153 191.657 0.6229 C 191.879 0.5419 192.122 0.5419 192.343 0.6229 C 192.596 0.7153 192.807 0.9685 193.229 1.475 L 221.521 35.425 Z"
        fill="var(--instrument-tick-mark-secondary-color)"/>
    </g>

    <defs>
      <mask id="circleMask">
        <rect x="-${184}" y="-${184}" width="${368}" height="${368}" fill="black"/>
        <circle cx="0" cy="0" r="${184}" fill="white"/>
      </mask>
    </defs>
    <g mask="url(#circleMask)" transform="translate(0, ${-(184+10/n+30)}) scale(${.75/n}, ${.75/n}) rotate(${-(r??0)})" transform-origin="0 25">
      <path d="M5.003 29H2.091L-3.013 20.264H-3.077C-3.066 20.52-3.056 20.7813-3.045 21.048-3.034 21.3147-3.024 21.5867-3.013 21.864-2.992 22.1307-2.976 22.4027-2.965 22.68-2.954 22.9573-2.944 23.2347-2.933 23.512V29H-4.997V17.576H-2.101L2.987 26.232H3.035C3.024 25.9867 3.014 25.736 3.003 25.48 2.992 25.2133 2.982 24.952 2.971 24.696 2.971 24.4293 2.966 24.1627 2.955 23.896 2.944 23.6293 2.934 23.3627 2.923 23.096V17.576H5.003V29Z" fill="var(--element-active-inverted-color)"/>
    </g>
  `}export{o as a,s as i,n,i as r,r as t};