import { motion } from 'framer-motion'

export default function FlowpayDesignSection() {
  return (
    <section className="py-24 bg-[#0d0d0f]">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5">
            <span className="text-[#a38eee]">03</span> Design
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        <div className="max-w-6xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#d1d1d6] text-[15.5px] md:text-[16px] leading-relaxed mb-16 max-w-4xl"
          >
            Every section of the dashboard was designed to prioritize clarity, reduce cognitive load, and create a consistent experience across the product. Visual hierarchy, reusable components, and thoughtful spacing help users find information quickly while maintaining a clean and modern interface.
          </motion.p>

          {/* Low-Fidelity Wireframes */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <h3 className="text-white font-bold text-[20px] mb-2">Low-Fidelity Wireframes</h3>
            <p className="text-[#a1a1aa] text-[15px] leading-relaxed mb-6">
              Before progressing to high-fidelity dashboards, I crafted low-fidelity layouts to map out overall product flows. This enabled me to test components for budgeting modules, transaction logs, and key dashboard metrics to secure a clean user experience.
            </p>

            <div className="flex flex-col gap-8 w-full">
              {/* Wireframe 1 (Left Half) */}
              <div className="relative bg-[#121214] rounded-3xl overflow-hidden border border-white/5 w-full aspect-[611/458] image-hover-zoom">
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
                <img
                  src="/flowpay-low-fidelity-wireframe.webp"
                  alt="FlowPay Low-Fidelity Wireframe - Dashboard View"
                  width={611}
                  height={458}
                  className="absolute top-0 left-0 w-[200%] max-w-none h-full object-cover object-left relative z-10 transition-opacity duration-300 opacity-0"
                  onError={(e) => { e.target.style.opacity = '0'; }}
                  onLoad={(e) => {
                    e.target.style.opacity = '1';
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
              </div>

              {/* Wireframe 2 (Right Half) */}
              <div className="relative bg-[#121214] rounded-3xl overflow-hidden border border-white/5 w-full aspect-[611/458] image-hover-zoom">
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
                <img
                  src="/flowpay-low-fidelity-wireframe.webp"
                  alt="FlowPay Low-Fidelity Wireframe - Detailed Modules"
                  width={611}
                  height={458}
                  className="absolute top-0 right-0 w-[200%] max-w-none h-full object-cover object-right relative z-10 transition-opacity duration-300 opacity-0"
                  onError={(e) => { e.target.style.opacity = '0'; }}
                  onLoad={(e) => {
                    e.target.style.opacity = '1';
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
              </div>
            </div>
            <div className="h-[1px] w-full bg-white/10 mt-12 mb-4" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8"
          >
            <h3 className="text-white font-bold text-[20px] mb-6">Financial Dashboard</h3>
          </motion.div>

          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full rounded-3xl overflow-hidden border border-white/5 relative bg-[#121214] image-hover-zoom"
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
            className="mt-12"
          >
            <p className="text-[#d1d1d6] text-[15.5px] leading-relaxed max-w-5xl">
              The dashboard combines balances, monthly spending, savings progress, investment summaries, and recent transactions into one unified workspace. Important information is surfaced through KPI cards, charts, and quick summaries, allowing users to understand their financial health without navigating through multiple pages.
            </p>
            <div className="h-[1px] w-full bg-white/10 mt-12 mb-12" />
          </motion.div>

          {/* Budget Management Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h3 className="text-white font-bold text-[20px] mb-6">Budget Management</h3>
          </motion.div>

          {/* Budget Management Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full rounded-3xl overflow-hidden border border-white/5 relative bg-[#121214] image-hover-zoom"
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
            className="mt-12"
          >
            <p className="text-[#d1d1d6] text-[15.5px] leading-relaxed max-w-5xl">
              Budget cards provide a clear overview of monthly spending by showing current expenses, remaining balance, and overall progress. Color-coded indicators help users quickly recognize healthy budgets, approaching limits, and overspending situations.
            </p>
            <div className="h-[1px] w-full bg-white/10 mt-12 mb-12" />
          </motion.div>

          {/* Transaction Management Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h3 className="text-white font-bold text-[20px] mb-6">Transaction Management</h3>
          </motion.div>

          {/* Transaction Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full rounded-3xl overflow-hidden border border-white/5 relative bg-[#121214] image-hover-zoom"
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
            className="mt-12"
          >
            <p className="text-[#d1d1d6] text-[15.5px] leading-relaxed max-w-5xl">
              The transaction experience focuses on organization and efficiency. Advanced search, filters, categories, and status labels make it easy to locate financial records, review spending history, and monitor daily expenses.
            </p>
            <div className="h-[1px] w-full bg-white/10 mt-12 mb-12" />
          </motion.div>

          {/* Light & Dark Themes Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h3 className="text-white font-bold text-[20px] mb-6">Light & Dark Themes</h3>
          </motion.div>

          {/* Themes Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full rounded-[24px] overflow-hidden border border-white/5 relative bg-[#121214] image-hover-zoom"
          >
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
            <img
              src="/flowpay-themes.webp"
              alt="FlowPay Themes"
              width={1200}
              height={617}
              className="w-full h-auto min-h-[400px] object-cover relative z-10 rounded-[24px] transition-opacity duration-300 opacity-0"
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
                  e.target.parentElement.style.borderRadius = '24px';
                }
              }}
            />
          </motion.div>

          {/* Themes Description */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12"
          >
            <p className="text-[#d1d1d6] text-[15.5px] leading-relaxed max-w-5xl">
              Both themes were designed using the same design system, ensuring consistency across colors, typography, spacing, and reusable components while adapting comfortably to different viewing environments.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
