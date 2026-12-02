import{$r as e,Yr as t,ai as n,ii as r,ri as i}from"./index-ChT0uVmO.js";import{r as a}from"./poi-object-CoQCPN0W.js";import{t as o}from"./poi-button-D6CYTSwe.js";import{n as s,r as c,t as l}from"./poi-object-vessel-CQSuD27T.js";var u=n({ObcPoiButtonVessel:()=>d,ObcPoiObjectVesselState:()=>l,ObcPoiObjectVesselStyle:()=>s,ObcPoiObjectVesselType:()=>c}),d=class extends o{constructor(...e){super(...e),this.vesselType=c.Regular,this.vesselStyle=s.Regular,this.vesselState=null,this.vesselInteractive=!1}get resolvedVesselType(){return this.vesselType===c.SpeedRot?c.SpeedRot:this.poiObjectType===a.Large?c.Large:this.vesselType}renderPoiObject(){return e`
      <obc-poi-object-vessel
        class="poi-object"
        exportparts="background-frame"
        .type=${this.resolvedVesselType}
        .objectStyle=${this.vesselStyle}
        .state=${this.vesselState??this.poiObjectState}
        .interactive=${this.vesselInteractive}
      >
        <span
          class="icon"
          style="transform: rotate(${this.relativeDirection}deg);"
        >
          <slot></slot>
        </span>
        <slot name="turn-indicator" slot="turn-indicator"></slot>
        <slot name="speed-indicator" slot="speed-indicator"></slot>
      </obc-poi-object-vessel>
    `}};i([t({type:String,attribute:`vessel-type`})],d.prototype,`vesselType`,void 0),i([t({type:String,attribute:`vessel-style`})],d.prototype,`vesselStyle`,void 0),i([t({type:String,attribute:`vessel-state`})],d.prototype,`vesselState`,void 0),i([t({type:Boolean,attribute:`vessel-interactive`})],d.prototype,`vesselInteractive`,void 0),d=i([r(`obc-poi-button-vessel`)],d);export{u as t};