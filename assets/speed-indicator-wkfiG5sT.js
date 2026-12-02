import{$r as e,Xr as t,Yr as n,gr as r,ii as i,mr as a,ni as o,ri as s,ti as c}from"./index-h7jRc6dQ.js";import{ActiveColor as l,Direction as u}from"./speed-arrows-DAsPBvVE.js";var d=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-block;
  vertical-align: middle;
  overflow: visible;
}

.longlat {
  position: relative;
  width: 48px;
  height: 48px;
  box-sizing: border-box;
  overflow: visible;
  direction: ltr;
}

.longlat .longlat-ship {
    position: absolute;
    left: 24px;
    top: 24px;
    z-index: 0;
    box-sizing: border-box;
    width: 6px;
    height: 16px;
    margin-left: -3px;
    margin-top: -8px;
    display: block;
    line-height: 0;
    overflow: visible;
  }

:is(.longlat .longlat-ship) svg {
      display: block;
    }

.longlat .longlat-slot {
    position: absolute;
    z-index: 1;
    width: 12px;
    height: 12px;
    margin-left: -6px;
    margin-top: -6px;
    display: block;
    pointer-events: none;
    overflow: visible;
  }

:is(.longlat .longlat-slot) obc-speed-arrows {
      position: absolute;
      left: 50%;
      top: 50%;
      box-sizing: border-box;
      display: block;
      width: 96px;
      height: 96px;
      min-width: 96px;
      max-width: 96px;
      overflow: visible;
      transform: translate(-50%, -50%) scale(0.125);
      transform-origin: center center;
    }
`,f=function(e){return e.Needle=`Needle`,e.LongLat=`LongLat`,e}({}),p=[2,1,0,0,2,0],m=[{x:24,y:9},{x:34,y:19},{x:34,y:29},{x:24,y:39},{x:14,y:29},{x:14,y:19}],h=[u.forward,u.right,u.right,u.backward,u.left,u.left],g=`M0.5 15.5V5Q0.5 2.95 3 0.5Q5.5 2.95 5.5 5V15.5H0.5Z`,_=class extends t{constructor(...e){super(...e),this.type=`Needle`,this.speed=0,this.maxSpeed=100}static{this.styles=o(d)}getLongLatSlots(){let e=this.longLatLevels??p;return Array.from({length:h.length},(t,n)=>{let r=e[n];return typeof r!=`number`||!Number.isFinite(r)?0:a(Math.floor(r),0,3)})}render(){return this.type===`LongLat`?this.renderLongLat():this.renderNeedle()}renderNeedle(){let t=typeof this.maxSpeed==`number`&&Number.isFinite(this.maxSpeed)?this.maxSpeed:0,n=typeof this.speed==`number`&&Number.isFinite(this.speed)?this.speed:0,i=t>0?a(n/t,0,1):0,o=i*225-90,s=34+20*Math.sin(r(o)),c=34-20*Math.cos(r(o)),l=`M34 34 L 14 34 A 20 20 0 ${+(o>90)} ${+(i>0)} ${s} ${c} Z`;return e`
      <svg
        width="48"
        height="48"
        viewBox="10 10 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="${l}"
          fill="var(--instrument-enhanced-tertiary-color)"
          stroke="var(--instrument-enhanced-tertiary-color)"
        />
        <path
          d="M14 34L34 34.0001"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-linecap="square"
        />
        <path
          d="M19.8579 48.1421C17.0608 45.3451 15.156 41.7814 14.3843 37.9018C13.6126 34.0222 14.0087 30.0009 15.5224 26.3463C17.0362 22.6918 19.5996 19.5682 22.8886 17.3706C26.1776 15.173 30.0444 14 34 14C37.9556 14 41.8224 15.173 45.1114 17.3706C48.4004 19.5682 50.9638 22.6918 52.4776 26.3463C53.9913 30.0009 54.3874 34.0222 53.6157 37.9018C52.844 41.7814 50.9392 45.3451 48.1421 48.1421"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-linecap="round"
        />
        <path
          transform="rotate(${o+45})"
          transform-origin="34 34"
          d="M31.8821 36.1213C33.0537 37.2928 34.9532 37.2928 36.1248 36.1213C37.2963 34.9497 37.2963 33.0502 36.1248 31.8786C34.9532 30.707 19.9836 19.8474 19.9836 19.8474C19.9384 19.8181 19.8892 19.83 19.8586 19.8606C19.828 19.8912 19.8161 19.9404 19.8454 19.9856C19.9039 20.0761 30.7106 34.9497 31.8821 36.1213Z"
          fill="var(--instrument-enhanced-secondary-color)"
          stroke="var(--instrument-enhanced-secondary-color)"
          stroke-linecap="square"
        />
      </svg>
    `}renderLongLat(){let t=this.getLongLatSlots();return e`
      <div class="longlat">
        <div class="longlat-ship" aria-hidden="true">
          <svg
            width="6"
            height="16"
            viewBox="0 0 6 16"
            overflow="visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="${g}"
              fill="var(--instrument-frame-primary-color)"
              stroke="var(--element-inactive-color)"
              stroke-width="var(--instrument-components-output-pointer-stroke-width)"
              vector-effect="non-scaling-stroke"
            />
          </svg>
        </div>
        ${t.map((t,n)=>{let{x:r,y:i}=m[n];return e`
            <div class="longlat-slot" style="left: ${r}px; top: ${i}px;">
              <obc-speed-arrows
                .direction=${h[n]}
                .nActiveArrows=${t}
                .activeColor=${l.Enhanced}
                .readout=${!1}
              ></obc-speed-arrows>
            </div>
          `})}
      </div>
    `}};s([n({type:String})],_.prototype,`type`,void 0),s([n({type:Number})],_.prototype,`speed`,void 0),s([n({type:Number})],_.prototype,`maxSpeed`,void 0),s([n({type:Array,attribute:!1})],_.prototype,`longLatLevels`,void 0),_=s([i(`obc-speed-indicator`)],_);export{p as DEFAULT_LONG_LAT_LEVELS,_ as ObcSpeedIndicator,f as SpeedIndicatorType};