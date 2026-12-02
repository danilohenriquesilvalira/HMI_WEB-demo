import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,mr as a,ni as o,ri as s,ti as c}from"./index-thUkKZhw.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}
.wrapper {
  display: flex;
  user-select: none;
  padding: 8px;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  flex: 1 0 0;
}
.wrapper.style-fullwidth {
    width: 100%;
  }
.wrapper.style-compact {
    width: fit-content;
  }
.wrapper .content-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    align-items: center;
    gap: var(--menu-navigation-components-page-indicator-indicator-spacing);
  }
.wrapper .dot {
    width: var(--menu-navigation-components-page-indicator-indicator-size);
    height: var(--menu-navigation-components-page-indicator-indicator-size);
    border-radius: 50%;
  }
.wrapper .dot.state-inactive {
    fill: var(--indent-enabled-background-color);
    background-color: var(--indent-enabled-background-color);
  }
.wrapper .dot.state-active {
    background-color: var(--instrument-enhanced-secondary-color);
    fill: var(--instrument-enhanced-secondary-color);
  }
`,u=class extends n{constructor(...e){super(...e),this.totalSteps=5,this.currentStep=1,this.fullwidth=!1}get validCurrentStep(){return a(this.currentStep,1,Math.max(1,this.totalSteps))}get validTotalSteps(){return Math.max(1,this.totalSteps)}renderDots(){let n=[];for(let r=0;r<this.validTotalSteps;r++)n.push(e`
        <div
          class=${t({dot:!0,"state-active":r===this.validCurrentStep-1,"state-inactive":r!==this.validCurrentStep-1})}
        ></div>
      `);return n}render(){return e`
      <div
        class=${t({wrapper:!0,"style-fullwidth":this.fullwidth,"style-compact":!this.fullwidth})}
      >
        <div class="content-container">${this.renderDots()}</div>
      </div>
    `}static{this.styles=o(l)}};s([r({type:Number})],u.prototype,`totalSteps`,void 0),s([r({type:Number})],u.prototype,`currentStep`,void 0),s([r({type:Boolean})],u.prototype,`fullwidth`,void 0),u=s([i(`obc-progress-indicator-dots`)],u);export{u as ObcProgressIndicatorDots};