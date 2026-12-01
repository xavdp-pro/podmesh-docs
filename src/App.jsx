import React from 'react'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { I18nProvider } from './i18n/I18nProvider'
import CockpitPage from './pages/CockpitPage'
import TechnicalShowcasePage from './pages/TechnicalShowcasePage'
import MeshFsShowcasePage from './pages/MeshFsShowcasePage'
import MeshFsComparisonPage from './pages/MeshFsComparisonPage'
import MeshFsFeaturesPage from './pages/MeshFsFeaturesPage'
import PmbsShowcasePage from './pages/PmbsShowcasePage'
import ValidationPage from './pages/ValidationPage'
import FractalsPage from './pages/FractalsPage'

// Domain-aware routing separating public showcases from the operator cockpit:
// 1. pmbs.xavdp.pro     --> Dedicated PMBS showcase (Backup & Retention)
// 2. meshfs.xavdp.pro   --> Dedicated MeshFS showcase (4 MiB CAS Storage)
// 3. podmesh.xavdp.pro  --> Official PodMesh documentation & technical showcase
// 4. podmesh0.xavdp.pro & localhost:7620 --> Operator administration cockpit
const getInitialView = () => {
  if (typeof window === 'undefined') return 'cockpit'
  const host = window.location.hostname
  const search = window.location.search

  // Dedicated pmbs.xavdp.pro / backup.xavdp.pro subdomain or explicit ?pmbs query
  if (host === 'pmbs.xavdp.pro' || host === 'backup.xavdp.pro' || search.includes('pmbs')) {
    return 'pmbs'
  }

  // Dedicated meshfs.xavdp.pro subdomain or explicit ?meshfs query
  if (host === 'meshfs.xavdp.pro' || search.includes('meshfs')) {
    return 'meshfs'
  }

  // On public podmesh.xavdp.pro domain (without admin flag) -> PodMesh Showcase
  if (host === 'podmesh.xavdp.pro' && !search.includes('admin') && !search.includes('cockpit')) {
    return 'showcase'
  }

  // Default on localhost, 127.0.0.1, port 7620, or podmesh0 -> OPERATOR COCKPIT
  return 'cockpit'
}

export default function App() {
  const initialView = getInitialView()

  return (
    <I18nProvider>
      <BrowserRouter>
        <Routes>
          {/* Domain-resolved root route: */}
          {/* pmbs.xavdp.pro -> PmbsShowcasePage */}
          {/* meshfs.xavdp.pro -> MeshFsShowcasePage */}
          {/* podmesh.xavdp.pro -> TechnicalShowcasePage */}
          {/* podmesh0 / local -> CockpitPage */}
          <Route
            path="/"
            element={
              initialView === 'pmbs' ? (
                <PmbsShowcasePage />
              ) : initialView === 'meshfs' ? (
                <MeshFsShowcasePage />
              ) : initialView === 'showcase' ? (
                <TechnicalShowcasePage />
              ) : (
                <CockpitPage />
              )
            }
          />

          {/* Explicit direct routes */}
          <Route path="/pmbs" element={<PmbsShowcasePage />} />
          <Route path="/backup" element={<PmbsShowcasePage />} />
          <Route path="/meshfs" element={<MeshFsShowcasePage />} />
          <Route path="/fonctionnalites" element={<MeshFsFeaturesPage />} />
          <Route path="/features" element={<MeshFsFeaturesPage />} />
          <Route path="/specs" element={<MeshFsFeaturesPage />} />
          <Route path="/comparatif" element={<MeshFsComparisonPage />} />
          <Route path="/compare" element={<MeshFsComparisonPage />} />
          <Route path="/vs" element={<MeshFsComparisonPage />} />
          <Route path="/meshfs/comparatif" element={<MeshFsComparisonPage />} />
          <Route path="/meshfs/compare" element={<MeshFsComparisonPage />} />
          <Route path="/admin" element={<CockpitPage />} />
          <Route path="/cockpit" element={<CockpitPage />} />
          <Route path="/exploitation" element={<CockpitPage />} />
          <Route path="/fractale" element={<FractalsPage />} />
          <Route path="/fractales" element={<FractalsPage />} />
          <Route path="/cathedrale" element={<FractalsPage />} />

          <Route path="/showcase" element={<TechnicalShowcasePage />} />
          <Route path="/technical-showcase" element={<TechnicalShowcasePage />} />
          <Route path="/docs" element={<TechnicalShowcasePage />} />
          <Route path="/validation" element={<ValidationPage />} />
          <Route path="/sla" element={<ValidationPage />} />

          {/* Fallback */}
          <Route
            path="*"
            element={
              <Navigate
                to={initialView === 'pmbs' ? '/pmbs' : initialView === 'meshfs' ? '/meshfs' : initialView === 'showcase' ? '/showcase' : '/admin'}
                replace
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  )
}
