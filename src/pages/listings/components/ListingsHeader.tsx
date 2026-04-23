import { Upload } from "lucide-react";
import { Button } from "../../../components/common/Button";

type ListingsHeaderProps = {
  onExport?: () => void;
};

export const ListingsHeader: React.FC<ListingsHeaderProps> = ({
  onExport,
}) => {
  return (
    <div className="flex flex-col gap-4 border-b border-[#EAECF0] py-4 -mx-14 px-14 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-[28px] font-medium leading-7 text-[#101828]">
          Listings
        </h1>
        <p className="mt-1 text-sm text-[#667085]">
          Manage all listings posted on the platform
        </p>
      </div>

      <Button
        type="button"
        onClick={onExport}
        size="lg"
        leftIcon={<Upload className="h-4 w-4" />}
        className="hidden sm:inline-flex border-none bg-[#3D33D5] px-6 text-sm font-semibold text-white hover:bg-[#342CC2]"
      >
        Export
      </Button>
    </div>
  );
};


