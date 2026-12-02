import{$r as e,Xr as t,Yr as n,ei as r,ii as i,ri as a,ti as o}from"./index-h7jRc6dQ.js";var s=class extends t{constructor(...e){super(...e),this.useCssColor=!1,this.icon=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M6 6L6 1L18 1L18 23H6L6 18L0 18L5.24537e-07 6L6 6Z" fill="currentColor"/>
<path d="M7 22H17L17 2L7 2V7L4.80825e-07 7L5.24537e-07 6L6 6L6 1L18 1V23H6L6 18L0 18L4.37112e-08 17L7 17L7 22Z" fill="currentColor"/>
</svg>
`,this.iconCss=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M6 6L6 1L18 1L18 23H6L6 18L0 18L5.24537e-07 6L6 6Z" style="fill: var(--automation-connector-on-background-color)"/>
<path d="M7 22H17L17 2L7 2V7L4.80825e-07 7L5.24537e-07 6L6 6L6 1L18 1V23H6L6 18L0 18L4.37112e-08 17L7 17L7 22Z" style="fill: var(--automation-connector-on-border-color)"/>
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
  `}};a([n({type:Boolean})],s.prototype,`useCssColor`,void 0),s=a([i(`obi-duct-end-point`)],s);export{s as ObiDuctEndPoint};