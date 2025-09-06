import { ResearchAssistant } from '@/components/ai/research-assistant';
import { DigitalNotebook } from '@/components/study/digital-notebook';

export default function StudyPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-extrabold tracking-tighter">Study Zone</h1>
        <p className="text-muted-foreground mt-2">A dedicated space for deep focus and learning.</p>
      </header>
      <div className="flex flex-col gap-8">
        <DigitalNotebook />
        <ResearchAssistant />
      </div>
    </div>
  );
}
