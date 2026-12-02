import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Upload, Briefcase, CheckCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import DemoForm from '../components/DemoForm'
import AnimatedSection from '../components/AnimatedSection'
import { O } from '../content/original'
import { useDocTitle } from '../hooks/useDocTitle'

const MAX_FILE_SIZE_MB = 5
const ACCEPT = ['pdf', 'doc', 'docx']

export default function CareerApply() {
  const a = O.apply
  const f = a.fields
  useDocTitle('Apply')
  const { state } = useLocation()
  const role = a.positions.find((r) => r === state?.role) || ''
  const [file, setFile] = useState(null)
  const [fileErr, setFileErr] = useState('')

  const fields = [
    { name: 'position', label: f.position, type: 'select', required: true, placeholder: f.selectPosition, options: a.positions },
    { name: 'experience', label: f.experience, type: 'number', required: true, min: 0, step: 0.1, placeholder: f.experiencePh },
    { name: 'name', label: f.name, type: 'text', required: true, autoComplete: 'name', placeholder: f.namePh },
    { name: 'email', label: f.email, type: 'email', required: true, autoComplete: 'email', placeholder: f.emailPh },
    { name: 'phone', label: f.phone, type: 'tel', required: true, autoComplete: 'tel', placeholder: f.phonePh },
    { name: 'working', label: f.working, type: 'select', required: true, noPlaceholder: true, options: [f.no, f.yes] },
    { name: 'company', label: f.company, type: 'text', required: true, wide: true, autoComplete: 'organization', placeholder: f.companyPh, showIf: { name: 'working', value: f.yes } },
    { name: 'currentSalary', label: f.current, type: 'number', required: true, min: 0, step: 0.01, placeholder: f.currentPh },
    { name: 'expectedSalary', label: f.expected, type: 'number', required: true, min: 0, step: 0.01, placeholder: f.expectedPh },
    { name: 'notice', label: f.notice, type: 'text', exact: true, placeholder: f.noticePh },
  ]
  const messageField = { name: 'message', label: f.cover, type: 'textarea', exact: true, rows: 4, maxLength: 2000, placeholder: f.coverPh }

  const onFile = (e) => {
    const picked = e.target.files?.[0]
    if (!picked) return
    const ext = picked.name.split('.').pop().toLowerCase()
    if (!ACCEPT.includes(ext)) {
      setFile(null)
      setFileErr('Allowed types: PDF, DOC, DOCX')
      return
    }
    if (picked.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setFile(null)
      setFileErr(`Max file size is ${MAX_FILE_SIZE_MB}MB`)
      return
    }
    setFile(picked)
    setFileErr('')
  }
  const validateExtra = () => {
    if (!file) {
      setFileErr('Resume is required')
      return false
    }
    return true
  }

  const resume = (
    <div className="mt-6">
      <p className="mb-2 block text-sm font-semibold text-gray-700">
        {f.resume} (PDF/DOC/DOCX, max {MAX_FILE_SIZE_MB}MB)<span className="text-red-600" aria-hidden="true"> *</span>
      </p>
      <div className={`flex items-center justify-between gap-4 rounded-xl border-2 border-dashed p-4 ${fileErr ? 'border-red-500' : 'border-gray-300'}`}>
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Upload className="h-5 w-5 text-brand-600" aria-hidden="true" />
          <div>
            {file ? <span className="font-semibold text-gray-900">{file.name}</span> : <span>{f.drop}</span>}
            <div className="text-xs text-gray-500">{f.accepted}</div>
          </div>
        </div>
        <label className="cursor-pointer rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition duration-300 hover:bg-brand-700 focus-within:ring-2 focus-within:ring-brand-500/40">
          {f.browse}
          <input type="file" accept=".pdf,.doc,.docx" onChange={onFile} className="sr-only" aria-label="Resume file" />
        </label>
      </div>
      {fileErr && <p role="alert" className="mt-2 text-sm font-medium text-red-600">{fileErr}</p>}
    </div>
  )

  return (
    <div className="min-h-screen">
      <PageHeader eyebrow={null} title={a.title.split(' ').slice(0, 2).join(' ')} accent={a.title.split(' ').slice(2).join(' ')} size="md">
        {a.lead}
      </PageHeader>
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-6">
          <AnimatedSection>
            <DemoForm
              key={role}
              formLabel="Job application form"
              fields={[...fields, messageField]}
              initial={{ position: role, working: f.no }}
              submitLabel="Submit Application"
              successTitle="Application form looks good"
              successBody="No application has been submitted or stored. On a live site, the hiring team would receive your details."
              extra={resume}
              validateExtra={validateExtra}
              onReset={() => { setFile(null); setFileErr('') }}
              successFooter={<Link to="/career/career-openings" className="font-semibold text-brand-600 hover:underline">Back to open roles</Link>}
              actions={
                <Link to="/career/career-openings" className="rounded-lg border-2 border-gray-300 px-6 py-2.5 font-semibold text-gray-700 transition duration-300 hover:border-brand-500 hover:text-brand-600">
                  {a.cancel}
                </Link>
              }
              note={
                <>
                  <p className="flex items-start"><Briefcase className="mr-2 mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />{a.privacy}</p>
                  <p className="flex items-start"><CheckCircle className="mr-2 mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />{a.tip}</p>
                </>
              }
            />
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
