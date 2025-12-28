import React, { useState } from "react";

const FAQComponent = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  const faqItems = [
    {
      question: "How does the virtual try-on feature work?",
      answer:
        "Our virtual try-on feature uses advanced augmented reality technology to overlay glasses on the user's face in real-time, allowing them to see how different styles look before making a purchase.",
    },
    {
      question: "Can I upload my own images for the try-on feature?",
      answer:
        "Yes, you can upload both 2D images and 3D models to provide customized try-on experiences for your products.",
    },
    {
      question: "Is the virtual try-on feature available for all products?",
      answer:
        "The try-on feature is available for any product where 2D or 3D assets can be uploaded, such as glasses, watches, and similar items.",
    },
    {
      question: "What are the system requirements for using the virtual try-on?",
      answer:
        "Our virtual try-on feature is compatible with most modern web browsers and devices that have access to a camera. We recommend using an up-to-date browser for the best experience.",
    },
    {
      question: "How do I contact support if I need help?",
      answer:
        "You can reach out to our support team anytime via our contact page or by sending an email to support@virtualtry.shop.",
    },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto mt-10">
      {faqItems.map((faq, index) => (
        <div key={index} className="border-b-2 border-gray-200 mb-5">
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full text-left py-4 px-5 text-lg font-semibold text-gray-800 bg-gray-100 hover:bg-gray-200 focus:outline-none"
          >
            {faq.question}
          </button>
          <div
            className={`overflow-hidden transition-max-height duration-500 ease-in-out ${
              index === activeIndex ? "max-h-screen" : "max-h-0"
            }`}
          >
            <p className="p-5 text-gray-700">{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQComponent;
