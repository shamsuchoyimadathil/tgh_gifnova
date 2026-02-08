import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import type { ReactNode } from "react";
import type { FCC } from "@/types/common";

type TBaseModal = {
  title?: ReactNode;
  className?: string;
  open: boolean;
  onClose: () => void;
  childrenWrapperClassName?: string;
  showDialogHeader?: boolean;
  showCloseButton?: boolean;
};

export const BaseModal: FCC<TBaseModal> = ({
  children,
  className,
  title,
  open,
  onClose,
  childrenWrapperClassName = "",
  showDialogHeader = true,
  showCloseButton = true,
}) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        showCloseButton={showCloseButton}
        className={cn(
          "px-2",
          className ?? "sm:max-w-[425px]",
        )}
      >
        {showDialogHeader ? (
          <DialogHeader className="px-4">
            {title && <DialogTitle>{title}</DialogTitle>}
          </DialogHeader>
        ) : (
          <VisuallyHidden>
            <DialogHeader className="px-4">
              {title && <DialogTitle>{title}</DialogTitle>}
            </DialogHeader>
          </VisuallyHidden>
        )}
        <div
          className={cn(
            "p-4 max-h-[70vh] overflow-y-auto",
            childrenWrapperClassName,
          )}
        >
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
};
