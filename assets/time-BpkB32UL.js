import{$r as e}from"./index-ChT0uVmO.js";function t(t){let n=t.getHours(),r=t.getMinutes(),i=t.getSeconds(),a=n<10?`0${n}`:`${n}`,o=r<10?`0${r}`:`${r}`,s=i<10?`0${i}`:`${i}`;return e`
    ${a}<span class="time-divider">:</span> ${o}<span
      class="time-divider"
      >:</span
    >
    ${s}
  `}export{t as renderTime};