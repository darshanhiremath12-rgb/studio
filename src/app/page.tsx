import { ScriptwritingCoPilot } from '@/components/ai/scriptwriting-copilot';
import { ResearchAssistant } from '@/components/ai/research-assistant';
import { DeepWorkTimer } from '@/components/productivity/deep-work-timer';
import { DistractionBlocker } from '@/components/productivity/distraction-blocker';
import { IdeaCaptureBoard } from '@/components/content/idea-capture-board';
import { TodoList } from '@/components/dashboard/todo-list';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-extrabold tracking-tighter">Command Center</h1>
        <p className="text-muted-foreground mt-2">Welcome back, here's your snapshot for today.</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))'}}>
          <div className="lg:col-span-2 min-h-[400px]">
              <ScriptwritingCoPilot />
          </div>
          <div className="flex flex-col gap-8 min-h-[400px]">
              <DeepWorkTimer />
          </div>
          <div className="min-h-[400px]">
               <IdeaCaptureBoard />
          </div>
          <div className="flex flex-col gap-8 min-h-[400px]">
              <TodoList />
          </div>
          <div className="lg:col-span-1 min-h-[400px]">
              <ResearchAssistant />
          </div>
          <div className="min-h-[400px]">
              <DistractionBlocker />
          </div>
      </div>
    </div>
  );
}
