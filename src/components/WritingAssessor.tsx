
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { BookText } from "lucide-react";
import { geminiService } from "@/services/geminiService";
import { WritingAssessment } from "@/utils/types";

const WritingAssessor = () => {
  const [text, setText] = useState("");
  const [assessment, setAssessment] = useState<WritingAssessment | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAssessWriting = async () => {
    setLoading(true);
    try {
      const result = await geminiService.assessWriting(text);
      if (result) {
        setAssessment(result);
      }
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <Card className="vocab-card w-full">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <BookText className="w-6 h-6" />
          Writing Assessment
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <Textarea 
          placeholder="Enter your text here to assess grammar and style..."
          className="min-h-[150px]"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={loading}
        />
        
        {assessment && (
          <div className="space-y-6 pt-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Grammar Score</span>
                <span className="font-bold">{assessment.score}/100</span>
              </div>
              <Progress 
                value={assessment.score} 
                className="h-2" 
                indicatorClassName={`score-meter ${getScoreColor(assessment.score)}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">Feedback</h3>
              <p className="text-muted-foreground">{assessment.feedback}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-lg font-medium mb-2 text-green-600">Strengths</h3>
                <ul className="list-disc pl-5 space-y-1">
                  {assessment.strengths.map((strength, index) => (
                    <li key={index} className="text-sm">{strength}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-2 text-yellow-600">Areas to Improve</h3>
                <ul className="list-disc pl-5 space-y-1">
                  {assessment.areasToImprove.map((area, index) => (
                    <li key={index} className="text-sm">{area}</li>
                  ))}
                </ul>
              </div>
            </div>
            
            <Separator />
            
            <div>
              <h3 className="text-lg font-medium mb-2">Suggestions</h3>
              <ul className="space-y-2">
                {assessment.suggestions.map((suggestion, index) => (
                  <li key={index} className="p-2 bg-blue-50 rounded-md text-sm">{suggestion}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
      
      <CardFooter>
        <Button 
          onClick={handleAssessWriting} 
          className="w-full" 
          disabled={loading || !text || !geminiService.hasApiKey()}
        >
          {loading ? "Analyzing..." : "Assess My Writing"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default WritingAssessor;
