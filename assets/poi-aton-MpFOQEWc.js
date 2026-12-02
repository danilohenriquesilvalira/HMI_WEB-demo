import{$r as e,Yr as t,ii as n,ri as r}from"./index-ChT0uVmO.js";import"./icon-beacon-general-east-R5cRPEDz.js";import{t as i}from"./poi-object-CoQCPN0W.js";import{n as a,t as o}from"./poi-object-aton-B1XO4q-A.js";import"./poi-button-aton-QGdXcqGt.js";import{t as s}from"./poi-base-BmTUL3IJ.js";var c=class extends s{constructor(...e){super(...e),this.atonType=a.AtoN,this.atonStyle=o.Regular,this.atonState=null,this.atonInteractive=!1}getVisualNodes(){return this.queryVisualNodes(`obc-poi`,`obc-poi-button-aton`)}renderButtonSlot(){return e`
      <obc-poi-button-aton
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
        .atonType=${this.atonType}
        .atonStyle=${this.atonStyle}
        .atonState=${this.atonState}
        .atonInteractive=${this.atonInteractive}
      >
        <slot><obi-beacon-general-east></obi-beacon-general-east></slot>
        <slot name="header" slot="header"></slot>
      </obc-poi-button-aton>
    `}static{this.styles=s.styles}};r([t({type:String,attribute:`aton-type`})],c.prototype,`atonType`,void 0),r([t({type:String,attribute:`aton-style`})],c.prototype,`atonStyle`,void 0),r([t({type:String,attribute:`aton-state`})],c.prototype,`atonState`,void 0),r([t({type:Boolean,attribute:`aton-interactive`})],c.prototype,`atonInteractive`,void 0),c=r([n(`obc-poi-aton`)],c);export{c as ObcPoiAton,i as ObcPoiObjectAtonState,o as ObcPoiObjectAtonStyle,a as ObcPoiObjectAtonType};