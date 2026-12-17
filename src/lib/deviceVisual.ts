import type { Device } from './supabase';
import iphoneDuoPhoto from '../assets/images/photo_iphone_duo_1797534944320.jpg';
import iphone18ProPhoto from '../assets/images/photo_iphone_18_pro_clean_1797534942250.jpg';
import iphone18AirPhoto from '../assets/images/photo_iphone_18_air_1797534757249.jpg';
import iphone18BasePhoto from '../assets/images/photo_iphone_18_clean_1797534944854.jpg';
import iphone18ePhoto from '../assets/images/photo_iphone_18e_single_1797534757865.jpg';
import iphone17ProOrangePhoto from '../assets/images/photo_iphone_17_pro_apple_1797533627113.jpg';
import iphoneProPhoto from '../assets/images/photo_iphone_lineup_1797533090167.jpg';
import iphone11ProPhoto from '../assets/images/photo_iphone_11_pro_rounded_1797535250308.jpg';
import iphoneNotchProPhoto from '../assets/images/photo_iphone_11_13_pro_notch_1797534235263.jpg';
import iphoneAirPhoto from '../assets/images/photo_iphone_air_v2_1797533778891.jpg';
import iphone16ePhoto from '../assets/images/photo_iphone_16e_single_1797533778503.jpg';
import iphone1617BasePhoto from '../assets/images/photo_iphone_16_17_apple_1797533627351.jpg';
import iphone15DiagPhoto from '../assets/images/photo_iphone_13_14_15_diag_1797533422746.jpg';
import iphone1314NotchPhoto from '../assets/images/photo_iphone_13_14_notch_1797533781427.jpg';
import iphone12SquarePhoto from '../assets/images/photo_iphone_11_12_square_1797533779901.jpg';
import iphone11RoundedPhoto from '../assets/images/photo_iphone_11_rounded_1797534233591.jpg';
import iphoneXrPhoto from '../assets/images/photo_iphone_xr_single_1797533780079.jpg';
import iphoneXXsOvalPhoto from '../assets/images/photo_iphone_x_xs_oval_1797533779854.jpg';
import iphoneClassicPhoto from '../assets/images/photo_iphone_classic_se_1797533202254.jpg';
import samsungUltraPhoto from '../assets/images/photo_samsung_galaxy_1797533090769.jpg';
import samsungRoundedPhoto from '../assets/images/photo_samsung_s_rounded_1797533202143.jpg';
import samsungA56PillPhoto from '../assets/images/photo_samsung_a56_pill_1797534518184.jpg';
import samsungIslandPhoto from '../assets/images/photo_samsung_classic_island_1797533977418.jpg';
import samsungS20A53Photo from '../assets/images/photo_samsung_s20_a52_a53_1797534517035.jpg';
import samsungLegacyPhoto from '../assets/images/photo_samsung_legacy_s9_s10_j6_1797533977499.jpg';
import samsungS9J6Photo from '../assets/images/photo_samsung_s9_j6_classic_1797534237077.jpg';
import samsungFlipPhoto from '../assets/images/photo_samsung_z_flip_branded_1797534520131.jpg';
import xiaomiUltraPhoto from '../assets/images/photo_xiaomi_oneplus_1797533092875.jpg';
import xiaomiLeicaSquarePhoto from '../assets/images/photo_xiaomi_14_15_leica_1797534515897.jpg';
import redmiNote14Photo from '../assets/images/photo_redmi_note14_pro_center_1797534517241.jpg';
import redmiNote13Photo from '../assets/images/photo_redmi_note13_classic_1797534516376.jpg';
import pocoPhoto from '../assets/images/photo_poco_series_1797533625514.jpg';
import oneplusPhoto from '../assets/images/photo_oneplus_flagship_1797533423614.jpg';
import huaweiPuraPhoto from '../assets/images/photo_huawei_pura_triangle_1797533202513.jpg';
import huaweiMate40Photo from '../assets/images/photo_huawei_mate40_ring_1797534234978.jpg';
import huaweiPMatePhoto from '../assets/images/photo_huawei_p_mate_1797533625464.jpg';
import honorMagicPhoto from '../assets/images/photo_honor_magic_1797533626653.jpg';
import honorMagicLitePhoto from '../assets/images/photo_honor_magic_lite_halo_1797534234479.jpg';
import honorX8bPhoto from '../assets/images/photo_honor_x8b_square_1797534236378.jpg';
import honor200Photo from '../assets/images/photo_honor_200_oval_1797533976345.jpg';
import honorMidPhoto from '../assets/images/photo_honor_mid_ring_1797533977072.jpg';
import googlePixel9Photo from '../assets/images/photo_google_pixel_9_1797533424131.jpg';
import googlePixel8Photo from '../assets/images/photo_google_pixel_8_visor_1797533977712.jpg';
import motorolaEdgePhoto from '../assets/images/photo_motorola_edge_v2_1797533624646.jpg';
import motorolaRazrPhoto from '../assets/images/photo_motorola_razr_flip_1797533980266.jpg';

