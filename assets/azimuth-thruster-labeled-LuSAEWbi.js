import{$r as e,Bn as t,Tr as n,Xr as r,Yr as i,bt as a,ii as o,ni as s,ri as c,ti as l,tn as u,zn as d}from"./index-thUkKZhw.js";import{n as f}from"./events-WdIA-kle.js";import{n as p}from"./readout-OxOgVT3v.js";import{t as m}from"./propeller-CLjlGlNA.js";import"./azimuth-thruster-DI0g2op5.js";import{CommandStatus as h}from"./badge-command-B2IBVQZI.js";var g=l`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  display: grid;
  grid-template-areas:
    "label label label"
    "angle gap azimuth"
    "power gap azimuth";
  grid-template-columns: min-content 16px 1fr;
  grid-template-rows: min-content min-content 1fr;
  width: 100%;
  height: 100%;
  padding-right: 4px;
}

.label {
  grid-area: label;
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 8px;
  padding-left: 8px;
  padding-top: 4px;
  padding-bottom: 4px;

  font-family: var(--global-typography-font-family);

  font-weight: var(--global-typography-ui-overline-font-weight);

  font-size: var(--global-typography-ui-overline-font-size);

  line-height: var(--global-typography-ui-overline-line-height);

  letter-spacing: var(--global-typography-ui-overline-letter-spacing);

  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
  align-self: end;
}

.gap {
  grid-area: gap;
}

obc-readout {
  justify-self: end;
}

.readout-angle {
  grid-area: angle;
  padding-top: 11px;
  padding-bottom: 4px;
}

.readout-power {
  grid-area: power;
  align-self: start;
  padding-top: 4px;
  padding-bottom: 11px;
}

.azimuth-thruster {
  grid-area: azimuth;
  justify-self: start;
  align-self: start;
  width: 100%;
  height: 100%;
}
`,_=function(e){return e.medium=`medium`,e.large=`large`,e}({}),v=class extends r{constructor(...e){super(...e),this.label=``,this.commandStatus=h.InCommand,this.size=`medium`,this.readoutSize=u.large,this.angle=0,this.atAngleSetpoint=!1,this.angleSetpointAtZeroDeadband=.5,this.angleSetpointOverride=!1,this.autoAtAngleSetpoint=!0,this.autoAtAngleSetpointDeadband=2,this.touching=!1,this.thrust=0,this.atThrustSetpoint=!1,this.autoAtThrustSetpoint=!0,this.autoAtThrustSetpointDeadband=1,this.thrustSetpointAtZeroDeadband=.1,this.thrustSetpointOverride=!1,this.angleAdvices=[],this.thrustAdvices=[],this.tickmarkStyle=a.regular,this.singleDirection=!1,this.topPropeller=m.none,this.bottomPropeller=m.none}render(){let r=d.active,i=t.enhanced,a=[h.NoCommand,h.Blocked,h.CommandAvailable].includes(this.commandStatus);a&&(r=d.active,i=t.regular);let o=a?t.regular:t.enhanced,s=a?u.medium:this.readoutSize;return e`
      <div class=${n({wrapper:!0,[this.size]:!0})}>
        <div class="label">
          <obc-badge-command
            class="badge"
            status=${this.commandStatus}
            ?large=${this.size===`large`}
          ></obc-badge-command>
          <div class="label-text">${this.label}</div>
        </div>
        <obc-readout
          class="readout-angle"
          @source-change=${f}
          @source-flyout-click=${f}
          .size=${s}
          .direction=${p.vertical}
          .hasSetpoint=${!0}
          .setpoint=${this.angleSetpoint}
          .priority=${o}
          .value=${this.angle}
          label="Angle"
          unit="DEG"
        >
          <svg
            slot="setpoint-icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.66797 4.80263C4.66797 4.14363 5.45194 3.76746 6.0013 4.16286L10.4456 7.17243C11.0312 7.56899 11.0314 8.43154 10.4459 8.82828L6.0013 11.8401C5.45194 12.2355 4.66797 11.8593 4.66797 11.2003L4.66797 4.80263Z"
              fill="var(--instrument-enhanced-primary-color)"
            />
          </svg>
        </obc-readout>
        <obc-readout
          class="readout-power"
          @source-change=${f}
          @source-flyout-click=${f}
          .size=${s}
          .direction=${p.vertical}
          .hasSetpoint=${!0}
          .setpoint=${this.thrustSetpoint}
          .priority=${o}
          .value=${this.thrust}
          label="Power"
          unit="%"
        >
          <svg
            slot="setpoint-icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.66797 4.80263C4.66797 4.14363 5.45194 3.76746 6.0013 4.16286L10.4456 7.17243C11.0312 7.56899 11.0314 8.43154 10.4459 8.82828L6.0013 11.8401C5.45194 12.2355 4.66797 11.8593 4.66797 11.2003L4.66797 4.80263Z"
              fill="var(--instrument-enhanced-primary-color)"
            />
          </svg>
        </obc-readout>
        <obc-azimuth-thruster
          class="azimuth-thruster"
          .hasLabelSpacer=${!1}
          .thrust=${this.thrust}
          .thrustSetpoint=${this.thrustSetpoint}
          .autoAtThrustSetpoint=${this.autoAtThrustSetpoint}
          .autoAtThrustSetpointDeadband=${this.autoAtThrustSetpointDeadband}
          .angle=${this.angle}
          .angleSetpoint=${this.angleSetpoint}
          .autoAtAngleSetpoint=${this.autoAtAngleSetpoint}
          .autoAtAngleSetpointDeadband=${this.autoAtAngleSetpointDeadband}
          .atThrustSetpoint=${this.atThrustSetpoint}
          .atAngleSetpoint=${this.atAngleSetpoint}
          .newAngleSetpoint=${this.newAngleSetpoint}
          .angleSetpointAtZeroDeadband=${this.angleSetpointAtZeroDeadband}
          .angleSetpointOverride=${this.angleSetpointOverride}
          .thrustSetpointAtZeroDeadband=${this.thrustSetpointAtZeroDeadband}
          .thrustSetpointOverride=${this.thrustSetpointOverride}
          .state=${r}
          .priority=${i}
          .touching=${this.touching}
          .angleAdvices=${this.angleAdvices}
          .thrustAdvices=${this.thrustAdvices}
          .singleDirection=${this.singleDirection}
          .tickmarkStyle=${this.tickmarkStyle}
          .topPropeller=${this.topPropeller}
          .bottomPropeller=${this.bottomPropeller}
        ></obc-azimuth-thruster>
      </div>
    `}static{this.styles=s(g)}};c([i({type:String})],v.prototype,`label`,void 0),c([i({type:String})],v.prototype,`commandStatus`,void 0),c([i({type:String})],v.prototype,`size`,void 0),c([i({type:String})],v.prototype,`readoutSize`,void 0),c([i({type:Number})],v.prototype,`angle`,void 0),c([i({type:Number})],v.prototype,`angleSetpoint`,void 0),c([i({type:Number})],v.prototype,`newAngleSetpoint`,void 0),c([i({type:Boolean})],v.prototype,`atAngleSetpoint`,void 0),c([i({type:Number})],v.prototype,`angleSetpointAtZeroDeadband`,void 0),c([i({type:Boolean})],v.prototype,`angleSetpointOverride`,void 0),c([i({type:Boolean,attribute:!1})],v.prototype,`autoAtAngleSetpoint`,void 0),c([i({type:Number})],v.prototype,`autoAtAngleSetpointDeadband`,void 0),c([i({type:Boolean})],v.prototype,`touching`,void 0),c([i({type:Number})],v.prototype,`thrust`,void 0),c([i({type:Number})],v.prototype,`thrustSetpoint`,void 0),c([i({type:Boolean})],v.prototype,`atThrustSetpoint`,void 0),c([i({type:Boolean,attribute:!1})],v.prototype,`autoAtThrustSetpoint`,void 0),c([i({type:Number})],v.prototype,`autoAtThrustSetpointDeadband`,void 0),c([i({type:Number})],v.prototype,`thrustSetpointAtZeroDeadband`,void 0),c([i({type:Boolean})],v.prototype,`thrustSetpointOverride`,void 0),c([i({type:Array,attribute:!1})],v.prototype,`angleAdvices`,void 0),c([i({type:Array,attribute:!1})],v.prototype,`thrustAdvices`,void 0),c([i({type:String})],v.prototype,`tickmarkStyle`,void 0),c([i({type:Boolean})],v.prototype,`singleDirection`,void 0),c([i({type:String})],v.prototype,`topPropeller`,void 0),c([i({type:String})],v.prototype,`bottomPropeller`,void 0),v=c([o(`obc-azimuth-thruster-labeled`)],v);export{_ as AzimuthThrusterLabeledSize,v as ObcAzimuthThrusterLabeled};