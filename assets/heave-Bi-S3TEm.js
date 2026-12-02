import{$r as e,Bn as t,H as n,Xr as r,Yr as i,Zr as a,ei as o,ii as s,ri as c,ti as l}from"./index-h7jRc6dQ.js";import{i as u,r as d,t as f}from"./vessel-DneUaK5M.js";import"./watch-C9TrxvM1.js";import{n as p,o as m,s as h}from"./advice-zUM6sAR_.js";var g=function(e){return e.vessel=`vessel`,e.bar=`bar`,e}({}),_=`-200 -200 400 400`,v=`-64 -192 128 384`,y=class extends r{constructor(...e){super(...e),this.heave=0,this.gainScale=10,this.minTrendHeave=0,this.maxTrendHeave=0,this.draftOffset=0,this.advice=[],this.instrumentRange=10,this.vesselImage=f.psvFore,this.priority=t.regular,this.type=`vessel`,this._palette=new n(this),this._boxWidth=336,this._gaugeWidth=72,this._scaleWidth=24}_toTranslatedValue(e){return e*(this._boxWidth/2)/this.instrumentRange}renderFrame(){return o`
          <path
            d="M ${this._boxWidth/2-this._gaugeWidth} ${-this._boxWidth/2}
             H ${-this._boxWidth/2+8}
             a ${8} ${8} 0 0 0 ${-8} ${8}
             V ${this._boxWidth/2-8}
             a ${8} ${8} 0 0 0 ${8} ${8}
             H ${this._boxWidth/2-this._gaugeWidth}"
            stroke="var(--instrument-frame-tertiary-color)"
            fill="none"
            vector-effect="non-scaling-stroke"
          />
          <line
            x1=${this._boxWidth/2-this._gaugeWidth}
            x2=${-this._boxWidth/2}
            y1=${0}
            y2=${0}
            stroke="var(--instrument-frame-tertiary-color)"
            stroke-width="1"
            vector-effect="non-scaling-stroke"
          />
    `}renderVessel(){return o`
          <defs>
            <clipPath id="heaveClip">
              <rect
                x="-200"
                y=${this._toTranslatedValue(-this.instrumentRange)}
                width="400"
                height=${this._toTranslatedValue(this.instrumentRange)*2}
              />
            </clipPath>
          </defs>
          <g clip-path="url(#heaveClip)">
            <g
              transform="translate(0, ${this._toTranslatedValue((-this.heave+this.draftOffset)/this.gainScale)}) scale(3)
            translate(${-this._gaugeWidth/2-80/1.5} , ${-80})"
            >
              ${this.vesselImage?d(u(this.vesselImage,this.vesselImageSrc),this._palette.current):a}
            </g>
          </g>
    `}render(){let t=this.type===`bar`,n=t?0:this._boxWidth/2-this._gaugeWidth/2;return e`
      <div class="container">
        <svg viewBox=${t?v:_}>
          ${t?a:this.renderFrame()}
          <g transform="translate(${n}, 0)">
            ${h({height:this._boxWidth,width:this._gaugeWidth,scaleWidth:this._scaleWidth,minValue:-this.instrumentRange,maxValue:this.instrumentRange},[{min:this.minTrendHeave,max:this.maxTrendHeave}],{value:this.heave},{container:`var(--instrument-frame-primary-color)`},{hideContainer:!1,off:!1,priority:this.priority},m(this.instrumentRange),p(this.advice,this.minTrendHeave,this.maxTrendHeave))}
          </g>
          ${t?a:this.renderVessel()}
        </svg>
      </div>
    `}static{this.styles=l`
    * {
      box-sizing: border-box;
    }

    .container {
      position: relative;
      width: 100%;
      height: 100%;
    }

    .container > * {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }
  `}};c([i({type:Number})],y.prototype,`heave`,void 0),c([i({type:Number})],y.prototype,`gainScale`,void 0),c([i({type:Number})],y.prototype,`minTrendHeave`,void 0),c([i({type:Number})],y.prototype,`maxTrendHeave`,void 0),c([i({type:Number})],y.prototype,`draftOffset`,void 0),c([i({type:Array})],y.prototype,`advice`,void 0),c([i({type:Number})],y.prototype,`instrumentRange`,void 0),c([i({type:String})],y.prototype,`vesselImage`,void 0),c([i({type:Object,attribute:!1})],y.prototype,`vesselImageSrc`,void 0),c([i({type:String})],y.prototype,`priority`,void 0),c([i({type:String})],y.prototype,`type`,void 0),y=c([s(`obc-heave`)],y);export{y as ObcHeave,g as ObcHeaveType};