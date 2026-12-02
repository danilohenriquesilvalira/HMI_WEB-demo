import{$r as e,Bn as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-BEPnIv44.js";import{n as l}from"./events-BBsqEchW.js";import{n as u,r as d}from"./readout-DuKTzMcD.js";import{n as f,t as p}from"./speed-arrows-art-g9WSj6S_.js";var m=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  max-width: fit-content;
}

.wrapper {
  width: fit-content;
  display: flex;
  flex-direction: column;
  align-items: end;
  justify-content: space-between;
}
`,h=function(e){return e.forward=`forward`,e.backward=`backward`,e.left=`left`,e.right=`right`,e}({}),g=function(e){return e.Direction=`Direction`,e.Regular=`Regular`,e.Enhanced=`Enhanced`,e}({}),_=class extends n{constructor(...e){super(...e),this.speedKnots=0,this.readout=!1,this.maxDigits=2,this.fractionDigits=0,this.nActiveArrows=0,this.direction=`forward`,this.activeColor=`Regular`,this.tintedArrows=!1}getColors(){let e,t,n,r;if(this.activeColor===`Direction`)e=this.direction===`forward`||this.direction===`right`?`var(--instrument-starboard-primary-color)`:`var(--instrument-port-primary-color)`,t=`var(--border-outline-color)`,n=`var(--instrument-frame-secondary-color)`,r=`var(--border-outline-color)`;else if(this.activeColor===`Regular`)e=`var(--element-neutral-color)`,t=e,n=`var(--border-outline-color)`,r=n;else if(this.activeColor===`Enhanced`)e=`var(--instrument-enhanced-secondary-color)`,t=`var(--border-outline-color)`,n=`var(--instrument-frame-secondary-color)`,r=`var(--border-outline-color)`;else throw Error(`Invalid active color`);return{activeFill:e,activeStroke:t,inactiveFill:n,inactiveStroke:r}}getFillColor(e,t){return e?t.activeFill:t.inactiveFill}getStrokeColor(e,t){return e?t.activeStroke:t.inactiveStroke}getRotation(){return this.direction===`forward`?0:this.direction===`backward`?180:this.direction===`left`?270:this.direction===`right`?90:0}render(){let n=this.getColors();return e`
      <div class="wrapper">
        ${this.readout?e`<obc-readout
                class="readout"
                @source-change=${l}
                @source-flyout-click=${l}
                .value=${this.speedKnots}
                unit="KN"
                label="Speed"
                .size=${d.large}
                .direction=${u.vertical}
                .fractionDigits=${this.fractionDigits}
                .maxDigits=${this.maxDigits}
                .priority=${this.activeColor===`Regular`?t.regular:t.enhanced}
              ></obc-readout>`:i}
        <div class="arrow-container">
          <svg
            width="96"
            height="96"
            viewBox="0 0 96 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g transform="rotate(${this.getRotation()}, 48, 48)">
              ${this.tintedArrows||this.nActiveArrows>0?f(p[0],this.getFillColor(this.nActiveArrows>0,n),this.getStrokeColor(this.nActiveArrows>0,n)):i}
              ${this.tintedArrows||this.nActiveArrows>1?f(p[1],this.getFillColor(this.nActiveArrows>1,n),this.getStrokeColor(this.nActiveArrows>1,n)):i}
              ${this.tintedArrows||this.nActiveArrows>2?f(p[2],this.getFillColor(this.nActiveArrows>2,n),this.getStrokeColor(this.nActiveArrows>2,n)):i}
            </g>
          </svg>
        </div>
      </div>
    `}static{this.styles=o(m)}};s([r({type:Number})],_.prototype,`speedKnots`,void 0),s([r({type:Boolean})],_.prototype,`readout`,void 0),s([r({type:Number})],_.prototype,`maxDigits`,void 0),s([r({type:Number})],_.prototype,`fractionDigits`,void 0),s([r({type:Number})],_.prototype,`nActiveArrows`,void 0),s([r({type:String})],_.prototype,`direction`,void 0),s([r({type:String})],_.prototype,`activeColor`,void 0),s([r({type:Boolean})],_.prototype,`tintedArrows`,void 0),_=s([a(`obc-speed-arrows`)],_);export{g as ActiveColor,h as Direction,_ as ObcSpeedArrows};