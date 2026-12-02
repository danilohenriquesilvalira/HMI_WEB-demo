import{$r as e,Xr as t,Yr as n,ei as r,ii as i,ri as a,ti as o}from"./index-thUkKZhw.js";var s=class extends t{constructor(...e){super(...e),this.useCssColor=!1,this.icon=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M0 10H24V14H0V10Z" fill="currentColor"/>
<path d="M24 11H0V10H24V11Z" fill="currentColor"/>
<path d="M0 13H24V14H0V13Z" fill="currentColor"/>
</svg>
`,this.iconCss=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 10H24V14H0V10Z" style="fill: var(--automation-connector-on-background-color)"/>
<path d="M24 11H0V10H24V11Z" style="fill: var(--automation-connector-on-border-color)"/>
<path d="M0 13H24V14H0V13Z" style="fill: var(--automation-connector-on-border-color)"/>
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
  `}};a([n({type:Boolean})],s.prototype,`useCssColor`,void 0),s=a([i(`obi-wire-straight`)],s);export{s as ObiWireStraight};