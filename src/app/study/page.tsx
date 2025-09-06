import { ResearchAssistant } from '@/components/ai/research-assistant';
import { DigitalNotebook } from '@/components/study/digital-notebook';

export default function StudyPage() {
  return (
    <div className="flex flex-col gap-8 h-full">
        <DigitalNotebook />
        <ResearchAssistant />
    </div>
  );
}
