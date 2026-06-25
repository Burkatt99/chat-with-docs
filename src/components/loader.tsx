import { Loader2 } from "lucide-react";

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-4">
      <Loader2 className="h-10 w-10 text-[#6366f1] animate-spin" />
      <p className="text-[14px] text-muted-foreground">Loading documents…</p>
    </div>
  );
};

export default Loader;
