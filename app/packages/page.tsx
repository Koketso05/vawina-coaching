import React from 'react'

// export default function PackagesPage() {
//   return (
//     <div>Packages Page</div>
//   )
// }

import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for individuals getting started",
    features: [
      "Basic analytics",
      "Limited access",
      "Email support",
    ],
  },
  {
    name: "Pro",
    price: "R199 / month",
    description: "Best for professionals and growing teams",
    features: [
      "Advanced analytics",
      "Unlimited access",
      "Priority support",
      "Custom integrations",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored solutions for large organizations",
    features: [
      "All Pro features",
      "Dedicated account manager",
      "Custom SLA",
      "Onboarding support",
    ],
  },
];

const Packages = () => {
  return (
    <div className="bg-gray-50 py-20 px-6">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-gray-600">
            Choose the plan that fits your needs. Upgrade anytime.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 shadow-sm transition hover:shadow-lg
                ${
                  plan.popular
                    ? "border-indigo-600 bg-white"
                    : "border-gray-200 bg-white"
                }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 right-6 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                  Most Popular
                </span>
              )}

              <h3 className="text-xl font-semibold text-gray-900">
                {plan.name}
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                {plan.description}
              </p>

              <div className="mt-6">
                <span className="text-3xl font-bold text-gray-900">
                  {plan.price}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-indigo-600" />
                    <span className="text-sm text-gray-600">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`mt-8 w-full rounded-lg px-4 py-2 text-sm font-semibold transition
                  ${
                    plan.popular
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "bg-gray-900 text-white hover:bg-gray-800"
                  }`}
              >
                {plan.price === "Free" ? "Get Started" : "Choose Plan"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Packages;
