import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import emailjs from '@emailjs/browser';
import { Send } from 'lucide-react';
import { type ContactFormData, contactSchema } from './Schem';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: yupResolver(contactSchema),
  });
  const onSubmit: SubmitHandler<ContactFormData> = async (data) => {
    setLoading(true);
    setStatus(null);
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID!;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID!;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY!;
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          reply_to: data.email,
          subject: data.subject,
          message: data.message,
        },
        publicKey,
      );
      setStatus('Message sent successfully!');
      reset();
    } catch (error) {
      console.error(error);
      setStatus('Failed to send message. Try again later');
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className='w-full max-w-125 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm mx-auto'>
        <h2 className='text-xl font-semibold text-gray-900 mb-6'>Send me a message</h2>
        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
          <div className='flex flex-col gap-1.5'>
            <div className='flex flex-col gap-1.5'>
              <label className='text-sm font-medium text-gray-700'>Name</label>
              <input
                {...register('name')}
                placeholder='Your name'
                className='w-full px-4 py-2.5 bg-gray-100/70 border-0 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black transition'
              />
              {errors.name && <span className='text-xs text-red-500'>{errors.name?.message}</span>}
            </div>
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='text-sm font-medium text-gray-700'>Subject</label>
            <input
              {...register('subject')}
              placeholder='Whats this about?'
              className='w-full px-4 py-2.5 bg-gray-100/70 border-0 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black transition'
            />
            {errors.subject && (
              <span className='text-xs text-red-500'>{errors.subject.message}</span>
            )}
          </div>
          <div className='flex flex-col gap-1.5'>
            <label className='text-sm font-medium text-gray-700'>Message</label>
            <textarea
              rows={4}
              {...register('message')}
              placeholder='Tell me about your project...'
              className='w-full px-4 py-2.5 bg-gray-100/70 border-0 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black transition'
            >
              {errors.message && (
                <span className='text-xs text-red-500'>{errors.message.message}</span>
              )}
            </textarea>
          </div>
          <button
            type='submit'
            disabled={loading}
            className='w-full mt-2 py-3 bg-black hover:bg-gray-800 text-white font-medium rounded-xl flex items-center justify-center gap-2  transition disabled:opacity-50 cursor-pointer'
          >
            <Send className='w-4 h-4' />
            <span>{loading ? 'Sending...' : 'Send Message'}</span>
          </button>
          {status && <p className='text-center text-sm mt-2 text-gray-600'>{status}</p>}
        </form>
      </div>
    </>
  );
}
