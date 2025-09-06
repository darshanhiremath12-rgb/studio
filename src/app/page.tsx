import { ScriptwritingCoPilot } from '@/components/ai/scriptwriting-copilot';
import { ResearchAssistant } from '@/components/ai/research-assistant';
import { DeepWorkTimer } from '@/components/productivity/deep-work-timer';
import { DistractionBlocker } from '@/components/productivity/distraction-blocker';
import { IdeaCaptureBoard } from '@/components/content/idea-capture-board';
import { TodoList } from '@/components/dashboard/todo-list';

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))'}}>
        <div className="xl:col-span-2 min-h-[300px]">
            <ScriptwritingCoPilot />
        </div>
        <div className="flex flex-col gap-6 min-h-[300px]">
            <DeepWorkTimer />
        </div>
        <div className="min-h-[300px]">
             <IdeaCaptureBoard />
        </div>
        <div className="flex flex-col gap-6 min-h-[300px]">
            <TodoList />
        </div>
        <div className="xl:col-span-1 min-h-[300px]">
            <ResearchAssistant />
        </div>
        <div className="min-h-[300px]">
            <DistractionBlocker />
        </div>
    </div>
  );
}
