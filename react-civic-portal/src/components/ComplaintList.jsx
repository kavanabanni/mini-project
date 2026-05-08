import { MapPin, Clock, CheckCircle, AlertCircle, Loader } from 'lucide-react'
import { motion } from 'framer-motion'

const ComplaintList = () => {
  const complaints = [
    {
      id: 'CMP001',
      title: 'Pothole on Main Street',
      location: 'Main Street, Downtown',
      status: 'resolved',
      date: '2 days ago',
      priority: 'high',
    },
    {
      id: 'CMP002',
      title: 'Broken Streetlight',
      location: 'Park Avenue, Sector 5',
      status: 'in_progress',
      date: '5 hours ago',
      priority: 'medium',
    },
    {
      id: 'CMP003',
      title: 'Garbage Accumulation',
      location: 'Market Road, Zone 3',
      status: 'pending',
      date: '1 day ago',
      priority: 'high',
    },
    {
      id: 'CMP004',
      title: 'Water Leakage',
      location: 'Residential Area, Block A',
      status: 'in_progress',
      date: '3 days ago',
      priority: 'critical',
    },
    {
      id: 'CMP005',
      title: 'Drainage Issue',
      location: 'Industrial Area, Phase 2',
      status: 'resolved',
      date: '1 week ago',
      priority: 'medium',
    },
    {
      id: 'CMP006',
      title: 'Road Repair Needed',
      location: 'Highway 101, Exit 5',
      status: 'pending',
      date: '12 hours ago',
      priority: 'high',
    },
  ]

  const getStatusConfig = (status) => {
    const configs = {
      resolved: {
        label: 'Resolved',
        icon: CheckCircle,
        bgColor: 'bg-green-100',
        textColor: 'text-green-700',
        iconColor: 'text-green-600',
      },
      in_progress: {
        label: 'In Progress',
        icon: Loader,
        bgColor: 'bg-blue-100',
        textColor: 'text-blue-700',
        iconColor: 'text-blue-600',
      },
      pending: {
        label: 'Pending',
        icon: Clock,
        bgColor: 'bg-yellow-100',
        textColor: 'text-yellow-700',
        iconColor: 'text-yellow-600',
      },
    }
    return configs[status] || configs.pending
  }

  const getPriorityColor = (priority) => {
    const colors = {
      critical: 'border-l-red-500',
      high: 'border-l-orange-500',
      medium: 'border-l-yellow-500',
      low: 'border-l-green-500',
    }
    return colors[priority] || colors.medium
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Recent Complaints
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See what issues are being reported and resolved in your community
          </p>
        </motion.div>

        {/* Complaints Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {complaints.map((complaint, index) => {
            const statusConfig = getStatusConfig(complaint.status)
            const StatusIcon = statusConfig.icon

            return (
              <motion.div
                key={complaint.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`card p-6 border-l-4 ${getPriorityColor(complaint.priority)} hover:scale-105 cursor-pointer`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {complaint.title}
                    </h3>
                    <p className="text-sm text-gray-500 flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {complaint.location}
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
                <div className={`inline-flex items-center space-x-2 ${statusConfig.bgColor} ${statusConfig.textColor} px-3 py-1 rounded-full text-sm font-medium mb-4`}>
                  <StatusIcon className={`h-4 w-4 ${statusConfig.iconColor}`} />
                  <span>{statusConfig.label}</span>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
                  <span className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {complaint.date}
                  </span>
                  <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                    {complaint.id}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="/track-status"
            className="inline-flex items-center space-x-2 btn-primary"
          >
            <span>View All Complaints</span>
            <AlertCircle className="h-5 w-5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default ComplaintList
