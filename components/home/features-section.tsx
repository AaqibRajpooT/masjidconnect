import { 
  MapPin, 
  Clock, 
  Calendar, 
  Users, 
  Wallet, 
  Bell,
  BookOpen,
  Shield
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const features = [
  {
    icon: MapPin,
    title: 'Find Nearby Mosques',
    description: 'Locate mosques in your area with detailed information, directions, and facilities available.',
  },
  {
    icon: Clock,
    title: 'Accurate Prayer Times',
    description: 'Get precise prayer times based on your location or the mosque-specific schedule with Iqama times.',
  },
  {
    icon: Calendar,
    title: 'Events & Programs',
    description: 'Stay informed about lectures, classes, community events, and special programs at your mosque.',
  },
  {
    icon: Users,
    title: 'Community Building',
    description: 'Connect with fellow Muslims, read announcements, and engage with your local community.',
  },
  {
    icon: Wallet,
    title: 'Finance Transparency',
    description: 'View donation goals, expense reports, and contribute to your mosque with full transparency.',
  },
  {
    icon: Bell,
    title: 'Real-time Announcements',
    description: 'Receive important updates, schedule changes, and community news directly from mosque admins.',
  },
  {
    icon: BookOpen,
    title: 'Learning Resources',
    description: 'Access Quran classes, Islamic studies, and educational programs offered by mosques.',
  },
  {
    icon: Shield,
    title: 'Verified Mosques',
    description: 'All mosques are verified to ensure authentic and reliable information for the community.',
  },
]

export function FeaturesSection() {
  return (
    <section className="border-y border-border bg-muted/30 py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center px-2">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Everything Your Mosque Needs
          </h2>
          <p className="mt-3 sm:mt-4 text-sm xs:text-base sm:text-lg text-muted-foreground">
            A comprehensive platform designed to serve both mosque administrators 
            and community members.
          </p>
        </div>

        <div className="mt-8 sm:mt-12 grid gap-4 xs:gap-5 sm:gap-6 grid-cols-1 xs:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card 
              key={feature.title} 
              className="group relative overflow-hidden border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg active:scale-[0.98]"
            >
              <CardContent className="p-4 xs:p-5 sm:p-6">
                <div className="mb-3 sm:mb-4 inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h3 className="mb-1.5 sm:mb-2 text-sm sm:text-base font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
