import { motion } from 'framer-motion'
import { FaFileLines, FaArrowRight } from 'react-icons/fa6'
import { motion as motionTokens } from '@/utils'
import { profile, socialLinks, heroTechIcons, resumeConfig } from '@/data'
import { buttonClass } from '@/components/ui/button.variants'
import HeroBackground from './HeroBackground'
import FloatingTechIcons from './FloatingTechIcons'
import ProfileAvatar from './ProfileAvatar'
import HeroSocialLinks from './HeroSocialLinks'
import ScrollIndicator from './ScrollIndicator'
import TypingRole from './TypingRole'

const container = motionTokens.stagger.container
const item = motionTokens.stagger.item

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4.5rem)] scroll-mt-[4.5rem] items-center overflow-hidden"
      aria-label="Introduction"
    >
      <HeroBackground />
      <FloatingTechIcons items={heroTechIcons} />

      <div className="container-app grid items-center gap-14 py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:py-0">
        <motion.div
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
          variants={container}
          initial="initial"
          animate="animate"
        >
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-accent bg-primary-subtle px-4 py-1.5"
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-pulse-soft rounded-full bg-primary" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
            </span>
            <span className="text-caption font-medium text-primary">
              {profile.currentPosition.title} · {profile.currentPosition.company}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-[2.75rem] font-semibold leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]"
          >
            Hi, I&apos;m{' '}
            <span className="animate-gradient text-gradient bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto]">
              {profile.name}
            </span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-4 flex h-8 items-center text-heading-sm font-medium text-foreground-muted sm:text-heading-md"
          >
            <TypingRole words={profile.taglineRoles} />
          </motion.div>

          <motion.p
            variants={item}
            className="text-body-lg mt-6 max-w-xl text-pretty"
          >
            {profile.introduction}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <motion.a
              href={resumeConfig.href}
              download={resumeConfig.download || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass({ variant: 'primary', size: 'lg' })}
              whileHover={{ scale: 1.03, boxShadow: 'var(--shadow-glow)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <FaFileLines className="size-4" />
              View Resume
            </motion.a>

            <motion.a
              href="#projects"
              onClick={(event) => {
                event.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className={buttonClass({ variant: 'outline', size: 'lg', className: 'group' })}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              View Projects
              <FaArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="mt-10">
            <HeroSocialLinks links={socialLinks} />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="order-first lg:order-last"
        >
          <ProfileAvatar initials={profile.initials} src={profile.avatar} alt={profile.name} />
        </motion.div>
      </div>

      <ScrollIndicator targetId="about" />
    </section>
  )
}

export default Hero
