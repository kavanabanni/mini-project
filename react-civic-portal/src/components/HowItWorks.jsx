import { UserPlus, FileText, Search, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const HowItWorks = () => {
  const steps = [
    {
      icon: UserPlus,
      title: 'Register',
      description: 'Create your account in seconds with just your email and basic details',
      color: 'from-blue-500 to-blue-600',
      delay: 0.1,
    },
    {
      icon: FileText,
      title: 'Report Issue',
      description: 'Upload photos, add location, and describe the civic issue you want to report',
      color: 'from-purple-500 to-purple-600',
      delay: 0.2,
    },
    {
      icon: Search,
      title: 'Track Progress',
      description: 'Monitor real-time status updates and get notifications on your complaint',
      color: 'from-pink-500 to-pink-600',
      delay: 0.3,
    },
    {
      icon: CheckCircle,
      title: 'Get Resolved',
      description: 'Authorities review and resolve your issue with complete transparency',
      color: 'from-green-500 to-green-600',
      delay: 0.4,
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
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
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Simple, fast, and transparent process to report and track civic issues
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: step.delay, duration: 0.6 }}
                className="relative group"
              >
                {/* Connector Line (hidden on mobile and last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary-300 to-transparent -z-10"></div>
                )}

                {/* Card */}
                <div className="card p-8 text-center h-full relative overflow-hidden">
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-50 to-transparent rounded-full -mr-16 -mt-16 opacity-50"></div>

                  {/* Step Number */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-bold text-sm">{index + 1}</span>
                  </div>

                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="h-10 w-10 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Hover effect */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-primary-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">Ready to make a difference?</p>
          <a
            href="/register"
            className="inline-flex items-center space-x-2 btn-primary"
          >
            <UserPlus className="h-5 w-5" />
            <span>Get Started Now</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks
