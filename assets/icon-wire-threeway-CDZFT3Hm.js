import{$r as e,Xr as t,Yr as n,ei as r,ii as i,ri as a,ti as o}from"./index-h7jRc6dQ.js";var s=class extends t{constructor(...e){super(...e),this.useCssColor=!1,this.icon=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M24 10H0V14H10V24H14V14H24V10Z" fill="currentColor"/>
<path d="M24 11H0V10H24V11Z" fill="currentColor"/>
<path d="M10 14H0V13H11V24H10V14Z" fill="currentColor"/>
<path d="M14 14V24H13V13H24V14H14Z" fill="currentColor"/>
</svg>
`,this.iconCss=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M24 10H0V14H10V24H14V14H24V10Z" style="fill: var(--automation-connector-on-background-color)"/>
<path d="M24 11H0V10H24V11Z" style="fill: var(--automation-connector-on-border-color)"/>
<path d="M10 14H0V13H11V24H10V14Z" style="fill: var(--automation-connector-on-border-color)"/>
<path d="M14 14V24H13V13H24V14H14Z" style="fill: var(--automation-connector-on-border-color)"/>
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
  `}};a([n({type:Boolean})],s.prototype,`useCssColor`,void 0),s=a([i(`obi-wire-threeway`)],s);export{s as ObiWireThreeway};