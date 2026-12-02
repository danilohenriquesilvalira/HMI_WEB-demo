import{$r as e,Xr as t,Yr as n,ei as r,ii as i,ri as a,ti as o}from"./index-h7jRc6dQ.js";var s=class extends t{constructor(...e){super(...e),this.useCssColor=!1,this.icon=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="currentColor"/>
</svg>
`,this.iconCss=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="12" cy="12" r="9.5" style="fill: var(--base-categorical-100); stroke: var(--base-categorical-200)"/>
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
  `}};a([n({type:Boolean})],s.prototype,`useCssColor`,void 0),s=a([i(`obi-color`)],s);export{s as ObiColor};