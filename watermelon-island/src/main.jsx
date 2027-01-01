import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ContinuousTabs } from "@/components/watermelon/continuous-tabs";
import "./styles.css";

const TABS = [
  { id: "schedule", label: "Overview" },
  { id: "patient", label: "Patients" },
  { id: "billing", label: "Billing" },
  { id: "voice", label: "Voice entry" }
];

function Tag({ children, tone = "green" }) {
  return <span className={"workspace-tag " + tone}><i />{children}</span>;
}

function Appointments() {
  const rows = [
    ["09:30", "AS", "Ananya Sharma", "Consultation", "Confirmed", "green"],
    ["10:15", "RK", "Rahul Kumar", "Review visit", "Awaiting", "amber"],
    ["11:00", "MS", "Meera Singh", "Cleaning", "Confirmed", "green"],
    ["11:45", "PD", "Priya Das", "Follow-up", "Scheduled", "blue"]
  ];
  return (
    <div className="clinic-appointments-card">
      <div className="clinic-card-head"><div><span className="clinic-kicker">YOUR DAY</span><h3>Upcoming appointments</h3></div><button type="button" className="clinic-quiet-action">View schedule ↗</button></div>
      <div className="clinic-table-head"><span>TIME</span><span>PATIENT</span><span>VISIT</span><span>STATUS</span></div>
      {rows.map((row) => (
        <div className="clinic-appointment-row" key={row[0]}>
          <time>{row[0]}</time>
          <span className="clinic-patient"><i className={"clinic-initials " + row[1].toLowerCase()}>{row[1]}</i><b>{row[2]}</b></span>
          <span className="clinic-visit">{row[3]}</span>
          <Tag tone={row[5]}>{row[4]}</Tag>
        </div>
      ))}
      <div className="clinic-card-foot"><span>ILLUSTRATIVE SAMPLE DATA</span><span>OPEN SCHEDULE ↗</span></div>
    </div>
  );
}

function ClinicPulse() {
  return (
    <div className="clinic-pulse-card">
      <div className="clinic-card-head"><div><span className="clinic-kicker">CLINIC PULSE</span><h3>Today’s focus</h3></div><span className="clinic-pulse-mark">✳</span></div>
      <div className="clinic-pulse-visual">
        <div className="clinic-progress-ring"><div><b>75%</b><small>DAY PLAN</small></div></div>
        <div><strong>On track</strong><p>12 of 16 appointments confirmed.</p></div>
      </div>
      <div className="clinic-pulse-divider" />
      <div className="clinic-pulse-row"><span><i className="clinic-dot teal" />Confirmed</span><b>12</b></div>
      <div className="clinic-pulse-row"><span><i className="clinic-dot sand" />Needs confirmation</span><b>04</b></div>
      <div className="clinic-quick-note"><span>✳</span><div><small>QUICK ACTION</small><b>Capture a patient note</b><p>Try the voice workflow below.</p></div><i>↗</i></div>
    </div>
  );
}

function OverviewPanel() {
  const stats = [
    ["Appointments today", "16", "12 confirmed · 4 remaining", 75],
    ["Patients in clinic", "08", "3 checked in · 2 next", 46],
    ["Pending follow-ups", "09", "4 due today · 5 upcoming", 58],
    ["Collections today", "₹ 18,400", "₹ 12,000 received · sample figures", 65]
  ];
  return (
    <div className="clinic-overview-panel">
      <div className="clinic-overview-heading">
        <div><span className="clinic-kicker">YOUR CLINIC AT A GLANCE</span><h2>Good morning, Dr. Mehta <span>✳</span></h2><p>Here’s what needs your attention today.</p></div>
        <button type="button" className="clinic-date-chip">Today <span>⌄</span></button>
      </div>
      <div className="clinic-stat-grid">
        {stats.map((s, i) => (
          <motion.article className={"clinic-stat-card " + (i === 3 ? "highlight" : "")} key={s[0]} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:i*.07,duration:.45}}>
            <span>{s[0]} <i>↗</i></span><b>{s[1]}</b><small>{s[2]}</small><div className="clinic-stat-track"><i style={{width:s[3]+"%"}} /></div>
          </motion.article>
        ))}
      </div>
      <div className="clinic-overview-grid"><Appointments/><ClinicPulse/></div>
    </div>
  );
}

