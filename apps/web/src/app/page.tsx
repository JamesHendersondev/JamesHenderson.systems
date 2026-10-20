import { ArsenalSection, DashboardContainer, HeroSection } from '@/features/dashboard';

const HomePage = () => {
  return (
    <DashboardContainer>
      <HeroSection />
      <ArsenalSection />
    </DashboardContainer>
  );
};

export default HomePage;
