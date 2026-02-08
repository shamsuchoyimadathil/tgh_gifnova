import { Button } from "@/components/ui/button";
import { Ghost } from "lucide-react";
import { ReactNode } from "react";

export default function BaseEmptyBox({
  title = "No Data Available",
  description = "There's nothing to show here right now.",
  actionText = "Refresh",
  onAction,
  emptyIcon = <Ghost className="w-16 h-16 text-muted-foreground mb-4" />,
}: {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  emptyIcon?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[400px] w-full bg-background/50 rounded-lg border border-dashed border-muted-foreground/25">
      <div className="flex flex-col items-center max-w-sm gap-2">
        {emptyIcon}
        <h3 className="text-xl font-semibold tracking-tight">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm text-balance">{description}</p>

        {onAction && (
          <div className="mt-6">
            <Button variant="outline" onClick={onAction}>
              {actionText}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
