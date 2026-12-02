import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,Zr as a,ei as o,ii as s,ni as c,ri as l,ti as u}from"./index-ChT0uVmO.js";import{a as d,i as f}from"./radial-frame-C5qS8c6a.js";import{t as p}from"./rectangular-CGod0QOx.js";import{a as m,c as h,l as g,o as _,r as v,s as y,t as b}from"./rot-renderer-BF3e4d7O.js";import{n as x,t as S}from"./rate-of-turn.controller-DKk2BmoQ.js";import{TickmarkStyle as C,tickmark as w}from"./tickmark-flat-D_9kAPZ7.js";var T=u`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

svg {
  display: block;
}

.label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  font-size: calc(16px / var(--scale, 1));
  fill: var(--element-neutral-color);
  alignment-baseline: middle;
  text-anchor: middle;
}

.label.left {
  text-anchor: start;
}

.label.right {
  text-anchor: end;
}
`,E=class extends n{constructor(...e){super(...e),this.width=352,this.height=72,this.padding=0,this.rotation=0,this.tickmarkSpacing=0,this.tickmarks=[],this.labels=[],this.FOVIndicator=[],this.trackHeight=2/3*this.height,this.ticksHeight=this.height-this.trackHeight,this.borderRadius=8,this.bottomBar=!1,this.barAreas=[],this.needles=[],this.rotPosition=b.track,this.rotStartX=0,this.rotEndX=0,this.rotDotSpacing=0,this.rotPriority=t.regular,this.rotPortStarboard=!1,this.rotAtZeroDeadband=v,this.rotDotAnimationFactor=18,this._legacyRotationsPerMinute=0,this._resizeController=new r(this,{})}set rotationsPerMinute(e){this._legacyRotationsPerMinute=e}get rotationsPerMinute(){return this._legacyRotationsPerMinute}get _effectiveRpm(){return this.rateOfTurnDegreesPerMinute==null?this._legacyRotationsPerMinute:this.rateOfTurnDegreesPerMinute/360*this.rotDotAnimationFactor}scaleFor(e){let t=f(this).width/e;return Number.isFinite(t)&&t>0?t:1}get totalHeight(){return this.bottomBar?this.height+this.ticksHeight:this.height}renderClipPath(e=0){return o`
      <clipPath id="frameClipPath${e===0?``:`Tickmarks`}">
        <rect x="${-this.width/2}" y="${-this.totalHeight/2+e}" 
              width="${this.width}" height="${this.totalHeight}" 
              rx="${this.borderRadius}" />
      </clipPath>
    `}renderLabelMask(){return o`
      <mask id="labelMask">
        <rect x="${-this.width/2}" y="${-70}" 
              width="${this.width}" height="${32}"
               />
        <linearGradient id="fadeGradient" gradientUnits="userSpaceOnUse"
                        x1="${-this.width/2}" y1="0" x2="${this.width/2}" y2="0">
          <stop offset="0%" style="stop-color:black; stop-opacity:1;" />
          <stop offset="10%" style="stop-color:white; stop-opacity:1;" />
          <stop offset="50%" style="stop-color:white; stop-opacity:1;" />
          <stop offset="90%" style="stop-color:white; stop-opacity:1;" />
          <stop offset="100%" style="stop-color:black; stop-opacity:1;" />
        </linearGradient>
        <rect x="${-this.width/2}" y="${-70}" 
              width="${this.width}" height="${32}"
              fill="url(#fadeGradient)" />
      </mask>
    `}renderLabels(e){let t=[];for(let n of this.labels)t.push(o`<g transform="translate(${-this.rotation*this.tickmarkSpacing}, ${-6/e})">
          <text x=${n.x} y=${n.y} class="label" fill=${`var(--instrument-tick-mark-secondary-color)`}>
            ${n.text}
          </text>
          </g>`);return t}watchFace(){let e=this.totalHeight,t=-e/2;return o`
      ${this.renderClipPath()}
      ${this.renderClipPath(-40)}
      <g clip-path="url(#frameClipPath)">
        ${p(`frame-track`,{width:this.width,height:this.trackHeight,y:e/2-this.trackHeight-(this.bottomBar?this.ticksHeight:0),strokeWidth:1,strokeColor:`var(--instrument-frame-secondary-color)`,strokePosition:`inside`,fillColor:`var(--instrument-frame-secondary-color)`,borderRadius:0})}
        ${p(`frame-ticks`,{width:this.width,height:this.ticksHeight,y:t,strokeWidth:1,strokeColor:`var(--instrument-frame-primary-color)`,strokePosition:`inside`,fillColor:`var(--instrument-frame-primary-color)`,borderRadius:0})}
        ${this.bottomBar?p(`frame-bottom-bar`,{width:this.width,height:this.ticksHeight,y:e/2-this.ticksHeight,strokeWidth:1,strokeColor:`var(--instrument-frame-primary-color)`,strokePosition:`inside`,fillColor:`var(--instrument-frame-primary-color)`,borderRadius:0}):a}
      </g>
      ${p(`frame-outline`,{width:this.width,height:e,strokeWidth:1,strokeColor:`var(--instrument-frame-tertiary-color)`,strokePosition:`inside`,fillColor:`none`,borderRadius:this.borderRadius})}
    `}get trackBandY(){return this.totalHeight/2-this.trackHeight-(this.bottomBar?this.ticksHeight:0)}renderBandBars(){return this.barAreas.length===0?a:this.barAreas.map(e=>o`
        <rect
          x="${Math.min(e.startX,e.endX)}"
          y="${this.trackBandY}"
          width="${Math.abs(e.endX-e.startX)}"
          height="${this.trackHeight}"
          fill=${e.fillColor}
        />
      `)}renderBandNeedles(){return this.needles.length===0?a:this.needles.map(e=>o`
        <rect
          x="${e.x-4}"
          y="${this.trackBandY}"
          width="8"
          height="${this.trackHeight}"
          rx="4"
          fill=${e.fillColor}
          stroke=${e.strokeColor}
          stroke-width="1"
          vector-effect="non-scaling-stroke"
          paint-order="stroke fill"
        />
      `)}getRotTrackY(){let e=this.totalHeight;return this.rotPosition===b.scale?-e/2+this.ticksHeight/2:this.bottomBar?e/2-this.ticksHeight/2:this.height/2-this.trackHeight/2}getRotColors(){let e=this.rotPriority===t.enhanced;if(this.rotPortStarboard){let e=this.rotType===m.bar?this.rotEndX-this.rotStartX:this._effectiveRpm;if(e>0)return{dotColor:`var(--instrument-starboard-secondary-color)`,barBgColor:`var(--instrument-starboard-primary-color)`};if(e<0)return{dotColor:`var(--instrument-port-secondary-color)`,barBgColor:`var(--instrument-port-primary-color)`}}return{dotColor:e?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`,barBgColor:e?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}}renderRot(){if(!this.rotType)return a;let e=this.getRotTrackY(),{dotColor:n,barBgColor:r}=this.getRotColors(),i=this.rotDotSpacing>0;if(this.rotType===m.bar){let t=Math.abs(this.rotEndX-this.rotStartX),s=Number.isFinite(this.rotAtZeroDeadband)?this.rotAtZeroDeadband:v;return t<Math.max(s,8)?g(r,this.rotStartX,e):o`
        ${y({startX:this.rotStartX,endX:this.rotEndX,barColor:r,trackY:e,maskId:`rot-bar-mask-linear`})}
        ${i?o`<g clip-path="url(#rot-bar-mask-linear)">
              <g id="rot-spinner">
                ${_(n,e,this.rotDotSpacing,this.width)}
              </g>
            </g>`:a}
      `}let s=this.rotPriority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`;return this.rotPortStarboard&&(this._effectiveRpm>0?s=`var(--instrument-starboard-secondary-color)`:this._effectiveRpm<0&&(s=`var(--instrument-port-secondary-color)`)),i?o`
          <g id="rot-spinner">
            ${h(s,e,this.rotDotSpacing,this.width)}
          </g>
        `:a}firstUpdated(e){super.firstUpdated(e),d(this._resizeController,this.renderRoot)}updated(e){super.updated(e);let t=this.rotType?this.renderRoot.querySelector(`#rot-spinner`):null;if(!t){this._rotController=x(this,this._rotController);return}let n=360*(this.rotDotSpacing/72);!this._rotController||this._rotController.el!==t?(this._rotController=x(this,this._rotController),this._rotController=new S(this,t,this._effectiveRpm,n)):this._rotController.cyclePx=n,(e.has(`rateOfTurnDegreesPerMinute`)||e.has(`rotDotAnimationFactor`)||e.has(`rotationsPerMinute`))&&(this._rotController.rotationsPerMinute=this._effectiveRpm)}disconnectedCallback(){super.disconnectedCallback(),this._rotController=x(this,this._rotController)}render(){let t=(this.width/2+this.padding)*2,n=this.totalHeight,r=`-${t/2} -${n/2} ${t} ${n}`,i=this.scaleFor(t),a=this.bottomBar?-this.ticksHeight/2:0;return e`
      <svg
        width="100%"
        height="100%"
        viewBox=${r}
        style="--scale: ${i}"
      >
        ${this.watchFace()} ${this.renderLabelMask()}
        <g clip-path="url(#frameClipPath)">
          ${this.renderBandBars()} ${this.renderBandNeedles()}
        </g>

        <g transform="translate(0, ${a})">
          <g clip-path="url(#frameClipPath)">
            ${this.tickmarks.map(e=>o`
              <g transform="translate(${-this.rotation*this.tickmarkSpacing}, 0)">
                ${w(e.angle,e.type,C.regular)}
              </g>
            `)}
          </g>

          <g mask="url(#labelMask)">${this.renderLabels(i)}</g>
        </g>

        ${this.FOVIndicator}

        <g clip-path="url(#frameClipPath)">${this.renderRot()}</g>
        ${o`<line
          x1="0" y1="${-this.totalHeight/2+this.ticksHeight}"
          x2="0" y2="${this.totalHeight/2}"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="1"
          vector-effect="non-scaling-stroke"
        />`}
      </svg>
    `}static{this.styles=c(T)}};l([i({type:Number})],E.prototype,`width`,void 0),l([i({type:Number})],E.prototype,`height`,void 0),l([i({type:Number})],E.prototype,`padding`,void 0),l([i({type:Number})],E.prototype,`rotation`,void 0),l([i({type:Number})],E.prototype,`tickmarkSpacing`,void 0),l([i({type:Number})],E.prototype,`angleSetpoint`,void 0),l([i({type:Array,attribute:!1})],E.prototype,`tickmarks`,void 0),l([i({type:Array,attribute:!1})],E.prototype,`labels`,void 0),l([i({type:Array,attribute:!1})],E.prototype,`FOVIndicator`,void 0),l([i({type:Number})],E.prototype,`trackHeight`,void 0),l([i({type:Number})],E.prototype,`ticksHeight`,void 0),l([i({type:Number})],E.prototype,`borderRadius`,void 0),l([i({type:Boolean})],E.prototype,`bottomBar`,void 0),l([i({type:Array,attribute:!1})],E.prototype,`barAreas`,void 0),l([i({type:Array,attribute:!1})],E.prototype,`needles`,void 0),l([i({type:String})],E.prototype,`rotType`,void 0),l([i({type:String})],E.prototype,`rotPosition`,void 0),l([i({type:Number})],E.prototype,`rotStartX`,void 0),l([i({type:Number})],E.prototype,`rotEndX`,void 0),l([i({type:Number})],E.prototype,`rotDotSpacing`,void 0),l([i({type:String})],E.prototype,`rotPriority`,void 0),l([i({type:Boolean})],E.prototype,`rotPortStarboard`,void 0),l([i({type:Number})],E.prototype,`rotAtZeroDeadband`,void 0),l([i({type:Number})],E.prototype,`rateOfTurnDegreesPerMinute`,void 0),l([i({type:Number})],E.prototype,`rotDotAnimationFactor`,void 0),l([i({type:Number})],E.prototype,`rotationsPerMinute`,null),E=l([s(`obc-watch-flat`)],E);export{b as LinearRotPosition,E as ObcWatchFlat,m as RotType};