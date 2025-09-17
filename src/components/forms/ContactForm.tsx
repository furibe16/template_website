'use client';

import { useState } from 'react';

interface ContactFormProps {
  labels: {
    name: string;
    email: string;
    message: string;
    submit: string;
    success: string;
  };
}

export default function ContactForm({ labels }: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    // For now, just simulate success
    console.log('Contact form submitted', Object.fromEntries(formData.entries()));
    setStatus('success');
    e.currentTarget.reset();
  };

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-xl space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="name">
          {labels.name}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-900 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="email">
          {labels.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-900 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="message">
          {labels.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-900 focus:outline-none"
        />
      </div>
      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-black"
        >
          {labels.submit}
        </button>
      </div>
      {status === 'success' && (
        <p className="text-sm text-green-600">{labels.success}</p>
      )}
    </form>
  );
}