export interface DeviceVisualSpec {
  photoSrc: string;
  finishLabel: string;
}

export function getDeviceVisual(device: Device): DeviceVisualSpec {
  const brand = device.brands.name.toLowerCase();
  const name = device.name.toLowerCase();

  if (name.includes('razr')) {
    return {
      photoSrc: motorolaRazrPhoto,
      finishLabel: 'Motorola Razr · Nagy külső kijelzős hajtható',
    };
  }

  if (name.includes('flip')) {
    return {
      photoSrc: samsungFlipPhoto,
      finishLabel: 'Samsung Galaxy Z Flip · Mappás külső kijelző',
    };
  }

  if (brand === 'apple') {
    if (name.includes('duo') || name.includes('fold')) {
      return {
        photoSrc: iphoneDuoPhoto,
        finishLabel: 'Natúr titán Duo · Kétkijelzős hajtható',
      };
    }

    if (name.includes('18 pro')) {
      return {
        photoSrc: iphone18ProPhoto,
        finishLabel: 'Mélybordó titán · Széles Pro kamerasziget',
      };
    }

    if (name.includes('18 air')) {
      return {
        photoSrc: iphone18AirPhoto,
        finishLabel: 'Pezsgőarany Air · Ultravékony kamerasáv',
      };
    }

    if (name.includes('18e')) {
      return {
        photoSrc: iphone18ePhoto,
        finishLabel: 'Hófehér · Egylencsés 48 MP · Dynamic Island',
      };
    }

    if (name.includes('18')) {
      return {
        photoSrc: iphone18BasePhoto,
        finishLabel: 'Zsályazöld · Függőleges dupla kamera',
      };
    }

    if (
      name.includes('6s') ||
      name.includes('se (') ||
      name.includes('iphone 7') ||
      name.includes('iphone 8')
    ) {
      return {
        photoSrc: iphoneClassicPhoto,
        finishLabel: 'Klasszikus Touch ID · Egylencsés kivitel',
      };
    }

    if (name.includes('xr')) {
      return {
        photoSrc: iphoneXrPhoto,
        finishLabel: 'Színes üveg hátlap · Egylencsés kamera',
      };
    }

    if (name.includes('iphone xs') || name === 'iphone x') {
      return {
        photoSrc: iphoneXXsOvalPhoto,
        finishLabel: 'Acél keret · Ovális dupla kamera',
      };
    }

    if (name.includes('air')) {
      return {
        photoSrc: iphoneAirPhoto,
        finishLabel: 'Ultravékony Air · Vízszintes kamerasáv',
      };
    }

    if (name.includes('16e')) {
      return {
        photoSrc: iphone16ePhoto,
        finishLabel: 'Matt fekete · Egylencsés 48 MP',
      };
    }

    if (name.includes('17 pro')) {
      return {
        photoSrc: iphone17ProOrangePhoto,
        finishLabel: 'Kozmikus narancs · Széles kamerasziget',
      };
    }

    if (name.includes('11 pro')) {
      return {
        photoSrc: iphone11ProPhoto,
        finishLabel: 'Éjzöld lekerekített acél · Tripla kamera · Notch',
      };
    }

    if (
      name.includes('12 pro') ||
      name.includes('13 pro')
    ) {
      return {
        photoSrc: iphoneNotchProPhoto,
        finishLabel: 'Szögletes acél Pro · Tripla kamera · Notch kijelző',
      };
    }

    if (name.includes('pro')) {
      return {
        photoSrc: iphoneProPhoto,
        finishLabel: 'Titán / Acél Pro · Tripla kamera · Dynamic Island',
      };
    }

    if (name.includes('15')) {
      return {
        photoSrc: iphone15DiagPhoto,
        finishLabel: 'Átlós dupla kamera · Dynamic Island',
      };
    }

    if (name.includes('13') || name.includes('14')) {
      return {
        photoSrc: iphone1314NotchPhoto,
        finishLabel: 'Átlós dupla kamera · Notch kijelző',
      };
    }

    if (name.includes('11')) {
      return {
        photoSrc: iphone11RoundedPhoto,
        finishLabel: 'Lekerekített alumínium · Függőleges dupla kamera',
      };
    }

    if (name.includes('12')) {
      return {
        photoSrc: iphone12SquarePhoto,
        finishLabel: 'Szögletes alumínium · Függőleges dupla kamera',
      };
    }

    return {
      photoSrc: iphone1617BasePhoto,
      finishLabel: 'Függőleges dupla kamera · Dynamic Island',
    };
  }

  if (brand === 'samsung') {
    if (name.includes('ultra')) {
      return {
        photoSrc: samsungUltraPhoto,
        finishLabel: 'Galaxy Ultra · S Pen + 4 kamera',
      };
    }

    if (name.includes('a56')) {
      return {
        photoSrc: samsungA56PillPhoto,
        finishLabel: 'Galaxy A56 · Fekete kapszula kamerasziget',
      };
    }

    if (name.includes('s9') || name.includes('j6')) {
      return {
        photoSrc: samsungS9J6Photo,
        finishLabel: 'Klasszikus Galaxy · Egylencsés hátlapi ujjlenyomat-olvasóval',
      };
    }

    if (name.includes('s10')) {
      return {
        photoSrc: samsungLegacyPhoto,
        finishLabel: 'Galaxy S10 · Vízszintes kamerasáv',
      };
    }

    if (name.includes('s21') || name.includes('s22')) {
      return {
        photoSrc: samsungIslandPhoto,
        finishLabel: 'Galaxy S21/S22 · Sarokra simuló fém kamerasziget',
      };
    }

    if (
      name.includes('s20') ||
      name.includes('a50') ||
      name.includes('a52') ||
      name.includes('a53')
    ) {
      return {
        photoSrc: samsungS20A53Photo,
        finishLabel: /\ba\d+/.test(name)
          ? 'Galaxy A50/A52/A53 · Négyzetes kamerasziget'
          : 'Galaxy S20 · Téglalap kamerasziget',
      };
    }

    return {
      photoSrc: samsungRoundedPhoto,
      finishLabel: /\ba\d+/.test(name)
        ? 'Galaxy A különálló lencsés kivitel'
        : 'Galaxy S különálló lencsés kivitel',
    };
  }

  if (brand === 'honor') {
    if (name.includes('lite')) {
      return {
        photoSrc: honorMagicLitePhoto,
        finishLabel: 'Honor Magic6 Lite · Gyűrűs kamerakeret',
      };
    }

    if (name.includes('x8b')) {
      return {
        photoSrc: honorX8bPhoto,
        finishLabel: 'Honor X8b · Négyzetes tripla kamera',
      };
    }

    if (name.includes('200')) {
      return {
        photoSrc: honor200Photo,
        finishLabel: 'Honor 200 · Ovális kamerasziget',
      };
    }

    if (name.includes('magic')) {
      return {
        photoSrc: honorMagicPhoto,
        finishLabel: 'Honor Magic Pro · Kerek kameramodul',
      };
    }

    return {
      photoSrc: honorMidPhoto,
      finishLabel: 'Honor 90 · Dupla gyűrűs kamera',
    };
  }

  if (brand === 'xiaomi') {
    if (name.includes('ultra')) {
      return {
        photoSrc: xiaomiUltraPhoto,
        finishLabel: 'Xiaomi Ultra · Kerek Leica kameramodul',
      };
    }

    if (name.includes('poco')) {
      return {
        photoSrc: pocoPhoto,
        finishLabel: 'POCO széria',
      };
    }

    if (name.includes('note 14')) {
      return {
        photoSrc: redmiNote14Photo,
        finishLabel: 'Redmi Note 14 Pro · 200 MP kamerasziget',
      };
    }

    if (name.includes('redmi')) {
      return {
        photoSrc: redmiNote13Photo,
        finishLabel: 'Redmi Note széria',
      };
    }

    return {
      photoSrc: xiaomiLeicaSquarePhoto,
      finishLabel: 'Xiaomi Leica négyzetes kamerasziget',
    };
  }

  if (brand === 'oneplus') {
    return {
      photoSrc: oneplusPhoto,
      finishLabel: name.includes('nord') ? 'OnePlus Nord széria' : 'OnePlus Hasselblad széria',
    };
  }

  if (brand === 'huawei') {
    if (name.includes('pura')) {
      return {
        photoSrc: huaweiPuraPhoto,
        finishLabel: 'Huawei Pura 70 · Háromszög kamerasziget',
      };
    }

    if (name.includes('mate')) {
      return {
        photoSrc: huaweiMate40Photo,
        finishLabel: 'Huawei Mate 40 Pro · Kerek Space Ring modul',
      };
    }

    return {
      photoSrc: huaweiPMatePhoto,
      finishLabel: 'Huawei P / Nova széria',
    };
  }

  if (brand === 'google') {
    if (name.includes('pixel 9')) {
      return {
        photoSrc: googlePixel9Photo,
        finishLabel: 'Google Pixel 9 · Lebegő kamerasáv',
      };
    }

    return {
      photoSrc: googlePixel8Photo,
      finishLabel: 'Google Pixel 7–8 · Teljes szélességű kamerasáv',
    };
  }

  return {
    photoSrc: motorolaEdgePhoto,
    finishLabel: name.includes('moto g') ? 'Motorola Moto G széria' : 'Motorola Edge széria',
  };
}
