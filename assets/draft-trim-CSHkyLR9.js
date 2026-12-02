import{$r as e,Bn as t,H as n,Xr as r,Yr as i,Zr as a,ei as o,ii as s,ri as c,ti as l}from"./index-ChT0uVmO.js";import{i as u,r as d,t as f}from"./vessel-D0VK4S0Z.js";import"./watch-BgigeKnd.js";import{n as p,o as m,s as h}from"./advice-Ds3KpaZl.js";var g=336,_=72,v=24,y=g/2-_/2,b=y-_/2,x=177.5,S=4.5,C=class extends r{constructor(...e){super(...e),this.draftFore=0,this.draftAft=0,this.instrumentRange=10,this.advice=[],this.vesselImage=f.psvSide,this.priority=t.regular,this._palette=new n(this)}scaleValue(e){return-e}get scaleAdvice(){return this.advice.map(e=>({...e,min:-e.max,max:-e.min}))}renderScale(e,t){let n=this.scaleValue(e),r=h({height:g,width:_,scaleWidth:v,minValue:-this.instrumentRange,maxValue:this.instrumentRange},[{min:Math.min(0,n),max:Math.max(0,n)}],{value:n},{container:`var(--instrument-frame-primary-color)`},{hideContainer:!1,off:!1,priority:this.priority,maskId:t?`draftAftMask`:`draftForeMask`},m(this.instrumentRange),p(this.scaleAdvice,Math.min(0,n),Math.max(0,n)));return o`<g transform="translate(${t?-132:y}, 0)${t?` scale(-1, 1)`:``}">${r}</g>`}renderCentre(){let e=b,t=g/2,n=t=>o`<line
        x1=${-96} x2=${e} y1=${t} y2=${t}
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="1"
        vector-effect="non-scaling-stroke"
      />`;return o`
      <rect
        x=${-96} y="0" width=${192} height=${t}
        fill="var(--instrument-frame-secondary-color)"
      />
      ${n(-168)} ${n(0)} ${n(t)}
    `}renderVessel(){return o`
      <g transform="translate(0, ${S}) scale(${x/160}) translate(-80, -80)">
        ${this.vesselImage?d(u(this.vesselImage,this.vesselImageSrc),this._palette.current):a}
      </g>
    `}render(){return e`
      <div class="container">
        <svg viewBox="-200 -200 400 400">
          ${this.renderCentre()} ${this.renderVessel()}
          ${this.renderScale(this.draftAft,!0)}
          ${this.renderScale(this.draftFore,!1)}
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
  `}};c([i({type:Number})],C.prototype,`draftFore`,void 0),c([i({type:Number})],C.prototype,`draftAft`,void 0),c([i({type:Number})],C.prototype,`instrumentRange`,void 0),c([i({type:Array})],C.prototype,`advice`,void 0),c([i({type:String})],C.prototype,`vesselImage`,void 0),c([i({type:Object,attribute:!1})],C.prototype,`vesselImageSrc`,void 0),c([i({type:String})],C.prototype,`priority`,void 0),C=c([s(`obc-draft-trim`)],C);export{C as ObcDraftTrim};