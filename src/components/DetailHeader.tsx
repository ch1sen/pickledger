import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { useI18n } from '../i18n/context'

export function DetailHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  const navigate = useNavigate()
  const { tr } = useI18n()

  return (
    <div className="detail-header">
      <button type="button" className="back-button" onClick={() => navigate(-1)}>
        <ChevronLeft size={20} />
        {tr.detail.back}
      </button>
      <h1 className="page-title">{title}</h1>
      {subtitle && <p className="page-subtitle">{subtitle}</p>}
    </div>
  )
}