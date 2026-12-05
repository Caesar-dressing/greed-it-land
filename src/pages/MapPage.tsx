import { LocationList } from '@/components/map/LocationList'
import { ParkMapViewer } from '@/components/map/ParkMapViewer'
import { StationPhotoHints } from '@/components/map/StationPhotoHints'
import { SectionHeader } from '@/components/ui/SectionHeader'

export function MapPage() {
  return (
    <div>
      <SectionHeader index="04" enTitle="MAP" zhTitle="園區地圖" metaRight="西湖渡假村" tone="ink" />
      <section className="border-b border-ink bg-paper px-4 py-5">
        <ParkMapViewer />
      </section>
      <StationPhotoHints />
      <LocationList />
    </div>
  )
}
