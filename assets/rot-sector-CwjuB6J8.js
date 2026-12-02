import{$r as e,Bn as t,Xr as n,Yr as r,Zr as i,bt as a,ii as o,jt as s,mr as c,ni as l,ri as u,ti as d}from"./index-ChT0uVmO.js";import{n as f}from"./instrument-readout-Cpc1q9xP.js";import"./instrument-radial-CAAJ-nz-.js";import{t as p}from"./instrument-readout.css-Dpee-vj5.js";var m=function(e){return e.filled=`filled`,e.bar=`bar`,e.needle=`needle`,e}({}),h=class extends s(n){constructor(...e){super(...e),this.value=0,this.maxValue=100,this.showLabels=!1,this.tickmarksInside=!1,this.primaryTickmarkInterval=50,this.secondaryTickmarkInterval=10,this.tertiaryTickmarkInterval=void 0,this.priority=t.regular,this.portStarboard=!1,this.tickmarkStyle=a.regular,this.advices=[],this.zoomToFitArc=!1,this.rotArcExtent=60,this.hasReadout=!1,this.label=`ROT`,this.unit=`DEG/min`,this.fractionDigits=0,this.getAngle=e=>this.maxValue?e/this.maxValue*this.rotArcExtent:0}set rateOfTurn(e){this.value=e}get rateOfTurn(){return this.value}set rateOfTurnMax(e){this.maxValue=e}get rateOfTurnMax(){return this.maxValue}get _type(){return`bar`}get _barColor(){if(this.portStarboard){if(this.value>0)return`var(--instrument-starboard-secondary-color)`;if(this.value<0)return`var(--instrument-port-secondary-color)`}return this.priority===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}get _readoutTopPercent(){return this.zoomToFitArc?70+-4*(c(this.rotArcExtent,10,60)-10)/50:60}render(){let t=this._barColor;return e`
      <obc-instrument-radial
        .value=${this.value}
        .setpoint=${this.setpoint}
        .newSetpoint=${this.newSetpoint}
        .setpointAtZeroDeadband=${this.setpointAtZeroDeadband}
        .setpointOverride=${this.setpointOverride}
        .touching=${this.touching}
        .autoAtSetpoint=${this.autoAtSetpoint}
        .autoAtSetpointDeadband=${this.autoAtSetpointDeadband}
        .maxValue=${this.maxValue}
        .minValue=${-this.maxValue}
        .getAngle=${this.getAngle}
        .needleColor=${this._needleColor}
        .barColor=${t}
        .showLabels=${this.showLabels}
        .tickmarksInside=${this.tickmarksInside}
        .tickmarkStyle=${this.tickmarkStyle}
        .primaryTickmarkInterval=${this.primaryTickmarkInterval}
        .secondaryTickmarkInterval=${this.secondaryTickmarkInterval}
        .tertiaryTickmarkInterval=${this.tertiaryTickmarkInterval}
        .type=${this._type}
        .needleType=${this._type}
        .advices=${this.advices}
        .clipBottom=${50}
        .zoomToFitArc=${this.zoomToFitArc}
      >
      </obc-instrument-radial>
      ${this.hasReadout?e`<div class="readout" style="top: ${this._readoutTopPercent}%">
              ${f({value:this.value,priority:this.priority,label:this.label,unit:this.unit,fractionDigits:this.fractionDigits,centerValue:!0})}
            </div>`:i}
    `}get _needleColor(){return this.portStarboard?this.value>0?`var(--instrument-starboard-primary-color)`:this.value<0?`var(--instrument-port-primary-color)`:`var(--instrument-regular-secondary-color)`:this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}static{this.styles=[l(p),d`
      :host {
        position: relative;
        display: block;
        height: 100%;
      }

      .readout {
        position: absolute;
        left: 50%;
        transform: translate(-50%, -50%);
      }
    `]}};u([r({type:Number})],h.prototype,`value`,void 0),u([r({type:Number})],h.prototype,`maxValue`,void 0),u([r({type:Number})],h.prototype,`rateOfTurn`,null),u([r({type:Number})],h.prototype,`rateOfTurnMax`,null),u([r({type:Boolean})],h.prototype,`showLabels`,void 0),u([r({type:Boolean})],h.prototype,`tickmarksInside`,void 0),u([r({type:Number})],h.prototype,`primaryTickmarkInterval`,void 0),u([r({type:Number})],h.prototype,`secondaryTickmarkInterval`,void 0),u([r({type:Number})],h.prototype,`tertiaryTickmarkInterval`,void 0),u([r({type:String})],h.prototype,`priority`,void 0),u([r({type:Boolean})],h.prototype,`portStarboard`,void 0),u([r({type:String})],h.prototype,`tickmarkStyle`,void 0),u([r({type:Array,attribute:!1})],h.prototype,`advices`,void 0),u([r({type:Boolean})],h.prototype,`zoomToFitArc`,void 0),u([r({type:Number})],h.prototype,`rotArcExtent`,void 0),u([r({type:Boolean})],h.prototype,`hasReadout`,void 0),u([r({type:String})],h.prototype,`label`,void 0),u([r({type:String})],h.prototype,`unit`,void 0),u([r({type:Number})],h.prototype,`fractionDigits`,void 0),h=u([o(`obc-rot-sector`)],h);export{m as ObcGaugeRadialType,h as ObcRotSector};