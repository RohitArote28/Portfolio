import { motion } from 'framer-motion'

export default function FlowpayDesignSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-content-primary font-semibold text-[34px] leading-[1.47] tracking-[-0.374px] mb-3">
            <span className="text-accent-primary">03</span> Design
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        <div className="max-w-6xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] mb-12 md:mb-16 max-w-4xl"
          >
            Every section of the dashboard was designed to prioritize clarity, reduce cognitive load, and create a consistent experience across the product. Visual hierarchy, reusable components, and thoughtful spacing help users find information quickly while maintaining a clean and modern interface.
          </motion.p>

          {/* Low-Fidelity Wireframes */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 md:mb-16"
          >
            <h3 className="text-content-primary font-semibold text-[21px] leading-[1.19] tracking-[0.231px] mb-2">Low-Fidelity Wireframes</h3>
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] mb-6">
              Before progressing to high-fidelity dashboards, I crafted low-fidelity layouts to map out overall product flows. This enabled me to test components for budgeting modules, transaction logs, and key dashboard metrics to secure a clean user experience.
            </p>

            <div className="flex flex-col md:flex-row gap-3 md:gap-6 w-full mt-2">
              <img
                src="/low%20fi%201.avif"
                alt="FlowPay Low-Fidelity Wireframe 1"
                className="flex-1 w-full h-auto object-contain rounded-[18px] border border-background-border shadow-[3px_5px_30px_rgba(0,0,0,0.08)] dark:shadow-[3px_5px_30px_rgba(0,0,0,0.22)] image-hover-zoom"
              />
              <img
                src="/low%20fi%202.avif"
                alt="FlowPay Low-Fidelity Wireframe 2"
                className="flex-1 w-full h-auto object-contain rounded-[18px] border border-background-border shadow-[3px_5px_30px_rgba(0,0,0,0.08)] dark:shadow-[3px_5px_30px_rgba(0,0,0,0.22)] image-hover-zoom"
              />
            </div>
            <div className="h-[1px] w-full bg-content-primary/20 mt-9 md:mt-12 mb-4" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 md:mb-8"
          >
            <h3 className="text-content-primary font-semibold text-[21px] leading-[1.19] tracking-[0.231px] mb-6">Financial Dashboard</h3>
          </motion.div>

          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full rounded-3xl overflow-hidden border border-background-border relative bg-black/[0.04] dark:bg-white/[0.02] image-hover-zoom"
          >
            {/* The actual image tag (it will fail silently or show a broken icon until added, but we put the placeholder behind it) */}
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />

            {/* Image (will overlay the placeholder when it exists) */}
            <img
              src="/flowpay-dashboard-ui.webp"
              alt="FlowPay Financial Dashboard"
              width={949}
              height={915}
              className="w-full h-auto min-h-[400px] object-cover relative z-10 transition-opacity duration-300 opacity-0"
              onError={(e) => { e.target.style.opacity = '0'; }}
              onLoad={(e) => {
                e.target.style.opacity = '1';
                e.target.style.minHeight = 'auto';
                if (e.target.previousElementSibling) {
                  e.target.previousElementSibling.style.display = 'none';
                }
                if (e.target.parentElement) {
                  e.target.parentElement.style.backgroundColor = 'transparent';
                  e.target.parentElement.style.borderColor = 'transparent';
                  e.target.parentElement.style.border = 'none';
                }
              }}
            />
          </motion.div>

          {/* Dashboard Description */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-9 md:mt-12"
          >
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] max-w-5xl">
              The dashboard combines balances, monthly spending, savings progress, investment summaries, and recent transactions into one unified workspace. Important information is surfaced through KPI cards, charts, and quick summaries, allowing users to understand their financial health without navigating through multiple pages.
            </p>
            <div className="h-[1px] w-full bg-content-primary/20 mt-9 md:mt-12 mb-9 md:mb-12" />
          </motion.div>

          {/* Budget Management Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-6 md:mb-8"
          >
            <h3 className="text-content-primary font-semibold text-[21px] leading-[1.19] tracking-[0.231px] mb-6">Budget Management</h3>
          </motion.div>

          {/* Budget Management Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full rounded-3xl overflow-hidden border border-background-border relative bg-black/[0.04] dark:bg-white/[0.02] image-hover-zoom"
          >
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />

            <img
              src="/flowpay-budget-management.webp"
              alt="FlowPay Budget Management"
              width={1094}
              height={730}
              className="w-full h-auto min-h-[400px] object-cover relative z-10"
              onError={(e) => { e.target.style.opacity = '0'; }}
              onLoad={(e) => { e.target.style.opacity = '1'; e.target.style.minHeight = 'auto'; }}
            />
          </motion.div>

          {/* Budget Description */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-9 md:mt-12"
          >
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] max-w-5xl">
              Budget cards provide a clear overview of monthly spending by showing current expenses, remaining balance, and overall progress. Color-coded indicators help users quickly recognize healthy budgets, approaching limits, and overspending situations.
            </p>
            <div className="h-[1px] w-full bg-content-primary/20 mt-9 md:mt-12 mb-9 md:mb-12" />
          </motion.div>

          {/* Transaction Management Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-6 md:mb-8"
          >
            <h3 className="text-content-primary font-semibold text-[21px] leading-[1.19] tracking-[0.231px] mb-6">Transaction Management</h3>
          </motion.div>

          {/* Transaction Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full rounded-3xl overflow-hidden border border-background-border relative bg-black/[0.04] dark:bg-white/[0.02] image-hover-zoom"
          >
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
            <img src="/flowpay-transaction-management.webp" alt="FlowPay Transaction Management" width={1030} height={732} className="w-full h-auto min-h-[400px] object-cover relative z-10" onError={(e) => { e.target.style.opacity = '0'; }} onLoad={(e) => { e.target.style.opacity = '1'; e.target.style.minHeight = 'auto'; }} />
          </motion.div>

          {/* Transaction Description */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-9 md:mt-12"
          >
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] max-w-5xl">
              The transaction experience focuses on organization and efficiency. Advanced search, filters, categories, and status labels make it easy to locate financial records, review spending history, and monitor daily expenses.
            </p>
            <div className="h-[1px] w-full bg-content-primary/20 mt-9 md:mt-12 mb-9 md:mb-12" />
          </motion.div>

          {/* Light & Dark Themes Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-6 md:mb-8"
          >
            <h3 className="text-content-primary font-semibold text-[21px] leading-[1.19] tracking-[0.231px] mb-6">Light & Dark Themes</h3>
          </motion.div>

          {/* Themes Images */}
          <div className="flex flex-col md:flex-row gap-3 md:gap-6 w-full mt-2">
            <img
              src="/light%20theme%20flowpay.avif"
              alt="FlowPay Light Theme"
              className="w-full md:w-1/2 h-auto object-contain rounded-[18px] border border-background-border shadow-[3px_5px_30px_rgba(0,0,0,0.08)] dark:shadow-[3px_5px_30px_rgba(0,0,0,0.22)]"
            />
            <img
              src="/dark%20theme%20flowpay.avif"
              alt="FlowPay Dark Theme"
              className="w-full md:w-1/2 h-auto object-contain rounded-[18px] border border-background-border shadow-[3px_5px_30px_rgba(0,0,0,0.08)] dark:shadow-[3px_5px_30px_rgba(0,0,0,0.22)]"
            />
          </div>

          {/* Themes Description */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-9 md:mt-12"
          >
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] max-w-5xl">
              Both themes were designed using the same design system, ensuring consistency across colors, typography, spacing, and reusable components while adapting comfortably to different viewing environments.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
