import{$r as e,Bn as t,Jr as n,Rn as r,Sr as i,Tr as a,Xr as o,Yr as s,Zr as c,ai as l,at as u,er as d,ii as f,it as p,mr as m,ni as h,ot as g,ri as _,ti as v,zn as y}from"./index-BM83JqvP.js";import{n as b}from"./checkbox-dOF8QoF-.js";import"./bar-horizontal-C2FSRfyP.js";import{t as x}from"./table-header-item-BjHg8a7M.js";import{t as S}from"./tag-rbYf4ReT.js";var C=v`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  user-select: none;
}

.grid-container {
  display: grid;
  height: 100%;
  grid-template-columns: repeat(var(--grid-columns, 1), auto);
  align-content: start;
  grid-template-rows: min-content min-content 1fr;
}

.grid-container.has-selection-column {
    grid-template-columns:
      var(
        --selection-column-width,
        var(--menu-navigation-components-table-item-touch-target-size)
      )
      repeat(var(--grid-columns-rest, 1), minmax(0, 1fr));
  }

.grid-container .grid-header {
    grid-row: 1;
    display: grid;
    grid-column: 1/-1;
    grid-template-columns: subgrid;
    padding: 0 var(--menu-navigation-components-table-header-row-margin);
  }

.grid-container .grid-header .selection-header {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    min-width: var(
      --selection-column-width,
      var(--menu-navigation-components-table-item-touch-target-size)
    );
    min-height: var(
      --menu-navigation-components-table-header-item-touch-target-size
    );
  }

.grid-container .grid-header-divider {
    grid-row: 2;
    grid-column: 1/-1;
    margin: 0 8px;
    border-bottom: 1px solid var(--border-divider-color);
  }

.grid-container .grid-column-divider {
    grid-row: 1/-1;
    width: 1px;
    background: var(--border-divider-color);
    height: 100%;
    right: 0;
    margin-left: auto;
    z-index: 1;
    pointer-events: none;
  }

.grid-container {

  --offset: calc(
    (
        var(--obc-scrollbar-touch-target-size) -
          var(--obc-scrollbar-visual-target-size)
      ) /
      2
  );
}

.grid-container ::-webkit-scrollbar {
    width: var(--obc-scrollbar-touch-target-size);
    height: var(--obc-scrollbar-touch-target-size);
  }

.grid-container ::-webkit-scrollbar-track-piece {
    border: var(--offset) solid transparent;
    border-radius: 9999px;
    background-color: var(--indent-enabled-background-color);
    margin-top: calc(-1 * var(--offset));
    margin-bottom: calc(-1 * var(--offset));
    box-sizing: border-box;
    background-clip: content-box;
  }

.grid-container ::-webkit-scrollbar-track-piece:vertical:start {
    border-bottom-width: 0;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

.grid-container ::-webkit-scrollbar-track-piece:vertical:end {
    border-top-width: 0;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }

.grid-container ::-webkit-scrollbar-track-piece:hover {
    outline-color: var(--indent-hover-border-color);
    background-color: var(--indent-hover-background-color);
  }

.grid-container ::-webkit-scrollbar-track-piece:active {
    outline-color: var(--indent-pressed-border-color);
    background-color: var(--indent-pressed-background-color);
  }

.grid-container ::-webkit-scrollbar-thumb {
    border: calc(var(--offset) + 1px) solid transparent;
    outline: 1px solid var(--obc-scrollbar-thumb-border-color);
    outline-offset: calc(-1 * var(--offset) - 1px);
    background-clip: content-box;
    border-radius: 9999px;
    background-color: var(--obc-scrollbar-thumb-background-color);
    min-height: calc(var(--obc-scrollbar-touch-target-size) * 1.5);
  }

.grid-container ::-webkit-scrollbar-thumb:hover {
    outline-color: var(--obc-scrollbar-thumb-hover-border-color);
    background-color: var(--obc-scrollbar-thumb-hover-background-color);
  }

.grid-container ::-webkit-scrollbar-thumb:active {
    outline-color: var(--obc-scrollbar-thumb-active-border-color);
    background-color: var(--obc-scrollbar-thumb-active-background-color);
  }

.grid-container ::-webkit-scrollbar-button:start:decrement,.grid-container ::-webkit-scrollbar-button:end:increment {
    display: var(--obc-scrollbar-button-display);
    height: var(--obc-scrollbar-button-size);
    width: var(--obc-scrollbar-button-size);
    box-sizing: border-box;
    background-clip: content-box;
    background-repeat: no-repeat;
    background-position: center;
    border: var(--obc-scrollbar-button-margin) solid transparent;
    border-radius: var(--obc-scrollbar-button-radius);
    background-clip: padding-box;
    background-color: var(--flat-enabled-background-color);
  }

.grid-container ::-webkit-scrollbar-button:start:decrement:hover,.grid-container ::-webkit-scrollbar-button:end:increment:hover {
    background-color: var(--flat-hover-background-color);
  }

.grid-container ::-webkit-scrollbar-button:start:decrement:active,.grid-container ::-webkit-scrollbar-button:end:increment:active {
    background-color: var(--flat-pressed-background-color);
  }

.grid-container ::-webkit-scrollbar-button:vertical:start:decrement {
    background-image: var(--icon-02-chevron-up);
  }

.grid-container ::-webkit-scrollbar-button:vertical:end:increment {
    background-image: var(--icon-02-chevron-down);
  }

.grid-container .grid-body {
    grid-row: 3;
    overflow: auto;
    scrollbar-gutter: stable;
    display: grid;
    grid-column: 1/-1;
    grid-template-columns: subgrid;
    padding: 0 var(--menu-navigation-components-table-header-row-margin);
  }

.grid-container .grid-row {
    display: grid;
    grid-column: 1/-1;
    grid-template-columns: subgrid;
    min-height: var(--menu-navigation-components-table-item-touch-target-size);
    will-change: transform, opacity;
    position: relative;
    padding: 0;
  }

.striped:is(.grid-container .grid-row) {
      background: var(--container-section-color);
    }

:is(.grid-container .grid-row) {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

:is(.grid-container .grid-row):focus {
  outline: none;
}

.activated:is(.grid-container .grid-row) {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

:is(.grid-container .grid-row):hover {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.grid-container .grid-row):active {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

:is(.grid-container .grid-row):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.grid-container .grid-row):disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.disabled:is(.grid-container .grid-row) {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.grid-container .grid-row {
    border: 1px solid transparent;
    --flat-active-background-color: transparent;
  }

:is(.grid-container .grid-row):focus-visible {
    outline-offset: -2px;
  }

.grid-container .grid-row {
    border-radius: var(--global-border-radius-border-radius-base);
  }

.selected:is(.grid-container .grid-row) {
  border-color: var(--amplified-enabled-border-color);
  background-color: var(--amplified-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--amplified-enabled-border-color);
  --base-background-color: var(--amplified-enabled-background-color);
}

.selected:is(.grid-container .grid-row):focus {
  outline: none;
}

.selected.activated:is(.grid-container .grid-row) {
  border-color: var(--amplified-activated-border-color);
  background-color: var(--amplified-activated-background-color);
  --base-border-color: var(--amplified-activated-border-color);
  --base-background-color: var(--amplified-activated-background-color);
}

@media (hover:hover) {

.selected:is(.grid-container .grid-row):hover {
    border-color: color-mix(in srgb, var(--amplified-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--amplified-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.selected:is(.grid-container .grid-row):active {
  border-color: var(--amplified-pressed-border-color);
  background-color: var(--amplified-pressed-background-color);
}

.selected:is(.grid-container .grid-row):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.selected:is(.grid-container .grid-row):disabled {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.selected.disabled:is(.grid-container .grid-row) {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.selected-with-prev:is(.grid-container .grid-row) {
      border-top-color: transparent;
      border-top-left-radius: 0;
      border-top-right-radius: 0;
    }

.selected-with-next:is(.grid-container .grid-row) {
      border-bottom-color: transparent;
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
    }

.selected-with-next:is(.grid-container .grid-row) .grid-row-divider {
      display: none;
    }

.animating:is(.grid-container .grid-row) {
      pointer-events: none;
    }

:is(.grid-container .grid-row) .grid-cell {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding: 0 var(--menu-navigation-components-table-item-padding-horizontal);
      min-height: 100%;
      min-width: var(--menu-navigation-components-table-item-touch-target-size);
      gap: var(--menu-navigation-components-table-item-label-spacing);
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-font-weight);
      font-size: var(--global-typography-ui-body-font-size);
      line-height: var(--global-typography-ui-body-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--on-flat-active-color);
    }

.selection:is(:is(.grid-container .grid-row) .grid-cell) {
        min-width: var(
          --selection-column-width,
          var(--menu-navigation-components-table-item-touch-target-size)
        );
        width: var(
          --selection-column-width,
          var(--menu-navigation-components-table-item-touch-target-size)
        );
        max-width: var(
          --selection-column-width,
          var(--menu-navigation-components-table-item-touch-target-size)
        );
        padding: 0;
      }

.neutral:is(:is(.grid-container .grid-row) .grid-cell) {
        color: var(--on-flat-neutral-color);
      }

.vertical:is(:is(.grid-container .grid-row) .grid-cell) {
        flex-direction: column;
        align-items: flex-start;
        justify-content: flex-start;
        gap: 0;
        padding-top: var(--menu-navigation-components-table-item-label-spacing);
        padding-bottom: var(
          --menu-navigation-components-table-item-label-spacing
        );
      }

.align-center:is(:is(.grid-container .grid-row) .grid-cell) {
        justify-content: center;
      }

.align-right:is(:is(.grid-container .grid-row) .grid-cell) {
        justify-content: flex-end;
      }

.align-left:is(:is(.grid-container .grid-row) .grid-cell) {
        justify-content: flex-start;
      }

.no-wrap:is(:is(.grid-container .grid-row) .grid-cell) > * {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

.no-wrap:is(:is(.grid-container .grid-row) .grid-cell) {
        width: 100%;
      }

.no-wrap:is(:is(.grid-container .grid-row) .grid-cell) .title {
          flex-shrink: 0;
        }

.no-wrap:is(:is(.grid-container .grid-row) .grid-cell) .text {
          flex-shrink: 10000;
        }

:is(:is(.grid-container .grid-row) .grid-cell) .icon {
        width: var(--menu-navigation-components-table-item-icon-size);
        height: var(--menu-navigation-components-table-item-icon-size);
        flex-shrink: 0;
      }

/* ---- Hierarchy ---- */

/*
       * Indent gutter for a hierarchical row. One step per level plus one for
       * the chevron itself, so a leaf and a group at the same level align.
       */

:is(:is(.grid-container .grid-row) .grid-cell) .row-expander {
        --row-indent-step: var(
          --menu-navigation-components-table-item-icon-size
        );
        /* Depth of this row; the row's inline style overrides it. */
        --row-level: 0;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        flex-shrink: 0;
        align-self: stretch;
        width: calc((var(--row-level) + 1) * var(--row-indent-step));
      }

:is(:is(.grid-container .grid-row) .grid-cell) .row-expander .chevron {
        display: flex;
        align-items: center;
        justify-content: center;
        /* Pointer target floor, and the gutter is only one step wide. */
        min-width: var(--row-indent-step);
        min-height: var(--row-indent-step);
        align-self: stretch;
        color: var(--on-flat-neutral-color);
        transition: transform 100ms ease-in-out;
      }

:is(:is(.grid-container .grid-row) .grid-cell) .row-expander .chevron.expanded {
        transform: rotate(90deg);
      }

@media (prefers-reduced-motion: reduce) {
        :is(:is(.grid-container .grid-row) .grid-cell) .row-expander .chevron {
          transition: none;
        }
      }

.large-icon:is(:is(.grid-container .grid-row) .grid-cell) .icon {
        min-width: var(--menu-navigation-components-table-item-icon-size-large);
        min-height: var(
          --menu-navigation-components-table-item-icon-size-large
        );
        width: fit-content;
        height: fit-content;
        display: grid;
      }

:is(:is(.grid-container .grid-row) .grid-cell) .title {
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-body-active-font-weight);
        font-size: var(--global-typography-ui-body-active-font-size);
        line-height: var(--global-typography-ui-body-active-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

.button:is(:is(.grid-container .grid-row) .grid-cell) obc-button {
          width: 100%;
        }

.checkbox:is(:is(.grid-container .grid-row) .grid-cell) {
        min-width: 0;
      }

.checkbox:is(:is(.grid-container .grid-row) .grid-cell) {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
        background: transparent;
        --flat-active-background-color: transparent;
        --flat-hover-background-color: transparent;
}

.horizontal-bar:is(:is(.grid-container .grid-row) .grid-cell) {
        padding: 0
          var(--menu-navigation-components-table-item-padding-horizontal);
      }

.horizontal-bar:is(:is(.grid-container .grid-row) .grid-cell) obc-bar-horizontal {
        display: block;
        width: 100%;
        height: 100%;
      }

.tags:is(:is(.grid-container .grid-row) .grid-cell) {
        gap: calc(
          var(--menu-navigation-components-table-item-badge-spacing) * 2
        );
      }

.tags:is(:is(.grid-container .grid-row) .grid-cell) .tag-overflow {
          font-family: var(--global-typography-font-family);
          font-weight: var(--global-typography-ui-label-font-weight);
          font-size: var(--global-typography-ui-label-font-size);
          line-height: var(--global-typography-ui-label-line-height);
          font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
          color: var(--on-flat-neutral-color);
          white-space: nowrap;
          margin: 0;
        }

.tags.wrap:is(:is(.grid-container .grid-row) .grid-cell) {
          flex-wrap: wrap;
          align-content: center;
        }

.grid-container .grid-row-divider {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    margin: 0 8px;
    border-radius: 100px;
    background: var(--border-divider-color);
    height: 1px;
    margin-bottom: -1.5px;
    z-index: -1;
  }
`;function*w(e,t){if(e!==void 0){let n=0;for(let r of e)yield t(r,n++)}}var T=l({ObcTable:()=>k,ObcTableCellType:()=>E}),E=function(e){return e.Regular=`regular`,e.Button=`button`,e.Checkbox=`checkbox`,e.Tag=`tag`,e.HorizontalBar=`horizontal-bar`,e}({}),D=`button, a[href], input, select, textarea, [role="button"], [role="link"], [role="checkbox"]`;function O(e,t){if(e.cssPart)return`${e.cssPart} ${t}`}var k=class extends o{constructor(...e){super(...e),this.ariaLabel=null,this.data=[],this.columns=[],this.rowDivider=!1,this.narrowHeader=!1,this.showHeader=!0,this.striped=!1,this.selectable=!1,this.selectAllAriaLabel=`Select all rows`,this._sortByColumnIdx=void 0,this._sortDirection=`asc`,this._selectedRowIds=new Set,this._previousPositions=[],this._hasRenderedRows=!1}get hasHierarchy(){return this.data.some(e=>e.parentId!==void 0||(e.level??0)>0||e.expandable===!0)}sortWithinSiblings(e,t){let n=new Set(e.map(e=>e.id)),r=new Map,i=[];for(let t of e){let e=t.parentId;if(e!==void 0&&e!==t.id&&n.has(e)){let n=r.get(e)??[];n.push(t),r.set(e,n)}else i.push(t)}let a=[],o=new Set,s=e=>{for(let n of[...e].sort(t))o.has(n.id)||(o.add(n.id),a.push(n),s(r.get(n.id)??[]))};return s(i),s(e.filter(e=>!o.has(e.id))),a}get sortedData(){if(this._sortByColumnIdx===void 0)return this.data;let e=this.columns[this._sortByColumnIdx];if(e===void 0)return console.warn(`Sort by column is undefined`),this.data;let t=this._sortDirection,n=(n,r)=>{let i=n[e.key],a=r[e.key];return t===`asc`?e.compareFunction(i,a,n,r):e.compareFunction(a,i,r,n)};if(this.hasHierarchy)return this.sortWithinSiblings(this.data,n);let r=[...this.data];return r.sort(n),r}_handleSortClick(e){if(!e.sortable)return;let t=this.columns.indexOf(e);t===this._sortByColumnIdx?this._sortDirection=this._sortDirection===`asc`?`desc`:`asc`:(this._sortByColumnIdx=t,this._sortDirection=`asc`)}_handleRowClick(e,t){let n=e.currentTarget;for(let t of e.composedPath()){if(t===n)break;if(t instanceof Element&&t.matches(D))return}this.dispatchEvent(new CustomEvent(`row-click`,{detail:{row:t}}))}_handleExpandToggle(e,t){e.expandable&&this.dispatchEvent(new CustomEvent(`expand-toggle`,{detail:{rowId:e.id,expanded:t}}))}_renderRowExpander(t){if(!this.hasHierarchy)return c;let n=t.level??0;return e`<span
      class="row-expander"
      style="--row-level: ${n}"
      aria-hidden="true"
    >
      ${t.expandable?e`<span
              class=${a({chevron:!0,expanded:t.expanded??!1})}
              @click=${e=>{e.preventDefault(),e.stopPropagation(),this._handleExpandToggle(t,!(t.expanded??!1))}}
            >
              <obi-chevron-right-google></obi-chevron-right-google>
            </span>`:c}
    </span>`}_focusFirstRow(){this.renderRoot.querySelector(`button[role="row"].grid-row`)?.focus()}_focusLeftHeaderItem(){this._focusHeaderByIndex(0)}_focusHeaderByIndex(e){let t=Array.from(this.renderRoot.querySelectorAll(`.grid-header [role="columnheader"]`));if(t.length===0)return;let n=t[m(e,0,t.length-1)];(n.shadowRoot?.querySelector(`button`)??null??n).focus()}_handleHeaderKeyDown(e){let t=e.key;if(t===`ArrowDown`){this._focusFirstRow(),e.preventDefault(),e.stopPropagation();return}if(t!==`ArrowLeft`&&t!==`ArrowRight`)return;let n=Array.from(this.renderRoot.querySelectorAll(`.grid-header [role="columnheader"]`));if(n.length===0)return;let r=e.currentTarget,i=r?n.indexOf(r):-1;if(i===-1)return;let a=t===`ArrowRight`?Math.min(i+1,n.length-1):Math.max(i-1,0);a!==i&&(this._focusHeaderByIndex(a),e.preventDefault(),e.stopPropagation())}_handleRowKeyDown(e){let t=e.key;if(this.hasHierarchy&&(t===`ArrowRight`||t===`ArrowLeft`)&&this._handleRowExpandKey(e,t)||t!==`ArrowDown`&&t!==`ArrowUp`&&t!==`Home`&&t!==`End`)return;let n=e.currentTarget;if(!n)return;let r=Array.from(this.renderRoot.querySelectorAll(`button[role="row"].grid-row`)),i=r.indexOf(n);if(i===-1)return;let a=i;switch(t){case`ArrowDown`:a=Math.min(i+1,r.length-1);break;case`ArrowUp`:if(i===0){this._focusLeftHeaderItem(),e.preventDefault(),e.stopPropagation();return}a=Math.max(i-1,0);break;case`Home`:a=0;break;case`End`:a=r.length-1}a===i?(t===`Home`||t===`End`)&&(e.preventDefault(),e.stopPropagation()):(r[a]?.focus(),e.preventDefault(),e.stopPropagation())}_handleRowExpandKey(e,t){let n=e.currentTarget?.dataset.rowId,r=this.sortedData.find(e=>e.id===n);if(!r)return!1;let i=r.expanded??!1;if(t===`ArrowRight`&&r.expandable&&!i)this._handleExpandToggle(r,!0);else if(t===`ArrowLeft`&&r.expandable&&i)this._handleExpandToggle(r,!1);else if(t===`ArrowLeft`){let e=this.renderRoot.querySelector(`button[role="row"].grid-row[data-row-id="${CSS.escape(r.parentId??``)}"]`);if(!e)return!1;e.focus()}else return!1;return e.preventDefault(),e.stopPropagation(),!0}_getAllPositions(){let e=Array.from(this.renderRoot.querySelectorAll(`button[role="row"].grid-row`)),t=e[0];if(!t)return[];let n=t.getBoundingClientRect().height,r=getComputedStyle(t),i=parseFloat(r.height)/n;return e.map(e=>{let t=e.getBoundingClientRect();return{top:t.top*i,height:t.height*i,index:e.getAttribute(`data-row-id`)??``,element:e}})}_animateRowChanges(){let e=this._previousPositions,t=this._getAllPositions();t.forEach(t=>{let n=e.find(e=>e.index===t.index);n?t.element.style.transform=`translateY(${n.top-t.top}px)`:(t.element.style.transform=`translateY(-${t.height}px)`,t.element.style.opacity=`0`),t.element.style.transition=`none`,t.element.offsetHeight,t.element.style.transition=`transform 100ms ease-in-out, opacity 100ms ease-in-out`,t.element.style.transform=`translateY(0px)`,t.element.style.opacity=`1`}),this._previousPositions=t}willUpdate(e){if(e.has(`defaultSelectedRowIds`)&&this.selectedRowIds===void 0&&this._selectedRowIds.size===0&&(this._selectedRowIds=new Set(this.defaultSelectedRowIds??[])),e.has(`selectedRowIds`)&&this.selectedRowIds!==void 0&&(this._selectedRowIds=new Set(this.selectedRowIds)),e.has(`data`)){let e=new Set(this.data.map(e=>e.id));this._selectedRowIds.forEach(t=>{e.has(t)||this._selectedRowIds.delete(t)})}(e.has(`data`)||e.has(`_sortByColumnIdx`)||e.has(`_sortDirection`))&&(this._hasRenderedRows?this._updatePositions():this.updateComplete.then(()=>{this._hasRenderedRows=!0}))}updated(e){e.has(`columns`)&&(this._sortByColumnIdx=this.columns.findIndex(e=>`sortDirection`in e&&e.sortDirection!==void 0),this._sortByColumnIdx===-1?(this._sortByColumnIdx=void 0,this._sortDirection=`asc`):this._sortDirection=this.columns[this._sortByColumnIdx]?.sortDirection??`asc`),(e.has(`data`)||e.has(`_sortByColumnIdx`)||e.has(`_sortDirection`))&&this._hasRenderedRows&&this._animateRowChanges()}_updatePositions(){let e=this._getAllPositions();this._previousPositions=e}render(){let t=this.selectable?[{label:``,key:`__selection__`},...this.columns]:this.columns,n=this.selectable?Math.max(0,t.length-1):t.length;return e`
      <div
        class=${a({"grid-container":!0,"has-selection-column":this.selectable})}
        part="grid"
        style="
          --grid-columns: ${t.length};
          --grid-columns-rest: ${n};
          --selection-column-width: var(--menu-navigation-components-table-item-touch-target-size);
        "
        role=${this.hasHierarchy?`treegrid`:`table`}
        aria-label=${i(this.ariaLabel??void 0)}
      >
        ${this.showHeader?e`
                <div class="grid-header" role="row">
                  ${t.map(n=>{let r=this.selectable&&n.key===`__selection__`,i=t.indexOf(n)!==t.length-1,o=n.renderHeaderIcon?e`<span slot="leading-icon"
                          >${n.renderHeaderIcon()}</span
                        >`:c,s=this.columns.findIndex(e=>e.key===n.key),l=`sortable`in n&&n.sortable&&this._sortByColumnIdx===s?this._sortDirection:`none`,u=n.headerType??(this.narrowHeader?x.Narrow:x.Regular);return`sortable`in n&&n.sortable&&!r?e`<obc-table-header-item
                        role="columnheader"
                        class=${r?`selection-header`:``}
                        .showDivider=${i}
                        ?hasLeadingIcon=${o!==c}
                        .sortDirection=${l}
                        .sortable=${!0}
                        type=${u}
                        @click=${()=>this._handleSortClick(n)}
                        @keydown=${this._handleHeaderKeyDown}
                        >${o}${n.label}</obc-table-header-item
                      > `:r?e`<div
                          role="columnheader"
                          class=${a({"selection-header":!0})}
                          tabindex="0"
                          @keydown=${this._handleHeaderKeyDown}
                        >
                          <obc-checkbox
                            .status=${this._getSelectionStatus()}
                            .disabled=${!1}
                            aria-label=${this.selectAllAriaLabel}
                            @click=${e=>{e.preventDefault(),e.stopPropagation()}}
                            @change=${()=>this._toggleAllSelection()}
                          ></obc-checkbox>
                        </div>`:e`<obc-table-header-item
                        role="columnheader"
                        class=${r?`selection-header`:``}
                        .showDivider=${i}
                        ?hasLeadingIcon=${o!==c}
                        type=${u}
                        >${o}${n.label}</obc-table-header-item
                      >`})}
                </div>
                <div class="grid-header-divider"></div>
              `:c}
        <div
          class="grid-body"
          part="body"
          style="grid-template-rows: repeat(${this.sortedData.length}, min-content)"
        >
          ${d(this.sortedData,e=>e.id,(n,r)=>{let o=this.rowDivider&&this.data.length-1!==r,s=this.striped&&r%2==1,l=(n.selected??!1)||this.selectable&&this._selectedRowIds.has(n.id),u=r>0?this.sortedData[r-1]:void 0,d=r<this.sortedData.length-1?this.sortedData[r+1]:void 0,f=u!==void 0&&((u.selected??!1)||this.selectable&&this._selectedRowIds.has(u.id)),p=d!==void 0&&((d.selected??!1)||this.selectable&&this._selectedRowIds.has(d.id));return e`
                <button
                  role="row"
                  class=${a({"grid-row":!0,selected:l,"selected-with-prev":l&&f,"selected-with-next":l&&p,striped:s})}
                  @click=${e=>this._handleRowClick(e,n)}
                  @keydown=${this._handleRowKeyDown}
                  data-row-id=${n.id}
                  style="grid-row: ${r+1}"
                  part="row"
                  aria-level=${i(this.hasHierarchy?(n.level??0)+1:void 0)}
                  aria-expanded=${i(n.expandable?n.expanded??!1:void 0)}
                >
                  ${w(t,(t,r)=>{let a=r===+!!this.selectable?this._renderRowExpander(n):c;if(this.selectable&&t.key===`__selection__`){let t=this._selectedRowIds.has(n.id);return e`<div
                        class="grid-cell checkbox align-center selection"
                        role="cell"
                      >
                        <obc-checkbox
                          .status=${t?b.checked:b.unchecked}
                          .disabled=${!1}
                          aria-label=${`Select row ${n.id}`}
                          @click=${e=>{e.preventDefault(),e.stopPropagation()}}
                          @change=${()=>this._toggleRowSelection(n.id)}
                        ></obc-checkbox>
                      </div>`}let o=n[t.key];return o===void 0?e`<div class="grid-cell" role="cell">
                        ${a}
                      </div>`:t.renderCell?e`<div
                        class="grid-cell ${t.dividerRight?`divider-right`:``}"
                        role="cell"
                        part=${i(o.cssPart)}
                      >
                        ${a}${t.renderCell(o,n,n.id)}
                      </div>`:this._renderCell(o,n,t,a)})}
                  ${o?e`<div class="grid-row-divider"></div>`:c}
                </button>
              `})}
          ${d(t,e=>e.key,(t,n)=>t.dividerRight?e`<div
                    class="grid-column-divider"
                    style="grid-column: ${n+1}; grid-row: 1/${this.sortedData.length+1}"
                  ></div>`:c)}
        </div>
      </div>
    `}getAllVisibleRows(){let e=Array.from(this.renderRoot.querySelectorAll(`button[role="row"].grid-row`)),t=this.renderRoot.querySelector(`.grid-body`)?.getBoundingClientRect();if(!t)return[];let n=t.top,r=n+t.height;return e.filter(e=>e.checkVisibility()).filter(e=>e.getBoundingClientRect().top>=n&&e.getBoundingClientRect().bottom<=r).map(e=>e.getAttribute(`data-row-id`)).filter(e=>e!==null)}_handleCellButtonClick(e,t,n){e.preventDefault(),e.stopPropagation();let r=new CustomEvent(`cell-button-click`,{detail:{rowId:t.id,columnKey:n}});this.dispatchEvent(r)}_handleCellTagClick(e,t,n,r){e.preventDefault(),e.stopPropagation();let i=new CustomEvent(`cell-tag-click`,{detail:{rowId:t.id,columnKey:n,tagId:r}});this.dispatchEvent(i)}_handleCellCheckboxChange(e,t,n){e.preventDefault(),e.stopPropagation();let r=new CustomEvent(`cell-checkbox-change`,{detail:{rowId:t.id,columnKey:n,status:e.detail.status,disabled:e.detail.disabled}});this.dispatchEvent(r)}_getSelectableRowIds(){return this.data.map(e=>e.id)}_getSelectionStatus(){let e=this._getSelectableRowIds();if(e.length===0)return b.unchecked;let t=e.filter(e=>this._selectedRowIds.has(e)).length;return t===0?b.unchecked:t===e.length?b.checked:b.mixed}_emitSelectionChange(e,t){let n=this.data.filter(t=>e.includes(t.id)),r=new CustomEvent(`selection-change`,{detail:{selectedRowIds:e,selectedRows:n,source:t}});this.dispatchEvent(r)}_applySelectionChange(e,t){let n=Array.from(e);this._emitSelectionChange(n,t),this.selectedRowIds===void 0&&(this._selectedRowIds=e,this.requestUpdate())}_toggleRowSelection(e){let t=new Set(this._selectedRowIds);t.has(e)?t.delete(e):t.add(e),this._applySelectionChange(t,`row`)}_toggleAllSelection(){let e=this._getSelectableRowIds(),t=this._getSelectionStatus()===b.checked?new Set:new Set(e);this._applySelectionChange(t,`header`)}_renderCell(n,o,s,l=c){if(n.type===`regular`)return e`<div
        class=${a({"grid-cell":!0,regular:!0,neutral:n.neutral??!1,"large-icon":n.largeIcon??!1,"no-wrap":n.noWrap??!1,[`align-${n.align??`left`}`]:!0,"divider-right":s.dividerRight??!1,vertical:n.vertical??!1})}
        role="cell"
        part=${i(O(n,`cell`))}
      >
        ${l}${n.icon3?e`<span class="icon" part=${i(O(n,`icon3`))}
                >${n.icon3}</span
              >`:c}
        ${n.icon2?e`<span class="icon" part=${i(O(n,`icon2`))}
                >${n.icon2}</span
              >`:c}
        ${n.icon?e`<span class="icon" part=${i(O(n,`icon`))}
                >${n.icon}</span
              >`:c}
        ${n.title?e`<span
                class="title"
                part=${i(O(n,`title`))}
                >${n.title}</span
              >`:c}
        ${n.text?e`<span part=${i(O(n,`text`))}
                >${n.text}</span
              >`:c}
      </div>`;if(n.type===`button`)return e`<div
        class="grid-cell button ${s.dividerRight?`divider-right`:``}"
        role="cell"
      >
        ${l}
        <obc-button
          variant="normal"
          fullWidth
          .disabled=${n.disabled??!1}
          ?showLeadingIcon=${n.icon!==void 0}
          part=${i(O(n,`button`))}
          @click=${e=>this._handleCellButtonClick(e,o,s.key)}
        >
          ${n.icon?e`<span
                  slot="leading-icon"
                  part=${i(O(n,`icon`))}
                  >${n.icon}</span
                >`:c}
          ${n.text?e`<span part=${i(O(n,`text`))}
                  >${n.text}</span
                >`:c}
        </obc-button>
      </div>`;if(n.type===`checkbox`){let t=(n.label??n.text??``).trim()||s.label?.trim()||`Checkbox`;return e`<div
        class=${a({"grid-cell":!0,checkbox:!0,[`align-${n.align??`center`}`]:!0,"divider-right":s.dividerRight??!1})}
        role="cell"
        part=${i(O(n,`cell`))}
      >
        ${l}
        <obc-checkbox
          .status=${n.status??b.unchecked}
          .disabled=${n.disabled??!1}
          aria-describedby=${i(n.ariaDescribedBy)}
          aria-label=${t}
          part=${i(O(n,`checkbox`))}
          @click=${e=>{e.preventDefault(),e.stopPropagation()}}
          @change=${e=>this._handleCellCheckboxChange(e,o,s.key)}
        ></obc-checkbox>
      </div>`}if(n.type===`tag`){let t=n.tags??(n.tag?[n.tag]:void 0)??[{id:n.tagId??`tag`,label:n.label??n.text??`Label`,color:n.color,hasIcon:n.hasIcon,icon:n.icon}],r=n.wrap??n.tags!==void 0,u=n.tags?2:void 0,d=(n.maxTags??u)===void 0?void 0:Math.max(0,Math.floor(n.maxTags??u??0)),f=d===void 0?t:t.slice(0,d),p=d===void 0?0:Math.max(0,t.length-d),m=n.overflowLabel??`+${p.toString()}`;return e`<div
        class=${a({"grid-cell":!0,tags:t.length>1,wrap:r,[`align-${n.align??`left`}`]:!0,"divider-right":s.dividerRight??!1})}
        role="cell"
        part=${i(O(n,`cell`))}
      >
        ${l}${f.map(t=>{let r=t.hasIcon??t.icon!==void 0;return e`<obc-tag
            .label=${t.label}
            color=${t.color??S.gray}
            ?hasIcon=${r}
            part=${i([O(n,`tag`),t.cssPart].filter(Boolean).join(` `)||void 0)}
            @click=${e=>this._handleCellTagClick(e,o,s.key,t.id)}
          >
            ${r&&t.icon?t.icon:c}
          </obc-tag>`})}
        ${p>0?e`<span
                class="tag-overflow"
                part=${i(O(n,`tag-overflow`))}
                >${m}</span
              >`:c}
      </div>`}if(n.type===`horizontal-bar`){let o=n.hasBar??!0,c=n.hasScale??!1,d=!(n.hideLabels??!0),f=n.fixedAspectRatio??!0;return e`<div
        class=${a({"grid-cell":!0,"horizontal-bar":!0,[`align-${n.align??`left`}`]:!0,"divider-right":s.dividerRight??!1})}
        role="cell"
        part=${i(O(n,`cell`))}
      >
        ${l}
        <obc-bar-horizontal
          .minValue=${n.minValue??0}
          .maxValue=${n.maxValue??100}
          .value=${n.value}
          .setpoint=${n.setpoint}
          .hasBar=${o}
          .hasScale=${c}
          .showLabels=${d}
          .priority=${n.priority??t.regular}
          .fillMode=${n.fillMode??u.fill}
          .fillMin=${n.fillMin}
          .fillMax=${n.fillMax}
          .barThickness=${n.barThickness??24}
          .scaleType=${n.scaleType??g.regular}
          .frameStyle=${n.frameStyle??r.regular}
          .side=${n.side??p.bottom}
          .state=${n.state??y.active}
          .fixedAspectRatio=${f}
          .scaleReferenceSize=${n.scaleReferenceSize??384}
          part=${i(O(n,`bar`))}
        ></obc-bar-horizontal>
      </div>`}return c}static{this.styles=h(C)}};_([s({type:String,attribute:`aria-label`})],k.prototype,`ariaLabel`,void 0),_([s({type:Array})],k.prototype,`data`,void 0),_([s({type:Array})],k.prototype,`columns`,void 0),_([s({type:Boolean})],k.prototype,`rowDivider`,void 0),_([s({type:Boolean})],k.prototype,`narrowHeader`,void 0),_([s({type:Boolean,attribute:!1})],k.prototype,`showHeader`,void 0),_([s({type:Boolean})],k.prototype,`striped`,void 0),_([s({type:Boolean})],k.prototype,`selectable`,void 0),_([s({type:Array})],k.prototype,`selectedRowIds`,void 0),_([s({type:Array})],k.prototype,`defaultSelectedRowIds`,void 0),_([s({type:String})],k.prototype,`selectAllAriaLabel`,void 0),_([n()],k.prototype,`_sortByColumnIdx`,void 0),_([n()],k.prototype,`_sortDirection`,void 0),_([n()],k.prototype,`_selectedRowIds`,void 0),k=_([f(`obc-table`)],k);export{T as n,E as t};