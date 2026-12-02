import{Zr as e,ei as t,mr as n}from"./index-BEPnIv44.js";var r=256,i=24,a=315,o=48,s=104,c=`var(--instrument-regular-tertiary-color)`;function l(e){let{fromDirectionDeg:n,radius:o,patternScale:s}=e,l=e.color??c,u=i*s,d=r*s,f=n-a;return t`
    <defs>
      <linearGradient id="wind-force-dash-gradient" x1="4.09961" y1="4.92896" x2="4.09961" y2="28.929" gradientUnits="userSpaceOnUse">
        <stop stop-color=${l} stop-opacity="0"/>
        <stop offset="1" stop-color=${l}/>
      </linearGradient>
      <pattern id="wind-force-pattern" patternUnits="userSpaceOnUse" x=${-d/2} y=${-d/2} width=${u} height=${u} viewBox="0 0 24 24" preserveAspectRatio="none">
        <rect x="2.09961" y="4.92896" width="4" height="24" transform="rotate(-45 2.09961 4.92896)" fill="url(#wind-force-dash-gradient)"/>
      </pattern>
      <clipPath id="wind-force-clip"><circle cx="0" cy="0" r=${o}/></clipPath>
    </defs>
    <g clip-path="url(#wind-force-clip)" transform="rotate(${f})">
      <rect x=${-d/2} y=${-d/2} width=${d} height=${d} fill="url(#wind-force-pattern)"/>
    </g>
  `}function u(i){let{fromDirectionDeg:a,radius:l,patternScale:u}=i,d=i.color??c,f=Number.isFinite(i.waveLength)&&i.waveLength>0?i.waveLength:1,p=Number.isFinite(i.waveHeight)?n(i.waveHeight,0,1):1,m=Number.isFinite(i.waveSpeed)?i.waveSpeed:0,h=o*u*f,g=r*u,_=s*u*f,v=m===0?e:t`<animateTransform attributeName="transform" attributeType="XML" type="translate" from="0 0" to="0 ${h*Math.sign(m)}" dur="${1/Math.abs(m)}s" repeatCount="indefinite"/>`;return t`
    <defs>
      <linearGradient id="current-force-band-gradient" x1="24" y1="0" x2="24" y2="48" gradientUnits="userSpaceOnUse">
        <stop stop-color=${d} stop-opacity="0"/>
        <stop offset="1" stop-color=${d} stop-opacity=${p}/>
      </linearGradient>
      <pattern id="current-force-pattern" patternUnits="userSpaceOnUse" x=${-g/2+_} y=${-g/2+_} width=${h} height=${h} viewBox="0 0 48 48" preserveAspectRatio="none">
        <rect width="48" height="48" fill="url(#current-force-band-gradient)"/>
      </pattern>
      <clipPath id="current-force-clip"><circle cx="0" cy="0" r=${l}/></clipPath>
    </defs>
    <g clip-path="url(#current-force-clip)" transform="rotate(${a})">
      <g>
        ${v}
        <rect x=${-g/2} y=${-g/2-h} width=${g} height=${g+2*h} fill="url(#current-force-pattern)"/>
      </g>
    </g>
  `}export{u as renderCurrentForcePattern,l as renderWindForcePattern};