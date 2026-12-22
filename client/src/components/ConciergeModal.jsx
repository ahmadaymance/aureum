import React, { useState } from "react";
import { Check } from "lucide-react";
import RequestForm, { ContactFields, Preference } from "./RequestForm";

const chapters = [
  { title: <>Who are you <em>collecting for?</em></>, field: "patronType", image: "aurelius",
    choices: ["Private Collector", "Family Office", "Foundation / Trustee", "Corporate Entity"] },
  { title: <>What catches <em>your eye?</em></>, field: "collectingFocus", image: "convergence",
    choices: ["Post-War & Modern Blue-Chip", "Contemporary Geometric Abstraction", "Monumental Sculptural Forms", "Private Bespoke Commissions", "Early 20th Century Avant-Garde"] },
  { title: <>Your <em>priorities</em></>, field: "budgetHorizon", image: "elysian",
    choices: ["$500,000 — $1,000,000", "$1,000,000 — $5,000,000", "$5,000,000 — $20,000,000", "$20,000,000+"] },
  { title: <>Your <em>details</em></>, image: "nocturne" }
];

export default function ConciergeModal({ membership, onClose, context }) {
  const [step, move] = useState(1);
  const [values, setValues] = useState({
    fullName:"", email:"", phone:"", jurisdiction:"", confidentialNotes:context?.topic || "",
    preferredConsultation:context?.meeting || "Video conference",
    patronType:"Private Collector", collectingFocus:[], budgetHorizon:""
  });
  const update = (field, value) => setValues(old => ({ ...old, [field]:value }));
  const chapter = chapters[step-1];
  const multi = step === 2;
  const final = !membership || step === chapters.length;
  const title = membership ? "Membership application" : "Consultation request";
  const { fullName, email, phone, jurisdiction, confidentialNotes, preferredConsultation } = values;
  const payload = membership ? values : {
    requestType:"consultation", fullName, email, phone, jurisdiction,
    preferredConsultation, confidentialNotes
  };

  return (
    <RequestForm title={title} onClose={onClose} step={step} steps={membership ? chapters.length : 1} move={move}
      path="/api/applications" payload={payload}
      image={membership ? "/images/art-" + chapter.image + ".jpg" : "/images/salon.png"}
      caption={membership ? ["Profile","Collecting interests","Acquisition budget","Contact"][step-1] : "By appointment"}
      heading={membership ? chapter.title : <>Private <em>consultation</em></>}
      action={membership ? "Submit application" : "Request consultation"}>
      {final ? <>
        <ContactFields values={values} update={update}/>
        {!membership && <Preference value={preferredConsultation} update={update}/>}
        <label>Message · optional<textarea rows={3} value={confidentialNotes} onChange={e => update("confidentialNotes",e.target.value)} placeholder="What would you like to discuss?"/></label>
      </> : <>
        {multi && <p>Choose one or more areas of interest.</p>}
        {step === 3 && <p>What budget do you have in mind for acquisitions?</p>}
        <div className="request-choices">
          {chapter.choices.map((choice, i) => {
            const current = values[chapter.field];
            const checked = multi ? current.includes(choice) : current === choice;
            return <label key={choice}>
              <input type={multi ? "checkbox" : "radio"} name={chapter.field} checked={checked}
                required={!multi || (!current.length && i === 0)}
                onChange={() => update(chapter.field, !multi ? choice : checked ? current.filter(v => v !== choice) : [...current,choice])}/>
              <span>{choice}</span>{checked && <Check size={18}/>}
            </label>;
          })}
        </div>
        {step === 3 && <Preference value={preferredConsultation} update={update}/>}
      </>}
    </RequestForm>
  );
}
