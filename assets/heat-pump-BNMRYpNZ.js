import{$r as e,_ as t,g as n,ii as r,ni as i,ri as a,ti as o,y as s}from"./index-thUkKZhw.js";import"./icon-heatpump-BYkPVEa9.js";var c=o`* {
  -webkit-tap-highlight-color: transparent;
}
/* Design footprint (Figma "Heat pump"); positioning="button" keeps its ratio. */
:host {
  width: 152px;
  height: 96px;
}
:host([positioning="button"]) {
  aspect-ratio: 152 / 96;
}
`,l=class extends n{get equipmentIcon(){return e`<obi-heatpump usecsscolor></obi-heatpump>`}get equipmentName(){return`Heat pump`}get frame(){return t.rounded}get splitMode(){return s.vertical}static{this.styles=[n.styles,i(c)]}};l=a([r(`obc-heat-pump`)],l);export{l as ObcHeatPump};