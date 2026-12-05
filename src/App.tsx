/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BentoFeaturesSection } from './components/BentoFeaturesSection';
import { HeroSection } from './components/HeroSection';
import { InteractiveDemoSection } from './components/InteractiveDemoSection';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { ProductRevealSection } from './components/ProductRevealSection';
import { SpecsPricingSection } from './components/SpecsPricingSection';
import { FinishName, TierKey } from './data/solsticeData';

export default function App() {
  const [selectedTier, setSelectedTier] = useState<TierKey>('sensor');
  const [selectedFinish, setSelectedFinish] = useState<FinishName>('Matte Charcoal');
  const [quantity, setQuantity] = useState<number>(1);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <Navbar onGetSolstice={() => setDrawerOpen(true)} />

      <main className="flex-1 flex flex-col">
        <HeroSection />
        <ProductRevealSection />
        <div className="border-t border-border">
          <InteractiveDemoSection />
        </div>
        <BentoFeaturesSection />
        <div className="border-t border-border">
          <SpecsPricingSection
            selectedTier={selectedTier}
            selectedFinish={selectedFinish}
            quantity={quantity}
            onSelectTier={setSelectedTier}
            onSelectFinish={setSelectedFinish}
            onChangeQuantity={setQuantity}
            onOpenOrderDrawer={() => setDrawerOpen(true)}
          />
        </div>
      </main>

      <OrderDrawer
        open={drawerOpen}
        selectedTier={selectedTier}
        selectedFinish={selectedFinish}
        quantity={quantity}
        onSelectTier={setSelectedTier}
        onSelectFinish={setSelectedFinish}
        onChangeQuantity={setQuantity}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
