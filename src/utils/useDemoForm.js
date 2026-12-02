import { useState } from 'react'
import { track } from './tracking'

/**
 * Client-side-only form state with validation. Nothing is transmitted.
 * `validate(values)` returns an object of { field: message }.
 * Only the event name and non-personal context are written to the local tracker.
 */
export default function useDemoForm(initial, validate, eventName) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e))
  }

  const onChange = (e) => set(e.target.name, e.target.value)

  const onSubmit = (extraCheck) => (e) => {
    e.preventDefault()
    const found = { ...validate(values), ...(extraCheck ? extraCheck(values) : {}) }
    const clean = Object.fromEntries(Object.entries(found).filter(([, v]) => v))
    setErrors(clean)
    if (Object.keys(clean).length) {
      setTimeout(() => {
        const first = document.querySelector('[aria-invalid="true"]')
        if (first) first.focus()
      }, 0)
      return
    }
    if (eventName) track(eventName, { demo: true })
    setSent(true)
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
    setSent(false)
  }

  return { values, errors, sent, set, onChange, onSubmit, reset }
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
