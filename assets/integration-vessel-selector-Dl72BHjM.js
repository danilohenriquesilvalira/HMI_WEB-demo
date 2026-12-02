import{$r as e,Xr as t,Yr as n,Zr as r,ii as i,ni as a,ri as o,ti as s}from"./index-thUkKZhw.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: stretch;
  background: var(--integration-container-global-color);
  height: 100%;
  width: 100%;
}

.wrapper .fleet-wrapper,
.wrapper .vessel-wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: stretch;
}

.wrapper .fleet-wrapper {
  padding: 4px 0;
}

.wrapper .vessel-wrapper {
  padding: 0px 4px;
}

.wrapper .topbar-wrapper {
  display: flex;
  width: 100%;
}
`,l=class extends t{constructor(...e){super(...e),this.hasTopbar=!1,this.hasFleet=!1}render(){return e`
      <div class="wrapper">
        ${this.hasTopbar?e`<div class="topbar-wrapper">
                <slot name="topbar"></slot>
              </div>`:r}
        ${this.hasFleet?e`<div class="fleet-wrapper">
                <slot name="fleet"></slot>
              </div>`:r}
        <slot class="vessel-wrapper"></slot>
      </div>
    `}static{this.styles=a(c)}};o([n({type:Boolean})],l.prototype,`hasTopbar`,void 0),o([n({type:Boolean})],l.prototype,`hasFleet`,void 0),l=o([i(`obc-integration-vessel-selector`)],l);export{l as ObcIntegrationVesselSelector};