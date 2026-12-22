import React, { useState } from "react";
import RequestForm, { ContactFields } from "./RequestForm";

export default function InquiryModal({ artwork, onClose }) {
  const [values, setValues] = useState({
    fullName:"", email:"", phone:"", notes:"",
    representation:"Private Patron", timeline:"Immediate (30 days)"
  });
  const update = (field, value) => setValues(old => ({...old, [field]:value}));
  const { fullName, ...rest } = values;
  return (
    <RequestForm title="Artwork enquiry" heading={<>Enquire about <em>{artwork.title}</em></>}
      image={artwork.image} caption={artwork.artist + " · " + artwork.year} onClose={onClose}
      path="/api/inquiries" payload={{ ...rest, name:fullName, artworkId:artwork.id, artworkTitle:artwork.title }} action="Send enquiry">
      <ContactFields country={false} values={values} update={update}/>
      <label>Representing
        <select value={values.representation} onChange={e => update("representation", e.target.value)}>
          {["Private Patron", "Family Office Trustee", "Museum / Foundation", "Independent Art Advisor"].map(v => <option key={v}>{v}</option>)}
        </select>
      </label>
      <label>Timeline
        <select value={values.timeline} onChange={e => update("timeline", e.target.value)}>
          {["Immediate (30 days)", "90-day Due Diligence", "Preliminary Valuation Inquiry"].map(v => <option key={v}>{v}</option>)}
        </select>
      </label>
      <label>Message · optional<textarea rows={2} value={values.notes} onChange={e => update("notes",e.target.value)}/></label>
    </RequestForm>
  );
}
