import { andhraPradeshData } from "./states/andhra-pradesh";
import { arunachalPradeshData } from "./states/arunachal-pradesh";
import { assamData } from "./states/assam";
import { biharData } from "./states/bihar";
import { chandigarhData } from "./states/chandigarh";
import { chhattisgarhData } from "./states/chhattisgarh";
import { dadraNagarHaveliDamanDiuData } from "./states/dadra-nagar-haveli-daman-diu";
import { delhiData } from "./states/delhi";
import { goaData } from "./states/goa";
import { gujaratData } from "./states/gujarat";
import { haryanaData } from "./states/haryana";
import { himachalPradeshData } from "./states/himachal-pradesh";
import { jammuKashmirData } from "./states/jammu-kashmir";
import { jharkhandData } from "./states/jharkhand";
import { karnatakaData } from "./states/karnataka";
import { keralaData } from "./states/kerala";
import { ladakhData } from "./states/ladakh";
import { madhyaPradeshData } from "./states/madhya-pradesh";
import { maharashtraData } from "./states/maharashtra";
import { manipurData } from "./states/manipur";
import { meghalayaData } from "./states/meghalaya";
import { mizoramData } from "./states/mizoram";
import { nagalandData } from "./states/nagaland";
import { odishaData } from "./states/odisha";
import { puducherryData } from "./states/puducherry";
import { punjabData } from "./states/punjab";
import { rajasthanData } from "./states/rajasthan";
import { sikkimData } from "./states/sikkim";
import { tamilNaduData } from "./states/tamil-nadu";
import { telanganaData } from "./states/telangana";
import { tripuraData } from "./states/tripura";
import { uttarPradeshData } from "./states/uttar-pradesh";
import { uttarakhandData } from "./states/uttarakhand";
import { westBengalData } from "./states/west-bengal";
import type { StatePageData } from "./types";

export const STATE_PAGES: Record<string, StatePageData> = {
  "andhra-pradesh": andhraPradeshData,
  "arunachal-pradesh": arunachalPradeshData,
  "assam": assamData,
  "bihar": biharData,
  "chandigarh": chandigarhData,
  "chhattisgarh": chhattisgarhData,
  "dadra-nagar-haveli-daman-diu": dadraNagarHaveliDamanDiuData,
  "delhi": delhiData,
  "goa": goaData,
  "gujarat": gujaratData,
  "haryana": haryanaData,
  "himachal-pradesh": himachalPradeshData,
  "jammu-kashmir": jammuKashmirData,
  "jharkhand": jharkhandData,
  "karnataka": karnatakaData,
  "kerala": keralaData,
  "ladakh": ladakhData,
  "madhya-pradesh": madhyaPradeshData,
  "maharashtra": maharashtraData,
  "manipur": manipurData,
  "meghalaya": meghalayaData,
  "mizoram": mizoramData,
  "nagaland": nagalandData,
  "odisha": odishaData,
  "puducherry": puducherryData,
  "punjab": punjabData,
  "rajasthan": rajasthanData,
  "sikkim": sikkimData,
  "tamil-nadu": tamilNaduData,
  "telangana": telanganaData,
  "tripura": tripuraData,
  "uttar-pradesh": uttarPradeshData,
  "uttarakhand": uttarakhandData,
  "west-bengal": westBengalData,
};

export const STATE_SLUGS = Object.keys(STATE_PAGES);

export const getStatePage = (slug: string): StatePageData | undefined => STATE_PAGES[slug];
