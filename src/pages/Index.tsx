import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from '@/components/Header';
import VocabGenerator from '@/components/VocabGenerator';
import WritingAssessor from '@/components/WritingAssessor';
import ProjectPresentation from '@/components/ProjectPresentation';
import { geminiService } from '@/services/geminiService';
import { toast } from 'sonner';

const Index = () => {
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    // Check if API key exists on load
    if (!geminiService.hasApiKey()) {
      toast.info("Please set your Google Gemini API key to use the app", {
        description: "Click the 'Set API Key' button in the header",
        duration: 6000,
      });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header title="AI Vocab Enhancer" />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <Tabs
          defaultValue="overview"
          value={activeTab}
          onValueChange={setActiveTab}
          className="max-w-4xl mx-auto"
        >
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="vocab">Vocabulary</TabsTrigger>
            <TabsTrigger value="writing">Writing</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview">
            <ProjectPresentation />
          </TabsContent>
          
          <TabsContent value="vocab">
            <VocabGenerator />
          </TabsContent>
          
          <TabsContent value="writing">
            <WritingAssessor />
          </TabsContent>
        </Tabs>
        
        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>Powered by Google Gemini API | © {new Date().getFullYear()} AI Vocab Enhancer</p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
