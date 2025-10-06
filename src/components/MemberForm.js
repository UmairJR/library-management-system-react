import React, { useState } from "react";

function MemberForm({ addMember }) {
  const [memberId, setMemberId] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addMember({ memberId: parseInt(memberId), name });
    setMemberId("");
    setName("");
  };

  return (
    <div>
      <h2>Add Member</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Member ID"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Member Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit">Add Member</button>
      </form>
    </div>
  );
}

export default MemberForm;
