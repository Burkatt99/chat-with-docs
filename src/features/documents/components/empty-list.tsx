import { FileText } from "lucide-react";

const EmptyList = () => {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/50 mb-4">
          <FileText className="h-8 w-8 text-muted-foreground" />
        </div>

        <h3 className="text-[16px] font-semibold mb-2">No documents yet</h3>

        <p className="text-[14px] text-muted-foreground mb-4">
          Upload your first PDF document to get started with AI-powered document
          chat.
        </p>
      </div>
    </div>
  );
};

export default EmptyList;
