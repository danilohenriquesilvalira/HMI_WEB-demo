import{$r as e,Xr as t,Yr as n,ei as r,ii as i,ri as a,ti as o}from"./index-h7jRc6dQ.js";var s=class extends t{constructor(...e){super(...e),this.useCssColor=!1,this.icon=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M9 9L9 4L15 4L15 20H9L9 15L0 15L2.38419e-07 9L9 9Z" fill="currentColor"/>
<path d="M10 19H14L14 5L10 5L10 10L0 10V9L9 9L9 4H15L15 20H9L9 15L0 15V14L10 14L10 19Z" fill="currentColor"/>
</svg>
`,this.iconCss=r`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M9 9L9 4L15 4L15 20H9L9 15L0 15L2.38419e-07 9L9 9Z" style="fill: var(--automation-connector-on-background-color)"/>
<path d="M10 19H14L14 5L10 5L10 10L0 10V9L9 9L9 4H15L15 20H9L9 15L0 15V14L10 14L10 19Z" style="fill: var(--automation-connector-on-border-color)"/>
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
  `}};a([n({type:Boolean})],s.prototype,`useCssColor`,void 0),s=a([i(`obi-pipe-end-point`)],s);export{s as ObiPipeEndPoint};