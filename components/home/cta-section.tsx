import Link from 'next/link'
import { ArrowRight, Building2, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-primary py-12 sm:py-16 lg:py-24">
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cta-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-pattern)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center px-2">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-bold tracking-tight text-primary-foreground">
            Ready to Connect Your Mosque?
          </h2>
          <p className="mt-3 sm:mt-4 text-sm xs:text-base sm:text-lg text-primary-foreground/80">
            Join MosqueConnect today and bring your community closer together. 
            Manage your mosque, share events, and engage with your congregation.
          </p>

          <div className="mt-6 sm:mt-8 md:mt-10 flex flex-col xs:flex-row items-stretch xs:items-center justify-center gap-3 sm:gap-4">
            <Link href="/mosques/register" className="w-full xs:w-auto">
              <Button 
                size="lg" 
                variant="secondary" 
                className="w-full xs:w-auto gap-2 text-sm sm:text-base h-11 sm:h-12"
              >
                <Building2 className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="hidden xs:inline">Register Your Mosque</span>
                <span className="xs:hidden">Register Mosque</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Button>
            </Link>
            <Link href="/mosques" className="w-full xs:w-auto">
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full xs:w-auto gap-2 text-sm sm:text-base h-11 sm:h-12 border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                Explore Mosques
              </Button>
            </Link>
          </div>

          <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-primary-foreground/60">
            Free to use. No credit card required. Setup takes less than 5 minutes.
          </p>
        </div>
      </div>
    </section>
  )
}
