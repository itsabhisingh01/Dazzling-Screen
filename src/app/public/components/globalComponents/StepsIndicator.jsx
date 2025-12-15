export default function StepsIndicator({ activeStep }) {
  const steps = [
    { label: "Theatre", step: 1 },
    { label: "Contacts", step: 2 },
    { label: "Occasions", step: 3 },
    { label: "Extra", step: 4 },
    { label: "Payment", step: 5 },
  ];

  return (
    <div className="flex justify-center pt-5 items-center gap-15">
      {steps.map((item, index) => {
        const isDone = item.step < activeStep;
        const isActive = item.step === activeStep;

        return (
          <div key={index} className="flex flex-col items-center">

            <div className="relative flex items-center justify-center">
              {/* Connector line */}
              {index !== 0 && (
                <span className="absolute -left-15 w-15 h-0.5 bg-gray-300" />
              )}

              {/* Circle */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center
                  ${
                    isDone
                      ? "bg-green-500 text-white"
                      : isActive
                      ? "border-2 border-yellow-400 text-yellow-500"
                      : "border-2 border-gray-300 text-gray-400"
                  }
                `}
              >
                {item.step}
              </div>
            </div>

            {/* Label */}
            <div
              className={`mt-2 text-sm ${
                isActive ? "text-yellow-500 font-medium" : "text-gray-500"
              }`}
            >
              {item.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
