
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { geminiService } from "@/services/geminiService";
import { Word } from "@/utils/types";

const VocabGenerator = () => {
  const [word, setWord] = useState<Word | null>(null);
  const [loading, setLoading] = useState(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');

  const handleGenerateWord = async () => {
    setLoading(true);
    try {
      const newWord = await geminiService.generateWord(difficulty);
      if (newWord) {
        setWord(newWord);
      }
    } finally {
      setLoading(false);
    }
  };

  const DifficultyBadge = ({ level }: { level: string }) => {
    const colorMap: Record<string, string> = {
      easy: "bg-green-100 text-green-800",
      medium: "bg-yellow-100 text-yellow-800",
      hard: "bg-red-100 text-red-800"
    };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorMap[level] || "bg-gray-100 text-gray-800"}`}>
        {level.charAt(0).toUpperCase() + level.slice(1)}
      </span>
    );
  };

  return (
    <Card className="vocab-card w-full">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center justify-between">
          <span>Vocabulary Enhancer</span>
          {word && <DifficultyBadge level={word.difficulty} />}
        </CardTitle>
        <CardDescription>
          Generate new words to expand your vocabulary
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="medium" className="mb-6" onValueChange={(value) => setDifficulty(value as 'easy' | 'medium' | 'hard')}>
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="easy">Easy</TabsTrigger>
            <TabsTrigger value="medium">Medium</TabsTrigger>
            <TabsTrigger value="hard">Hard</TabsTrigger>
          </TabsList>
        </Tabs>
        
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-8 w-2/3" />
          </div>
        ) : word ? (
          <div className="space-y-4">
            <div>
              <h3 className="text-3xl font-bold text-accent">{word.word}</h3>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">Definition</h4>
              <p className="text-lg">{word.definition}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">Example</h4>
              <p className="text-lg italic">"{word.example}"</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">Synonyms</h4>
              <div className="flex flex-wrap gap-2 mt-1">
                {word.synonyms.map((synonym, index) => (
                  <span key={index} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                    {synonym}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-lg text-muted-foreground mb-4">
              Click the button below to generate a new vocabulary word
            </p>
          </div>
        )}
      </CardContent>
      
      <CardFooter>
        <Button 
          onClick={handleGenerateWord} 
          className="w-full" 
          disabled={loading || !geminiService.hasApiKey()}
        >
          {loading ? "Generating..." : "Generate New Word"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default VocabGenerator;
