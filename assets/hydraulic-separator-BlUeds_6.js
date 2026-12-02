import{$r as e,_ as t,g as n,ii as r,ni as i,ri as a,ti as o,y as s}from"./index-thUkKZhw.js";import"./icon-hydraulic-separator-DkhXE9wO.js";var c=o`* {
  -webkit-tap-highlight-color: transparent;
}
/* Design footprint (Figma "Hydraulic separator"); positioning="button" keeps its ratio. */
:host {
  width: 56px;
  height: 142px;
}
:host([positioning="button"]) {
  aspect-ratio: 56 / 142;
}
`,l=class extends n{get equipmentIcon(){return e`<obi-hydraulic-separator
      usecsscolor
    ></obi-hydraulic-separator>`}get equipmentName(){return`Hydraulic separator`}get frame(){return t.pressurized}get splitMode(){return s.horizontal}static{this.styles=[n.styles,i(c)]}};l=a([r(`obc-hydraulic-separator`)],l);export{l as ObcHydraulicSeparator};