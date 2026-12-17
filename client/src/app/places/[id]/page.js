import { Suspense } from 'react';
import PlaceDetailClient from '@/components/places/PlaceDetailClient';

async function PlaceDetailContent({ params }) {
  const { id } = await params;
  return <PlaceDetailClient id={id} />;
}

export default function PlaceDetailPage({ params }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4FBF6] text-[#0B2415]">
      <main className="flex-grow mx-auto w-full max-w-7xl px-6 pt-10 pb-20">
        <Suspense
          fallback={
            <div className="mt-6 rounded-[20px] bg-white border border-emerald-900/10 p-8 text-center shadow-sm">
              <p className="text-sm font-medium text-[#3C5446]">Loading place details...</p>
            </div>
          }
        >
          <PlaceDetailContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}