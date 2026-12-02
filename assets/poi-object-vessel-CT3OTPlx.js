import{$r as e,Yr as t,ai as n,ii as r,ni as i,ri as a,ti as o}from"./index-BEPnIv44.js";import{r as s}from"./poi-object-eFEKQNLb.js";import{t as c}from"./abstract-poi-object-ZGl__xkp.js";var l=o`* {
  -webkit-tap-highlight-color: transparent;
}

.speed-rot-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 48px;
}

.turn-indicator,
.vessel-icon,
.speed-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
}

.turn-indicator {
  width: 24px;
  height: 12px;
}

.vessel-icon {
  width: 24px;
  height: 24px;
}

.speed-indicator {
  width: 16px;
  height: 12px;
}

.turn-indicator ::slotted(*),
.vessel-icon ::slotted(*),
.speed-indicator ::slotted(*) {
  width: 100%;
  height: 100%;
  color: inherit;
}
`,u=n({ObcPoiObjectVessel:()=>m,ObcPoiObjectVesselState:()=>p,ObcPoiObjectVesselStyle:()=>f,ObcPoiObjectVesselType:()=>d}),d=function(e){return e.Indicator=`indicator`,e.Regular=`regular`,e.Large=`large`,e.SpeedRot=`speed-rot`,e.NUp=`n-up`,e.NUpLarge=`n-up-large`,e}({}),f=function(e){return e.Regular=`regular`,e.Categorical=`categorical`,e.Enhanced=`enhanced`,e}({}),p=function(e){return e.Unchecked=`unchecked`,e.Checked=`checked`,e.StaticUnchecked=`static-unchecked`,e.StaticChecked=`static-checked`,e.Activated=`activated`,e.Overlapped=`overlapped`,e.Caution=`caution`,e.Warning=`warning`,e.Alarm=`alarm`,e}({}),m=class extends c{constructor(...e){super(...e),this.type=`regular`}get isSpeedRot(){return this.type===`speed-rot`}get baseType(){switch(this.type){case`indicator`:return s.Indicator;case`regular`:return s.Regular;case`large`:case`speed-rot`:return s.Large;case`n-up`:return s.NUp;case`n-up-large`:return s.NUpLarge;default:return s.Regular}}get icon(){return this.isSpeedRot?e`
        <div class="speed-rot-wrapper">
          <div class="turn-indicator">
            <slot name="turn-indicator"></slot>
          </div>
          <div class="vessel-icon">
            <slot></slot>
          </div>
          <div class="speed-indicator">
            <slot name="speed-indicator"></slot>
          </div>
        </div>
      `:e`<slot></slot>`}static{this.styles=[...c.styles,i(l)]}};a([t({type:String})],m.prototype,`type`,void 0),m=a([r(`obc-poi-object-vessel`)],m);export{u as i,f as n,d as r,p as t};