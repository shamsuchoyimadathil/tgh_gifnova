import { ReactNode } from "react";
import BaseEmptyBox from "./BaseEmptyBox";
import { FCC } from "@/types/common";

type DataRendererProps = {
  loading?: boolean;
  loader?: ReactNode;
  isEmpty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionText?: string;
  onEmptyAction?: () => void;
  emptyIcon?: ReactNode;
  emptyNode?: ReactNode;
};

export const BaseDataState: FCC<DataRendererProps> = ({
  loading = false,
  loader,
  isEmpty = false,
  emptyTitle = "No Data Available",
  emptyDescription = "Nothing to show right now.",
  emptyActionText,
  emptyIcon,
  onEmptyAction,
  children,
  emptyNode,
}) => {
  if (loading) return <>{loader}</>;

  if (isEmpty) {
    return (
      emptyNode ?? (
        <BaseEmptyBox
          emptyIcon={emptyIcon}
          title={emptyTitle}
          description={emptyDescription}
          actionText={emptyActionText}
          onAction={onEmptyAction}
        />
      )
    );
  }

  return <>{children}</>;
};
