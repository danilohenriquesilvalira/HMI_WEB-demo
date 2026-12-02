import{$r as e,Yr as t,ii as n,ri as r}from"./index-ChT0uVmO.js";import"./icon-vessel-generic-default-filled-BUgX4aUa.js";import{t as i}from"./poi-base-BmTUL3IJ.js";import{n as a,r as o,t as s}from"./poi-object-vessel-CQSuD27T.js";import"./poi-button-vessel-B52v7pD6.js";var c=class extends i{constructor(...e){super(...e),this.vesselType=o.Regular,this.vesselStyle=a.Regular,this.vesselState=null,this.vesselInteractive=!1}getVisualNodes(){return this.queryVisualNodes(`obc-poi`,`obc-poi-button-vessel`)}renderButtonSlot(){return e`
      <obc-poi-button-vessel
        slot="button"
        .relativeDirection=${this.relativeDirection}
        .selected=${this.selected}
        .hasHeader=${this.hasHeader}
        .headerContent=${this.headerContent}
        .state=${this.resolvedPoiState}
        .value=${this.value}
        .overlapOpaque=${this.overlapOpaque}
        .type=${this.buttonType}
        .data=${this.data}
        .vesselType=${this.vesselType}
        .vesselStyle=${this.vesselStyle}
        .vesselState=${this.vesselState}
        .vesselInteractive=${this.vesselInteractive}
      >
        <slot
          ><obi-vessel-generic-default-filled></obi-vessel-generic-default-filled
        ></slot>
        <slot name="turn-indicator" slot="turn-indicator"></slot>
        <slot name="speed-indicator" slot="speed-indicator"></slot>
        <slot name="header" slot="header"></slot>
      </obc-poi-button-vessel>
    `}static{this.styles=i.styles}};r([t({type:String,attribute:`vessel-type`})],c.prototype,`vesselType`,void 0),r([t({type:String,attribute:`vessel-style`})],c.prototype,`vesselStyle`,void 0),r([t({type:String,attribute:`vessel-state`})],c.prototype,`vesselState`,void 0),r([t({type:Boolean,attribute:`vessel-interactive`})],c.prototype,`vesselInteractive`,void 0),c=r([n(`obc-poi-vessel`)],c);export{s as ObcPoiObjectVesselState,a as ObcPoiObjectVesselStyle,o as ObcPoiObjectVesselType,c as ObcPoiVessel};