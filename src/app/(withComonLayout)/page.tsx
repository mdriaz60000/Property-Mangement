import HeroSections from "@/components/modules/HeroSections"
import PricingPage from "@/components/modules/Priceing"
import Services from "@/components/modules/Services"
import Tools from "@/components/modules/Tools"
import Trust from "@/components/modules/Trust"


export default function Page() {
  return (
    <div className="">
<HeroSections></HeroSections>
<Trust></Trust>
<Services></Services>
<PricingPage></PricingPage>
<Tools></Tools>
    </div>
  )
}
