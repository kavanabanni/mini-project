import { Camera, MapPin, Bell, Mic, MessageCircle, Shield } from 'lucide-react'
import { motion } from 'framer-motion'

const Features = () => {
  const features = [
    {
      icon: Camera,
      title: 'Photo Evidence Upload',
      description: 'Attach multiple photos to provide visual proof of the civic issue',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: MapPin,
      title: 'GPS Location Detection',
      description: 'Automatic location tagging for precise issue identification',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Bell,
      title: 'Real-time Status Tracking',
      description: 'Get instant notifications on complaint status updates',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: Mic,
      title: 'Voice Complaint Recording',
      description: 'Record audio descriptions for detailed issue reporting',
      gradient: 'from-green-500 to-teal-500',
    },
    {
      icon: MessageCircle,
      title: 'AI Chatbot Assistant',
      description: '24/7 intelligent support to guide you through the process',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data is encrypted and protected with industry standards',
      gradient: 'from-pink-500 to-rose-500',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to report, track, and resolve civic issues efficiently
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group"
              >
                <div className="card p-8 h-full relative overflow-hidden">
                  {/* Background gradient on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative element */}
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-gray-100 to-transparent rounded-tl-full opacity-50"></div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 gradient-bg rounded-2xl p-8 md:p-12 text-center text-white shadow-2xl"
        >
          <h3 className="text-3xl font-bold mb-4">
            Join Thousands of Active Citizens
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Be part of the movement to make your city better. Report issues, track progress, and see real change happen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/submit-complaint" className="btn-secondary">
              Submit Your First Complaint
            </a>
            <a href="/track-status" className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-lg border-2 border-white/30 transition-all duration-300">
              Track Existing Complaint
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features
