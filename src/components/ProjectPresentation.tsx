
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Presentation } from "lucide-react";

interface Slide {
  title: string;
  content: string[];
}

const slides: Slide[] = [
  {
    title: "AI Vocab Enhancer",
    content: [
      "An intelligent vocabulary enhancement tool powered by Google Gemini AI",
      "Helps users improve their language skills through interactive features",
      "Modern, user-friendly interface with real-time feedback"
    ]
  },
  {
    title: "Key Features",
    content: [
      "Smart Word Generation: Get new vocabulary words with definitions and examples",
      "Writing Assessment: Receive detailed grammar and style feedback",
      "Difficulty Levels: Choose between easy, medium, and hard vocabulary",
      "Instant Feedback: Get scores and improvement suggestions in real-time"
    ]
  },
  {
    title: "How It Works",
    content: [
      "1. Generate Words: Click to get new vocabulary words with context",
      "2. Writing Assessment: Enter text to receive comprehensive feedback",
      "3. Improvement Tracking: Monitor your progress with detailed scores",
      "4. Learn from Examples: Study usage examples and synonyms"
    ]
  },
  {
    title: "Future Scope",
    content: [
      "Personalized Learning Paths based on user performance",
      "Vocabulary Quiz Games and Challenges",
      "Progress Tracking Dashboard",
      "Mobile App Development",
      "Integration with Language Learning Platforms"
    ]
  }
];

const ProjectPresentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <Card className="max-w-4xl mx-auto p-8 my-8">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Presentation className="w-6 h-6" />
        <h2 className="text-2xl font-bold text-center">Project Overview</h2>
      </div>

      <div className="min-h-[400px] flex flex-col justify-between">
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-primary">
            {slides[currentSlide].title}
          </h3>
          <ul className="space-y-4">
            {slides[currentSlide].content.map((point, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between mt-8">
          <Button
            variant="outline"
            onClick={previousSlide}
            disabled={currentSlide === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            {currentSlide + 1} / {slides.length}
          </span>
          <Button
            variant="outline"
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ProjectPresentation;
