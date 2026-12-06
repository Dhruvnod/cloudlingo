import { BottomNav } from './components/Chrome';
import { useRoute } from './router';
import { LessonScreen } from './screens/LessonScreen';
import { PathScreen } from './screens/PathScreen';
import { PracticeScreen } from './screens/PracticeScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { ReviewScreen } from './screens/ReviewScreen';
import { ProgressProvider } from './state/ProgressContext';

function Screens() {
  const route = useRoute();
  if (route.name === 'lesson') return <LessonScreen lessonId={route.id} />;
  if (route.name === 'practice') return <PracticeScreen unitId={route.unitId} />;
  return (
    <>
      {route.name === 'path' && <PathScreen />}
      {route.name === 'review' && <ReviewScreen />}
      {route.name === 'progress' && <ProgressScreen />}
      <BottomNav route={route} />
    </>
  );
}

export function App() {
  return (
    <ProgressProvider>
      <Screens />
    </ProgressProvider>
  );
}
