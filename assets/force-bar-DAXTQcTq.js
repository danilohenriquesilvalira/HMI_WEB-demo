import{Bn as e,Zr as t,ei as n,mr as r,zn as i}from"./index-BEPnIv44.js";function a(a,o,s,c,l){let u=Number.isFinite(o)&&o>0?o:100,d=(Number.isFinite(a)?r(a,0,u):0)/u*280,f,p,m,h,g;return s===i.off?t:(s===i.loading?(f=`var(--instrument-frame-secondary-color)`,p=`var(--instrument-frame-tertiary-color)`,m=`var(--instrument-frame-tertiary-color)`,h=`var(--border-silhouette-color)`,g=`transparent`):c===e.enhanced?(f=`var(--instrument-frame-secondary-color)`,p=`var(--instrument-frame-tertiary-color)`,m=`var(--instrument-enhanced-secondary-color)`,h=`var(--border-silhouette-color)`,g=`var(--instrument-enhanced-secondary-color)`):(f=`var(--instrument-frame-secondary-color)`,p=`var(--instrument-frame-tertiary-color)`,m=`var(--instrument-regular-secondary-color)`,h=`var(--border-silhouette-color)`,g=`var(--instrument-regular-secondary-color)`),n`
    <rect x="${232}" y="${116}" width="${48}" height="${280}" rx="8"
      fill="${f}" stroke="${p}" vector-effect="non-scaling-stroke"/>
    <path d="M256.329 95.624L271.869 109.222C272.27 109.572 272.5 110.078 272.5 110.61C272.5 112.018 270.987 112.908 269.757 112.224L256.001 104.572L242.244 112.312C241.017 113.002 239.5 112.114 239.5 110.706C239.5 110.177 239.728 109.675 240.124 109.325L255.669 95.625L255.999 95.335L256.329 95.624Z"
      fill="${m}" stroke="${h}" vector-effect="non-scaling-stroke"/>
    <mask id="${l}" style="mask-type:alpha" maskUnits="userSpaceOnUse"
      x="${231}" y="${115}" width="${50}" height="${282}">
      <rect x="${232}" y="${116}" width="${48}" height="${280}" rx="8"
        fill="white" stroke="black"/>
    </mask>
    <g mask="url(#${l})">
      ${d>0?n`<rect x="${232}" y="${116}" width="${48}" height="${d}"
            fill="${g}" stroke="${g}" vector-effect="non-scaling-stroke"/>`:t}
    </g>
  `)}export{a as renderForceBar};