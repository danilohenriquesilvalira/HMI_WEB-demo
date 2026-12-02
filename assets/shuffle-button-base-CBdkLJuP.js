import{$r as e,Jr as t,Tr as n,Xr as r,Yr as i,ni as a,ri as o}from"./index-ChT0uVmO.js";import{t as s}from"./shuffle-button.css-J-E7S0Hm.js";import{n as c,r as l,t as u}from"./shuffle-layout-B6SC8Og3.js";var d=class extends r{constructor(...e){super(...e),this.selectedPosition=1,this.vertical=!1,this.ariaLabel=`Position selector`,this.suppressHover=!1}get positionCount(){return 1}renderPositionIcon(t){return e``}positionLabel(e){return`Position ${e+1}`}render(){let t=this.positionCount,r=u(t,this.selectedPosition);return e`
      <div
        class=${n({shuffle:!0,vertical:this.vertical})}
        role="radiogroup"
        aria-label=${this.ariaLabel}
        aria-orientation=${this.vertical?`vertical`:`horizontal`}
        style="--_shuffle-slot-count: ${c(t)}; --_shuffle-window-offset: ${l(t,r)};${this.suppressHover?` --obc-can-hover: 0;`:``}"
        @keydown=${this.handleKeydown}
        @pointermove=${this.restoreHover}
      >
        <div class="window">
          <div class="track"></div>
          ${Array.from({length:t},(e,t)=>this.renderThumb(t,r))}
        </div>
      </div>
    `}renderThumb(t,r){let i=t===r;return e`
      <button
        class=${n({thumb:!0,selected:i})}
        type="button"
        role="radio"
        aria-label=${this.positionLabel(t)}
        aria-checked=${i}
        tabindex=${i?0:-1}
        @click=${()=>this.requestPosition(t)}
      >
        <div class="visible-wrapper">
          <div class="icon-container">${this.renderPositionIcon(t)}</div>
        </div>
      </button>
    `}requestPosition(e){if(e===u(this.positionCount,this.selectedPosition))return;this.suppressHover=!0;let t=new CustomEvent(`position-selected`,{detail:{position:e},bubbles:!0,composed:!0});this.dispatchEvent(t)}restoreHover(){this.suppressHover=!1}handleKeydown(e){let t;if(e.key===`ArrowRight`||e.key===`ArrowDown`)t=1;else if(e.key===`ArrowLeft`||e.key===`ArrowUp`)t=-1;else return;e.preventDefault();let n=this.positionCount,r=u(n,this.selectedPosition);this.requestPosition((r+t+n)%n)}updated(e){e.has(`selectedPosition`)&&this.shadowRoot?.activeElement instanceof HTMLElement&&this.shadowRoot.querySelector(`button.thumb.selected`)?.focus()}static{this.styles=a(s)}};o([i({type:Number})],d.prototype,`selectedPosition`,void 0),o([i({type:Boolean})],d.prototype,`vertical`,void 0),o([i({type:String})],d.prototype,`ariaLabel`,void 0),o([t()],d.prototype,`suppressHover`,void 0);export{d as ObcShuffleButtonBase};