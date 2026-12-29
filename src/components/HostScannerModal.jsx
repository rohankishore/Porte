import { useEffect, useRef, useState } from 'react'
import { Camera, CheckCircle2, ScanLine, ShieldAlert, X } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function HostScannerModal({ isOpen, onClose, localTickets, onLocalCheckIn }) {
  const videoRef = useRef(null)
  const [cameraActive, setCameraActive] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [manualCode, setManualCode] = useState('')
  const [scanResult, setScanResult] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!isOpen || !cameraActive) return

    let stream = null
    let rafId = null
    let cancelled = false

    async function startCamera() {
      setCameraError('')
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraError('Camera not available in this browser. Enter ticket ID below.')
        setCameraActive(false)
        return
      }

      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        })
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop())
          return
        }
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play()
        }

        if ('BarcodeDetector' in window) {
          const detector = new window.BarcodeDetector({ formats: ['qr_code'] })
          const tick = async () => {
            if (cancelled || !videoRef.current) return
            try {
              const codes = await detector.detect(videoRef.current)
              if (codes.length > 0 && codes[0].rawValue) {
                await verifyRawValue(codes[0].rawValue)
                setCameraActive(false)
                return
              }
            } catch {
              // Keep scanning frames
            }
            rafId = requestAnimationFrame(tick)
          }
          rafId = requestAnimationFrame(tick)
        } else {
          setCameraError('Live QR auto-detect requires Chrome/Android. Use the code input below.')
        }
      } catch {
        setCameraError('Camera permission denied. Enter the ticket ID below instead.')
        setCameraActive(false)
      }
    }

    startCamera()

    return () => {
      cancelled = true
      if (rafId) cancelAnimationFrame(rafId)
      if (stream) stream.getTracks().forEach((t) => t.stop())
    }
  }, [isOpen, cameraActive])

  if (!isOpen) return null

  const extractTicketCode = (raw) => {
    const trimmed = raw.trim()
    try {
      const parsed = JSON.parse(trimmed)
      if (parsed?.code) return String(parsed.code).toUpperCase()
    } catch {
      // Plain text code
    }
    return trimmed.replace(/^#/, '').toUpperCase()
  }

  const verifyRawValue = async (rawValue) => {
    const code = extractTicketCode(rawValue)
    if (!code) return

    setBusy(true)
    setScanResult(null)

    try {
      if (supabase) {
        const { data: existing, error: fetchErr } = await supabase
          .from('tickets')
          .select('id, ticket_code, holder_name, checked_in')
          .eq('ticket_code', code)
          .maybeSingle()

        if (!fetchErr && existing) {
          if (existing.checked_in) {
            setScanResult({
              status: 'duplicate',
              title: 'Already Checked In',
              detail: `${existing.holder_name} (#${existing.ticket_code}) already entered.`,
            })
            setBusy(false)
            return
          }

          const { error: updateErr } = await supabase
            .from('tickets')
            .update({
              checked_in: true,
              checked_in_at: new Date().toISOString(),
            })
            .eq('id', existing.id)

          if (!updateErr) {
            onLocalCheckIn(code)
            setScanResult({
              status: 'valid',
              title: 'Entry Verified · Ticket Torn',
              detail: `${existing.holder_name} (#${existing.ticket_code}) checked in live.`,
            })
            setBusy(false)
            return
          }
        }
      }

      // Local fallback check-in for demo/seed tickets
      const localMatch = localTickets.find((t) => t.ticket_code.toUpperCase() === code)
      if (!localMatch) {
        setScanResult({
          status: 'error',
          title: 'Ticket Not Found',
          detail: `No pass matching #${code} was found.`,
        })
      } else if (localMatch.checked_in) {
        setScanResult({
          status: 'duplicate',
          title: 'Already Checked In',
          detail: `${localMatch.holder_name} (#${code}) already entered.`,
        })
      } else {
        onLocalCheckIn(code)
        setScanResult({
          status: 'valid',
          title: 'Entry Verified · Ticket Torn',
          detail: `${localMatch.holder_name} (#${code}) checked in live.`,
        })
      }
    } finally {
      setBusy(false)
    }
  }

  const handleManualSubmit = (e) => {
    e.preventDefault()
    verifyRawValue(manualCode)
  }

  return (
    <div
      className="auth-backdrop ios26-sheet-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="auth-modal ios26-popup-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="ios26-grabber" aria-hidden="true" />
        <button type="button" className="auth-close" onClick={onClose} aria-label="Close scanner">
          <X size={18} />
        </button>

        <span className="section-eyebrow" style={{ marginBottom: 8 }}>
          Host Gate Scanner
        </span>
        <h3 style={{ margin: '0 0 6px', fontSize: '1.28rem' }}>Scan Attendee QR Pass</h3>
        <p style={{ margin: '0 0 14px', fontSize: '0.86rem', color: '#64748b' }}>
          Scanning marks the pass as checked in and tears off their ticket live in real time.
        </p>

        {cameraActive ? (
          <div className="scanner-camera-box">
            <video ref={videoRef} playsInline muted className="scanner-video" />
            <div className="scanner-viewfinder" aria-hidden="true" />
            <button
              type="button"
              className="scanner-stop-btn"
              onClick={() => setCameraActive(false)}
            >
              Stop Camera
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="auth-magic"
            style={{ marginBottom: 12 }}
            onClick={() => setCameraActive(true)}
          >
            <Camera size={16} />
            <span>Open Camera QR Scanner</span>
          </button>
        )}

        {cameraError && <div className="auth-alert auth-alert--error">{cameraError}</div>}

        <form onSubmit={handleManualSubmit} className="auth-form" style={{ marginTop: 10 }}>
          <label className="auth-field">
            <span>Or enter Ticket ID</span>
            <input
              type="text"
              placeholder="e.g. PRT-849210"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
            />
          </label>
          <button type="submit" className="auth-submit" disabled={busy}>
            <ScanLine size={16} />
            <span>{busy ? 'Verifying...' : 'Verify & Tear Ticket'}</span>
          </button>
        </form>

        {scanResult && (
          <div
            className={`auth-alert ${
              scanResult.status === 'valid' ? 'auth-alert--success' : 'auth-alert--error'
            }`}
            style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'flex-start' }}
          >
            {scanResult.status === 'valid' ? (
              <CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: 1 }} />
            ) : (
              <ShieldAlert size={17} style={{ flexShrink: 0, marginTop: 1 }} />
            )}
            <div>
              <strong>{scanResult.title}</strong>
              <div style={{ fontSize: '0.8rem' }}>{scanResult.detail}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
