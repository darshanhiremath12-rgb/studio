import { ResearchAssistant } from '@/components/ai/research-assistant';
import { DigitalNotebook } from '@/components/study/digital-notebook';

export default function StudyPage() {
  return (
    <div className="flex flex-col gap-8 h-full">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Study Zone</h1>
        <p className="text-muted-foreground mt-1">Your dedicated space for academic deep work.</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 flex-grow">
        <div className="lg:col-span-3 h-full">
            <DigitalNotebook />
        </div>
        <div className="lg:col-span-2 h-full">
            <ResearchAssistant />
        </div>
      </div>
    </div>
  );
}
