import {useEffect, useState} from 'react';
import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import {MapPin, Navigation} from 'lucide-react';
import {SCHOOL_INFO, buildGoogleMapsDirectionsUrl} from '../config/siteConfig';

interface Coordinates {
  lat: number;
  lng: number;
}

function SchoolPinContent({position}: {position: Coordinates}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={SCHOOL_INFO.name}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#0A192F" borderColor="#FFFFFF" glyphColor="#FFFFFF" scale={1.15} />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-left font-sans text-[#1E293B]">
            <p className="text-sm font-semibold text-[#0A192F]">{SCHOOL_INFO.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#475569]">
              {SCHOOL_INFO.address.shortFormatted}
            </p>
            <p className="mt-1 text-xs font-medium text-[#0A192F]">
              Referência: {SCHOOL_INFO.address.reference}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapViewport({position}: {position: Coordinates}) {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return <MapFallbackCard />;
  }

  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-lg border border-slate-200 bg-[#F7F8FA] lg:h-[440px]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={position}
        defaultZoom={16}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{width: '100%', height: '100%'}}
      >
        <SchoolPinContent position={position} />
      </GoogleMap>
    </div>
  );
}

function MapFallbackCard() {
  return (
    <div className="flex h-[380px] w-full flex-col justify-between rounded-lg border border-slate-200 bg-[#F7F8FA] p-8 lg:h-[440px]">
      <div>
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#0A192F] text-white">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-medium text-[#0A192F]">
          {SCHOOL_INFO.name}
        </h3>
        <p className="mt-2 text-base leading-relaxed text-[#475569]">
          {SCHOOL_INFO.address.fullFormatted}
        </p>
        <p className="mt-2 text-sm text-[#475569]">
          Ponto de referência: {SCHOOL_INFO.address.reference}.
        </p>
      </div>
      <div>
        <a
          href={buildGoogleMapsDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-[#0A192F] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#112647]"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          <span>Como chegar no Google Maps</span>
        </a>
      </div>
    </div>
  );
}

export function SchoolMap({quotaExceeded}: {quotaExceeded: boolean}) {
  const [apiKey, setApiKey] = useState<string>('');
  const [coords, setCoords] = useState<Coordinates | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [failed, setFailed] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    async function loadMapData() {
      try {
        const [cfgRes, geoRes] = await Promise.all([
          fetch('/api/maps/config'),
          fetch('/api/maps/geocode-school'),
        ]);

        if (!cfgRes.ok || !geoRes.ok) {
          if (!cancelled) {
            setFailed(true);
            setLoading(false);
          }
          return;
        }

        const cfg = (await cfgRes.json()) as {apiKey?: string};
        const geo = (await geoRes.json()) as {
          location?: {lat: number; lng: number};
          quotaExceeded?: boolean;
        };

        if (geo.quotaExceeded) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }

        if (!cancelled) {
          if (cfg.apiKey && geo.location) {
            setApiKey(cfg.apiKey);
            setCoords(geo.location);
          } else {
            setFailed(true);
          }
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setFailed(true);
          setLoading(false);
        }
      }
    }

    loadMapData();
    return () => {
      cancelled = true;
    };
  }, []);

  if (quotaExceeded || failed) {
    return <MapFallbackCard />;
  }

  if (loading || !apiKey || !coords) {
    return (
      <div
        className="flex h-[380px] w-full items-center justify-center rounded-lg border border-slate-200 bg-[#F7F8FA] text-sm text-[#475569] lg:h-[440px]"
        aria-live="polite"
      >
        Carregando mapa da escola em Itapevi...
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="pt-BR"
      region="BR"
      libraries={['marker']}
    >
      <MapViewport position={coords} />
    </APIProvider>
  );
}