function PatientsPanel() {
  return (
    <div className="clinic-detail-panel">
      <div className="clinic-detail-heading"><span className="clinic-kicker">PATIENT FILES / SAMPLE VIEW</span><h2>Patient context, together.</h2><p>Visit history, notes and imaging stay close to each patient record.</p></div>
      <div className="clinic-patient-profile"><div className="clinic-large-avatar">AS</div><div><b>Ananya Sharma</b><small>Sample patient · CR-000128</small></div><Tag>RECORD VIEW</Tag></div>
      <div className="clinic-patient-cards">
        <article><span>VISIT HISTORY</span><b>3 previous visits</b><p>Consultation · Review · Treatment</p><div className="clinic-mini-track"><i style={{width:"72%"}}/></div></article>
        <article><span>CLINICAL NOTES</span><b>Latest visit note</b><p>Tooth sensitivity reported during review.</p><div className="clinic-note-bars"><i/><i/><i/></div></article>
        <article className="clinic-patient-wide"><span>DENTAL IMAGING</span><b>Images attached to patient file</b><p>Relevant imaging remains accessible alongside patient information.</p><Tag tone="blue">IMAGING CONNECTED</Tag></article>
      </div>
      <p className="clinic-demo-disclaimer">Illustrative patient information. No live patient data is shown.</p>
    </div>
  );
}

function BillingPanel() {
  return (
    <div className="clinic-detail-panel">
      <div className="clinic-detail-heading"><span className="clinic-kicker">TREATMENT DESK / SAMPLE VIEW</span><h2>Plan, invoice, payment.</h2><p>Keep the financial side of a treatment in the same picture.</p></div>
      <div className="clinic-billing-grid">
        <div className="clinic-billing-list">
          {[["Consultation","Initial visit","Completed","green"],["Treatment plan","Proposed care","In review","blue"],["Follow-up visit","Next appointment","Upcoming","amber"],["Invoice","Linked to patient record","Created","green"]].map((x)=> <div className="clinic-billing-row" key={x[0]}><div><b>{x[0]}</b><small>{x[1]}</small></div><Tag tone={x[3]}>{x[2]}</Tag></div>)}
        </div>
        <div className="clinic-payment-card"><span className="clinic-kicker">PAYMENT SUMMARY</span><small>Illustrative amount</small><strong>₹ 12,000</strong><div className="clinic-payment-track"><i/></div><div><span>Received</span><b>₹ 4,000</b></div><div><span>Pending</span><b>₹ 8,000</b></div></div>
      </div>
      <p className="clinic-demo-disclaimer">Sample billing figures for interface demonstration only.</p>
    </div>
  );
}

function VoicePanel() {
  const [phase,setPhase]=useState("ready");
  const [message,setMessage]=useState("Tap the microphone to run a sample capture.");
  function start() {
    if (phase==="listening"||phase==="transcribing") return;
    setPhase("listening");setMessage("Listening to a sample entry…");
    window.setTimeout(()=>{setPhase("transcribing");setMessage("Transcribing and organising the sample details…");},1000);
    window.setTimeout(()=>{setPhase("review");setMessage("Sample captured. Review the details before saving.");},2400);
  }
  function reset(){setPhase("ready");setMessage("Tap the microphone to run a sample capture.");}
  return (
    <div className="clinic-detail-panel">
      <div className="clinic-detail-heading"><span className="clinic-kicker">VOICE ASSISTANT / SAMPLE FLOW</span><h2>Capture. Review. Save.</h2><p>A simulated voice workflow with a review step before the sample record is saved.</p></div>
      <div className={"clinic-voice-demo " + phase}>
        <button type="button" className="clinic-voice-mic" onClick={start} disabled={phase==="listening"||phase==="transcribing"} aria-label="Run sample voice capture"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-4 0h8"/></svg></button>
        <div className="clinic-voice-wave">{Array.from({length:21},(_,i)=><i key={i} style={{"--wave":(8+(i*9)%25)+"px"}}/>)}</div>
        <b>{phase==="ready"?"TAP TO START":phase==="listening"?"LISTENING TO SAMPLE":phase==="transcribing"?"TRANSCRIBING":"SAMPLE CAPTURED"}</b>
        <p>{message}</p>
      </div>
      <div className="clinic-voice-review">
        <div><span>Patient</span><b>{phase==="review"||phase==="saved"?"Ananya Sharma":"Waiting for sample"}</b></div>
        <div><span>Age</span><b>{phase==="review"||phase==="saved"?"28 years":"—"}</b></div>
        <div><span>Visit note</span><b>{phase==="review"||phase==="saved"?"Tooth sensitivity · lower-right molar":"Not captured"}</b></div>
        <div><span>Next action</span><b>{phase==="review"||phase==="saved"?"Consultation · Review X-ray":"Awaiting sample"}</b></div>
      </div>
      <div className="clinic-voice-actions">
        {phase==="ready"&&<button type="button" onClick={start}>Start sample capture</button>}
        {phase==="review"&&<button type="button" onClick={()=>{setPhase("saved");setMessage("Demo saved on this page only. No real patient record was created.");}}>Save demo record</button>}
        {phase==="saved"&&<Tag tone="green">DEMO SAVED</Tag>}
        {(phase==="review"||phase==="saved")&&<button type="button" className="secondary" onClick={reset}>Try again</button>}
      </div>
      <p className="clinic-demo-disclaimer">Demo simulation · no microphone audio is recorded · no data is sent or stored.</p>
    </div>
  );
}

