import { createFileRoute } from "@tanstack/react-router";
import { MarketingSite } from "../components/Site";
import { CONFIG } from "../config";
export const Route=createFileRoute("/")({
 head:()=>({meta:[
  {title:"Self Marketer AI | Grow Your Business With AI"},
  {name:"description",content:"Simple AI-powered marketing guides and done-for-you growth systems for local businesses in Pakistan."},
  {property:"og:title",content:"Self Marketer AI | Grow Your Business With AI"},
  {property:"og:description",content:"Learn to get more customers using AI with our handbook, or let us do it all for you."},
  {property:"og:type",content:"website"},
  {property:"og:image",content:"https://selfmarketer.genrationz.com/logo.png"},{name:"twitter:image",content:"https://selfmarketer.genrationz.com/logo.png"},{name:"twitter:card",content:"summary_large_image"}
 ],links:[{rel:"canonical",href:CONFIG.siteUrl}]}),
 component:()=> <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([
  {"@context":"https://schema.org","@type":"Organization",name:"Self Marketer AI",url:CONFIG.siteUrl,email:CONFIG.email,parentOrganization:{"@type":"Organization",name:"Genrationz LLC"},logo:"https://selfmarketer.genrationz.com/logo.png"},
  {"@context":"https://schema.org","@type":"Product",name:"The Self Marketer AI Handbook",description:"A practical digital handbook for local businesses.",offers:{"@type":"Offer",price:"1000",priceCurrency:"PKR",availability:"https://schema.org/InStock"}}
 ])}}/><MarketingSite/></>
});