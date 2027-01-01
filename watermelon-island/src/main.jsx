import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ContinuousTabs } from "@/components/watermelon/continuous-tabs";
import "./styles.css";

const TABS = [
  { id: "schedule", label: "Appointments" },
  { id: "patient", label: "Patient records" },
  { id: "billing", label: "Treatment & billing" },
  { id: "voice", label: "Voice workflow" }
];

function Status({ children, tone = "green" }) {
  return <span className={"workspace-status " + tone}><i />{children}</span>;
}

function SchedulePanel() {
  const rows = [
    ["09:30", "AS", "A. Sharma", "Consultation", "CONFIRMED", "green"],
    ["10:15", "RK", "R. Kumar", "Review visit", "AWAITING", "amber"],
    ["11:00", "MS", "M. Singh", "Cleaning", "CONFIRMED", "green"],
    ["11:45", "PD", "P. Das", "Follow-up", "SCHEDULED", "blue"]
  ];
  return (
    <div className="workspace-panel schedule-panel">
      <div className="workspace-panel-heading">
        <div><span className="workspace-overline">TODAY / DAY VIEW</span><h3>Clinic schedule</h3><p>Appointments and their next actions.</p></div>
        <div className="workspace-date">01 <small>JAN<br/>2027</small></div>
      </div>
      <div className="workspace-metrics">
        <div><span>Appointments</span><b>16</b><small>Scheduled today</small></div>
        <div><span>To confirm</span><b>03</b><small>Awaiting a response</small></div>
        <div><span>Follow-ups</span><b>09</b><small>Need attention</small></div>
      </div>
      <div className="workspace-table">
        <div className="workspace-table-head"><span>TIME</span><span>PATIENT</span><span>VISIT</span><span>STATUS</span></div>
        {rows.map((row) => (
          <div className="workspace-table-row" key={row[0]}>
            <time>{row[0]}</time>
            <div className="workspace-patient-cell"><span className={"workspace-monogram " + row[1].toLowerCase()}>{row[1]}</span><b>{row[2]}</b></div>
            <span className="workspace-visit">{row[3]}</span>
            <Status tone={row[5]}>{row[4]}</Status>
          </div>
        ))}
      </div>
      <div className="workspace-panel-foot"><span>ILLUSTRATIVE SCHEDULE</span><span>APPOINTMENT DESK / 01</span></div>
    </div>
  );
}

function PatientPanel() {
  return (
    <div className="workspace-panel patient-panel">
      <div className="workspace-panel-heading">
        <div><span className="workspace-overline">PATIENT FILE / SAMPLE RECORD</span><h3>Patient context, together.</h3><p>Keep the information around a visit close at hand.</p></div>
        <Status>RECORD VIEW</Status>
      </div>
      <div className="patient-profile">
        <div className="patient-avatar">SP</div>
        <div className="patient-profile-copy"><b>Sample patient</b><span>Patient profile · Illustrative details</span></div>
        <div className="patient-profile-id"><span>RECORD ID</span><b>CR-000128</b></div>
      </div>
      <div className="patient-details-grid">
        <div className="patient-detail-card"><span className="workspace-overline">VISIT HISTORY</span><b>Previous visits</b><p>Consultation · Review · Treatment</p><div className="patient-detail-line"><i style={{width:"72%"}}/></div><small>History kept with the record</small></div>
        <div className="patient-detail-card"><span className="workspace-overline">CLINICAL NOTES</span><b>Patient information</b><p>Visit notes and clinical details</p><div className="patient-note-lines"><i/><i/><i/></div><small>Review before updating</small></div>
        <div className="patient-detail-card patient-detail-wide"><span className="workspace-overline">DENTAL IMAGING</span><b>Images attached to the patient file</b><p>Relevant dental images accessible in patient context.</p><Status tone="blue">IMAGING CONNECTED</Status></div>
      </div>
      <div className="workspace-panel-foot"><span>ILLUSTRATIVE PATIENT FILE</span><span>PATIENT MANAGEMENT / 02</span></div>
    </div>
  );
}

