import { About } from '../components/sections/About';
import { Education } from '../components/sections/Education';
import { Principles } from '../components/sections/Principles';
import { Value } from '../components/sections/Value';
import { CV } from '../components/sections/CV';

export function AboutPage() {
  return (
    <>
      <About withPhotos />
      <Education />
      <Principles />
      <Value />
      <CV />
    </>
  );
}
