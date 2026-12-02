import{$r as e,Jr as t,Tr as n,Xr as r,Yr as i,Zr as a,ii as o,mr as s,ni as c,qr as l,ri as u,ti as d}from"./index-BEPnIv44.js";import"./icon-media-pause-BUszS4od.js";import"./icon-media-play-BfCNtspW.js";import"./slider-A_as1bwn.js";var f=d`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

.wrapper {
  display: flex;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  height: var(--ui-components-audio-recording-item-touch-target-size, 48px);
  padding-right: var(
    --ui-components-audio-recording-item-padding-horizontal,
    8px
  );
  gap: var(--global-size-spacing-target-padding);
}

.wrapper .status-toggle-button {
    position: relative;
  }

.recording-container {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
  background-color: var(--indent-enabled-background-color);
  border: 1px solid var(--indent-enabled-border-color);
  height: var(--ui-components-audio-input-height, 32px);
  box-sizing: border-box;
  border-radius: var(--ui-components-audio-recording-item-border-radius, 6px);
}

.status-toggle-button {
  flex-shrink: 0;
  margin-left: -9px;
}

.audio-recording-container {
  display: flex;
  align-items: center;
  flex: 1;
  height: var(--ui-components-audio-input-height, 32px);
  padding: 0 8px;
  overflow: hidden;
  min-width: 0;
}

.waveform-container {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--ui-components-audio-input-spacing, 4px);
  height: 100%;
  width: 100%;
  overflow: hidden;
}

.waveform-bar {
  width: var(--ui-components-audio-input-dot-size, 4px);
  min-height: var(--ui-components-audio-input-dot-size, 4px);
  max-height: var(--ui-components-audio-input-max-bar-height, 22px);
  border-radius: var(--ui-components-audio-input-border-radius, 1000px);
  background-color: var(--element-active-color);
  flex-shrink: 0;
  transition: height 0.1s ease-out;
}

.waveform-dot {
  width: var(--ui-components-audio-input-dot-size, 4px);
  height: var(--ui-components-audio-input-dot-size, 4px);
  border-radius: var(--ui-components-audio-input-border-radius, 1000px);
  background-color: var(--element-disabled-color);
  flex-shrink: 0;
}

.duration-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 var(--ui-components-audio-recording-item-label-spacing, 8px);
  flex-shrink: 0;
}

.duration-label {
  font-family: var(--global-typography-font-family);
  font-size: var(--global-typography-instrument-value-regular-font-size);
  line-height: var(--global-typography-instrument-value-regular-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

/* Enhanced style - only changes the waveform bar color */
.wrapper.enhanced .waveform-bar {
  background-color: var(--element-neutral-enhanced-color);
}

/* Playback slider */
.playback-slider {
  flex: 1;
  min-width: 0;
}
`,p=function(e){return e.Recording=`recording`,e.Paused=`paused`,e.Playback=`playback`,e}({}),m=class extends r{constructor(...e){super(...e),this.audioLevels=[],this.duration=0,this.status=`recording`,this.playbackPosition=0,this.isPlaying=!1,this.enhanced=!1,this.barCount=40,this.resizeObserverConnected=!1}getCssVar(e,t){let n=getComputedStyle(this);return parseFloat(n.getPropertyValue(e))||t}firstUpdated(){this.setupResizeObserver()}async updated(e){super.updated(e),e.has(`status`)&&(await this.updateComplete,this.connectResizeObserver())}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),this.resizeObserverConnected=!1}setupResizeObserver(){this.resizeObserver=new ResizeObserver(e=>{for(let t of e){let e=t.contentRect.width,n=this.getCssVar(`--ui-components-audio-input-dot-size`,4),r=this.getCssVar(`--ui-components-audio-input-spacing`,4),i=Math.max(1,Math.floor(e/(n+r)));i!==this.barCount&&(this.barCount=i)}}),this.connectResizeObserver()}connectResizeObserver(){this.audioRecordingContainer&&this.resizeObserver?this.resizeObserverConnected||=(this.resizeObserver.observe(this.audioRecordingContainer),!0):this.resizeObserverConnected&&this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserverConnected=!1)}formatDuration(e){let t=Math.floor(e/60),n=Math.floor(e%60);return`${t.toString().padStart(2,`0`)}:${n.toString().padStart(2,`0`)}`}handleStatusToggle(){this.dispatchEvent(new CustomEvent(`status-toggle`,{detail:{isPlaying:!this.isPlaying},bubbles:!0,composed:!0}))}renderWaveform(){let t=[],n=this.audioLevels.length,r=Math.min(n,this.barCount),i=Math.max(0,this.barCount-n),a=this.getCssVar(`--ui-components-audio-input-dot-size`,4),o=this.getCssVar(`--ui-components-audio-input-max-bar-height`,22);for(let n=0;n<i;n++)t.push(e`<div class="waveform-dot"></div>`);let c=n-r;for(let n=0;n<r;n++){let r=a+s(this.audioLevels[c+n],0,1)*(o-a);t.push(e`<div class="waveform-bar" style="height: ${r}px"></div>`)}return e`<div class="waveform-container">${t}</div>`}renderPlaybackSlider(){return e`
      <obc-slider
        class="playback-slider"
        .value=${this.playbackPosition*100}
        .min=${0}
        .max=${100}
        .step=${.1}
        variant="no-input"
        hugcontainer
      ></obc-slider>
    `}render(){let t=this.status===`recording`,r=this.status===`paused`,i=this.status===`playback`;return e`
      <div
        class=${n({wrapper:!0,recording:t,paused:r,playback:i,enhanced:this.enhanced})}
      >
        <div class="recording-container">
          ${i?e`
                  <obc-icon-button
                    class="status-toggle-button"
                    variant="normal"
                    cornerLeft
                    @click=${this.handleStatusToggle}
                    aria-label=${this.isPlaying?`Pause`:`Play`}
                  >
                    ${this.isPlaying?e`<obi-media-pause></obi-media-pause>`:e`<obi-media-play></obi-media-play>`}
                  </obc-icon-button>
                `:a}
          ${i?this.renderPlaybackSlider():e`<div class="audio-recording-container">
                  ${this.renderWaveform()}
                </div>`}
          <div class="duration-container">
            <span class="duration-label"
              >${this.formatDuration(this.duration)}</span
            >
          </div>
        </div>
      </div>
    `}static{this.styles=c(f)}};u([i({type:Array})],m.prototype,`audioLevels`,void 0),u([i({type:Number})],m.prototype,`duration`,void 0),u([i({type:String})],m.prototype,`status`,void 0),u([i({type:Number})],m.prototype,`playbackPosition`,void 0),u([i({type:Boolean})],m.prototype,`isPlaying`,void 0),u([i({type:Boolean})],m.prototype,`enhanced`,void 0),u([t()],m.prototype,`barCount`,void 0),u([l(`.audio-recording-container`)],m.prototype,`audioRecordingContainer`,void 0),m=u([o(`obc-audio-recording-item`)],m);export{p as AudioRecordingStatus,m as ObcAudioRecordingItem};