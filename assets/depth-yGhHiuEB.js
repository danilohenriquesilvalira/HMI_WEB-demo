import{$r as e,Bn as t,C as n,J as r,Jr as i,L as a,R as o,S as s,U as c,Xr as l,Y as u,Yr as d,Zr as f,ii as p,ni as m,ot as h,ri as g,ti as _,zn as v}from"./index-h7jRc6dQ.js";import{t as y}from"./vessel-DneUaK5M.js";import"./watch-C9TrxvM1.js";import{DEPTH_RANGES as b,resolveDepthRange as x}from"./depth-shared-DUZgVeyB.js";import{DepthTopBandType as S}from"./depth-top-band-jIi-zJcX.js";var C=_`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  aspect-ratio: 1; /* the design is square; a parent that sets both sizes still wins */
  width: 100%;
}

.container {
  position: relative; /* containing block for the chart cell */
  width: 100%;
  height: 100%;
  overflow: hidden;
}

/* The chart derives its pixel size from the box it measures, so it is taken
 * out of flow and pinned to the cell the host's box already decided on. */
.container > obc-gauge-trend {
  display: block;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
`,w=function(e){return e.regular=`regular`,e.prediction=`prediction`,e.scanned=`scanned`,e}({}),T={prediction:{min:-200,max:200},scanned:{min:-100,max:250}},E=2,D=[8,4],O=[0,4],k=[0,6];function A(...e){let t=NaN;for(let n of e)for(let e of n)e!==void 0&&Number.isFinite(e)&&!(e<=t)&&(t=e);return t}var j=class extends l{constructor(...e){super(...e),this.type=`regular`,this.data=[],this.prediction=[],this.scan=[],this.scanRange=void 0,this.predictedDepth=void 0,this.value=void 0,this.hasValueLine=!1,this.now=0,this.xAxis=void 0,this.ranges=b,this.maxDepth=void 0,this.autoRange=!1,this.primaryTickmarkInterval=void 0,this.secondaryTickmarkInterval=void 0,this.hasScale=!1,this.showVessel=!1,this.vesselImage=y.psvSide,this.hasAdvice=!1,this.advice=[],this.priority=t.regular,this.state=v.active,this._range=b[1],this._cellWidth=0,this._cellHeight=0,this._cellResizeController=new u(this,{callback:e=>{let t=e[0]?.contentRect;if(!t)return;let n=Math.round(t.width),r=Math.round(t.height);n!==this._cellWidth&&(this._cellWidth=n),r!==this._cellHeight&&(this._cellHeight=r)}})}connectedCallback(){super.connectedCallback(),this._themeObserver=c(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._themeObserver?.disconnect(),this._themeObserver=void 0}willUpdate(e){(e.has(`type`)||e.has(`data`)||e.has(`prediction`)||e.has(`scan`)||e.has(`predictedDepth`)||e.has(`value`)||e.has(`maxDepth`)||e.has(`autoRange`)||e.has(`ranges`))&&(this._range=x({ranges:this.ranges,maxDepth:this.maxDepth,autoRange:this.autoRange,dataMax:this.dataMax,current:this._range}))}get range(){return this._range}get currentDepth(){if(this.value!==void 0)return this.value;for(let e=this.data.length-1;e>=0;e--){let t=this.data[e].value;if(Number.isFinite(t))return t}}get dataMax(){return A(this.data.map(e=>e.value),this.data.map(e=>e.echoValue),this.type===`prediction`?this.prediction.map(e=>e.value):[],this.type===`scanned`?this.scan.map(e=>e.value):[],[this.type===`scanned`?this.predictedDepth:void 0],[this.currentDepth])}get historyHasX(){return this.data.length>0&&this.data.every(e=>e.x!=null)}get xAxisType(){return this.type===`regular`?this.historyHasX?n.time:n.category:n.number}get effectiveXAxis(){if(this.xAxis)return this.xAxis;if(this.type!==`regular`)return T[this.type];if(!this.historyHasX)return;let e=this.data.map(e=>o(e.x,a.time)).filter(e=>Number.isFinite(e));if(!(e.length<2))return{min:Math.min(...e),max:Math.max(...e)}}get effectiveScanRange(){if(this.scanRange!==void 0)return this.scanRange;let e=this.scan[this.scan.length-1];return e?.x===void 0?void 0:Number(e.x)}colors(){let e=this.priority===t.enhanced?`enhanced`:`regular`,n=e=>r(this,e);return{line:n(`--instrument-${e}-secondary-color`),band:n(`--instrument-${e}-tertiary-color`),dimLine:n(`--instrument-regular-secondary-color`),dimBand:n(`--instrument-regular-tertiary-color`)}}points(e,t=e=>e.value){return e.map(e=>({x:e.x??NaN,y:t(e)??e.value}))}buildDatasets(){let e=this.colors(),t=this.historyHasX?this.points(this.data):this.data.map(e=>e.value),n=this.historyHasX?this.points(this.data,e=>e.echoValue):this.data.map(e=>e.echoValue??e.value),r=e=>({label:`history`,data:t,borderColor:e,borderWidth:E,fill:!1}),i=(e,t)=>({label:`echo`,data:n,borderWidth:0,pointRadius:0,backgroundColor:t,fill:e});if(this.type===`prediction`)return[r(e.line),i(0,e.band),{label:`prediction`,data:this.points(this.prediction),borderColor:e.dimLine,borderWidth:E,borderDash:D,fill:!1}];if(this.type===`scanned`){let t=this.effectiveScanRange,n=this.effectiveXAxis?.max,a=this.predictedDepth!==void 0&&t!==void 0?[{label:`predicted`,data:[{x:t,y:this.predictedDepth},{x:n??t,y:this.predictedDepth}],borderColor:e.line,borderWidth:E,borderDash:k,borderCapStyle:`round`,fill:!1}]:[];return[{label:`scan`,data:this.points(this.scan),borderColor:e.line,borderWidth:E,backgroundColor:e.band,fill:{value:0},...t===void 0?{}:{ellipseClip:{x:this.now,y:0,rx:t,ry:t}}},{...r(e.dimLine),borderDash:O,borderCapStyle:`round`},i(1,e.dimBand),...a]}return[r(e.line),i(0,e.band)]}get xMarker(){return this.type===`regular`?void 0:{x:this.now,datasetIndex:0}}get yMarker(){let e=this.currentDepth;return this.hasValueLine&&e!==void 0?{y:e}:void 0}renderTopBand(){let t=this.showVessel?S.vessel:this.type===`prediction`?S.labels:void 0;return t?e`<obc-depth-top-band
      slot="top-scale"
      .type=${t}
      .now=${this.now}
      .vesselImage=${this.vesselImage}
      .vesselImageSrc=${this.vesselImageSrc}
    ></obc-depth-top-band>`:f}render(){let t=this._cellWidth>0&&this._cellHeight>0,n=this._range,r=this.type===`regular`&&!this.historyHasX?this.data.map(e=>e.label??``):void 0;return e`
      <div class="container">
        ${t?e`<obc-gauge-trend
                .xAxisType=${this.xAxisType}
                .timeDisplay=${s.minutes}
                .xAxis=${this.effectiveXAxis}
                .labels=${r}
                .datasets=${this.buildDatasets()}
                .minValue=${0}
                .maxValue=${n.maxDepth}
                .reverse=${!0}
                .value=${this.type===`regular`?this.currentDepth:void 0}
                .hasBar=${!1}
                .hasScale=${!0}
                .hasLabelPadding=${!1}
                .scaleType=${h.condensed}
                .primaryTickmarkInterval=${this.hasScale?this.primaryTickmarkInterval??n.primaryTickmarkInterval:0}
                .secondaryTickmarkInterval=${this.hasScale?this.secondaryTickmarkInterval??n.secondaryTickmarkInterval:0}
                .hasAdvice=${this.hasAdvice}
                .advice=${this.advice}
                .xMarker=${this.xMarker}
                .yMarker=${this.yMarker}
                .priority=${this.priority}
                .state=${this.state}
                .width=${this._cellWidth}
                .height=${this._cellHeight}
                >${this.renderTopBand()}</obc-gauge-trend
              >`:f}
      </div>
    `}static{this.styles=m(C)}};g([d({type:String})],j.prototype,`type`,void 0),g([d({type:Array,attribute:!1})],j.prototype,`data`,void 0),g([d({type:Array,attribute:!1})],j.prototype,`prediction`,void 0),g([d({type:Array,attribute:!1})],j.prototype,`scan`,void 0),g([d({type:Number})],j.prototype,`scanRange`,void 0),g([d({type:Number})],j.prototype,`predictedDepth`,void 0),g([d({type:Number})],j.prototype,`value`,void 0),g([d({type:Boolean})],j.prototype,`hasValueLine`,void 0),g([d({type:Number})],j.prototype,`now`,void 0),g([d({type:Object,attribute:!1})],j.prototype,`xAxis`,void 0),g([d({type:Array,attribute:!1})],j.prototype,`ranges`,void 0),g([d({type:Number})],j.prototype,`maxDepth`,void 0),g([d({type:Boolean})],j.prototype,`autoRange`,void 0),g([d({type:Number})],j.prototype,`primaryTickmarkInterval`,void 0),g([d({type:Number})],j.prototype,`secondaryTickmarkInterval`,void 0),g([d({type:Boolean})],j.prototype,`hasScale`,void 0),g([d({type:Boolean})],j.prototype,`showVessel`,void 0),g([d({type:String})],j.prototype,`vesselImage`,void 0),g([d({type:Object,attribute:!1})],j.prototype,`vesselImageSrc`,void 0),g([d({type:Boolean})],j.prototype,`hasAdvice`,void 0),g([d({type:Array,attribute:!1})],j.prototype,`advice`,void 0),g([d({type:String})],j.prototype,`priority`,void 0),g([d({type:String})],j.prototype,`state`,void 0),g([i()],j.prototype,`_range`,void 0),g([i()],j.prototype,`_cellWidth`,void 0),g([i()],j.prototype,`_cellHeight`,void 0),j=g([p(`obc-depth`)],j);export{w as DepthType,j as ObcDepth};