function BillingPanel() {
  return (
    <div className="workspace-panel billing-panel">
      <div className="workspace-panel-heading">
        <div><span className="workspace-overline">TREATMENT DESK / SAMPLE VIEW</span><h3>Plan, invoice, payment.</h3><p>Keep the financial side of a treatment visible.</p></div>
        <Status tone="amber">PAYMENT PENDING</Status>
      </div>
      <div className="billing-layout">
        <div className="billing-items">
          <div className="billing-table-head"><span>TREATMENT ITEM</span><span>STATUS</span></div>
          <div className="billing-item"><div><b>Consultation</b><small>Initial visit</small></div><Status>COMPLETED</Status></div>
          <div className="billing-item"><div><b>Treatment plan</b><small>Proposed care</small></div><Status tone="blue">IN REVIEW</Status></div>
          <div className="billing-item"><div><b>Follow-up visit</b><small>Next appointment</small></div><Status tone="amber">UPCOMING</Status></div>
          <div className="billing-item"><div><b>Invoice</b><small>Linked to patient record</small></div><Status>CREATED</Status></div>
        </div>
        <div className="billing-summary">
          <span className="workspace-overline">PAYMENT SUMMARY</span>
          <small>Illustrative amount</small>
          <b>₹ 12,000</b>
          <div className="billing-progress"><i /></div>
          <div className="billing-legend"><span><i className="paid-dot"/>Received</span><b>₹ 4,000</b></div>
          <div className="billing-legend"><span><i className="pending-dot"/>Pending</span><b>₹ 8,000</b></div>
        </div>
      </div>
      <div className="workspace-panel-foot"><span>ILLUSTRATIVE BILLING VIEW</span><span>TREATMENT & BILLING / 03</span></div>
    </div>
  );
}

function VoicePanel() {
  return (
    <div className="workspace-panel voice-panel-react">
      <div className="workspace-panel-heading">
        <div><span className="workspace-overline">VOICE ASSISTANT / SAMPLE FLOW</span><h3>Capture. Review. Save.</h3><p>Voice helps the team record details without typing every field.</p></div>
        <Status tone="blue">REVIEW STEP</Status>
      </div>
      <div className="voice-react-layout">
        <div className="voice-react-capture">
          <div className="voice-react-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-4 0h8"/></svg></div>
          <div className="voice-react-wave">{Array.from({length:25},(_,i)=><i key={i} style={{"--bar":(8+(i*7)%28)+"px"}}/>)}</div>
          <span>VOICE INPUT / READY</span>
        </div>
        <div className="voice-react-review">
          <div className="voice-react-review-head"><b>Draft patient update</b><Status tone="amber">NOT SAVED</Status></div>
          <div className="voice-react-field"><span>Patient</span><b>New patient entry</b></div>
          <div className="voice-react-field"><span>Age</span><b>Awaiting confirmation</b></div>
          <div className="voice-react-field"><span>Visit details</span><b>Consultation note captured</b></div>
          <div className="voice-react-review-note">Review the captured details before saving to the patient record.</div>
        </div>
      </div>
      <div className="workspace-panel-foot"><span>ILLUSTRATIVE VOICE FLOW</span><span>VOICE ASSISTANT / 04</span></div>
    </div>
  );
}

function WorkspaceExplorer() {
  const [active, setActive] = useState("schedule");
  const title = {
    schedule: "The appointment desk",
    patient: "The patient record",
    billing: "Treatment and billing",
    voice: "The voice workflow"
  }[active];

  const renderPanel = () => {
    if (active === "patient") return <PatientPanel />;
    if (active === "billing") return <BillingPanel />;
    if (active === "voice") return <VoicePanel />;
    return <SchedulePanel />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="workspace-frame">
        <div className="workspace-window-bar">
          <div className="workspace-window-dots"><i/><i/><i/></div>
          <div className="workspace-location">app.crownos / clinic</div>
          <div className="workspace-window-state"><i/> CLINIC WORKSPACE</div>
        </div>
        <div className="workspace-main-head">
          <div className="workspace-brand"><span className="workspace-brand-mark">C</span><b>CrownOS</b><small>CLINIC WORKSPACE</small></div>
          <span className="workspace-main-caption">A SAMPLE VIEW OF THE PRODUCT</span>
        </div>
        <div className="workspace-control-row">
          <div className="workspace-current-title"><span>EXPLORE THE WORKSPACE</span><b>{title}</b></div>
          <div className="workspace-tabs">
            <ContinuousTabs tabs={TABS} defaultActiveId="schedule" onChange={setActive}/>
          </div>
        </div>
        <div className="workspace-panel-holder">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              className="workspace-transition"
              initial={{opacity:0,y:14,filter:"blur(6px)"}}
              animate={{opacity:1,y:0,filter:"blur(0px)"}}
              exit={{opacity:0,y:-8,filter:"blur(3px)"}}
              transition={{duration:0.34,ease:[0.2,0.72,0.2,1]}}
            >
              {renderPanel()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}

const mount = document.getElementById("product-react-root");
if (mount) createRoot(mount).render(<WorkspaceExplorer />);
