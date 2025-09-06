import { ScriptwritingCoPilot } from '@/components/ai/scriptwriting-copilot';
import { ResearchAssistant } from '@/components/ai/research-assistant';
import { DeepWorkTimer } from '@/components/productivity/deep-work-timer';
import { DistractionBlocker } from '@/components/productivity/distraction-blocker';
import { IdeaCaptureBoard } from '@/components/content/idea-capture-board';
import { MotivationalQuote } from '@/components/dashboard/motivational-quote';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Let's create something amazing today.</p>
      </header>
      
      <MotivationalQuote />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
            <ScriptwritingCoPilot />
        </div>
        <DeepWorkTimer />
        <IdeaCaptureBoard />
        <div className="xl:col-span-2">
            <ResearchAssistant />
        </div>
        <DistractionBlocker />
      </div>
    </div>
  );
}
