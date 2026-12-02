import{$r as e,$t as t,Bn as n,Hn as r,Jr as i,Lr as a,Qt as o,Tr as s,Un as c,Vn as l,Wn as u,Xr as d,Yr as f,Zr as p,a as m,ai as ee,an as h,c as g,cn as _,d as v,en as y,f as b,i as x,ii as S,in as C,l as w,ln as T,ni as E,nn as D,o as O,on as k,p as A,qr as j,r as M,ri as N,rn as P,s as F,sn as I,ti as L,tn as R,u as z,un as B,zr as V}from"./index-CmsU_36H.js";import"./icon-drop-down-google-BrBN2Qo1.js";import{t as H}from"./context-menu-input-IiuL_Gpm.js";var U=L`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: inline-flex;
  position: relative;
}

obc-readout-block {
  --obc-readout-block-value-color: var(
    --obc-readout-value-color,
    var(--element-neutral-color)
  );
  --obc-readout-block-value-enhanced-color: var(
    --obc-readout-value-enhanced-color,
    var(--element-neutral-enhanced-color)
  );
  --obc-readout-block-setpoint-color: var(
    --obc-readout-setpoint-color,
    var(--element-neutral-color)
  );
  --obc-readout-block-setpoint-enhanced-color: var(
    --obc-readout-setpoint-enhanced-color,
    var(--instrument-enhanced-secondary-color)
  );
  --obc-readout-block-setpoint-touching-outline-color: var(
    --obc-readout-setpoint-touching-outline-color,
    var(--element-neutral-enhanced-color)
  );
  --obc-readout-block-setpoint-touching-color: var(
    --obc-readout-setpoint-touching-color,
    var(--base-blue-100)
  );
  --obc-readout-block-advice-color: var(
    --obc-readout-advice-color,
    var(--element-neutral-color)
  );
  --obc-readout-block-hinted-color: var(
    --obc-readout-hinted-color,
    var(--element-disabled-color)
  );
}

::slotted([slot="value-icon"]),
  ::slotted([slot="setpoint-icon"]),
  ::slotted([slot="advice-icon"]) {
    display: block;
    inline-size: 100%;
    block-size: 100%;
  }

/* ---------- Root ----------
 * The root is an inline flex column (vertical) or row (horizontal). Private
 * \`--_readout-*\` variables are resolved per layout × size tier below; every
 * layout rule reads only the private variables. A readout is as tall as its
 * rows: the design's container-min-height tokens are not applied (#1252). */
.readout {
  display: inline-flex;
  position: relative;
  padding-inline: var(--_readout-pad-h);
  padding-block: var(--_readout-pad-v);
  border-radius: var(--global-border-radius-border-radius-base);
}

.readout.direction-vertical {
  flex-direction: column;
  align-items: flex-end;
}

.readout.direction-horizontal {
  flex-direction: row;
  align-items: flex-end;
}

/* Flip-flop: animate the value↔setpoint cap-height swap by forwarding
   obc-textbox's opt-in size-transition var. 300ms matches the instrument
   setpoint marker (svghelpers/setpoint.ts). Override via
   \`--obc-readout-flip-flop-duration\`. */
.readout.flip-flop {
  --obc-textbox-size-transition: var(--obc-readout-flip-flop-duration, 300ms);
}

/* ---------- Alignment (vertical stacks) ----------
 * \`vertical\` (default) is a right-aligned column; \`left\` and \`center\`
 * re-align every row. */
.readout.direction-vertical.alignment-left {
  align-items: flex-start;
}

.readout.direction-vertical.alignment-center {
  align-items: center;
}

.readout.direction-vertical.alignment-left
  :is(.value-cluster, .advice-row, .setpoint-row, .value-row) {
  align-items: flex-start;
  justify-content: flex-start;
}

.readout.direction-vertical.alignment-center
  :is(.value-cluster, .advice-row, .setpoint-row, .value-row) {
  align-items: center;
  justify-content: center;
}

/* ---------- Value cluster (advice / setpoint / value rows) ---------- */
.value-cluster {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--_readout-value-gap);
  padding-block: var(--_readout-value-pad-v);
}

.advice-row,
.setpoint-row,
.value-row {
  display: inline-flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding-inline: var(--_readout-trim);
}

/* Dynamic setpoint interactions (flip-flop and pop-up — \`.setpoint-dynamic\`)
   swap the value/setpoint cap heights (flip-flop / touch) or fade the setpoint
   out (pop-up); pin both rows to the primary tier height so the readout's
   total height stays constant throughout. (Pop-up additionally keeps its
   space via the block's visibility-hidden hide phase.) */
.readout.direction-vertical.setpoint-dynamic :is(.setpoint-row, .value-row) {
  min-block-size: var(--_readout-primary-height);
}

/* Width reservation (vertical only): each dynamic setpoint row grid-stacks an
   invisible primary-size duplicate of its own content behind the visible
   block, so both rows permanently hold their emphasised width and the widest
   row — the readout's total width — stays constant through the flip-flop
   swap, the touch swap and the pop-up fade-out (nothing around the pair
   shifts). The horizontal direction needs no reservation: there the pair
   shares one row and its summed width is constant by construction. */
.readout.direction-vertical.setpoint-dynamic :is(.setpoint-row, .value-row) {
  display: inline-grid;
  align-items: end;
  justify-items: end;
}

.readout.direction-vertical.setpoint-dynamic
  :is(.setpoint-row, .value-row)
  > * {
  grid-area: 1 / 1;
}

.readout.direction-vertical.alignment-left.setpoint-dynamic
  :is(.setpoint-row, .value-row) {
  justify-items: start;
}

.readout.direction-vertical.alignment-center.setpoint-dynamic
  :is(.setpoint-row, .value-row) {
  justify-items: center;
}

.setpoint-width-reserve {
  visibility: hidden;
  display: inline-flex;
  align-items: flex-end;
}

/* ---------- Horizontal inline row ---------- */
.inline-row {
  display: inline-flex;
  align-items: flex-end;
  gap: var(--_readout-value-gap);
  min-block-size: var(--_readout-primary-height);
  padding-block: var(--_readout-value-pad-v);
}

.inline-row .advice-row,
.inline-row .setpoint-row,
.inline-row .value-row {
  align-items: flex-end;
}

/* ---------- Value reading (value + degree) ----------
 * Groups the value block and its degree column so the value alert frame and
 * the value data-quality chip can wrap both. Layout-neutral: it adds no gap. */
.value-reading {
  position: relative;
  display: inline-flex;
  align-items: flex-end;
}

/* ---------- Value data quality (low-integrity / invalid) ----------
 * Same look as the block/source chip (1px outline, check radius). Uses
 * \`outline\` (not \`border\`) so it never shifts the value's width. */
.value-reading.data-low-integrity,
.value-reading.data-invalid {
  outline: 1px solid;
  border-radius: var(--global-border-radius-border-radius-check);
}

.value-reading.data-low-integrity {
  background: var(--alert-low-integrity-background-color);
  outline-color: var(--alert-low-integrity-border-color);
}

.value-reading.data-invalid {
  background: var(--alert-invalid-background-color);
  outline-color: var(--alert-invalid-border-color);
}

/* ---------- Value alert overlay ----------
 * Reserves no space, so toggling the frame never shifts content. The box shares
 * the reading's top and bottom edges, as the design pins the frame to the
 * readout block (Figma 46282:102156); the inline padding keeps the stroke off
 * the digits. */
.value-alert-overlay {
  --_readout-value-frame-padding-horizontal: 4px;
  position: absolute;
  inset-inline: calc(-1 * var(--_readout-value-frame-padding-horizontal));
  inset-block: 0;
  pointer-events: none;
}

/* ---------- Meta zone (label + unit) ----------
 * \`.meta\` is a row hosting the optional leading icon and \`.meta-labels\`; the
 * inline/stacked arrangement applies to \`.meta-labels\` (the label/unit pair). */
.meta {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: var(--instrument-components-readout-general-regular-icon-gap);
  padding-inline: var(--_readout-trim);
}

.meta .leading-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  color: var(--element-neutral-color);
}
.meta .leading-icon ::slotted(*) {
  display: block;
  inline-size: 100%;
  block-size: 100%;
}
.readout.size-small .meta .leading-icon {
  inline-size: var(--instrument-components-readout-general-regular-icon-size);
  block-size: var(--instrument-components-readout-general-regular-icon-size);
}
.readout.size-medium .meta .leading-icon {
  inline-size: var(--instrument-components-readout-general-medium-icon-size);
  block-size: var(--instrument-components-readout-general-medium-icon-size);
}
.readout.size-large .meta .leading-icon {
  inline-size: var(--instrument-components-readout-general-large-icon-size);
  block-size: var(--instrument-components-readout-general-large-icon-size);
}

.meta-labels {
  display: inline-flex;
}

.meta-inline .meta-labels {
  flex-direction: row;
  /* Bottom-align so an \`s\` label and its \`xs\` unit share a baseline (the
     Figma title block is items-end). */
  align-items: flex-end;
  gap: var(--global-size-spacing-target-padding);
}

.meta-stacked .meta-labels {
  flex-direction: column;
  align-items: flex-end;
}

.readout.direction-vertical.alignment-left .meta-stacked .meta-labels {
  align-items: flex-start;
}

.readout.direction-vertical.alignment-center .meta-stacked .meta-labels {
  align-items: center;
}

/* Horizontal: the label/unit column sits beside the value, top-aligned within
   the row so the label reads first. */
.readout.direction-horizontal .meta.meta-stacked {
  align-self: center;
}
:is(.readout.direction-horizontal .meta.meta-stacked) .meta-labels {
    align-items: flex-start;
  }
.label-only:is(.readout.direction-horizontal .meta.meta-stacked) {
    align-self: flex-start;
  }
.unit-only:is(.readout.direction-horizontal .meta.meta-stacked) {
    align-self: flex-end;
  }

/* Cap alignment beside the value (Figma 6.1 review): the label's cap TOP and
   the unit's cap BOTTOM line up with the value's cap edges. The stack is
   pinned to the value's container height with space-between — every textbox
   carries a fixed 4px pad above/below its cap, exactly like the value box, so
   pinning the boxes to the container edges aligns the caps for any label/unit
   size. Only when both lines exist: a single line keeps its edge alignment
   from the rules above. */
.readout.direction-horizontal
  .meta.meta-stacked:not(.label-only):not(.unit-only)
  .meta-labels {
  block-size: var(--_readout-primary-height);
  justify-content: space-between;
}

.label {
  color: var(--obc-readout-label-color, var(--element-neutral-color));
}

.unit {
  color: var(--obc-readout-unit-color, var(--element-neutral-color));
}

.source {
  color: var(--obc-readout-source-color, var(--element-neutral-color));
}

/* ---------- Source data quality ----------
 * Independent of (and nests inside) the readout-level data-quality frame. Uses
 * \`outline\` (not \`border\`) so the chip never shifts the source's width. The
 * same chip applies to the interactive source button (picker / flyout). */
.source.data-low-integrity,
.source.data-invalid,
.source-button.data-low-integrity,
.source-button.data-invalid {
  outline: 1px solid;
  border-radius: var(--global-border-radius-border-radius-check);
}

.source.data-low-integrity,
.source-button.data-low-integrity {
  background: var(--alert-low-integrity-background-color);
  outline-color: var(--alert-low-integrity-border-color);
}

.source.data-invalid,
.source-button.data-invalid {
  background: var(--alert-invalid-background-color);
  outline-color: var(--alert-invalid-border-color);
}

/* ---------- Source state chip & deviation (Figma 6.1 Readout-block-source)
 * \`enhanced\` renders the amplified chip, \`caution\`/\`warning\` the alert chip.
 * Like the data-quality chip these use \`outline\`, so toggling a state never
 * shifts the layout. TODO(designer): Figma pads the chip 4px; a padding here
 * would shift the layout on live state changes, so the chip hugs the text
 * like the data-quality chip does. */
.source-block {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
}
.source-block.source-state-enhanced,
.source-block.source-state-caution,
.source-block.source-state-warning {
  outline: 1px solid;
  border-radius: var(--global-border-radius-border-radius-check);
}
.source-block.source-state-enhanced {
  background: var(--amplified-enabled-background-color);
  outline-color: var(--amplified-enabled-border-color);
}
.source-block.source-state-enhanced .source,
.source-block.source-state-enhanced .source-deviation {
  color: var(--on-amplified-active-color);
}
.source-block.source-state-caution {
  background: var(--alert-caution-color);
  outline-color: var(--alert-caution-outline-color);
}
.source-block.source-state-caution .source,
.source-block.source-state-caution .source-deviation {
  color: var(--on-caution-active-color);
}
.source-block.source-state-warning {
  background: var(--alert-warning-color);
  outline-color: var(--alert-warning-outline-color);
}
.source-block.source-state-warning .source,
.source-block.source-state-warning .source-deviation {
  color: var(--on-warning-active-color);
}

.source-deviation {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  color: var(--element-inactive-color);
}
.source-deviation obi-delta {
  display: block;
  inline-size: 12px;
  block-size: 12px;
}

/* ---------- Source row & auto divider ---------- */
.source-row {
  display: inline-flex;
  align-items: center;
  padding-inline: var(--_readout-trim);
}

.divider {
  flex: none;
  background-color: var(--border-divider-color);
}

/* Only the horizontal direction draws a source divider (Figma 6.1: vertical
   readouts have no rule above the source). */
.divider.divider-vertical {
  inline-size: 1px;
  align-self: stretch;
  margin-inline: var(--_readout-divider-pad);
}

/* The interactive source variants (picker / flyout) render as a flat button. */
.source-button {
  --obc-button-padding-block: 0;
}

.source-picker-content {
  position: absolute;
  inset-block-start: 100%;
  inset-inline-end: 0;
  z-index: 2;
}

/* ---------- Degree column & spacer ----------
 * A cap-height \`°\` column after the value whose width scales with the value
 * size; \`hasDegreeSpacer\` reserves the same width invisibly so non-degree
 * readouts stay column-aligned with degree readouts. */
.degree-column {
  flex: none;
  display: inline-flex;
  align-items: flex-end;
  justify-content: center;
  inline-size: var(--_readout-degree-width, 0);
  overflow: clip;
  color: var(--obc-readout-value-color, var(--element-neutral-color));
}

.degree-column.tone-enhanced {
  color: var(
    --obc-readout-value-enhanced-color,
    var(--element-neutral-enhanced-color)
  );
}

.degree-column.degree-xs {
  --_readout-degree-width: var(
    --global-typography-instrument-value-small-degree-unit-width
  );
}

.degree-column.degree-s {
  --_readout-degree-width: var(
    --global-typography-instrument-value-regular-degree-unit-width
  );
}

.degree-column.degree-m {
  --_readout-degree-width: var(
    --global-typography-instrument-value-medium-degree-unit-width
  );
}

.degree-column.degree-l,
.degree-column.degree-xl {
  --_readout-degree-width: var(
    --global-typography-instrument-value-large-degree-unit-width
  );
}

.degree-spacer {
  flex: none;
  align-self: stretch;
  inline-size: var(--_readout-degree-spacer-width, 0);
}

.size-small .degree-spacer {
  --_readout-degree-spacer-width: var(
    --instrument-components-readout-general-regular-degree-compensation-padding
  );
}

.size-medium .degree-spacer {
  --_readout-degree-spacer-width: var(
    --instrument-components-readout-general-medium-degree-compensation-padding
  );
}

.size-large .degree-spacer {
  --_readout-degree-spacer-width: var(
    --instrument-components-readout-general-large-degree-compensation-padding
  );
}

/* ---------- Data quality (whole readout) ----------
 * Orthogonal to the alert frame — both can apply at once. \`outline\` (not
 * \`border\`) so the frame does not inset the content by 1px. */
.readout.data-low-integrity,
.readout.data-invalid {
  outline: 1px solid var(--_readout-data-border);
  background: var(--_readout-data-background);
  border-radius: var(--global-border-radius-border-radius-check);
}

.readout.data-low-integrity {
  --_readout-data-background: var(--alert-low-integrity-background-color);
  --_readout-data-border: var(--alert-low-integrity-border-color);
}

.readout.data-invalid {
  --_readout-data-background: var(--alert-invalid-background-color);
  --_readout-data-border: var(--alert-invalid-border-color);
}

/* ---------- Layout × size design tokens ----------
 * Public small/medium/large map to the design-token regular/medium/enhanced
 * tiers (the token set names the large tier "enhanced"). Three layout
 * families: group-vertical (direction-vertical + stacking-inline), stack
 * (direction-vertical + stacking-stacked) and group-horizontal
 * (direction-horizontal — stacking is ignored there). */

/* Typography container heights shared by the flip-flop row reservation. */
.readout.size-small {
  --_readout-primary-height: var(
    --global-typography-instrument-value-regular-container-height
  );
}

.readout.size-medium {
  --_readout-primary-height: var(
    --global-typography-instrument-value-medium-container-height
  );
}

.readout.size-large {
  --_readout-primary-height: var(
    --global-typography-instrument-value-large-container-height
  );
}

/* Group vertical */
.readout.direction-vertical.stacking-inline.size-small {
  --_readout-pad-h: var(
    --instrument-components-readout-group-vertical-regular-container-padding-horizontal
  );
  --_readout-pad-v: var(
    --instrument-components-readout-group-vertical-regular-container-padding-vertical
  );
  --_readout-trim: var(
    --instrument-components-readout-group-vertical-regular-horizontal-trim-padding
  );
  --_readout-value-gap: var(
    --instrument-components-readout-group-vertical-regular-vertical-value-container-gap
  );
  --_readout-value-pad-v: var(
    --instrument-components-readout-group-vertical-regular-value-container-padding-vertical
  );
}

.readout.direction-vertical.stacking-inline.size-medium {
  --_readout-pad-h: var(
    --instrument-components-readout-group-vertical-medium-container-padding-horizontal
  );
  --_readout-pad-v: var(
    --instrument-components-readout-group-vertical-medium-container-padding-vertical
  );
  --_readout-trim: var(
    --instrument-components-readout-group-vertical-medium-horizontal-trim-padding
  );
  --_readout-value-gap: var(
    --instrument-components-readout-group-vertical-medium-vertical-value-container-gap
  );
  --_readout-value-pad-v: var(
    --instrument-components-readout-group-vertical-medium-value-container-padding-vertical
  );
}

.readout.direction-vertical.stacking-inline.size-large {
  --_readout-pad-h: var(
    --instrument-components-readout-group-vertical-enhanced-container-padding-horizontal
  );
  --_readout-pad-v: var(
    --instrument-components-readout-group-vertical-enhanced-container-padding-vertical
  );
  --_readout-trim: var(
    --instrument-components-readout-group-vertical-enhanced-horizontal-trim-padding
  );
  --_readout-value-gap: var(
    --instrument-components-readout-group-vertical-enhanced-vertical-value-container-gap
  );
  --_readout-value-pad-v: var(
    --instrument-components-readout-group-vertical-enhanced-vertical-value-container-padding-vertical
  );
}

/* Stack (vertical, stacked meta) */
.readout.direction-vertical.stacking-stacked.size-small {
  --_readout-pad-h: var(
    --instrument-components-readout-stack-regular-container-padding-horizontal
  );
  --_readout-pad-v: var(
    --instrument-components-readout-stack-regular-container-padding-vertical
  );
  --_readout-trim: var(
    --instrument-components-readout-stack-regular-horizontal-trim-padding
  );
  --_readout-value-gap: var(
    --instrument-components-readout-stack-regular-vertical-value-container-gap
  );
  --_readout-value-pad-v: var(
    --instrument-components-readout-stack-regular-value-container-padding-vertical
  );
}

.readout.direction-vertical.stacking-stacked.size-medium {
  --_readout-pad-h: var(
    --instrument-components-readout-stack-medium-container-padding-horizontal
  );
  --_readout-pad-v: var(
    --instrument-components-readout-stack-medium-container-padding-vertical
  );
  --_readout-trim: var(
    --instrument-components-readout-stack-medium-horizontal-trim-padding
  );
  --_readout-value-gap: var(
    --instrument-components-readout-stack-medium-vertical-value-container-gap
  );
  --_readout-value-pad-v: var(
    --instrument-components-readout-stack-medium-value-container-padding-vertical
  );
}

.readout.direction-vertical.stacking-stacked.size-large {
  --_readout-pad-h: var(
    --instrument-components-readout-stack-enhanced-container-padding-horizontal
  );
  --_readout-pad-v: var(
    --instrument-components-readout-stack-enhanced-container-padding-vertical
  );
  --_readout-trim: var(
    --instrument-components-readout-stack-enhanced-horizontal-trim-padding
  );
  --_readout-value-gap: var(
    --instrument-components-readout-stack-enhanced-vertical-value-container-gap
  );
  --_readout-value-pad-v: var(
    --instrument-components-readout-stack-enhanced-vertical-value-container-padding-vertical
  );
}

/* Group horizontal */
.readout.direction-horizontal.size-small {
  --_readout-pad-h: var(
    --instrument-components-readout-group-horizontal-regular-container-padding-horizontal
  );
  --_readout-pad-v: var(
    --instrument-components-readout-group-horizontal-regular-container-padding-vertical
  );
  --_readout-trim: var(
    --instrument-components-readout-group-horizontal-regular-horizontal-trim-padding
  );
  /* TODO(designer): verify this gap */
  --_readout-value-gap: 0;
  --_readout-value-pad-v: var(
    --instrument-components-readout-group-horizontal-regular-value-container-padding-vertical
  );
  --_readout-divider-pad: var(
    --instrument-components-readout-group-horizontal-regular-divider-padding
  );
}

.readout.direction-horizontal.size-medium {
  --_readout-pad-h: var(
    --instrument-components-readout-group-horizontal-medium-container-padding-horizontal
  );
  --_readout-pad-v: var(
    --instrument-components-readout-group-horizontal-medium-container-padding-vertical
  );
  --_readout-trim: var(
    --instrument-components-readout-group-horizontal-medium-horizontal-trim-padding
  );
  /* TODO(designer): verify this gap */
  --_readout-value-gap: 0;
  --_readout-value-pad-v: var(
    --instrument-components-readout-group-horizontal-medium-value-container-padding-vertical
  );
  --_readout-divider-pad: var(
    --instrument-components-readout-group-horizontal-medium-divider-padding
  );
}

.readout.direction-horizontal.size-large {
  --_readout-pad-h: var(
    --instrument-components-readout-group-horizontal-enhanced-container-padding-horizontal
  );
  --_readout-pad-v: var(
    --instrument-components-readout-group-horizontal-enhanced-container-padding-vertical
  );
  --_readout-trim: var(
    --instrument-components-readout-group-horizontal-enhanced-horizontal-trim-padding
  );
  /* TODO(designer): verify this gap */
  --_readout-value-gap: 4px;
  --_readout-value-pad-v: var(
    --instrument-components-readout-group-horizontal-enhanced-value-container-padding
  );
  --_readout-divider-pad: var(
    --instrument-components-readout-group-horizontal-enhanced-divider-padding
  );
}

/* ---------- Debug overlay ----------
 * \`showDebugOverlay\` outlines each readout building block (red), the degree
 * columns (blue) and the degree spacer (green) so reserver widths / alignment
 * are visible. A development aid; off by default. */
:host([showDebugOverlay]) obc-readout-block::part(block) {
  outline: 1px solid rgba(220, 0, 0, 0.7);
  outline-offset: -1px;
}

:host([showDebugOverlay]) obc-readout-block::part(degree),
:host([showDebugOverlay]) .degree-column {
  outline: 1px solid rgba(0, 0, 220, 0.7);
  outline-offset: -1px;
}

:host([showDebugOverlay]) .degree-spacer {
  outline: 1px solid rgba(0, 160, 0, 0.8);
  outline-offset: -1px;
}
`,W=ee({ObcReadout:()=>$,ObcTextboxFontWeight:()=>T,ReadoutAdviceCategory:()=>o,ReadoutAlignment:()=>Z,ReadoutDataQuality:()=>q,ReadoutDirection:()=>Y,ReadoutPriority:()=>K,ReadoutSetpointInteraction:()=>J,ReadoutSize:()=>G,ReadoutSourceInteraction:()=>Q,ReadoutSourceState:()=>x,ReadoutStacking:()=>X,ReadoutValueType:()=>P}),G=R,K=n,q=t,J=M,Y=function(e){return e.vertical=`vertical`,e.horizontal=`horizontal`,e}({}),X=function(e){return e.inline=`inline`,e.stacked=`stacked`,e}({}),Z=function(e){return e.vertical=`vertical`,e.left=`left`,e.center=`center`,e}({}),Q=function(e){return e.none=`none`,e.picker=`picker`,e.flyout=`flyout`,e}({}),$=class extends d{constructor(...e){super(...e),this.hasValue=!0,this.value=null,this.valueType=P.number,this.off=!1,this.offText=`OFF`,this.hasSetpoint=!1,this.hasAdvice=!1,this.hasDegree=!1,this.hasDegreeSpacer=!1,this.hasLeadingIcon=!1,this.fractionDigits=0,this.maxDigits=0,this.alert=!1,this.showDebugOverlay=!1,this.deferredSetpointHidePhase=y.none,this.hasCompletedFirstUpdate=!1,this.hasWarnedHorizontalSize=!1,this.sourcePickerContentVisible=!1,this.sourcePickerOptions=[],this.onWindowPointerDown=e=>{this.sourcePickerContentVisible&&(e.composedPath().includes(this)||(this.sourcePickerContentVisible=!1))},this.syncSourcePickerOptions=()=>{this.sourcePickerOptions=this.getSourcePickerNavigationItems().map((e,t)=>{let{itemLabel:n,itemValue:r}=this.getSourcePickerItemInfo(e,t);return{value:r,label:n,icon:this.createSourcePickerOptionIcon(e)}})}}get resolvedSize(){return this.isHorizontal?G.large:this.size??G.small}get resolvedPriority(){return this.priority??K.regular}get resolvedDirection(){return this.direction??`vertical`}get resolvedStacking(){return this.stacking??`inline`}get resolvedAlignment(){return this.alignment??`vertical`}get isHorizontal(){return this.resolvedDirection===`horizontal`}get resolvedFractionDigits(){return this.fractionDigits??0}get resolvedMaxDigits(){return I(this.maxDigits)}get digitCountsMissing(){return k(this.fractionDigits)||k(this.maxDigits)}get hasSrc(){return this.src!==void 0&&this.src.trim()!==``}get resolvedSourceInteraction(){return this.srcOptions?.interaction??`none`}get isAtSetpoint(){return!this.hasSetpoint||this.digitCountsMissing?!1:m(_(this.value,this.valueType)??null,this.setpoint,this.numericFormatOptions(this.resolvedMaxDigits))}get resolvedSetpointInteraction(){return this.setpointOptions?.interaction??J.alwaysVisible}get isFlipFlop(){return this.resolvedSetpointInteraction===J.flipFlop}get isEqualSize(){return this.resolvedSetpointInteraction===J.equalSize}get isPopUp(){return this.resolvedSetpointInteraction===J.popUp}get setpointTouching(){return this.setpointOptions?.touching??!1}get hasDynamicSetpoint(){return this.hasSetpoint&&(this.isFlipFlop||this.isPopUp)}get isSetpointEmphasized(){return this.hasSetpoint?this.setpointTouching?!0:this.isFlipFlop&&!this.isAtSetpoint:!1}get rowEnhanced(){return this.resolvedPriority===K.enhanced}get primarySize(){return g(this.resolvedSize)}get secondarySize(){return w(this.resolvedSize)}get valueSize(){return b({primary:this.primarySize,secondary:this.secondarySize,setpointEmphasized:this.isSetpointEmphasized,equalSize:this.isEqualSize})}get setpointSize(){return z({primary:this.primarySize,secondary:this.secondarySize,emphasized:this.isSetpointEmphasized,equalSize:this.isEqualSize})}get valueWeight(){return this.valueOptions?.weight??T.regular}get labelSize(){return this.labelOptions?.size??(this.resolvedSize===G.large?B.s:B.xs)}get labelWeight(){return this.rowEnhanced?T.semibold:T.regular}get setpointWeight(){return v(this.isSetpointEmphasized)}numericFormatOptions(e){return F(e,this.resolvedFractionDigits)}dataQualityClasses(e){return O(e)}renderForwardedIcon(t){return t===D.setpoint?e`<slot name="setpoint-icon" slot="icon"></slot>`:t===D.advice?e`<slot name="advice-icon" slot="icon"></slot>`:e`<slot name="value-icon" slot="icon"></slot>`}renderBlock(t){return e`
      <obc-readout-block
        exportparts="block, block-content, block-text, block-icon, degree"
        .variant=${t.variant}
        .value=${t.value??null}
        .valueType=${t.valueType??P.number}
        .size=${this.resolvedSize}
        .valueSize=${t.valueSize}
        .enhanced=${t.enhanced}
        .weight=${t.weight}
        .hasDegree=${t.hasDegree??!1}
        .hasIcon=${t.hasIcon??!1}
        .fractionDigits=${this.fractionDigits}
        .maxDigits=${this.maxDigits}
        .hintedZeros=${t.hintedZeros}
        .hasSignSpacer=${t.hasSignSpacer??!1}
        .spaceReserver=${t.spaceReserver}
        .off=${t.off??!1}
        .offText=${this.offText}
        .touching=${t.touching??!1}
        .hidePhase=${t.hidePhase??y.none}
        .dataQuality=${t.dataQuality}
        .alert=${t.alert??!1}
        .category=${t.category??o.regular}
        .active=${t.active??!1}
      >
        ${t.ghost?p:this.renderForwardedIcon(t.variant)}
      </obc-readout-block>
    `}renderDegreeGlyph(t){return e`
      <span
        class=${s({"degree-column":!0,[`degree-${t}`]:!0,"tone-enhanced":this.rowEnhanced})}
        part="degree"
      >
        <obc-textbox class="degree-glyph" .size=${t} alignment="center"
          >°</obc-textbox
        >
      </span>
    `}renderDegreeColumn(t=this.valueSize){return(this.hasDegree??!1)&&!this.off?this.renderDegreeGlyph(t):this.hasDegreeSpacer??!1?e`<span
        class="degree-spacer"
        part="degree-spacer"
        aria-hidden="true"
      ></span>`:p}renderTextbox(t,n,r,i){let a=t===`label`?this.labelWeight:T.regular,o=t===`label`?this.labelSize:B.xs,c=e`
      <obc-textbox
        class=${s({[t]:!0,...this.dataQualityClasses(i?.dataQuality)})}
        part=${t}
        .size=${o}
        .fontWeight=${a}
        alignment="left"
      >
        ${n}
        ${r?e`<span slot="length">${r}</span>`:p}
      </obc-textbox>
    `;return u(i?.alert??!1,c)}get setpointHidePhase(){let e=this.isPopUp&&this.isAtSetpoint&&!this.setpointTouching;return A(e,this.deferredSetpointHidePhase)}renderAdviceBlock(){return this.renderBlock({variant:D.advice,value:this.advice,valueSize:this.secondarySize,enhanced:!1,weight:T.regular,hintedZeros:this.adviceOptions?.hintedZeros??!1,hasSignSpacer:this.adviceOptions?.hasSignSpacer??!1,spaceReserver:this.adviceOptions?.spaceReserver,dataQuality:this.adviceOptions?.dataQuality,alert:this.adviceOptions?.alert,category:this.adviceOptions?.category,active:this.adviceOptions?.active})}renderSetpointBlock(){return this.renderBlock({variant:D.setpoint,value:this.setpoint,valueSize:this.setpointSize,enhanced:this.rowEnhanced,weight:this.setpointWeight,hintedZeros:this.setpointOptions?.hintedZeros??!1,hasSignSpacer:this.setpointOptions?.hasSignSpacer??!1,spaceReserver:this.setpointOptions?.spaceReserver,touching:this.setpointTouching,hidePhase:this.setpointHidePhase,dataQuality:this.setpointOptions?.dataQuality,alert:this.setpointOptions?.alert})}renderValueReading(){return e`
      <div
        class=${s({"value-reading":!0,...this.dataQualityClasses(this.valueOptions?.dataQuality)})}
        part="value-reading"
      >
        ${this.renderBlock({variant:D.value,value:this.value,valueType:this.valueType,valueSize:this.valueSize,enhanced:this.rowEnhanced,weight:this.valueWeight,hintedZeros:this.valueOptions?.hintedZeros??!1,hasSignSpacer:this.valueOptions?.hasSignSpacer??!1,spaceReserver:this.valueOptions?.spaceReserver,off:this.off,hasIcon:this.valueOptions?.hasIcon??!1})}
        ${this.renderDegreeColumn()} ${this.renderValueAlertOverlay()}
      </div>
    `}renderValueAlertOverlay(){let t=this.valueOptions?.alert;if(typeof t!=`object`||!t)return p;let n=t.thickness??r.Small;return e`
      <div class="value-alert-overlay" aria-hidden="true">
        <obc-alert-frame
          part="value-alert-frame"
          .type=${t.type??c.Regular}
          .thickness=${n}
          .status=${t.status??a.Alarm}
          .mode=${t.mode??l.ackedActive}
          .flashingSpeed=${t.flashingSpeed??V.Default}
          .showIcon=${t.showIcon??!1}
          .showAlertCategoryIcon=${t.showAlertCategoryIcon??!0}
          .wrapContent=${!1}
          .fullWidth=${!1}
        ></obc-alert-frame>
      </div>
    `}renderMetaZone(){if(!this.label&&!this.unit)return p;let t=this.isHorizontal||this.resolvedStacking===`stacked`;return e`
      <div
        class=${s({meta:!0,"meta-inline":!t,"meta-stacked":t,"label-only":!!this.label&&!this.unit,"unit-only":!!this.unit&&!this.label})}
        part="meta-wrapper"
      >
        ${this.hasLeadingIcon?e`<span class="leading-icon" aria-hidden="true"
                ><slot name="leading-icon"></slot
              ></span>`:p}
        <div class="meta-labels" part="meta-labels">
          ${this.label?this.renderTextbox(`label`,this.label,this.labelOptions?.spaceReserver):p}
          ${this.unit?this.renderTextbox(`unit`,this.unit,this.unitOptions?.spaceReserver):p}
        </div>
      </div>
    `}renderSourceContent(){let t=this.resolvedSourceInteraction,n=this.src??``,r=s({"source-button":!0,...this.dataQualityClasses(this.srcOptions?.dataQuality)});if(t===`picker`){let t=e`
        <obc-button
          class=${r}
          variant="flat"
          .fullWidth=${!1}
          showTrailingIcon
          @click=${()=>{this.sourcePickerContentVisible=!this.sourcePickerContentVisible}}
        >
          <obi-drop-down-google slot="trailing-icon"></obi-drop-down-google>
          ${n}
        </obc-button>
      `;return u(this.srcOptions?.alert??!1,t)}if(t===`flyout`){let t=e`
        <obc-button
          class=${r}
          variant="flat"
          .fullWidth=${!1}
          showTrailingIcon
          @click=${()=>{this.dispatchEvent(new CustomEvent(`source-flyout-click`,{bubbles:!0,composed:!0,detail:{src:n}}))}}
        >
          <obi-chevron-right-google
            slot="trailing-icon"
          ></obi-chevron-right-google>
          ${n}
        </obc-button>
      `;return u(this.srcOptions?.alert??!1,t)}return this.renderSourceBlock(n)}renderSourceBlock(t){let n=this.srcOptions?.state??x.regular,r=this.srcOptions?.deviation,i=r!==void 0&&Number.isFinite(r),a=this.renderTextbox(`source`,t,this.srcOptions?.spaceReserver,this.srcOptions);return n===x.regular&&!i?a:e`
      <div
        class=${s({"source-block":!0,[`source-state-${n}`]:n!==x.regular})}
        part="source-block"
      >
        ${a}
        ${i?e`<span class="source-deviation">
                <obi-delta aria-hidden="true"></obi-delta>
                <obc-textbox
                  class="source-deviation-value"
                  .size=${B.xs}
                  .tabularNums=${!0}
                  alignment="left"
                  >${r}</obc-textbox
                >
              </span>`:p}
      </div>
    `}renderSource(){return this.hasSrc?e`
      ${this.isHorizontal?e`<div
              class="divider divider-vertical"
              part="divider"
              aria-hidden="true"
            ></div>`:p}
      <div class="source-row" part="source-wrapper">
        ${this.renderSourceContent()}
      </div>
    `:p}getSourcePickerNavigationItems(){return(this.sourcePickerSlot?.assignedElements({flatten:!0})??[]).flatMap(e=>e instanceof HTMLElement?e.localName===`obc-navigation-item`?[e]:Array.from(e.querySelectorAll(`obc-navigation-item`)):[])}createSourcePickerOptionIcon(t){let n=t.querySelector(`[slot="icon"]`);if(n instanceof HTMLElement)return e`${n.cloneNode(!0)}`}getSourcePickerItemInfo(e,t){let n=e,r=n.label||e.getAttribute(`label`)||``;return{itemLabel:r,itemValue:e.getAttribute(`data-value`)||n.value||e.getAttribute(`value`)||r||`source-option-${t}`}}findSourcePickerOptionElement(e){let t=this.getSourcePickerNavigationItems();for(let[n,r]of t.entries()){let{itemValue:t}=this.getSourcePickerItemInfo(r,n);if(t===e)return r}}handleSourcePickerItemClick(e){this.dispatchEvent(new CustomEvent(`source-change`,{bubbles:!0,composed:!0,detail:{value:e.detail.value,label:e.detail.option?.label}})),this.findSourcePickerOptionElement(e.detail.value)?.click(),this.sourcePickerContentVisible=!1}get selectedSourceValues(){return this.src?[this.sourcePickerOptions.find(e=>e.value===this.src||e.label===this.src)?.value??this.src]:[]}renderSourcePickerContent(){return this.resolvedSourceInteraction!==`picker`||!this.sourcePickerContentVisible?p:e`
      <obc-context-menu-input
        .type=${H.Regular}
        .options=${this.sourcePickerOptions}
        .selectedValues=${this.selectedSourceValues}
        class="source-picker-content"
        @item-click=${this.handleSourcePickerItemClick}
        @close=${()=>{this.sourcePickerContentVisible=!1}}
      ></obc-context-menu-input>
    `}renderSourcePickerSlot(){return e`
      <slot
        name="src-picker-content"
        hidden
        @slotchange=${this.syncSourcePickerOptions}
      ></slot>
    `}renderSetpointWidthReserve(t){if(!this.hasDynamicSetpoint||this.isHorizontal)return p;let n=t===`setpoint`?this.renderBlock({variant:D.setpoint,value:this.setpoint,valueSize:this.primarySize,enhanced:!1,weight:T.semibold,hintedZeros:this.setpointOptions?.hintedZeros??!1,hasSignSpacer:this.setpointOptions?.hasSignSpacer??!1,spaceReserver:this.setpointOptions?.spaceReserver,alert:this.setpointOptions?.alert,ghost:!0}):e`${this.renderBlock({variant:D.value,value:this.value,valueType:this.valueType,valueSize:this.primarySize,enhanced:!1,weight:this.valueWeight,hintedZeros:this.valueOptions?.hintedZeros??!1,hasSignSpacer:this.valueOptions?.hasSignSpacer??!1,spaceReserver:this.valueOptions?.spaceReserver,off:this.off,hasIcon:this.valueOptions?.hasIcon??!1,ghost:!0})}${this.renderDegreeColumn(this.primarySize)}`;return e`<div class="setpoint-width-reserve" aria-hidden="true">
      ${n}
    </div>`}renderVerticalLayout(){return e`
      <div class="value-cluster" part="value-cluster">
        ${this.hasAdvice?e`<div class="advice-row" part="advice-wrapper">
                ${this.renderAdviceBlock()}
              </div>`:p}
        ${this.hasSetpoint?e`<div class="setpoint-row" part="setpoint-wrapper">
                ${this.renderSetpointBlock()}
                ${this.renderSetpointWidthReserve(`setpoint`)}
              </div>`:p}
        ${this.hasValue?e`<div class="value-row" part="value-wrapper">
                ${this.renderValueReading()}
                ${this.renderSetpointWidthReserve(`value`)}
              </div>`:p}
      </div>
      ${this.renderMetaZone()} ${this.renderSource()}
    `}renderHorizontalLayout(){return e`
      <div class="inline-row" part="value-cluster">
        ${this.hasAdvice?e`<div class="advice-row" part="advice-wrapper">
                ${this.renderAdviceBlock()}
              </div>`:p}
        ${this.hasSetpoint?e`<div class="setpoint-row" part="setpoint-wrapper">
                ${this.renderSetpointBlock()}
              </div>`:p}
        ${this.hasValue?e`<div class="value-row" part="value-wrapper">
                ${this.renderValueReading()}
              </div>`:p}
        ${this.renderMetaZone()} ${this.renderSource()}
      </div>
    `}willUpdate(e){super.willUpdate(e),h(`obc-readout`,this.value,this.valueType),C(`obc-readout`,this.fractionDigits),this.warnHorizontalSizeIgnored()}warnHorizontalSizeIgnored(){!this.hasWarnedHorizontalSize&&this.isHorizontal&&this.size&&this.size!==G.large&&(this.hasWarnedHorizontalSize=!0,console.warn(`[obc-readout] size="${this.size}" is ignored when direction="horizontal": the horizontal arrangement exists in the large tier only. Remove the size, or use direction="vertical" for the small / medium tiers.`,this))}updated(e){super.updated(e),e.has(`sourcePickerContentVisible`)&&(this.sourcePickerContentVisible?window.addEventListener(`pointerdown`,this.onWindowPointerDown,!0):window.removeEventListener(`pointerdown`,this.onWindowPointerDown,!0));let t=!this.hasCompletedFirstUpdate;if(this.hasCompletedFirstUpdate=!0,!this.isPopUp||this.setpointTouching){this.clearDeferredSetpointHide();return}let n=this.hasSetpoint&&this.isAtSetpoint;t?this.deferredSetpointHidePhase=n?y.hidden:y.none:n?this.deferredSetpointHidePhase===y.none&&(this.deferredSetpointHidePhase=y.hiding,window.clearTimeout(this.deferredSetpointHideTimer),this.deferredSetpointHideTimer=window.setTimeout(()=>{this.deferredSetpointHidePhase=y.hidden,this.deferredSetpointHideTimer=void 0},100)):this.clearDeferredSetpointHide()}clearDeferredSetpointHide(){this.deferredSetpointHidePhase!==y.none&&(this.deferredSetpointHidePhase=y.none),window.clearTimeout(this.deferredSetpointHideTimer),this.deferredSetpointHideTimer=void 0}disconnectedCallback(){window.removeEventListener(`pointerdown`,this.onWindowPointerDown,!0),window.clearTimeout(this.deferredSetpointHideTimer),this.deferredSetpointHideTimer=void 0,this.deferredSetpointHidePhase===y.hiding&&(this.deferredSetpointHidePhase=y.hidden),super.disconnectedCallback()}render(){let t=this.dataQuality,n=s({readout:!0,[`size-${this.resolvedSize}`]:!0,[`direction-${this.resolvedDirection}`]:!0,[`stacking-${this.resolvedStacking}`]:!0,[`alignment-${this.resolvedAlignment}`]:!0,[`priority-${this.resolvedPriority}`]:!0,"data-low-integrity":t===q.lowIntegrity,"data-invalid":t===q.invalid,"flip-flop":this.isFlipFlop,"setpoint-dynamic":this.hasDynamicSetpoint}),r=e`
      <div class=${n} part="root">
        ${this.isHorizontal?this.renderHorizontalLayout():this.renderVerticalLayout()}
        ${this.renderSourcePickerSlot()}
      </div>
      ${this.renderSourcePickerContent()}
    `,i=this.alert===!0?{}:this.alert;return u(i,r)}static{this.styles=E(U)}};N([f({type:String})],$.prototype,`label`,void 0),N([f({type:String})],$.prototype,`unit`,void 0),N([f({type:String})],$.prototype,`src`,void 0),N([f({type:Boolean,attribute:!1})],$.prototype,`hasValue`,void 0),N([f({type:String})],$.prototype,`value`,void 0),N([f({type:String})],$.prototype,`valueType`,void 0),N([f({type:Boolean})],$.prototype,`off`,void 0),N([f({type:String})],$.prototype,`offText`,void 0),N([f({type:Boolean})],$.prototype,`hasSetpoint`,void 0),N([f({type:Number})],$.prototype,`setpoint`,void 0),N([f({type:Boolean})],$.prototype,`hasAdvice`,void 0),N([f({type:Number})],$.prototype,`advice`,void 0),N([f({type:String})],$.prototype,`size`,void 0),N([f({type:String})],$.prototype,`priority`,void 0),N([f({type:String})],$.prototype,`direction`,void 0),N([f({type:String})],$.prototype,`stacking`,void 0),N([f({type:String})],$.prototype,`alignment`,void 0),N([f({type:Boolean})],$.prototype,`hasDegree`,void 0),N([f({type:Boolean})],$.prototype,`hasDegreeSpacer`,void 0),N([f({type:Boolean})],$.prototype,`hasLeadingIcon`,void 0),N([f({type:Number})],$.prototype,`fractionDigits`,void 0),N([f({type:Number})],$.prototype,`maxDigits`,void 0),N([f({type:String})],$.prototype,`dataQuality`,void 0),N([f({type:Object})],$.prototype,`alert`,void 0),N([f({type:Object})],$.prototype,`valueOptions`,void 0),N([f({type:Object})],$.prototype,`setpointOptions`,void 0),N([f({type:Object})],$.prototype,`adviceOptions`,void 0),N([f({type:Object})],$.prototype,`labelOptions`,void 0),N([f({type:Object})],$.prototype,`unitOptions`,void 0),N([f({type:Object})],$.prototype,`srcOptions`,void 0),N([f({type:Boolean,reflect:!0})],$.prototype,`showDebugOverlay`,void 0),N([i()],$.prototype,`deferredSetpointHidePhase`,void 0),N([i()],$.prototype,`sourcePickerContentVisible`,void 0),N([i()],$.prototype,`sourcePickerOptions`,void 0),N([j(`slot[name="src-picker-content"]`)],$.prototype,`sourcePickerSlot`,void 0),$=N([S(`obc-readout`)],$);export{W as a,X as i,Y as n,G as r,Z as t};