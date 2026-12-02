import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-ChT0uVmO.js";import"./icon-hydraulic-13-Cjg9so9G.js";import{t as c}from"./shuffle-button.css-J-E7S0Hm.js";var l=s`* {
  -webkit-tap-highlight-color: transparent
}
.thumb {
  cursor: default; /* display-only symbol, nothing to select */
}
`,u=class extends n{constructor(...e){super(...e),this.ariaLabel=`Check valve`,this.vertical=!1}render(){return e`
      <div
        class=${t({shuffle:!0,vertical:this.vertical})}
        role="img"
        aria-label=${this.ariaLabel}
      >
        <div class="window">
          <div class="track"></div>
          <div class="thumb selected">
            <div class="visible-wrapper">
              <div class="icon-container">
                <obi-hydraulic-13></obi-hydraulic-13>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}static{this.styles=[a(c),a(l)]}};o([r({type:String})],u.prototype,`ariaLabel`,void 0),o([r({type:Boolean})],u.prototype,`vertical`,void 0),u=o([i(`obc-hydraulic-check-valve`)],u);export{u as ObcHydraulicCheckValve};