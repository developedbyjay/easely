import { useGlobalStore } from "@/lib/use-alert-store";
import { useShallow } from "zustand/shallow";
import { Button, Card } from "./ui";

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
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-14 sm:p-6 md:p-8">
      <Card className="w-full max-w-xl p-6">
        <h2 className="text-base font-semibold mb-3">
          {alertConfig.title || "Alert"}
        </h2>
        {alertConfig.description && (
          <p className="text-gray-600 mb-12">{alertConfig.description}</p>
        )}
        <div className="flex justify-end gap-3">
          {alertConfig.cancelLabel && (
            <Button
              className="bg-white/80 px-5 py-2 text-slate-600 ring-1 ring-slate-200 hover:bg-white"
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
              className="px-5 py-2"
              onClick={() => {
                updateAlertOpen(false);
                alertConfig.onConfirm?.();
              }}
            >
              {alertConfig.confirmLabel}
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};
