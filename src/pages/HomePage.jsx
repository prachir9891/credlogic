import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { AndroidKeysSection } from '../components/AndroidKeysSection';
import { IPhoneKeysShowcase } from '../components/IPhoneKeysShowcase';
import { AndroidTvShowcase } from '../components/AndroidTvShowcase';
import { EvScooterSection } from '../components/EvScooterSection';
import { GoogleDlcSection } from '../components/GoogleDlcSection';
import { AboutSection } from '../components/AboutSection';
import { WhiteLabelSection } from '../components/WhiteLabelSection';
import { FaqSection } from '../components/FaqSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AndroidKeysSection />
      <IPhoneKeysShowcase embedded />
      <AndroidTvShowcase embedded />
      <EvScooterSection />
      <GoogleDlcSection />
      <AboutSection />
      <WhiteLabelSection />
      <FaqSection />
    </>
  );
}
