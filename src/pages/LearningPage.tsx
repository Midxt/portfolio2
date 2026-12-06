import { Learning } from '../components/sections/Learning';
import { Exploring } from '../components/sections/Exploring';
import { Approach } from '../components/sections/Approach';
import { TechnicalResearch } from '../components/sections/TechnicalResearch';

export function LearningPage() {
  return (
    <>
      <Learning />
      <TechnicalResearch />
      <Exploring />
      <Approach />
    </>
  );
}