function WorkspaceExplorer() {
  const [active,setActive]=useState("schedule");
  const titles={schedule:"Clinic overview",patient:"Patient records",billing:"Treatment & billing",voice:"Voice workflow"};
  const panel=active==="patient"?<PatientsPanel/>:active==="billing"?<BillingPanel/>:active==="voice"?<VoicePanel/>:<OverviewPanel/>;
  return (
    <MotionConfig reducedMotion="user">
      <div className="workspace-showcase-frame">
        <div className="workspace-window-bar">
          <div className="workspace-window-dots"><i/><i/><i/></div>
          <div className="workspace-location">app.crownos.in / clinic</div>
          <div className="workspace-window-state"><i/> SAMPLE WORKSPACE</div>
        </div>
        <div className="workspace-showcase-app">
          <aside className="workspace-sidebar">
            <div className="workspace-brand"><span className="workspace-brand-mark">C</span><b>CrownOS</b></div>
            <small className="workspace-sidebar-label">WORKSPACE</small>
            {["Overview","Appointments","Patients","Treatment & billing","Follow-ups"].map((name,i)=><div className={"workspace-sidebar-link "+(i===0?"active":"")} key={name}><span>{["⌂","▦","◎","▤","↗"][i]}</span>{name}</div>)}
            <div className="workspace-sidebar-user"><i>DM</i><span><b>Dr. Mehta</b><small>Clinic owner</small></span><em>···</em></div>
          </aside>
          <main className="workspace-showcase-main">
            <div className="workspace-showcase-top"><span>CLINIC / {active.toUpperCase()}</span><span><i/> All systems ready</span><time>Thursday, 01 January 2027</time></div>
            <div className="workspace-tabs">
              <ContinuousTabs tabs={TABS} defaultActiveId="schedule" onChange={setActive}/>
            </div>
            <div className="workspace-content-heading"><div><span className="workspace-overline">EXPLORE THE WORKSPACE</span><b>{titles[active]}</b></div><span className="workspace-sample-chip">ILLUSTRATIVE SAMPLE</span></div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={active} className="workspace-rendered-panel"
                initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}}
                transition={{duration:.3,ease:[.22,.68,.25,1]}}>
                {panel}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
        <div className="workspace-floating-note note-patient"><i>✓</i><span><b>Patient file updated</b><small>Sample workflow complete</small></span></div>
        <div className="workspace-floating-note note-followup"><i>↗</i><span><b>Follow-up in view</b><small>Next patient touchpoint</small></span></div>
      </div>
    </MotionConfig>
  );
}

const mount=document.getElementById("product-react-root");
if(mount){
  try{
    createRoot(mount).render(<WorkspaceExplorer/>);
    mount.dataset.reactMounted="true";
  }catch(error){
    console.error("CrownOS workspace preview failed to mount:",error);
    mount.dataset.reactMounted="failed";
  }
}
