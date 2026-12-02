import{$r as e,Yr as t,ai as n,ii as r,ri as i}from"./index-CmsU_36H.js";import{n as a,r as o,t as s}from"./poi-object-x2kdxjYJ.js";import{t as c}from"./poi-button-B2T63pXp.js";import"./poi-object-data-B8XpaqEn.js";var l=n({ObcPoiButtonData:()=>u,ObcPoiObjectDataState:()=>s,ObcPoiObjectDataStyle:()=>a,ObcPoiObjectDataType:()=>o}),u=class extends c{constructor(...e){super(...e),this.dataStyle=a.Regular,this.dataState=null,this.dataInteractive=!1}get resolvedDataType(){return this.poiObjectType===o.Large?o.Large:o.Regular}renderPoiObject(){return e`
      <obc-poi-object-data
        class="poi-object"
        exportparts="background-frame"
        .type=${this.resolvedDataType}
        .objectStyle=${this.dataStyle}
        .state=${this.dataState??this.poiObjectState}
        ?interactive=${this.dataInteractive}
      >
        <span
          class="icon"
          style="transform: rotate(${this.relativeDirection}deg);"
        >
          <slot></slot>
        </span>
      </obc-poi-object-data>
    `}};i([t({type:String,attribute:`data-style`})],u.prototype,`dataStyle`,void 0),i([t({type:String,attribute:`data-state`})],u.prototype,`dataState`,void 0),i([t({type:Boolean,attribute:`data-interactive`})],u.prototype,`dataInteractive`,void 0),u=i([r(`obc-poi-button-data`)],u);export{l as t};