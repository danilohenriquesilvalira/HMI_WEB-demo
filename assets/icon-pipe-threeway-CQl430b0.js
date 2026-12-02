import{$r as e,Xr as t,Yr as n,ei as r,ii as i,ri as a,ti as o}from"./index-thUkKZhw.js";var s=class extends t{constructor(...e){super(...e),this.useCssColor=!1,this.icon=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M24 9H0V15H9V24H15V15H24V9Z" fill="currentColor"/>
<path d="M24 10H0V9H24V10Z" fill="currentColor"/>
<path d="M9 15H0V14H10V24H9V15Z" fill="currentColor"/>
<path d="M15 15V24H14V14H24V15H15Z" fill="currentColor"/>
</svg>
`,this.iconCss=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M24 9H0V15H9V24H15V15H24V9Z" style="fill: var(--automation-connector-on-background-color)"/>
<path d="M24 10H0V9H24V10Z" style="fill: var(--automation-connector-on-border-color)"/>
<path d="M9 15H0V14H10V24H9V15Z" style="fill: var(--automation-connector-on-border-color)"/>
<path d="M15 15V24H14V14H24V15H15Z" style="fill: var(--automation-connector-on-border-color)"/>
</svg>
`}render(){return e`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}static{this.styles=o`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `}};a([n({type:Boolean})],s.prototype,`useCssColor`,void 0),s=a([i(`obi-pipe-threeway`)],s);export{s as ObiPipeThreeway};