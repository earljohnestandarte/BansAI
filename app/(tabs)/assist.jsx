import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';

import Tab1 from '@/components/assistTab1';
import Tab2 from '@/components/assistTab2';
import Tab3 from '@/components/assistTab3';

export default function AssistScreenWrapper() {
  const [currentTab, setCurrentTab] = useState(1);

  useFocusEffect(
    useCallback(() => {
      setCurrentTab(1);
    }, [])
  );

  const goToNextTab = () => {
    setCurrentTab((prev) => prev + 1);
  };

  return (
    <>
      {currentTab === 1 && <Tab1 onComplete={goToNextTab} />}
      {currentTab === 2 && <Tab2 onComplete={goToNextTab} />}
      {currentTab === 3 && <Tab3 />}
    </>
  );
}
