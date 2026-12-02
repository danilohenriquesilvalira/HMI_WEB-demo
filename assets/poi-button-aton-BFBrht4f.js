import{$r as e,Yr as t,ai as n,ii as r,ri as i}from"./index-BEPnIv44.js";import{r as a,t as o}from"./poi-object-eFEKQNLb.js";import{t as s}from"./poi-button-BEKcFdux.js";import{n as c,t as l}from"./poi-object-aton-BDYu2t7m.js";var u=n({ObcPoiButtonAton:()=>d,ObcPoiObjectAtonState:()=>o,ObcPoiObjectAtonStyle:()=>l,ObcPoiObjectAtonType:()=>c}),d=class extends s{constructor(...e){super(...e),this.atonType=c.AtoN,this.atonStyle=l.Regular,this.atonState=null,this.atonInteractive=!1}get resolvedAtonType(){return this.atonType===c.AtoN?c.AtoN:this.poiObjectType===a.Large?c.Large:this.atonType}renderPoiObject(){return e`
      <obc-poi-object-aton
        class="poi-object"
        exportparts="background-frame"
        .type=${this.resolvedAtonType}
        .objectStyle=${this.atonStyle}
        .state=${this.atonState??this.poiObjectState}
        ?interactive=${this.atonInteractive}
      >
        <slot></slot>
      </obc-poi-object-aton>
    `}};i([t({type:String,attribute:`aton-type`})],d.prototype,`atonType`,void 0),i([t({type:String,attribute:`aton-style`})],d.prototype,`atonStyle`,void 0),i([t({type:String,attribute:`aton-state`})],d.prototype,`atonState`,void 0),i([t({type:Boolean,attribute:`aton-interactive`})],d.prototype,`atonInteractive`,void 0),d=i([r(`obc-poi-button-aton`)],d);export{u as t};