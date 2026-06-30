import React from 'react';
import TimerCard from '../components/TimerCard';
import TagInput from '../components/TagInput';
import SoundSelector from '../components/SoundSelector';
import ReflectionModal from '../components/ReflectionModal';

const TimerPage = () => {
  return (
    <div className="flex flex-col space-y-6 w-full items-center">
      {/* Visual countdown progress */}
      <TimerCard />
      
      {/* Zero-friction task tagging */}
      <TagInput />
      
      {/* Ambient loops player */}
      <SoundSelector />
      
      {/* End of day logs popups */}
      <ReflectionModal />
    </div>
  );
};

export default TimerPage;
