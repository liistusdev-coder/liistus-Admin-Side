import React from "react";
import { Upload } from "lucide-react";
import { Button } from "../../../components/common/Button";

type TransactionsHeaderProps = {
  onExport?: () => void;
};

export const TransactionsHeader: React.FC<TransactionsHeaderProps> = ({
  onExport,
}) => {
  return (
        <div className="flex flex-col gap-4 border-b border-[#EAECF0] py-4 -mx-14 px-14 sm:flex-row sm:items-start sm:justify-between">
    <div>
        <h1 className="text-[28px] font-medium leading-7 text-[#101828]">
        Transactions
        </h1>
        <p className="mt-2 text-sm text-[#667085]">
        View and manage all transactions made from users.
        </p>
    </div>

      <Button
        type="button"
        onClick={onExport}
        size="lg"
        leftIcon={<Upload className="h-4 w-4" />}
        className="hidden border-none bg-[#3D33D5] px-6 text-sm font-semibold text-white hover:bg-[#342CC2] sm:inline-flex"
      >
        Export
      </Button>
    </div>
  );
};