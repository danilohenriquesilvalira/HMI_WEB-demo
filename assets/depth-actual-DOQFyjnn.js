import{$r as e,Bn as t,H as n,Jr as r,Xr as i,Yr as a,Zr as o,gt as s,ii as c,ri as l,ti as u}from"./index-thUkKZhw.js";import{i as d,r as f,t as p}from"./vessel-DzIJbdLQ.js";import"./watch-DxpSvAYu.js";import{r as m,s as h}from"./advice-Be-fM8zy.js";import{DEPTH_RANGES as g,resolveDepthRange as _}from"./depth-shared-CxnEAWdh.js";var v=336,y=v/2,b=384,x=8,S=72,C=24,w=7,T=class extends i{constructor(...e){super(...e),this.depth=0,this.draft=0,this.advice=[],this.vesselScale=1,this.vesselImage=p.psvFore,this.priority=t.regular,this.showLabels=!0,this.ranges=g,this.maxDepth=void 0,this.autoRange=!1,this.primaryTickmarkInterval=void 0,this.secondaryTickmarkInterval=void 0,this._range=g[1],this._palette=new n(this)}get instrumentRange(){return this.maxDepth}set instrumentRange(e){this.maxDepth=e}willUpdate(e){(e.has(`depth`)||e.has(`maxDepth`)||e.has(`autoRange`)||e.has(`ranges`))&&(this._range=_({ranges:this.ranges,maxDepth:this.maxDepth,autoRange:this.autoRange,dataMax:this.depth,current:this._range}))}get range(){return this._range}_toValue(e){return-e}_getAdvice(){return this.advice.map(e=>{let t=this.depth>=e.min&&this.depth<=e.max?s.triggered:e.hinted?s.hinted:s.regular;return{...e,min:this._toValue(e.max),max:this._toValue(e.min),state:t}})}render(){let n=this._range,r=n.maxDepth,i=n.airFraction*v,a=v-i,s=-168+i,c=a/r,l=e=>s+e*c,u=b+(this.showLabels?40:0),p=this.primaryTickmarkInterval??n.primaryTickmarkInterval,g=this.secondaryTickmarkInterval??n.secondaryTickmarkInterval,_=this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`,T=n.vesselScale*this.vesselScale,E=l(Math.min(this.depth,r)),D=`M ${y} 0
      V -160
      a ${x} ${x} 0 0 0 -8 -8
      H -160
      a ${x} ${x} 0 0 0 -8 ${x}
      V 160
      a ${x} ${x} 0 0 0 ${x} ${x}
      H 160
      a ${x} ${x} 0 0 0 ${x} -8
      Z`;return e`
      <div class="container">
        <svg viewBox="${-u/2} ${-u/2} ${u} ${u}">
          <defs>
            <mask id="frameMask">
              <rect
                x=${-168}
                y=${-168}
                width=${v}
                height=${v}
                rx=${x}
                fill="white"
              />
            </mask>
            <clipPath id="waterClip">
              <rect
                x=${-168}
                y=${s}
                width=${v}
                height=${a}
                rx=${x}
              />
            </clipPath>
            <pattern
              id="seabedPattern"
              patternUnits="userSpaceOnUse"
              patternTransform="matrix(8 0 0 16 ${-168} ${E})"
              preserveAspectRatio="none"
              viewBox="0 0 16 32"
              width="1"
              height="1"
            >
              <g id="seabedInner">
                <rect
                  x="6"
                  y="6"
                  width="4"
                  height="4"
                  fill="var(--instrument-frame-tertiary-color)"
                />
              </g>
              <use xlink:href="#seabedInner" transform="translate(-16 0)" />
              <use xlink:href="#seabedInner" transform="translate(-8 16)" />
              <use xlink:href="#seabedInner" transform="translate(8 16)" />
            </pattern>
          </defs>

          <g mask="url(#frameMask)">
            <rect
              class="water"
              x=${-168}
              y=${s}
              width=${v}
              height=${a}
              rx=${x}
              fill="var(--instrument-frame-secondary-color)"
            />
            <rect
              class="seabed"
              x=${-168}
              y=${E}
              width=${264}
              height=${y-E}
              fill="url(#seabedPattern)"
            />
            <g
              transform="translate(${-36}, ${l(this.draft)-w*T}) scale(${T}) translate(${-80}, ${-80})"
            >
              ${this.vesselImage?f(d(this.vesselImage,this.vesselImageSrc),this._palette.current):o}
            </g>
            <line
              class="draft-line"
              x1=${-168}
              x2=${96}
              y1=${l(this.draft)}
              y2=${l(this.draft)}
              stroke=${_}
              stroke-width="1"
              vector-effect="non-scaling-stroke"
            />
            <line
              class="depth-line"
              x1=${-168}
              x2=${96}
              y1=${E}
              y2=${E}
              stroke=${_}
              stroke-width="1"
              vector-effect="non-scaling-stroke"
            />
            <rect
              class="scale-lane"
              clip-path="url(#waterClip)"
              x=${144}
              y=${s}
              width=${C}
              height=${a}
              fill="var(--instrument-frame-primary-color)"
            />
            <line
              class="divider"
              x1=${96}
              x2=${96}
              y1=${s}
              y2=${y}
              stroke="var(--instrument-frame-tertiary-color)"
              stroke-width="1"
              vector-effect="non-scaling-stroke"
            />
          </g>

          <g
            transform="translate(${132}, ${s+a/2})"
          >
            ${h({height:a,minValue:this._toValue(r),maxValue:this._toValue(0),width:S,scaleWidth:C},[{min:this._toValue(Math.min(this.depth,r)),max:this._toValue(0)},{min:this._toValue(this.draft),max:this._toValue(0),fill:_}],this.depth<r?{value:this._toValue(this.depth)}:void 0,{container:`var(--instrument-frame-primary-color)`},{hideContainer:!0,hideTrack:!0,off:!1,priority:this.priority},{primaryTickmarkInterval:p,secondaryTickmarkInterval:g,labels:this.showLabels,labelFormatter:e=>m(-e)},this._getAdvice())}
          </g>

          <path
            d=${D}
            stroke="var(--instrument-frame-tertiary-color)"
            fill="none"
            vector-effect="non-scaling-stroke"
          />
        </svg>
      </div>
    `}static{this.styles=u`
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
  `}};l([a({type:Number})],T.prototype,`depth`,void 0),l([a({type:Number})],T.prototype,`draft`,void 0),l([a({type:Array})],T.prototype,`advice`,void 0),l([a({type:Number})],T.prototype,`vesselScale`,void 0),l([a({type:String})],T.prototype,`vesselImage`,void 0),l([a({type:Object,attribute:!1})],T.prototype,`vesselImageSrc`,void 0),l([a({type:String})],T.prototype,`priority`,void 0),l([a({type:Boolean,attribute:!1})],T.prototype,`showLabels`,void 0),l([a({type:Array,attribute:!1})],T.prototype,`ranges`,void 0),l([a({type:Number})],T.prototype,`maxDepth`,void 0),l([a({type:Boolean})],T.prototype,`autoRange`,void 0),l([a({type:Number})],T.prototype,`primaryTickmarkInterval`,void 0),l([a({type:Number})],T.prototype,`secondaryTickmarkInterval`,void 0),l([a({type:Number})],T.prototype,`instrumentRange`,null),l([r()],T.prototype,`_range`,void 0),T=l([c(`obc-depth-actual`)],T);export{T as ObcDepthActual};