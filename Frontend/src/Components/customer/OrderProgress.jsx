// Modular Order Progress Bar Component
const STATUS_STEPS = ["PLACED", "COOKING", "READY", "SERVED"];

function normalizeStatus(status) {
  if (!status || typeof status !== "string") return "PLACED";
  const s = status.trim().toUpperCase();
  // Fallback for common typos or variants
  if (["PLACED", "ORDERED", "INITIATED"].includes(s)) return "PLACED";
  if (["COOKING", "IN_PROGRESS", "PREPARING"].includes(s)) return "COOKING";
  if (["READY", "READY_TO_SERVE", "COMPLETED"].includes(s)) return "READY";
  if (["SERVED", "DELIVERED", "FINISHED"].includes(s)) return "SERVED";
  return STATUS_STEPS.includes(s) ? s : "PLACED";
}

const OrderProgressBar = ({ status }) => {
  const normalized = normalizeStatus(status);
  const currentIdx = STATUS_STEPS.indexOf(normalized);
  // Edge: unknown status
  const progress = currentIdx >= 0 ? currentIdx : 0;
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-3 text-gray-700">
        Order Progress
      </h3>
      <div className="flex items-center justify-between mb-2 relative">
        {/* Progress Bar Background */}
        <div
          className="absolute left-4 right-4 top-1/2 h-1 bg-gray-200 rounded z-0"
          style={{ transform: "translateY(-50%)" }}
        ></div>
        {/* Progress Bar Fill */}
        <div
          className="absolute left-4 top-1/2 h-1 bg-blue-500 rounded z-10 transition-all duration-700 ease-in-out"
          style={{
            width: `calc(${
              (progress / (STATUS_STEPS.length - 1)) * 100
            }% - 2rem)`,
            transform: "translateY(-50%)",
          }}
        ></div>
        {STATUS_STEPS.map((step, idx) => {
          const isCompleted = progress > idx;
          const isCurrent = progress === idx;
          return (
            <div
              key={step}
              className="flex flex-col items-center z-20"
              style={{ flex: 1 }}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 shadow transition-all duration-200
                  ${
                    isCompleted
                      ? "bg-green-500 text-white border-green-500"
                      : isCurrent
                      ? "bg-blue-500 text-white border-blue-500 animate-pulse"
                      : "bg-gray-300 text-gray-700 border-gray-300"
                  }`}
                title={step}
              >
                {idx + 1}
              </div>
              <span className="text-xs mt-1 text-center font-medium text-gray-600">
                {step.charAt(0) + step.slice(1).toLowerCase()}
              </span>
            </div>
          );
        })}
      </div>
      {/* Edge: unknown status */}
      {currentIdx === -1 && (
        <div className="text-xs text-red-500 mt-1 text-center">
          Unknown order status: {status}
        </div>
      )}
    </div>
  );
};
export default OrderProgressBar;
