
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { geminiService } from "@/services/geminiService";
import { Brain } from "lucide-react";
import { toast } from "sonner";

interface HeaderProps {
  title: string;
}

const Header = ({ title }: HeaderProps) => {
  const [apiKey, setApiKey] = useState(geminiService.getApiKey());
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSaveApiKey = () => {
    if (!apiKey.trim()) {
      toast.error("Please enter a valid API key");
      return;
    }
    
    geminiService.setApiKey(apiKey);
    toast.success("API key saved successfully");
    setIsDialogOpen(false);
  };

  return (
    <header className="w-full py-6 px-4 sm:px-6 bg-gradient text-white shadow-md">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center">
          <Brain className="w-8 h-8 mr-2" />
          <h1 className="text-2xl sm:text-3xl font-bold">{title}</h1>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="bg-white text-accent hover:bg-gray-100">
              {geminiService.hasApiKey() ? "Update API Key" : "Set API Key"}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Google Gemini API Key</DialogTitle>
              <DialogDescription>
                Enter your Google Gemini API key to use the AI features.
                You can get one from the <a href="https://ai.google.dev/" target="_blank" rel="noopener noreferrer" className="text-accent underline">Google AI Studio</a>.
              </DialogDescription>
            </DialogHeader>
            <Input
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your Gemini API key"
              className="mt-4"
            />
            <DialogFooter className="mt-4">
              <Button onClick={handleSaveApiKey}>Save API Key</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
};

export default Header;
