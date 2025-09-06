import { ResearchAssistant } from '@/components/ai/research-assistant';
import { DigitalNotebook } from '@/components/study/digital-notebook';

export default function StudyPage() {
  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 flex-grow" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))'}}>
        <div className="lg:col-span-3 h-full min-h-[300px]">
            <DigitalNotebook />
        </div>
        <div className="lg:col-span-2 h-full min-h-[300px]">
            <ResearchAssistant />
        </div>
      </div>
    </div>
  );
}
