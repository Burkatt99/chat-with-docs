import React from "react";

interface HeaderProps {
  documentsLength: number;
}

const Header = ({ documentsLength }: HeaderProps) => {
  return (
       <div className="h-16 border-b border-border px-6 flex items-center justify-between">
      <div>
        <h2 className="text-[16px] font-semibold">Your Documents</h2>

        <p className="text-[13px] text-muted-foreground">
          {documentsLength} uploaded
        </p>
      </div>
    </div>
  );
};

export default React.memo(Header);
