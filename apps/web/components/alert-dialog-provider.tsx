import { useGlobalStore } from "@/lib/use-alert-store";
import { useShallow } from "zustand/shallow";
import { Button } from "./ui";

export const AlertDialogProvider = () => {
  const { alertOpen, alertConfig, updateAlertOpen } = useGlobalStore(
    useShallow((state) => ({
      alertOpen: state.alertOpen,
      alertConfig: state.alertConfig,
      updateAlertOpen: state.updateAlertOpen,
    })),
  );

  if (!alertConfig || !alertOpen) return null;

  return (
    <div className="flex items-center justify-center bg-black/50 fixed inset-0 z-[999] p-14 sm:p-6 md:p-8">
      <div className="bg-white rounded-lg shadow-lg max-w-xl w-full p-6">
        <h2 className="text-base font-semibold mb-3">
          {alertConfig.title || "Alert"}
        </h2>
        {alertConfig.description && (
          <p className="text-gray-600 mb-12">{alertConfig.description}</p>
        )}
        <div className="flex justify-end gap-3">
          {alertConfig.cancelLabel && (
            <Button
              className="px-5 py-2 cursor-pointer text-gray-500 rounded-sm transition"
              onClick={() => {
                updateAlertOpen(false);
                alertConfig.onCancel?.();
              }}
            >
              {alertConfig.cancelLabel}
            </Button>
          )}
          {alertConfig.confirmLabel && (
            <Button
              className="px-5 py-2  cursor-pointer text-white rounded-sm transition"
              onClick={() => {
                updateAlertOpen(false);
                alertConfig.onConfirm?.();
              }}
            >
              {alertConfig.confirmLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
