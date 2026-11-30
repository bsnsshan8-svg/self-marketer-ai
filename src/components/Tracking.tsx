import { useEffect } from "react";
import { CONFIG } from "../config";
import { setupTracking, saveUtm } from "../lib/tracking";
export function Tracking(){useEffect(()=>{saveUtm();setupTracking(CONFIG.metaPixelId,CONFIG.googleTagId);},[]);return null;}