import React, { useState } from "react";
import "./Faq.css"; // import CSS file

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="faq-item">
      <div className="faq-header">
        <h3 className="faq-question">{question}</h3>
        <button className="faq-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "−" : "+"}
        </button>
      </div>
      {isOpen && <p className="faq-answer">{answer}</p>}
    </div>
  );
}

export default FaqItem;
