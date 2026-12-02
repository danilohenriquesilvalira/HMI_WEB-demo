import{$r as e,Xr as t,Yr as n,Zr as r,ei as i,ii as a,mr as o,ni as s,ri as c,ti as l}from"./index-thUkKZhw.js";var u=l`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-block;
  width: var(--global-size-spacing-touch-target-min);
  height: var(--global-size-spacing-touch-target-min);
}

.indicator {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}

.indicator .frame-fill {
    fill: var(--instrument-frame-primary-color);
  }

.indicator .frame-stroke {
    stroke: var(--instrument-frame-tertiary-color);
    stroke-width: 1;
    fill: none;
  }

.indicator .area {
    fill: var(--instrument-enhanced-tertiary-color);
  }

.indicator .line {
    fill: none;
    stroke: var(--instrument-enhanced-secondary-color);
    stroke-width: 1.25;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

.indicator .divider {
    stroke: var(--instrument-frame-tertiary-color);
    stroke-width: 1;
  }

.indicator .indicator-fill {
    fill: var(--instrument-enhanced-secondary-color);
    stroke: var(--instrument-enhanced-secondary-color);
    stroke-width: 1;
  }

.indicator .indicator-point-fill {
    fill: var(--instrument-enhanced-tertiary-color);
  }

.indicator .indicator-point {
    fill: var(--instrument-enhanced-secondary-color);
  }
`,d=function(e){return e.Fill=`Fill`,e.Point=`Point`,e}({}),f=8,p=8,m=32,h=2,g=2,_=40,v=40,y=36,b=2,x=S();function S(){let e=f,t=p;return[`M10 ${t}`,`H38`,`A${g} ${g} 0 0 1 40 10`,`V38`,`A${g} ${g} 0 0 1 38 40`,`H10`,`A${h} ${h} 0 0 1 ${e} 38`,`V10`,`A${h} ${h} 0 0 1 10 ${t}`,`Z`].join(``)}var C=class extends t{constructor(...e){super(...e),this.type=`Fill`,this.data=[],this.minValue=0,this.maxValue=100,this.chartMinValue=void 0,this.chartMaxValue=void 0,this.value=void 0,this.idBase=typeof crypto<`u`&&`randomUUID`in crypto?crypto.randomUUID():Math.random().toString(16).slice(2)}get normalizedType(){return this.type===`Point`?`Point`:`Fill`}get chartRange(){let e=this.chartMinValue??this.minValue,t=this.chartMaxValue??this.maxValue;return!Number.isFinite(e)||!Number.isFinite(t)||e===t?{min:0,max:1}:e<t?{min:e,max:t}:{min:t,max:e}}get valueRange(){return!Number.isFinite(this.minValue)||!Number.isFinite(this.maxValue)||this.minValue===this.maxValue?{min:0,max:1}:this.minValue<this.maxValue?{min:this.minValue,max:this.maxValue}:{min:this.maxValue,max:this.minValue}}get lastDataValue(){let e=this.data[this.data.length-1];return Number.isFinite(e)?e:void 0}get currentValue(){return this.value!==void 0&&Number.isFinite(this.value)?this.value:this.lastDataValue!==void 0&&Number.isFinite(this.lastDataValue)?this.lastDataValue:Number.isFinite(this.minValue)?this.minValue:this.valueRange.min}mapValueToY(e,t,n=!0){let r=((n?o(e,t.min,t.max):e)-t.min)/(t.max-t.min||1);return 40-o(r,0,1)*m}get points(){if(!Array.isArray(this.data)||this.data.length===0)return[];let e=this.chartRange,t=f,n=this.data.length>1?28/(this.data.length-1):0;return this.data.map((r,i)=>({x:t+n*i,y:this.mapValueToY(r,e)}))}line(e,t){let n=t.x-e.x,r=t.y-e.y;return{length:Math.sqrt(n*n+r*r),angle:Math.atan2(r,n)}}controlPoint(e,t,n,r=!1){let i=t??e,a=n??e,o=this.line(i,a),s=o.angle+(r?Math.PI:0),c=o.length*.18;return{x:e.x+Math.cos(s)*c,y:e.y+Math.sin(s)*c}}bezierCommand(e,t,n){let r=n[t-1],i=n[t-2],a=n[t+1],o=this.controlPoint(r??e,i,e),s=this.controlPoint(e,r,a,!0);return`C ${o.x} ${o.y}, ${s.x} ${s.y}, ${e.x} ${e.y}`}get linePath(){let e=this.points;return e.length===0?``:e.reduce((e,t,n,r)=>n===0?`M ${t.x} ${t.y}`:`${e} ${this.bezierCommand(t,n,r)}`,``)}get areaPath(){let e=this.points;if(e.length===0)return``;let t=e[0],n=e[e.length-1];return!t||!n?``:`${this.linePath} L ${y} ${n.y} L ${y} ${v} L ${t.x} ${v} Z`}get indicatorY(){return this.mapValueToY(this.currentValue,this.valueRange)}createFillPath(e){let t=o(e,p,v),n=g;return t>=v?``:t<=10?[`M${y} ${t}`,`H38`,`A${n} ${n} 0 0 1 ${_} 10`,`V38`,`A${n} ${n} 0 0 1 38 ${v}`,`H${y}`,`Z`].join(``):[`M${y} ${t}`,`H${_}`,`V38`,`A${n} ${n} 0 0 1 38 ${v}`,`H${y}`,`Z`].join(``)}renderFill(){let e=this.createFillPath(this.indicatorY);return e?i`<path
          d=${e}
          class="indicator-fill"
          vector-effect="non-scaling-stroke"
        />`:r}createPointFillPath(e){let t=36.5,n=39.5,r=39.5,i=1.5,a=o(e,8.5,r);return a>=r?``:a<=10?[`M${t} ${a}`,`H38`,`A${i} ${i} 0 0 1 ${n} 10`,`V38`,`A${i} ${i} 0 0 1 38 ${r}`,`H${t}`,`Z`].join(``):[`M${t} ${a}`,`H${n}`,`V38`,`A${i} ${i} 0 0 1 38 ${r}`,`H${t}`,`Z`].join(``)}renderPointFill(){let e=this.createPointFillPath(this.indicatorY);return e?i`<path d=${e} class="indicator-point-fill" />`:r}renderPoint(){let e=this.indicatorY;return i`
      ${this.renderPointFill()}
      <circle
        cx=${38}
        cy=${e}
        r=${b}
        class="indicator-point"
      />
    `}render(){let t=`gauge-trend-indicator-frame-${this.idBase}`,n=this.linePath,a=this.areaPath,o=this.normalizedType;return e`
      <svg
        class="indicator"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id=${t} clipPathUnits="userSpaceOnUse">
            <path d=${x} />
          </clipPath>
        </defs>

        <path
          d=${x}
          class="frame-fill"
          vector-effect="non-scaling-stroke"
        />

        ${o===`Point`&&a?i`<path
              d=${a}
              class="area"
              clip-path="url(#${t})"
            />`:r}
        ${n?i`<path
              d=${n}
              class="line"
              clip-path="url(#${t})"
              vector-effect="non-scaling-stroke"
            />`:r}
        <path
          d="M${y} ${p}V${40}"
          class="divider"
          vector-effect="non-scaling-stroke"
        />
        ${o===`Fill`?this.renderFill():this.renderPoint()}

        <path
          d=${x}
          class="frame-stroke"
          vector-effect="non-scaling-stroke"
        />
      </svg>
    `}static{this.styles=s(u)}};c([n({type:String})],C.prototype,`type`,void 0),c([n({type:Array})],C.prototype,`data`,void 0),c([n({type:Number})],C.prototype,`minValue`,void 0),c([n({type:Number})],C.prototype,`maxValue`,void 0),c([n({type:Number})],C.prototype,`chartMinValue`,void 0),c([n({type:Number})],C.prototype,`chartMaxValue`,void 0),c([n({type:Number})],C.prototype,`value`,void 0),C=c([a(`obc-gauge-trend-indicator`)],C);export{C as ObcGaugeTrendIndicator,d as ObcGaugeTrendIndicatorType};