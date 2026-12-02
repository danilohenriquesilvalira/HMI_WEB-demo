import{$r as e,Yr as t,ii as n,ri as r}from"./index-thUkKZhw.js";import"./icon-vessel-generic-default-filled-ByiQibZD.js";import{n as i,t as a}from"./poi-object-Bng1POEr.js";import{a as o,r as s}from"./poi-BFFsxE5W.js";import{t as c}from"./poi-base-BD19kbRG.js";import"./poi-button-data-qPvrIfNo.js";var l=class extends c{constructor(...e){super(...e),this.dataStyle=i.Regular,this.dataState=null,this.dataInteractive=!1}getVisualNodes(){return this.queryVisualNodes(`obc-poi`,`obc-poi-button-data`)}renderButtonSlot(){return e`
      <obc-poi-button-data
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
        .dataStyle=${this.dataStyle}
        .dataState=${this.dataState}
        .dataInteractive=${this.dataInteractive}
      >
        <slot
          ><obi-vessel-generic-default-filled></obi-vessel-generic-default-filled
        ></slot>
        <slot name="header" slot="header"></slot>
      </obc-poi-button-data>
    `}static{this.styles=c.styles}};r([t({type:String,attribute:`data-style`})],l.prototype,`dataStyle`,void 0),r([t({type:String,attribute:`data-state`})],l.prototype,`dataState`,void 0),r([t({type:Boolean,attribute:`data-interactive`})],l.prototype,`dataInteractive`,void 0),l=r([n(`obc-poi-data`)],l);export{l as ObcPoiData,a as PoiDataObjectState,i as PoiDataObjectStyle,s as PoiDataValue,o as PoiDataVisualRectPreference};