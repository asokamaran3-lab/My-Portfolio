import { useState } from 'react'

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
  event.preventDefault()

  setForm({
    name: '',
    email: '',
    message: '',
  })

  setIsSubmitted(true)
}

  return (
    <section id="contact" className="max-w-3xl mx-auto px-6 py-20">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
        Contact Me
      </h2>

    {isSubmitted && (
  <p role="status" className="mb-6 text-center text-teal-700">
    Thank you! Your message has been received.
  </p>
)}

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name" className="block mb-2 font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />
        </div>

        <div>
          <label htmlFor="email" className="block mb-2 font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />
        </div>

        <div>
          <label htmlFor="message" className="block mb-2 font-medium">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
            maxLength={500}
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />
          <p className="mt-2 text-sm text-gray-500">
  {form.message.length} / 500 characters
</p>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-teal-600 px-6 py-3 font-medium text-white hover:bg-teal-700"
        >
          Send message
        </button>
      </form>
    </section>
  )
}