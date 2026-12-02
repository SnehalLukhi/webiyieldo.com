import { useId, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Briefcase, Building2, CheckCircle, FileText, Sparkles, Upload } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import { DemoNote, DemoNotice, Field, PageHero, Section } from '../components/ui'
import { APPLY, CAREER } from '../data/content'
import useDemoForm, { isEmail } from '../utils/useDemoForm'
import useDocTitle from '../utils/useDocTitle'

const POSITIONS = CAREER.jobs.map((j) => j.title)
const MAX_MB = 5
const ACCEPT = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
const num = (v) => !Number.isNaN(Number(v))

const validate = (v) => ({
  position: !v.position && 'Please select a position',
  totalExperienceYears: !String(v.totalExperienceYears).trim() ? 'Total experience is required' : !num(v.totalExperienceYears) ? 'Enter a valid number' : '',
  fullName: !v.fullName.trim() && 'Full name is required',
  email: !v.email.trim() ? 'Email is required' : !isEmail(v.email) ? 'Enter a valid email' : '',
  phone: !v.phone.trim() && 'Phone is required',
  currentCompany: v.currentlyWorking === 'yes' && !v.currentCompany.trim() && 'Company name is required',
  currentSalary: !String(v.currentSalary).trim() ? 'Current salary is required' : !num(v.currentSalary) ? 'Enter a valid amount' : '',
  expectedSalary: !String(v.expectedSalary).trim() ? 'Expected salary is required' : !num(v.expectedSalary) ? 'Enter a valid amount' : '',
})

