import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,mr as o,ni as s,ri as c,ti as l}from"./index-h7jRc6dQ.js";import{t as u}from"./style-map-CYhFDULl.js";var d=l`* {
    -webkit-tap-highlight-color: transparent;
}
.sequence-connector .line {
    position: relative;
  }
.direction-horizontal :is(.sequence-connector .line) {
      width: 24px;
    }
.direction-vertical :is(.sequence-connector .line) {
      height: 24px;
    }
.state-not-started :is(.sequence-connector .line) {
      background-color: var(--element-disabled-color);
    }
.type-small :is(.direction-horizontal :is(.state-not-started :is(.sequence-connector .line))),.type-medium :is(.direction-horizontal :is(.state-not-started :is(.sequence-connector .line))) {
          height: 1.5px;
        }
.type-large :is(.direction-horizontal :is(.state-not-started :is(.sequence-connector .line))) {
          height: 2px;
        }
.type-small :is(.direction-vertical :is(.state-not-started :is(.sequence-connector .line))),.type-medium :is(.direction-vertical :is(.state-not-started :is(.sequence-connector .line))) {
          width: 1.5px;
        }
.type-large :is(.direction-vertical :is(.state-not-started :is(.sequence-connector .line))) {
          width: 2px;
        }
.state-loading :is(.sequence-connector .line) {
      background-color: var(--base-blue-200);
    }
.state-completed :is(.sequence-connector .line) {
      background-color: var(--element-neutral-enhanced-color);
    }
.type-small :is(.direction-horizontal :is(:is(.state-loading,.state-completed) :is(.sequence-connector .line))) {
          height: 2px;
        }
.type-medium :is(.direction-horizontal :is(:is(.state-loading,.state-completed) :is(.sequence-connector .line))) {
          height: 3px;
        }
.type-large :is(.direction-horizontal :is(:is(.state-loading,.state-completed) :is(.sequence-connector .line))) {
          height: 4px;
        }
.type-small :is(.direction-vertical :is(:is(.state-loading,.state-completed) :is(.sequence-connector .line))) {
          width: 2px;
        }
.type-medium :is(.direction-vertical :is(:is(.state-loading,.state-completed) :is(.sequence-connector .line))) {
          width: 3px;
        }
.type-large :is(.direction-vertical :is(:is(.state-loading,.state-completed) :is(.sequence-connector .line))) {
          width: 4px;
        }
.state-steps-between :is(.sequence-connector .line) {
      background-image: radial-gradient(
        circle,
        var(--element-disabled-color) 0,
        var(--element-disabled-color) 1px,
        transparent 1.5px
      );
    }
.type-large :is(.state-steps-between :is(.sequence-connector .line)) {
        background-image: radial-gradient(
          circle,
          var(--element-disabled-color) 0,
          var(--element-disabled-color) 1.5px,
          transparent 2px
        );
      }
.direction-horizontal :is(.state-steps-between :is(.sequence-connector .line)) {
        height: 2px;
        background-size: 4px 2px;
        background-position: -2px center;
      }
.type-large :is(.direction-horizontal :is(.state-steps-between :is(.sequence-connector .line))) {
          height: 3px;
          background-size: 6px 3px;
          background-position: -3px center;
        }
.direction-vertical :is(.state-steps-between :is(.sequence-connector .line)) {
        width: 2px;
        background-size: 2px 4px;
        background-position: center -2px;
      }
.type-large :is(.direction-vertical :is(.state-steps-between :is(.sequence-connector .line))) {
          width: 3px;
          background-size: 3px 6px;
          background-position: center -3px;
        }
.sequence-connector .loading-bar {
    position: absolute;
    inset: 0;
    background: var(--element-neutral-enhanced-color);
  }
.direction-horizontal :is(.sequence-connector .loading-bar) {
      width: var(--loading-bar-percent, 66%);
    }
.direction-vertical :is(.sequence-connector .loading-bar) {
      height: var(--loading-bar-percent, 66%);
    }
`,f=function(e){return e.small=`small`,e.medium=`medium`,e.large=`large`,e}({}),p=function(e){return e.notStarted=`not-started`,e.loading=`loading`,e.completed=`completed`,e.stepsBetween=`steps-between`,e}({}),m=function(e){return e.horizontal=`horizontal`,e.vertical=`vertical`,e}({}),h=class extends n{constructor(...e){super(...e),this.type=`medium`,this.state=`not-started`,this.direction=`horizontal`,this.loadingBarPercent=66}get wrapperClasses(){return{"sequence-connector":!0,[`type-${this.type}`]:!0,[`state-${this.state}`]:!0}}get containerClasses(){return{[`direction-${this.direction}`]:!0,[`state-${this.state}`]:!0}}get clampedLoadingBarPercent(){let e=Number.isFinite(this.loadingBarPercent)?this.loadingBarPercent:66;return o(e,0,100)}render(){return e`
      <div class=${t(this.containerClasses)}>
        <div
          class=${t(this.wrapperClasses)}
          style=${u({"--loading-bar-percent":`${this.clampedLoadingBarPercent}%`})}
          part="wrapper"
        >
          <div class="line" part="line">
            ${this.state===`loading`?e`<span class="loading-bar" part="loading-bar"></span>`:i}
          </div>
        </div>
      </div>
    `}static{this.styles=s(d)}};c([r({type:String})],h.prototype,`type`,void 0),c([r({type:String})],h.prototype,`state`,void 0),c([r({type:String})],h.prototype,`direction`,void 0),c([r({type:Number,attribute:`loading-bar-percent`})],h.prototype,`loadingBarPercent`,void 0),h=c([a(`obc-sequence-connector`)],h);export{h as ObcSequenceConnector,m as SequenceConnectorDirection,p as SequenceConnectorState,f as SequenceConnectorType};