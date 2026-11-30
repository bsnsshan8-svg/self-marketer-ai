import { createFileRoute } from "@tanstack/react-router";
import { MarketingSite } from "../components/Site";
import { CONFIG } from "../config";
export const Route=createFileRoute("/")({
 head:()=>({meta:[
  {title:"Self Marketer AI | Get Found on Google and Get More Customers in Pakistan"},
  {name:"description",content:"Simple AI-powered marketing guides and done-for-you growth systems for local businesses in Pakistan."},
  {property:"og:title",content:"Self Marketer AI | Get Found on Google"},
  {property:"og:description",content:"Learn to get found on Google and get more customers, or let us build the system for you."},
  {property:"og:type",content:"website"},
  {property:"og:image",content:"https://self-marketer-spark.lovable.app/logo.png"},{name:"twitter:image",content:"https://self-marketer-spark.lovable.app/logo.png"},{name:"twitter:card",content:"summary_large_image"}
 ],links:[{rel:"canonical",href:CONFIG.siteUrl}]}),
 component:()=> <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([
  {"@context":"https://schema.org","@type":"Organization",name:"Self Marketer AI",url:CONFIG.siteUrl,email:CONFIG.email,parentOrganization:{"@type":"Organization",name:"Genrationz LLC"},logo:"https://self-marketer-spark.lovable.app/logo.png"},
  {"@context":"https://schema.org","@type":"Product",name:"The Self Marketer AI Handbook",description:"A practical digital handbook for local businesses.",offers:{"@type":"Offer",price:"1000",priceCurrency:"PKR",availability:"https://schema.org/InStock"}}
 ])}}/><MarketingSite/></>
});