const CareerApply = () => {
  useDocTitle('Apply')
  const { state } = useLocation()
  const fileId = useId()
  const preselected = POSITIONS.includes(state?.role) ? state.role : ''

  const { values, errors, sent, onChange, onSubmit, reset } = useDemoForm(
    {
      position: preselected,
      totalExperienceYears: '',
      fullName: '',
      email: '',
      phone: '',
      currentlyWorking: 'no',
      currentCompany: '',
      currentSalary: '',
      expectedSalary: '',
      noticePeriod: '',
      message: '',
    },
    validate,
    'apply_full_demo_submit'
  )
  const [resume, setResume] = useState(null)
  const [resumeError, setResumeError] = useState('')
  const [dragging, setDragging] = useState(false)

  const takeFile = (file) => {
    setResume(null)
    setResumeError('')
    if (!file) return
    if (file.size > MAX_MB * 1024 * 1024) return setResumeError(`Max file size is ${MAX_MB}MB`)
    if (!ACCEPT.includes(file.type)) return setResumeError('Allowed types: PDF, DOC, DOCX')
    setResume(file)
  }

  const submit = onSubmit(() => {
    if (!resume) {
      if (!resumeError) setResumeError('Resume is required')
      return { resume: 'x' }
    }
    return {}
  })

  const positionOptions = [{ value: '', label: 'Select a position' }, ...POSITIONS.map((p) => ({ value: p, label: p }))]

  return (
    <>
      <PageHero badge={APPLY.badge} badgeIcon={Sparkles} title={APPLY.title} sub={<p>{APPLY.sub}</p>} />

      <Section className="py-16 sm:py-24">
        <div className="wrap-narrow">
          {sent ? (
            <DemoNotice
              title="Thanks - this is a demo form."
              onReset={reset}
              extra={
                <p className="mt-4 text-body">
                  Your resume stayed in your browser.{' '}
                  <Link to="/career/career-openings" className="font-semibold text-jade-800 underline underline-offset-4">
                    Back to open roles
                  </Link>
                  .
                </p>
              }
            />
          ) : (
            <AnimatedSection>
              <form onSubmit={submit} noValidate className="card grid gap-x-6 gap-y-5 p-6 sm:grid-cols-2 sm:p-9">
                <Field label="Position *" name="position" as="select" options={positionOptions} value={values.position} onChange={onChange} error={errors.position} />
                <Field label="Total Experience (years) *" name="totalExperienceYears" type="number" min="0" step="0.1" value={values.totalExperienceYears} onChange={onChange} error={errors.totalExperienceYears} placeholder="e.g., 4.5" />
                <Field label="Full Name *" name="fullName" value={values.fullName} onChange={onChange} error={errors.fullName} autoComplete="name" placeholder="Your full name" />
                <Field label="Email *" name="email" type="email" value={values.email} onChange={onChange} error={errors.email} autoComplete="email" placeholder="you@example.com" />
                <Field label="Phone *" name="phone" type="tel" value={values.phone} onChange={onChange} error={errors.phone} autoComplete="tel" placeholder="Your phone number" />
                <Field
                  label="Currently Working? *"
                  name="currentlyWorking"
                  as="select"
                  options={[
                    { value: 'no', label: 'No' },
                    { value: 'yes', label: 'Yes' },
                  ]}
                  value={values.currentlyWorking}
                  onChange={onChange}
                />
                {values.currentlyWorking === 'yes' && (
                  <div className="relative sm:col-span-2">
                    <Field label="Current Company *" name="currentCompany" value={values.currentCompany} onChange={onChange} error={errors.currentCompany} autoComplete="organization" placeholder="Company name" />
                    <Building2 className="pointer-events-none absolute right-4 top-[2.55rem] h-4 w-4 text-mute" aria-hidden="true" />
                  </div>
                )}
                <Field label="Current Salary (CTC) *" name="currentSalary" type="number" min="0" step="0.01" value={values.currentSalary} onChange={onChange} error={errors.currentSalary} placeholder="e.g., 8.5" />
                <Field label="Expected Salary (CTC) *" name="expectedSalary" type="number" min="0" step="0.01" value={values.expectedSalary} onChange={onChange} error={errors.expectedSalary} placeholder="e.g., 12" />
                <Field label="Notice Period" name="noticePeriod" value={values.noticePeriod} onChange={onChange} placeholder="e.g., 30 days" className="sm:col-span-2" />

                <div className="sm:col-span-2">
                  <label htmlFor={fileId} className="field-label">
                    Resume (PDF/DOC/DOCX, max {MAX_MB}MB) *
                  </label>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault()
                      setDragging(true)
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault()
                      setDragging(false)
                      takeFile(e.dataTransfer.files?.[0])
                    }}
                    className={`flex flex-col items-start gap-4 rounded-xl border-2 border-dashed px-5 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                      dragging ? 'border-jade-600 bg-sage' : resumeError ? 'border-[#B42318] bg-white' : 'border-graphite/25 bg-sage-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="icon-tile">
                        <Upload className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block break-all font-medium text-graphite">{resume ? resume.name : 'Drag & drop or choose file'}</span>
                        <span className="block text-[13px] text-mute">Accepted: PDF, DOC, DOCX</span>
                      </div>
                    </div>
                    <span className="btn-ghost relative cursor-pointer !px-5 !py-2.5 focus-within:ring-4 focus-within:ring-jade-500/30">
                      Browse
                      <input
                        id={fileId}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => takeFile(e.target.files?.[0])}
                        aria-invalid={resumeError ? 'true' : 'false'}
                        aria-describedby={resumeError ? `${fileId}-err` : undefined}
                        className="absolute inset-0 cursor-pointer opacity-0"
                      />
                    </span>
                  </div>
                  {resumeError && (
                    <p id={`${fileId}-err`} role="alert" className="field-error">
                      {resumeError}
                    </p>
                  )}
                </div>

                <div className="relative sm:col-span-2">
                  <Field label="Cover Letter / Message" name="message" as="textarea" value={values.message} onChange={onChange} placeholder="Tell us about your relevant experience and results." />
                  <FileText className="pointer-events-none absolute right-4 top-[2.55rem] h-4 w-4 text-mute" aria-hidden="true" />
                </div>

                <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <Link to="/career/career-openings" className="btn-ghost">
                    Cancel
                  </Link>
                  <button type="submit" className="btn">
                    Submit Application
                  </button>
                </div>
                <div className="space-y-2 text-[14px] text-body sm:col-span-2">
                  <p className="flex items-start gap-2.5">
                    <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-jade-700" aria-hidden="true" />
                    <span>{APPLY.note1}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-jade-700" aria-hidden="true" />
                    <span>{APPLY.note2}</span>
                  </p>
                  <DemoNote mailSubject="Application" />
                </div>
              </form>
            </AnimatedSection>
          )}
        </div>
      </Section>
    </>
  )
}

export default CareerApply
