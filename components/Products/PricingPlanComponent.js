import React from "react";

const PricingPlanComponent = () => {
  const plans = [
    {
      name: "Free Plan",
      price: "$0/month",
      features: [
        "Enable virtual try-on for any product (max 5)",
        "One asset per product (2D only)",
        "Interactive controls for try-on glasses",
      ],
      buttonText: "Get Started",
      isPopular: false,
    },
    {
      name: "Basic Plan",
      price: "$40/month",
      features: [
        "Includes all features of the free plan",
        "Up to 5 assets per product (2D only)",
        "200 active products",
      ],
      buttonText: "Choose Plan",
      isPopular: true,
    },
    {
      name: "Standard Plan",
      price: "$80/month",
      features: [
        "Includes Basic Plan features",
        "Up to 7 assets per product (including 3D)",
        "2D and 3D model selection",
        "400 active products",
      ],
      buttonText: "Choose Plan",
      isPopular: false,
    },
    {
      name: "Premium Plan",
      price: "$120/month",
      features: [
        "Includes Standard Plan features",
        "Up to 9 assets per product (including 3D)",
        "600 active products",
        "Priority support",
      ],
      buttonText: "Choose Plan",
      isPopular: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-10">
      {plans.map((plan, idx) => (
        <div
          key={idx}
          className={`p-6 border-2 rounded-lg ${
            plan.isPopular ? "border-[#8021a3] bg-gray-100" : "border-gray-200"
          }`}
        >
          <h3 className="text-xl font-bold mb-4 text-gray-800">{plan.name}</h3>
          <p className="text-2xl font-bold mb-4 text-[#8021a3]">{plan.price}</p>
          <ul className="list-disc pl-5 text-gray-700 mb-4">
            {plan.features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
          <a
            href="https://apps.shopify.com/virtualtry?search_id=dc502dd4-0060-4469-82b2-304c2dad2f2d&surface_detail=virtual+try+on+glasses&surface_inter_position=1&surface_intra_position=27&surface_type=search"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-block"
          >
            <button
              className={`w-full py-2 rounded-lg font-bold text-white ${
                plan.isPopular ? "bg-[#8021a3]" : "bg-gray-600"
              } hover:opacity-90`}
            >
              {plan.buttonText}
            </button>
          </a>
        </div>
      ))}
    </div>
  );
};

export default PricingPlanComponent;
