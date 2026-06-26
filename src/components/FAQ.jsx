import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiAddLine, RiSubtractLine } from 'react-icons/ri'

const faqs = [
  {
    q: 'क्या इस course के लिए कोई prior experience चाहिए?',
    a: 'बिल्कुल नहीं! यह course पूरी तरह beginners के लिए बनाया गया है। अगर आप phone या laptop इस्तेमाल करना जानते हैं, तो आप इस course के लिए ready हैं। हम बिल्कुल basics से शुरू करते हैं।',
  },
  {
    q: 'Course की language क्या है?',
    a: 'पूरा course सरल और clear Hindi में है। हम complex technical terms को भी आसान हिंदी में explain करते हैं। कुछ technical words (जैसे AI, ChatGPT) English में ही रहेंगे, लेकिन उनकी explanation Hindi में होगी।',
  },
  {
    q: 'क्या यह course free है?',
    a: 'हाँ, आप free में course start कर सकते हैं और basic modules access कर सकते हैं। पूरे 5 modules और सभी resources के लिए एक affordable premium option भी है जो specially students के budget को ध्यान में रखकर बनाई गई है।',
  },
  {
    q: 'Course complete करने में कितना time लगेगा?',
    a: 'Total content 5+ hours का है। आप अपनी pace से पढ़ सकते हैं। हफ्ते में 1 घंटा भी दें तो 6-7 weeks में complete हो जाएगा। या intensive approach से 1-2 weeks में भी finish कर सकते हैं।',
  },
  {
    q: 'क्या ChatGPT का paid subscription लेना जरूरी है?',
    a: 'नहीं! हम सभी AI tools के free versions से काम सिखाते हैं। ChatGPT Free, Gemini Free, और Claude Free — इन सभी से आप course के 90% content सीख और practice कर सकते हैं।',
  },
  {
    q: 'Course complete करने पर certificate मिलेगा?',
    a: 'हाँ, course successfully complete करने पर आपको एक digital completion certificate मिलेगा जो आप LinkedIn profile, resume, या college portfolio में add कर सकते हैं।',
  },
  {
    q: 'Mobile पर course access कर सकते हैं?',
    a: 'बिल्कुल! हमारी platform fully mobile-responsive है। आप phone, tablet, laptop — किसी भी device पर कहीं भी, कभी भी course access कर सकते हैं।',
  },
  {
    q: 'क्या यह course school और college projects में help करेगा?',
    a: 'हाँ, यही इस course का सबसे बड़ा goal है! आप AI tools से notes बनाना, assignments पूरे करना, presentations design करना, research करना — सब कुछ सीखेंगे जो आपकी academics में directly काम आएगा।',
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section id="faq" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-[#07070f] to-[#050508]" />

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Frequently Asked
            <span className="gradient-text"> Questions</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Everything you need to know before you start your AI journey.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className={`glass rounded-2xl overflow-hidden border transition-all duration-300 ${
                openIdx === i ? 'border-violet-500/30' : 'border-white/5 hover:border-white/10'
              }`}
            >
              <button
                className="w-full px-6 py-5 flex items-start gap-4 text-left"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                <span className="text-white font-medium text-sm leading-relaxed flex-1">{faq.q}</span>
                <motion.div
                  animate={{ rotate: openIdx === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    openIdx === i ? 'bg-violet-500/20 text-violet-300' : 'bg-white/5 text-slate-400'
                  }`}
                >
                  {openIdx === i ? <RiSubtractLine size={14} /> : <RiAddLine size={14} />}
                </motion.div>
              </button>

              <AnimatePresence>
                {openIdx === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-1 border-t border-white/5">
                      <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
