import React from "react";
import FaqItem from "./FaqItem";
import "./Faq.css"; // reuse the same stylesheet

function App() {
  return (
    <div className="faq-container">
      <h1 className="faq-title">FAQ Section</h1>

      <FaqItem 
        question="What is React?" 
        answer="React is a JavaScript library for building user interfaces." 
      />
      <FaqItem 
        question="What is useState?" 
        answer="useState is a React Hook that lets you add state to functional components." 
      />
      <FaqItem 
        question="Can I use multiple FAQ items independently?" 
        answer="Yes! Each FaqItem has its own state, so toggling one does not affect the others." 
      />
      <FaqItem 
        question="What are React Hooks?" 
        answer="Hooks are special functions in React that let you use state and other features without writing a class." 
      />
      <FaqItem 
        question="What is JSX?" 
        answer="JSX is a syntax extension for JavaScript that allows you to write HTML-like code inside React." 
      />
      <FaqItem 
        question="How do I style components in React?" 
        answer="You can style React components using inline styles, CSS stylesheets, CSS modules, or styled-components." 
      />
      <FaqItem 
        question="What is a component?" 
        answer="A component is a reusable piece of UI in React. It can be a function or a class." 
      />
    </div>
  );
}

export default App;
